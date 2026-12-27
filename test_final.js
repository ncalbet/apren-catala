// ══ TEST DE FINAL DE NIVELL (decisió de l'usuari, 27/12/2026) ══
//
// Diu si es domina un nivell: gramàtica, vocabulari i lectura, no parlar ni redactar. Obert a
// tothom, sense XP (comptaria per a la lliga): qui el passa guanya una medalla, que no es perd. No
// ensenya les respostes, només els temes per repassar, i es pot repetir al cap de 7 dies.
// Directrius i decisions: Catala/Documentacio/Producte/test-de-nivell.md.
//
// index.html el carrega, darrere de test_nivell.js (que li deixa les pantalles), només quan algú
// l'obre (obreTestFinal). La targeta del nivell i la medalla són a index.html.
// Aquest fitxer és la font única del banc: Catala/TestNivell/fes_revisio_final.cjs en fa el .md.
// «var» i no «const»: si peta en carregar-se, un «const» no es pot tornar a declarar, i el botó quedaria mort.
var TestFinal = (() => {
// ── EL BANC ──
// Preguntes que no surten ni a la pràctica ni als tests de nivell. Cada PLAÇA té un id (queda desat
// amb les respostes: no es canvia), un tema (null: lectura), el punt que mira i les seves variants,
// que miren el mateix punt amb una altra frase: qui el repeteixi en troba d'altres. Una variant nova
// s'afegeix al final de la plaça.
//   T: triar; LA PRIMERA OPCIÓ ÉS LA BONA (es barregen en pintar-les).
//   E: escriure; totes les respostes que valen, la general primer.
const T = (text, ...op) => ({ t: 'tria', text, op });
const E = (text, ...r) => ({ t: 'escriu', text, r });
const P = (id, tema, punt, ...v) => ({ id, tema, punt, v });

const SES = 'Ser, estar i semblar', ADC = 'Adjectius de caràcter', PAS = 'Passat perifràstic', PFA = 'Pronoms febles A2',
  IMP = 'Imperfet d\'indicatiu', LEX = 'Lèxic A2: caràcter i emocions', PI = 'Preguntes i interrogació';
const FOB = 'Futur i obligació', ICH = 'Imperatiu, comparacions i «hi»';

const LLENGUA_A2 = [
  P('01', SES, '«estar» amb un estat d’ànim', T('Avui en Biel no vol parlar amb ningú: ___ molt enfadat.', 'està', 'és', 'estava', 'era'),
    T('Fa tres dies que en Quim no em truca i ___ molt preocupada.', 'estic', 'soc', 'estava', 'era')),
  P('02', SES, '«ser» amb la manera de ser', T('La Carla no crida mai: ___ una persona molt tranquil·la.', 'és', 'està', 'era', 'estava'),
    T('En Jordi sempre fa riure tothom: ___ un noi molt divertit.', 'és', 'està', 'era', 'estava')),
  // «Ho» o «hi»: —Encara està malalt? —No, ja no ho/hi està (GEIEC 13.8.3).
  P('03', SES, 'el pronom «ho» amb «estar»', E('—Estan cansats, els nens? —No, no ___ estan.', 'ho', 'hi'),
    E('—Està oberta, la farmàcia? —Sí, encara ___ està.', 'ho', 'hi')),
  // Darrere de l'anterior: «no ho és» en donaria la resposta.
  P('04', SES, '«semblar» per a la primera impressió', T('El nou director ___ seriós, però quan el coneixes veus que no ho és.', 'sembla', 'és', 'té', 'posa'),
    T('La veïna nova ___ antipàtica, però és molt amable amb tothom.', 'sembla', 'és', 'té', 'posa')),

  P('05', ADC, 'femení plural en -ques', E('Les meves cosines són molt ___ (simpàtic).', 'simpàtiques'),
    E('Les meves amigues són molt ___ (romàntic): sempre ploren amb les pel·lícules d’amor.', 'romàntiques')),
  P('06', ADC, 'femení en -osa', E('La Berta és una noia molt ___ (generós): sempre ens ajuda.', 'generosa'),
    E('La Martina és una nena molt ___ (curiós): ho pregunta tot.', 'curiosa')),

  P('07', PAS, 'la forma de «nosaltres»', E('Dissabte passat nosaltres ___ (dinar) massa i de seguida ens va fer mal la panxa.', 'vam dinar', 'vàrem dinar', 'dinàrem'),
    E('Diumenge passat nosaltres ___ (pujar) fins a l’ermita i després va ploure tota la tarda.', 'vam pujar', 'vàrem pujar', 'pujàrem')),
  P('08', PAS, 'la forma d’«ells»', T('La setmana passada la Marta i en Pau ___ a Menorca.', 'van anar', 'vam anar', 'vau anar', 'aniran'),
    T('L’estiu passat els meus pares ___ un cotxe nou.', 'van comprar', 'vam comprar', 'vau comprar', 'compraran')),
  P('09', PAS, 'perfet amb «avui»', T('Avui encara no ___ i tinc molta gana.', 'he dinat', 'vaig dinar', 'dinava', 'vaig dinat'),
    T('Avui ja ___ quatre cafès: aquesta nit no dormiré.', 'he begut', 'vaig beure', 'bevia', 'vaig begut')),
  P('10', PAS, 'la forma d’«ell»', E('L’any passat el meu germà ___ (tenir) un accident amb la moto.', 'va tenir', 'va tindre', 'tingué'),
    E('Abans-d’ahir la Clara ___ (perdre) les claus de casa al metro.', 'va perdre', 'perdé')),

  P('11', PFA, '«el», «la», «els», «les»', T('—On has comprat aquestes sabates? —___ he comprat al mercat.', 'Les', 'Els', 'La', 'Ho'),
    T('—On són els meus pantalons negres? —___ he posat a la rentadora.', 'Els', 'Les', 'El', 'Ho')),
  P('12', PFA, '«en» de quantitat', E('—Tens germans? —Sí, ___ tinc dos.', 'en'),
    E('—Necessites ous per al pastís? —Sí, ___ necessito quatre.', 'en')),
  P('13', PFA, 'el pronom darrere de l’infinitiu', T('M’agrada molt aquesta cançó. Vull ___ una altra vegada.', 'escoltar-la', 'la escoltar', 'escoltar-lo', 'escoltar-ho'),
    T('Aquest llibre és molt interessant. Pots ___ aquest cap de setmana.', 'llegir-lo', 'el llegir', 'llegir-la', 'llegir-ho')),
  P('14', PFA, '«li»', T('Aquesta tarda veuré la Laura i ___ donaré el regal.', 'li', 'la', 'hi', 'el'),
    T('Demà és l’aniversari del meu pare i ___ compraré una camisa.', 'li', 'el', 'hi', 'ho')),

  P('15', IMP, 'hàbit: «nosaltres»', E('Quan érem petits, sempre ___ (anar) a l’escola a peu.', 'anàvem'),
    E('De petits, la meva germana i jo sempre ___ (jugar) a la plaça després de l’escola.', 'jugàvem')),
  P('16', IMP, 'verbs en -re: «ells»', E('Abans els meus avis ___ (viure) en una casa amb jardí.', 'vivien'),
    E('Abans els meus tiets ___ (rebre) cartes cada setmana; ara només els arriben factures.', 'rebien')),
  P('17', IMP, 'imperfet o passat perifràstic', T('No vaig sentir el telèfon perquè ___.', 'dormia', 'vaig dormir', 'dormo', 'he dormit'),
    T('Quan em vas trucar, ___ i no et vaig poder contestar.', 'em dutxava', 'em vaig dutxar', 'em dutxo', 'm’he dutxat')),
  P('18', IMP, 'imperfet de «fer»', E('Abans ___ (fer, jo) esport cada dia, però ara no tinc temps.', 'feia'),
    E('De joves, els meus pares ___ (fer) teatre cada divendres.', 'feien')),

  P('19', LEX, 'ordenar una història: «al principi»', T('___ no entenia res, però al cap d’un mes ja parlava amb tothom.', 'Al principi', 'Al final', 'De seguida', 'Demà'),
    T('___ la feina nova era molt difícil, però després va ser cada vegada més fàcil.', 'Al principi', 'Al final', 'De seguida', 'Demà')),
  P('20', LEX, 'femení de «sorprès»', E('La Mireia es va quedar molt ___ (sorprès) quan va veure el regal.', 'sorpresa'),
    E('Les veïnes es van quedar molt ___ (sorprès) amb la notícia.', 'sorpreses')),

  P('21', PI, '«per què» en una pregunta', T('—___ no vas venir al sopar? —Perquè tenia febre.', 'Per què', 'Perquè', 'Per a què', 'Quan'),
    T('—___ plora, la nena? —Perquè ha caigut.', 'Per què', 'Perquè', 'Per a què', 'Quan')),
  P('22', PI, '«quants» amb un nom', E('—___ anys fa que vius aquí? —Quatre.', 'Quants'),
    E('—___ persones vindran a la festa? —Unes trenta.', 'Quantes')),
  P('23', PI, '«quin» per triar', T('—___ jersei t’agrada més? —El blau.', 'Quin', 'Què', 'Quina', 'Com'),
    T('—___ pel·lícula vols veure? —La de por.', 'Quina', 'Què', 'Quin', 'Com')),

  P('24', FOB, 'el futur', T('L’any que ve la Núria ___ a viure a Girona.', 'anirà', 'va anar', 'anava', 'ha anat'),
    T('D’aquí a dos anys els meus fills ___ a la universitat.', 'estudiaran', 'van estudiar', 'estudiaven', 'han estudiat')),
  P('25', FOB, 'l’obligació: «haver de»', T('Em fa mal una dent: ___ al dentista.', 'he d’anar', 'tinc que anar', 'haig anar', 'he que anar'),
    T('Demà em llevo a les cinc: avui ___ aviat.', 'he de sopar', 'tinc que sopar', 'haig sopar', 'he que sopar')),

  P('26', ICH, 'l’imperatiu', T('Laura, ___ la finestra, que fa fred!', 'tanca', 'tancar', 'tanques', 'tancaves'),
    T('Pau, ___ el llum, que ja és molt tard!', 'apaga', 'apagar', 'apagues', 'apagaves')),
  P('27', ICH, 'comparar: «tan… com»', T('Aquest hotel és tan car ___ l’altre.', 'com', 'que', 'de', 'quant'),
    T('La meva filla ja és tan alta ___ jo.', 'com', 'que', 'de', 'quant')),
  P('28', ICH, 'el pronom «hi» de lloc', E('—Coneixes aquest restaurant? —Sí, ___ vaig anar diumenge amb la família.', 'hi'),
    E('—Vas sovint al gimnàs? —Sí, ___ vaig tres dies per setmana.', 'hi')),
];

// Cada plaça és un text amb tres preguntes; també la primera opció és la bona.
const LECTURES_A2 = [
  P('t1', null, 'un correu', { titol: 'El pis nou', text: 'Hola, Irene!\nNosaltres ja vivim al pis nou. És més petit que el d’abans, però té un balcó i hi toca molt el sol. El barri és tranquil i els veïns semblen simpàtics. Només hi ha un problema: el metro és lluny, i ara en Dani ha d’anar a la feina amb autobús.\nDissabte que ve farem un sopar amb uns amics. Vols venir? No cal que portis res, però si vens amb cotxe, avisa’m, perquè al nostre carrer no es pot aparcar.\nUna abraçada,\nSònia', p: [
    ['Què li agrada, a la Sònia, del pis nou?', 'Que té molta llum.', 'Que és més gran.', 'Que és a prop del metro.'],
    ['Com va a treballar en Dani, ara?', 'Amb autobús.', 'Amb metro.', 'Amb cotxe.'],
    ['Per què la Irene ha d’avisar si va al sopar amb cotxe?', 'Perquè no el podrà deixar al carrer.', 'Perquè haurà de portar en Dani.', 'Perquè haurà de portar el menjar.']] }, { titol: 'Les vacances', text: 'Hola, Marc!\nAl final no anirem a Mallorca a l’agost, perquè els vols són massa cars. Passarem una setmana als Pirineus, i hi anirem amb tren. Hem llogat una casa petita a prop d’un riu. Té tres habitacions i nosaltres només en necessitem dues.\nVols venir uns dies? De dia caminarem per la muntanya i a la nit mirarem les estrelles. Porta un jersei, que al vespre fa fred. Contesta’m abans de divendres: la propietària vol saber si serem quatre o cinc.\nUna abraçada,\nOriol', p: [
    ['Per què no van a Mallorca?', 'Perquè el viatge costa massa diners.', 'Perquè no els agrada la platja.', 'Perquè no tenen vacances a l’agost.'],
    ['On podria dormir en Marc?', 'En una habitació que queda lliure.', 'En un hotel a prop del riu.', 'A fora, sota les estrelles.'],
    ['Què ha de fer en Marc abans de divendres?', 'Dir si hi va o no.', 'Comprar el bitllet de tren.', 'Trucar a la propietària.']] }),
  P('t2', null, 'un avís', { titol: 'Taller de cuina', text: 'El centre cívic organitza un taller de cuina els dijous de maig, de set a nou del vespre. Cada dia prepararem un plat diferent i, en acabar, ens el menjarem tots junts. No cal saber cuinar.\nEl preu és de 30 euros i inclou el menjar, però cada persona ha de portar un davantal. Hi ha dotze places. Us hi podeu apuntar a la recepció fins al 25 d’abril. Si el taller s’omple, en farem un altre al juny.', p: [
    ['Què fan al final de cada classe?', 'Sopen plegats.', 'Trien el plat del dia següent.', 'Netegen la cuina.'],
    ['Què han de portar els participants?', 'Un davantal.', 'El menjar.', 'Un plat.'],
    ['Què passarà si s’hi apunta molta gent?', 'Hi haurà un segon taller.', 'El taller durarà més setmanes.', 'El taller costarà menys diners.']] }, { titol: 'L’ascensor', text: 'Dimarts que ve començaran les obres per canviar l’ascensor. Duraran tres setmanes i, durant aquest temps, tothom haurà de pujar a peu. Els treballadors vindran de dilluns a divendres, de vuit del matí a cinc de la tarda.\nSi teniu problemes per pujar les escales, truqueu a l’administradora: un noi us ajudarà amb les bosses de la compra.\nDilluns, a les vuit del vespre, farem una reunió a l’entrada per contestar les vostres preguntes.', p: [
    ['Quan no hi haurà soroll a l’edifici?', 'Dissabte i diumenge.', 'Dimarts al matí.', 'Cada dia, a partir de les tres.'],
    ['Qui pot demanar ajuda?', 'Les persones que caminen amb dificultat.', 'Les persones que treballen als matins.', 'Les persones que no poden anar a la reunió.'],
    ['Per què fan la reunió?', 'Per resoldre dubtes.', 'Per triar l’ascensor nou.', 'Per conèixer els treballadors.']] }),
  P('t3', null, 'una anècdota', { titol: 'La maleta', text: 'L’estiu passat vaig anar a Sicília amb la meva germana. A l’aeroport vaig agafar una maleta negra i vam anar a l’hotel. Quan la vaig obrir, no m’ho podia creure: a dins hi havia joguines i roba de nen!\nVaig trucar de seguida a l’aeroport. Una família tenia la meva maleta i també em buscava. Ens vam trobar al vespre i vam riure molt. Al final vam sopar tots junts, i encara ens escrivim.', p: [
    ['Quin problema hi va haver?', 'Va agafar una maleta que no era seva.', 'Li van robar la maleta a l’hotel.', 'La seva maleta no va sortir de l’avió.'],
    ['Què hi havia a la maleta?', 'Coses d’una criatura.', 'Roba de la seva germana.', 'Records de Sicília.'],
    ['Com va acabar la història amb la família?', 'Es van fer amics.', 'Es van enfadar.', 'No es van arribar a veure.']] }, { titol: 'La festa', text: 'Dissabte passat en Lluc celebrava l’aniversari a casa seva. Jo no sabia bé el pis: vaig trucar al tercer i em va obrir una senyora molt amable. A dins hi havia música i molta gent, i vaig deixar el pastís a la cuina.\nAl cap de deu minuts vaig preguntar per en Lluc, i ningú no el coneixia. Ell vivia al quart! La senyora va riure molt i jo li vaig donar un tros de pastís. Ara, quan vaig a veure en Lluc, sempre passo a saludar-la.', p: [
    ['Quin error va fer?', 'Va entrar en un altre pis.', 'Va anar-hi un altre dia.', 'Va deixar el pastís a casa.'],
    ['Com va descobrir l’error?', 'Allà no sabien qui era en Lluc.', 'La senyora l’hi va dir a la porta.', 'En Lluc li va trucar.'],
    ['Com va reaccionar la senyora?', 'Li va fer gràcia.', 'Es va enfadar.', 'Es va espantar.']] }),
  P('t4', null, 'abans i ara', { titol: 'El meu poble', text: 'Em dic Ramon i tinc setanta anys. Quan era jove, al meu poble hi havia una escola, dues botigues i un cinema. Els caps de setmana ballàvem a la plaça i tothom es coneixia. Després, molta gent va marxar a la ciutat, i el cinema es va quedar sense públic i va tancar.\nAra les coses tornen a canviar. Han vingut famílies joves que treballen des de casa, i l’escola, que només tenia sis alumnes, ara en té vint. El cinema no tornarà, però aquest estiu tornarem a ballar a la plaça.', p: [
    ['Per què va tancar el cinema?', 'Perquè al poble quedava poca gent.', 'Perquè la gent preferia ballar.', 'Perquè a la ciutat n’hi havia un de millor.'],
    ['Qui ha arribat al poble fa poc?', 'Famílies que hi viuen i hi treballen.', 'Gent gran que hi havia nascut.', 'Turistes que hi passen l’estiu.'],
    ['Com veu en Ramon el futur del poble?', 'Amb esperança.', 'Amb por.', 'Amb tristesa.']] }, { titol: 'La llibreria', text: 'Em dic Mercè i fa trenta anys que tinc una llibreria. Abans venia sobretot diaris: cada matí hi havia cua a la porta i jo obria a les sis. Després la gent va començar a llegir les notícies al mòbil, i gairebé vaig tancar.\nLa meva filla em va donar una idea: posar-hi quatre taules i servir cafè. Ara els clients s’hi queden més estona, i els divendres convidem algú que ha escrit un llibre. No guanyo tants diners com abans, però obro a les deu i cada matí hi vaig amb ganes.', p: [
    ['Per què anava malament la llibreria?', 'Perquè es venien pocs diaris.', 'Perquè obria massa tard.', 'Perquè els llibres eren massa cars.'],
    ['Què hi ha de nou, a la llibreria?', 'S’hi pot prendre alguna cosa.', 'Ara la porta la filla.', 'Ara només ven diaris.'],
    ['Com se sent la Mercè, ara?', 'Contenta amb la feina.', 'Preocupada pels diners.', 'Cansada de treballar.']] }),
];

// Un test per nivell. prop: a partir d'aquí, «hi ets a prop» (el 65 %).
const TESTS = { a2: { llengua: LLENGUA_A2, lectures: LECTURES_A2, passa: 30, prop: 26, minims: { llengua: 20, comprensio: 8 } } };

// ── EL MOTOR (sense DOM) ──
// Una peça és una plaça i la seva variant: «07a», «t2a». De cada resposta se'n desa un codi, com
// als tests de nivell: 1 bé, 5 només falla l'accent (mig encert), 0 malament, n «No ho sé».
const { NOTES, codi, barreja, esc, el, boto } = TestNivell.eines;
const LLETRES = 'abcdefgh';
const places = n => [...TESTS[n].llengua, ...TESTS[n].lectures];
const quantes = p => (p.tema ? 1 : 3);
const total = n => places(n).reduce((s, p) => s + quantes(p), 0);
function busca(n, id) {
  const p = places(n).find(x => x.id === id.slice(0, -1)), v = p && p.v[LLETRES.indexOf(id.at(-1))];
  return v ? { p, v } : null;
}
// De cada plaça, una variant que no sigui la de l'última vegada, si n'hi ha cap altra.
function nou(n, abans = '') {
  const vistes = new Set(abans.split(' ').map(x => x.split(':')[0]));
  return { nivell: n, r: [], peces: places(n).map(p => {
    const ids = p.v.map((_, i) => p.id + LLETRES[i]), noves = ids.filter(id => !vistes.has(id));
    return barreja(noves.length ? noves : ids)[0];
  }) };
}
// La peça que toca ara, i quina de les seves preguntes; null si s'ha acabat.
function pas(t) {
  const k = t.peces.findIndex((id, i) => (t.r[i] || '').length < quantes(busca(t.nivell, id).p));
  return k < 0 ? null : { k, i: (t.r[k] || '').length, ...busca(t.nivell, t.peces[k]) };
}
const fetes = t => t.r.join('').length;
const enText = t => t.peces.map((id, i) => `${id}:${t.r[i]}`).join(' ');
// r: les respostes en text, com queden desades. Els temes per repassar: els que no arriben al 75 %.
function puntua(n, r) {
  const T = TESTS[n], punts = { llengua: 0, comprensio: 0 }, perTema = {};
  for (const [id, codis] of r.split(' ').map(x => x.split(':'))) {
    const b = busca(n, id); if (!b) continue;
    const nota = [...codis].reduce((s, c) => s + NOTES[c], 0);
    punts[b.p.tema ? 'llengua' : 'comprensio'] += nota;
    if (b.p.tema) { const x = perTema[b.p.tema] ||= { be: 0, de: 0 }; x.be += nota; x.de++; }
  }
  const suma = punts.llengua + punts.comprensio;
  const minims = punts.llengua >= T.minims.llengua && punts.comprensio >= T.minims.comprensio;
  const temes = Object.entries(perTema).filter(([, x]) => x.be / x.de < 0.75).sort((a, b) => a[1].be / a[1].de - b[1].be / b[1].de).map(([c]) => c);
  return { ...punts, suma, passa: suma >= T.passa && minims, prop: suma >= T.prop, temes };
}

// ── LES PANTALLES ──
if (typeof TRADUCCIONS !== 'undefined') {
  Object.assign(TRADUCCIONS.es, {
    tfTitol: 'Test de final del {n}', tfQueEs: '{t} preguntas de gramática, vocabulario y lectura, unos 20 minutos.',
    tfComPasses: 'Se aprueba con {p} de {t}, y como mínimo {l} de {tl} en lengua y {c} de {tc} en lectura. Si lo apruebas, ganas una medalla.',
    tfComVa: 'No puedes volver atrás. Al final te diremos qué temas repasar, no las respuestas.',
    tfLimit: 'Es una orientación, no un certificado oficial. No mira cómo hablas ni cómo redactas.',
    tfComenca: 'Empezar', tfUltima: 'La última vez: {s} de {t}.',
    tfPart1: 'Parte 1 de 2 · Gramática y vocabulario', tfPart2: 'Parte 2 de 2 · Lectura', tfEscriuSola: 'Escribe la palabra que falta.',
    tfPassa: '¡Has aprobado el test del {n}!', tfProp: 'Estás cerca del {n}', tfNo: 'Todavía no dominas el {n}',
    tfPassaSub: 'Dominas la gramática, el vocabulario y la lectura del {n}.', tfMedalla: 'La medalla está en Fites.',
    tfPropSub: 'Con un repaso de estos temas lo tienes a tu alcance.', tfNoSub: 'Repasa estos temas y vuelve a probarlo.',
    tfPropLec: 'Ahora te conviene leer textos cortos en catalán.',
    tfBones: '{s} de {t}', tfLlengua: 'Gramática y vocabulario', tfLectura: 'Lectura', tfMinim: 'mínimo {m}',
    tfRepassa: 'Para repasar', tfPolir: 'Para acabar de pulirlo', tfDema: 'Podrás repetirlo mañana.', tfDies: 'Podrás repetirlo dentro de {d} días.', tfTorna: 'Volver al nivel',
  });
  Object.assign(TRADUCCIONS.en, {
    tfTitol: '{n} final test', tfQueEs: '{t} questions on grammar, vocabulary and reading, about 20 minutes.',
    tfComPasses: 'To pass you need {p} out of {t}, with at least {l} out of {tl} in language and {c} out of {tc} in reading. If you pass, you win a medal.',
    tfComVa: "You can't go back. At the end we'll tell you which topics to review, not the answers.",
    tfLimit: "It's a guide, not an official certificate. It doesn't look at how you speak or write.",
    tfComenca: 'Start', tfUltima: 'Last time: {s} out of {t}.',
    tfPart1: 'Part 1 of 2 · Grammar and vocabulary', tfPart2: 'Part 2 of 2 · Reading', tfEscriuSola: 'Write the missing word.',
    tfPassa: "You've passed the {n} test!", tfProp: "You're close to {n}", tfNo: "You haven't mastered {n} yet",
    tfPassaSub: "You've mastered {n} grammar, vocabulary and reading.", tfMedalla: 'Your medal is in Fites.',
    tfPropSub: 'Review these topics and it will be within reach.', tfNoSub: 'Review these topics and try again.',
    tfPropLec: 'Reading short texts in Catalan will help you now.',
    tfBones: '{s} out of {t}', tfLlengua: 'Grammar and vocabulary', tfLectura: 'Reading', tfMinim: 'minimum {m}',
    tfRepassa: 'To review', tfPolir: 'To polish it off', tfDema: 'You can take it again tomorrow.', tfDies: 'You can take it again in {d} days.', tfTorna: 'Back to the level',
  });
}
let t = null, ara = null, opcions = [];
const U = n => n.toUpperCase(), vocal = n => n[0] === 'a';
const elN = n => (vocal(n) ? "l'" : 'el ') + U(n), delN = n => (vocal(n) ? "de l'" : 'del ') + U(n);
const desatAra = n => { const d = testFinalDesat(n); return d && d.peces.every(id => busca(n, id)) ? d : null; };
const desa = () => { try { localStorage.setItem(TEST_FINAL_CLAU + t.nivell, JSON.stringify({ de: _dadesDe, quan: Date.now(), ...t })); } catch (e) {} };
// Mig encert: «30,5» en català i en castellà, «30.5» en anglès.
const xifra = x => String(x).replace('.', idiomaApp() === 'en' ? '.' : ',');
const creu = () => TestNivell.eines.creu('TestFinal');
const pinta = TestNivell.eines.pinta;

function obre(n) {
  TestNivell.eines.capa(tx('tfTitol', `Test de final ${delN(n)}`, { n: U(n) }));
  _testObert = 'final';
  const u = (progress.testsFinals || {})[n];
  if (!desatAra(n) && u && testFinalEspera(n)) return pintaResultat(n, u, false);
  pintaInici(n, u);
}
// En tancar-lo, la pantalla de sota (el nivell) es repinta: la targeta ha canviat.
function tanca() {
  t = ara = null; _testObert = false;
  el('test-overlay')?.remove();
  repintaProgres();
}
function pintaInici(n, u) {
  const T = TESTS[n], d = desatAra(n), q = total(n), tl = T.llengua.length, tc = q - tl, f = d ? fetes(d) : 0;
  pinta(`<div class="tn-dalt tn-sol">${creu()}</div><h1>${tx('tfTitol', `Test de final ${delN(n)}`, { n: U(n) })}</h1>
    <p class="tn-p">${tx('tfQueEs', `${q} preguntes de gramàtica, vocabulari i lectura, uns 20 minuts.`, { t: q })}</p>
    <p class="tn-p">${tx('tfComPasses', `Es passa amb ${T.passa} de ${q}, i com a mínim ${T.minims.llengua} de ${tl} a llengua i ${T.minims.comprensio} de ${tc} a lectura. Si el passes, guanyes una medalla.`, { p: T.passa, t: q, l: T.minims.llengua, tl, c: T.minims.comprensio, tc })}</p>
    <p class="tn-p">${tx('tfComVa', 'No pots tornar enrere. Al final et direm quins temes has de repassar, no les respostes.')}</p>
    ${u ? `<p class="tn-p">${tx('tfUltima', `L'última vegada: ${xifra(u.llengua + u.comprensio)} de ${q}.`, { s: xifra(u.llengua + u.comprensio), t: q })}</p>` : ''}
    <p class="tn-nota">${tx('tfLimit', 'És una orientació, no un certificat oficial. No mira com parles ni com redactes.')}</p>
    ${d ? `<p class="tn-p">${tx('testContinuaSub', `Portes ${f} de ${q} preguntes.`, { n: f, t: q })}</p>${boto(tx('testContinua', 'Continua el test'), `TestFinal.continua('${n}')`, 'primary')}`
      : boto(tx('tfComenca', 'Comença'), `TestFinal.comenca('${n}')`, 'primary')}`);
}
function comenca(n) { t = nou(n, ((progress.testsFinals || {})[n] || {}).r); avança(); }
function continua(n) { const d = desatAra(n); t = { nivell: n, peces: d.peces, r: d.r }; avança(); }
function avança() {
  ara = pas(t);
  if (!ara) return acaba();
  const { p, v, i } = ara, f = fetes(t), q = total(t.nivell), tria = !p.tema || v.t === 'tria';
  opcions = !tria ? [] : barreja(p.tema ? v.op : v.p[i].slice(1));
  const cos = !p.tema ? `<div class="tn-part">${tx('tfPart2', 'Part 2 de 2 · Lectura')}</div><h2 lang="ca">${esc(v.titol)}</h2>
      <div class="tn-caixa" lang="ca">${esc(v.text).replace(/\n/g, '<br>')}</div><div class="tn-frase tn-petita" lang="ca">${esc(v.p[i][0])}</div>`
    : `<div class="tn-part">${tx('tfPart1', 'Part 1 de 2 · Gramàtica i vocabulari')}</div>
      <div class="tn-consigna">${tria ? tx('testQueHiVa', 'Què hi va?') : v.text.includes('(') ? tx('testEscriu', 'Escriu el que falta. Entre parèntesis tens la paraula de partida.') : tx('tfEscriuSola', 'Escriu la paraula que falta.')}</div>
      <div class="tn-frase" lang="ca">${esc(v.text).replace('___', '<span class="tn-buit"></span>')}</div>`;
  pinta(TestNivell.eines.barra(f, q, f + 1, 'TestFinal') + cos
    + (tria ? TestNivell.eines.llistaOpcions('tria', opcions, 'TestFinal') : TestNivell.eines.campEscriu('TestFinal'))
    + TestNivell.eines.noHoSe('tria', 'TestFinal'));
  if (!tria) el('tn-camp')?.focus?.();
}
function apunta(c) { t.r[ara.k] = (t.r[ara.k] || '') + c; desa(); avança(); }
const massaAviat = () => !ara || TestNivell.eines.massaAviat();
function tria(i) {
  if (massaAviat()) return;
  apunta(i < 0 ? 'n' : opcions[i] === (ara.p.tema ? ara.v.op[0] : ara.v.p[ara.i][1]) ? '1' : '0');
}
function escriu() {
  const camp = el('tn-camp');
  if (massaAviat() || !camp) return;
  if (!camp.value.trim()) return camp.focus();
  apunta(codi(camp.value, ara.v.r));
}
// El resultat: l'últim, i el dia que es va passar, que no es perd si després es repeteix i no surt.
function acaba() {
  const n = t.nivell, r = enText(t), p = puntua(n, r), abans = (progress.testsFinals || {})[n] || {};
  const u = { dia: diaLocal(), passat: abans.passat || (p.passa ? diaLocal() : null), llengua: p.llengua, comprensio: p.comprensio, r };
  progress.testsFinals = { ...(progress.testsFinals || {}), [n]: u };
  // La medalla es diu aquí: que no torni a sortir com a nova a l'exercici següent.
  if (u.passat && Array.isArray(progress.celebratedAch) && !progress.celebratedAch.includes('final_' + n)) progress.celebratedAch.push('final_' + n);
  saveProgress();
  try { localStorage.removeItem(TEST_FINAL_CLAU + n); } catch (e) {}
  t = ara = null;
  pintaResultat(n, u, p.passa && !abans.passat);
}
function pintaResultat(n, u, festa) {
  const T = TESTS[n], p = puntua(n, u.r), q = total(n), tl = T.llengua.length, tc = q - tl, suma = xifra(u.llengua + u.comprensio), d = testFinalEspera(n), N = { n: U(n) };
  const temes = p.temes.slice(0, 4), lectura = u.comprensio < T.minims.comprensio;
  const titol = p.passa ? tx('tfPassa', `Has passat el test ${delN(n)}!`, N) : p.prop ? tx('tfProp', `Ets a prop ${delN(n)}`, N) : tx('tfNo', `Encara no domines ${elN(n)}`, N);
  const sub = p.passa ? `${tx('tfPassaSub', `Domines la gramàtica, el vocabulari i la lectura ${delN(n)}.`, N)} 🏅 ${tx('tfMedalla', 'Tens la medalla a Fites.')}`
    : [temes.length && (p.prop ? tx('tfPropSub', 'Amb un repàs d\'aquests temes el tens a l\'abast.') : tx('tfNoSub', 'Repassa aquests temes i torna-ho a provar.')), lectura && tx('tfPropLec', 'Ara et convé llegir textos curts en català.')].filter(Boolean).join(' ');
  const fila = (nom, x, de, minim) => `<div class="tn-fila"><b>${nom}</b> · ${tx('tfBones', `${xifra(x)} de ${de}`, { s: xifra(x), t: de })}${x < minim ? ` <span class="tn-minim">(${tx('tfMinim', `mínim ${minim}`, { m: minim })})</span>` : ''}
    <div class="tn-barra" aria-hidden="true"><i style="width:${100 * x / de}%"></i></div></div>`;
  pinta(`<div class="tn-dalt tn-sol">${creu()}</div><h1>${titol}</h1>
    <div class="tn-punts">${tx('tfBones', `${suma} de ${q}`, { s: suma, t: q })}</div><p class="tn-p">${sub}</p>
    ${fila(tx('tfLlengua', 'Gramàtica i vocabulari'), u.llengua, tl, T.minims.llengua)}${fila(tx('tfLectura', 'Lectura'), u.comprensio, tc, T.minims.comprensio)}
    ${temes.length ? `<h2>${p.passa ? tx('tfPolir', 'Per acabar-ho de polir') : tx('tfRepassa', 'Per repassar')}</h2>${temes.map(c => `<button type="button" class="ct-btn secondary tn-op" lang="ca" onclick="TestFinal.repassa('${n}', this.textContent)">${esc(c)}</button>`).join('')}` : ''}
    <p class="tn-nota">${d && !p.passa ? (d === 1 ? tx('tfDema', 'El podràs repetir demà.') : tx('tfDies', `El podràs repetir d'aquí a ${d} dies.`, { d })) + ' ' : ''}${tx('tfLimit', 'És una orientació, no un certificat oficial. No mira com parles ni com redactes.')}</p>
    ${boto(tx('tfTorna', 'Torna al nivell'), 'TestFinal.tanca()', 'primary')}`);
  if (festa) showConfetti();
}
function repassa(n, cat) { tanca(); openCategory(n, cat); }

return { obre, tanca, comenca, continua, tria, escriu, repassa,
  // Per a les proves i les eines de Catala/TestNivell:
  TESTS, nou, pas, puntua, total, estat: () => ({ t, ara, opcions }) };
})();
