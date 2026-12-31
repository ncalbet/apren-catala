import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.9.0/firebase-app.js';
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut,
         createUserWithEmailAndPassword, signInWithEmailAndPassword,
         deleteUser, reauthenticateWithPopup, reauthenticateWithCredential, EmailAuthProvider,
         sendPasswordResetEmail, fetchSignInMethodsForEmail, linkWithPopup, linkWithCredential,
         getAdditionalUserInfo }
  from 'https://www.gstatic.com/firebasejs/11.9.0/firebase-auth.js';
import { getFirestore, doc, setDoc, getDoc, deleteDoc, updateDoc, deleteField, collection, getDocs,
         getDocFromServer, getDocsFromServer, query, where, runTransaction, getCountFromServer,
         waitForPendingWrites, writeBatch }
  from 'https://www.gstatic.com/firebasejs/11.9.0/firebase-firestore.js';
import { getMessaging, getToken, onMessage }
  from 'https://www.gstatic.com/firebasejs/11.9.0/firebase-messaging.js';

const firebaseConfig = {
  apiKey: "AIzaSyAUtluPk2OYS80QMisbYkLCMe-k3jIHUgc",
  authDomain: "apren-catala.firebaseapp.com",
  projectId: "apren-catala",
  storageBucket: "apren-catala.firebasestorage.app",
  messagingSenderId: "1017314545702",
  appId: "1:1017314545702:web:39e8e9b9e7f2581a79d6e7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// ── FCM ──
// VAPID_KEY: Firebase Console → Project settings → Cloud Messaging → Web Push certificates
const VAPID_KEY = 'BCsaPMagXIyD9H1z1cId0PgwDld_JUsMpJkrxXPUdX65OUF2dmYJluKU5fLxit4FZaRbi_yi-Voxy-L84BOMPyg';

let messaging = null;
try {
  messaging = getMessaging(app);
  onMessage(messaging, payload => {
    document.dispatchEvent(new CustomEvent('fcm-foreground-message', { detail: payload }));
  });
} catch (e) { console.warn('[FCM] No disponible en aquest navegador:', e.message); }

window.fbRequestNotifications = async () => {
  if (!messaging || !VAPID_KEY) return { ok: false, reason: 'no-vapid' };
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return { ok: false, reason: 'denied' };
    const swReg = await navigator.serviceWorker.ready;
    const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg });
    if (!token) return { ok: false, reason: 'no-token' };
    const user = auth.currentUser;
    if (user) {
      await setDoc(doc(db, 'users', user.uid),
        { fcmToken: token, notificacionsActives: true },
        { merge: true }
      );
      localStorage.setItem('notif_last_token', token);
    }
    return { ok: true };
  } catch (e) {
    console.warn('[FCM] Error:', e.code || e.message);
    return { ok: false, reason: e.code || e.message };
  }
};

// Refresc silenciós del token FCM en obrir l'app. Els tokens roten (actualització
// del navegador, neteja de dades...) i un token mort fa que el backend desactivi
// l'usuari en silenci sense que ell ho sàpiga. Si té els recordatoris actius,
// re-obtenim el token i el desem SEMPRE (no només si ha canviat): el backend pot
// haver posat notificacionsActives=false sense que el token del client hagi
// canviat, i llavors l'única via de re-activació és reescriure-ho cada sessió.
let fcmRefreshed = false;
async function refreshFcmToken(user) {
  if (fcmRefreshed || !messaging || !VAPID_KEY) return;
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  if (localStorage.getItem('notif_active') !== 'true') return;
  fcmRefreshed = true;
  try {
    const swReg = await navigator.serviceWorker.ready;
    const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: swReg });
    if (!token) return;
    await setDoc(doc(db, 'users', user.uid),
      { fcmToken: token, notificacionsActives: true },
      { merge: true }
    );
    if (token !== localStorage.getItem('notif_last_token')) console.info('[FCM] Token actualitzat');
    localStorage.setItem('notif_last_token', token);
  } catch (e) { console.warn('[FCM] Refresc de token fallit:', e.code || e.message); }
}

