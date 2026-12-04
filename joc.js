// ══ JOC DIARI (des del 3/12/2026; encara no és encès) ══
//
// Un repte al dia: 16 paraules que s'han de separar en 4 grups de 4, amb 4 errors com a
// màxim (el quart acaba la partida). Mana tenir menys errors; si hi ha empat, el temps.
// Totes les decisions: Catala/Documentacio/Producte/joc-diari.md.
//
// ⚠️ El nom del joc és provisional i surt NOMÉS de JOC_NOM. Els noms interns (funcions,
// claus, col·leccions de Firestore, l'enllaç ?joc) són neutres a posta: si es canvia el nom,
// cap enllaç compartit no es trenca.
// ⚠️ Cap text públic no ha de dir el nom del joc del NYT en què s'inspira la mecànica, i
// l'aspecte (colors, fitxes) és propi (decisió del 3/12, per prudència legal).
//
// Els reptes viuen a Firestore (jocReptes/{AAAAMMDD}), no en aquest repo públic: les regles
// només deixen llegir el del dia. Aquí només hi ha el repte de PROVA, que no compta per a res.
//
// Aquest fitxer es carrega abans de l'script d'index.html i només declara constants i
// funcions: no fa res en carregar-se. Fa servir, en cridar-les, funcions d'index.html
// (escText, diaMadrid, obreTeoriaTema, _setNav).

const JOC_NOM = 'Lligacaps';
// L'interruptor: el dia que s'encén (ms) o null mentre és apagat. Apagat, només el veu qui
// obre l'enllaç de prova (?joc=prova), amb el repte de prova.
const JOC_OBERTURA = null;
// Segons. Ha de ser el mateix que el mínim de jocResultatValid a firestore.rules
// (tests_joc.cjs en prova la paritat).
const JOC_TEMPS_MIN = 10;
const JOC_ERRORS_MAX = 4;
const JOC_KEY = 'cat_joc_v1';
const JOC_ENLLAC = 'app.aprencatala.cat/?joc';
// Un quadrat per grup, del més fàcil al més difícil, per al resultat que es comparteix.
// Han d'anar d'acord amb els colors .joc-g0 a .joc-g3 d'index.html.
const JOC_QUADRATS = ['🟦', '🟧', '🟥', '⬛'];

// El repte de prova: només per veure i provar la pantalla. No va mai a Firestore ni compta.
const JOC_REPTE_PROVA = {
  num: 0, prova: true,
  grups: [
    { nom: 'Ocells', paraules: ['merla', 'garsa', 'pardal', 'oreneta'],
      explicacio: 'Són ocells.', teoria: null },
    { nom: 'Eines', paraules: ['martell', 'serra', 'tenalles', 'tornavís'],
      explicacio: 'Són eines. «Serra» també és un conjunt de muntanyes, però aquí no n\'hi ha cap altra.', teoria: null },
    { nom: 'Muntanyes catalanes', paraules: ['Montseny', 'Montserrat', 'Pedraforca', 'Canigó'],
      explicacio: 'Són muntanyes dels Països Catalans.', teoria: null },
    { nom: 'Amb ela geminada', paraules: ['col·legi', 'il·lusió', 'novel·la', 'cel·la'],
      explicacio: 'S\'escriuen amb ela geminada (l·l).', teoria: null },
  ],
};

// ── Lògica pura (la prova tests_joc.cjs sense navegador) ──

