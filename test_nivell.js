// ══ TESTS DE NIVELL (decisió de l'usuari, 27/12/2026) ══
//
// Dos tests opcionals que proposen un nivell per començar: el ràpid (12 preguntes) i el complet
// (32: 16 preguntes, 10 paraules a mitges, una lectura i una escolta de 3 preguntes cadascuna).
// S'adapten a les respostes. Són una orientació, mai un certificat, i no diuen que algú estigui a
// punt per a un examen: aquí no es mira ni parlar ni redactar. No donen XP ni domini, i no
// ensenyen les solucions, perquè el banc es pugui tornar a fer servir.
// Directrius, decisions i simulacions: Catala/Documentacio/Producte/test-de-nivell.md.
//
// index.html el carrega només quan algú obre el test (obreTest), perquè no pesi en arrencar.
// Aquest fitxer és la font única del banc i del motor: les eines de Catala/TestNivell el llegeixen.
// Fa servir d'index.html: tx, langTx, TRADUCCIONS, progress, saveProgress, _testObert,
// _testPendent, mostraBenvinguda, onbTriaRecorregut, modalTriaRecorregut, onbTotsNivells,
// obreTriaRecorregut, recorregutsVisibles, aturaAudio, _audio, _senseAudio i _dadesDe.
// «var» i no «const»: si peta en carregar-se, un «const» no es pot tornar a declarar, i el botó quedaria mort.
var TestNivell = (() => {
// ── EL BANC ──
//   n: nivell (a1…c1); d: 1 fàcil, 2 mitjana, 3 difícil dins del nivell (estimat, sense dades encara)
//   area: gram | lex | orto; op: opcions, LA PRIMERA ÉS LA BONA (es barregen en pintar-les)
//   r: respostes que valen, la general primer; val: formes d'un parlar que també valen
//   punt: què mira la pregunta
//   L'id queda desat amb les respostes: una frase nova porta un id nou, i els que falten no es tornen a fer servir.
const T = (id, d, area, text, op, punt) => ({ id, n: id.slice(0, 2), d, area, t: 'tria', text, op, punt });
const E = (id, d, area, text, r, punt, val = []) => ({ id, n: id.slice(0, 2), d, area, t: 'escriu', text, r, val, punt });

const PREGUNTES = [
  // ── A1 ──
  T('a1-01', 1, 'gram', 'Em ___ Marta i visc a Girona.', ['dic', 'dius', 'diu', 'diem'], 'present de «dir-se», jo'),
  T('a1-02', 2, 'lex', '___ set. Vull un got d’aigua.', ['Tinc', 'Soc', 'Faig', 'Estic'], '«tenir set»'),
  E('a1-03', 2, 'gram', 'La meva germana ___ (treballar) en un hospital.', ['treballa'], 'present regular, ella'),
  E('a1-04', 1, 'gram', 'A l’habitació hi ha dues ___ (cadira).', ['cadires'], 'plural en -es'),
  T('a1-05', 2, 'gram', 'El supermercat és al costat ___ banc.', ['del', 'de la', 'de el', 'al'], 'contracció «del»'),
  T('a1-06', 1, 'gram', 'Vull un suc ___ taronja.', ['de', 'a', 'per', 'en'], 'preposició «de»'),
  T('a1-07', 2, 'gram', 'Cada dia em ___ a les set del matí.', ['llevo', 'lleva', 'lleves', 'llevem'], 'verb pronominal, jo'),
  E('a1-08', 2, 'gram', 'Nosaltres no ___ (tenir) cotxe.', ['tenim'], 'present de «tenir»'),
  T('a1-09', 1, 'lex', '—___ val aquesta camisa? —Vint euros.', ['Quant', 'Qui', 'Com', 'On'], 'preguntar el preu'),
  E('a1-10', 3, 'gram', 'A mi m’___ (agradar) molt les pomes.', ['agraden'], 'concordança d’«agradar»'),

  // ── A2 ──
  E('a2-01', 1, 'gram', 'Ahir a la nit la Júlia ___ (sopar) a casa dels avis.', ['va sopar', 'sopà'], 'passat perifràstic'),
  E('a2-02', 1, 'gram', 'Quan era petita, la Rut sempre ___ (jugar) al carrer.', ['jugava'], 'imperfet d’hàbit'),
  T('a2-03', 2, 'gram', '—Has vist la Clara? —No, avui no ___ vist.', ['l’he', 'la he', 'li he', 'n’he'], 'pronoms «el», «la», «l’»'),
  T('a2-04', 2, 'gram', '—Teniu pomes? —Sí, ___ tenim moltes.', ['en', 'les', 'hi', 'ho'], 'el pronom «en» de quantitat'),
  T('a2-05', 1, 'gram', 'Dissabte que ve ___ a la platja: ja tenim els bitllets.', ['anirem', 'vam anar', 'anàvem', 'hem anat'], 'futur'),
  T('a2-06', 1, 'gram', 'L’Anna és més alta ___ el seu germà.', ['que', 'de', 'com', 'quant'], 'comparatiu de superioritat'),
  T('a2-07', 1, 'gram', 'Avui la Laura ___ molt cansada perquè no ha dormit bé.', ['està', 'és', 'té', 'fa'], '«estar» amb un estat'),
  T('a2-08', 2, 'gram', 'No hi ha ___ cadira lliure: haurem d’estar drets.', ['cap', 'gens', 'res', 'ningú'], 'quantificador «cap»'),
  T('a2-09', 1, 'gram', 'M’he posat l’abric ___ fa molt de fred.', ['perquè', 'però', 'per què', 'encara que'], '«perquè» de causa'),
  E('a2-10', 1, 'gram', 'Aquestes sabates són boniques, però són massa ___ (car).', ['cares'], 'concordança de l’adjectiu'),
  E('a2-11', 2, 'gram', 'Ara no puc parlar: estic ___ (cuinar).', ['cuinant'], 'gerundi'),
  E('a2-12', 2, 'gram', 'Avui ja hem ___ (fer) els deures.', ['fet'], 'participi irregular'),
  T('a2-13', 2, 'lex', 'He fregat el terra i ara està ben ___.', ['net', 'brut', 'ple', 'ample'], 'adjectius contraris'),
  T('a2-14', 2, 'gram', 'Tinc dos germans ___ viuen a Lleida.', ['que', 'qui', 'quins', 'on'], 'relatiu «que»'),
  E('a2-15', 3, 'gram', 'Són les deu i encara no han ___ (obrir) la botiga.', ['obert'], 'participi irregular'),
  T('a2-16', 3, 'gram', '—Aneu sovint al cinema? —Sí, ___ anem cada setmana.', ['hi', 'en', 'ho', 'el'], 'el pronom «hi» de lloc'),
  E('a2-17', 3, 'gram', 'L’any que ve ___ (poder, nosaltres) viatjar més.', ['podrem'], 'futur irregular'),
  E('a2-18', 2, 'gram', 'Quan ens vam conèixer, ell encara ___ (viure) amb els pares.', ['vivia'], 'imperfet de descripció'),
  T('a2-19', 2, 'gram', 'Aquest pis és ___ car com l’altre, però és més gran.', ['tan', 'tant', 'igual', 'més'], 'comparatiu d’igualtat'),

  // ── B1 ──
  T('b1-01', 1, 'gram', 'Quan vam arribar a l’estació, el tren ja ___.', ['havia marxat', 'ha marxat', 'marxarà', 'hagi marxat'], 'plusquamperfet'),
  E('b1-02', 2, 'gram', 'Vull que em ___ (dir, tu) la veritat.', ['diguis'], 'subjuntiu irregular', ['digues']),
  E('b1-03', 2, 'gram', 'Si tingués més temps, ___ (aprendre, jo) a tocar el piano.', ['aprendria'], 'condicional'),
  T('b1-18', 3, 'gram', '—Has portat els llibres a la biblioteca? —Sí, ___ he portat aquest matí.', ['els hi', 'els ho', 'hi els', 'les hi'], 'dos pronoms junts: «els hi», de lloc'),
  T('b1-05', 2, 'gram', '—Parleu de política a casa? —No, no ___ parlem mai.', ['en', 'hi', 'ho', 'la'], 'el pronom «en» amb verbs com «parlar de»'),
  T('b1-06', 2, 'gram', 'Em costa acostumar-me ___ nou horari.', ['al', 'del', 'amb el', 'pel'], 'verbs amb preposició: «acostumar-se a»'),
  T('b1-07', 2, 'gram', 'L’amiga amb ___ visc és de Lleida.', ['qui', 'que', 'quina', 'on'], 'relatiu amb preposició'),
  T('b1-08', 1, 'gram', 'Truca’m quan ___ a casa.', ['arribis', 'arribaves', 'arribessis', 'arribaries'], '«quan» amb valor de futur'),
  T('b1-09', 3, 'gram', 'Posa’t l’abric; ___, agafaràs fred.', ['si no', 'sinó', 'així que', 'tanmateix'], '«si no» / «sinó»'),
  T('b1-10', 2, 'gram', '___ plovia molt, vam sortir a passejar.', ['Tot i que', 'Com que', 'Per això', 'Així que'], 'concessiva'),
  T('b1-11', 2, 'lex', 'Cada mes ___ cent euros i els guardo per comprar-me un cotxe.', ['estalvio', 'gasto', 'dec', 'perdo'], 'verbs dels diners'),
  T('b1-12', 2, 'lex', 'L’aixeta de la cuina perd aigua. Truquem al ___!', ['lampista', 'fuster', 'manyà', 'vidrier'], 'oficis'),
  E('b1-19', 1, 'gram', 'La professora vol que l’Enric ___ (parlar) més a classe.', ['parli'], 'subjuntiu regular', ['parle']),
  T('b1-14', 2, 'orto', 'Ahir vaig veure la ___ del segon a la botiga.', ['veïna', 'veina', 'veína', 'beïna'], 'dièresi'),
  T('b1-15', 2, 'gram', 'He buscat les claus pertot arreu, però no són ___.', ['enlloc', 'mai', 'gens', 'algun lloc'], '«enlloc»'),
  T('b1-16', 3, 'gram', 'El pa? ___ al forn de la cantonada, que és molt bo.', ['Compra’l', 'Compra-lo', 'Compra-el', 'Compra-ho'], 'pronom darrere del verb'),
  E('b1-20', 3, 'gram', 'Aquesta catedral va ser ___ (construir) al segle XIV.', ['construïda'], 'participi de la passiva'),

  // ── B2 ──
  E('b2-01', 1, 'gram', 'Dubto que el projecte ___ (estar) acabat abans de l’estiu.', ['estigui'], 'subjuntiu de dubte', ['estiga']),
  T('b2-02', 1, 'gram', 'Si m’ho haguessis dit, t’___ ajudat.', ['hauria', 'havia', 'hagi', 'he'], 'condicional compost'),
  T('b2-03', 2, 'gram', '—Has donat les claus al porter? —Sí, ___ he donades aquest matí.', ['les hi', 'les li', 'els hi', 'la hi'], 'dos pronoms junts: «les hi»'),
  T('b2-04', 2, 'gram', 'En un text formal: «Aquests formularis són ___ alumnes nous.»', ['per als', 'pels', 'per els', 'a pels'], '«per a» de destinatari'),
  T('b2-05', 2, 'gram', 'Confio ___ tot anirà bé.', ['que', 'en que', 'de que', 'amb que'], 'verb amb preposició davant de «que»'),
  T('b2-06', 2, 'gram', 'És un tema ___ s’ha parlat molt aquests dies.', ['del qual', 'que', 'el qual', 'de que'], 'relatiu amb preposició'),
  T('b2-07', 2, 'gram', 'No ho recordo bé, però ___ ser les vuit quan va trucar.', ['devien', 'havien', 'tenien', 'debien'], '«deure» de probabilitat'),
  T('b2-08', 1, 'gram', 'Els preus han pujat molt; ___, les vendes no han baixat.', ['tanmateix', 'per tant', 'és a dir', 'atès que'], 'connector de contrast'),
  E('b2-09', 2, 'gram', 'Cal que els participants ___ (venir) amb temps.', ['vinguin'], 'subjuntiu irregular', ['vinguen', 'venguin']),
  T('b2-10', 3, 'lex', 'L’examen era difícil, però me n’he ___ prou bé.', ['sortit', 'tret', 'passat', 'acabat'], '«sortir-se’n»'),
  T('b2-11', 3, 'lex', 'Quin pastís més bonic! Fa molt de ___.', ['goig', 'cas', 'mal', 'compte'], '«fer goig»'),
  E('b2-12', 2, 'gram', 'Em va demanar que l’___ (ajudar, jo) amb la mudança.', ['ajudés'], 'imperfet de subjuntiu', ['ajudara', 'ajudàs']),
  T('b2-13', 1, 'orto', 'Han fet una feina ___.', ['excel·lent', 'excelent', 'excellent', 'exel·lent'], 'ela geminada'),
  T('b2-17', 1, 'gram', 'Com més hi penso, ___ ho entenc.', ['menys', 'tan', 'tant', 'gens'], 'comparatiu proporcional: «com més…, menys…»'),
  E('b2-15', 3, 'gram', 'T’ho explicaré tan bon punt ___ (acabar, jo) la feina.', ['acabi', 'hagi acabat', 'acabaré', 'hauré acabat'], '«tan bon punt» amb valor de futur', ['acabe', 'haja acabat']),
  E('b2-16', 2, 'gram', 'Quan ho ___ (haver, vosaltres) llegit, en parlarem.', ['hàgiu', 'hagueu', 'haureu'], '«quan» amb perfet', ['hàgeu']),
  E('b2-18', 3, 'gram', 'El client vol que ho ___ (resoldre, nosaltres) abans de divendres.', ['resolguem', 'hàgim resolt', 'haguem resolt'], 'subjuntiu irregular', ['hàgem resolt']),

  // ── C1 ──
  E('c1-01', 1, 'gram', 'No conec ningú que ho ___ (saber) fer millor que ell.', ['sàpiga'], 'subjuntiu en relativa', ['sàpia']),
  E('c1-02', 1, 'gram', 'Va marxar sense que ningú se n’___ (adonar).', ['adonés'], '«sense que» amb imperfet', ['adonara', 'adonàs']),
  T('c1-03', 3, 'gram', '___ les circumstàncies, hem decidit ajornar l’acte.', ['Ateses', 'Atès', 'Atesa', 'Atesos'], 'concordança d’«atès»'),
  T('c1-04', 2, 'gram', 'No hi aniré ___ m’ho demanin de genolls.', ['ni que', 'si bé', 'tot i', 'malgrat'], 'concessiva amb subjuntiu'),
  T('c1-05', 2, 'gram', 'En un text formal: «Aquesta és la raó ___ va dimitir.»', ['per la qual', 'per la que', 'pel que', 'la qual'], 'relatiu compost'),
  T('c1-06', 1, 'lex', 'La nova rectora va ___ possessió del càrrec ahir.', ['prendre', 'agafar', 'fer', 'treure'], 'col·locació'),
  E('c1-07', 2, 'gram', 'Amb aquell acord, van donar el conflicte per ___ (resoldre).', ['resolt'], 'participi irregular'),
  T('c1-08', 3, 'lex', 'Sempre promet molt, però a l’hora de la veritat fa ___.', ['figa', 'pinya', 'goig', 'bondat'], '«fer figa»'),
  E('c1-09', 1, 'lex', 'La ___ (dimitir) del conseller va sorprendre tothom.', ['dimissió'], 'nominalització'),
  T('c1-10', 2, 'gram', 'D’aquells diners, no ___ va dir res a ningú.', ['en', 'hi', 'ho', 'els'], 'el pronom «en» que reprèn un tema'),
  T('c1-18', 2, 'gram', 'En un text formal: «Els pares ja ho saben, perquè l’escola ___ va explicar ahir.»', ['els ho', 'els hi', 'li ho', 'els en'], 'dos pronoms junts: «els ho»'),
  T('c1-12', 3, 'gram', 'El comitè, els membres ___ s’escullen per sorteig, es reunirà dilluns.', ['del qual', 'dels quals', 'que', 'el qual'], 'relatiu possessiu'),
  T('c1-13', 2, 'lex', 'El contracte es pot ___ amb un avís previ de trenta dies.', ['rescindir', 'prescindir', 'escindir', 'rescatar'], 'lèxic administratiu'),
  T('c1-14', 3, 'gram', '___ ens n’havien advertit, no vam prendre cap mesura.', ['Si bé', 'Ni que', 'Malgrat', 'Tot i'], 'concessiva amb indicatiu'),
  T('c1-16', 1, 'lex', 'Les dues versions són ___: no poden ser certes alhora.', ['contradictòries', 'redundants', 'anàlogues', 'complementàries'], 'precisió lèxica'),
  T('c1-17', 2, 'gram', 'Quina frase és correcta en un text formal?', ['L’autobús va bolcar i tres persones van resultar ferides.', 'L’autobús va bolcar, resultant ferides tres persones.', 'L’autobús va bolcar, tot resultant ferides tres persones.', 'L’autobús va bolcar, essent ferides tres persones.'], 'gerundi de posterioritat'),
];

// ── Text amb paraules a mitges (C-test). [arrel|final]; amb més d'un final bo: [gr|an/os] ──
const MITGES = [
  { id: 'mig-1', dif: 2.0, titol: 'Dissabte al matí', text: 'El dissabte al matí la Nora va al mercat amb el seu pare. Compren [fru|ita], verdura i un pa [gr|an/os]. Després [pre|nen] un [ca|fè] a la plaça i [par|len] amb els [ve|ïns]. Al migdia [tor|nen] a casa i [f|an] el dinar. A la [ta|rda], la Nora fa els [deu|res] i el pare llegeix el diari.' },
  { id: 'mig-2', dif: 3.0, titol: 'El barri canvia', text: 'Fa uns anys, moltes botigues petites del barri van tancar. La gent [comp|rava] als [cen|tres] comercials i els [car|rers] van [que|dar] buits. Ara, però, [alg|uns] empresaris joves hi han [ob|ert] negocis nous i els veïns hi [tor|nen] a passejar. [Enc|ara] hi ha [loc|als] per [llo|gar], però l’ambient ja és un altre.' },
  { id: 'mig-3', dif: 4.2, titol: 'Treballar des de casa', text: 'Treballar des de casa ha deixat de ser una excepció. Molts [empl|eats] en valoren la [flexib|ilitat], però reconeixen que els [co|sta] desconnectar. Les [empr|eses] temen que la falta de [cont|acte] afebleixi els [equ|ips]. Per això moltes opten per un [mo|del] mixt, que [com|bina] la feina [prese|ncial] i la feina a distància sense que això [perju|diqui/dique] el rendiment.' },
];

// ── Lectures: tres preguntes de comprensió cadascuna. La primera opció és la bona ──
const LECTURES = [
  { id: 'lec-a1-1', n: 'a1', titol: 'Un missatge', text: 'Hola, Marc! Soc la Berta. Avui no puc anar a classe perquè estic malalta. Demà al matí vaig al metge. Em pots portar els deures a casa? Visc al carrer Nou, número 8, primer pis. Gràcies!', p: [
    ['Per què no va a classe, la Berta?', 'Perquè està malalta.', 'Perquè treballa.', 'Perquè és al metge.'],
    ['Què necessita?', 'Els deures.', 'Un llibre.', 'Medicaments.'],
    ['Quan va al metge?', 'Demà.', 'Avui.', 'Dilluns.']] },
  { id: 'lec-a2-1', n: 'a2', titol: 'La piscina municipal', text: 'Benvolguts usuaris, la piscina estarà tancada del 3 al 14 d’agost perquè hem d’arreglar els vestidors. El gimnàs continuarà obert, però només als matins. Si teniu un curs de natació pagat, podeu recuperar les classes al setembre o demanar que us tornem els diners. Cal avisar a recepció abans del 31 de juliol.', p: [
    ['Per què tanca la piscina?', 'Perquè hi fan obres.', 'Perquè hi ha poca gent.', 'Perquè el personal fa vacances.'],
    ['Què es pot fer al matí mentre la piscina està tancada?', 'Anar al gimnàs.', 'Fer classes de natació.', 'Fer servir els vestidors nous.'],
    ['Què ha de fer qui vol els diners del curs?', 'Dir-ho a recepció al juliol.', 'Esperar fins al setembre.', 'Enviar un correu a l’agost.']] },
  { id: 'lec-a2-2', n: 'a2', titol: 'El primer dia', text: 'Dilluns vaig començar a treballar en una fleca. Em vaig llevar a les quatre i vaig arribar-hi mitja hora abans, però la porta era tancada. Vaig esperar al carrer fins que va venir l’encarregada. Al principi estava nerviós i em vaig equivocar amb un canvi, però una clienta m’ho va dir amb molta amabilitat. Ara ja conec tothom i m’agrada molt l’olor de pa a primera hora.', p: [
    ['Què va passar quan va arribar a la feina?', 'Encara no hi havia ningú.', 'Va arribar tard.', 'L’encarregada l’esperava.'],
    ['Quin problema va tenir amb una clienta?', 'Li va tornar malament els diners.', 'Li va donar un pa que no era.', 'La va fer esperar massa.'],
    ['Com se sent ara?', 'Còmode a la feina.', 'Cansat de llevar-se d’hora.', 'Nerviós amb els clients.']] },
  { id: 'lec-b1-1', n: 'b1', titol: 'Compartir el cotxe', text: 'Fa dos anys que en Jan comparteix cotxe amb tres companys de feina. Al principi només ho feien per estalviar en benzina, però de seguida van veure que també arribaven menys cansats, perquè cadascun conduïa un sol dia de cada quatre. No tot són avantatges: si algú ha de plegar més tard, els altres s’han d’esperar o buscar una alternativa. Per això han pactat una norma: qui sap que farà tard avisa abans de migdia. En Jan diu que, si hi hagués un bon tren, deixaria el cotxe, però que trobaria a faltar les converses del matí.', p: [
    ['Per què van començar a compartir cotxe?', 'Per gastar menys.', 'Per no cansar-se tant.', 'Per conèixer-se millor.'],
    ['Per a què serveix la norma que han pactat?', 'Perquè els altres es puguin organitzar.', 'Perquè ningú no plegui tard.', 'Per decidir qui condueix cada dia.'],
    ['Què pensa en Jan del tren?', 'Que el faria servir si fos millor.', 'Que és més car que el cotxe.', 'Que hi conversaria més.']] },
  { id: 'lec-b1-2', n: 'b1', titol: 'La biblioteca de coses', text: 'Al centre cívic han obert una «biblioteca de coses»: en lloc de llibres, s’hi poden agafar en préstec trepants, tendes de campanya o màquines de cosir. La idea va sortir d’un grup de veïns que s’havien adonat que tots tenien a casa eines que feien servir un cop l’any. El servei costa deu euros anuals i cada objecte es pot tenir una setmana. Si es torna espatllat, no es paga cap multa, però cal dedicar una tarda al taller de reparacions, on un voluntari ensenya a arreglar-lo.', p: [
    ['Per què es va crear el servei?', 'Perquè la gent tenia coses que gairebé no usava.', 'Perquè la biblioteca no tenia prou llibres.', 'Perquè les eines s’espatllaven sovint.'],
    ['Què passa si tornes un objecte trencat?', 'Has d’anar a aprendre a reparar-lo.', 'Has de pagar deu euros.', 'No en pots agafar cap més durant una setmana.'],
    ['Quina frase resumeix millor el text?', 'Un barri comparteix objectes en comptes de comprar-ne.', 'Un centre cívic ven eines de segona mà.', 'Un taller busca voluntaris per ensenyar a cosir.']] },
  { id: 'lec-b2-1', n: 'b2', titol: 'Els deures, a debat', text: 'Cada setembre torna la mateixa discussió: cal posar deures als infants? Qui els defensa sosté que creen hàbits i que permeten a les famílies seguir què es fa a l’aula. Qui els qüestiona respon que, precisament, el problema són les famílies: no totes tenen el temps ni els estudis per ajudar, i el que hauria d’igualar acaba separant. Potser la pregunta està mal feta. Mitja hora de lectura triada per l’infant té poc a veure amb tres fitxes de divisions, i tanmateix en diem igual. Abans de comptar minuts, convindria mirar què s’hi demana.', p: [
    ['Quin argument donen els contraris als deures?', 'Que augmenten les diferències entre alumnes.', 'Que les famílies no en volen saber res.', 'Que no creen cap hàbit.'],
    ['Què vol dir l’autor amb «en diem igual»?', 'Que posem el mateix nom a tasques molt diferents.', 'Que totes les tasques tenen el mateix valor.', 'Que tothom opina el mateix dels deures.'],
    ['Quina posició té l’autor?', 'Que importa més el tipus de tasca que la quantitat.', 'Que caldria suprimir els deures.', 'Que mitja hora de deures és suficient.']] },
  { id: 'lec-b2-2', n: 'b2', titol: 'Turisme de cap de setmana', text: 'El poble té dos-cents habitants de dilluns a divendres i dos mil el dissabte. Els restauradors no se’n queixen, és clar, però a la fleca ja no hi troben pa els de sempre si no l’encarreguen. L’ajuntament ha provat de repartir els visitants: ha senyalitzat camins poc coneguts i ha tret l’aparcament del centre. De moment, el resultat és modest. Els camins nous són buits i els cotxes s’acumulen a l’entrada, on ara hi ha cues que abans no existien. L’alcaldessa, que no es vol precipitar, demana temps; els veïns, que ja n’han donat força, comencen a perdre la paciència.', p: [
    ['Què se’n desprèn, de les mesures de l’ajuntament?', 'Que han traslladat el problema en lloc de resoldre’l.', 'Que han fet baixar el nombre de visitants.', 'Que els restauradors s’hi oposen.'],
    ['Per què es parla de la fleca?', 'Per mostrar com afecta la vida quotidiana dels veïns.', 'Per explicar que els comerços hi surten guanyant.', 'Per criticar que el pa s’hagi apujat.'],
    ['Què vol dir «ja n’han donat força»?', 'Que els veïns ja han esperat prou temps.', 'Que els veïns han donat suport a l’alcaldessa.', 'Que els veïns han aportat moltes idees.']] },
  { id: 'lec-c1-1', n: 'c1', titol: 'L’elogi de la lentitud', text: 'D’un temps ençà, la lentitud té bona premsa. Hi ha menjar lent, viatges lents i fins i tot ciutats que se’n proclamen capitals. No seré pas jo qui defensi la pressa, però convé recordar que alentir el pas és, sovint, un privilegi: qui encadena dues feines per arribar a final de mes no menja de pressa per manca de sensibilitat. Presentada com una qüestió de caràcter, la lentitud esdevé un retret elegant contra els qui no se la poden permetre. Si de debò la volem per a tothom, caldrà parlar menys d’actituds i més d’horaris i de sous, un vocabulari força menys fotogènic.', p: [
    ['Quina és la tesi del text?', 'La lentitud depèn més de les condicions de vida que de la voluntat.', 'La lentitud és una moda sense cap valor.', 'La pressa és inevitable en les societats modernes.'],
    ['Què insinua l’autor amb «un retret elegant»?', 'Que elogiar la lentitud pot culpar qui no hi té accés.', 'Que la gent lenta té més bon gust.', 'Que cal criticar els altres amb educació.'],
    ['Quin to té l’última frase?', 'Irònic: lamenta que el tema important sigui poc atractiu.', 'Neutre: proposa un vocabulari més tècnic.', 'Entusiasta: celebra que es parli de sous.']] },
  { id: 'lec-c1-2', n: 'c1', titol: 'Restaurar o conservar', text: 'Tota restauració és una hipòtesi. Quan es reintegren els fragments perduts d’un retaule, no es recupera l’obra original, sinó la idea que el nostre temps se’n fa. Els criteris actuals, prudents, recomanen que l’afegit es distingeixi de prop i passi desapercebut de lluny. La norma sembla assenyada, però no elimina la decisió: tan sols la fa visible. D’altra banda, renunciar a intervenir tampoc no és neutral, atès que la ruïna també té els seus partidaris i la seva estètica. Entre el restaurador que completa i el que s’absté no hi ha, doncs, un culpable i un innocent, sinó dues maneres d’assumir una responsabilitat.', p: [
    ['Per què diu que tota restauració «és una hipòtesi»?', 'Perquè reflecteix com imaginem avui l’obra original.', 'Perquè mai no se sap si resistirà el pas del temps.', 'Perquè els criteris encara no estan decidits.'],
    ['Què pensa l’autor de no intervenir?', 'Que també és prendre partit.', 'Que és l’opció més respectuosa.', 'Que és una manera d’eludir la feina.'],
    ['Quina conclusió se’n treu?', 'Que no hi ha cap opció lliure de responsabilitat.', 'Que completar és pitjor que abstenir-se.', 'Que cal que els afegits no es notin gens.']] },
];

// ── Guions d'escolta: clips d'ElevenLabs a audio/test/ (29/12/2026) ──
const ESCOLTES = [
  { id: 'esc-a2-1', n: 'a2', audio: 'test/esc-a2-1-v1.mp3', titol: 'Al telèfon', text: '—Consulta de la doctora Pons, digui’m?\n—Bon dia. Tinc hora dijous a les deu, però no hi puc anar. La puc canviar?\n—A veure… Divendres a les nou o dilluns a la tarda.\n—Dilluns va bé. A quina hora?\n—A dos quarts de cinc.\n—Perfecte, gràcies!', p: [
    ['Per què truca?', 'Per canviar una visita.', 'Per demanar un medicament.', 'Per anul·lar una reunió.'],
    ['Quin dia hi anirà?', 'Dilluns.', 'Dijous.', 'Divendres.'],
    ['A quina hora?', 'A les 16.30.', 'A les 17.30.', 'A les 9.00.']] },
  { id: 'esc-b1-1', n: 'b1', audio: 'test/esc-b1-1-v1.mp3', titol: 'El pis nou', text: '—Què, com va el pis nou?\n—Bé, però no és el que m’esperava. És lluminós i cèntric, i el preu no està malament. El que passa és que a sota hi ha un bar i fins a la una no hi ha manera de dormir.\n—I no n’has parlat amb l’amo del bar?\n—Sí, i em va prometre que tancaria la terrassa a les onze. De moment ho compleix entre setmana, però els caps de setmana, res de res.\n—I et penses quedar?\n—Fins a l’estiu, segur. Després ja ho veurem.', p: [
    ['Què no li agrada del pis?', 'El soroll del bar.', 'El preu.', 'Que és massa fosc.'],
    ['Què ha fet l’amo del bar?', 'Ha complert la promesa només en part.', 'No ha volgut parlar-ne.', 'Ha tancat la terrassa del tot.'],
    ['Què pensa fer?', 'Quedar-s’hi uns mesos i després decidir.', 'Marxar tan aviat com pugui.', 'Quedar-s’hi per sempre.']] },
  { id: 'esc-b2-1', n: 'b2', audio: 'test/esc-b2-1-v1.mp3', titol: 'Entrevista a la ràdio', text: '—Vostè dirigeix una cooperativa de fusters. Per què una cooperativa?\n—Miri, no va ser per idealisme. L’empresa tancava i érem dotze persones que sabien fer una feina. O la compràvem nosaltres o cadascú se n’anava a casa seva.\n—I decidir-ho tot entre tots, no fa que les coses vagin més a poc a poc?\n—Al principi, moltíssim. Votàvem fins i tot el color de les bosses! Ara cada equip decideix el que li toca i a l’assemblea només hi van les qüestions de fons.\n—Ho tornaria a fer?\n—Sí, però amb un bon assessor des del primer dia.', p: [
    ['Per què van fundar la cooperativa?', 'Per no perdre la feina.', 'Per convicció política.', 'Per guanyar més diners.'],
    ['Què ha canviat en la manera de decidir?', 'Els equips resolen els temes del dia a dia.', 'Ara ho decideix tot el director.', 'Ara es vota tot a l’assemblea.'],
    ['De què es penedeix?', 'De no haver tingut ajuda experta al començament.', 'D’haver comprat l’empresa.', 'D’haver contractat un assessor.']] },
  { id: 'esc-c1-1', n: 'c1', audio: 'test/esc-c1-1-v1.mp3', titol: 'Una opinió', text: 'Sempre que tanca una llibreria llegim les mateixes necrològiques: que si era l’ànima del barri, que si en trobarem a faltar l’olor de paper. Jo mateix en vaig escriure una, i em va quedar força bé. El que no hi vaig dir és quant feia que no hi comprava res. La nostàlgia té això: arriba puntual quan ja no compromet a res. No ho dic per fer sentir malament ningú, que prou en tinc amb mi, sinó perquè potser caldria escriure aquests articles abans, quan encara serveixen de propaganda i no d’epitafi.', p: [
    ['Què es retreu el qui parla?', 'Haver plorat una llibreria on ja no comprava.', 'Haver escrit un article mal fet.', 'No haver-se assabentat del tancament.'],
    ['Què critica de la nostàlgia?', 'Que apareix quan ja no exigeix cap esforç.', 'Que idealitza els barris antics.', 'Que fa sentir malament la gent.'],
    ['Què proposa?', 'Parlar de les llibreries mentre encara són obertes.', 'Deixar d’escriure sobre llibreries.', 'Escriure articles més emotius.']] },
];

// ── EL MOTOR ──
// Escala: 0 = comença l'A1; cada nivell fa 1 (A2 1–2, B1 2–3, B2 3–4, C1 4–5; 5 o més, C1 superat).
// Després de cada resposta es recalcula quina probabilitat té cada punt de l'escala, i la pregunta
// següent és de les més properes a l'estimació. Les dificultats són estimades fins que hi hagi dades.
const NIVELLS = ['a1', 'a2', 'b1', 'b2', 'c1'];
const GRAELLA = Array.from({ length: 66 }, (_, i) => -0.5 + i * 0.1);
const PENDENT = 1.5;
const difDe = q => NIVELLS.indexOf(q.n) + [0, 0.25, 0.5, 0.75][q.d];
const encert = (th, b, atzar, a = PENDENT) => atzar + (1 - atzar) / (1 + Math.exp(-a * (th - b)));

function nouEstat(centre = 2.2) {
  return normalitza({ w: GRAELLA.map(x => Math.exp(-0.5 * ((x - centre) / 1.6) ** 2)), fets: [] });
}
function normalitza(e) { const s = e.w.reduce((a, b) => a + b, 0); e.w = e.w.map(x => x / s); return e; }
// nota: 1 encert, 0 error, 0.5 «gairebé» (només l'accent). pes: < 1 si la resposta depèn d'altres.
function apunta(e, b, nota, atzar, pes = 1) {
  e.w = e.w.map((v, i) => { const p = encert(GRAELLA[i], b, atzar); return v * (p ** nota * (1 - p) ** (1 - nota)) ** pes; });
  return normalitza(e);
}
const mitjana = e => e.w.reduce((a, v, i) => a + v * GRAELLA[i], 0);
// Probabilitat de cada nivell per començar (el C1 inclou qui ja l'ha superat).
function perNivell(e) { const p = [0, 0, 0, 0, 0]; e.w.forEach((v, i) => { p[Math.max(0, Math.min(4, Math.floor(GRAELLA[i] + 1e-9)))] += v; }); return p; }

// La pregunta següent: entre les no fetes, les 4 més properes; d'aquestes, la que equilibra
// triar i escriure (2 de cada 5, escriure) i no repeteix el punt acabat de preguntar.
function seguent(e, banc, atzarFn = Math.random) {
  const m = mitjana(e), fets = new Set(e.fets.map(f => f.id)), punts = new Set(e.fets.map(f => f.punt));
  const lliures = banc.filter(q => !fets.has(q.id) && !punts.has(q.punt));
  const escrits = e.fets.filter(f => f.t === 'escriu').length;
  const vol = escrits < Math.floor((e.fets.length + 1) * 0.4) ? 'escriu' : 'tria';
  const darrera = e.fets.at(-1);
  return lliures.map(q => ({ q, c: Math.abs(difDe(q) - m) + (q.t === vol ? 0 : 0.35) + (darrera && darrera.area !== 'gram' && q.area === darrera.area ? 0.3 : 0) }))
    .sort((a, b) => a.c - b.c).slice(0, 4)[Math.floor(atzarFn() * Math.min(4, lliures.length))].q;
}
// saltada: «No ho sé» compta com un error, sense la part d'atzar.
function respon(e, q, nota, saltada = false) {
  e.fets.push({ id: q.id, punt: q.punt, t: q.t, area: q.area, nota });
  return apunta(e, difDe(q), nota, q.t === 'tria' && !saltada ? 1 / q.op.length : 0.03);
}
// Proposta: el nivell més alt on hi ha almenys un 50 % de probabilitat de ser-hi o més amunt, i
// el veí més probable, si arriba al 20 %, per dir el dubte.
function proposta(e) {
  const p = perNivell(e); let k = 4, s = p[4];
  while (k > 0 && s < 0.5) s += p[--k];
  const veins = [k - 1, k + 1].filter(x => x >= 0 && x <= 4 && p[x] >= 0.2).sort((a, b) => p[b] - p[a]);
  return { nivell: NIVELLS[k], dubte: veins.length ? NIVELLS[veins[0]] : null, seguretat: p[k], superat: e.w.reduce((a, v, i) => a + (GRAELLA[i] >= 5 ? v : 0), 0) > 0.5 };
}

// ── EL RECORREGUT ──
// Sense DOM: la simulació (Catala/TestNivell/simula.cjs) fa servir aquestes mateixes funcions.
const CURT = 12, LLARG_PREGUNTES = 16, TEXTOS = 2, PREG_TEXT = 3, PES_MITGES = 0.5;
const TOTAL = { curt: CURT, llarg: LLARG_PREGUNTES + 10 + TEXTOS * PREG_TEXT };
const NOTES = { 1: 1, 5: 0.5, 0: 0, n: 0 };   // 5: només falla l'accent; n: «No ho sé»
const difText = l => NIVELLS.indexOf(l.n) + 0.5;
const peça = id => [...PREGUNTES, ...MITGES, ...LECTURES, ...ESCOLTES].find(x => x.id === id);
const mesProper = (llista, dif, on) => llista.map(x => ({ x, c: Math.abs(dif(x) - on) })).sort((a, b) => a.c - b.c)[0].x;

// r: les respostes en ordre, [id, codis] (un codi per pregunta). vistes: les del test anterior, que
// no es repeteixen. sense: «Ara no puc escoltar», i l'escolta és una segona lectura.
function nouTest(tipus, vistes = []) { return { tipus, r: [], vistes, sense: false, llengua: nouEstat(), comp: null, total: null }; }
function textos(t) { return t.r.filter(([id]) => /^(lec|esc)-/.test(id)); }
function fetes(t) { return t.r.reduce((s, [, c]) => s + c.length, 0); }
// El que toca ara: { k: 'preg', q }, { k: 'mig', q }, { k: 'text', q, i } o null si s'ha acabat.
function pas(t, atzar = Math.random) {
  if (t.llengua.fets.length < (t.tipus === 'curt' ? CURT : LLARG_PREGUNTES)) return { k: 'preg', q: seguent(t.llengua, PREGUNTES.filter(q => !t.vistes.includes(q.id)), atzar) };
  if (t.tipus === 'curt') return null;
  if (!t.comp) return { k: 'mig', q: mesProper(MITGES, m => m.dif, mitjana(t.llengua)) };
  const tx = textos(t), darrer = tx.at(-1);
  if (darrer && darrer[1].length < PREG_TEXT) return { k: 'text', q: peça(darrer[0]), i: darrer[1].length };
  if (tx.length === TEXTOS) return null;
  const usats = tx.map(x => x[0]), escoltes = ESCOLTES.filter(l => l.audio);
  let bossa = tx.length === TEXTOS - 1 && !t.sense && escoltes.length ? escoltes : LECTURES;
  bossa = bossa.filter(l => !usats.includes(l.id));
  const noves = bossa.filter(l => !t.vistes.includes(l.id));
  return { k: 'text', q: mesProper(noves.length ? noves : bossa, difText, mitjana(t.comp)), i: 0 };
}
// codis: '1', '5', '0' o 'n'; al text amb paraules a mitges, deu de cop.
function contesta(t, q, codis) {
  if (q.p) {
    const ja = t.r.find(x => x[0] === q.id);
    if (ja) ja[1] += codis; else t.r.push([q.id, codis]);
    for (const c of codis) for (const e of [t.comp, t.total]) apunta(e, difText(q), NOTES[c], c === 'n' ? 0.03 : 1 / 3);
  } else {
    t.r.push([q.id, codis]);
    if (q.titol) {
      for (const c of codis) apunta(t.llengua, q.dif, NOTES[c], 0.03, PES_MITGES);
      t.comp = nouEstat(mitjana(t.llengua));
      t.total = { w: [...t.llengua.w], fets: t.llengua.fets };
    } else respon(t.llengua, q, NOTES[codis], codis === 'n');
  }
  return t;
}
// Un test desat a mitges: es tornen a apuntar les respostes, en ordre.
function refes(desat) {
  const t = Object.assign(nouTest(desat.tipus, desat.vistes), { sense: !!desat.sense });
  for (const [id, codis] of desat.r) contesta(t, peça(id), codis);
  return t;
}
function resultat(t) {
  const p = proposta(t.total || t.llengua);
  return t.total ? { ...p, llengua: proposta(t.llengua).nivell, comprensio: proposta(t.comp).nivell } : p;
}

// ── LA CORRECCIÓ ──
const net = s => s.trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ');
const pla = s => net(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function codi(escrit, bones) { return !net(escrit) ? 'n' : bones.some(b => net(b) === net(escrit)) ? '1' : bones.some(b => pla(b) === pla(escrit)) ? '5' : '0'; }

// ── LES PANTALLES ──
if (typeof TRADUCCIONS !== 'undefined') {
  Object.assign(TRADUCCIONS.es, {
    testTitol: '¿Qué nivel tengo?',
    testIntro: 'Las preguntas se adaptan a tus respuestas. Si no sabes alguna, toca «No lo sé»: así el resultado es más fiable.',
    testRapid: 'Test rápido', testRapidSub: '12 preguntas, unos 4 minutos. Te dice por dónde empezar.',
    testComplet: 'Test completo', testCompletSub: '{n} preguntas, unos 12 minutos. Más preciso, con el resultado de lengua y de comprensión por separado.',
    testContinua: 'Continuar el test', testContinuaSub: 'Llevas {n} de {t} preguntas.',
    testOrienta: 'Es una orientación, no un certificado oficial.', testTanca: 'Cerrar el test', testCompte: '{n} de {t}',
    testPart1: 'Parte 1 de 3 · Gramática y vocabulario', testPart2: 'Parte 2 de 3 · Palabras a medias', testPart3: 'Parte 3 de 3 · Comprensión',
    testQueHiVa: '¿Qué va en el hueco?', testEscriu: 'Escribe lo que falta. Entre paréntesis tienes la palabra de partida.',
    testLaTeva: 'Tu respuesta', testSeguent: 'Siguiente', testNoHoSe: 'No lo sé',
    testMitges: 'Acaba las diez palabras. Cada rayita es una letra. Si no sabes alguna, déjala en blanco.', testMitjaParaula: 'Acaba la palabra {a}. Letras que faltan: {n}',
    testEscolta: 'Escuchar', testPara: 'Parar', testNoPuc: 'Ahora no puedo escuchar', testNoSona: 'No se ha podido reproducir el audio.',
    testProposem: 'Te proponemos el {n}', testBase: 'Con el A1 cogerás una buena base.',
    testMotiu: 'Las preguntas del {a} te han ido bien; las del {n} ya te han costado más.', testSuperat: 'Has resuelto bien casi todo, también las preguntas más difíciles del C1.',
    testJust: 'Si te cuesta, empieza por el {n}.', testFacil: 'Si te parece fácil, prueba el {n}.',
    testComenca: 'Empezar por el {n}', testAfina: 'Afinar el resultado: {n} preguntas más', testAltre: 'Elegir otro nivel',
    testLlengua: 'Gramática y vocabulario', testComprensio: 'Comprensión',
    testMesCompren: 'Entiendes más de lo que escribes sin errores. Es habitual: la gramática es lo que te hará avanzar.',
    testMesLlengua: 'Tienes más gramática que comprensión: leer y escuchar te hará avanzar.',
    testRepassa: 'Para repasar primero', testLimit: 'Es una orientación, no un certificado oficial. No mira cómo hablas ni cómo redactas.',
  });
  Object.assign(TRADUCCIONS.en, {
    testTitol: "What's my level?",
    testIntro: 'The questions adapt to your answers. If you don\'t know one, tap "I don\'t know": it makes the result more reliable.',
    testRapid: 'Quick test', testRapidSub: '12 questions, about 4 minutes. It tells you where to start.',
    testComplet: 'Full test', testCompletSub: '{n} questions, about 12 minutes. More accurate, with separate results for language and comprehension.',
    testContinua: 'Continue the test', testContinuaSub: "You've answered {n} of {t} questions.",
    testOrienta: "It's a guide, not an official certificate.", testTanca: 'Close the test', testCompte: '{n} of {t}',
    testPart1: 'Part 1 of 3 · Grammar and vocabulary', testPart2: 'Part 2 of 3 · Unfinished words', testPart3: 'Part 3 of 3 · Comprehension',
    testQueHiVa: 'What fits in the gap?', testEscriu: 'Write what is missing. The base word is in brackets.',
    testLaTeva: 'Your answer', testSeguent: 'Next', testNoHoSe: "I don't know",
    testMitges: "Finish the ten words. Each dash is one letter. If you don't know one, leave it blank.", testMitjaParaula: 'Finish the word {a}. Missing letters: {n}',
    testEscolta: 'Listen', testPara: 'Stop', testNoPuc: "I can't listen right now", testNoSona: "The audio couldn't be played.",
    testProposem: 'We suggest {n}', testBase: 'A1 will give you a good foundation.',
    testMotiu: 'You did well on the {a} questions; the {n} ones were harder for you.', testSuperat: 'You got almost everything right, even the hardest C1 questions.',
    testJust: 'If it feels too hard, start with {n}.', testFacil: 'If it feels easy, try {n}.',
    testComenca: 'Start with {n}', testAfina: 'Refine the result: {n} more questions', testAltre: 'Choose another level',
    testLlengua: 'Grammar and vocabulary', testComprensio: 'Comprehension',
    testMesCompren: 'You understand more than you can write without mistakes. This is common: grammar is what will move you forward.',
    testMesLlengua: 'Your grammar is ahead of your comprehension: reading and listening will move you forward.',
    testRepassa: 'Review these first', testLimit: "It's a guide, not an official certificate. It doesn't look at how you speak or write.",
  });
}
const DESAT_KEY = 'cat_test_v1', DESAT_DIES = 14;
let t = null, ara = null, opcions = [], bones = [], origen = 'perfil', des = 0;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const U = n => n.toUpperCase(), vocal = n => n[0] === 'a';
const elN = n => (vocal(n) ? "l'" : 'el ') + U(n), delN = n => (vocal(n) ? "de l'" : 'del ') + U(n), pelN = n => (vocal(n) ? "per l'" : 'pel ') + U(n);
const el = id => document.getElementById(id);

// El test a mitges, en aquest dispositiu; si hi ha entrat un altre compte, no és seu.
function desa() { try { localStorage.setItem(DESAT_KEY, JSON.stringify({ de: _dadesDe, quan: Date.now(), tipus: t.tipus, r: t.r, vistes: t.vistes, sense: t.sense })); } catch (e) {} }
function esborraDesat() { try { localStorage.removeItem(DESAT_KEY); } catch (e) {} }
function desat() {
  try {
    const d = JSON.parse(localStorage.getItem(DESAT_KEY));
    if (!d || !d.r.length || (d.de && d.de !== _dadesDe) || Date.now() - d.quan > DESAT_DIES * 864e5) return null;
    return d.r.every(([id]) => peça(id)) ? d : null;
  } catch (e) { return null; }
}

// La capa a pantalla completa. test_final.js també la fa servir, amb les peces d'«eines».
function capa(titol) {
  el('test-overlay')?.remove();
  const o = document.createElement('div');
  o.id = 'test-overlay'; o.className = 'tn-fons';
  o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', titol);
  document.body.appendChild(o);
}
function obre(des_de) {
  origen = des_de; _testObert = true;
  capa(tx('testTitol', 'Quin nivell tinc?'));
  mostraBenvinguda(false);
  pintaInici();
}
function tanca() {
  aturaAudio();
  t = ara = null; _testObert = false;
  el('test-overlay')?.remove();
  mostraBenvinguda(true);
}
function pinta(h) {
  const o = el('test-overlay');
  o.innerHTML = `<div class="tn"${langTx()} id="tn-cos" tabindex="-1">${h}</div>`;
  o.scrollTop = 0; des = Date.now();
  el('tn-cos')?.focus?.({ preventScroll: true });
}
const creu = (qui = 'TestNivell') => `<button type="button" class="tn-x" onclick="${qui}.tanca()" aria-label="${tx('testTanca', 'Tanca el test')}">✕</button>`;
function dalt(n = 1) {
  const f = fetes(t);
  return barra(f, TOTAL[t.tipus], n > 1 ? `${f + 1}–${f + n}` : f + 1);
}
function barra(f, tot, num, qui) {
  return `<div class="tn-dalt">${creu(qui)}<div class="tn-barra" role="progressbar" aria-valuemin="0" aria-valuenow="${f}" aria-valuemax="${tot}"><i style="width:${100 * f / tot}%"></i></div><div class="tn-compte">${tx('testCompte', `${num} de ${tot}`, { n: num, t: tot })}</div></div>`;
}
const part = s => (t.tipus === 'llarg' ? `<div class="tn-part">${s}</div>` : '');
const noHoSe = (f, qui = 'TestNivell') => `<button type="button" class="tn-nose" onclick="${qui}.${f}(-1)">${tx('testNoHoSe', 'No ho sé')}</button>`;
const llistaOpcions = (f, ops = opcions, qui = 'TestNivell') => ops.map((o, i) => `<button type="button" class="ct-btn secondary tn-op" lang="ca" onclick="${qui}.${f}(${i})">${esc(o)}</button>`).join('');
const boto = (text, accio, classe = 'secondary') => `<button type="button" class="ct-btn ${classe} tn-bot" onclick="${accio}">${text}</button>`;
const campEscriu = (qui = 'TestNivell') => `<input class="tn-camp" id="tn-camp" lang="ca" aria-label="${tx('testLaTeva', 'La teva resposta')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" onkeydown="if(event.key==='Enter')${qui}.escriu()">${boto(tx('testSeguent', 'Següent'), `${qui}.escriu()`, 'primary')}`;

function pintaInici() {
  const d = desat(), n = d ? d.r.reduce((s, [, c]) => s + c.length, 0) : 0;
  const tria = (accio, titol, sub) => `<button type="button" class="tn-tria" onclick="${accio}"><b>${titol}</b><span>${sub}</span></button>`;
  pinta(`<div class="tn-dalt tn-sol">${creu()}</div><h1>${tx('testTitol', 'Quin nivell tinc?')}</h1>
    <p class="tn-p">${tx('testIntro', "Les preguntes s'adapten a les teves respostes. Si no en saps alguna, toca «No ho sé»: així el resultat és més bo.")}</p>
    ${d ? tria('TestNivell.continua()', tx('testContinua', 'Continua el test'), tx('testContinuaSub', `Portes ${n} de ${TOTAL[d.tipus]} preguntes.`, { n, t: TOTAL[d.tipus] })) : ''}
    ${tria("TestNivell.comenca('curt')", tx('testRapid', 'Test ràpid'), tx('testRapidSub', '12 preguntes, uns 4 minuts. Et diu per on començar.'))}
    ${tria("TestNivell.comenca('llarg')", tx('testComplet', 'Test complet'), tx('testCompletSub', `${TOTAL.llarg} preguntes, uns 12 minuts. Més acurat, amb el resultat de llengua i de comprensió per separat.`, { n: TOTAL.llarg }))}
    <p class="tn-nota">${tx('testOrienta', 'És una orientació, no un certificat oficial.')}</p>`);
}
function comenca(tipus) {
  const abans = (progress.testNivell || {}).r || '';
  t = nouTest(tipus, abans.split(' ').filter(Boolean).map(x => x.split(':')[0]));
  avança();
}
function continua() { t = refes(desat()); avança(); }
// Del ràpid al complet: s'hi aprofiten les 12 respostes.
function afina() { t.tipus = 'llarg'; desa(); avança(); }
function avança() {
  ara = pas(t);
  if (!ara) return acaba();
  ({ preg: pintaPregunta, mig: pintaMitges, text: pintaText })[ara.k]();
}
function apuntaIsegueix(codis) { contesta(t, ara.q, codis); desa(); avança(); }
// Un doble toc no pot respondre també la pregunta següent, que surt al mateix lloc.
const tocMassaAviat = () => Date.now() - des < 300;
const massaAviat = () => !t || !ara || tocMassaAviat();
const barreja = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

function pintaPregunta() {
  const q = ara.q, tria = q.t === 'tria';
  opcions = tria ? barreja(q.op) : [];
  const consigna = !q.text.includes('___') ? '' : tria ? tx('testQueHiVa', 'Què hi va?') : tx('testEscriu', 'Escriu el que falta. Entre parèntesis tens la paraula de partida.');
  pinta(dalt() + part(tx('testPart1', 'Part 1 de 3 · Gramàtica i vocabulari')) + (consigna ? `<div class="tn-consigna">${consigna}</div>` : '')
    + `<div class="tn-frase" lang="ca">${esc(q.text).replace('___', '<span class="tn-buit"></span>')}</div>`
    + (tria ? llistaOpcions('tria') : campEscriu())
    + noHoSe('tria'));
  if (!tria) el('tn-camp')?.focus?.();
}
function tria(i) { if (massaAviat() || ara.k !== 'preg') return; apuntaIsegueix(i < 0 ? 'n' : opcions[i] === ara.q.op[0] ? '1' : '0'); }
function escriu() {
  const camp = el('tn-camp');
  if (massaAviat() || !camp) return;
  if (!camp.value.trim()) return camp.focus();
  apuntaIsegueix(codi(camp.value, [...ara.q.r, ...ara.q.val]));
}
function pintaMitges() {
  bones = [];
  const cos = esc(ara.q.text).replace(/\[([^|]+)\|([^\]]+)\]/g, (_, a, f) => {
    const finals = f.split('/'), n = finals[0].length, i = bones.length;
    bones.push(finals.map(x => a + x));
    return `<span class="tn-mig">${a}<input id="tn-m${i}" style="width:${n * 11 + 6}px" maxlength="${n + 1}" placeholder="${'_'.repeat(n)}" aria-label="${tx('testMitjaParaula', `Acaba la paraula ${a}. Lletres que falten: ${n}`, { a, n })}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" onkeydown="if(event.key==='Enter')document.getElementById('tn-${i < 9 ? 'm' + (i + 1) : 'mig'}').focus()"></span>`;
  });
  pinta(dalt(10) + part(tx('testPart2', 'Part 2 de 3 · Paraules a mitges')) + `<div class="tn-consigna">${tx('testMitges', 'Acaba les deu paraules. Cada ratlleta és una lletra. Si no en saps alguna, deixa-la en blanc.')}</div>
    <h2 lang="ca">${esc(ara.q.titol)}</h2><div class="tn-caixa tn-oberta" lang="ca">${cos}</div><button type="button" id="tn-mig" class="ct-btn primary tn-bot" onclick="TestNivell.mitges()">${tx('testSeguent', 'Següent')}</button>`);
}
function mitges() {
  if (massaAviat() || ara.k !== 'mig') return;
  apuntaIsegueix(bones.map((b, i) => { const v = el('tn-m' + i).value; return v.trim() ? codi(ara.q.text.match(/\[([^|]+)\|/g)[i].slice(1, -1) + v, b) : 'n'; }).join(''));
}
function pintaText() {
  const { q, i } = ara, p = q.p[i];
  opcions = barreja(p.slice(1));
  pinta(dalt() + part(tx('testPart3', 'Part 3 de 3 · Comprensió')) + `<h2 lang="ca">${esc(q.titol)}</h2>`
    + (q.audio ? `<div class="tn-caixa tn-so"><button type="button" class="ct-btn secondary" id="tn-audio" onclick="TestNivell.so()">${etiquetaSo()}</button><span id="tn-audio-avis" class="tn-nota" aria-live="polite"></span>${i ? '' : `<button type="button" class="tn-nose tn-nopuc" onclick="TestNivell.sense()">${tx('testNoPuc', 'Ara no puc escoltar')}</button>`}</div>`
      : `<div class="tn-caixa" lang="ca">${esc(q.text).replace(/\n/g, '<br>')}</div>`)
    + `<div class="tn-frase tn-petita" lang="ca">${esc(p[0])}</div>` + llistaOpcions('triaText') + noHoSe('triaText'));
}
function triaText(i) {
  if (massaAviat() || ara.k !== 'text') return;
  if (ara.i === PREG_TEXT - 1) aturaAudio();
  apuntaIsegueix(i < 0 ? 'n' : opcions[i] === ara.q.p[ara.i][1] ? '1' : '0');
}
// L'àudio continua sonant d'una pregunta a la següent del mateix text.
const sona = () => !!_audio && !_audio.paused;
function etiquetaSo() { return sona() ? '⏸ ' + tx('testPara', 'Para') : '🔊 ' + tx('testEscolta', 'Escolta'); }
function pintaSo(avis = '') { const b = el('tn-audio'), a = el('tn-audio-avis'); if (b) b.textContent = etiquetaSo(); if (a) a.textContent = avis; }
function so() {
  if (sona()) { aturaAudio(); return pintaSo(); }
  aturaAudio();
  const a = new Audio('audio/' + ara.q.audio), prou = avis => { if (_audio === a) { _audio = null; pintaSo(avis); } };
  _audio = a;
  a.onended = () => prou();
  a.onerror = () => prou(tx('testNoSona', "No s'ha pogut reproduir l'àudio."));
  const p = a.play();
  if (p && p.catch) p.catch(() => prou(tx('testNoSona', "No s'ha pogut reproduir l'àudio.")));
  pintaSo();
}
function sense() { aturaAudio(); t.sense = true; desa(); avança(); }

// ── EL RESULTAT ──
function acaba() {
  const p = resultat(t);
  // Es desa per saber si el test encerta: el que es proposa, el que es tria i cada resposta.
  progress.testNivell = { dia: diaLocal(), tipus: t.tipus, proposat: p.nivell, dubte: p.dubte, triat: null, r: t.r.map(x => x.join(':')).join(' ') };
  if (t.total) Object.assign(progress.testNivell, { llengua: p.llengua, comprensio: p.comprensio });
  _testPendent = true; saveProgress(); esborraDesat();
  pintaResultat(p);
}
const escala = n => `<div class="tn-niv" lang="ca" role="img" aria-label="${U(n)}">${NIVELLS.map((x, i) => `<i class="${x === n ? 'ara' : i < NIVELLS.indexOf(n) ? 'fet' : ''}">${U(x)}</i>`).join('')}</div>`;
function motiu(p) {
  const n = p.nivell, k = NIVELLS.indexOf(n), abans = NIVELLS[k - 1];
  const m = p.superat ? tx('testSuperat', 'Has resolt bé gairebé tot, també les preguntes més difícils del C1.')
    : !k ? tx('testBase', "Amb l'A1 agafaràs una bona base.")
    : tx('testMotiu', `Les preguntes ${delN(abans)} t'han anat bé; les ${delN(n)} ja t'han costat més.`, { a: U(abans), n: U(n) });
  const d = !p.dubte ? '' : NIVELLS.indexOf(p.dubte) < k ? tx('testJust', `Si et va just, comença ${pelN(p.dubte)}.`, { n: U(p.dubte) }) : tx('testFacil', `Si et sembla fàcil, prova ${elN(p.dubte)}.`, { n: U(p.dubte) });
  return `<p class="tn-p">${m} ${d}</p>`;
}
function pintaResultat(p) {
  const n = p.nivell, k = NIVELLS.indexOf(n), llarg = !!t.total;
  const botons = boto(tx('testComenca', `Comença ${pelN(n)}`, { n: U(n) }), `TestNivell.tria1('${n}')`, 'primary')
    + (llarg ? '' : boto(tx('testAfina', `Afina el resultat: ${TOTAL.llarg - CURT} preguntes més`, { n: TOTAL.llarg - CURT }), 'TestNivell.afina()'))
    + boto(tx('testAltre', 'Tria un altre nivell'), 'TestNivell.altre()');
  const cap = `<div class="tn-dalt tn-sol">${creu()}</div><h1>${tx('testProposem', `Et proposem ${elN(n)}`, { n: U(n) })}</h1>`;
  if (!llarg) return pinta(`${cap}${escala(n)}${motiu(p)}<p class="tn-nota">${tx('testOrienta', 'És una orientació, no un certificat oficial.')}</p>${botons}`);
  const dif = NIVELLS.indexOf(p.comprensio) - NIVELLS.indexOf(p.llengua);
  const repas = [...new Set(t.llengua.fets.filter(f => f.nota < 1 && NIVELLS.indexOf(peça(f.id).n) <= k).map(f => f.punt))].slice(0, 4);
  pinta(`${cap}${motiu(p)}
    <div class="tn-fila"><b>${tx('testLlengua', 'Gramàtica i vocabulari')}</b>${escala(p.llengua)}</div>
    <div class="tn-fila"><b>${tx('testComprensio', 'Comprensió')}</b>${escala(p.comprensio)}</div>
    ${dif > 0 ? `<p class="tn-p">${tx('testMesCompren', 'Entens més del que escrius sense errors. És habitual: la gramàtica és el que et farà avançar.')}</p>` : dif < 0 ? `<p class="tn-p">${tx('testMesLlengua', 'Tens més gramàtica que comprensió: llegir i escoltar et farà avançar.')}</p>` : ''}
    ${repas.length ? `<div class="tn-fila"><b>${tx('testRepassa', 'Per repassar primer')}</b><ul lang="ca">${repas.map(x => `<li>${esc(x.replace(/^./, c => c.toUpperCase()))}</li>`).join('')}</ul></div>` : ''}
    <p class="tn-nota">${tx('testLimit', 'És una orientació, no un certificat oficial. No mira com parles ni com redactes.')}</p>${botons}`);
}
function tria1(id) { const o = origen; tanca(); if (o === 'onb') onbTriaRecorregut(id); else modalTriaRecorregut(id); }
function altre() { const o = origen; tanca(); if (o === 'onb') onbTotsNivells(); else obreTriaRecorregut(); }

return { eines: { NOTES, codi, barreja, esc, el, boto, creu, barra, noHoSe, llistaOpcions, campEscriu, capa, pinta, massaAviat: tocMassaAviat },
  obre, tanca, comenca, continua, afina, tria, escriu, mitges, triaText, so, sense, tria1, altre,
  // Per a les proves i les eines de Catala/TestNivell:
  PREGUNTES, MITGES, LECTURES, ESCOLTES, NIVELLS, TOTAL, difDe, encert, proposta, nouTest, pas, contesta, refes, resultat, codi, fetes,
  estat: () => ({ t, ara, opcions, bones }), rellotge: v => { des = v; } };
})();
