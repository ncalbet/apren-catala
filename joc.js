// ══ JOC DIARI (fet des del 3/12/2026; encès des del 24/12/2026) ══
//
// Dos reptes al dia (des del 21/12/2026): el 4×4 (16 paraules en 4 grups de 4) i el 3×3 (9
// paraules en 3 grups de 3, més senzill). Tots dos amb 4 errors com a màxim (el quart acaba la
// partida). Mana tenir menys errors; si hi ha empat, el temps. El rànquing del dia és un per
// joc; el de la setmana, un de sol que suma tots dos (el 4×4 fins a 8 punts, el 3×3 fins a 5).
// Totes les decisions: Catala/Documentacio/Producte/joc-diari.md.
//
// La mida surt sempre de la CLAU de la partida: 'AAAAMMDD' (o 'prova') és el 4×4 i
// 'AAAAMMDD-3' (o 'prova-3'), el 3×3. Són les claus dels reptes a Firestore, dels dies del
// document privat i del rànquing, i de les partides d'aquest dispositiu.
//
// ⚠️ El nom del joc és provisional i surt NOMÉS de JOC_NOM. Els noms interns (funcions,
// claus, col·leccions de Firestore, l'enllaç ?joc) són neutres a posta: si es canvia el nom,
// cap enllaç compartit no es trenca.
// ⚠️ Cap text públic no ha de dir el nom del joc del NYT en què s'inspira la mecànica, i
// l'aspecte (colors, fitxes) és propi (decisió del 3/12, per prudència legal).
//
// Els reptes viuen a Firestore (jocReptes/{AAAAMMDD} i jocReptes/{AAAAMMDD-3}), no en aquest
// repo públic: les regles només deixen llegir els del dia. Aquí només hi ha els reptes de
// PROVA, que no compten per a res.
//
// Aquest fitxer es carrega abans de l'script d'index.html i només declara constants i
// funcions: no fa res en carregar-se. Fa servir, en cridar-les, les de comu.js (escText,
// diaMadrid, getPseudo, pseudonimValid, clauPseudonim, PSEUDO_*), que es carrega abans; les
// d'index.html (obreTeoriaTema, _navState; i, per al rànquing, desaLligaLocal, showConfirm,
// showAlert, fbHandleSignIn, showEmailAuthModal i _googleSVG) i les de firebase.js
// (window.fbJoc*).
// index.html li crida jocSessioCanvia (en iniciar o tancar la sessió), jocApuntaArribada i
// jocArribatPelJoc.

const JOC_NOM = 'Lligamots';
// L'interruptor: el dia que s'encén (ms) o null mentre és apagat. Apagat, només el veu qui
// obre l'enllaç de prova (?joc=prova), amb el repte de prova.
const JOC_OBERTURA = Date.UTC(2026, 11, 23, 23);   // el 24/12/2026 a les 0:00 de Madrid
// Segons. Ha de ser el mateix que el mínim de jocResultatValid a firestore.rules
// (tests_joc.cjs en prova la paritat).
const JOC_TEMPS_MIN = 10;
const JOC_ERRORS_MAX = 4;
const JOC_KEY = 'cat_joc_v1';
// L'enllaç que es comparteix: el del lloc on es juga (decisió del 22/12). Qui juga a la
// porta i no vol l'app no hi ha d'enviar els amics.
const JOC_ENLLAC = 'app.aprencatala.cat/?joc';
const JOC_ENLLAC_PORTA = 'lligamots.cat';

// La mida d'una partida o d'un repte, per la clau: 3 si acaba en «-3»; si no, 4.
function jocMidaDe(clau) { return /-3$/.test(String(clau)) ? 3 : 4; }
function jocClauDe(dia, mida) { return mida === 3 ? `${dia}-3` : String(dia); }
// Les claus dels dies de debò (no les de prova): les dels dos jocs.
const JOC_CLAU_RE = /^\d{8}(-3)?$/;

// Els reptes de prova: només per veure i provar la pantalla. No van mai a Firestore ni compten.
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
      explicacio: 'S\'escriuen amb ela geminada (l·l).', teoria: null, tipus: 'Ortografia' },
  ],
};
const JOC_REPTE_PROVA_3 = {
  num: 0, prova: true,
  grups: [
    { nom: 'Fruites', paraules: ['poma', 'pera', 'cirera'], explicacio: 'Són fruites.', teoria: null },
    { nom: 'Parts del cos', paraules: ['braç', 'cama', 'coll'], explicacio: 'Són parts del cos.', teoria: null },
    { nom: 'Dies de la setmana', paraules: ['dilluns', 'dimarts', 'divendres'], explicacio: 'Són dies de la setmana.', teoria: null },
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

// Les paraules es numeren en l'ordre del repte: al 4×4, la 0–3 són del grup 0 (el més fàcil),
// la 4–7 del grup 1, etc., fins a la 15; al 3×3, la 0–2, la 3–5 i la 6–8. El registre d'intents
// fa servir aquests números.
function jocGrupDe(i, mida = 4) { return Math.floor(i / mida); }
function jocParaula(repte, i) {
  const m = repte.grups.length;
  return repte.grups[jocGrupDe(i, m)].paraules[i % m];
}

// Una partida nova. «clau» és el dia (AAAAMMDD o AAAAMMDD-3) o «prova» / «prova-3».
function jocPartidaNova(clau, ara) {
  const m = jocMidaDe(clau);
  const ordre = jocBarreja([...Array(m * m).keys()], jocLlavor(clau));
  return { clau, ordre, trobats: [], errors: 0, intents: [], provats: [], inici: ara, fi: null };
}

// Què passa si es comprova la selecció (tants números com la mida, 4 o 3), sense canviar res.
//   encert: tots són d'un grup que encara no s'havia trobat
//   gairebe: tots menys un són del mateix grup (compta com a error)
//   error: la resta (compta com a error)
//   repetit: aquesta combinació ja s'havia provat (no compta)
function jocAvalua(partida, sel) {
  const m = jocMidaDe(partida.clau);
  if (!Array.isArray(sel) || sel.length !== m || new Set(sel).size !== m
      || sel.some(i => !Number.isInteger(i) || i < 0 || i >= m * m)) return { tipus: 'invalid' };
  const clau = sel.slice().sort((a, b) => a - b).join(',');
  if (partida.provats.includes(clau)) return { tipus: 'repetit' };
  const compta = {};
  for (const i of sel) compta[jocGrupDe(i, m)] = (compta[jocGrupDe(i, m)] || 0) + 1;
  const max = Math.max(...Object.values(compta));
  if (max === m) return { tipus: 'encert', grup: jocGrupDe(sel[0], m) };
  return { tipus: max === m - 1 ? 'gairebe' : 'error' };
}

// Aplica un intent: torna una partida nova (no toca la d'entrada) i el que ha passat.
// L'últim grup també s'ha de marcar, perquè qui juga en tingui el premi (bústia #156, 8/12/2026:
// abans es resolia sol). El quart error acaba la partida.
function jocIntenta(partida, sel, ara) {
  const r = jocAvalua(partida, sel);
  if (r.tipus === 'invalid' || r.tipus === 'repetit' || partida.fi !== null) return { partida, ...r };
  const p = { ...partida, ordre: partida.ordre.slice(), trobats: partida.trobats.slice(),
              intents: partida.intents.slice(), provats: partida.provats.slice() };
  p.provats.push(sel.slice().sort((a, b) => a - b).join(','));
  p.intents.push(`${sel.join(',')}@${Math.max(0, ara - p.inici)}`);
  if (r.tipus === 'encert') {
    const m = jocMidaDe(p.clau);
    p.trobats.push(r.grup);
    p.ordre = p.ordre.filter(i => jocGrupDe(i, m) !== r.grup);
    if (p.trobats.length === m) p.fi = ara;
  } else {
    p.errors++;
    if (p.errors >= JOC_ERRORS_MAX) p.fi = ara;
  }
  return { partida: p, ...r };
}

function jocResolta(p) { return p.fi !== null && p.trobats.length === jocMidaDe(p.clau) && p.errors < JOC_ERRORS_MAX; }
function jocSegons(p) { return p.fi === null ? null : Math.max(0, Math.round((p.fi - p.inici) / 1000)); }
function jocFormataTemps(s) {
  if (s === null || s === undefined) return '';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}
function jocErrorsText(n) { return n === 1 ? '1 error' : `${n} errors`; }

// El que es comparteix és el joc: una frase i l'enllaç. Fins al 24/12/2026 era el resultat de qui jugava
// (una fila de quadrats per intent, els errors i el temps); l'usuari el va treure.
function jocEnllac() { return jocALaPorta() ? JOC_ENLLAC_PORTA : JOC_ENLLAC; }
const JOC_TEXT_COMPARTIR = `${JOC_NOM}, el joc de paraules en català. Cada dia, dos taulers nous: quines paraules van juntes?`;

// ── Resultats, rànquings i estadístiques (part 2, 4/12/2026) ──

// El resultat d'una partida acabada, tal com es desa: e = errors (4 = no resolta; el quart
// error l'acaba), t = segons, g = el registre d'intents. El temps, com a mínim JOC_TEMPS_MIN:
// les regles no n'admeten menys, i una partida perduda de quatre tocs ràpids també s'ha de
// poder desar (només hi perd: el temps desempata a favor de qui en fa menys).
// n = grups trobats, només si no s'ha resolt (resolta, són tots): va al rànquing, perquè també
// puntuen (28/12/2026). Al document privat no hi cal: són els intents menys els errors.
function jocResultat(p) {
  return { e: p.errors, t: Math.max(jocSegons(p) || 0, JOC_TEMPS_MIN), g: p.intents.slice(),
           ...(p.errors >= JOC_ERRORS_MAX ? { n: p.trobats.length } : {}) };
}

// Refà una partida des del registre d'intents (la d'avui jugada en un altre dispositiu): el
// mateix resultat, el mateix ordre de grups trobats i el mateix temps.
function jocPartidaDeRegistre(clau, g) {
  let p = jocPartidaNova(clau, 0);
  for (const t of g || []) {
    const [sel, ms] = String(t).split('@');
    p = jocIntenta(p, sel.split(',').map(Number), +ms || 0).partida;
  }
  return p;
}

// Dates dels reptes (AAAAMMDD, el dia de Madrid). Sense hores: amb UTC no hi ha canvis d'hora.
// També accepten la clau d'un 3×3 (AAAAMMDD-3): només en miren les 8 primeres xifres.
function jocDataDe(dia) {
  const s = String(dia);
  return new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)));
}
function jocSumaDies(dia, n) {
  const t = jocDataDe(dia);
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10).replace(/-/g, '');
}
// La setmana d'un dia: el seu dilluns, AAAA-MM-DD. És el camp «setmana» de cada repte a
// Firestore i el nom del document del rànquing (com la lliga).
function jocSetmanaDe(dia) {
  const t = jocDataDe(dia);
  t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 6) % 7);
  return t.toISOString().slice(0, 10);
}
// Totes les setmanes on hi pot haver resultats d'aquest compte (per sortir del rànquing i per
// esborrar el compte): des de la setmana que es va fer el joc fins a la d'avui.
const JOC_PRIMERA_SETMANA = '2026-11-30';
function jocTotesLesSetmanes(avui = String(diaMadrid(Date.now()))) {
  const fins = jocSetmanaDe(avui), totes = [];
  for (let s = JOC_PRIMERA_SETMANA; s <= fins; s = jocSetmanaDe(jocSumaDies(s.replace(/-/g, ''), 7))) totes.push(s);
  return totes;
}
if (typeof window !== 'undefined') window.jocTotesLesSetmanes = jocTotesLesSetmanes;