// Barreja determinista: la mateixa llavor dona sempre el mateix ordre. Així, el primer ordre
// de les fitxes és el mateix a tots els dispositius per a un mateix dia.
function jocLlavor(text) {
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function jocBarreja(arr, llavor) {
  const a = arr.slice();
  let s = llavor >>> 0;
  const rnd = () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Les paraules es numeren del 0 al 15 en l'ordre del repte: la 0–3 són del grup 0 (el més
// fàcil), la 4–7 del grup 1, etc. El registre d'intents fa servir aquests números.
function jocGrupDe(i) { return Math.floor(i / 4); }
function jocParaula(repte, i) { return repte.grups[jocGrupDe(i)].paraules[i % 4]; }

// Una partida nova. «clau» és el dia (AAAAMMDD) o «prova».
function jocPartidaNova(clau, ara) {
  const ordre = jocBarreja([...Array(16).keys()], jocLlavor(clau));
  return { clau, ordre, trobats: [], errors: 0, intents: [], provats: [], inici: ara, fi: null };
}

// Què passa si es comprova la selecció (4 números), sense canviar res.
//   encert: els 4 són d'un grup que encara no s'havia trobat
//   gairebe: 3 dels 4 són del mateix grup (compta com a error)
//   error: la resta (compta com a error)
//   repetit: aquesta combinació ja s'havia provat (no compta)
function jocAvalua(partida, sel) {
  if (!Array.isArray(sel) || sel.length !== 4 || new Set(sel).size !== 4) return { tipus: 'invalid' };
  const clau = sel.slice().sort((a, b) => a - b).join(',');
  if (partida.provats.includes(clau)) return { tipus: 'repetit' };
  const compta = {};
  for (const i of sel) compta[jocGrupDe(i)] = (compta[jocGrupDe(i)] || 0) + 1;
  const max = Math.max(...Object.values(compta));
  if (max === 4) return { tipus: 'encert', grup: jocGrupDe(sel[0]) };
  return { tipus: max === 3 ? 'gairebe' : 'error' };
}

// Aplica un intent: torna una partida nova (no toca la d'entrada) i el que ha passat.
// Quan en queden 4, l'últim grup es resol sol. El quart error acaba la partida.
function jocIntenta(partida, sel, ara) {
  const r = jocAvalua(partida, sel);
  if (r.tipus === 'invalid' || r.tipus === 'repetit' || partida.fi !== null) return { partida, ...r };
  const p = { ...partida, ordre: partida.ordre.slice(), trobats: partida.trobats.slice(),
              intents: partida.intents.slice(), provats: partida.provats.slice() };
  p.provats.push(sel.slice().sort((a, b) => a - b).join(','));
  p.intents.push(`${sel.join(',')}@${Math.max(0, ara - p.inici)}`);
  if (r.tipus === 'encert') {
    p.trobats.push(r.grup);
    p.ordre = p.ordre.filter(i => jocGrupDe(i) !== r.grup);
    if (p.trobats.length === 3) {
      const ultim = [0, 1, 2, 3].find(g => !p.trobats.includes(g));
      p.trobats.push(ultim);
      p.ordre = [];
    }
    if (p.trobats.length === 4) p.fi = ara;
  } else {
    p.errors++;
    if (p.errors >= JOC_ERRORS_MAX) p.fi = ara;
  }
  return { partida: p, ...r };
}

function jocResolta(p) { return p.fi !== null && p.trobats.length === 4 && p.errors < JOC_ERRORS_MAX; }
function jocSegons(p) { return p.fi === null ? null : Math.max(0, Math.round((p.fi - p.inici) / 1000)); }
function jocFormataTemps(s) {
  if (s === null || s === undefined) return '';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}
function jocErrorsText(n) { return n === 1 ? '1 error' : `${n} errors`; }

// El resultat que es comparteix: el número del repte, una fila per intent amb el color del
// grup de cada paraula, els errors, el temps i l'enllaç. Ni pseudònim, ni posició, ni
// paraules (decisió del 3/12).
function jocTextCompartir(repte, p) {
  const files = p.intents.map(t => t.split('@')[0].split(',').map(n => JOC_QUADRATS[jocGrupDe(+n)]).join(''));
  const resum = jocResolta(p)
    ? `${jocErrorsText(p.errors)} · ${jocFormataTemps(jocSegons(p))}`
    : `No resolt · ${jocFormataTemps(jocSegons(p))}`;
  return `${JOC_NOM} núm. ${repte.num}\n${files.join('\n')}\n${resum}\n${JOC_ENLLAC}`;
}

// ── Estat d'aquest dispositiu ──
// { partides: { AAAAMMDD | 'prova': partida } }. La de prova no compta per a res.
function jocLocal() {
  try { return JSON.parse(localStorage.getItem(JOC_KEY)) || { partides: {} }; } catch (e) { return { partides: {} }; }
}
function jocDesaPartida(p) {
  const l = jocLocal();
  l.partides = { ...(l.partides || {}), [p.clau]: p };
  try { localStorage.setItem(JOC_KEY, JSON.stringify(l)); } catch (e) {}
}
function jocEsborraPartida(clau) {
  const l = jocLocal();
  if (l.partides) delete l.partides[clau];
  try { localStorage.setItem(JOC_KEY, JSON.stringify(l)); } catch (e) {}
}

// ── Quan es veu ──
function jocModeProva() {
  try { return new URLSearchParams(location.search).get('joc') === 'prova'; } catch (e) { return false; }
}
function jocVisible() {
  return (JOC_OBERTURA !== null && Date.now() >= JOC_OBERTURA) || jocModeProva();
}
// L'enllaç propi (?joc) obre el joc directament.
function jocVolObrir() {
  try { return jocVisible() && new URLSearchParams(location.search).has('joc'); } catch (e) { return false; }
}

// ── Pantalla ──
let _jocRepte = null;        // el repte carregat (el d'avui o el de prova)
let _jocCarregant = false;
let _jocSel = [];            // la selecció en curs (no es desa)
let _jocMissatge = '';

async function jocCarregaRepte() {
  if (jocModeProva()) return { ...JOC_REPTE_PROVA, clau: 'prova' };
  const dia = String(diaMadrid(Date.now()));
  const r = await window.fbJocRepte?.(dia);
  return r ? { ...r, clau: dia } : null;
}

function jocCapcaleraHTML() {
  return `<button onclick="showTab('menu')" style="background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer;padding:0;margin-bottom:14px;display:flex;align-items:center;gap:4px;">← Inici</button>
    <div style="font-family:'Fraunces',serif;font-size:24px;color:var(--heading);margin-bottom:2px;">${escText(JOC_NOM)}</div>`;
}

async function renderJoc() {
  const body = document.getElementById('ct-body');
  if (!body) return;
  if (!_jocRepte || (_jocRepte.clau !== 'prova' && _jocRepte.clau !== String(diaMadrid(Date.now())))) {
    body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}<p style="color:var(--muted);">Carregant el repte d'avui…</p></div>`;
    if (_jocCarregant) return;
    _jocCarregant = true;
    try { _jocRepte = await jocCarregaRepte(); } catch (e) { _jocRepte = null; }
    _jocCarregant = false;
    _jocSel = []; _jocMissatge = '';
    if (_navState.screen !== 'joc') return;   // ja s'ha canviat de pantalla
    if (!_jocRepte) {
      body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}<div class="ct-card"><p style="margin:0;">No s'ha pogut carregar el repte d'avui. Comprova la connexió i torna-ho a provar.</p>
        <button type="button" class="ct-btn primary" style="margin-top:12px;" onclick="renderJoc()">Torna-ho a provar</button></div></div>`;
      return;
    }
  }
  const p = jocLocal().partides?.[_jocRepte.clau];
  body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}
      <div style="font-size:13px;color:var(--muted);margin-bottom:14px;">${_jocRepte.prova ? 'Repte de prova: no compta per a res' : `Repte núm. ${_jocRepte.num}`}</div>
      ${!p ? jocIniciHTML() : p.fi === null ? jocTaulerHTML(p) : jocFinalHTML(p)}
    </div>`;
  jocAjustaFitxes();
}

// Una paraula llarga no es talla per la meitat («Pedraforc|a»): es redueix la lletra de la
// fitxa fins que hi cap, fins a 10 px. Si encara no hi cap, aleshores sí que es talla.
function jocAjustaFitxes() {
  const fitxes = document.querySelectorAll ? document.querySelectorAll('.joc-fitxa span') : [];
  for (const s of fitxes) {
    let mida = 14;
    while (s.scrollWidth > s.clientWidth && mida > 10) {
      mida -= 0.5;
      s.style.fontSize = `${mida}px`;
    }
    if (s.scrollWidth > s.clientWidth) s.style.overflowWrap = 'anywhere';
  }
}

// Abans de començar: com es juga. El tauler no es veu fins que es prem «Comença», que és
// quan comença a comptar el temps.
function jocIniciHTML() {
  return `<div class="ct-card">
      <p style="margin:0 0 10px;line-height:1.55;">Hi ha setze paraules amagades en quatre grups de quatre. Cada grup té alguna cosa en comú: el significat, l'ortografia, la gramàtica…</p>
      <p style="margin:0 0 10px;line-height:1.55;">Tria'n quatre i prem <strong>Comprova</strong>. Al quart error, la partida s'acaba.</p>
      <p style="margin:0 0 14px;line-height:1.55;color:var(--muted);font-size:14px;">El temps compta des que prems <strong>Comença</strong>. Una partida al dia.</p>
      <button type="button" class="ct-btn primary" style="width:100%;" onclick="jocComenca()">Comença</button>
    </div>`;
}

function jocGrupHTML(g, ambExplicacio) {
  const gr = _jocRepte.grups[g];
  const teoria = ambExplicacio && gr.teoria && typeof THEORY !== 'undefined' && THEORY[gr.teoria]
    ? ` <button type="button" class="joc-teoria" data-tema="${escText(gr.teoria)}" onclick="obreTeoriaTema(this.dataset.tema)">Teoria: ${escText(gr.teoria)}</button>` : '';
  return `<div class="joc-grup joc-g${g}">
      <div class="joc-grup-nom">${escText(gr.nom)}</div>
      <div class="joc-grup-paraules">${gr.paraules.map(escText).join(' · ')}</div>
      ${ambExplicacio ? `<div class="joc-grup-explica">${escText(gr.explicacio || '')}${teoria}</div>` : ''}
    </div>`;
}

function jocErrorsHTML(p) {
  const punts = Array.from({ length: JOC_ERRORS_MAX }, (_, i) =>
    `<span class="joc-punt${i < p.errors ? ' fet' : ''}"></span>`).join('');
  return `<div class="joc-errors" aria-label="${jocErrorsText(p.errors)} de ${JOC_ERRORS_MAX}">Errors ${punts}</div>`;
}

function jocTaulerHTML(p) {
  const fitxes = p.ordre.map(i => {
    const sel = _jocSel.includes(i);
    return `<button type="button" class="joc-fitxa${sel ? ' sel' : ''}" aria-pressed="${sel}" onclick="jocToca(${i})"><span>${escText(jocParaula(_jocRepte, i))}</span></button>`;
  }).join('');
  return `${p.trobats.map(g => jocGrupHTML(g, false)).join('')}
      <div class="joc-tauler">${fitxes}</div>
      <div class="joc-missatge" role="status" aria-live="polite">${escText(_jocMissatge)}</div>
      ${jocErrorsHTML(p)}
      <div class="joc-botons">
        <button type="button" class="ct-btn secondary" onclick="jocBarrejaTauler()">Barreja</button>
        <button type="button" class="ct-btn secondary" onclick="jocDesfes()"${_jocSel.length ? '' : ' disabled'}>Desfés</button>
        <button type="button" class="ct-btn primary" onclick="jocComprova()"${_jocSel.length === 4 ? '' : ' disabled'}>Comprova</button>
      </div>`;
}

function jocFinalHTML(p) {
  const resolta = jocResolta(p);
  // Primer els grups en l'ordre que s'han trobat; després, si no s'ha resolt, els que faltaven.
  const ordre = [...p.trobats, ...[0, 1, 2, 3].filter(g => !p.trobats.includes(g))];
  const titol = resolta
    ? (p.errors === 0 ? 'Perfecte!' : 'Resolt!')
    : 'Aquesta vegada no ha pogut ser';
  const detall = resolta
    ? `${p.errors === 0 ? 'Sense cap error' : `Amb ${jocErrorsText(p.errors)}`}, en ${jocFormataTemps(jocSegons(p))}.`
    : `Quatre errors. Aquests eren els grups:`;
  return `<div class="ct-card" style="margin-bottom:12px;">
      <div style="font-family:'Fraunces',serif;font-size:20px;color:var(--heading);margin-bottom:4px;">${titol}</div>
      <div style="color:var(--text-soft);">${detall}</div>
    </div>
    ${ordre.map(g => jocGrupHTML(g, true)).join('')}
    <div class="joc-botons" style="margin-top:14px;">
      <button type="button" class="ct-btn primary" onclick="jocComparteix()">Comparteix el resultat</button>
      ${_jocRepte.prova ? `<button type="button" class="ct-btn secondary" onclick="jocTornaAComencar()">Torna a començar</button>` : ''}
    </div>
    <div class="joc-missatge" role="status" aria-live="polite">${escText(_jocMissatge)}</div>
    ${_jocRepte.prova ? '' : `<p style="color:var(--muted);font-size:14px;margin-top:10px;">Demà hi haurà un repte nou.</p>`}`;
}

// ── Accions ──
function jocPartidaActual() { return _jocRepte && jocLocal().partides?.[_jocRepte.clau]; }

function jocComenca() {
  if (!_jocRepte || jocPartidaActual()) return renderJoc();
  jocDesaPartida(jocPartidaNova(_jocRepte.clau, Date.now()));
  _jocSel = []; _jocMissatge = '';
  renderJoc();
}

function jocToca(i) {
  const p = jocPartidaActual();
  if (!p || p.fi !== null || !p.ordre.includes(i)) return;
  if (_jocSel.includes(i)) _jocSel = _jocSel.filter(x => x !== i);
  else if (_jocSel.length < 4) _jocSel = [..._jocSel, i];
  _jocMissatge = '';
  renderJoc();
}

function jocDesfes() { _jocSel = []; _jocMissatge = ''; renderJoc(); }

function jocBarrejaTauler() {
  const p = jocPartidaActual();
  if (!p || p.fi !== null) return;
  jocDesaPartida({ ...p, ordre: jocBarreja(p.ordre, (Math.random() * 4294967296) >>> 0) });
  _jocMissatge = '';
  renderJoc();
}

const JOC_MISSATGES = {
  encert: 'Molt bé!',
  gairebe: 'Gairebé: tres són del mateix grup.',
  error: 'No és un grup.',
  repetit: 'Aquesta combinació ja l\'has provada.',
};

function jocComprova() {
  const p = jocPartidaActual();
  if (!p || p.fi !== null || _jocSel.length !== 4) return;
  const r = jocIntenta(p, _jocSel, Date.now());
  _jocMissatge = JOC_MISSATGES[r.tipus] || '';
  if (r.tipus !== 'repetit') { jocDesaPartida(r.partida); _jocSel = []; }
  if (r.partida.fi !== null) _jocMissatge = '';
  renderJoc();
}

async function jocComparteix() {
  const p = jocPartidaActual();
  if (!p || p.fi === null) return;
  const text = jocTextCompartir(_jocRepte, p);
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
    await navigator.clipboard.writeText(text);
    _jocMissatge = 'Resultat copiat: ja el pots enganxar on vulguis.';
  } catch (e) {
    if (e && e.name === 'AbortError') return;   // ha tancat el diàleg de compartir
    _jocMissatge = 'No s\'ha pogut compartir.';
  }
  renderJoc();
}

// Només el repte de prova es pot tornar a jugar.
function jocTornaAComencar() {
  if (!_jocRepte || !_jocRepte.prova) return;
  jocEsborraPartida('prova');
  _jocSel = []; _jocMissatge = '';
  renderJoc();
}