window.fbDisableNotifications = async () => {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await setDoc(doc(db, 'users', user.uid),
      { notificacionsActives: false },
      { merge: true }
    );
  } catch (e) { console.warn('[FCM] Error desactivant:', e.code); }
};

window.fbSaveNotifPrefs = async (prefs) => {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await setDoc(doc(db, 'users', user.uid), prefs, { merge: true });
  } catch (e) { console.warn('[FCM] Error desant preferències:', e.code); }
};

// ── Auth ──
// Si el compte s'acaba de crear en aquesta entrada (isNewUser, ho diu Firebase), avisa la pàgina
// amb «fb-compte-nou». Només l'escolta la porta del joc (lligamots.cat), per apuntar-ne l'origen.
function avisaCompteNou(cred) {
  if (getAdditionalUserInfo(cred)?.isNewUser) document.dispatchEvent(new CustomEvent('fb-compte-nou', { detail: cred.user }));
  return cred;
}
window.fbSignIn        = () => signInWithPopup(auth, provider).then(avisaCompteNou);
window.fbSignOut       = () => signOut(auth);
window.fbSignInEmail   = (email, pw) => signInWithEmailAndPassword(auth, email, pw);
window.fbRegisterEmail = (email, pw) => createUserWithEmailAndPassword(auth, email, pw).then(avisaCompteNou);
window.fbResetPassword = (email) => sendPasswordResetEmail(auth, email);
window.fbGetSignInMethods = (email) => fetchSignInMethodsForEmail(auth, email);
window.fbLinkGoogle    = () => linkWithPopup(auth.currentUser, provider);
window.fbLinkPassword  = (pw) => linkWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, pw));

// ── Progrés ──
window.fbSaveProgress = async (data) => {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await setDoc(doc(db, 'users', user.uid),
      { progress: data, progressAt: Date.now() },
      { merge: true }
    );
  } catch (e) { console.warn('[FB] Error desant progrés:', e.code); }
};

// El progrés i el perfil del núvol es llegeixen del servidor o res, com la lliga
// (vegeu llegeixEstatLliga). Tornen null si al núvol no n'hi ha i undefined si no
// s'han pogut llegir. Abans totes dues coses eren null, i una lectura fallida en obrir
// l'app (o la còpia a mitges de la memòria de Firestore) es prenia per un primer inici
// de sessió: el progrés d'aquest dispositiu trepitjava el del núvol (29/09).
window.fbLoadProgress = async () => {
  const user = auth.currentUser;
  if (!user) return undefined;
  try {
    const snap = await getDocFromServer(doc(db, 'users', user.uid));
    return (snap.exists() && snap.data().progress) ? snap.data().progress : null;
  } catch (e) { console.warn('[FB] Error carregant progrés:', e.code); return undefined; }
};

// ── Esborrar compte (requisit Google Play: eliminació de compte i dades) ──
// Esborra el document de Firestore de l'usuari i, després, el compte d'Auth.
// Si Auth demana login recent: reautentica amb Google (popup) o demana password (email).
window.fbDeleteAccount = async (password) => {
  const user = auth.currentUser;
  if (!user) return { ok: false, reason: 'no-user' };
  const ref = doc(db, 'users', user.uid);
  const providerId = user.providerData[0]?.providerId;

  // L'enquesta del corrector, si n'ha respost: se'n va amb el compte.
  const esborraEnquesta = () => deleteDoc(doc(db, 'enquestes', user.uid)).catch(() => {});

  const wipe = async () => {
    await esborraJoc(user);
    await esborraLliga(user);
    await esborraEnquesta();
    await deleteDoc(ref).catch(() => {}); // potser ja esborrat en un intent previ
    await deleteUser(user);
  };

  try {
    // El joc i la lliga primer: per saber què cal esborrar es llegeix el document de
    // l'usuari, i les regles demanen que el lid encara existeixi.
    await esborraJoc(user);
    await esborraLliga(user);
    await esborraEnquesta();
    await deleteDoc(ref);
    await deleteUser(user);
    return { ok: true };
  } catch (e) {
    if (e.code !== 'auth/requires-recent-login') {
      return { ok: false, reason: e.code || e.message };
    }
    // Cal reautenticar abans d'esborrar el compte
    try {
      if (providerId === 'google.com') {
        await reauthenticateWithPopup(user, provider);
        await wipe();
        return { ok: true };
      }
      if (providerId === 'password') {
        if (!password) return { ok: false, reason: 'need-password' };
        const cred = EmailAuthProvider.credential(user.email, password);
        await reauthenticateWithCredential(user, cred);
        await wipe();
        return { ok: true };
      }
      return { ok: false, reason: 'requires-recent-login' };
    } catch (e2) {
      return { ok: false, reason: e2.code || e2.message };
    }
  }
};

