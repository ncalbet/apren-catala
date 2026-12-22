// ══ PECES COMUNES de l'app i de la porta del joc (des del 21/12/2026) ══
//
// El joc diari (joc.js) es juga dins de l'app i, sol, a lligamots.cat (decisió de l'usuari del
// 21/12: «no vull duplicats»). Totes dues pàgines carreguen aquest fitxer ABANS de joc.js i, a
// l'app, abans de l'script d'index.html, que també el fa servir. Aquí només hi va el que fan
// servir totes dues; el que és només de l'app es queda a index.html.
//
// Només declara constants i funcions: no fa res en carregar-se, no toca el DOM ni depèn de
// res de l'app. Les proves (tests_srs, tests_lliga, tests_corrector_app, tests_arrencada) el
// carreguen abans de l'script d'index.html, com el navegador.

// ── Dates de Madrid. Mateix càlcul que scripts/lliga_setmanal.cjs ──
// El formatador es crea una sola vegada: crear-ne un a cada crida és lent. L'interruptor per
// data de l'A1 d'index.html el fa servir en arrencar.
const FMT_MADRID = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Madrid', hourCycle: 'h23',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});
function partsMadrid(ms) {
  const p = Object.fromEntries(FMT_MADRID.formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, mi: +p.minute };
}
// El dia d'avui a Madrid com a enter AAAAMMDD: el que comproven les regles.
function diaMadrid(ms) {
  const p = partsMadrid(ms);
  return p.y * 10000 + p.m * 100 + p.d;
}
// La setmana de Madrid (des del 22/12, aquí: firebase.js la fa servir per al rànquing del joc,
// també a la porta, que no carrega index.html).
function dataAAAAMMDD(t) {
  return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-${String(t.getUTCDate()).padStart(2, '0')}`;
}
// Dilluns (AAAA-MM-DD) de la setmana de Madrid: és l'identificador de la setmana.
function setmanaMadrid(ms) {
  const p = partsMadrid(ms);
  const t = new Date(Date.UTC(p.y, p.m - 1, p.d));
  t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 6) % 7);
  return dataAAAAMMDD(t);
}

// Llegeix i parseja una clau de localStorage; si està corrupta retorna null en lloc de petar tota l'app
function safeParse(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); }
  catch (e) { console.warn('[Storage] Clau corrupta:', key, e); return null; }
}

// Escapa el que escriu la persona abans de posar-ho a un template d'HTML.
function escText(t) {
  return (t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Pseudònims ──
// Llargada màxima del pseudònim. Es mostra a la salutació de l'Inici i als banners, i un text
// llarg els trencaria.
const PSEUDO_MAX = 15;
// Mateix patró que pseudonimValid() de firestore.rules.
const PSEUDO_PATRO = /^[A-Za-z0-9àáèéíïòóúüçñÀÁÈÉÍÏÒÓÚÜÇÑ·' ._-]+$/;
// Clau de reserva: minúscules, sense accents, només lletres i xifres. «Marta»,
// «marta» i «Màrta» són el mateix pseudònim.
// ⚠️ Ha de donar EXACTAMENT el mateix que clauDe() de firestore.rules.
function clauPseudonim(p) {
  return (p || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}
function pseudonimValid(p) {
  return typeof p === 'string' && p.length >= 3 && p.length <= PSEUDO_MAX
    && PSEUDO_PATRO.test(p) && clauPseudonim(p).length >= 3;
}
const PSEUDO_ERROR_FORMAT = 'El pseudònim ha de tenir de 3 a 15 caràcters: lletres, xifres, espais i · \' . _ -';
const PSEUDO_ERROR_AGAFAT = 'Aquest pseudònim ja és d\'algú altre. Prova\'n un altre.';
// El pseudònim d'aquest dispositiu. Un perfil vell pot tenir només «nom» (el camp que hi havia
// abans): fa de pseudònim. Amb sessió, la còpia del compte mana si és més recent
// (syncPseudonim d'index.html).
function getPseudo() {
  const p = safeParse('cat_profile_v1') || {};
  return ((p.pseudo || p.nom || '') + '').trim().slice(0, PSEUDO_MAX);
}
