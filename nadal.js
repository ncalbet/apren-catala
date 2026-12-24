// ══ L'ARBRET DE NADAL de la capçalera (24/12/2026) ══
//
// El fan servir l'app i la porta del joc (lligamots.cat), que el carrega d'aquí: com comu.js,
// una sola còpia. Hi posa l'arbret al costat del nom i, quan es prem, neva. Fora de les dates
// no fa res. El gorro i la neu de la pantalla del logo són només de l'app i són a index.html,
// amb les mateixes dates (tests_arrencada, secció 46, comprova que coincideixin).
//
// Els estils i els dibuixos van aquí dins, i no a app.css, perquè app.css surt de la memòria cau.
(function () {
  // Del 15 de desembre al 6 de gener, cada any, segons el dia del dispositiu.
  const avui = new Date(), diaMes = (avui.getMonth() + 1) * 100 + avui.getDate();
  if (diaMes < 1215 && diaMes > 106) return;
  const capcalera = document.querySelector('.ct-header'), nom = document.querySelector('.ct-header .ct-logo');
  if (!capcalera || !nom) return;

  const ESTILS = `
    .arbret { display: block; position: relative; flex-shrink: 0; margin: -4px auto -4px -2px; padding: 0; border: 0; background: none; cursor: pointer; transition: transform 0.15s; }
    .arbret svg { display: block; width: 23px; height: 30px; }
    .arbret::after { content: ''; position: absolute; inset: -8px; }
    .arbret:active { transform: scale(0.85) rotate(-6deg); }
    .ct-header.sense-arbret .arbret { display: none; }
    .nevada { position: fixed; inset: 0; z-index: 10000; overflow: hidden; pointer-events: none; color: #7fb0e0; animation: escampa 0.28s ease-in both; }
    [data-theme="dark"] .nevada { color: #fff; }
    .nevada svg { position: absolute; top: -30px; animation: cau linear both; }
    @keyframes escampa { to { opacity: 0; } }
    @keyframes cau { to { transform: translate(var(--vent), calc(100vh + 30px)) rotate(var(--gir)); } }
    @media (prefers-reduced-motion: reduce) { .nevada svg { animation: none; top: var(--alt); } }
  `;
  const DIBUIXOS = `<svg width="0" height="0" style="position:absolute;" aria-hidden="true">
    <symbol id="arbret-nadal" viewBox="0 0 46 60">
      <rect x="19" y="50" width="8" height="9" rx="1.5" fill="#a8713c"/>
      <path fill="#2f9e57" d="M23 26L42 48Q43 51 40 51H6Q3 51 4 48Z"/>
      <path fill="#38b265" d="M23 15L37 34Q38 37 35 37H11Q8 37 9 34Z"/>
      <path fill="#45c676" d="M23 6L32 21Q33 24 30 24H16Q13 24 14 21Z"/>
      <path fill="#fbbf24" d="M23 0L25.3 5.2L31 5.8L26.8 9.6L28 15.2L23 12.3L18 15.2L19.2 9.6L15 5.8L20.7 5.2Z"/>
      <circle cx="19" cy="31" r="2.8" fill="#ef4444"/><circle cx="28" cy="29" r="2.4" fill="#fbbf24"/>
      <circle cx="14" cy="45" r="2.8" fill="#fbbf24"/><circle cx="24" cy="43" r="2.8" fill="#ef4444"/><circle cx="33" cy="46" r="2.8" fill="#7cc4ff"/>
    </symbol>
    <symbol id="floc-neu" viewBox="-12 -12 24 24">
      <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M0-10V10M-8.7-5L8.7 5M-8.7 5L8.7-5M-3-8.5L0-6L3-8.5M-3 8.5L0 6L3 8.5M-8.9-1.7L-5.2-3L-5.9-6.8M8.9 1.7L5.2 3L5.9 6.8M-8.9 1.7L-5.2 3L-5.9 6.8M8.9-1.7L5.2-3L5.9-6.8"/>
    </symbol>
  </svg>`;
  document.body.insertAdjacentHTML('beforeend', '<style>' + ESTILS + '</style>' + DIBUIXOS);
  nom.insertAdjacentHTML('afterend', '<button class="arbret" type="button" onclick="fesNevar()" aria-label="Fes nevar" title="Fes nevar"><svg aria-hidden="true"><use href="#arbret-nadal"/></svg></button>');

  // L'arbret de Nadal de la capçalera: neva per sobre de la pantalla, sense tapar cap botó
  // (pointer-events). Els flocs no la travessen tots: cadascun té una alçada on ha de ser quan la
  // pantalla és plena (NEVADA_PLENA_MS, quan el primer arriba a baix), i llavors la nevada
  // s'esvaeix. Mentre neva, prémer l'arbret no hi afegeix una altra nevada.
  const NEVADA_PLENA_MS = 3700;
  const NEVADA_MS = 4000;
  const NEVADA_FLOCS = 60;
  function fesNevar() {
    if (document.getElementById('nevada')) return;
    const neu = document.createElement('div');
    neu.id = 'nevada'; neu.className = 'nevada';
    neu.setAttribute('aria-hidden', 'true');
    neu.style.animationDelay = (NEVADA_PLENA_MS + 20) + 'ms';
    const entre = (a, b) => a + Math.random() * (b - a), plena = NEVADA_PLENA_MS / 1000;
    let flocs = '';
    for (let i = 0; i < NEVADA_FLOCS; i++) {
      // Una alçada per a cada franja i columnes repartides: la pantalla s'omple sense clarianes.
      const alt = (i + Math.random()) / NEVADA_FLOCS, x = (i * 0.618 + Math.random() * 0.08) % 1;
      // Segons que trigaria a travessar-la tota. Com més avall ha d'arribar, menys lent pot anar.
      const cau = entre(plena, Math.min(plena * 1.8, plena / alt)), mida = entre(9, 22).toFixed(1);
      flocs += `<svg width="${mida}" height="${mida}" style="left:${(x * 100 - 2).toFixed(1)}%;opacity:${entre(0.5, 1).toFixed(2)};--alt:${(alt * 100).toFixed(1)}%;--vent:${entre(-50, 50).toFixed(0)}px;--gir:${entre(-200, 200).toFixed(0)}deg;animation-duration:${cau.toFixed(3)}s;animation-delay:${Math.max(0, plena - alt * cau).toFixed(3)}s;"><use href="#floc-neu"/></svg>`;
    }
    neu.innerHTML = flocs;
    document.body.appendChild(neu);
    setTimeout(() => neu.remove(), NEVADA_MS);
  }
  window.fesNevar = fesNevar;

  // Si a la capçalera no hi cap, l'arbret s'amaga («sense-arbret»). A l'app ho decideix
  // ajustaCapcalera() (index.html); a la porta del joc, que no la té, es mira aquí.
  if (window.JOC_PORTA) {
    const ajusta = () => {
      capcalera.classList.remove('sense-arbret');
      if (capcalera.scrollWidth > capcalera.clientWidth) capcalera.classList.add('sense-arbret');
    };
    ajusta();
    window.addEventListener('resize', ajusta);
    // «Tanca la sessió» surt i se'n va, i la lletra de la pàgina pot arribar després.
    if (window.ResizeObserver) for (const el of capcalera.children) if (!el.classList.contains('arbret')) new ResizeObserver(ajusta).observe(el);
  }
})();