// ── Perfil ──
// El perfil (el pseudònim amb el seu segell «at», l'idioma i correctorVoluntari)
// va al mateix document que el progrés, sota «profile». Cada crida a
// fbSaveProfile només escriu els camps que porta (merge). S'esborra amb el
// compte, perquè fbDeleteAccount esborra el document sencer. Del pseudònim, qui
// guanya quan dos dispositius discrepen ho decideix index.html amb el segell «at».
// null si al núvol no n'hi ha; undefined si no s'ha pogut llegir (vegeu fbLoadProgress).
window.fbLoadProfile = async () => {
  const user = auth.currentUser;
  if (!user) return undefined;
  try {
    const snap = await getDocFromServer(doc(db, 'users', user.uid));
    return (snap.exists() && snap.data().profile) ? snap.data().profile : null;
  } catch (e) { console.warn('[FB] Error carregant perfil:', e.code); return undefined; }
};

window.fbSaveProfile = async (data) => {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await setDoc(doc(db, 'users', user.uid), { profile: data }, { merge: true });
  } catch (e) { console.warn('[FB] Error desant perfil:', e.code); }
};

// ── Enquesta del corrector (30/10/2026) ──
// Un document per persona a enquestes/{uid}: quina enquesta, quan, i les respostes tal com
// es llegeixen (clau → text curt). Les regles n'acoten les claus i les mides, i ningú no en
// llegeix res des del client. Torna si s'ha desat; index.html reintenta si no.
window.fbDesaEnquesta = async (dades) => {
  const user = auth.currentUser;
  if (!user) return false;
  try {
    await setDoc(doc(db, 'enquestes', user.uid), dades);
    return true;
  } catch (e) { console.warn('[FB] Error desant l\'enquesta:', e.code); return false; }
};

// ── Lliga setmanal ──
// Qui fa complir les normes són les regles de Firestore (firestore.rules): el sostre
// de 150 al dia, les dates de la setmana, els pseudònims únics. Aquí només es demana.
// Ningú no hi apareix amb el seu uid: cada participant té un lid aleatori, i la relació
// lid → uid viu a /lligaIds, que no pot llegir cap client.
//
// Al document privat de l'usuari hi ha:
//   lliga: { lid, dins }   dins = si ara participa (sortir no esborra el lid)
//   pseudonimClau          la clau del pseudònim reservat, per poder-lo alliberar
// Des del 09/11/2026 són LA identitat i LA reserva del compte: les regles no deixen
// canviar el lid un cop posat ni tenir dues reserves, i per això el lid i la reserva
// s'escriuen en un lot amb el document de l'usuari (vegeu fbLligaEntra i
// fbReservaPseudonim).

function nouLid() {
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from(crypto.getRandomValues(new Uint8Array(20)), b => abc[b % abc.length]).join('');
}

