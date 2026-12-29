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

// ── B1 (28/12/2026) ── 15 temes: dues places de cada un, tret de «Verbs irregulars» i «Preposicions», que en tenen una.
const IP = 'Imperfet i perifràstic B1', PF = 'Pronoms febles B1', VI = 'Verbs irregulars B1', CON = 'Connectors B1',
  FC = 'Futur i condicional B1', PER = 'Perífrasis B1', SUB = 'Subordinades B1', LQ = 'Lèxic quotidià B1',
  REL = 'Oracions de relatiu B1', PRE = 'Preposicions B1', ORT = 'Ortografia B1', RV = 'Règim verbal B1', PASB = 'Veu passiva B1',
  DCP = 'Desitjos, consells i prohibicions', PTQ = 'Plusquamperfet i «tot i que»';

const LLENGUA_B1 = [
  P('01', IP, 'el fet que interromp: passat perifràstic', T('Ahir sortia de casa quan ___ la veïna a l’escala.', 'vaig trobar', 'trobava', 'trobo', 'he trobat'),
    T('Diumenge passat passejàvem pel bosc quan ___ un senglar.', 'va aparèixer', 'apareixia', 'apareix', 'ha aparegut')),
  P('02', IP, 'la situació de fons: imperfet', E('Quan la vaig conèixer, la Joana ___ (estudiar) dret i encara vivia amb els pares.', 'estudiava'),
    E('Dissabte vam tornar d’hora perquè tots ___ (estar, nosaltres) molt cansats.', 'estàvem')),

  P('03', PF, '«en» en lloc d’un complement amb «de»', E('—Saps res de l’accident? —No, no ___ sé res.', 'en'),
    E('—Tens ganes d’anar a la festa? —No, no ___ tinc gens.', 'en')),
  P('04', PF, '«hi» amb verbs com «pensar en» i «acostumar-se a»', T('—Penses en les vacances? —No, ara no ___ penso gens.', 'hi', 'en', 'les', 'ho'),
    T('—Ja t’has acostumat al fred d’aquí? —Encara no ___ he acostumat del tot.', 'm’hi', 'me n’', 'me l’', 'm’ho')),

  P('05', VI, 'present: «ells»', E('Els meus veïns sempre ___ (dir, present) que no hi ha prou llum al carrer.', 'diuen'),
    E('Les teves amigues ___ (voler, present) venir amb nosaltres diumenge.', 'volen')),

  P('06', CON, 'la causa al davant: «com que»', T('___ no quedaven entrades, vam anar a fer un volt.', 'Com que', 'Perquè', 'Per tant', 'En canvi'),
    T('___ feia tard, vaig agafar un taxi.', 'Com que', 'Perquè', 'Per tant', 'En canvi')),
  P('07', CON, 'el contrast', T('El pis és petit i fosc; ___, és molt barat.', 'tanmateix', 'per tant', 'ja que', 'per exemple'),
    T('El pare és molt puntual; ___, la mare sempre fa tard.', 'en canvi', 'per tant', 'ja que', 'per exemple')),

  P('08', FC, 'el condicional en una hipòtesi', E('Si visquéssim més a prop, ens ___ (trobar) més sovint.', 'trobaríem'),
    E('Si em toqués la loteria, no ___ (treballar, jo) mai més.', 'treballaria')),
  P('09', FC, 'condicionals irregulars', E('Jo, al teu lloc, no li ___ (dir, condicional) res.', 'diria'),
    E('Si tinguéssim diners, ___ (fer, nosaltres) la volta al món.', 'faríem')),

  P('10', PER, '«acabar de»: una acció recent', T('El pa ja és a la taula i encara crema: ___ sortir del forn.', 'acaba de', 'torna a', 'ha de', 'deixa de'),
    T('En Martí té els cabells molls: ___ sortir de la dutxa.', 'acaba de', 'torna a', 'ha de', 'deixa de')),
  P('11', PER, 'el gerundi: una acció en curs', E('Ara no em puc posar al telèfon: estic ___ (escriure) un informe urgent.', 'escrivint'),
    E('En Nil és a la cuina: s’està ___ (beure) un got de llet.', 'bevent')),

  // Darrere de «quan», també val el futur (GEIEC 28.3: «quan vindreu»).
  P('12', SUB, '«quan» amb valor de futur', E('Quan en Pere ___ (tornar) de Londres, farem una festa.', 'torni', 'torne', 'hagi tornat', 'haja tornat', 'tornarà', 'haurà tornat'),
    E('Quan la Júlia ___ (trucar), li donarem la notícia.', 'truqui', 'truque', 'hagi trucat', 'haja trucat', 'trucarà', 'haurà trucat')),
  P('13', SUB, 'la condició real: «si» amb present', T('Si ___ gana, hi ha fruita a la nevera.', 'tens', 'tindràs', 'tinguis', 'tindries'),
    T('Si demà ___, anirem al museu.', 'plou', 'plourà', 'plogui', 'plouria')),

  P('14', DCP, 'un desig o una petició: «que» + subjuntiu', E('El barri demana que l’ajuntament ___ (posar) més fanals.', 'posi', 'pose'),
    E('La Carme vol que el seu fill ___ (cuinar) més sovint.', 'cuini', 'cuine')),
  P('15', DCP, 'una prohibició: «no» + subjuntiu', T('Anna, no ___ tan de pressa, que caurem!', 'corris', 'corre', 'córrer', 'correràs'),
    T('Oriol, no ___ res a la Mar: és una sorpresa.', 'diguis', 'dius', 'dir', 'diràs')),

  P('16', PTQ, 'el plusquamperfet: el que havia passat abans', T('Quan els bombers van arribar, els veïns ja ___ el foc.', 'havien apagat', 'han apagat', 'apaguen', 'apagaran'),
    T('Quan em vaig llevar, la meva germana ja ___ a la feina.', 'havia marxat', 'ha marxat', 'marxa', 'marxarà')),
  P('17', PTQ, '«tot i que», «encara que»', T('___ viu molt lluny, la Nerea sempre arriba puntual.', 'Tot i que', 'Com que', 'Per tant', 'Perquè'),
    T('___ no guanya gaire, en Jaume és molt feliç a la feina.', 'Encara que', 'Com que', 'Així que', 'Per això')),

  P('18', LQ, 'salut i tràmits', T('El metge m’ha fet una ___ i ara vaig a la farmàcia.', 'recepta', 'multa', 'factura', 'entrevista'),
    T('He deixat el cotxe mal aparcat i m’han posat una ___.', 'multa', 'recepta', 'cita', 'nòmina')),
  P('19', LQ, 'paraules de la feina, sense calcs', T('La ___ del departament m’ha donat el dia lliure.', 'cap', 'jefa', 'jefe', 'capa'),
    T('Al ___ de la directora hi ha una taula enorme.', 'despatx', 'despaig', 'despacho', 'despatxo')),

  P('20', REL, '«qui» darrere d’una preposició', E('Els amics amb ___ vaig viatjar viuen a Reus.', 'qui', 'els quals'),
    E('Les companyes a ___ vaig deixar els apunts no han vingut avui.', 'qui', 'les quals')),
  P('21', REL, '«el qual», «la qual» darrere d’una preposició', T('El projecte en ___ treballem s’acaba al juny.', 'el qual', 'qui', 'que', 'on'),
    T('La cadira en ___ seus és de la meva àvia.', 'la qual', 'qui', 'que', 'on')),

  P('22', PRE, 'el complement directe, sense «a»', T('Ahir vaig conèixer ___ nòvia d’en Pol.', 'la', 'a la', 'en la', 'per la'),
    T('Convidarem ___ companys de la feina al casament.', 'els', 'als', 'pels', 'en els')),

  P('23', ORT, 'els números en lletres', E('La meva àvia fa avui ___ (85) anys.', 'vuitanta-cinc', 'huitanta-cinc'),
    E('A la sala només hi caben ___ (56) persones.', 'cinquanta-sis')),
  P('24', ORT, 'la dièresi', T('El meu avi ha perdut l’___ i no sent res.', 'oïda', 'oida', 'oída', 'òida'),
    T('A la nit només prenc cafè sense ___.', 'cafeïna', 'cafeina', 'cafeína', 'cafèina')),

  P('25', RV, '«adonar-se de»', E('No m’he adonat ___ res fins que m’ho has dit.', 'de'),
    E('La Rita no s’adona mai ___ la sort que té.', 'de')),
  P('26', RV, '«confiar en», «fixar-se en»', T('Pots confiar ___ la Berta: no ho dirà a ningú.', 'en', 'amb', 'a', 'de'),
    T('No et fixis ___ el preu: t’ho regalo jo.', 'en', 'amb', 'a', 'de')),

  P('27', PASB, 'la concordança del participi', E('Les notes van ser ___ (publicar) divendres al web de l’escola.', 'publicades'),
    E('Les bicicletes van ser ___ (robar) a la matinada.', 'robades')),
  // El subjecte, definit i al davant: així concorda a tot arreu. Darrere del verb, en nord-occidental no concorda, i és normatiu (GEIEC 19.3 c).
  // «Se fabriquen» no hi és com a error: és viu en balear, valencià i gironí (GEIEC 13).
  P('28', PASB, 'la passiva amb «es»', T('Aquestes sabates ___ a Elx.', 'es fabriquen', 'es fabrica', 'són fabricat', 's’ha fabricat'),
    T('Les entrades del concert ___ per internet.', 'es venen', 'es ven', 'són venut', 's’ha venut')),
];