// Punts de cada partida (decisió del 28/12/2026, bústia #213: els grups trobats també puntuen
// quan no es resol; abans, 5-4-3-2 i 1 si no es resolia). Resolta, segons els errors: 4×4, 8, 7, 6
// i 5; 3×3, 5, 4, 3 i 3 (en dona menys perquè no sigui la via fàcil). Sense resoldre: 1 per jugar i
// 1 per cada grup trobat, fins a 2 al 4×4 i 1 al 3×3 (amb un de més, l'últim ja surt sol). Resoldre
// sempre val més. «n» no hi és als resultats que ha desat una versió vella de l'app: compten 0 grups.
const JOC_PUNTS = { 4: [8, 7, 6, 5], 3: [5, 4, 3, 3] };
function jocPuntsDia(e, mida = 4, n = 0) {
  const m = mida === 3 ? 3 : 4;
  if (e >= JOC_ERRORS_MAX) return 1 + Math.min(Math.max(n | 0, 0), m - 2);
  return JOC_PUNTS[m][Math.max(e | 0, 0)];
}

// El que es diu al final (24/12/2026): els punts que suma al rànquing de la setmana del joc (no a la Lliga,
// que és a part). Qui no hi surt encara no en suma: se li diu quants en val. Els reptes de prova, res.
function jocPuntsText(p, hiSurt) {
  if (!JOC_CLAU_RE.test(p.clau)) return '';
  const n = jocPuntsDia(p.errors, jocMidaDe(p.clau), (p.trobats || []).length);
  return `${hiSurt && p.publica !== false ? 'Sumes' : 'Val'} ${n} ${n === 1 ? 'punt' : 'punts'} al rànquing de la setmana.`;
}

// Posicions amb empats: qui empata comparteix posició (1, 1, 3…), com la lliga.
function jocAmbPosicions(files, igual) {
  files.forEach((f, i) => { f.posicio = (i > 0 && igual(f, files[i - 1])) ? files[i - 1].posicio : i + 1; });
  return files;
}
// El rànquing d'un dia i d'un joc («dia» és la clau: AAAAMMDD o AAAAMMDD-3): més punts; si hi ha
// empat, menys temps (28/12/2026; abans, menys errors i menys temps).
function jocRanquingDia(parts, dia) {
  const files = parts.filter(p => p.dies && p.dies[dia])
    .map(p => ({ lid: p.lid, pseudonim: p.pseudonim, t: p.dies[dia].t,
                 punts: jocPuntsDia(p.dies[dia].e, jocMidaDe(dia), p.dies[dia].n) }));
  files.sort((a, b) => b.punts - a.punts || a.t - b.t || a.pseudonim.localeCompare(b.pseudonim, 'ca'));
  return jocAmbPosicions(files, (a, b) => a.punts === b.punts && a.t === b.t);
}
// El rànquing de la setmana, un de sol per als dos jocs: més punts; si hi ha empat, menys temps
// en total. «dies» són els dies que ha jugat (a un joc o a tots dos).
function jocRanquingSetmana(parts) {
  const files = parts.map(p => {
    const claus = Object.keys(p.dies || {}).filter(k => JOC_CLAU_RE.test(k));
    return { lid: p.lid, pseudonim: p.pseudonim, dies: new Set(claus.map(k => k.slice(0, 8))).size,
             punts: claus.reduce((s, k) => s + jocPuntsDia(p.dies[k].e, jocMidaDe(k), p.dies[k].n), 0),
             t: claus.reduce((s, k) => s + (p.dies[k].t || 0), 0) };
  }).filter(f => f.dies > 0);
  files.sort((a, b) => b.punts - a.punts || a.t - b.t || a.pseudonim.localeCompare(b.pseudonim, 'ca'));
  return jocAmbPosicions(files, (a, b) => a.punts === b.punts && a.t === b.t);
}

// Estadístiques personals (decisió del 4/12): partides, % de resoltes, perfectes, ratxa i
// millor ratxa, i quantes n'has acabat amb 0, 1, 2 i 3 errors i quantes no has resolt.
// La ratxa són dies SEGUITS JUGATS, guanyats o no. La d'ara continua viva si avui encara no
// s'ha jugat i ahir sí. Són de cada joc a part (decisió del 21/12): jocDiesDeMida.
//   dies: { AAAAMMDD: { e } }
function jocEstadistiques(dies, avui) {
  const claus = Object.keys(dies || {}).filter(k => /^\d{8}$/.test(k)).sort();
  const distribucio = [0, 0, 0, 0, 0];
  for (const k of claus) distribucio[Math.min(Math.max(dies[k].e | 0, 0), JOC_ERRORS_MAX)]++;
  let millor = 0, seguits = 0, abans = null;
  for (const k of claus) {
    seguits = (abans && jocSumaDies(abans, 1) === k) ? seguits + 1 : 1;
    millor = Math.max(millor, seguits);
    abans = k;
  }
  let ratxa = 0;
  for (let d = (avui in dies) ? avui : jocSumaDies(avui, -1); d in dies; d = jocSumaDies(d, -1)) ratxa++;
  const partides = claus.length;
  const resoltes = partides - distribucio[JOC_ERRORS_MAX];
  return { partides, resoltes, percent: partides ? Math.round(100 * resoltes / partides) : 0,
           perfectes: distribucio[0], ratxa, millor, distribucio };
}

// Els dies d'un sol joc, amb la clau del dia sense «-3» (el que vol jocEstadistiques).
function jocDiesDeMida(dies, mida) {
  const fora = {};
  for (const [k, v] of Object.entries(dies || {})) {
    if (JOC_CLAU_RE.test(k) && jocMidaDe(k) === mida) fora[k.slice(0, 8)] = v;
  }
  return fora;
}