// Les lectures de la lliga van SEMPRE al servidor (getDocFromServer), i sense connexió
// fallen. Amb getDoc, n'hi ha prou que en obrir l'app falli un sol intent de connexió
// perquè Firestore es doni per desconnectat i respongui amb el que té a la memòria. I
// en iniciar sessió, l'app acaba d'escriure-hi el progrés amb merge: a la memòria hi ha
// un document amb només aquells camps, sense «lliga». El 28/09 això deia «fora» a qui
// hi era, i la classificació sortia buida (0 perfils). Una lectura fallida, en canvi,
// index.html ja la sap tractar: torna a provar i, mentrestant, no decideix res.
// 13/10: tampoc no n'hi ha prou amb llegir del servidor. En obrir l'app, el progrés (i el
// token FCM) es desa amb merge al mateix document mentre aquesta lectura és en curs, i
// tornava el document a mitges, sense «lliga»: «fora» a qui hi era, i l'XP es llençava.
// Abans de llegir s'espera que el servidor hagi confirmat les escriptures pendents, 5 s
// com a màxim (sense connexió no arriben mai, i aleshores la lectura ja fallarà sola).
// 14/10: aquella espera s'acaba de seguida, perquè el progrés encara no s'ha començat a
// desar: comença mentre la lectura és en curs, i la lectura torna igualment a mitges (2
// camps de 10, amb escriptures pendents) a cada obertura. Ara sí que hi ha què esperar:
// s'espera i es torna a llegir.
// «camps» i «pendents» només són per al registre de la lliga.
async function llegeixEstatLliga(user) {
  const esperaEscriptures = () =>
    Promise.race([waitForPendingWrites(db).catch(() => {}), new Promise(r => setTimeout(r, 5000))]);
  const ref = doc(db, 'users', user.uid);
  await esperaEscriptures();
  let snap = await getDocFromServer(ref);
  if (snap.metadata.hasPendingWrites) {
    await esperaEscriptures();
    snap = await getDocFromServer(ref);
  }
  const d = snap.exists() ? snap.data() : {};
  return { lid: d.lliga?.lid || null, dins: !!d.lliga?.dins, clau: d.pseudonimClau || null,
           jocRanquing: !!d.jocRanquing,
           camps: Object.keys(d).length, pendents: snap.metadata.hasPendingWrites };
}

window.fbLligaEstat = async () => {
  const user = auth.currentUser;
  if (!user) return null;
  try { return await llegeixEstatLliga(user); }
  catch (e) { console.warn('[Lliga] Error llegint l\'estat:', e.code); return null; }
};

// Reserva el pseudònim (la clau la calcula index.html amb clauPseudonim()).
// Si la reserva és d'algú altre, les regles deneguen tant la lectura com la
// creació: això vol dir «ja és d'algú altre». Allibera el pseudònim d'abans.
// Des del 09/11/2026 les regles només admeten UNA reserva per compte: la reserva
// nova, la clau al document de l'usuari i l'alliberament de l'anterior van en un sol
// lot (les regles ho comproven amb getAfter i existsAfter). Un lot denegat també surt
// com a permission-denied.
window.fbReservaPseudonim = async (pseudonim, clau) => {
  const user = auth.currentUser;
  if (!user) return { ok: true, local: true };
  try {
    const estat = await llegeixEstatLliga(user);
    const ref = doc(db, 'pseudonims', clau);
    const meu = doc(db, 'users', user.uid);
    try {
      // Sempre es comprova la reserva, fins i tot si la clau desada coincideix: pot
      // haver-se esborrat des de la consola (un pseudònim ofensiu, per exemple).
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        const lot = writeBatch(db);
        lot.set(ref, { uid: user.uid });
        lot.set(meu, { pseudonimClau: clau }, { merge: true });
        if (estat.clau && estat.clau !== clau) lot.delete(doc(db, 'pseudonims', estat.clau));
        await lot.commit();
      } else if (estat.clau !== clau) {
        // La reserva ja era seva: només cal apuntar-la al document i alliberar l'anterior.
        await setDoc(meu, { pseudonimClau: clau }, { merge: true });
        if (estat.clau) await deleteDoc(doc(db, 'pseudonims', estat.clau)).catch(() => {});
      }
    } catch (e) {
      if (e.code === 'permission-denied') return { ok: false, reason: 'agafat' };
      throw e;
    }
    // Si ja és a la lliga, el perfil públic mostra el pseudònim nou.
    if (estat.dins && estat.lid) {
      await setDoc(doc(db, 'lligaPerfils', estat.lid), { pseudonim, clau }, { merge: true });
    }
    // I el rànquing del joc d'aquesta setmana, si hi surt (les setmanes passades es queden amb
    // el d'abans). Si aquesta setmana encara no hi ha jugat, no hi ha res a canviar.
    if (estat.jocRanquing && estat.lid && window.setmanaMadrid) {
      await updateDoc(doc(db, 'jocSetmanes', window.setmanaMadrid(Date.now()), 'participants', estat.lid),
        { pseudonim, clau }).catch(() => {});
    }
    return { ok: true };
  } catch (e) {
    console.warn('[Lliga] Error reservant el pseudònim:', e.code);
    return { ok: false, reason: e.code || e.message };
  }
};