const LECTURES_B1 = [
  P('t1', null, 'un correu', { titol: 'La cafetera', text: 'Benvolguts,\nEl 3 de març vaig comprar una cafetera a la vostra botiga en línia. Havia d’arribar en dos dies, però va trigar gairebé dues setmanes. Quan finalment la vaig rebre, l’aigua sortia per sota i no s’escalfava prou.\nVaig trucar al servei d’atenció al client i em van dir que la portés a reparar. No hi estic d’acord: l’aparell ja venia espatllat, i no és just que hagi d’esperar encara més. Tampoc no en vull una altra, perquè ja n’he comprat una a la botiga del barri. El que demano és que em torneu els diners.\nUs adjunto el tiquet i dues fotografies.\nAtentament,\nRemei Ferrer', p: [
    ['Quin problema tenia la cafetera?', 'No funcionava bé.', 'Era d’un altre model.', 'Hi faltava una peça.'],
    ['Per què la Remei no la vol portar a reparar?', 'Perquè ja va arribar en mal estat.', 'Perquè la reparació és massa cara.', 'Perquè la botiga és massa lluny.'],
    ['Què vol la Remei?', 'Recuperar el que va pagar.', 'Rebre una cafetera nova.', 'Que la hi arreglin de franc.']] }, { titol: 'Un canvi d’horari', text: 'Hola, Andreu,\nT’escric perquè a partir del gener m’agradaria canviar l’horari. El meu fill comença l’escola bressol, que obre a les nou, i no podré ser a l’oficina a dos quarts de nou, com ara. He pensat que podria entrar a les deu i plegar una hora i mitja més tard. En Quim ja m’ha dit que no li fa res obrir ell al matí.\nSé que els dimecres tenim la reunió a primera hora. Aquell dia el nen es quedarà amb la meva mare i podré arribar com sempre.\nSi et sembla bé, en parlem quan tornis de Lleida.\nGràcies,\nEsther', p: [
    ['Per què vol canviar l’horari, l’Esther?', 'Perquè ha de portar el fill a l’escola bressol.', 'Perquè ara viu més lluny de l’oficina.', 'Perquè vol treballar menys hores.'],
    ['Què farà els dimecres?', 'Entrarà a la mateixa hora que ara.', 'Treballarà des de casa.', 'Es perdrà la reunió.'],
    ['Què en pensa, en Quim?', 'Està d’acord a obrir l’oficina.', 'També vol canviar d’horari.', 'Creu que l’Andreu dirà que no.']] }),
  P('t2', null, 'una notícia', { titol: 'El pati de l’escola', text: 'Fa tres anys, el pati de l’escola Els Tarongers era tot de ciment, i quan arribava el bon temps no s’hi podia jugar de tanta calor. Un grup de famílies va proposar de plantar-hi arbres. Al principi, l’ajuntament va dir que no, perquè trobava que el projecte costava massa. Les famílies, però, no es van rendir: van organitzar dinars populars i van recollir gairebé la meitat dels diners.\nAvui el pati té vint arbres i un hort que cuiden els alumnes. Les mestres asseguren que els nens es barallen menys i que surten a jugar amb més ganes. Ara, altres escoles de la ciutat han demanat de visitar-lo.', p: [
    ['Quin problema tenia el pati?', 'Hi feia massa calor.', 'Era massa petit.', 'Hi havia massa arbres.'],
    ['Què van fer les famílies quan l’ajuntament va dir que no?', 'Van aconseguir una part dels diners.', 'Van plantar els arbres sense permís.', 'Van canviar els fills d’escola.'],
    ['Què ha canviat, segons les mestres?', 'Hi ha menys conflictes entre els alumnes.', 'Els alumnes treuen més bones notes.', 'Les famílies participen més a les classes.']] }, { titol: 'El mercat, de nit', text: 'Cada cop menys gent jove comprava al mercat de Sant Roc, i no era pels preus: quan plegaven de la feina, ja el trobaven tancat. Per això, des de l’octubre, les parades obren els dijous fins a les deu de la nit. A més de comprar-hi, s’hi poden tastar productes i sopar a peu dret.\nEls primers resultats són bons: els dijous hi va el doble de gent que un dia normal. Tot i això, no tothom està content. Alguns venedors es queixen que l’endemà s’han de llevar a les quatre, i els veïns demanen menys soroll. A la primavera, l’ajuntament decidirà si l’experiència continua.', p: [
    ['Per què hi anaven pocs joves, abans, al mercat?', 'Perquè l’horari no els anava bé.', 'Perquè els preus eren massa alts.', 'Perquè els quedava massa lluny.'],
    ['De què es queixen alguns venedors?', 'Que dormen poc.', 'Que venen menys.', 'Que els clients fan soroll.'],
    ['Què passarà a la primavera?', 'Se sabrà si el mercat continua obrint de nit.', 'El mercat obrirà cada nit.', 'Els veïns triaran l’horari nou.']] }),
  P('t3', null, 'una experiència personal', { titol: 'La caixa del rebedor', text: 'A casa hem posat una norma: a l’hora de sopar, els mòbils es queden en una caixa, al rebedor. La idea no va ser meva, sinó de la meva filla petita, que un dia em va preguntar si el telèfon era més interessant que ella. Em va fer vergonya, perquè tenia raó.\nEls primers dies no sabíem què dir-nos, i el gran protestava. Ara els sopars duren el doble, i algun vespre ens hem quedat xerrant fins tard. No crec que els mòbils siguin dolents; de fet, el faig servir tot el dia per treballar. Però hi ha estones que val la pena compartir de debò.', p: [
    ['Per què van posar la norma?', 'Perquè la filla trobava que no l’escoltaven prou.', 'Perquè el fill gran gastava massa diners.', 'Perquè a la feina els ho van recomanar.'],
    ['Com van ser els primers sopars sense mòbil?', 'Una mica incòmodes.', 'Més llargs que ara.', 'Molt divertits.'],
    ['Què pensa dels mòbils, qui ho explica?', 'Que són útils, però no a tota hora.', 'Que els nens no n’haurien de tenir.', 'Que no serveixen per a res.']] }, { titol: 'Mai no és tard', text: 'Als cinquanta-dos anys em vaig apuntar a classes de piano. Els amics em deien que ja era tard, i el primer dia, quan vaig veure que els altres alumnes no arribaven als deu anys, vaig pensar que potser tenien raó. Vaig estar a punt de deixar-ho. Llavors la professora em va dir una cosa que no he oblidat: «A ells els hi porten els pares; vostè ho ha triat».\nHan passat tres anys i no toco gaire bé. Em costa recordar les peces, i els dits no em van prou de pressa. Però aquella mitja hora de cada vespre no la canviaria per res: és l’única estona del dia que no penso en la feina.', p: [
    ['Per què va estar a punt de deixar les classes?', 'Perquè se sentia massa gran.', 'Perquè la professora era massa exigent.', 'Perquè no tenia prou temps.'],
    ['Què li va voler dir la professora?', 'Que tenia un avantatge: hi anava perquè volia.', 'Que havia de practicar més que els nens.', 'Que havia de buscar un altre grup.'],
    ['Què li dona el piano, ara?', 'Una estona per oblidar la feina.', 'Una feina nova.', 'Molts amics de la seva edat.']] }),
  P('t4', null, 'una història', { titol: 'La carta', text: 'Quan la Bruna va buidar el pis de l’àvia, va trobar una carta sense obrir darrere d’un calaix. L’enviava un tal Vicenç des de l’Argentina, l’any 1961. A casa, ningú no n’havia sentit parlar mai.\nLa Bruna va dubtar uns quants dies abans d’obrir-la. A dins, en Vicenç explicava que havia trobat feina en una impremta i demanava a l’àvia que hi anés a viure amb ell. «Si no em contestes, entendré que no», deia al final.\nL’any següent, l’àvia s’havia casat amb l’avi, i sempre deia que havia estat feliç. Però cada Nadal, recordava ara la Bruna, preguntava al carter si no havia arribat res més.', p: [
    ['Qui devia ser, en Vicenç?', 'Un home que estimava l’àvia.', 'L’avi de la Bruna.', 'El carter del barri.'],
    ['Què va passar amb la carta?', 'L’àvia no la va llegir mai.', 'L’àvia la va contestar massa tard.', 'La Bruna la va llençar sense llegir-la.'],
    ['Què fa pensar el final de la història?', 'Que l’àvia esperava notícies d’algú.', 'Que l’àvia no volia rebre cartes.', 'Que l’àvia volia viure a l’estranger.']] }, { titol: 'Quaranta minuts tard', text: 'En Samuel feia mesos que buscava feina, i aquell matí tenia una entrevista. A l’autobús, un home gran es va marejar. En Samuel va baixar amb ell i es va esperar fins que el van venir a buscar. Quan per fi va arribar a l’oficina, amb quaranta minuts de retard i la camisa suada, li van dir que el director ja no el podia rebre.\nVa tornar a casa desanimat. L’endemà, però, li van trucar: el director volia conèixer-lo. «El meu pare m’ho ha explicat tot», li va dir quan el va veure. «Algú que perd una entrevista per ajudar un desconegut, el vull al meu equip».', p: [
    ['Per què va fer tard, en Samuel?', 'Perquè va ajudar una persona.', 'Perquè es va marejar.', 'Perquè l’autobús es va espatllar.'],
    ['Qui era l’home gran?', 'El pare del director.', 'El director de l’empresa.', 'Un company d’en Samuel.'],
    ['Com va acabar la història?', 'Li van oferir la feina.', 'El van rebre, però no el van agafar.', 'Va trobar feina en una altra empresa.']] }),
];