// ── Estat d'aquest dispositiu ──
// { partides: { AAAAMMDD | AAAAMMDD-3 | 'prova' | 'prova-3': partida },   les jugades sense compte
//   comptes: { uid: { …partides } },                                      les de cada compte
//   compte: uid o null }                                                  l'últim que ha entrat aquí
// Les de prova no compten per a res.
//
// Cada partida és del compte que l'ha jugada (decisió del 22/12): en un navegador compartit, qui
// entra no troba el repte jugat per una altra persona, ni aquella partida es puja al seu compte.
// Les jugades sense compte passen al primer que hi entra («si algú es fa el compte just després
// de jugar, la partida d'aquell dia compta»).
function jocLocal() {
  try { return JSON.parse(localStorage.getItem(JOC_KEY)) || { partides: {} }; } catch (e) { return { partides: {} }; }
}
function jocDesaLocal(l) { try { localStorage.setItem(JOC_KEY, JSON.stringify(l)); } catch (e) {} }
// De qui són les partides que es veuen: del compte amb la sessió oberta o de ningú (null). Mentre
// Firebase encara no ho ha dit (fbUser sense definir), de l'últim compte que ha entrat aquí:
// si no, en obrir el joc es veuria per jugar un repte que ja s'ha jugat.
function jocDeQui(l) {
  if (window.fbUser === undefined) return l.compte || null;
  return window.fbUser ? window.fbUser.uid : null;
}
// Les partides d'aquest dispositiu que toca veure. Si s'acaba d'entrar en un compte, primer se li
// passen les jugades sense: es fa aquí perquè cap lectura no les pugui trobar a mitges.
function jocPartides() {
  const l = jocLocal(), uid = jocDeQui(l);
  if (!uid) return l.partides || {};
  const seves = { ...(l.comptes && l.comptes[uid]) }, soltes = Object.values(l.partides || {}).filter(Boolean);
  if (!window.fbUser || !soltes.length) return seves;
  for (const p of soltes) {
    const seva = seves[p.clau];
    // Mana la del compte si ja és acabada o, si cap de les dues no ho és, si va més avançada.
    if (seva && (seva.fi !== null || (p.fi === null && seva.intents.length >= p.intents.length))) continue;
    seves[p.clau] = p;
  }
  jocDesaLocal({ ...l, partides: {}, comptes: { ...l.comptes, [uid]: seves } });
  return seves;
}
function jocDesaPartides(partides) {
  const l = jocLocal(), uid = jocDeQui(l);
  jocDesaLocal(uid ? { ...l, comptes: { ...l.comptes, [uid]: partides } } : { ...l, partides });
}
function jocDesaPartida(p) { jocDesaPartides({ ...jocPartides(), [p.clau]: p }); }
function jocEsborraPartida(clau) {
  const partides = { ...jocPartides() };
  delete partides[clau];
  jocDesaPartides(partides);
}
// Les de debò acabades (no les de prova), dels dos jocs.
function jocPartidesAcabades() {
  return Object.values(jocPartides()).filter(p => p && JOC_CLAU_RE.test(p.clau) && p.fi !== null);
}

// ── Qui arriba pel joc (decisió del 3/12: «el compte apunta que ha arribat pel joc») ──
// Es diu que hi ha arribat qui obre l'app per primer cop amb l'enllaç del joc (encara sense
// l'acollida feta). Si després es fa el compte, s'apunta origen: 'joc' (sincronitzaProgres
// d'index.html, en el primer inici de sessió d'un compte sense progrés al núvol).
function jocApuntaArribada() {
  if (jocModeProva()) return;
  const l = jocLocal();
  if (l.arribada) return;
  try { localStorage.setItem(JOC_KEY, JSON.stringify({ ...l, arribada: Date.now() })); } catch (e) {}
}
function jocArribatPelJoc() { return !!jocLocal().arribada; }

// A la porta (lligamots.cat) no se sap si qui entra ja feia servir l'app: és un altre lloc web.
// Per això hi mana Firebase: només els comptes que s'hi acaben de crear (fb-compte-nou, de
// firebase.js) són del joc (decisió del 22/12). Si no es pot desar, queda pendent per a aquell
// compte i es torna a provar quan hi torni a entrar (jocSessioCanvia).
function jocCompteNou(user) {
  if (!user || jocModeProva()) return;
  try { localStorage.setItem(JOC_KEY, JSON.stringify({ ...jocLocal(), origenPendent: user.uid })); } catch (e) {}
  return jocPujaOrigen(user);
}
let _jocOrigenPujant = false;   // l'avís de compte nou i el de sessió arriben alhora: un sol desat
async function jocPujaOrigen(user) {
  if (_jocOrigenPujant || !user || jocLocal().origenPendent !== user.uid) return;
  let desat = false;
  _jocOrigenPujant = true;
  try { desat = await window.fbDesaOrigen?.('joc'); } catch (e) {} finally { _jocOrigenPujant = false; }
  const l = jocLocal();
  if (!desat || l.origenPendent !== user.uid) return;
  delete l.origenPendent;
  try { localStorage.setItem(JOC_KEY, JSON.stringify(l)); } catch (e) {}
}

// ── El núvol (part 2, 4/12/2026) ──
// Amb sessió, cada partida acabada es puja al document privat (estadístiques i registre per a
// l'script de trampes) i, si la persona ha triat sortir al rànquing, al de la setmana. Cada
// partida porta al dispositiu:
//   privat: true     ja és al document privat
//   publica: true    ja és al rànquing; false: no hi ha pogut anar (dia tancat); sense: per fer
// Sense sessió, la partida es queda aquí i es puja en iniciar-la: «si algú es fa el compte just
// després de jugar, la partida d'aquell dia compta» (decisió del 3/12).
let _jocEstat = null;          // { uid, lid, clau, ranquing, dies } del núvol (fbJocEstat)
let _jocEstatCarregant = null; // la lectura en curs (una promesa)
let _jocEstatIntentAt = 0;
let _jocPujant = false;

// Llegeix l'estat del núvol, un cop per sessió (o si es força). Sense connexió, ho torna a
// provar com a molt cada 30 s: renderJoc la crida a cada toc.
function jocRefrescaEstat(forca = false) {
  const user = window.fbUser;
  if (!user) return Promise.resolve(null);
  if (_jocEstatCarregant) return _jocEstatCarregant;
  if (!forca && _jocEstat && _jocEstat.uid === user.uid) return Promise.resolve(_jocEstat);
  if (!forca && Date.now() - _jocEstatIntentAt < 30 * 1000) return Promise.resolve(null);
  _jocEstatIntentAt = Date.now();
  _jocEstatCarregant = (async () => {
    let e = null;
    try { e = await window.fbJocEstat?.(); } catch (err) { e = null; }
    if (!e || !window.fbUser || window.fbUser.uid !== user.uid) return null;
    _jocEstat = { ...e, dies: { ...(e.dies || {}) }, uid: user.uid };
    jocAdoptaRemota();
    return _jocEstat;
  })().finally(() => { _jocEstatCarregant = null; });
  return _jocEstatCarregant;
}

// Les partides d'avui jugades en un altre dispositiu manen: són les que ja compten. Si aquí no
// se n'havia començat cap (o no s'havia acabat, o n'hi ha una altra), es refà la d'allà. Els dos
// jocs. Torna si n'ha refet alguna.
function jocAdoptaRemota() {
  if (!_jocEstat || !_jocDia || _jocDia === 'prova') return false;
  let canvi = false;
  for (const m of [4, 3]) {
    const clau = jocClauDe(_jocDia, m), remot = _jocEstat.dies[clau];
    if (!remot || !Array.isArray(remot.g)) continue;
    const local = jocPartides()[clau];
    if (local && local.fi !== null && local.errors === remot.e && jocResultat(local).t === remot.t) {
      if (!local.privat) jocDesaPartida({ ...local, privat: true });
      continue;
    }
    jocDesaPartida({ ...jocPartidaDeRegistre(clau, remot.g), privat: true });
    canvi = true;
    if (_jocRepte && _jocRepte.clau === clau) {
      _jocSel = [];
      // Només si aquí s'hi havia jugat: obrir un tauler ja crea la partida (sense «Comença», 21/12).
      _jocMissatge = local && local.intents && local.intents.length ? 'Ja havies jugat aquest repte en un altre dispositiu: compta aquella partida.' : '';
    }
  }
  return canvi;
}

// Amb quin nom surt al rànquing: el pseudònim d'aquest dispositiu, si és el reservat del
// compte. Si no (l'ha buidat, o el d'aquí és vell), aquell dia no va al rànquing.
function jocPerfilRanquing() {
  if (!_jocEstat || !_jocEstat.ranquing || !_jocEstat.lid) return null;
  const pseudonim = typeof getPseudo === 'function' ? getPseudo() : '';
  if (!pseudonimValid(pseudonim) || clauPseudonim(pseudonim) !== _jocEstat.clau) return null;
  return { lid: _jocEstat.lid, pseudonim, clau: _jocEstat.clau };
}