// Entrar a la lliga. «dia» és l'enter AAAAMMDD d'avui a Madrid.
window.fbLligaEntra = async (pseudonim, clau, setmana, dia) => {
  const user = auth.currentUser;
  if (!user) return { ok: false, reason: 'no-user' };
  const r = await window.fbReservaPseudonim(pseudonim, clau);
  if (!r.ok) return r;
  try {
    let { lid } = await llegeixEstatLliga(user);
    if (!lid) {
      // Identitat nova: el lid al document de l'usuari i /lligaIds en un sol lot (les regles
      // ho comproven amb getAfter; des del 09/11/2026 un compte només en pot tenir una, i el
      // lid no canvia un cop posat). El perfil s'escriu DESPRÉS: les regles miren el lid del
      // document de l'usuari per saber que és seu.
      lid = nouLid();
      const lot = writeBatch(db);
      lot.set(doc(db, 'users', user.uid), { lliga: { lid, dins: true } }, { merge: true });
      lot.set(doc(db, 'lligaIds', lid), { uid: user.uid });
      await lot.commit();
    }
    // Si ja havia participat, el perfil hi és (sense nom, amb les medalles): el recupera.
    const perfilRef = doc(db, 'lligaPerfils', lid);
    if ((await getDoc(perfilRef)).exists()) {
      await setDoc(perfilRef, { pseudonim, clau, fora: false }, { merge: true });
    } else {
      await setDoc(perfilRef, { pseudonim, clau, medalles: { or: 0, plata: 0, bronze: 0 }, fora: false });
    }
    await setDoc(doc(db, 'users', user.uid), { lliga: { lid, dins: true } }, { merge: true });
    // Surt a la classificació amb 0 punts des del primer moment. Si ja hi era
    // aquesta setmana, les regles no deixen tornar a 0 i no passa res.
    await setDoc(doc(db, 'lliga', setmana, 'participants', lid), { punts: 0, puntsDia: 0, dia }).catch(() => {});
    return { ok: true, lid };
  } catch (e) {
    console.warn('[Lliga] Error entrant:', e.code);
    return { ok: false, reason: e.code || e.message };
  }
};

// Sortir: retira el consentiment. El perfil perd el nom i queda «fora», amb les
// medalles guardades per si hi torna; els punts d'aquesta setmana s'esborren. Es
// queden el lid i la reserva del pseudònim, que també fa servir la resta de l'app.
window.fbLligaSurt = async (setmana) => {
  const user = auth.currentUser;
  if (!user) return { ok: false, reason: 'no-user' };
  try {
    const { lid } = await llegeixEstatLliga(user);
    if (lid) {
      await deleteDoc(doc(db, 'lliga', setmana, 'participants', lid)).catch(() => {});
      await updateDoc(doc(db, 'lligaPerfils', lid), { pseudonim: deleteField(), clau: deleteField(), fora: true });
    }
    await setDoc(doc(db, 'users', user.uid), { lliga: { lid, dins: false } }, { merge: true });
    return { ok: true };
  } catch (e) {
    console.warn('[Lliga] Error sortint:', e.code);
    return { ok: false, reason: e.code || e.message };
  }
};