// ── B2 (29/12/2026) ── 14 temes: dues places de cada un com a mínim, tret de «Temps verbals» (`sensePlaces`): el que
// ensenya al B2 (hàbits, plusquamperfet) ja ho miren els tests de l'A2 i del B1. «Comprensió lectora» és la part 2.
const CON2 = 'Connectors', SUB2 = 'Subjuntiu', COH2 = 'Cohesió textual', PRO2 = 'Producció escrita', LEX2 = 'Lèxic formal B2',
  INT2 = 'Interferències', PER2 = 'Perífrasis verbals', PRE2 = 'Preposicions',
  CMP2 = 'Construccions comparatives', ORT2 = 'Ortografia B2', PF2 = 'Pronoms febles B2',
  IH2 = 'Imperfet de subjuntiu i hipòtesis', RP2 = 'Relatius i preposicions';

const LLENGUA_B2 = [
  P('01', CON2, 'la causa', T('Han ajornat la reunió ___ la directora és de viatge.', 'ja que', 'per tant', 'a fi que', 'tanmateix'),
    T('Encara no podem publicar els resultats, ___ falten dues enquestes per revisar.', 'atès que', 'per tant', 'a fi que', 'tanmateix')),
  P('02', CON2, 'la conseqüència', T('La carretera estava tallada per la neu; ___, vam haver d’ajornar el viatge.', 'per consegüent', 'no obstant això', 'en canvi', 'per exemple'),
    T('L’empresa no va presentar els comptes a temps; ___, ha hagut de pagar una multa.', 'en conseqüència', 'tot i així', 'en canvi', 'per exemple')),

  P('03', SUB2, 'el dubte: subjuntiu irregular', E('No crec que l’Arnau ___ (poder, en subjuntiu) acabar l’informe per a demà.', 'pugui', 'puga'),
    E('Dubto que la Irene ___ (voler, en subjuntiu) canviar de feina, ara que hi està tan bé.', 'vulgui', 'vulga')),
  P('04', SUB2, '«abans que», «per tal que» + subjuntiu', E('Hem de recollir la roba estesa abans que ___ (ploure).', 'plogui', 'ploga'),
    E('Posarem un cartell per tal que tothom ___ (saber) on és la sortida.', 'sàpiga', 'sàpia')),

  P('05', COH2, 'reprendre una idea amb un nom', T('El sindicat ha convocat una vaga per al dia dotze. Aquesta ___ afectarà sobretot els trens de rodalia.', 'mobilització', 'empresa', 'negociació', 'normativa'),
    T('L’ajuntament vol prohibir els patinets al centre. La ___ s’aprovarà al ple de dijous.', 'mesura', 'multa', 'protesta', 'circulació')),
  P('06', COH2, 'ordenar les parts del text', T('Primer, escalfeu l’oli; ___, afegiu-hi la ceba; finalment, tireu-hi l’arròs.', 'a continuació', 'en canvi', 'per consegüent', 'tanmateix'),
    T('D’una banda, el projecte crea llocs de treball; ___, respecta l’entorn natural.', 'de l’altra', 'per tant', 'en canvi', 'per exemple')),

  P('07', PRO2, 'una carta formal: el tractament de vostè', T('Benvolguda senyora Riera, ___ per demanar-li informació sobre el curs d’estiu.', 'em poso en contacte amb vostè', 'em poso en contacte amb tu', 'em poso en contacte amb vosaltres', 'em poso en contacte amb ella'),
    T('Benvolgut senyor Soler, ___ que hem rebut la seva sol·licitud.', 'em plau comunicar-li', 'em plau comunicar-te', 'em plau comunicar-vos', 'em plau comunicar-los')),
  P('08', PRO2, 'la conclusió d’un text formal', T('___, el centre necessita més personal, com demostren les dades que acabem d’exposar.', 'En definitiva', 'Doncs res', 'Per exemple', 'A continuació'),
    T('___, els avantatges del projecte superen clarament els inconvenients que hem comentat al llarg de l’informe.', 'Per concloure', 'Au, va', 'Per exemple', 'Per començar')),

  P('09', LEX2, 'el verb precís', T('El jurat va ___ el premi a una novel·la inèdita.', 'concedir', 'proclamar', 'nomenar', 'reconèixer'),
    T('El consell va ___ la proposta per unanimitat.', 'aprovar', 'complir', 'convocar', 'promulgar')),
  P('10', LEX2, '«quant a», «pel que fa a»', T('___ preu, totes dues ofertes són semblants.', 'Quant al', 'En quant al', 'A nivell del', 'Respecte el'),
    T('___ terminis, encara no hi ha res decidit.', 'Pel que fa als', 'En quant als', 'A nivell dels', 'Respecte els')),

  P('11', INT2, 'el neutre, sense «lo»', E('___ que més m’agrada del poble és la tranquil·litat.', 'El', 'Allò', 'La cosa'),
    E('Fes ___ que et sembli millor: tu coneixes el tema.', 'el', 'allò', 'la cosa', 'tot el', 'tot allò')),
  // «En base a» no és acceptable: GEIEC 15.4.1.
  P('12', INT2, 'les alternatives a «en base a»', T('Van fixar el preu ___ les ofertes que havien rebut.', 'a partir de', 'en base a', 'en base de', 'a base'),
    T('El tribunal ha decidit ___ les proves presentades.', 'd’acord amb', 'en base a', 'd’acord a', 'en base de')),

  P('13', PER2, '«deure» + infinitiu: una cosa probable', T('El llum del despatx és encès: la Júlia encara ___ a dins.', 'deu ser', 'deu de ser', 'té que ser', 'ha ser'),
    T('Aquella casa ___ molts anys quan la van enderrocar.', 'devia tenir', 'devia de tenir', 'tenia que tenir', 'devia tenint')),
  P('14', PER2, '«estar a punt de»', E('No em distreguis ara, que estic a ___ d’acabar el trencaclosques.', 'punt'),
    E('Apagueu els mòbils: la funció està a ___ de començar.', 'punt')),

  // «En subjuntiu»: «si teníem» i «si podia» també són possibles (GEIEC 27.2.1), i no es poden comptar com a error.
  P('15', IH2, 'una situació imaginària: «si» + imperfet de subjuntiu', E('Si ___ (tenir, nosaltres, en subjuntiu) més espai, adoptaríem un gos.', 'tinguéssim', 'tinguérem', 'tenguéssim'),
    E('Si ___ (poder, jo, en subjuntiu), canviaria de feina.', 'pogués', 'poguera')),
  P('16', IH2, '«com si» + imperfet de subjuntiu', E('En Pol gasta com si ___ (ser) milionari.', 'fos', 'fora'),
    E('Em mira com si no m’___ (entendre).', 'entengués', 'entenguera')),

  // «En un text formal»: en molts parlars, i en textos poc formals, «per» també hi val (GEIEC 14.5.1).
  P('17', PRE2, '«per a»: destinació i termini', T('En un text formal: «Hem reservat una sala ___ reunió de dilluns.»', 'per a la', 'per la', 'pel', 'per al'),
    T('En un text formal: «Les ajudes són ___ famílies amb pocs ingressos.»', 'per a les', 'per les', 'pels', 'per als')),
  P('18', PRE2, 'verbs amb «en»: «consistir en», «basar-se en»', E('L’examen consisteix ___ una redacció i una entrevista.', 'en'),
    E('Una bona amistat es basa ___ la confiança.', 'en')),

  P('19', CMP2, 'comparar amb una frase: «del que», «de les que»', T('El viatge ha estat més car ___ em pensava.', 'del que', 'del qual', 'de que', 'com'),
    T('Han vingut menys persones ___ esperàvem.', 'de les que', 'de les quals', 'de que', 'que les')),
  P('20', CMP2, 'el superlatiu amb «-íssim»', E('Les maduixes d’aquest pagès són ___ (fresc, amb «-íssim»).', 'fresquíssimes'),
    E('La cua per entrar al museu era ___ (llarg, amb «-íssim»).', 'llarguíssima')),

  P('21', ORT2, 'quan no hi va dièresi', T('Volen ___ una escola nova al barri.', 'construir', 'construïr', 'construír', 'cunstruir'),
    T('Els voluntaris s’encarreguen de ___ el menjar entre les famílies.', 'distribuir', 'distribuïr', 'distribuír', 'destribuir')),
  P('22', ORT2, 'la essa sorda: «ss», «ç»', T('La ___ sobre els horaris va durar fins a la matinada.', 'discussió', 'discusió', 'discució', 'disscusió'),
    T('Demà estrenen una ___ de teatre d’una autora jove.', 'peça', 'pessa', 'pesa', 'peza')),

  P('23', PF2, 'dos pronoms junts', E('—Em deixes els teus apunts? —Sí, demà ___ deixo.', 'te’ls'),
    E('—Que et portaran la nevera avui? —No, ___ portaran dilluns.', 'me la')),
  P('24', PF2, 'dos pronoms junts: «la hi», «l’hi»', T('—Has tornat la bicicleta a en Pau? —Sí, ___ he tornada.', 'la hi', 'li ho', 'l’ho', 'les hi'),
    T('—Has enviat el contracte al client? —Sí, ___ he enviat.', 'l’hi', 'li ho', 'l’ho', 'els hi')),

  P('25', IH2, 'una petició o un desig: imperfet de subjuntiu', E('La veïna em va demanar que li ___ (guardar, jo) el gat uns quants dies.', 'guardés', 'guardara', 'guardàs'),
    E('M’encantaria que la Carla ___ (viure) més a prop.', 'visqués', 'visquera')),
  P('26', IH2, 'la hipòtesi en el passat: condicional compost', T('Si haguéssim sortit abans, ___ a temps.', 'hauríem arribat', 'hem arribat', 'haurem arribat', 'arribarem'),
    T('Si haguessin avisat amb temps, no ___ el viatge en va.', 'hauríem fet', 'hem fet', 'haurem fet', 'farem')),

  P('27', RP2, '«el qual», «la qual» darrere d’una preposició', E('Són uns arbres sota ___ (el qual, en la forma que toca) fèiem la migdiada.', 'els quals'),
    E('És una llei contra ___ (el qual, en la forma que toca) s’han manifestat milers de persones.', 'la qual')),
  P('28', RP2, 'la preposició que cau davant de «que»', T('En un text formal: «Estem segurs ___ la proposta tirarà endavant.»', 'que', 'de que', 'en que', 'a que'),
    T('En un text formal: «Els veïns es queixen ___ ningú no els ha avisat.»', 'que', 'de que', 'en que', 'a que')),
];