// Puja el que falti de les partides acabades d'aquest compte. Si mentre es puja es canvia de
// compte, s'atura sense desar res: el que quedi per marcar es torna a mirar quan hi torni a entrar.
async function jocPujaPendents() {
  if (_jocPujant || !window.fbUser || !_jocEstat || _jocEstat.uid !== window.fbUser.uid) return;
  const uid = window.fbUser.uid;
  _jocPujant = true;
  let canvis = false;
  try {
    for (const p of jocPartidesAcabades().sort((a, b) => a.clau.localeCompare(b.clau))) {
      const perfil = jocPerfilRanquing();
      const volPublica = !!perfil && p.publica === undefined;
      if (p.privat && !volPublica) continue;
      const res = jocResultat(p);
      const r = await window.fbJocPuja?.(p.clau, jocSetmanaDe(p.clau), res, volPublica ? perfil : null);
      if (!r || !window.fbUser || window.fbUser.uid !== uid || !_jocEstat) break;
      if (!r.ok && r.reason === 'un-altre') {
        // Jugada en un altre dispositiu abans de pujar aquesta: mana aquella.
        _jocEstat.dies[p.clau] = r.remot;
        if (_jocDia && p.clau.slice(0, 8) === _jocDia) jocAdoptaRemota();
        else jocDesaPartida({ ...p, privat: true });
        canvis = true;
        continue;
      }
      if (!r.ok) break;   // sense connexió: ja es tornarà a provar
      _jocEstat.dies[p.clau] = res;
      jocDesaPartida({ ...p, privat: true, ...(volPublica ? { publica: !!r.publica } : {}) });
      canvis = true;
    }
  } finally {
    _jocPujant = false;
  }
  if (canvis) _jocRanquing = null;
}

// En iniciar o tancar la sessió (REFRESCOS_SESSIO d'index.html). No torna cap promesa llarga:
// l'Inici no ha d'esperar el joc. Sense partides per pujar i fora del joc, no llegeix res.
function jocSessioCanvia(user) {
  jocPujaOrigen(user);
  const l = jocLocal(), uid = user ? user.uid : null;
  if ((l.compte || null) !== uid) {
    jocDesaLocal({ ...l, compte: uid });
    _jocSel = []; _jocMissatge = ''; _jocErrorRanquing = '';
  }
  // El tauler obert era d'un altre compte: es torna a les targetes. Si es quedés obert, en
  // començaria una de nova i el temps ja comptaria.
  if (_jocMida && !jocPartidaActual()) { _jocMida = null; _jocRepte = null; }
  _jocEstat = null;
  _jocEstatIntentAt = 0;
  _jocRanquing = null;
  if (typeof _navState !== 'undefined' && _navState.screen === 'joc') { renderJoc(); return; }
  jocRefrescaTargeta();
  if (user && jocPartidesAcabades().some(p => !p.privat)) {
    jocRefrescaEstat().then(e => e && jocPujaPendents());
  }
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

// ── La mesura de la porta (1/01/2027) ──
// A lligamots.cat, la pàgina compta amb Umami qui comença, fins on arriba, qui acaba i qui
// comparteix (portaMesura, a la porta). Aquí només se li diu què ha passat: la mida, els errors,
// els grups i si hi ha la sessió iniciada o no. Mai cap identificador ni cap paraula triada.
// A l'app no es compta res (Data Safety), ni a cap lloc les partides de prova.
function jocMesura(que, dades = {}) {
  if (!jocALaPorta() || jocModeProva() || typeof portaMesura !== 'function') return;
  const compte = window.fbUser ? 'si' : window.fbUser === null ? 'no' : 'no-se-sap';
  try { portaMesura(que, { ...dades, compte }); } catch (e) {}   // el joc no depèn mai de la mesura
}

// ── Pantalla ──
// En obrir el joc surten dues targetes, una per tauler (4×4 i 3×3), amb com ha anat cada un
// (decisió de l'usuari del 21/12). En tocar-ne una, surt el tauler i comença a comptar el temps:
// el del tauler que no es juga no compta.
let _jocDia = null;          // el dia dels reptes carregats (AAAAMMDD) o 'prova'
let _jocReptes = { 4: null, 3: null };   // els reptes del dia, amb la seva clau; null si no n'hi ha
let _jocMida = null;         // el tauler obert (4 o 3), o null: les targetes
let _jocRepte = null;        // el repte del tauler obert
let _jocCarregant = false;
let _jocSel = [];            // la selecció en curs (no es desa)
let _jocMissatge = '';
let _jocPestanya = 'avui';   // al final: 'avui', 'setmana' o 'xifres'
let _jocTaula = null;        // el rànquing obert des de les targetes: 4 o 3 (el d'avui d'aquell tauler), 'setmana', o null
let _jocRanquing = null;     // { setmana, parts, t } o { setmana, error: true, t }
let _jocRanquingCarregant = false;
let _jocErrorRanquing = '';  // l'error d'entrar al rànquing

// Un repte ben format per a la seva mida: tants grups com la mida, i cada un amb tantes paraules.
function jocRepteValid(r, m) {
  return !!r && Array.isArray(r.grups) && r.grups.length === m
    && r.grups.every(g => g && Array.isArray(g.paraules) && g.paraules.length === m);
}

// ── La lectura directa dels reptes (24/12/2026) ──
// Els reptes es demanen a Firestore per HTTP, sense esperar els 190 KB de Firebase: amb un 4G fluix,
// a la primera visita surten uns 2 s abans. Les regles són les mateixes (només el del dia) i no
// cal ni compte ni clau. Si falla o triga massa, es llegeixen amb Firebase, com sempre.
const JOC_REPTES_URL = 'https://firestore.googleapis.com/v1/projects/apren-catala/databases/(default)/documents/jocReptes/';
const JOC_DIRECTE_MAX_MS = 4000;
// Un valor de l'API de Firestore ({stringValue: …}, {mapValue: {fields: …}}…) com el donaria Firebase.
function jocValorFirestore(v) {
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, jocValorFirestore(x)]));
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(jocValorFirestore);
  if ('integerValue' in v) return Number(v.integerValue);   // l'API els dona com a text
  return Object.values(v)[0];
}
async function jocRepteDirecte(clau) {
  if (typeof fetch !== 'function' || typeof AbortController !== 'function') return null;
  const talla = new AbortController(), rellotge = setTimeout(() => talla.abort(), JOC_DIRECTE_MAX_MS);
  try {
    const res = await fetch(JOC_REPTES_URL + clau, { signal: talla.signal, cache: 'no-store' });
    if (!res.ok) return null;
    const d = jocValorFirestore({ mapValue: await res.json() });
    return jocRepteValid(d, jocMidaDe(clau)) ? { num: d.num, grups: d.grups } : null;
  } catch (e) { return null; } finally { clearTimeout(rellotge); }
}
// Els de les claus demanades, en el mateix ordre: directes i, els que no hagin arribat, amb Firebase.
async function jocLlegeixReptes(claus) {
  const r = await Promise.all(claus.map(jocRepteDirecte));
  if (r.every(Boolean)) return r;
  await jocEsperaFirebase();
  return Promise.all(claus.map((clau, i) => r[i] || window.fbJocRepte?.(clau)));
}

// El joc es pinta abans que firebase.js s'hagi carregat (és un mòdul: va l'últim). Fins al
// 24/12/2026 no s'esperava, i sortia «No s'han pogut carregar» fins que Firebase deia si hi havia
// sessió. S'espera uns 10 s com a molt; sense connexió, gens.
const JOC_ESPERA_MS = 50, JOC_ESPERES_MAX = 200;
async function jocEsperaFirebase() {
  for (let i = 0; i < JOC_ESPERES_MAX && !window.fbJocRepte; i++) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    await new Promise(r => setTimeout(r, JOC_ESPERA_MS));
  }
}

async function jocCarregaReptes() {
  if (jocModeProva()) return { dia: 'prova', 4: { ...JOC_REPTE_PROVA, clau: 'prova' }, 3: { ...JOC_REPTE_PROVA_3, clau: 'prova-3' } };
  const dia = String(diaMadrid(Date.now()));
  const [r4, r3] = await jocLlegeixReptes([4, 3].map(m => jocClauDe(dia, m)));
  return { dia,
           4: jocRepteValid(r4, 4) ? { ...r4, clau: jocClauDe(dia, 4) } : null,
           3: jocRepteValid(r3, 3) ? { ...r3, clau: jocClauDe(dia, 3) } : null };
}