// Suma punts de lliga, retallats al sostre del dia. Transacció: amb dos mòbils
// alhora, el segon rellegeix i no passa del sostre. Torna el que ha quedat.
window.fbLligaSuma = async (lid, setmana, dia, quant, sostre) => {
  const ref = doc(db, 'lliga', setmana, 'participants', lid);
  return runTransaction(db, async tx => {
    const s = await tx.get(ref);
    const d = s.exists() ? s.data() : null;
    const puntsDiaAvui = (d && d.dia === dia) ? d.puntsDia : 0;
    const afegits = Math.min(quant, sostre - puntsDiaAvui);
    if (afegits <= 0) return { afegits: 0, punts: d ? d.punts : 0, puntsDia: puntsDiaAvui, dia };
    const nou = { punts: (d ? d.punts : 0) + afegits, puntsDia: puntsDiaAvui + afegits, dia };
    tx.set(ref, nou);
    return { afegits, ...nou };
  });
};

// Classificació d'una setmana: perfils de tothom qui participa i punts de la setmana.
// Del servidor o res (vegeu llegeixEstatLliga): sense connexió, getDocs donava una
// classificació buida en lloc de fallar.
window.fbLligaClassificacio = async (setmana) => {
  const [perfils, parts, w] = await Promise.all([
    getDocsFromServer(collection(db, 'lligaPerfils')),
    getDocsFromServer(collection(db, 'lliga', setmana, 'participants')),
    getDocFromServer(doc(db, 'lliga', setmana)),
  ]);
  const wd = w.exists() ? w.data() : null;
  return {
    setmana: wd ? {
      inici: wd.inici.toMillis(), fi: wd.fi.toMillis(),
      tancada: !!wd.tancada, prova: !!wd.prova, podi: wd.podi || null,
    } : null,
    // Els perfils «fora» (han sortit) no tenen nom: només serveixen per al rècord.
    perfils: perfils.docs.map(p => ({
      lid: p.id, pseudonim: p.data().pseudonim || '', medalles: p.data().medalles || {}, fora: !!p.data().fora,
    })),
    punts: Object.fromEntries(parts.docs.map(p => [p.id, { punts: p.data().punts || 0, puntsDia: p.data().puntsDia || 0, dia: p.data().dia || 0 }])),
  };
};

// Els punts de tothom en una setmana passada, per als rècords personals (7/12/2026): la
// setmana amb més punts i la millor posició. Només els punts: sense els perfils, que no calen.
// Del servidor o res, com la classificació.
window.fbLligaResultats = async (setmana) => {
  const [parts, w] = await Promise.all([
    getDocsFromServer(collection(db, 'lliga', setmana, 'participants')),
    getDocFromServer(doc(db, 'lliga', setmana)),
  ]);
  const wd = w.exists() ? w.data() : null;
  return {
    existeix: !!wd, tancada: !!(wd && wd.tancada), prova: !!(wd && wd.prova),
    punts: Object.fromEntries(parts.docs.map(p => [p.id, p.data().punts || 0])),
  };
};

// Quanta gent hi participa ara (per a la targeta de l'Inici). Una sola lectura.
window.fbLligaCompta = async () => {
  try { return (await getCountFromServer(query(collection(db, 'lligaPerfils'), where('fora', '==', false)))).data().count; }
  catch (e) { return null; }
};

// ── Joc diari (3/12/2026; encès des del 24/12/2026) ──
// El repte d'un dia (AAAAMMDD), del servidor o res. Les regles només deixen llegir el del dia
// i no demanen sessió: es pot jugar sense compte. Torna null si no hi és o no es pot llegir.
window.fbJocRepte = async (dia) => {
  try {
    const snap = await getDocFromServer(doc(db, 'jocReptes', dia));
    if (!snap.exists()) return null;
    const d = snap.data();
    return { num: d.num, grups: d.grups };
  } catch (e) { console.warn('[Joc] Error llegint el repte:', e.code); return null; }
};

// El que el núvol sap del joc d'aquest compte: el lid i la reserva del pseudònim (els de la
// lliga), si ha triat sortir al rànquing, i els resultats de cada dia (jocPrivat: {e, t, g}).
// Del servidor o res; null si no s'ha pogut llegir.
window.fbJocEstat = async () => {
  const user = auth.currentUser;
  if (!user) return null;
  try {
    const [e, priv] = await Promise.all([
      llegeixEstatLliga(user),
      getDocFromServer(doc(db, 'jocPrivat', user.uid)),
    ]);
    return { lid: e.lid, clau: e.clau, ranquing: e.jocRanquing,
             dies: priv.exists() ? (priv.data().dies || {}) : {} };
  } catch (e) { console.warn('[Joc] Error llegint l\'estat:', e.code); return null; }
};