const LECTURES_B2 = [
  P('t1', null, 'una carta formal', { titol: 'La factura de l’aigua', text: 'Benvolguda senyora Pallarès,\nHem rebut la seva reclamació sobre la factura de novembre i lamentem les molèsties. Un cop revisat el cas, hem comprovat que l’import és correcte: el consum va pujar perquè entre els dies 8 i 15 hi va haver una fuita d’aigua. Com que la fuita és a la instal·lació interior de l’habitatge, la reparació no va a càrrec de la companyia.\nAra bé, el reglament preveu una rebaixa per a casos com el seu, sempre que l’avaria s’hagi reparat en menys de trenta dies. Si ens envia el rebut del lampista abans de final de mes, li tornarem la meitat del que ha pagat de més. No cal que torni a omplir el formulari: només ha de respondre aquest missatge.\nAtentament,\nDaniel Fuster\nServei d’Atenció al Client', p: [
    ['Què diu la companyia de la factura?', 'Que correspon a l’aigua gastada.', 'Que conté un error de càlcul.', 'Que és d’un altre habitatge.'],
    ['Qui ha de pagar la reparació?', 'La senyora Pallarès.', 'La companyia de l’aigua.', 'La meitat cadascú.'],
    ['Què ha de fer la senyora Pallarès per tenir la rebaixa?', 'Demostrar que ha arreglat la fuita.', 'Tornar a omplir el formulari.', 'Fer canviar el comptador.']] }, { titol: 'Menys taules que persones', text: 'Benvolguts companys,\nCom sabeu, a partir del gener l’oficina ocuparà només la segona planta. No hi haurà prou taules per a tothom, i per això la direcció proposa que cadascú treballi dos dies a la setmana des de casa. Abans de decidir res, però, voldríem conèixer la vostra opinió.\nSom conscients que la mesura no afecta tothom igual: hi ha qui viu lluny i hi surt guanyant, i hi ha qui a casa no disposa d’un espai adequat. Per a aquests casos reservarem deu llocs fixos, que s’assignaran segons les necessitats de cadascú i no pas per antiguitat.\nUs demanem que respongueu l’enquesta adjunta abans del dia 15. Els resultats es comentaran a la reunió del dia 20, on es prendrà la decisió definitiva.\nCordialment,\nÀngels Batlle', p: [
    ['Per què es proposa treballar des de casa?', 'Perquè l’oficina tindrà menys espai.', 'Perquè els treballadors ho han demanat.', 'Perquè molts viuen massa lluny.'],
    ['Qui podrà tenir un lloc fix?', 'Qui més el necessiti.', 'Qui fa més anys que hi treballa.', 'Qui respongui primer l’enquesta.'],
    ['En quina fase és la proposta?', 'Encara no és definitiva.', 'S’aplicarà a partir del dia 15.', 'S’ha descartat per les queixes.']] }),
  P('t2', null, 'un article divulgatiu', { titol: 'La primera oreneta', text: 'Fa mig segle que uns quants aficionats als ocells apunten cada primavera el dia que veuen la primera oreneta. Aquells quaderns, que ningú no s’havia pres gaire seriosament, s’han convertit en una font valuosa per als científics: demostren que les orenetes arriben, de mitjana, onze dies abans que als anys setanta.\nPodria semblar una bona notícia, però els investigadors no ho veuen així. Els insectes de què s’alimenten no han avançat el seu cicle al mateix ritme, de manera que les primeres setmanes hi ha ocells, però no prou menjar. El resultat és que crien menys.\nEls autors de l’estudi admeten que les dades tenen límits, perquè no sempre hi ha hagut el mateix nombre d’observadors. Tot i això, la tendència és tan clara que no la poden atribuir a l’atzar.', p: [
    ['De què han servit els quaderns?', 'De base per a un estudi científic.', 'De guia per protegir els insectes.', 'De prova que hi ha més orenetes.'],
    ['Per què és un problema que arribin abans?', 'Perquè encara troben poc aliment.', 'Perquè encara fa massa fred.', 'Perquè ningú no les pot observar.'],
    ['Què pensen els autors de les dades?', 'Que són vàlides, tot i no ser perfectes.', 'Que s’haurien de tornar a recollir.', 'Que no permeten treure conclusions.']] }, { titol: 'El cafè de les reparacions', text: 'Un dissabte al mes, el casal del barri s’omple de torradores que no torren i de ràdios mudes. Al Cafè de les Reparacions, una dotzena de voluntaris ajuden qui ho vol a arreglar els seus aparells. No és un servei tècnic gratuït, insisteixen: el propietari s’asseu al costat del voluntari i agafa el tornavís.\nDes que va obrir, ara fa dos anys, s’hi han salvat sis de cada deu objectes. Els altres solen quedar sense solució per dos motius: el fabricant no en ven els recanvis, o ha enganxat les peces de manera que no es poden separar sense trencar-les.\nAlguns comerciants temien perdre clients, però ha passat el contrari. La ferreteria, per exemple, ven més eines que mai, i ha acabat col·laborant amb el projecte.', p: [
    ['Què hi fa qui porta un aparell espatllat?', 'Participa en la reparació.', 'El deixa i el recull un altre dia.', 'El canvia per un altre de nou.'],
    ['Per què alguns objectes no es poden arreglar?', 'Per decisions del fabricant.', 'Per la falta de voluntaris.', 'Pel preu de la reparació.'],
    ['Com ha afectat el projecte la ferreteria?', 'Li ha portat més vendes.', 'Li ha fet perdre clients.', 'L’ha obligada a abaixar els preus.']] }),
  P('t3', null, 'un article d’opinió', { titol: 'Restaurants sense criatures', text: 'Cada cop hi ha més restaurants que anuncien que no admeten criatures. Els qui ho defensen parlen del dret a sopar tranquils, i confesso que algun vespre, amb un nen cridant a la taula del costat, els he donat la raó. Ara bé, quan hi penso amb calma, la idea em sembla perillosa.\nNo hi ha cap altre grup de persones que gosem excloure amb aquesta naturalitat. El problema no és l’edat, sinó la passivitat de qui acompanya el nen i no li diu res; i d’adults que criden, n’hi ha a tot arreu. A més, com aprendran a comportar-se en un restaurant si no hi poden entrar?\nPosar normes, sí, i exigir que tothom les respecti. Tancar la porta segons l’edat, no.', p: [
    ['Què reconeix qui escriu l’article?', 'Que a vegades els crits l’han molestat.', 'Que prefereix sopar a casa.', 'Que els seus fills criden massa.'],
    ['Segons el text, qui té la culpa del soroll dels nens?', 'Els adults que van amb ells.', 'Els amos dels restaurants.', 'Els clients que es queixen.'],
    ['Quina solució proposa?', 'Que les normes siguin iguals per a tothom.', 'Que hi hagi restaurants per a famílies.', 'Que els nens hi vagin en un altre horari.']] }, { titol: 'Llibres a mitges', text: 'Durant anys vaig acabar tots els llibres que començava, encara que m’avorrissin. Em semblava una qüestió de respecte cap a l’autor, o potser d’orgull. Fins que una bibliotecària em va fer un càlcul senzill: si en llegia vint cada any, me’n quedaven uns vuit-cents. «En vol dedicar gaires, als que no li diuen res?», em va preguntar.\nD’ençà d’aquell dia, si a la pàgina cinquanta un llibre no m’ha interessat, el tanco sense remordiments. Algú em dirà que hi ha obres que demanen paciència, i és cert: per això en guardo unes quantes per a més endavant. No dic que siguin dolentes; dic que potser encara no és el moment.\nAbandonar un llibre no és cap fracàs. El fracàs seria deixar de llegir.', p: [
    ['Per què acabava tots els llibres, abans?', 'Perquè creia que ho havia de fer.', 'Perquè tots li agradaven.', 'Perquè en tenia molt pocs.'],
    ['Què li va fer entendre la bibliotecària?', 'Que el temps per llegir és limitat.', 'Que llegia massa a poc a poc.', 'Que triava malament les lectures.'],
    ['Què pensa d’alguns dels llibres que deixa?', 'Que potser els reprendrà.', 'Que no tenen prou qualitat.', 'Que són massa llargs.']] }),
  P('t4', null, 'un relat', { titol: 'L’últim mirall', text: 'Feia quaranta anys que el senyor Roure penjava la clau de la barberia al mateix ganxo. Aquell dilluns, però, se la va guardar a la butxaca. El fill del forner, que hi anava cada mes, li va preguntar si la pròxima vegada podria venir una mica més tard.\n—Vine quan vulguis —va respondre ell, i es va posar a escombrar un terra que ja era net.\nQuan es va quedar sol, va tapar els miralls amb llençols, un per un, com qui acotxa una criatura. El de l’entrada el va deixar per al final. S’hi va mirar una estona, es va arreglar el coll de la camisa i va fer que sí amb el cap, com feia amb els clients quan la feina havia quedat bé.\nDesprés va apagar el llum. Al carrer, tot continuava com si res.', p: [
    ['Què passa aquell dilluns?', 'El barber plega per sempre.', 'El barber estrena una botiga.', 'El barber se’n va de vacances.'],
    ['Què en sap, el fill del forner?', 'No sospita res.', 'Ha vingut a acomiadar-se.', 'Vol quedar-se la barberia.'],
    ['Com se sent el barber davant de l’últim mirall?', 'Satisfet de la seva feina.', 'Enfadat amb els clients.', 'Avergonyit del seu aspecte.']] }, { titol: 'A la sala d’espera', text: 'La Tecla i l’Ernest no es parlaven des de l’enterrament del pare, i d’això feia nou anys. Quan ella el va veure assegut a la sala d’espera de l’hospital, va estar temptada de fer mitja volta. Ell va aixecar el cap, va treure l’abric de la cadira del costat i va tornar a mirar el diari.\nLa Tecla s’hi va asseure. Van passar vint minuts sense dir res. De tant en tant ell girava full, massa de pressa per haver-lo llegit. Quan per fi va sortir la metgessa i va dir que la mare es posaria bé, l’Ernest va plegar el diari en quatre, com feia el pare.\n—Has sopat? —va preguntar, sense mirar-la.\nNo era una disculpa, però la Tecla va pensar que s’hi assemblava força.', p: [
    ['Quina relació tenen la Tecla i l’Ernest?', 'Són germans i estaven barallats.', 'Són un matrimoni separat.', 'Són veïns i gairebé no es coneixen.'],
    ['Com es nota que l’Ernest està nerviós?', 'Fa veure que llegeix.', 'Parla sense parar.', 'Surt a buscar la metgessa.'],
    ['Què vol dir la pregunta final?', 'Que l’Ernest vol fer les paus.', 'Que l’Ernest té molta gana.', 'Que l’Ernest vol que ella se’n vagi.']] }),
];

// Un test per nivell. prop: a partir d'aquí, «hi ets a prop» (el 65 %).
const TALLS = { passa: 30, prop: 26, minims: { llengua: 20, comprensio: 8 } };
const TESTS = { a2: { llengua: LLENGUA_A2, lectures: LECTURES_A2, ...TALLS }, b1: { llengua: LLENGUA_B1, lectures: LECTURES_B1, ...TALLS },
  b2: { llengua: LLENGUA_B2, lectures: LECTURES_B2, sensePlaces: ['Temps verbals'], ...TALLS } };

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