// A lligamots.cat (la porta, des del 22/12) el joc és sol: no hi ha Inici on tornar. La porta
// declara JOC_PORTA = true abans de carregar joc.js.
function jocALaPorta() { return typeof JOC_PORTA !== 'undefined' && JOC_PORTA === true; }
function jocCapcaleraHTML() {
  const enrere = _jocMida || _jocTaula
    ? `<button onclick="jocTriaTauler(null)" style="background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer;padding:0;margin-bottom:14px;display:flex;align-items:center;gap:4px;">← Els reptes d'avui</button>`
    : jocALaPorta() ? '' : `<button onclick="showTab('menu')" style="background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer;padding:0;margin-bottom:14px;display:flex;align-items:center;gap:4px;">← Inici</button>`;
  return `${enrere}
    <div class="joc-titol"><div style="font-family:'Fraunces',serif;font-size:24px;color:var(--heading);">${escText(JOC_NOM)}</div>
      <button type="button" class="joc-ajuda-btn" aria-label="Com es juga" title="Com es juga" onclick="jocObreAjuda()">?</button></div>`;
}

// ── Com es juga (21/12/2026): darrere del «?», sense pantalla «Comença» ──
// L'explicació és en una finestra que s'obre amb el «?» i no atura el temps. La primera vegada
// d'aquest dispositiu surt sola damunt de les targetes, on encara no compta cap temps: llegir com
// es juga no ha de comptar. Amb un tauler obert, explica aquell tauler.
let _jocAjuda = null;          // la finestra oberta (un element), o null
function jocAjudaVista() { return !!jocLocal().ajudaVista; }
function jocAjudaHTML(m) {
  const p = t => `<p style="margin:0 0 10px;line-height:1.55;">${t}</p>`;
  if (!m) {
    return p('Cada dia hi ha dos reptes: el <strong>4×4</strong>, amb setze paraules amagades en quatre grups de quatre, i el <strong>3×3</strong>, més senzill, amb nou paraules en tres grups de tres. Cada grup té alguna cosa en comú: el significat, l\'ortografia, la gramàtica…')
      + p('Tria les paraules d\'un grup i prem <strong>Comprova</strong>. Si totes menys una són del mateix grup, et dirà «Gairebé». Al quart error, la partida s\'acaba.')
      + `<p style="margin:0 0 16px;line-height:1.55;color:var(--muted);font-size:14px;">El temps comença a comptar quan surt el tauler. Al rànquing de la setmana sumen tots dos.</p>`;
  }
  const [n, quantes] = m === 3 ? ['nou', 'tres'] : ['setze', 'quatre'];
  return p(`Hi ha ${n} paraules amagades en ${quantes} grups de ${quantes}. Cada grup té alguna cosa en comú: el significat, l'ortografia, la gramàtica…`)
    + p(`Tria'n ${quantes} i prem <strong>Comprova</strong>. Si ${m === 3 ? 'dues de les tres' : 'tres de les quatre'} són del mateix grup, et dirà «Gairebé». Al quart error, la partida s'acaba.`)
    + `<p style="margin:0 0 16px;line-height:1.55;color:var(--muted);font-size:14px;">El temps compta des que surt el tauler. Un repte de cada tauler al dia.</p>`;
}
function jocObreAjuda(primera = false) {
  if (_jocAjuda || typeof document === 'undefined' || !document.createElement) return;
  const el = document.createElement('div');
  el.className = 'ct-modal-overlay';
  el.innerHTML = `<div class="ct-modal" role="dialog" aria-label="Com es juga" style="max-width:380px;text-align:left;">
      <div style="font-family:'Fraunces',serif;font-size:19px;color:var(--heading);margin-bottom:12px;">Com es juga</div>
      ${jocAjudaHTML(_jocMida)}
      <button type="button" class="ct-btn primary" style="width:100%;" onclick="jocTancaAjuda()">${primera ? 'Som-hi' : 'D\'acord'}</button>
    </div>`;
  document.body.appendChild(el);
  _jocAjuda = el;
}
function jocTancaAjuda() {
  if (_jocAjuda) _jocAjuda.remove();
  _jocAjuda = null;
  if (!jocAjudaVista()) {
    try { localStorage.setItem(JOC_KEY, JSON.stringify({ ...jocLocal(), ajudaVista: true })); } catch (e) {}
  }
}

async function renderJoc() {
  const body = document.getElementById('ct-body');
  if (!body) return;
  const avui = jocModeProva() ? 'prova' : String(diaMadrid(Date.now()));
  if (_jocDia !== avui) {
    // Un dia nou (o el primer cop): es carreguen els dos reptes i es torna a les targetes.
    _jocMida = null; _jocRepte = null; _jocTaula = null;
    body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}<p style="color:var(--muted);">Carregant els reptes d'avui…</p></div>`;
    if (_jocCarregant) return;
    _jocCarregant = true;
    let r = null;
    try { r = await jocCarregaReptes(); } catch (e) { r = null; }
    _jocCarregant = false;
    _jocSel = []; _jocMissatge = '';
    // El que en sap el núvol es torna a llegir, per si ja s'han jugat en un altre dispositiu.
    _jocEstat = null; _jocEstatIntentAt = 0; _jocRanquing = null;
    if (r && (r[4] || r[3])) { _jocDia = r.dia; _jocReptes = { 4: r[4], 3: r[3] }; }
    else { _jocDia = null; _jocReptes = { 4: null, 3: null }; }
    if (_navState.screen !== 'joc') return;   // ja s'ha canviat de pantalla
    if (!_jocDia) {
      body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}<div class="ct-card"><p style="margin:0;">No s'han pogut carregar els reptes d'avui. Comprova la connexió i torna-ho a provar.</p>
        <button type="button" class="ct-btn primary" style="margin-top:12px;" onclick="renderJoc()">Torna-ho a provar</button></div></div>`;
      return;
    }
  }
  let p = null;
  if (!_jocMida && _jocTaula) {
    body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}${jocTaulesHTML()}</div>`;
  } else if (!_jocMida) {
    body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}${jocTriaHTML()}</div>`;
    if (!jocAjudaVista()) jocObreAjuda(true);
  } else {
    const m = _jocMida;
    p = jocPartides()[_jocRepte.clau];
    // Sense partida, comença ara mateix: el temps compta des que surt el tauler.
    if (!p) {
      p = jocPartidaNova(_jocRepte.clau, Date.now()); jocDesaPartida(p); _jocSel = [];
      jocMesura('comenca', { mida: m });
    }
    body.innerHTML = `<div class="joc">${jocCapcaleraHTML()}
      <div style="font-size:13px;color:var(--muted);margin-bottom:14px;">${_jocRepte.prova ? `Repte de prova ${m}×${m}: no compta per a res` : `${m}×${m} · Repte núm. ${_jocRepte.num}`}</div>
      ${p.fi === null ? jocTaulerHTML(p) : jocFinalHTML(p)}
    </div>`;
    jocAjustaFitxes();
  }
  // Amb sessió: si les d'avui ja s'han jugat en un altre dispositiu, es veuen aquelles; i, al
  // final, la partida es puja i es carrega el rànquing. Res d'això torna a pintar si no ha canviat res.
  const ambRanquing = !!_jocTaula || (!!p && p.fi !== null);
  if (window.fbUser && !jocModeProva() && !(_jocEstat && _jocEstat.uid === window.fbUser.uid)) {
    jocRefrescaEstat().then(async e => {
      if (e) await jocPujaPendents();
      if (_navState.screen !== 'joc') return;
      if (e) renderJoc();
      else if (ambRanquing) jocCarregaRanquing();   // sense l'estat, el rànquing igualment
    });
  } else if (ambRanquing) {
    jocCarregaRanquing();
  }
}

// Les dues targetes: el tauler, la mida i, si ja s'hi ha jugat, com ha anat avui.
const JOC_MOSTRA = { 4: '0213312020131302', 3: '021102210' };
function jocEstatTaulerText(r) {
  if (!r) return 'Avui no s\'ha pogut carregar';
  const p = jocPartides()[r.clau];
  if (!p) return '';
  if (p.fi === null) return 'A mitges';
  if (!jocResolta(p)) return 'No resolt';
  return `${p.errors ? `Resolt amb ${jocErrorsText(p.errors)}` : 'Perfecte'} · ${jocFormataTemps(jocSegons(p))}`;
}
function jocTriaHTML() {
  const cartes = [4, 3].map(m => {
    const r = _jocReptes[m], estat = jocEstatTaulerText(r);
    const celes = [...JOC_MOSTRA[m]].map(c => `<i class="joc-g${c}"></i>`).join('');
    return `<button type="button" class="joc-carta" onclick="jocTriaTauler(${m})"${r ? '' : ' disabled'}>
        <span class="joc-mostra joc-m${m}" aria-hidden="true">${celes}</span>
        <b>${m}×${m}</b>
        <span>${m === 4 ? '16 paraules<br>4 grups' : '9 paraules<br>3 grups'}</span>
        ${estat ? `<small>${estat}</small>` : ''}
      </button>`;
  }).join('');
  return `<div style="font-size:13px;color:var(--muted);margin-bottom:14px;">${_jocDia === 'prova' ? 'Reptes de prova: no compten per a res' : 'Els reptes d\'avui'}</div>
    <div class="joc-tria">${cartes}</div>
    <button type="button" class="ct-btn secondary" style="width:100%;margin:0 0 10px;" onclick="jocVeuRanquing(4)">Mira el rànquing</button>
    <button type="button" class="ct-btn secondary" style="width:100%;margin:0 0 14px;" onclick="jocComparteix()">${JOC_AVIONET}Comparteix el joc</button>
    ${Object.values(JOC_COPIA).includes(_jocMissatge) ? `<div class="joc-missatge" role="status" aria-live="polite">${escText(_jocMissatge)}</div>` : ''}
    <p class="joc-nota">El temps comença a comptar quan surt el tauler. Al rànquing de la setmana sumen tots dos.</p>`;
}

// El rànquing sense haver de jugar (24/12/2026, petició de l'usuari): el d'avui de cada tauler i el de
// la setmana, des de les targetes. No obre cap tauler: no comença cap temps.
function jocVeuRanquing(quin) {
  _jocMida = null; _jocRepte = null; _jocSel = []; _jocMissatge = '';
  _jocTaula = [4, 3, 'setmana'].includes(quin) ? quin : 4;
  renderJoc();
}
function jocTaulesHTML() {
  const pestanyes = [[4, 'Avui 4×4'], [3, 'Avui 3×3'], ['setmana', 'Setmana']];
  return `<div class="joc-extres" style="margin-top:12px;">
      <div class="joc-pestanyes" role="tablist">${pestanyes.map(([k, t]) =>
        `<button type="button" role="tab" aria-selected="${_jocTaula === k}" class="joc-pestanya${_jocTaula === k ? ' activa' : ''}" onclick="jocVeuRanquing(${typeof k === 'number' ? k : `'${k}'`})">${t}</button>`).join('')}</div>
      <div id="joc-extra" role="tabpanel">${jocRanquingHTML(_jocTaula === 'setmana' ? 'setmana' : 'avui')}</div>
    </div>`;
}

// ── La targeta de l'Inici (22/12/2026, proposta A) ──
// Entre les accions i la lliga, amb com van els reptes d'avui. Surt del que sap aquest dispositiu,
// sense llegir res del núvol: qui ha jugat en un altre ho veu en obrir el joc.
function jocTargetaText() {
  const dia = jocModeProva() ? 'prova' : String(diaMadrid(Date.now())), partides = jocPartides();
  // Si avui ja s'han carregat els reptes i un dels dos no hi és, no se'n parla.
  const mides = [4, 3].filter(m => _jocDia !== dia || _jocReptes[m]);
  const nom = m => `${m}×${m}`, p = m => partides[jocClauDe(dia, m)];
  const fets = mides.filter(m => p(m) && p(m).fi !== null), mitges = mides.filter(m => p(m) && p(m).fi === null);
  if (fets.length === mides.length) return fets.length === 2 ? 'Reptes d\'avui fets' : 'Repte d\'avui fet';
  const falta = mitges.length ? `Tens el ${nom(mitges[0])} a mitges` : `Et queda el ${nom(mides.find(m => !fets.includes(m)))}`;
  if (fets.length) return `${nom(fets[0])} fet · ${falta}`;
  return mitges.length ? falta : `El joc de paraules d'avui: ${mides.map(nom).join(' i ')}`;
}
function jocTargetaInner() {
  return `<span class="joc-mostra joc-m3" aria-hidden="true">${[...JOC_MOSTRA[3]].map(c => `<i class="joc-g${c}"></i>`).join('')}</span>
    <span class="joc-targeta-text"><b>${escText(JOC_NOM)}</b><span>${jocTargetaText()}</span></span>
    <span class="joc-targeta-fletxa" aria-hidden="true">›</span>`;
}
function jocTargetaHTML() {
  if (!jocVisible()) return '';
  return `<button type="button" id="joc-targeta" class="ct-card joc-targeta" onclick="showTab('joc')">${jocTargetaInner()}</button>`;
}
// En canviar de compte, al seu lloc (com la de la lliga). Si no s'és a l'Inici, no existeix.
function jocRefrescaTargeta() {
  const el = document.getElementById('joc-targeta');
  if (el) el.innerHTML = jocTargetaInner();
}

