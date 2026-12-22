// ══ EL COMPTE: ENTRAR AMB CORREU (i la icona de Google) ══ (des del 22/12/2026)
//
// Ho fan servir l'app (index.html) i la porta del joc (lligamots.cat), que el carreguen abans de
// joc.js i, a l'app, abans de l'script d'index.html. Venen tal qual d'index.html (decisió de
// l'usuari del 22/12: a la porta s'entra amb Google i amb correu, sense duplicar el codi).
//
// No fa res en carregar-se. Quan es crida, fa servir el que posa la pàgina: txl() i langDe()
// (els textos en l'idioma de la pantalla; a la porta, sempre el català), showAlert() i les
// funcions window.fb* de firebase.js.

let _modalAuthMode = 'register';

const _googleSVG = `<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;

// Camp de contrasenya amb l'ull per mostrar-la/amagar-la (Feather eye / eye-off)
function pwFieldHtml(id, placeholder, autocomplete, etiquetaUll = 'Mostra o amaga la contrasenya') {
  return `<div style="position:relative;">
    <input id="${id}" type="password" class="ct-input" style="margin-top:0;padding-right:44px;" placeholder="${placeholder}" autocomplete="${autocomplete}">
    <button type="button" aria-label="${etiquetaUll}" onclick="togglePwVisibility(this,'${id}')" style="position:absolute;right:4px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:8px;color:var(--muted);display:flex;align-items:center;">
      <svg class="pw-eye" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      <svg class="pw-eye-off" style="display:none;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
    </button>
  </div>`;
}

function togglePwVisibility(btn, inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  btn.querySelector('.pw-eye').style.display = show ? 'none' : '';
  btn.querySelector('.pw-eye-off').style.display = show ? '' : 'none';
}

// Mínim de la contrasenya: el mateix que la política de contrasenya de la consola de Firebase
// (Authentication → Settings → Password policy, 8 caràcters; decisió del 09/11/2026). Es comprova
// aquí abans de cridar Firebase, per dir-ho a l'instant, i Firebase ho torna a comprovar.
const AUTH_PW_MIN = 8;
// l: l'idioma de la pantalla d'on surt l'error (19/11). Els tres d'enllaçar un compte només
// surten al Perfil, que és en català: no tenen traducció.
function fbErrorMessage(code, l = 'ca') {
  const t = (clau, ca, vars) => txl(l, clau, ca, vars);
  const curta = t('errContrasenyaCurta', `La contrasenya ha de tenir almenys ${AUTH_PW_MIN} caràcters.`, { n: AUTH_PW_MIN });
  const m = {
    'auth/email-already-in-use': t('errCorreuJaTeCompte', 'Aquest correu ja té un compte. Intenta iniciar sessió amb Google o amb la teva contrasenya.'),
    'auth/invalid-email':        t('errFormatCorreu', 'El format del correu no és vàlid.'),
    'auth/weak-password':        curta,
    'auth/password-does-not-meet-requirements': curta,
    'auth/user-not-found':       t('errSenseCompte', 'No hi ha cap compte amb aquest correu.'),
    'auth/wrong-password':       t('errContrasenya', 'Contrasenya incorrecta.'),
    'auth/invalid-credential':   t('errCredencials', 'Correu o contrasenya incorrectes.'),
    'auth/too-many-requests':    t('errMassaIntents', 'Massa intents. Espera uns minuts i torna-ho a intentar.'),
    'auth/credential-already-in-use': 'Aquest compte de Google ja està enllaçat a un altre usuari.',
    'auth/provider-already-linked':   'Ja tens aquest mètode enllaçat.',
    'auth/requires-recent-login':     'Per seguretat, tanca la sessió, torna a entrar i prova-ho de nou.',
  };
  return m[code] || t('errInesperat', 'Error inesperat. Torna-ho a intentar.');
}

// l: l'idioma de la pantalla del botó (19/11): els errors, els avisos i el seu «D'acord».
async function fbForgotPassword(emailId, showErr, l = 'ca') {
  const t = (clau, ca) => txl(l, clau, ca);
  const email = (document.getElementById(emailId)?.value || '').trim();
  if (!email) { showErr(t('oblidatEscriuCorreu', 'Escriu el teu correu a dalt i torna a prémer «Has oblidat la contrasenya?».')); return; }
  if (!window.fbResetPassword) { showErr(t('carregantFirebase', 'Carregant Firebase, espera un moment...')); return; }
  try {
    // Amb la protecció d'enumeració de Firebase desactivada, la llista de mètodes
    // diu com es va crear el compte; si està activada, retorna [] i anem al camí genèric.
    const methods = window.fbGetSignInMethods ? await window.fbGetSignInMethods(email) : [];
    if (methods.length && !methods.includes('password')) {
      showErr('');
      showAlert(t('oblidatCompteGoogle', 'Aquest compte es va crear amb Google i no té contrasenya. Prem «Continua amb Google» per entrar-hi.'), l);
      return;
    }
    await window.fbResetPassword(email);
    showErr('');
    if (methods.includes('password')) {
      showAlert(t('oblidatEnviat', "T'hem enviat un correu amb l'enllaç per restablir la contrasenya. Si no el veus a la safata d'entrada, revisa la carpeta de correu brossa."), l);
    } else {
      showAlert(t('oblidatSiHiHa', "Si hi ha un compte amb aquest correu, t'hi hem enviat un enllaç per restablir la contrasenya. Si no el veus a la safata d'entrada, revisa la carpeta de correu brossa."), l);
    }
  } catch (e) {
    showErr(fbErrorMessage(e.code, l));
  }
}

// `mode`: 'register' (alta) o 'login' (entrar). `despres`: què fer quan s'ha entrat
// (la targeta del final de la sessió i la benvinguda en continuen el camí).
// `l`: l'idioma de la finestra, el de la pantalla que l'obre (19/11): des de la benvinguda,
// el de les explicacions; des del final de la sessió, el de la interfície; des del Perfil i
// de la lliga, el català. «Espera...» del botó, en català (decisió de l'usuari, 11/11).
let _modalAuthDespres = null;
let _modalAuthIdioma = 'ca';
function showEmailAuthModal(mode = 'register', despres = null, l = 'ca') {
  _modalAuthMode = 'register';
  _modalAuthDespres = despres;
  _modalAuthIdioma = l;
  const t = (clau, ca, vars) => txl(l, clau, ca, vars);
  const a = '<a href="https://aprencatala.cat/privacitat.html" target="_blank" rel="noopener" style="color:var(--muted);">';
  const overlay = document.createElement('div');
  overlay.id = 'email-auth-modal';
  overlay.className = 'ct-modal-overlay';
  overlay.innerHTML = `<div class="ct-modal"${langDe(l)} style="max-width:360px;text-align:left;">
    <div id="email-modal-title" style="font-family:'Fraunces',serif;font-size:18px;color:var(--heading);margin-bottom:16px;">${t('registratCorreu', "Registra't amb correu")}</div>
    <div style="margin-bottom:10px;">
      <label style="font-size:11px;font-weight:700;color:var(--muted);letter-spacing:0.5px;display:block;margin-bottom:4px;">${t('correuEtiqueta', 'CORREU ELECTRÒNIC')}</label>
      <input id="modal-auth-email" type="email" class="ct-input" style="margin-top:0;" placeholder="${t('correuExemple', 'nom@exemple.com')}" autocomplete="email">
    </div>
    <div style="margin-bottom:6px;">
      <label style="font-size:11px;font-weight:700;color:var(--muted);letter-spacing:0.5px;display:block;margin-bottom:4px;">${t('contrasenyaEtiqueta', 'CONTRASENYA')}</label>
      ${pwFieldHtml('modal-auth-password', t('contrasenyaMinim', `Mínim ${AUTH_PW_MIN} caràcters`, { n: AUTH_PW_MIN }), 'new-password', t('mostraContrasenya', 'Mostra o amaga la contrasenya'))}
    </div>
    <div id="modal-auth-error" style="font-size:13px;color:var(--danger);min-height:18px;margin-bottom:10px;"></div>
    <button id="modal-auth-submit" class="ct-btn primary" style="width:100%;margin-bottom:8px;" onclick="modalAuthSubmit()">${t('registrat', "Registra't")}</button>
    <button id="modal-forgot-btn" style="display:none;background:none;border:none;font-size:12px;color:var(--muted);cursor:pointer;padding:6px;margin-bottom:8px;text-decoration:underline;width:100%;" onclick="fbForgotPassword('modal-auth-email', modalAuthError, _modalAuthIdioma)">${t('oblidatContrasenya', 'Has oblidat la contrasenya?')}</button>
    <button id="modal-auth-toggle" class="ct-btn secondary" style="width:100%;font-size:13px;padding:9px;margin-bottom:10px;" onclick="modalToggleAuthMode()">${t('jaTincCompte', 'Ja tinc compte? <strong>Inicia sessió</strong>')}</button>
    <button class="ct-btn secondary" style="width:100%;font-size:13px;" onclick="document.getElementById('email-auth-modal').remove()">${t('cancellar', 'Cancel·lar')}</button>
    <p style="font-size:11.5px;color:var(--muted);margin-top:12px;margin-bottom:0;line-height:1.5;text-align:center;">${t('acceptesPolitica', `En crear un compte, acceptes la ${a}política de privacitat</a>.`, { a })}</p>
  </div>`;
  document.body.appendChild(overlay);
  if (mode === 'login') modalToggleAuthMode();
}

async function modalAuthSubmit() {
  const l = _modalAuthIdioma;
  const t = (clau, ca) => txl(l, clau, ca);
  const email    = (document.getElementById('modal-auth-email')?.value || '').trim();
  const password = document.getElementById('modal-auth-password')?.value || '';
  if (!email || !password) { modalAuthError(t('ompleCorreu', 'Omple el correu i la contrasenya.')); return; }
  if (_modalAuthMode === 'register' && password.length < AUTH_PW_MIN) { modalAuthError(fbErrorMessage('auth/weak-password', l)); return; }
  const btn = document.getElementById('modal-auth-submit');
  if (btn) { btn.disabled = true; btn.textContent = 'Espera...'; }
  try {
    if (_modalAuthMode === 'register') await window.fbRegisterEmail(email, password);
    else await window.fbSignInEmail(email, password);
    document.getElementById('email-auth-modal')?.remove();
    const despres = _modalAuthDespres;
    _modalAuthDespres = null;
    if (despres) despres();
  } catch (e) {
    if (btn) { btn.disabled = false; btn.textContent = _modalAuthMode === 'register' ? t('registrat', "Registra't") : t('iniciaSessio', 'Inicia sessió'); }
    modalAuthError(fbErrorMessage(e.code, l));
  }
}

function modalToggleAuthMode() {
  _modalAuthMode = _modalAuthMode === 'register' ? 'login' : 'register';
  const isLogin  = _modalAuthMode === 'login';
  const t = (clau, ca) => txl(_modalAuthIdioma, clau, ca);
  const title  = document.getElementById('email-modal-title');
  const submit = document.getElementById('modal-auth-submit');
  const toggle = document.getElementById('modal-auth-toggle');
  const pw     = document.getElementById('modal-auth-password');
  if (title)  title.textContent = isLogin ? t('iniciaSessioCorreu', 'Inicia sessió amb correu') : t('registratCorreu', "Registra't amb correu");
  if (submit) submit.textContent = isLogin ? t('iniciaSessio', 'Inicia sessió') : t('registrat', "Registra't");
  if (toggle) toggle.innerHTML   = isLogin ? t('encaraNoTensCompte', "Encara no tens compte? <strong>Registra't</strong>") : t('jaTincCompte', 'Ja tinc compte? <strong>Inicia sessió</strong>');
  if (pw)     pw.autocomplete    = isLogin ? 'current-password' : 'new-password';
  const forgotBtn = document.getElementById('modal-forgot-btn');
  if (forgotBtn) forgotBtn.style.display = isLogin ? 'block' : 'none';
  const err = document.getElementById('modal-auth-error');
  if (err) err.textContent = '';
}

function modalAuthError(msg) {
  const el = document.getElementById('modal-auth-error');
  if (el) el.textContent = msg;
}
