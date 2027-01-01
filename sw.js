// Català Trainer — Service Worker
const CACHE_VERSION = 'catala-trainer-v257';
// Els clips d'àudio (audio/<nivell>/<id>-v<n>.mp3) tenen memòria cau pròpia, que NO
// s'esborra amb el bump: sense connexió, els que ja s'han escoltat han de continuar
// sonant. Pot ser-ho perquè el nom del fitxer porta la versió: un clip refet és un
// fitxer nou, i el vell no se serveix mai per un de nou.
const AUDIO_CACHE = 'catala-trainer-audio-v1';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png',
  './icons/badge-96.png',
  './data.js',
  './teoria_traduida.js',
  './exercicis_traduits.js',
  './comu.js',
  './compte.js',
  './app.css',
  './joc.js',
  './nadal.js',
  './test_nivell.js',
  './test_final.js',
  './firebase.js'
];

// ── INSTAL·LACIÓ ──
self.addEventListener('install', event => {
  console.log('[SW] Instal·lant...');
  event.waitUntil(
    caches.open(CACHE_VERSION).then(cache => {
      console.log('[SW] Guardant fitxers en caché');
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// ── ACTIVACIÓ ──
self.addEventListener('activate', event => {
  console.log('[SW] Activant...');
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_VERSION && key !== AUDIO_CACHE)
          .map(key => {
            console.log('[SW] Eliminant caché antiga:', key);
            return caches.delete(key);
          })
      )
    ).then(() => self.clients.claim())
  );
});

// ── FETCH ──
// La pàgina i data.js: NETWORK-FIRST (els testers reben sempre l'última versió si tenen xarxa).
// La resta (codi, icones, manifest): cache-first amb actualització en segon pla. Excepció: si la
// pàgina que arriba de la xarxa és d'una publicació nova, TOT el seu codi també ve de la xarxa. Fins al
// 31/12/2026 la pàgina nova anava amb joc.js, app.css… d'abans i calia recarregar-la a la vista per
// quadrar-ho. Demanar-ho tot a la xarxa sempre feia l'obertura fins a tres vegades més lenta.
//
// Si la xarxa no ha respost en XARXA_MAX_MS i hi ha còpia a la cau, se serveix la còpia: amb
// una connexió dolenta (hi ha senyal però no arriba res) el fetch pot quedar penjat un minut
// i l'app es quedava a la pantalla de càrrega. Sense còpia, s'espera la xarxa com abans.
const XARXA_MAX_MS = 4000;

const esCodi = path => /\.(js|css)$/.test(path);
// La còpia, de la cau d'aquesta versió: la nova pot ser que ja s'estigui omplint.
const copiaDe = request => caches.open(CACHE_VERSION).then(c => c.match(request)).then(c => c || caches.match(request));
// Com s'ha servit cada pàgina oberta (per l'id de client), perquè el codi que demana hi quadri:
const _pagsDeCopia = new Set();   // de la còpia: el codi, també, i de seguida
const _pagsNoves = new Set();     // de la xarxa i d'una publicació nova: el codi, de la xarxa

// GitHub Pages posa a l'ETag l'hora de la publicació, en hexadecimal («6b3573e2-89875»): si és la de
// la còpia, no hi ha res de nou. Entre els seus servidors balla uns segons: es deixa un minut de marge.
async function esPublicacioNova(resposta) {
  const copia = await copiaDe('./');
  const hora = r => parseInt((/^(?:W\/)?"([0-9a-f]+)-/.exec((r && r.headers.get('etag')) || '') || [])[1], 16);
  return !(Math.abs(hora(resposta) - hora(copia)) <= 60);   // sense hora (NaN), com si fos nova
}

// enXarxa: s'espera abans de servir el que ha arribat de la xarxa.
// enCopia: es crida si, passat el temps màxim, se serveix la còpia.
function respostaContingut(request, { opcions, enXarxa = () => {}, enCopia = () => {} } = {}) {
  let servidaCopia = false;
  const xarxa = fetch(request, opcions).then(async networkResponse => {
    if (networkResponse && networkResponse.status === 200) {
      await enXarxa(networkResponse);
      // Una pàgina que arriba tard no es desa: a la cau hi ha el codi de la còpia i no hi quadraria.
      // Si és d'una versió nova, el Service Worker nou ja la desa amb tot el seu codi.
      if (!(servidaCopia && request.mode === 'navigate')) {
        const responseClone = networkResponse.clone();
        caches.open(CACHE_VERSION).then(cache => cache.put(request, responseClone));
      }
    }
    return networkResponse;
  });
  // Sense xarxa: la còpia o, si no n'hi ha, index.html (com sempre; mai en lloc d'un fitxer de
  // codi, que es donaria per carregat: allà, un error de xarxa). Passat el temps màxim:
  // només la còpia exacta; si no n'hi ha, es continua esperant la xarxa.
  const copia = () => copiaDe(request);
  const xarxaOCopia = xarxa.catch(() => copia().then(cached => cached
    || (esCodi(new URL(request.url).pathname) ? Response.error() : caches.match('./index.html'))));
  const tard = new Promise(resolve => setTimeout(resolve, XARXA_MAX_MS)).then(copia).then(c => c || xarxaOCopia);
  let acabat = false;
  xarxaOCopia.then(() => { acabat = true; }, () => {});
  tard.then(() => { if (!acabat) { servidaCopia = true; enCopia(); } }, () => {});
  return Promise.race([xarxaOCopia, tard]);
}

self.addEventListener('fetch', event => {
  if (!event.request.url.startsWith(self.location.origin)) return;

  const path = new URL(event.request.url).pathname;
  if (path.includes('/audio/')) { event.respondWith(respostaAudio(event.request)); return; }

  if (event.request.mode === 'navigate') {
    const id = event.resultingClientId;
    event.respondWith(respostaContingut(event.request, {
      enXarxa: async r => { if (await esPublicacioNova(r)) _pagsNoves.add(id); },
      enCopia: () => _pagsDeCopia.add(id)
    }));
    return;
  }
  if (esCodi(path) && _pagsDeCopia.has(event.clientId)) {
    event.respondWith(copiaDe(event.request).then(c => c || fetch(event.request)));
    return;
  }
  if (esCodi(path) && _pagsNoves.has(event.clientId)) {
    // «no-cache»: la memòria cau del navegador pot tenir el fitxer d'abans fins a 10 minuts.
    // Si s'encalla i se serveix la còpia, pot no quadrar amb la pàgina, i la pàgina ho ha de saber.
    event.respondWith(respostaContingut(event.request, {
      opcions: { cache: 'no-cache' },
      enCopia: () => self.clients.get(event.clientId)
        .then(c => c && c.postMessage({ type: 'CODI_DE_LA_COPIA' })).catch(() => {})
    }));
    return;
  }
  if (path === '/' || path.endsWith('/') || path.endsWith('/index.html') || path.endsWith('/data.js')) {
    event.respondWith(respostaContingut(event.request));
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      const fetchPromise = fetch(event.request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_VERSION).then(cache => cache.put(event.request, responseClone));
        }
        return networkResponse;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

// ── ÀUDIO: cache-first, i per sempre ──
// L'element <audio> demana el clip a trossos (capçalera Range). Es baixa sencer un sol
// cop (una resposta 206 no es pot desar) i es tallen els trossos de la còpia. Si no hi
// ha còpia ni xarxa, un 503: l'element dispara «error» i l'app ho diu.
async function respostaAudio(request) {
  const url = request.url.split('#')[0];
  const cache = await caches.open(AUDIO_CACHE);
  let sencer = await cache.match(url);
  if (!sencer) {
    let resposta;
    try { resposta = await fetch(url); } catch { return new Response('', { status: 503 }); }
    if (!resposta || resposta.status !== 200) return resposta || new Response('', { status: 503 });
    await cache.put(url, resposta.clone());
    sencer = resposta;
  }
  const range = request.headers.get('range');
  if (!range) return sencer;
  const dades = await sencer.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const inici = m && m[1] ? parseInt(m[1], 10) : 0;
  const fi = m && m[2] ? Math.min(parseInt(m[2], 10), dades.byteLength - 1) : dades.byteLength - 1;
  if (inici > fi) return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${dades.byteLength}` } });
  return new Response(dades.slice(inici, fi + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Range': `bytes ${inici}-${fi}/${dades.byteLength}`,
      'Content-Length': String(fi - inici + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

// ── MISSATGES ──
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

// ── PUSH NOTIFICATIONS ──
self.addEventListener('push', event => {
  if (!event.data) return;
  let payload;
  try { payload = event.data.json(); } catch { return; }
  const notif = payload.notification || {};
  event.waitUntil(
    // Si l'app és oberta i visible, no mostrem el recordatori: l'usuari ja hi és
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      if (list.some(c => c.visibilityState === 'visible')) return;
      return self.registration.showNotification(notif.title || 'AprènCatalà', {
        body: notif.body || '',
        icon: '/icons/icon-192x192.png',
        // Monocroma (silueta blanca + alfa): Android la pinta a la barra d'estat.
        // Amb la de color hi sortia un quadrat blanc.
        badge: '/icons/badge-96.png',
        tag: 'aprencatala-reminder',
        data: { url: '/' }
      });
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if (c.url.includes(self.location.origin)) return c.focus();
      }
      return clients.openWindow('/');
    })
  );
});