// Desa el resultat d'un dia: al document privat (sempre) i, si es dona «perfil» ({lid,
// pseudonim, clau}), al rànquing de la setmana. Tots dos en un lot: les regles demanen que el
// registre privat hi sigui (getAfter). Es pot cridar tantes vegades com calgui: el que ja hi
// és no es torna a escriure.
//   dia 'AAAAMMDD', setmana 'AAAA-MM-DD', r {e, t, g} i, si no s'ha resolt, n (els grups
//   trobats: només va al rànquing, perquè puntuen)
// Torna { ok: true, publica } (publica: si el dia és al rànquing), { ok: false, reason:
// 'un-altre', remot } si el núvol ja té un altre resultat d'aquell dia (jugat en un altre
// dispositiu: mana aquell), o { ok: false, reason } si no s'ha pogut.
// Si el rànquing es denega (el dia ja és tancat, o el pseudònim ja no és seu), el resultat es
// desa igualment al document privat, per a les estadístiques: publica = false.
window.fbJocPuja = async (dia, setmana, r, perfil) => {
  const user = auth.currentUser;
  if (!user) return { ok: false, reason: 'no-user' };
  const privRef = doc(db, 'jocPrivat', user.uid);
  try {
    const priv = await getDocFromServer(privRef);
    const remot = priv.exists() ? (priv.data().dies || {})[dia] : undefined;
    if (remot && (remot.e !== r.e || remot.t !== r.t)) return { ok: false, reason: 'un-altre', remot };
    let pRef = null;
    if (perfil) {
      pRef = doc(db, 'jocSetmanes', setmana, 'participants', perfil.lid);
      const ps = await getDocFromServer(pRef);
      if (ps.exists() && dia in (ps.data().dies || {})) pRef = null;   // ja hi és
    }
    const escriu = async (ambPublica) => {
      const lot = writeBatch(db);
      if (!remot) lot.set(privRef, { ultim: dia, dies: { [dia]: { e: r.e, t: r.t, g: r.g } } }, { merge: true });
      if (ambPublica) {
        lot.set(pRef, { pseudonim: perfil.pseudonim, clau: perfil.clau, ultim: dia,
                        dies: { [dia]: { e: r.e, t: r.t, ...(r.n === undefined ? {} : { n: r.n }) } } }, { merge: true });
      }
      if (!remot || ambPublica) await lot.commit();
    };
    if (!pRef) { await escriu(false); return { ok: true, publica: !!perfil }; }
    try { await escriu(true); return { ok: true, publica: true }; }
    catch (e) {
      if (e.code !== 'permission-denied') throw e;
      await escriu(false);
      return { ok: true, publica: false };
    }
  } catch (e) {
    console.warn('[Joc] Error desant el resultat:', e.code);
    return { ok: false, reason: e.code || e.message };
  }
};

// Entrar al rànquing del joc: el pseudònim (el de la lliga i de tota l'app) i, si el compte
// encara no en té, el lid de la lliga, amb lliga.dins = false (no entra a la Lliga). Mateix lot
// que fbLligaEntra: les regles no deixen canviar el lid un cop posat ni tenir-ne dos.
window.fbJocEntraRanquing = async (pseudonim, clau) => {
  const user = auth.currentUser;
  if (!user) return { ok: false, reason: 'no-user' };
  const r = await window.fbReservaPseudonim(pseudonim, clau);
  if (!r.ok) return r;
  try {
    let { lid } = await llegeixEstatLliga(user);
    const meu = doc(db, 'users', user.uid);
    if (!lid) {
      lid = nouLid();
      const lot = writeBatch(db);
      lot.set(meu, { lliga: { lid, dins: false }, jocRanquing: true }, { merge: true });
      lot.set(doc(db, 'lligaIds', lid), { uid: user.uid });
      await lot.commit();
    } else {
      await setDoc(meu, { jocRanquing: true }, { merge: true });
    }
    return { ok: true, lid };
  } catch (e) {
    console.warn('[Joc] Error entrant al rànquing:', e.code);
    return { ok: false, reason: e.code || e.message };
  }
};