function jocTriaTauler(m) {
  if (m !== 3 && m !== 4) m = null;
  if (m && !_jocReptes[m]) return;
  _jocMida = m; _jocTaula = null;
  _jocRepte = m ? _jocReptes[m] : null;
  _jocSel = []; _jocMissatge = ''; _jocPestanya = 'avui';
  renderJoc();
}

// El rànquing de la setmana d'avui, del servidor. Un cop per minut com a molt, si no es força.
async function jocCarregaRanquing(forca = false) {
  if (!window.fbUser || _jocRanquingCarregant) return;
  const setmana = jocSetmanaDe(jocAvui());
  if (!forca && _jocRanquing && _jocRanquing.setmana === setmana && Date.now() - _jocRanquing.t < 60 * 1000) return;
  _jocRanquingCarregant = true;
  if (_jocEstat && !_jocPujant) await jocPujaPendents();
  try { _jocRanquing = { setmana, parts: await window.fbJocRanquing(setmana), t: Date.now() }; }
  catch (e) { _jocRanquing = { setmana, error: true, t: Date.now() }; }
  _jocRanquingCarregant = false;
  if (_navState.screen === 'joc' && document.getElementById('joc-extra')) renderJoc();
}
function jocAvui() { return _jocDia && _jocDia !== 'prova' ? _jocDia : String(diaMadrid(Date.now())); }
// La clau del rànquing del dia del tauler obert, o del que es mira des de les targetes (a la prova, el de debò d'avui).
function jocMidaVista() { return _jocMida || (_jocTaula === 3 ? 3 : 4); }
function jocClauAvui() { return jocClauDe(jocAvui(), jocMidaVista()); }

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

function jocGrupHTML(g, ambExplicacio) {
  const gr = _jocRepte.grups[g];
  const teoria = ambExplicacio && gr.teoria && typeof THEORY !== 'undefined' && THEORY[gr.teoria]
    ? ` <button type="button" class="joc-teoria" data-tema="${escText(gr.teoria)}" onclick="obreTeoriaTema(this.dataset.tema)">Teoria: ${escText(gr.teoria)}</button>` : '';
  // L'etiqueta del tipus de grup (Ortografia, Gramàtica, Frases fetes), només a la solució i només
  // als grups que en tenen: els de lèxic no en porten (decisió del 9/12/2026).
  const tipus = ambExplicacio && gr.tipus ? ` <span class="joc-tipus">${escText(gr.tipus)}</span>` : '';
  return `<div class="joc-grup joc-g${g}">
      <div class="joc-grup-nom">${escText(gr.nom)}${tipus}</div>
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
  const m = jocMidaDe(p.clau);
  const fitxes = p.ordre.map(i => {
    const sel = _jocSel.includes(i);
    return `<button type="button" class="joc-fitxa${sel ? ' sel' : ''}" aria-pressed="${sel}" onclick="jocToca(${i})"><span>${escText(jocParaula(_jocRepte, i))}</span></button>`;
  }).join('');
  return `${p.trobats.map(g => jocGrupHTML(g, false)).join('')}
      <div class="joc-tauler${m === 3 ? ' joc-t3' : ''}">${fitxes}</div>
      <div class="joc-missatge" role="status" aria-live="polite">${escText(_jocMissatge)}</div>
      ${jocErrorsHTML(p)}
      <div class="joc-botons">
        <button type="button" class="ct-btn secondary" onclick="jocBarrejaTauler()">Barreja</button>
        <button type="button" class="ct-btn secondary" onclick="jocDesfes()"${_jocSel.length ? '' : ' disabled'}>Desfés</button>
        <button type="button" class="ct-btn primary" onclick="jocComprova()"${_jocSel.length === m ? '' : ' disabled'}>Comprova</button>
      </div>`;
}

function jocFinalHTML(p) {
  const resolta = jocResolta(p), m = jocMidaDe(p.clau);
  // Primer els grups en l'ordre que s'han trobat; després, si no s'ha resolt, els que faltaven.
  const ordre = [...p.trobats, ...[...Array(m).keys()].filter(g => !p.trobats.includes(g))];
  // L'altre tauler d'avui, si encara no s'ha acabat: al rànquing de la setmana sumen tots dos.
  const altra = m === 4 ? 3 : 4, ra = _jocReptes[altra], pa = ra && jocPartides()[ra.clau];
  const altraBtn = ra && !(pa && pa.fi !== null)
    ? `<button type="button" class="ct-btn secondary" style="width:100%;margin:10px 0 0;" onclick="jocTriaTauler(${altra})">Juga el ${altra}×${altra} d'avui</button>` : '';
  const titol = resolta
    ? (p.errors === 0 ? 'Perfecte!' : 'Resolt!')
    : 'Aquesta vegada no ha pogut ser';
  const detall = resolta
    ? `${p.errors === 0 ? 'Sense cap error' : `Amb ${jocErrorsText(p.errors)}`}, en ${jocFormataTemps(jocSegons(p))}.`
    : `Quatre errors. Aquests eren els grups:`;
  const punts = jocPuntsText(p, !!(window.fbUser && _jocEstat && _jocEstat.ranquing));
  return `<div class="ct-card" style="margin-bottom:12px;">
      <div style="font-family:'Fraunces',serif;font-size:20px;color:var(--heading);margin-bottom:4px;">${titol}</div>
      ${punts ? `<div style="font-weight:600;color:var(--heading);margin-bottom:4px;">${punts}</div>` : ''}
      <div style="color:var(--text-soft);">${detall}</div>
    </div>
    ${ordre.map(g => jocGrupHTML(g, true)).join('')}
    <div class="joc-botons" style="margin-top:14px;">
      <button type="button" class="ct-btn primary" onclick="jocComparteix()">${JOC_AVIONET}Comparteix el joc</button>
      ${_jocRepte.prova ? `<button type="button" class="ct-btn secondary" onclick="jocTornaAComencar()">Torna a començar</button>` : ''}
    </div>
    <div class="joc-missatge" role="status" aria-live="polite">${escText(_jocMissatge)}</div>
    ${_jocRepte.prova ? '' : `<p style="color:var(--muted);font-size:14px;margin-top:10px;">Demà hi haurà un repte nou.</p>`}
    ${altraBtn}
    ${jocExtresHTML()}`;
}