// El rànquing d'una setmana: pseudònim i resultats de cada dia de tothom qui hi surt.
// Del servidor o res: si falla, llança (qui crida ho diu).
window.fbJocRanquing = async (setmana) => {
  const s = await getDocsFromServer(collection(db, 'jocSetmanes', setmana, 'participants'));
  return s.docs.map(d => ({ lid: d.id, pseudonim: d.data().pseudonim || '', dies: d.data().dies || {} }));
};

// Els resultats de totes les setmanes al rànquing del joc (les setmanes les dona joc.js). Per
// sortir del rànquing i en esborrar el compte. Abans d'esborrar lligaIds i el document de
// l'usuari: les regles hi miren el lid per saber que és seu.
async function esborraRanquingJoc(user) {
  const { lid } = await llegeixEstatLliga(user);
  if (!lid) return;
  const setmanes = window.jocTotesLesSetmanes?.() || [];
  await Promise.all(setmanes.map(s =>
    deleteDoc(doc(db, 'jocSetmanes', s, 'participants', lid)).catch(() => {})));
}

// Sortir del rànquing: retira el consentiment. S'esborren els resultats de totes les setmanes
// (hi porten el pseudònim); les estadístiques (jocPrivat) es queden.
window.fbJocSurtRanquing = async () => {
  const user = auth.currentUser;
  if (!user) return { ok: false, reason: 'no-user' };
  try {
    await esborraRanquingJoc(user);
    await setDoc(doc(db, 'users', user.uid), { jocRanquing: false }, { merge: true });
    return { ok: true };
  } catch (e) {
    console.warn('[Joc] Error sortint del rànquing:', e.code);
    return { ok: false, reason: e.code || e.message };
  }
};

// En esborrar el compte: el rànquing de totes les setmanes i el document privat.
async function esborraJoc(user) {
  try {
    await esborraRanquingJoc(user);
    await deleteDoc(doc(db, 'jocPrivat', user.uid)).catch(() => {});
  } catch (e) { console.warn('[Joc] Error esborrant les dades del joc:', e.code); }
}

// Apunta d'on ha vingut un compte nou (ara, només «joc»: vegeu jocArribatPelJoc i jocCompteNou a
// joc.js). Torna si s'ha desat.
window.fbDesaOrigen = async (origen) => {
  const user = auth.currentUser;
  if (!user) return false;
  try { await setDoc(doc(db, 'users', user.uid), { origen }, { merge: true }); return true; }
  catch (e) { console.warn('[FB] Error desant l\'origen:', e.code); return false; }
};

// En esborrar el compte: punts de totes les setmanes, perfil públic, identitat i
// reserva del pseudònim. Les setmanes les dona index.html (lligaTotesLesSetmanes).
// Tot es fa ABANS d'esborrar lligaIds, perquè les regles el necessiten per saber
// que el lid és teu.
async function esborraLliga(user) {
  try {
    const { lid, clau } = await llegeixEstatLliga(user);
    if (lid) {
      const setmanes = window.lligaTotesLesSetmanes?.() || [];
      await Promise.all(setmanes.map(s =>
        deleteDoc(doc(db, 'lliga', s, 'participants', lid)).catch(() => {})));
      await deleteDoc(doc(db, 'lligaPerfils', lid)).catch(() => {});
      await deleteDoc(doc(db, 'lligaIds', lid)).catch(() => {});
    }
    if (clau) await deleteDoc(doc(db, 'pseudonims', clau)).catch(() => {});
  } catch (e) { console.warn('[Lliga] Error esborrant les dades de lliga:', e.code); }
}

// ── Canvis d'autenticació → notifica l'app principal ──
onAuthStateChanged(auth, user => {
  window.fbUser = user || null;
  document.dispatchEvent(new CustomEvent('fb-auth-change', { detail: user }));
  if (user) refreshFcmToken(user);
});