// ── Al final: el rànquing del dia, el de la setmana i les estadístiques ──
function jocExtresHTML() {
  const pestanyes = [['avui', 'Avui'], ['setmana', 'Setmana'], ['xifres', 'Estadístiques']];
  return `<div class="joc-extres">
      <div class="joc-pestanyes" role="tablist">${pestanyes.map(([k, t]) =>
        `<button type="button" role="tab" aria-selected="${_jocPestanya === k}" class="joc-pestanya${_jocPestanya === k ? ' activa' : ''}" onclick="jocTriaPestanya('${k}')">${t}</button>`).join('')}</div>
      <div id="joc-extra" role="tabpanel">${_jocPestanya === 'xifres' ? jocXifresHTML() : jocRanquingHTML(_jocPestanya)}</div>
    </div>`;
}

function jocRanquingHTML(quin) {
  // Encara no se sap si hi ha sessió: no s'ha de demanar un compte a qui ja hi ha entrat.
  if (window.fbUser === undefined) return `<p class="joc-nota">Carregant el rànquing…</p>`;
  if (!window.fbUser) {
    const google = typeof _googleSVG === 'string' ? _googleSVG : '';
    return `<p class="joc-nota">${_jocTaula ? 'Per veure el rànquing i sortir-hi cal un compte. El que ja hagis jugat avui també hi comptarà.' : 'Per sortir al rànquing cal un compte. Si te\'l fas ara, la partida d\'avui també hi compta.'}</p>
      <button type="button" class="ct-btn primary" style="width:100%;display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:10px;" onclick="fbHandleSignIn()">${google} Continua amb Google</button>
      <button type="button" class="ct-btn secondary" style="width:100%;margin:0;" onclick="showEmailAuthModal()">Entra amb correu i contrasenya</button>`;
  }
  const r = _jocRanquing;
  if (!r || r.setmana !== jocSetmanaDe(jocAvui())) return `<p class="joc-nota">Carregant el rànquing…</p>`;
  if (r.error) {
    return `<p class="joc-nota">No s'ha pogut carregar el rànquing.</p>
      <button type="button" class="ct-btn secondary" style="width:100%;margin:0;" onclick="jocCarregaRanquing(true)">Torna-ho a provar</button>`;
  }
  const lid = _jocEstat && _jocEstat.lid;
  const files = quin === 'avui' ? jocRanquingDia(r.parts, jocClauAvui()) : jocRanquingSetmana(r.parts);
  const llista = files.length
    ? `<div class="joc-llista">${files.map(f => jocFilaHTML(f, quin, !!lid && f.lid === lid)).join('')}</div>`
    : `<p class="joc-nota">${quin === 'avui' ? 'Avui encara no hi surt ningú.' : 'Aquesta setmana encara no hi surt ningú.'}</p>`;
  const m = jocMidaVista();
  const com = quin === 'avui'
    ? `És el del ${m}×${m}: cada tauler té el seu. ${m === 3 ? '5 punts si el resols sense errors, 4 amb un error i 3 amb dos o tres' : '8 punts si el resols sense errors, 7 amb un error, 6 amb dos i 5 amb tres'}. Si no el resols, 1 punt per jugar i 1 més per cada grup trobat. Si hi ha empat a punts, primer qui ha fet menys temps.`
    : 'Sumen els dos taulers. El 4×4 dona 8 punts si el resols sense errors, 7 amb un error, 6 amb dos i 5 amb tres; el 3×3, 5 punts sense errors, 4 amb un error i 3 amb dos o tres. Si no el resols, 1 punt per jugar i 1 més per cada grup trobat. Si hi ha empat, guanya qui ha fet menys temps en total. La setmana va de dilluns a diumenge.';
  return `${llista}
    <details class="joc-com"><summary>Com es classifica?</summary><p>${com}</p></details>
    ${_jocEstat && _jocEstat.ranquing ? jocSurtHTML() : jocEntraHTML()}`;
}

function jocFilaHTML(f, quin, mi) {
  // El del dia, en punts com el de la setmana (24/12/2026): els errors i el «No resolt» d'una altra persona
  // no s'ensenyen.
  const punts = f.punts;
  const dada = `${punts} ${punts === 1 ? 'punt' : 'punts'}`;
  const sota = `<div class="joc-fila-sota">${quin === 'setmana' ? `${f.dies === 1 ? '1 dia' : `${f.dies} dies`} · ` : ''}${jocFormataTemps(f.t)}</div>`;
  return `<div class="joc-fila${mi ? ' meva' : ''}">
      <div class="joc-fila-pos">${f.posicio}</div>
      <div class="joc-fila-nom">${escText(f.pseudonim)}${mi ? ' (tu)' : ''}${sota}</div>
      <div class="joc-fila-dada">${dada}</div>
    </div>`;
}

// Entrar al rànquing és un acte propi (com «Participa!» a la lliga): tocar el botó. Amb un
// pseudònim vàlid, només el botó; si no en té, el camp.
function jocEntraHTML() {
  if (_jocRepte && _jocRepte.prova) return `<p class="joc-nota">Al repte de prova, el rànquing només es mira.</p>`;
  if (!_jocEstat) return '';   // encara no se sap si hi surt
  const pseudo = typeof getPseudo === 'function' ? getPseudo() : '';
  const valid = pseudonimValid(pseudo);
  const porta = jocALaPorta();   // qui hi juga pot no saber res de l'app
  return `<div class="joc-entra">
      ${valid
        ? `<p class="joc-nota">No hi surts. Si hi entres, hi sortiràs com a <strong>${escText(pseudo)}</strong>${porta ? '' : ', el teu pseudònim de l\'app'}.</p>`
        : `<p class="joc-nota">No hi surts. Per entrar-hi, tria un pseudònim${porta ? '. Si també fas servir AprènCatalà, hi serà el mateix.' : ': serà el mateix a tota l\'app.'}</p>
           <label for="joc-pseudo" class="joc-etiqueta">EL TEU PSEUDÒNIM</label>
           <input id="joc-pseudo" class="ct-input" style="margin-top:0;" maxlength="${typeof PSEUDO_MAX === 'number' ? PSEUDO_MAX : 15}" placeholder="Com vols sortir al rànquing" value="${escText(pseudo)}">`}
      <div id="joc-ranquing-error" role="alert" class="joc-error">${escText(_jocErrorRanquing)}</div>
      <button type="button" id="joc-entra" class="ct-btn primary" style="width:100%;margin:0;" onclick="jocEntraRanquing()">Entra al rànquing</button>
    </div>`;
}
function jocSurtHTML() {
  return `<button type="button" class="joc-enllac" onclick="jocSurtRanquing()">Surt del rànquing</button>`;
}

// Els resultats de tots els dies: els del núvol i els d'aquest dispositiu (on discrepen, mana
// el del núvol, que és el que compta).
function jocDiesTots() {
  const dies = {};
  for (const p of jocPartidesAcabades()) dies[p.clau] = { e: p.errors };
  if (_jocEstat && window.fbUser && _jocEstat.uid === window.fbUser.uid) {
    for (const [k, v] of Object.entries(_jocEstat.dies || {})) dies[k] = { e: v.e };
  }
  return dies;
}

// Les del tauler obert: cada joc té les seves (decisió del 21/12).
function jocXifresHTML() {
  const m = _jocMida || 4;
  const dies = jocDiesDeMida(jocDiesTots(), m);
  const s = jocEstadistiques(dies, String(diaMadrid(Date.now())));
  const nota = window.fbUser ? '' : `<p class="joc-nota">Són les d'aquest dispositiu. Amb un compte, es guarden al núvol i les veus a tot arreu.</p>`;
  if (!s.partides) return `<p class="joc-nota">Encara no has acabat cap repte ${m}×${m}.</p>${nota}`;
  const xifres = [[s.partides, 'Partides'], [`${s.percent} %`, 'Resoltes'], [s.perfectes, 'Perfectes'],
                  [s.ratxa, 'Ratxa'], [s.millor, 'Millor ratxa']];
  const etiquetes = ['0 errors', '1 error', '2 errors', '3 errors', 'No resolt'];
  const max = Math.max(1, ...s.distribucio);
  const avui = dies[jocAvui()];
  const barres = s.distribucio.map((n, i) => {
    const seva = avui && Math.min(avui.e, JOC_ERRORS_MAX) === i;
    return `<div class="joc-barra-fila${seva ? ' avui' : ''}">
        <div class="joc-barra-nom">${etiquetes[i]}</div>
        <div class="joc-barra-pista"><div class="joc-barra" style="width:${n ? Math.max(4, Math.round(100 * n / max)) : 0}%"></div></div>
        <div class="joc-barra-n">${n}</div>
      </div>`;
  }).join('');
  return `<div class="joc-barres-titol">Les del ${m}×${m}</div>
    <div class="joc-xifres">${xifres.map(([v, t]) =>
      `<div class="joc-xifra"><div class="joc-xifra-n">${v}</div><div class="joc-xifra-t">${t}</div></div>`).join('')}</div>
    <div class="joc-barres-titol">Com els has acabat${avui ? ' (en negreta, el d\'avui)' : ''}</div>
    <div class="joc-barres">${barres}</div>
    <p class="joc-nota" style="margin-top:10px;">La ratxa són els dies seguits que has jugat, resolts o no.</p>
    ${nota}`;
}

// ── Accions ──
function jocPartidaActual() { return _jocRepte && jocPartides()[_jocRepte.clau]; }

function jocToca(i) {
  const p = jocPartidaActual();
  if (!p || p.fi !== null || !p.ordre.includes(i)) return;
  if (_jocSel.includes(i)) _jocSel = _jocSel.filter(x => x !== i);
  else if (_jocSel.length < jocMidaDe(p.clau)) _jocSel = [..._jocSel, i];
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
  gairebe: { 4: 'Gairebé: tres són del mateix grup.', 3: 'Gairebé: dues són del mateix grup.' },
  error: 'No és un grup.',
  repetit: 'Aquesta combinació ja l\'has provada.',
};

function jocComprova() {
  const p = jocPartidaActual();
  if (!p || p.fi !== null || _jocSel.length !== jocMidaDe(p.clau)) return;
  const r = jocIntenta(p, _jocSel, Date.now());
  _jocMissatge = r.tipus === 'gairebe' ? JOC_MISSATGES.gairebe[jocMidaDe(p.clau)] : JOC_MISSATGES[r.tipus] || '';
  if (r.tipus !== 'repetit') { jocDesaPartida(r.partida); _jocSel = []; }
  const mesura = { mida: jocMidaDe(p.clau), grups: r.partida.trobats.length, errors: r.partida.errors };
  if (r.partida.fi !== null) jocMesura('acaba', { ...mesura, resolta: jocResolta(r.partida) ? 'si' : 'no' });
  else if (r.tipus === 'encert') jocMesura('grup', mesura);
  if (r.partida.fi !== null) {
    _jocMissatge = '';
    _jocRanquing = null;   // el rànquing es torna a llegir, amb aquesta partida pujada
    _jocPestanya = 'avui';
  }
  renderJoc();
}

function jocTriaPestanya(k) {
  _jocPestanya = ['avui', 'setmana', 'xifres'].includes(k) ? k : 'avui';
  renderJoc();
}

async function jocEntraRanquing() {
  if (!window.fbUser || (_jocRepte && _jocRepte.prova)) return;
  const camp = document.getElementById('joc-pseudo');
  const pseudo = (camp ? camp.value : getPseudo()).trim();
  _jocErrorRanquing = '';
  const error = text => {
    _jocErrorRanquing = text;
    const el = document.getElementById('joc-ranquing-error');
    if (el) el.textContent = text;
    const btn = document.getElementById('joc-entra');
    if (btn) { btn.disabled = false; btn.textContent = 'Entra al rànquing'; }
  };
  if (!pseudonimValid(pseudo)) { error(PSEUDO_ERROR_FORMAT); return; }
  const btn = document.getElementById('joc-entra');
  if (btn) { btn.disabled = true; btn.textContent = 'Un moment…'; }
  const clau = clauPseudonim(pseudo);
  const r = await window.fbJocEntraRanquing?.(pseudo, clau);
  if (!r || !r.ok) {
    error(r && r.reason === 'agafat' ? PSEUDO_ERROR_AGAFAT : 'No s\'ha pogut entrar al rànquing. Comprova la connexió i torna-ho a provar.');
    return;
  }
  // El pseudònim és el de tota l'app, com a la lliga (lligaEntraAmb).
  const at = Date.now();
  try { localStorage.setItem('cat_profile_v1', JSON.stringify({ pseudo, at })); } catch (e) {}
  window.fbSaveProfile?.({ pseudo, at });
  if (typeof desaLligaLocal === 'function') desaLligaLocal({ clau });
  _jocEstat = { dies: {}, ...(_jocEstat || {}), uid: window.fbUser.uid, lid: r.lid, clau, ranquing: true };
  await jocPujaPendents();   // la partida d'avui, al rànquing
  _jocRanquing = null;
  if (_navState.screen === 'joc') renderJoc();
}

// Sortir retira el consentiment: s'esborren els resultats del rànquing de totes les setmanes
// (hi porten el pseudònim). Les estadístiques es queden. Si hi torna el mateix dia, la partida
// d'avui hi torna a anar.
function jocSurtRanquing() {
  showConfirm('Si surts del rànquing, el teu pseudònim deixarà de sortir-hi i s\'esborraran els resultats que hi tenies. Les estadístiques es queden.', async () => {
    const r = await window.fbJocSurtRanquing?.();
    if (!r || !r.ok) { showAlert('No s\'ha pogut sortir del rànquing. Comprova la connexió i torna-ho a provar.'); return; }
    if (_jocEstat) _jocEstat.ranquing = false;
    const partides = jocPartides();
    for (const p of Object.values(partides)) if (p) delete p.publica;
    jocDesaPartides(partides);
    _jocRanquing = null;
    if (_navState.screen === 'joc') renderJoc();
  });
}

// L'avionet d'enviar, del color del text del botó: val per al clar i per al fosc.
const JOC_AVIONET = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-right:8px;"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>';
const JOC_COPIA = { be: 'Enllaç copiat: ja el pots enganxar on vulguis.', malament: 'No s\'ha pogut compartir.' };
async function jocComparteix() {
  const url = `https://${jocEnllac()}`;
  if (navigator.share) {
    // L'enllaç, al seu camp, com shareText d'index.html: si anava dins del text, el Chrome d'Android obria
    // un altre menú («Send to device»), sense WhatsApp ni les altres apps (24/12/2026).
    try { await navigator.share({ title: JOC_NOM, text: JOC_TEXT_COMPARTIR, url }); jocMesura('comparteix'); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }   // ha tancat el menú de compartir
  }
  // Sense menú de compartir, o si falla, es copia (24/12/2026; abans, si fallava, no es copiava res).
  const copiat = await jocCopia(`${JOC_TEXT_COMPARTIR}\n${url}`);
  if (copiat) jocMesura('comparteix');
  _jocMissatge = copiat ? JOC_COPIA.be : JOC_COPIA.malament;
  renderJoc();
}
// Copia un text. execCommand és obsolet, però és l'únic camí si el navegador no deixa fer servir el
// porta-retalls (com shareCopiaLlegat d'index.html, que la porta no té). Torna si s'ha copiat.
async function jocCopia(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  const ta = document.createElement('textarea');
  try {
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    return document.execCommand('copy');
  } catch (e) { return false; } finally { ta.remove(); }
}

// Només els reptes de prova es poden tornar a jugar.
function jocTornaAComencar() {
  if (!_jocRepte || !_jocRepte.prova) return;
  jocEsborraPartida(_jocRepte.clau);
  _jocSel = []; _jocMissatge = '';
  renderJoc();
}
