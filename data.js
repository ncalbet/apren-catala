const THEORY = {
  // ── NIVELL A1 ──────────────────────────────────────────────

  'Salutacions': {
    level: 'a1',
    icon: '👋',
    subtitle: 'Comença i acaba una conversa curta amb expressions de cortesia.',
    sections: [
      {
        title: 'Què pots dir?',
        icon: '📊',
        body: "<p>«Fins demà» anuncia que us veureu l'endemà. «Fins aviat» no concreta el dia.</p>",
        table: {
          headers: ['Situació','Expressió','Resposta possible'],
          rows: [
            ['Arribes i saludes','Hola!','Hola!'],
            ['Entres al matí','Bon dia!','Bon dia!'],
            ['Saludes a la tarda','Bona tarda!','Bona tarda!'],
            ["Saludes de nit o te'n vas a dormir",'Bona nit!','Bona nit!'],
            ['Marxes','Adeu!','Adeu!'],
            ["Us veureu l'endemà",'Fins demà!','Fins demà!'],
          ]
        }
      },
      {
        title: 'Pregunta com es troba una persona',
        icon: '📊',
        table: {
          headers: ['Pregunta','Resposta','Per continuar'],
          rows: [
            ['Com estàs?','Bé, gràcies.','I tu?'],
            ['Com estàs?','Així així.','Avui necessito descansar.'],
            ['Com estàs?','No gaire bé.','Em fa mal el cap.'],
          ]
        }
      },
      {
        title: 'Una petició i un agraïment',
        icon: '📌',
        body: "<p>Demana amb «si us plau» o «per favor». Agraeix amb «gràcies» i respon amb «de res». Per cridar l'atenció o disculpar-te, pots dir «perdona».</p>"
      },
      {
        title: 'Una conversa possible',
        icon: '💬',
        examples: [
          { text: '—Hola! Com estàs? —Bé, gràcies. I tu?' },
          { text: '—Em deixes un bolígraf, si us plau? —Sí. —Gràcies! —De res.' },
          { text: '—Adeu! Fins dilluns. —Bon cap de setmana!' },
        ]
      },
    ]
  },

  'Demanar ajuda': {
    level: 'a1',
    icon: '🙋',
    subtitle: "Demana una repetició, reconeix les instruccions de l'app i lletreja un nom.",
    sections: [
      {
        title: "Tria l'ajuda que necessites",
        icon: '📊',
        body: '<p>Si no comprens una informació, pots dir «No ho entenc».</p>',
        table: {
          headers: ['Necessites…','Pots preguntar…'],
          rows: [
            ['Tornar a sentir la informació','Pots repetir-ho?'],
            ['Un ritme més lent','Més a poc a poc, si us plau.'],
            ['Saber el significat','Què vol dir aquesta paraula?'],
            ['Saber la forma escrita',"Com s'escriu?"],
            ['Saber una paraula en català','Com es diu això en català?'],
          ]
        }
      },
      {
        title: 'Instruccions que trobaràs',
        icon: '📊',
        table: {
          headers: ['Instrucció','Què has de fer'],
          rows: [
            ['Tria','Escull una resposta.'],
            ['Completa','Escriu el que falta.'],
            ['Escriu','Escriu la paraula que et demanen.'],
            ['Ordena','Posa els fragments en un ordre que tingui sentit.'],
            ['Escolta',"Toca el botó i escolta l'àudio."],
          ]
        }
      },
      {
        title: 'Lletres i noms',
        icon: '📊',
        body: '<p>Lletrejar és dir les lletres una per una: «Ona: o, ena, a». Consulta la taula quan ho necessitis.</p>',
        table: {
          headers: ['Lletra','Nom','Lletra','Nom'],
          rows: [
            ['a','a','n','ena'],
            ['b','be','o','o'],
            ['c','ce','p','pe'],
            ['d','de','q','cu'],
            ['e','e','r','erra'],
            ['f','efa','s','essa'],
            ['g','ge','t','te'],
            ['h','hac','u','u'],
            ['i','i','v','ve baixa'],
            ['j','jota','w','ve doble'],
            ['k','ca','x','ics'],
            ['l','ela','y','i grega'],
            ['m','ema','z','zeta'],
          ]
        }
      },
      {
        title: 'Demana i confirma',
        icon: '💬',
        examples: [
          { text: "—Com s'escriu el teu nom? —Ona: o, ena, a." },
          { text: '—Què vol dir «adeu»? —És una paraula per acomiadar-se.' },
          { text: '—Has dit «dimarts»? —Sí, dimarts.' },
        ]
      },
    ]
  },

  'Presentacions': {
    level: 'a1',
    icon: '📛',
    subtitle: "Explica qui ets, d'on ets, on vius i quines llengües parles.",
    sections: [
      {
        title: 'Pregunta i resposta',
        icon: '📊',
        body: "<p>«Soc de» indica d'on ets; «visc a», on vius. Pots practicar amb dades inventades.</p>",
        table: {
          headers: ['Pregunta','Resposta possible'],
          rows: [
            ['Com et dius?','Em dic Dàlia.'],
            ["D'on ets?",'Soc de Tortosa.'],
            ['On vius?','Visc a Manresa.'],
            ['Quants anys tens?','Tinc trenta anys.'],
            ['Quines llengües parles?','Parlo català i italià.'],
            ['De què treballes?','Treballo de recepcionista.'],
          ]
        }
      },
      {
        title: 'Formes útils en present',
        icon: '📊',
        body: "<p>Amb l'edat diem «tenir»: «tinc vint anys».</p>",
        table: {
          headers: ['Persona','Dir-se','Ser','Viure','Tenir'],
          rows: [
            ['jo','em dic','soc','visc','tinc'],
            ['tu','et dius','ets','vius','tens'],
            ['ell / ella','es diu','és','viu','té'],
          ]
        }
      },
      {
        title: "De, d' i a",
        icon: '📌',
        body: "<p>«Soc de Lleida», «soc d'Amposta» i «visc a Lleida». Aprèn aquestes expressions amb el nom del lloc.</p>"
      },
      {
        title: 'Llegir un formulari',
        icon: '📊',
        table: {
          headers: ['Camp','Informació que demana','Exemple'],
          rows: [
            ['Nom','Nom de la persona','Dàlia'],
            ['Cognoms','Cognoms de la persona','Serra Pont'],
            ['Edat','Anys que té','30'],
            ['Adreça','Carrer, número i altres dades del domicili','carrer de la Font, 12'],
            ['Correu electrònic','Adreça per rebre missatges','dalia@<wbr>example<wbr>.org'],
          ]
        }
      },
      {
        title: 'Primer repertori de nombres',
        icon: '📊',
        table: {
          headers: ['Xifra','Paraula','Xifra','Paraula'],
          rows: [
            ['0','zero','6','sis'],
            ['1','u','7','set'],
            ['2','dos','8','vuit'],
            ['3','tres','9','nou'],
            ['4','quatre','10','deu'],
            ['5','cinc','20','vint'],
          ]
        }
      },
    ]
  },

  'Persones properes': {
    level: 'a1',
    icon: '👪',
    subtitle: 'Parla de relacions, roba i trets senzills; fes concordar les paraules.',
    sections: [
      {
        title: 'Paraules per a les relacions',
        icon: '📊',
        table: {
          headers: ['Relació','Exemple'],
          rows: [
            ['pare / mare','La meva mare es diu Sílvia.'],
            ['germà / germana','Tinc una germana.'],
            ['fill / filla','El seu fill té deu anys.'],
            ['avi / àvia','La seva àvia viu a prop.'],
            ['amic / amiga','Aquest és el meu amic.'],
            ['parella','Aquesta és la meva parella.'],
          ]
        }
      },
      {
        title: 'Els possessius canvien amb el nom',
        icon: '📊',
        body: '<p>També són vàlides «meua/meues», «teua/teues» i «seua/seues». El possessiu canvia amb la cosa: «el meu llibre», «les meves bosses».</p>',
        table: {
          headers: ['Persona','Singular','Plural'],
          rows: [
            ['jo','el meu llibre / la meva bossa','els meus llibres / les meves bosses'],
            ['tu','el teu llibre / la teva bossa','els teus llibres / les teves bosses'],
            ['ell / ella','el seu llibre / la seva bossa','els seus llibres / les seves bosses'],
          ]
        }
      },
      {
        title: "Concordança: les paraules s'ajusten",
        icon: '📌',
        body: '<p>«Un amic alt», «una amiga alta», «uns amics alts», «unes amigues altes». També: «petit/petita/petits/petites». Observa els plurals: «germana/germanes», «amiga/amigues», «botiga/botigues».</p>'
      },
      {
        title: 'Roba i colors',
        icon: '📊',
        table: {
          headers: ['Una peça','Dues peces','Descripció'],
          rows: [
            ['una camisa','dues camises','una camisa blava'],
            ['una sabata','dues sabates','unes sabates negres'],
            ['un jersei','dos jerseis','un jersei verd'],
            ['una jaqueta','dues jaquetes','una jaqueta vermella'],
          ]
        }
      },
      {
        title: 'Assenyalar a prop i més lluny',
        icon: '📊',
        table: {
          headers: ['Referència','Singular','Plural'],
          rows: [
            ['A prop','aquest llibre / aquesta bossa','aquests llibres / aquestes bosses'],
            ['Més lluny','aquell llibre / aquella bossa','aquells llibres / aquelles bosses'],
          ]
        }
      },
    ]
  },

  'Casa i objectes': {
    level: 'a1',
    icon: '🏠',
    subtitle: 'Fes servir articles, plurals i expressions de lloc per descriure un espai.',
    sections: [
      {
        title: 'Presentar i identificar',
        icon: '📌',
        body: '<p>«Hi ha una cadira» presenta una cosa. «La cadira és al menjador» diu on és. A la cuina preparem menjar; al dormitori dormim; al bany hi ha la dutxa.</p>'
      },
      {
        title: 'Articles amb noms comuns',
        icon: '📊',
        table: {
          headers: ['Ús','Singular','Plural'],
          rows: [
            ['Presentem un element','un armari / una taula','uns armaris / unes taules'],
            ['Identifiquem un element conegut','el menjador / la cuina','els menjadors / les cuines'],
          ]
        }
      },
      {
        title: "L'apòstrof en paraules habituals",
        icon: '📌',
        body: "<p>Aprèn «l'armari», «l'habitació» i «l'escola», amb apòstrof. En canvi, escrivim «el llit» i «la taula».</p>"
      },
      {
        title: "Una cosa o més d'una",
        icon: '📊',
        table: {
          headers: ['Singular','Plural','Què observem?'],
          rows: [
            ['llibre','llibres','Afegim -s.'],
            ['cadira','cadires','La terminació -a passa a -es.'],
            ['taula petita','taules petites',"Canvien el nom i l'adjectiu."],
            ['sofà','sofàs','Aquest plural afegeix -s.'],
          ]
        }
      },
      {
        title: 'On és?',
        icon: '📊',
        table: {
          headers: ['Expressió','Exemple'],
          rows: [
            ['damunt de / sobre','La llibreta és damunt de la taula.'],
            ['sota','La capsa és sota el llit.'],
            ['dins de','Les claus són dins de la bossa.'],
            ['al costat de','El llum és al costat del sofà.'],
            ['davant de / darrere de','La cadira és davant de la taula.'],
          ]
        }
      },
    ]
  },

  'El barri': {
    level: 'a1',
    icon: '🏘️',
    subtitle: 'Troba un lloc, entén indicacions i identifica què demana un avís.',
    sections: [
      {
        title: 'Preguntes útils',
        icon: '📊',
        table: {
          headers: ['Vols saber…','Pregunta'],
          rows: [
            ['Si hi ha un servei a prop','Hi ha una biblioteca a prop?'],
            ['On és un lloc concret',"On és l'estació?"],
            ['Com arribar-hi','Com puc anar al mercat?'],
            ['On obtenir informació','On puc demanar informació?'],
            ['Si necessites reservar hora','Cal demanar cita?'],
          ]
        }
      },
      {
        title: 'Preposicions i articles',
        icon: '📊',
        table: {
          headers: ['Combinació','Forma','Exemple'],
          rows: [
            ['a + el','al','Vaig al mercat.'],
            ['a + els','als','Vaig als jardins.'],
            ['de + el','del','És al costat del forn.'],
            ['de + els','dels','És a prop dels jardins.'],
            ["Davant d'un article apostrofat","a l' / de l'","Vaig a l'escola. Soc davant de l'estació."],
            ['Amb article femení','a la / de la','Vaig a la plaça. Vinc de la biblioteca.'],
          ]
        }
      },
      {
        title: 'Entendre un trajecte',
        icon: '📊',
        table: {
          headers: ['Indicació','Què comunica'],
          rows: [
            ['Continua recte','Segueix endavant.'],
            ['Gira a la dreta','Canvia de direcció cap a la dreta.'],
            ["Gira a l'esquerra","Canvia de direcció cap a l'esquerra."],
            ['Puja al primer pis','Ves al pis indicat.'],
            ['Baixa aquí','Deixa el vehicle o baixa en aquest punt, segons la situació.'],
          ]
        }
      },
      {
        title: 'Ordre dels pisos: taula de consulta',
        icon: '📊',
        table: {
          headers: ['Nombre','Masculí','Femení'],
          rows: [
            ['1','primer','primera'],
            ['2','segon','segona'],
            ['3','tercer','tercera'],
            ['4','quart','quarta'],
            ['5','cinquè','cinquena'],
          ]
        }
      },
      {
        title: 'Un avís i una conversa',
        icon: '💬',
        examples: [
          { text: 'Avís: «Atenció al públic: segon pis. Per a la inscripció, cal portar el formulari».' },
          { text: "—Perdona, on és el centre cívic? —Al costat de l'escola. Continua recte i gira a la dreta." },
        ]
      },
    ]
  },

  'Rutines': {
    level: 'a1',
    icon: '⏰',
    subtitle: 'Construeix frases en present sobre activitats, feina i moments del dia.',
    sections: [
      {
        title: 'Un model regular: treballar',
        icon: '📊',
        body: '<p>«Estudiar» segueix el mateix model: «estudio, estudies, estudia, estudiem, estudieu, estudien». També pots trobar «treballe» o «treball» per a «jo» segons el parlar.</p>',
        table: {
          headers: ['Persona','Forma','Exemple'],
          rows: [
            ['jo','treballo','Treballo a la tarda.'],
            ['tu','treballes','Treballes al mercat?'],
            ['ell / ella','treballa','Ella treballa aquí.'],
            ['nosaltres','treballem','Treballem al mateix centre.'],
            ['vosaltres','treballeu','Treballeu al matí?'],
            ['ells / elles','treballen','Treballen a prop.'],
          ]
        }
      },
      {
        title: 'Altres formes freqüents',
        icon: '📊',
        table: {
          headers: ['Acció','Jo','Tu','Ell / ella'],
          rows: [
            ['anar','vaig','vas','va'],
            ['fer','faig','fas','fa'],
            ['dormir','dormo','dorms','dorm'],
            ['llevar-se','em llevo','et lleves','es lleva'],
          ]
        }
      },
      {
        title: 'Organitza el dia',
        icon: '📊',
        table: {
          headers: ['Moment o freqüència','Exemple'],
          rows: [
            ['al matí','Al matí em llevo i esmorzo.'],
            ['al migdia','Al migdia dino.'],
            ['a la tarda','A la tarda estudio.'],
            ['al vespre','Al vespre sopo.'],
            ['a la nit','A la nit dormo.'],
            ['cada dia / sovint / mai','Cada dia camino. Sovint llegeixo. No treballo mai els diumenges.'],
          ]
        }
      },
      {
        title: 'Pregunta, afirma o nega',
        icon: '📌',
        body: '<p>«Treballes avui?» pregunta. «Treballo avui» afirma. «No treballo avui» nega. També: «No em llevo aviat».</p>'
      },
    ]
  },

  'Dies i hores': {
    level: 'a1',
    icon: '📅',
    subtitle: "Pregunta l'hora i localitza una activitat al calendari.",
    sections: [
      {
        title: 'La setmana',
        icon: '📊',
        body: '<p>«Avui» és el dia actual; «ahir», el dia anterior; «demà», el dia següent.</p>',
        table: {
          headers: ['Ordre','Dia','Exemple'],
          rows: [
            ['1','dilluns','Dilluns tinc classe.'],
            ['2','dimarts','Dimarts vaig al mercat.'],
            ['3','dimecres','Dimecres treballo.'],
            ['4','dijous','Dijous estudio.'],
            ['5','divendres','Divendres descanso.'],
            ['6','dissabte','Dissabte quedem.'],
            ['7','diumenge','Diumenge no hi ha classe.'],
          ]
        }
      },
      {
        title: 'Els mesos',
        icon: '📊',
        body: '<p>«12 de novembre» es pot escriure «12/11». En aquestes dates escrivim primer el dia i després el mes.</p>',
        table: {
          headers: ['1–4','5–8','9–12'],
          rows: [
            ['gener','maig','setembre'],
            ['febrer','juny','octubre'],
            ['març','juliol','novembre'],
            ['abril','agost','desembre'],
          ]
        }
      },
      {
        title: "L'hora i el moment de l'activitat",
        icon: '📊',
        table: {
          headers: ['Hora','Quina hora és?','A quina hora comença?'],
          rows: [
            ['01.00','És la una.','A la una.'],
            ['09.00','Són les nou.','A les nou.'],
            ['10.00','Són les deu.','A les deu.'],
            ['18.00','Són les sis de la tarda.','A les sis de la tarda.'],
          ]
        }
      },
      {
        title: 'Reconèixer els quarts',
        icon: '📊',
        table: {
          headers: ['Hora','Expressió amb quarts','Referència'],
          rows: [
            ['09.15','un quart de deu',"Ha passat el primer quart de l'hora que acaba a les deu."],
            ['09.30','dos quarts de deu','Ha passat mitja hora després de les nou.'],
            ['09.45','tres quarts de deu','Falta un quart per a les deu.'],
          ]
        }
      },
      {
        title: 'Llegir un horari',
        icon: '📌',
        body: "<p>En «de nou a una», la primera hora és l'inici i la segona és el final. «Obert» i «tancat» informen de l'estat del servei: «La botiga està oberta», «El centre està tancat». Per indicar un costum, el dia porta article: «el dilluns» o «els dilluns» (cada dilluns). Sense article, «dilluns» és el d'aquesta setmana.</p>"
      },
    ]
  },

  'Compres': {
    level: 'a1',
    icon: '🛒',
    subtitle: 'Llegeix etiquetes i expressa què vols comprar i quant en necessites.',
    sections: [
      {
        title: 'Una compra senzilla',
        icon: '📌',
        body: "<p>Per saber el preu: «Quant val?», «Quant costa?» o «Quin preu té?». Mira si l'etiqueta indica el preu per unitat, quilo o litre: «Pomes: 2 € el quilo».</p>"
      },
      {
        title: 'Producte i quantitat',
        icon: '📊',
        body: '<p>Practiquem «dos pans» i «dues pomes». En alguns parlars també es fa servir «dos» amb noms femenins.</p>',
        table: {
          headers: ['Quantitat','Exemple'],
          rows: [
            ['un / una','un pa / una poma'],
            ['dos / dues','dos pans / dues pomes'],
            ['mig quilo de','mig quilo de pastanagues'],
            ['un litre de','un litre de llet'],
            ["una ampolla d'","una ampolla d'aigua"],
            ["un paquet de / d'","un paquet d'arròs"],
          ]
        }
      },
      {
        title: "De l'11 al 20",
        icon: '📊',
        table: {
          headers: ['Xifra','Paraula','Xifra','Paraula'],
          rows: [
            ['11','onze','16','setze'],
            ['12','dotze','17','disset'],
            ['13','tretze','18','divuit'],
            ['14','catorze','19','dinou'],
            ['15','quinze','20','vint'],
          ]
        }
      },
      {
        title: 'Del 21 al 100',
        icon: '📊',
        body: '<p>Del 21 al 29: <span style="white-space:nowrap">«vint-i-tres»</span>, <span style="white-space:nowrap">«vint-i-set»</span>. Des de trenta: <span style="white-space:nowrap">«trenta-set»</span>, <span style="white-space:nowrap">«quaranta-dos»</span>.</p>',
        table: {
          headers: ['Quantitat','Nom','Un exemple compost'],
          rows: [
            ['30','trenta','trenta-set'],
            ['40','quaranta','quaranta-dos'],
            ['50','cinquanta','cinquanta-vuit'],
            ['60','seixanta','seixanta-tres'],
            ['70','setanta','setanta-quatre'],
            ['80','vuitanta','vuitanta-sis'],
            ['90','noranta','noranta-nou'],
            ['100','cent','cent vint'],
          ]
        }
      },
      {
        title: 'Quantitats no exactes i negació',
        icon: '📊',
        body: "<p>Si no en queda ni una: «No queda cap poma». Si la gerra és buida: «No queda gens d'aigua».</p>",
        table: {
          headers: ['Expressió','Exemple'],
          rows: [
            ['molt / molta','Hi ha molta fruita.'],
            ['poc / poca','Queda poca llet.'],
            ['cap','No queda cap poma.'],
            ['gens de','No queda gens de llet.'],
          ]
        }
      },
    ]
  },

  'Menjar i beure': {
    level: 'a1',
    icon: '☕',
    subtitle: 'Demana menjar o beguda i expressa gustos i preferències senzilles.',
    sections: [
      {
        title: 'Una comanda clara',
        icon: '📌',
        body: '<p>«Un entrepà de formatge, si us plau». També pots dir «Voldria un entrepà». Per acabar: «El compte, si us plau».</p>',
        examples: [
          { text: '—Què vols per beure? —Aigua, si us plau.' },
        ]
      },
      {
        title: 'Amb i sense',
        icon: '📊',
        table: {
          headers: ['Vols incloure…','Vols excloure…'],
          rows: [
            ['un cafè amb llet','un cafè sense llet'],
            ['un te amb sucre','un te sense sucre'],
            ['un entrepà amb tomàquet','un entrepà sense tomàquet'],
          ]
        }
      },
      {
        title: "M'agrada o m'agraden?",
        icon: '📊',
        table: {
          headers: ["Allò que t'agrada",'Frase','Què observem?'],
          rows: [
            ['Un nom singular',"M'agrada la sopa.",'agrada'],
            ['Un nom plural',"M'agraden les maduixes.",'agraden'],
            ['Una activitat',"M'agrada cuinar.",'agrada + infinitiu'],
          ]
        }
      },
      {
        title: 'Pregunta i respon sobre gustos',
        icon: '📌',
        body: "<p>«T'agrada el te?» — «Sí, m'agrada molt», «No m'agrada gaire» o «No m'agrada gens». «No gaire» indica poc; «gens» indica que no t'agrada de cap manera.</p>"
      },
      {
        title: 'Acord i diferència',
        icon: '📊',
        table: {
          headers: ['Primer missatge','Resposta coherent'],
          rows: [
            ["M'agrada el cafè.",'A mi també.'],
            ["No m'agrada el cafè.",'A mi tampoc.'],
            ["M'agrada el cafè.",'A mi no.'],
            ["No m'agrada el cafè.",'A mi sí.'],
          ]
        }
      },
    ]
  },

  'Necessitats': {
    level: 'a1',
    icon: '🤒',
    subtitle: 'Expressa sensacions, necessitats i instruccions bàsiques; parla del temps.',
    sections: [
      {
        title: 'Expressions freqüents',
        icon: '📊',
        body: '<p>Amb «tenir»: «jo tinc», «tu tens», «ell/ella té».</p>',
        table: {
          headers: ['Sensació o necessitat','Expressió'],
          rows: [
            ['Necessitat de beure','Tinc set.'],
            ['Necessitat de menjar','Tinc gana.'],
            ['Necessitat de dormir','Tinc son.'],
            ['Sensació de temperatura','Tinc fred. / Tinc calor.'],
            ["Necessitat d'ajuda",'Necessito ajuda.'],
            ['Malestar','No em trobo bé.'],
          ]
        }
      },
      {
        title: 'El cos i el dolor',
        icon: '📊',
        body: "<p>Amb una part del cos: «Em fa mal el peu». Amb més d'una: «Em fan mal els peus».</p>",
        table: {
          headers: ['Part del cos','Exemple'],
          rows: [
            ['cap','Em fa mal el cap.'],
            ['panxa','Em fa mal la panxa.'],
            ['mà','Em fa mal la mà.'],
            ['peu','Em fa mal el peu.'],
            ['cames','Em fan mal les cames.'],
          ]
        }
      },
      {
        title: 'Voler, poder i necessitar',
        icon: '📊',
        table: {
          headers: ['Persona','Voler','Poder','Necessitar'],
          rows: [
            ['jo','vull','puc','necessito'],
            ['tu','vols','pots','necessites'],
            ['ell / ella','vol','pot','necessita'],
          ]
        }
      },
      {
        title: 'Entendre què cal fer',
        icon: '📌',
        body: '<p>«He de portar el document» expressa una obligació. Per parlar a una altra persona: «Has de portar el document». Sense indicar qui: «Cal portar el document».</p>'
      },
      {
        title: 'El temps i les sensacions',
        icon: '📊',
        table: {
          headers: ['Parlem del temps',"Parlem d'una persona"],
          rows: [
            ['Fa fred.','Tinc fred.'],
            ['Fa calor.','Tinc calor.'],
            ['Plou.','Necessito un paraigua.'],
            ['Neva.','Porto una jaqueta.'],
            ['Fa sol.','Avui passejo pel parc.'],
          ]
        }
      },
    ]
  },

  'Quedar amb algú': {
    level: 'a1',
    icon: '🤝',
    subtitle: 'Proposa una trobada, respon-hi i uneix informacions amb connectors bàsics.',
    sections: [
      {
        title: 'Proposa i respon',
        icon: '📊',
        body: "<p>Per quedar, concreta el dia, l'hora i el lloc. Dies: dilluns, dimarts, dimecres, dijous, divendres, dissabte i diumenge.</p>",
        table: {
          headers: ['Funció','Exemple'],
          rows: [
            ['Proposar','Quedem dimecres?'],
            ['Acceptar','Sí, em va bé.'],
            ['Dir que no pots','Avui no puc.'],
            ['Demanar una alternativa','I dijous?'],
            ['Concretar','A les cinc davant del centre cívic.'],
            ['Confirmar',"D'acord. Fins dijous!"],
          ]
        }
      },
      {
        title: 'Connecta les idees',
        icon: '📊',
        table: {
          headers: ['Paraula','Funció','Exemple'],
          rows: [
            ['i','Afegir informació','Porto aigua i fruita.'],
            ['o','Presentar alternatives','Quedem dimarts o dijous?'],
            ['però','Introduir un contrast','Vull venir, però avui treballo.'],
            ['perquè','Donar una causa','No puc venir perquè treballo.'],
            ['també','Afegir una coincidència afirmativa','Jo també estudio català.'],
            ['tampoc','Afegir una coincidència negativa','Jo tampoc puc venir.'],
          ]
        }
      },
      {
        title: 'Per què i perquè',
        icon: '📌',
        body: '<p>«Per què no pots venir?» pregunta el motiu. «Perquè treballo» hi respon.</p>'
      },
      {
        title: 'Dos missatges possibles',
        icon: '💬',
        examples: [
          { text: 'Hola, Rita! Soc la Dàlia. Quedem divendres a les sis davant de la biblioteca? Fins aviat!' },
          { text: 'Hola! Divendres no puc perquè treballo. Dissabte em va bé. Podem quedar al mateix lloc?' },
        ]
      },
    ]
  },

  // ── NIVELL A2 ──────────────────────────────────────────────
// ── NIVELL A2 ──────────────────────────────────────────────

  'Ser, estar i semblar': {
    level: 'a2',
    icon: '🔵',
    subtitle: 'Quan usar cada verb per descriure persones i estats',
    sections: [
      {
        title: 'La diferència fonamental',
        icon: '📌',
        body: `<p>En català, <strong>ser</strong>, <strong>estar</strong> i <strong>semblar</strong> no s'intercanvien lliurement. Cada verb té un valor semàntic específic que cal respectar per comunicar-se correctament.</p><p>Amb alguns adjectius, com <strong>nerviós</strong>, <strong>tranquil</strong> o <strong>trist</strong>, tots dos verbs són correctes, però no diuen el mateix: «En Pau és nerviós» (és la seva manera de ser) / «En Pau està nerviós» (ara, per l'examen).</p>`
      },
      {
        title: "Usos de ser, estar i semblar",
        icon: '📊',
        table: {
          headers: ['Verb', "S'usa per a...", 'Exemple'],
          rows: [
            ['ser', "Característiques permanents d'una persona", 'La Maria és molt divertida.'],
            ['estar', "Estats transitoris o d'ànim", 'Avui el Biel està trist.'],
            ['semblar', "L'aparença que dona una persona", "La Conxa sembla tímida, però és molt oberta."],
          ]
        }
      },
      {
        title: 'El pronom HO amb ser, estar i semblar',
        icon: '🔵',
        body: `<p>El pronom <strong>ho</strong> substitueix un adjectiu o atribut ja esmentat. S'usa obligatòriament amb aquests tres verbs; no es pot ometre ni substituir per «el» o «la».</p>`,
        rules: [
          { label: 'ho + ser', example: "«La Gina és tímida i la seva germana també ho és.»" },
          { label: 'ho + estar', example: "«La Marta diu que no està trista, però realment ho està.»" },
          { label: 'ho + semblar', example: "«Semblen seriosos, però no ho semblen quan els coneixes bé.»" },
        ]
      },
      {
        title: 'Errors freqüents',
        icon: '⚠️',
        rules: [
          { bad: 'Avui soc malalt, no aniré a treballar.', good: "Avui estic malalt, no aniré a treballar. (estat de salut transitori)" },
          { bad: 'És enfadat amb el seu germà.', good: 'Està enfadat amb el seu germà. (estat, no manera de ser)' },
        ]
      }
    ]
  },

  'Adjectius de caràcter': {
    level: 'a2',
    icon: '😊',
    subtitle: 'Vocabulari i flexió per descriure la manera de ser',
    sections: [
      {
        title: 'Gènere i nombre dels adjectius',
        icon: '📌',
        body: `<p>Els adjectius catalans concorden en gènere (masculí/femení) i nombre (singular/plural) amb el nom que acompanyen. Cal conèixer els patrons de flexió principals.</p>`
      },
      {
        title: 'Patrons principals de flexió',
        icon: '📊',
        table: {
          headers: ['Patró', 'Singular (masc., fem.)', 'Plural (masc., fem.)'],
          rows: [
            ['-a / -es', 'sincer, sincera', 'sincers, sinceres'],
            ['-t / -da', 'divertit, divertida', 'divertits, divertides'],
            ['-c / -ca', 'simpàtic, simpàtica', 'simpàtics, simpàtiques'],
            ['-l / -l·la', 'tranquil, tranquil·la', 'tranquils, tranquil·les'],
            ['invariable (-ble, molts en -nt)', 'amable, amable', 'amables, amables'],
            ['-ós / -osa', 'generós, generosa', 'generosos, generoses'],
          ]
        }
      },
      {
        title: 'Adjectius de caràcter essencials A2',
        icon: '📋',
        examples: [
          { text: 'Positius: simpàtic/a, amable, alegre, sociable, obert/a, generós/osa, tranquil/·la, sincer/a, divertit/ida, valent/a' },
          { text: 'Negatius: antipàtic/a, impacient, egocèntric/a, distant' },
          { text: 'Neutres: tímid/a, reservat/ada, introvertit/ida, extravertit/ida, seriós/osa, formal, espontani/ània' },
        ]
      }
    ]
  },

  'Passat perifràstic': {
    level: 'a2',
    icon: '⏮️',
    subtitle: "Com explicar accions passades amb anar + infinitiu",
    sections: [
      {
        title: 'Què és el passat perifràstic?',
        icon: '📌',
        body: `<p>El passat perifràstic és el temps del passat més usat en el català oral. S'usa per parlar d'accions acabades en un moment concret del passat. Es forma amb <strong>anar (present) + infinitiu</strong>: «vaig menjar», «vas sortir», «va arribar»...</p>`
      },
      {
        title: "Conjugació de l'auxiliar «anar»",
        icon: '📊',
        table: {
          headers: ['Persona', "Forma d'«anar»", 'Exemple complet'],
          rows: [
            ['jo', 'vaig', 'vaig arribar'],
            ['tu', 'vas', 'vas sortir'],
            ['ell/ella', 'va', 'va menjar'],
            ['nosaltres', 'vam', 'vam estudiar'],
            ['vosaltres', 'vau', 'vau parlar'],
            ['ells/elles', 'van', 'van venir'],
          ]
        }
      },
      {
        title: 'Expressions temporals habituals',
        icon: '📋',
        examples: [
          { text: "ahir, ahir al matí, ahir a la tarda, ahir a la nit" },
          { text: "fa una setmana, fa dos dies, fa un any, abans-d'ahir" },
          { text: "el mes passat, l'any passat, la setmana passada" },
          { text: 'al principi, llavors, aleshores, després, finalment' },
        ]
      },
      {
        title: "Diferència amb el perfet d'indicatiu",
        icon: '⚖️',
        rules: [
          { label: 'Passat perifràstic', example: "«Ahir vaig menjar pizza.» → Acció acabada en un moment allunyat del present." },
          { label: "Perfet d'indicatiu", example: "«Avui he menjat pizza.» → Acció en un període que inclou el present (avui, aquest mes...)." },
        ]
      }
    ]
  },

  'Pronoms febles A2': {
    level: 'a2',
    icon: '🟢',
    subtitle: "Els pronoms el, la, els, les, ho i en en contextos bàsics",
    sections: [
      {
        title: 'Per a què serveixen els pronoms febles?',
        icon: '📌',
        body: `<p>Els pronoms febles eviten la repetició d'un complement ja esmentat. En català van <strong>davant del verb</strong> en frases declaratives, però <strong>darrere i units</strong> amb guionet quan segueixen un infinitiu, un imperatiu o un gerundi.</p>`
      },
      {
        title: 'Pronoms de complement directe (CD)',
        icon: '📊',
        table: {
          headers: ['Pronom', 'Substitueix', 'Exemple'],
          rows: [
            ['el', 'nom masculí singular determinat', "«On és el llibre?» «El tinc jo.»"],
            ['la', 'nom femení singular determinat', "«Has vist la Maria?» «Sí, l'he vista.»"],
            ['els', 'nom masculí plural determinat', "«On has posat els documents?» «Els he deixat a la taula.»"],
            ['les', 'nom femení plural determinat', "«Has vist les amigues?» «Sí, les he vistes.»"],
            ['ho', 'atribut o idea abstracta o neutra', "«És simpàtic?» «Sí, ho és.»"],
            ['en', 'CD sense article / quantitat indeterminada', "«Vols pa?» «Sí, en vull.»"],
          ]
        }
      },
      {
        title: 'Posició: davant o darrere del verb',
        icon: '📋',
        rules: [
          { label: 'Davant del verb conjugat', example: "«El veig cada dia.» / «Li truco ara.» / «No els entenc.»" },
          { label: "Darrere d'un infinitiu (unit amb guionet)", example: "«Vull veure-la.» / «Cal fer-ho avui.» / «He de trucar-los.»" },
          { label: "Darrere d'un imperatiu (unit amb guionet)", example: "«Porta'l aquí!» / «Fes-ho ara!» / «Menja'n més!»" },
        ]
      }
    ]
  },

  "Imperfet d'indicatiu": {
    level: 'a2',
    icon: '🔄',
    subtitle: "Descriure hàbits, rutines i estats en el passat",
    sections: [
      {
        title: "Quan s'usa l'imperfet?",
        icon: '📌',
        body: `<p>L'imperfet d'indicatiu s'usa per descriure situacions, hàbits o rutines del passat que no es perceben com a acabades en un moment concret. És el temps de les descripcions, dels estats i de les accions repetides.</p>`
      },
      {
        title: "Terminacions de l'imperfet",
        icon: '📊',
        table: {
          headers: ['Persona', 'Verbs -ar (parlar)', 'Verbs -er/-re (tenir)', 'Verbs -ir (dormir)'],
          rows: [
            ['jo', 'parlava', 'tenia', 'dormia'],
            ['tu', 'parlaves', 'tenies', 'dormies'],
            ['ell/ella', 'parlava', 'tenia', 'dormia'],
            ['nosaltres', 'parlàvem', 'teníem', 'dormíem'],
            ['vosaltres', 'parlàveu', 'teníeu', 'dormíeu'],
            ['ells/elles', 'parlaven', 'tenien', 'dormien'],
          ]
        }
      },
      {
        title: 'Irregulars importants a A2',
        icon: '📋',
        table: {
          headers: ['Infinitiu', 'Jo, ell/ella', 'Tu', 'Nosaltres'],
          rows: [
            ['ser', 'era', 'eres', 'érem'],
            ['fer', 'feia', 'feies', 'fèiem'],
            ['tenir', 'tenia', 'tenies', 'teníem'],
            ['anar', 'anava', 'anaves', 'anàvem'],
            ['venir', 'venia', 'venies', 'veníem'],
          ]
        }
      },
      {
        title: 'Usos i expressions típiques',
        icon: '✨',
        rules: [
          { label: 'Hàbits del passat', example: "«De petit, sempre jugava a futbol.» / «Cada estiu anàvem a la platja.»" },
          { label: 'Descripcions', example: "«Era una noia molt alegre i tenia els cabells llargs.»" },
          { label: 'soler / acostumar a + infinitiu', example: "«Solia anar a peu a l'escola.» / «Acostumava a llegir cada nit.»" },
        ]
      }
    ]
  },

  "Lèxic A2: caràcter i emocions": {
    level: 'a2',
    icon: '💬',
    subtitle: "Vocabulari per expressar estats d'ànim i reaccions emocionals",
    sections: [
      {
        title: 'Expressar com et trobes',
        icon: '📌',
        body: `<p>Per expressar l'estat d'ànim a l'A2 usem <strong>estar + adjectiu</strong> per als estats transitoris, i <strong>posar-se + adjectiu</strong> per als canvis bruscos d'estat.</p>`
      },
      {
        title: "Adjectius d'estat i reaccions",
        icon: '📊',
        table: {
          headers: ['Adjectiu (masc. / fem.)', 'Exemple'],
          rows: [
            ['nerviós / nerviosa', "Estic nerviosa abans dels exàmens."],
            ['content / contenta', "Estan contents amb el resultat."],
            ['trist / trista', "Avui estic una mica trist."],
            ['avergonyit / avergonyida', "Em vaig posar molt avergonyida."],
            ['enfadat / enfadada', "El director estava molt enfadat."],
            ['sorprès / sorpresa', "Va quedar molt sorpresa."],
          ]
        }
      },
      {
        title: 'Reaccions en situacions compromeses',
        icon: '😅',
        examples: [
          { text: "em poso vermell/a → sentir vergonya intensa" },
          { text: "em vull fondre → vergonya màxima, voler desaparèixer" },
          { text: "em disculpo → demanar perdó per un error" },
          { text: "em poso a riure → riure de manera sobtada i incontrolada" },
          { text: "em quedo callat/ada → no saber què dir per sorpresa o vergonya" },
        ]
      },
      {
        title: 'Connectors temporals narratius',
        icon: '🔗',
        body: `<p>Per explicar anècdotes i situacions del passat, s'usen connectors que organitzen la seqüència temporal.</p>`,
        examples: [
          { text: "«quan» → el moment en què passa alguna cosa: «Quan vaig arribar, no hi havia ningú.»" },
          { text: "«al principi» → el moment inicial: «Al principi, no entenia res.»" },
          { text: "«llavors / aleshores» → continuació: «Llavors vaig decidir marxar.»" },
          { text: "«després» → posterioritat: «Després vam anar a sopar tots junts.»" },
          { text: "«finalment» → el desenllaç: «Finalment, tot va anar bé.»" },
        ]
      }
    ]
  },


  'Preguntes i interrogació': {
    level: 'a2',
    icon: '❓',
    subtitle: 'Com formular preguntes correctament en català',
    sections: [
      {
        title: 'Les paraules interrogatives',
        icon: '📌',
        body: `<p>En català, les preguntes directes es formen amb una paraula interrogativa al principi de la frase. El pronom subjecte (jo, tu, ell...) s'omet habitualment perquè la desinència verbal ja l'indica.</p>`
      },
      {
        title: 'Principals paraules interrogatives',
        icon: '📊',
        table: {
          headers: ['Interrogatiu', 'Pregunta per...', 'Exemple'],
          rows: [
            ['qui', 'persones (subjecte)', '«Qui ha trucat?»'],
            ['què', 'coses / accions', '«Què vols fer avui?»'],
            ['on', 'lloc', '«On vius?» / «On és la biblioteca?»'],
            ['quan', 'temps', '«Quan arribes?»'],
            ['com', 'manera / nom', '«Com et dius?» / «Com es fa?»'],
            ['per què', 'causa / motiu', '«Per què no has vingut?»'],
            ['quant/a', 'preu / quantitat indet.', '«Quant costa?»'],
            ['quants/es', 'quantitat comptable', '«Quants anys tens?»'],
            ['quin/a/s/es', 'elecció entre opcions', '«Quin llibre t\'agrada?»'],
          ]
        }
      },
      {
        title: 'Omissió del pronom subjecte',
        icon: '📋',
        body: `<p>En català el pronom subjecte s'omet gairebé sempre en les preguntes, ja que la terminació verbal ja indica la persona.</p>`,
        rules: [
          { bad: 'Tu on vius?', good: 'On vius? (el «tu» és opcional i sol ometre\'s)' },
          { bad: 'Vosaltres quants anys teniu?', good: 'Quants anys teniu?' },
        ]
      },
      {
        title: 'Preguntes de confirmació',
        icon: '✨',
        body: `<p>Per demanar confirmació d'allò que s'acaba de dir, s'afegeix <strong>«no?»</strong> o <strong>«oi?»</strong> al final de la frase.</p>`,
        examples: [
          { text: '«Ets d\'aquí, no?» / «Ja has menjat, oi?»' },
          { text: '«Vens amb nosaltres, no?» / «Ho has entès, oi?»' },
        ]
      },
      {
        title: 'Errors freqüents',
        icon: '⚠️',
        rules: [
          { bad: '¿Verdad? / ¿No?', good: 'No? / Oi? (les formes castellanes no s\'usen en català)' },
          { bad: 'Como et dius?', good: 'Com et dius? («com», no «como»)' },
          { bad: 'Porque no vens?', good: 'Per què no vens? (dues paraules, amb accent a «què»)' },
        ]
      }
    ]
  },


  // ── NIVELL B2 ──────────────────────────────────────────────

  'Futur i obligació': {
    level:'a2', icon:'🗓️', subtitle:'Parlar de plans i dir què és obligatori',
    sections:[
      { title:'Com es forma el futur?', icon:'📌',
        body:"<p>El futur es forma amb l'<strong>infinitiu</strong> i una terminació. Els verbs en <strong>-re</strong> perden la <strong>-e</strong> final: perdre → perdré.</p>",
        table:{ headers:['Persona','parlar','perdre'], rows:[
          ['jo','parlaré','perdré'],
          ['tu','parlaràs','perdràs'],
          ['ell/ella','parlarà','perdrà'],
          ['nosaltres','parlarem','perdrem'],
          ['vosaltres','parlareu','perdreu'],
          ['ells/elles','parlaran','perdran'],
        ] } },
      { title:'Futurs irregulars freqüents', icon:'📋',
        table:{ headers:['Infinitiu','Jo','Nosaltres'], rows:[
          ['fer','faré','farem'],
          ['anar','aniré','anirem'],
          ['tenir','tindré','tindrem'],
          ['venir','vindré','vindrem'],
          ['poder','podré','podrem'],
          ['voler','voldré','voldrem'],
        ] } },
      { title:"L'obligació: «haver de» + infinitiu", icon:'⚠️',
        body:"<p>he de (o haig de), has de, ha de, hem de, heu de, han de.</p><p>Davant de vocal o h, <strong>de</strong> passa a <strong>d'</strong>: he d'anar, hem d'obrir.</p>",
        rules:[
          { bad:'Tinc que marxar.', good:'He de marxar.' },
          { bad:'Hem que comprar pa.', good:'Hem de comprar pa.' },
        ] },
      { title:'Expressions de temps', icon:'✨',
        examples:[
          { text:'demà, demà passat, aquest vespre' },
          { text:"dissabte que ve, el mes que ve, l'any que ve" },
          { text:"d'aquí a dos dies, d'aquí a una setmana" },
        ] },
    ],
  },

  'Imperatiu, comparacions i «hi»': {
    level:'a2', icon:'👉', subtitle:'Donar instruccions, comparar i no repetir el lloc',
    sections:[
      { title:"L'imperatiu", icon:'📌',
        body:'<p>Serveix per demanar a algú que faci una cosa. Per demanar que <strong>no</strong> la faci, la forma canvia.</p><p>Amb <strong>vostè</strong>: passi, segui, escolti.</p>',
        table:{ headers:['Verb','Tu','Vosaltres','No… (tu)'], rows:[
          ['parlar','parla','parleu','no parlis'],
          ['llegir','llegeix','llegiu','no llegeixis'],
          ['fer','fes','feu','no facis'],
          ['venir','vine','veniu','no vinguis'],
          ['dir','digues','digueu','no diguis'],
          ['anar','ves','aneu','no vagis'],
        ] } },
      { title:'Comparar', icon:'⚖️',
        rules:[
          { label:'més / menys … que', example:"«El tren és més car que l'autobús.»" },
          { label:'tan + adjectiu + com', example:'«Ets tan alta com jo.»' },
          { label:'verb + tant com', example:'«Dormo tant com tu.»' },
          { label:'tant, tanta, tants, tantes + nom + com', example:'«Tinc tantes amigues com tu.»' },
          { label:'millor / pitjor', example:"«Aquest cafè és millor que l'altre.» («Més bo» també és correcte.)" },
        ] },
      { title:'El pronom «hi» de lloc', icon:'🟢',
        body:"<p>«Hi» substitueix un lloc introduït per <strong>a</strong> o <strong>en</strong>. Normalment va davant del verb i no canvia mai.</p><p>Amb l'infinitiu i l'imperatiu va darrere: vull anar-hi, aneu-hi. En negatiu, davant: no hi aneu.</p>",
        rules:[
          { label:'anar a un lloc', example:'«Vas al mercat?» «Sí, hi vaig ara.»' },
          { label:'ser en un lloc', example:'«La Mar és a casa?» «No, no hi és.»' },
        ] },
    ],
  },

  'Connectors': {
    level: 'b2',
    icon: '🔗',
    subtitle: 'Connecta idees i estructura el discurs',
    sections: [
      {
        title: 'Què són els connectors?',
        icon: '📌',
        body: `<p>Els connectors (o marcadors discursius) són paraules o expressions que estableixen relacions lògiques entre les parts d'un text. Sense ells, el discurs seria una successió d'idees sense cohesió.</p>
               <p>Al nivell B2 cal dominar els connectors més habituals i saber triar-ne el més adequat segons la relació que es vol expressar.</p>`
      },
      {
        title: 'Connectors per funció',
        icon: '📊',
        table: {
          headers: ['Funció', 'Connectors principals'],
          rows: [
            ['Addició', 'a més, a més a més, també, fins i tot, d\'altra banda'],
            ['Causa', 'perquè, ja que, atès que, donat que, com que'],
            ['Conseqüència', 'per tant, per consegüent, és per això que, així doncs'],
            ['Oposició', 'però, tanmateix, no obstant això, malgrat tot'],
            ['Concessió', 'tot i que, encara que, malgrat que, per bé que'],
            ['Ordre', 'en primer lloc, a continuació, finalment, per acabar'],
          ]
        },
        examples: [
          { text: 'Addició: «A més, cal tenir en compte els costos.»' },
          { text: 'Causa: «No va venir perquè estava malalt.»' },
          { text: 'Conseqüència: «Va treballar molt; per tant, va tenir èxit.»' },
          { text: 'Oposició: «És difícil; tanmateix, és possible.»' },
          { text: 'Concessió: «Tot i que plovia, van sortir.»' },
          { text: 'Ordre: «En primer lloc, analitzarem...»' },
        ]
      },
      {
        title: 'Errors freqüents',
        icon: '⚠️',
        body: `<p>Evita repetir sempre el mateix connector. «Però» i «i» s'usen massa sovint en registres informals.</p>`,
        rules: [
          { bad: 'Però, és difícil.', good: 'Tanmateix, és difícil. / No obstant això, és difícil.' },
          { bad: 'I també, cal dir que...', good: 'A més, cal dir que... / Addicionalment, cal dir que...' },
          { bad: 'Però malgrat tot, va continuar.', good: 'Tot i les dificultats, va continuar. (No acumulis connectors de contrast.)' },
        ]
      }
    ]
  },

  'Subjuntiu': {
    level: 'b2',
    icon: '🔀',
    subtitle: 'Quan i com usar el mode subjuntiu',
    sections: [
      {
        title: 'Quan s\'usa el subjuntiu?',
        icon: '📌',
        body: `<p>El subjuntiu és el mode de la incertesa, el desig, la hipòtesi i la valoració. S'usa quan l'acció de la frase subordinada no és un fet real i objectiu, sinó que depèn de la perspectiva del parlant.</p>
               <p>La clau per detectar-lo: si el verb principal expressa <strong>desig, dubte, valoració, ordre o possibilitat</strong>, el verb subordinat sol anar en subjuntiu.</p>`
      },
      {
        title: 'Contexts que exigeixen subjuntiu',
        icon: '📋',
        rules: [
          { label: 'Desig i voluntat', example: '«Vull que vinguis.» «Espero que pugui ser.»' },
          { label: 'Valoració', example: '«És important que ho entenguis.» «Cal que ho facis ara.»' },
          { label: 'Ordre i petició', example: '«Et demano que ho revisis.» «Insisteix que vinguin.»' },
          { label: 'Dubte i negació d\'existència', example: '«Dubto que sigui veritat.» «No hi ha ningú que sàpiga.»' },
          { label: 'Concessió (hipotètica)', example: '«Encara que plogui, sortirem.»' },
        ]
      },
      {
        title: 'Formes del present de subjuntiu',
        icon: '📊',
        table: {
          headers: ['Persona', 'Verbs en -ar (parlar)', 'Verbs en -er/-re (poder)', 'Verbs en -ir (dormir)'],
          rows: [
            ['jo', 'parli', 'pugui', 'dormi'],
            ['tu', 'parlis', 'puguis', 'dormis'],
            ['ell/ella', 'parli', 'pugui', 'dormi'],
            ['nosaltres', 'parlem', 'puguem', 'dormim'],
            ['vosaltres', 'parleu', 'pugueu', 'dormiu'],
            ['ells/elles', 'parlin', 'puguin', 'dormin'],
          ]
        }
      },
      {
        title: 'Indicatiu vs. Subjuntiu',
        icon: '⚖️',
        body: `<p>La diferència entre indicatiu i subjuntiu pot canviar el significat radicalment:</p>`,
        examples: [
          { text: '«Busco un treballador que parla anglès.» → n\'existeix un de concret (indicatiu)' },
          { text: '«Busco un treballador que parli anglès.» → no sé si existeix (subjuntiu)' },
          { text: '«Sé que ve demà.» → fet cert (indicatiu)' },
          { text: '«Vull que vingui demà.» → desig (subjuntiu)' },
        ]
      }
    ]
  },

  'Cohesió textual': {
    level: 'b2',
    icon: '🧩',
    subtitle: 'Com estructurar i donar coherència a un text',
    sections: [
      {
        title: 'Coherència vs. Cohesió',
        icon: '📌',
        body: `<p><strong>Coherència</strong> és la lògica interna del text: les idees han de tenir sentit i progressar de manera ordenada.</p>
               <p><strong>Cohesió</strong> és l'ús dels mecanismes lingüístics que lliguen les frases i els paràgrafs entre si: pronoms, sinònims, el·lipsis, connectors, etc.</p>`
      },
      {
        title: 'Mecanismes de cohesió',
        icon: '🔧',
        rules: [
          { label: 'Referència pronominal', example: 'El president va parlar. Ell va dir que... → «Ell» evita repetir «el president».' },
          { label: 'Sinònims i perífrasis', example: '«L\'escriptor... l\'autor... el novel·lista...» → Evita repetir la mateixa paraula.' },
          { label: 'El·lipsi', example: '«En Joan va arribar tard i (ell) va demanar perdó.» → El subjecte s\'omet per no repetir-lo.' },
          { label: 'Connectors d\'ordre', example: '«En primer lloc... A continuació... Finalment...» → Guien el lector per l\'argument.' },
        ]
      },
      {
        title: 'Estructura d\'un paràgraf',
        icon: '📐',
        body: `<p>Un bon paràgraf té tres parts:</p>`,
        examples: [
          { text: '1. Frase topic: presenta la idea principal del paràgraf.' },
          { text: '2. Desenvolupament: arguments, exemples, dades que la sostenen.' },
          { text: '3. Frase de tancament: sintetitza o connecta amb el paràgraf següent.' },
        ]
      }
    ]
  },

  'Comprensió lectora': {
    level: 'b2',
    icon: '📖',
    subtitle: 'Estratègies per entendre textos complexos',
    sections: [
      {
        title: 'Llegir en dos passos',
        icon: '📌',
        body: `<p>Al B2, els textos requereixen una lectura estratègica. Llegir tot dues vegades és la clau:</p>`,
        rules: [
          { label: 'Primera lectura (global)', example: 'Llegeix ràpid per captar el tema general, el to i l\'estructura.' },
          { label: 'Segona lectura (detall)', example: 'Focalitza en les preguntes: cerca les respostes al text, no suposicions.' },
        ]
      },
      {
        title: 'Com identificar la idea principal',
        icon: '🎯',
        body: `<p>La idea principal no sempre és la primera frase. Pregunta't: <em>«Quin missatge vol transmetre l'autor?»</em></p>
               <p>Descarta les idees secundàries (exemples, detalls, comparacions) i busca l'afirmació més general que engloba tot el text.</p>`
      },
      {
        title: 'Trampes habituals',
        icon: '⚠️',
        examples: [
          { text: 'Opcions que usen paraules del text però canvien el significat → llegeix amb atenció.' },
          { text: 'Opcions massa extremes («sempre», «mai», «tots») → solen ser incorrectes.' },
          { text: 'Opcions que barregen informació verídica del text però que no responen la pregunta.' },
        ]
      }
    ]
  },

  'Producció escrita': {
    level: 'b2',
    icon: '🖊️',
    subtitle: 'Com redactar textos clars i ben estructurats',
    sections: [
      {
        title: 'Planifica abans d\'escriure',
        icon: '📌',
        body: `<p>Mai comencis directament a escriure. Dedica 2-3 minuts a:</p>`,
        rules: [
          { label: '1. Entendre l\'encàrrec', example: 'Quina és la tasca exacta? (carta, informe, article, opinió...)' },
          { label: '2. Identificar el registre', example: 'Formal, informal, acadèmic? A qui va dirigit el text?' },
          { label: '3. Fer un esquema breu', example: 'Introducció → punt 1 → punt 2 → conclusió.' },
        ]
      },
      {
        title: 'Estructura bàsica',
        icon: '📐',
        examples: [
          { text: 'Introducció: presenta el tema i l\'objectiu.' },
          { text: 'Desenvolupament: 2-3 paràgrafs amb arguments o informació. Un paràgraf = una idea.' },
          { text: 'Conclusió: resum o valoració final. No introdueixis idees noves.' },
        ]
      },
      {
        title: 'Recursos per millorar el text',
        icon: '✨',
        body: `<p>Usa varietat lèxica (sinònims), connectors variats i revisa sempre la concordança i els accents.</p>`,
        rules: [
          { label: 'Evita repeticions', example: '«dir» → afirmar, manifestar, assenyalar, apuntar.' },
          { label: 'Usa perífrasis d\'obligació', example: '«Cal + infinitiu», «s\'ha de + infinitiu», «és necessari que + subjuntiu».' },
          { label: 'Revisa la concordança', example: 'El verb ha de concordar amb el subjecte: «Les mesures són eficaces».' },
        ]
      }
    ]
  },

  'Lèxic formal B2': {
    level: 'b2',
    icon: '📚',
    subtitle: 'Ampliar el vocabulari i ajustar el registre',
    sections: [
      {
        title: 'Per què el registre és important?',
        icon: '📌',
        body: `<p>El registre és l'adequació del llenguatge al context. Usar un registre inadequat (massa informal en un text formal, o massa rígid en una conversa) és un error comunicatiu greu, igual que una falta gramatical.</p>`
      },
      {
        title: 'Substitucions clau',
        icon: '🔄',
        table: {
          headers: ['Informal o genèric', 'Formal o precís', 'Exemple'],
          rows: [
            ['dir', 'afirmar, manifestar, declarar, anunciar', 'La directora va declarar que...'],
            ['fer', 'dur a terme, realitzar, executar, impulsar', 'Van dur a terme les reformes.'],
            ['tenir', 'disposar de, comptar amb, posseir', 'El centre disposa d\'equipament modern.'],
            ['coses', 'elements, aspectes, qüestions, factors', 'Cal analitzar tots els factors.'],
            ['molt gran', 'considerable, substancial, notable, d\'envergadura', 'Un creixement considerable.'],
            ['bo/bona', 'adequat, òptim, satisfactori, positiu', 'Un resultat satisfactori.'],
          ]
        }
      },
      {
        title: 'Calcs del castellà a evitar',
        icon: '⚠️',
        table: {
          headers: ['Incorrecte (calc)', 'Correcte en català'],
          rows: [
            ['donar-se compte', 'adonar-se'],
            ['realitzar un treball', 'fer un treball / dur a terme un treball'],
            ['a nivell de', 'quant a / pel que fa a / en matèria de'],
            ['de cara a', 'per a / amb vista a / de cara a (admès en alguns contextos)'],
            ['tenir que + infinitiu', 'haver de + infinitiu'],
          ]
        }
      }
    ]
  },

  'Interferències': {
    level: 'b2',
    icon: '🚧',
    subtitle: 'Evitar calcs i errors per influència del castellà',
    sections: [
      {
        title: 'Què és una interferència?',
        icon: '📌',
        body: `<p>Una interferència lingüística és un error causat per la influència d'una altra llengua (en aquest cas, el castellà). Els calcs poden ser lèxics (paraules), sintàctics (estructures) o semàntics (significats).</p>`
      },
      {
        title: 'Interferències lèxiques freqüents',
        icon: '📊',
        table: {
          headers: ['Forma incorrecta', 'Forma correcta', 'Tipus d\'error'],
          rows: [
            ['*donar-se compte', 'adonar-se', 'calc del castellà «darse cuenta»'],
            ['*lo important', 'l\'important / el que és important', 'no acceptable en un text formal'],
            ['*el/la mateix/a', 'el mateix / la mateixa (cuidar l\'ús)', 'calc anafòric excessiu'],
            ['*en base a', 'basant-se en / a partir de', 'preposició calcada'],
            ['*a nivell de', 'quant a / pel que fa a', 'calc preposicional'],
            ['*moltes gràcies per tot', 'moltes gràcies per tot (correcte)', 'notar que «per» funciona aquí'],
          ]
        }
      },
      {
        title: 'Interferències sintàctiques',
        icon: '⚠️',
        rules: [
          { label: 'Passiva amb «ser» + participi', example: '«El projecte va ser aprovat» → correcte, però millor: «El projecte es va aprovar» o «Van aprovar el projecte».' },
          { label: 'Gerundi de posterioritat', example: '«Va arribar, agafant el cotxe» → Incorrecte. «Va arribar i va agafar el cotxe».' },
          { label: 'Relatiu «que» per «del qual»', example: '«El tema que hem parlat» → «El tema del qual hem parlat».' },
        ]
      }
    ]
  },

  'Perífrasis verbals': {
    level: 'b2',
    icon: '⚙️',
    subtitle: 'Construccions verb + infinitiu per expressar aspecte i modalitat',
    sections: [
      {
        title: 'Què és una perífrasi verbal?',
        icon: '📌',
        body: `<p>Una perífrasi verbal és la combinació d'un verb auxiliar (conjugat) + infinitiu, gerundi o participi. L'auxiliar perd el seu significat original i aporta un valor aspectual o modal.</p>`
      },
      {
        title: 'Perífrasis d\'obligació i necessitat',
        icon: '📋',
        rules: [
          { label: 'Cal + infinitiu', example: '«Cal estudiar cada dia.» (obligació impersonal)' },
          { label: 'S\'ha de + infinitiu', example: '«S\'ha de lliurar el treball.» (obligació impersonal)' },
          { label: 'Haver de + infinitiu', example: '«He de marxar.» (obligació personal)' },
          { label: 'Cal que + subjuntiu', example: '«Cal que ho estudieu.» (obligació impersonal + persona concreta)' },
        ]
      },
      {
        title: 'Perífrasis d\'aspecte',
        icon: '📊',
        table: {
          headers: ['Perífrasi', 'Valor', 'Exemple'],
          rows: [
            ['Acabar de + inf.', 'Acció recentment acabada', 'Acabo d\'arribar.'],
            ['Estar + gerundi', 'Acció en curs', 'Estic escrivint l\'informe.'],
            ['Estar a punt de + inf.', 'Acció imminent', 'El tren està a punt d\'arribar.'],
            ['Tornar a + inf.', 'Repetició', 'Va tornar a cometre el mateix error.'],
            ['Deixar de + inf.', 'Interrupció', 'Ha deixat de fumar.'],
          ]
        }
      },
      { title:'Una cosa probable: «deure» + infinitiu', icon:'🤔',
        body:'<p>Diu el que ens sembla, sense saber-ho del cert. Va sense <strong>de</strong>.</p>',
        rules:[
          { bad:'Té que ser tard. / Deu de ser tard.', good:'Deu ser tard.' },
        ] },
    ]
  },

  'Ortografia B2': {
    level: 'b2',
    icon: '✏️',
    subtitle: 'Accents, dièresi, b/v, s/ss/ç i apòstrofs',
    sections: [
      {
        title: 'Accents diacrítics',
        icon: '📌',
        body: `<p>Els <strong>accents diacrítics</strong> distingeixen paraules que s'escriuen igual però tenen significats o funcions gramaticals diferents. Cal memoritzar els parells més usats.</p>`
      },
      {
        title: 'Parells diacrítics essencials',
        icon: '📊',
        table: {
          headers: ['Amb accent', 'Sense accent'],
          rows: [
            ['bé (adverbi)', 'be (lletra / ovella)'],
            ['déu (divinitat)', 'deu (número o verb deure)'],
            ['és (verb ser)', 'es (pronom reflexiu)'],
            ['més (quantitat)', 'mes (unitat de temps)'],
            ['món (Terra)', 'mon (possessiu masc.)'],
            ['pèl (cabell)', 'pel (per + el)'],
            ['què (pron. relatiu / inter.)', 'que (conjunció)'],
            ['sé (verb saber)', 'se (pronom reflexiu)'],
            ['sí (afirmació)', 'si (conjunció condicional)'],
            ['són (verb ser)', 'son (son / possessiu)'],
            ['té (verb tenir)', 'te (pronom / infusió)'],
          ]
        }
      },
      {
        title: 'Les lletres b i v',
        icon: '🔤',
        body: `<p>En català, <strong>b</strong> i <strong>v</strong> sonen igual. L'ortografia correcta depèn de l'etimologia i de regles morfològiques.</p>`,
        rules: [
          { label: 'v- a principi de paraula (llista a memoritzar)', example: '«veure, vida, vell, venir, verd, voler, vuit, vaca, vi, veu»' },
          { label: 'b davant consonant', example: '«blanc, brot, obscur, absència, oblit, obtenir»' },
          { label: 'Imperfet d\'indicatiu (1a conj.) → -ava, -aves...', example: '«cantava, parlaves, estimaven» (sempre amb v)' },
        ]
      },
      {
        title: 's/ss, c/ç i la dièresi',
        icon: '📋',
        rules: [
          { label: 'Una s entre vocals = /z/ sonor', example: '«casa, rosa, base, cosa» — sona /z/' },
          { label: 'ss entre vocals = /s/ sord', example: '«massa, classe, possible, grossos» — sona /s/' },
          { label: 'ç davant a, o, u · c davant e, i', example: '«plaça, dolç, força» / «cel, cinc, cera, llençol»' },
          { label: 'Dièresi (ï, ü): la vocal sona independent', example: '«veïna, raïm, heroïna, Raül, pingüí» — la i/u no forma diftong amb la vocal anterior' },
          { label: 'Excepcions: NO dièresi', example: 'Infinitius -uir/-air: conduir, construir. Sufixos -isme/-ista: altruisme. Prefixos anti-, co-, semi-.' },
        ]
      },
      {
        title: 'L\'apòstrof',
        icon: '⚠️',
        rules: [
          { label: 'el, la → l\' davant vocal o h muda', example: '«l\'home, l\'any, l\'estació, l\'hora, l\'illa, l\'ungla»' },
          { label: 'de → d\' davant vocal o h muda', example: '«d\'estiu, d\'hivern, d\'un, d\'hora»' },
          { label: 'la NO s\'apostrofa davant i/u àtones (amb h o sense)', example: '«la idea, la unió, la història, la humitat, la universitat» (però «l\'illa, l\'hora»: vocal tònica)' },
          { label: 'NO s\'apostrofa davant i/u semiconsonàntiques', example: '«el iogurt, la iaia, la hiena, de ioga, de Wuhan» (i/u inicials pronunciades com a consonants)' },
        ]
      }
    ]
  },

  'Pronoms febles B2': {
    level: 'b2',
    icon: '🔵',
    subtitle: 'CD, CI, hi i en: elecció i posició',
    sections: [
      {
        title: 'Pronoms de complement directe (CD)',
        icon: '📊',
        table: {
          headers: ['Context', 'Pronom', 'Exemple'],
          rows: [
            ['Masc. sing. definit', 'el / l\'', 'Has vist el Joan? → Sí, l\'he vist.'],
            ['Fem. sing. definit', 'la / l\'', 'Has llegit la carta? → Sí, l\'he llegida.'],
            ['Masc. pl.', 'els', 'Dus els documents? → Sí, els duc.'],
            ['Fem. pl.', 'les', 'Has comprat les entrades? → Sí, les he comprades.'],
            ['Neutre (frase / atribut)', 'ho', 'Saps que ve? → Ho sé.'],
            ['Partitiu (quantitat indef.)', 'en', 'Vols pa? → En vull una mica.'],
          ]
        }
      },
      {
        title: 'Pronoms de complement indirecte (CI)',
        icon: '📋',
        rules: [
          { label: 'CI singular (a + persona sing.)', example: '«Li he escrit a la Maria.» → «li» independentment del gènere.' },
          { label: 'CI plural (a + persona pl.)', example: '«Els he trucat als avis.» → «els» (no *los ni *les).' },
          { label: 'CI 1a pers. (a mi)', example: '«M\'ha donat el regal.» → me / m\'.' },
          { label: 'CI 2a pers. (a tu)', example: '«T\'ho he dit.» → te / t\'.' },
        ]
      },
      {
        title: 'Hi i en: quan usar cada pronom',
        icon: '📊',
        table: {
          headers: ['Pronom', 'Substitueix', 'Exemple'],
          rows: [
            ['hi', 'CC de lloc (a/en + lloc)', 'Vius a Barcelona? → Hi visc.'],
            ['hi', 'Règim verbal amb «a» o «en»', 'Confies en ell? → Hi confio.'],
            ['en', 'Complement introduït per «de»', 'Vens de la reunió? → En vinc.'],
            ['en', 'CD partitiu (quantitat indef.)', 'Vols cafè? → En vull un.'],
          ]
        }
      },
      {
        title: 'Posició dels pronoms',
        icon: '⚖️',
        rules: [
          { label: 'Indicatiu / subjuntiu → proclítics (davant el verb)', example: '«Ho sé. / No ho sé. / Vull que ho sàpigues.»' },
          { label: 'Imperatiu afirmatiu → enclítics (darrere el verb + guió)', example: '«Fes-ho! / Porta\'l! / Vine-hi!»' },
          { label: 'Imperatiu negatiu → proclítics', example: '«No ho facis. / No el portis. / No hi vagis.»' },
          { label: 'Infinitiu / gerundi → enclítics', example: '«Cal fer-ho. / Portant-ho. / Sense dir-li.»' },
        ]
      },
      { title:'Dos pronoms junts', icon:'🔗',
        table:{ headers:['Què diem','Junts','Exemple'], rows:[
          ['a tu + els',"te'ls","Te'ls deixo."],
          ['a mi + la','me la','Me la portes?'],
          ['a tu + en',"te'n","Te'n dono."],
          ['en + hi',"n'hi","N'hi ha dos."],
          ['el + li',"l'hi","L'hi dono."],
          ['la + li','la hi','La hi dono.'],
          ['les + li','les hi','Les hi dono.'],
          ['ho + li','li ho','Li ho dic.'],
          ['als pares + ho','els ho','Els ho dic.'],
        ] } },
    ]
  },

  /* ─── C1 CATEGORIES ─── */

  'Subjuntiu avançat': {
    level: 'c1',
    icon: '🔀',
    subtitle: 'Subjuntiu imperfet, condicionals irreals i usos complexos',
    sections: [
      {
        title: 'El subjuntiu imperfet',
        icon: '📌',
        body: `<p>El subjuntiu imperfet s'usa quan el verb principal és en passat o condicional, i la subordinada exigeix subjuntiu. És equivalent temporal al condicional: mentre el present de subj. correspon al futur, l'imperfet de subj. correspon al condicional.</p>`
      },
      {
        title: 'Terminacions del subjuntiu imperfet',
        icon: '📊',
        body: `<p>Els verbs en -re i en -er, i també «tenir» i «venir», porten les mateixes terminacions que els verbs en -ar: «perdés», «tingués», «vingués». Els altres verbs en -ir canvien la «e» per una «i»: «dormís».</p>`,
        table: {
          headers: ['Persona', 'Verbs en -ar (parlar)', 'Verbs en -ir (dormir)'],
          rows: [
            ['jo', 'parlés', 'dormís'],
            ['tu', 'parlessis', 'dormissis'],
            ['ell/ella', 'parlés', 'dormís'],
            ['nosaltres', 'parléssim', 'dormíssim'],
            ['vosaltres', 'parléssiu', 'dormíssiu'],
            ['ells/elles', 'parlessin', 'dormissin'],
          ]
        }
      },
      {
        title: 'Condicionals (reals vs. hipotètiques vs. irreals)',
        icon: '⚖️',
        table: {
          headers: ['Tipus', 'Estructura', 'Exemple'],
          rows: [
            ['Real (possible)', 'Si + present ind. + futur', 'Si estudies, aprovaràs.'],
            ['Hipotètica (poc probable)', 'Si + imperfet subj. + condicional', 'Si tingués diners, viatjaria.'],
            ['Irreal (passat)', 'Si + plusquamperfet subj. + condicional perifràstic', 'Si hagués estudiat, hauria aprovat.'],
          ]
        }
      },
      {
        title: 'Altres usos del subjuntiu al C1',
        icon: '📋',
        rules: [
          { label: 'Sense que', example: '«Va sortir sense que ningú el veiés.» «Sense que» ja nega: ✗ «sense que ningú no el veiés».' },
          { label: 'Relatives amb antecedent negatiu', example: '«No hi ha ningú que sàpiga respondre.»' },
          { label: 'Oracions temporals de futur', example: '«Quan arribi, l\'avisaré.» El futur d\'indicatiu també s\'admet («quan arribarà»), però avui és menys habitual.' },
          { label: 'Per bé que / si bé (concessives)', example: '«Per bé que sigui difícil, cal intentar-ho.»' },
        ]
      }
    ]
  },

  'Connectors concessius': {
    level: 'c1',
    icon: '🔗',
    subtitle: 'Connectors avançats per expressar oposició i concessió',
    sections: [
      {
        title: 'La concessió: expressar un obstacle que no impedeix',
        icon: '📌',
        body: `<p>Les construccions concessives expressen que un obstacle o circumstància adversa <strong>no impedeix</strong> la realització de l'acció principal. Són essencials en l'argumentació formal i acadèmica.</p>
               <p>Estructura bàsica: <em>Malgrat [l'obstacle], [l'acció es produeix].</em></p>`
      },
      {
        title: 'Connectors concessius i el seu ús',
        icon: '📊',
        table: {
          headers: ['Connector', 'Segueix de...', 'Exemple'],
          rows: [
            ['malgrat', 'nom / pronom / infinitiu', 'Malgrat les dificultats, va continuar.'],
            ['tot i', 'nom / pronom / infinitiu', 'Tot i ploure, van sortir. / Tot i la crisi...'],
            ['tot i que', 'indicatiu o subjuntiu', 'Tot i que era tard, va trucar.'],
            ['encara que', 'indicatiu (fet) / subjuntiu (hipòtesi)', 'Encara que sigui difícil, cal fer-ho.'],
            ['per bé que', 'subjuntiu (registre formal)', 'Per bé que els resultats siguin positius...'],
            ['si bé', 'indicatiu (registre formal)', 'Si bé els resultats milloren, cal prudència.'],
            ['malgrat que', 'indicatiu o subjuntiu', 'Malgrat que va protestar, va acceptar.'],
          ]
        }
      },
      {
        title: 'Connectors d\'oposició vs. concessió',
        icon: '⚖️',
        body: `<p>Oposició simple (contrast directe) i concessió (obstacle que no impedeix) no són el mateix:</p>`,
        rules: [
          { label: 'Oposició (però, tanmateix)', example: '«És difícil, però és possible.» → Contrast directe entre dos fets.' },
          { label: 'Concessió (tot i que, malgrat)', example: '«Tot i que és difícil, ho aconseguirem.» → La dificultat no impedeix l\'èxit.' },
        ]
      }
    ]
  },

  'Lèxic formal': {
    level: 'c1',
    icon: '📚',
    subtitle: 'Precisió lèxica, sinonímia i registre acadèmic',
    sections: [
      {
        title: 'Precisió vs. genericitat',
        icon: '📌',
        body: `<p>Al C1, el lèxic genèric és un dels errors més penalitzats. Cada paraula ha d'aportar informació precisa. Els verbs «fer», «dir», «tenir» i els noms «cosa», «aspecte», «tema» (quan no és necessari) solen ser senyals d'imprecisió lèxica.</p>`
      },
      {
        title: 'Famílies lèxiques: verbs precisos',
        icon: '📊',
        table: {
          headers: ['Camp semàntic', 'Verbs precisos'],
          rows: [
            ['Comunicació', 'manifestar, declarar, anunciar, expressar, al·ludir, subratllar'],
            ['Acció / Execució', 'dur a terme, executar, impulsar, promoure, implementar'],
            ['Anàlisi', 'examinar, avaluar, constatar, determinar, evidenciar'],
            ['Problema', 'sorgir, agreujar-se, persistir, resoldre, abordar'],
            ['Millora', 'optimitzar, reforçar, consolidar, enfortir, actualitzar'],
          ]
        }
      },
      {
        title: 'Famílies lèxiques: noms associats',
        icon: '📊',
        table: {
          headers: ['Camp semàntic', 'Noms associats'],
          rows: [
            ['Comunicació', 'declaració, afirmació, discurs, al·locució'],
            ['Acció / Execució', 'implementació, execució, desplegament'],
            ['Anàlisi', 'anàlisi, diagnosi, avaluació, estudi'],
            ['Problema', 'problemàtica, mancança, dèficit, repte'],
            ['Millora', 'millora, avenç, progrés, optimització'],
          ]
        }
      },
      {
        title: 'Construccions nominals formals',
        icon: '✨',
        body: `<p>En textos acadèmics i formals, es prefereix el sintagma nominal a la frase verbal senzilla. Això aporta densitat informativa i registre elevat.</p>`,
        rules: [
          { label: 'Verbalitzar → Nominalitzar', example: '«Han analitzat el problema» → «L\'anàlisi del problema ha posat de manifest...»' },
          { label: 'Estructures recurrents', example: '«La present anàlisi té per objecte...» / «Cal destacar que...» / «S\'observa una tendència a...»' },
          { label: 'Marques d\'objectivitat', example: '«Segons les dades disponibles...» / «D\'acord amb les evidències...» / «Com s\'ha esmentat anteriorment...»' },
        ]
      }
    ]
  },

  'Argumentació': {
    level: 'c1',
    icon: '🧠',
    subtitle: 'Construir arguments acadèmics sòlids i ben estructurats',
    sections: [
      {
        title: 'Estructura de l\'argumentació al C1',
        icon: '📌',
        body: `<p>Un text argumentatiu C1 no es limita a presentar una opinió: ha de sostenir-la amb arguments, anticipar objeccions i respondre-hi. Aquest diàleg intern entre posicions és el que distingeix un text de nivell avançat.</p>`
      },
      {
        title: 'Model d\'argumentació acadèmica',
        icon: '📐',
        examples: [
          { text: '1. Tesi: Presenta l\'argument central de manera clara i directa.' },
          { text: '2. Fonamentació: Argumenta la tesi amb raons, dades o exemples.' },
          { text: '3. Contraargument: Reconeix una posició contrària («Tot i això, alguns autors...»).' },
          { text: '4. Refutació o matís: Respon al contraargument o el matises.' },
          { text: '5. Conclusió: Reforça la tesi inicial integrant els matisos.' },
        ]
      },
      {
        title: 'Connectors per a l\'argumentació avançada',
        icon: '🔗',
        table: {
          headers: ['Funció', 'Connectors C1'],
          rows: [
            ['Presentar tesi', 'Cal tenir present que... / Convé subratllar que... / Es fa palès que...'],
            ['Afegir argument', 'Així mateix, / D\'altra banda, / En aquest sentit, / Igualment,'],
            ['Contraargument', 'Tot i això, / No obstant, / Malgrat el que s\'ha dit,'],
            ['Matís', 'Ara bé, / Dit això, / Sense negar que... / Cal matisar que...'],
            ['Conclusió', 'Per consegüent, / En definitiva, / Podem concloure que... / Tot plegat,'],
          ]
        }
      }
    ]
  },

  'Comprensió crítica': {
    level: 'c1',
    icon: '🔍',
    subtitle: 'Interpretar textos complexos i detectar implicatures',
    sections: [
      {
        title: 'Més enllà del contingut explícit',
        icon: '📌',
        body: `<p>Al C1, la comprensió lectora no és qüestió de trobar la informació al text: és qüestió d'<strong>interpretar</strong> el que l'autor implica, insinua o pressuposa sense dir-ho directament.</p>
               <p>Cal llegir entre línies: quin to adopta l'autor? Quines paraules tria i per què? Quina posició implícita defensa?</p>`
      },
      {
        title: 'Pistes per a la interpretació',
        icon: '🔎',
        rules: [
          { label: 'Paraules valoratives', example: '«Paradoxa», «anomalia», «necessitat fonamental» → L\'autor pren posició.' },
          { label: 'Negacions significatives', example: '«No és una anomalia» → L\'autor refuta una visió negativa, per tant la justifica.' },
          { label: 'Modalitat epistèmica', example: '«Sembla que», «és probable que», «cal considerar» → Grau de certesa.' },
          { label: 'Relació causa-efecte implícita', example: 'Si l\'autor descriu A i B sense connector explícit, pot estar insinuant que A causa B.' },
        ]
      },
      {
        title: 'Trampes en les opcions de resposta',
        icon: '⚠️',
        examples: [
          { text: 'Opció «massa forta»: generalitza en excés el que diu el text («sempre», «inevitablement»).' },
          { text: 'Opció «verídica però irrellevant»: conté informació correcta del text però no respon la pregunta.' },
          { text: 'Opció «contrària al to»: usa les mateixes paraules però amb valoració oposada a la de l\'autor.' },
        ]
      }
    ]
  },

  'Producció formal': {
    level: 'c1',
    icon: '🖊️',
    subtitle: 'Redactar textos acadèmics i professionals de nivell avançat',
    sections: [
      {
        title: 'El registre acadèmic',
        icon: '📌',
        body: `<p>El registre acadèmic i professional al C1 té trets propis: objectivitat, impersonalitat, densitat informativa i precisió lèxica. No és simplement «escriure correctament»: és adoptar les convencions discursives del gènere textual.</p>`
      },
      {
        title: 'Estructura d\'un informe o text formal',
        icon: '📐',
        examples: [
          { text: 'Títol i encapçalament: breu, informatiu, sense article al titular.' },
          { text: 'Introducció: «La present anàlisi té per objecte...» / «L\'objectiu d\'aquest informe és...»' },
          { text: 'Cos: paràgrafs temàtics, un per idea. Cada paràgraf comença amb la idea principal.' },
          { text: 'Conclusió: síntesi i, si escau, recomanacions. «En definitiva...» / «Cal concloure que...»' },
        ]
      },
      {
        title: 'Impersonalitat i objectivitat',
        icon: '⚖️',
        rules: [
          { label: 'Evita la 1a persona singular', example: '«Crec que» → «Cal considerar que» / «Sembla evident que».' },
          { label: 'Usa la passiva reflexa', example: '«S\'han observat canvis significatius.» / «Es constata una millora.»' },
          { label: 'Modalitat epistèmica', example: '«Cal tenir en compte» / «Convé subratllar» / «Es fa palès que».' },
          { label: 'Referència al document', example: '«Com s\'ha assenyalat anteriorment» / «D\'acord amb les dades presentades».' },
        ]
      },
      {
        title: 'Fórmules d\'informe útils',
        icon: '📋',
        examples: [
          { text: '«La present anàlisi posa de manifest que...»' },
          { text: '«D\'acord amb les evidències disponibles, cal concloure que...»' },
          { text: '«Es recomana, per consegüent, que...»' },
          { text: '«L\'estudi constata l\'existència d\'una relació directa entre X i Y.»' },
        ]
      }
    ]
  },

  'Oracions de relatiu': {
    level: 'c1',
    icon: '🔗',
    subtitle: 'Ús culte dels pronoms relatius i construccions de relatiu',
    sections: [
      {
        title: 'El relatiu «que» i les seves limitacions',
        icon: '📌',
        body: `<p>«Que» és el relatiu més freqüent, però en registre culte i formal és insuficient quan va precedit de preposició o quan pot crear ambigüitat. En aquests casos s'usa «el qual / la qual / els quals / les quals».</p>`
      },
      {
        title: 'Pronoms relatius al C1',
        icon: '📊',
        table: {
          headers: ['Pronom', 'Ús', 'Exemple'],
          rows: [
            ['que', 'Subjecte o objecte directe (sense preposició)', 'El document que has enviat...'],
            ['el qual / la qual...', 'Amb preposició; de subjecte, només en una explicativa (entre comes)', 'El tema del qual hem parlat... / Hem parlat amb la comissió, la qual...'],
            ['qui', 'Persones, quan és subjecte de la subordinada', 'Els qui vulguin participar que ho comuniquin.'],
            ['on', 'Lloc', 'La ciutat on va néixer és Barcelona.'],
            ['quan', 'Temps (registre literari)', 'Recordo l\'estiu quan ens vam conèixer.'],
            ['com', 'Mode', 'La manera com ho ha resolt és exemplar.'],
          ]
        }
      },
      {
        title: 'Relatives explicatives vs. especificatives',
        icon: '⚖️',
        rules: [
          { label: 'Especificativa (sense comes)', example: '«El professor que sap molt de sintaxi és el nostre.» → Identifica quin professor.' },
          { label: 'Explicativa (amb comes)', example: '«El professor, que sap molt de sintaxi, ens ha ajudat molt.» → Afegeix informació sobre un professor ja identificat.' },
        ]
      }
    ]
  },

  'Subjuntiu imperfet': {
    level: 'c1',
    icon: '🔀',
    subtitle: 'Usos del subjuntiu imperfet en contextos formals i literaris',
    sections: [
      {
        title: 'Quan s\'usa el subjuntiu imperfet?',
        icon: '📌',
        body: `<p>El subjuntiu imperfet s'usa quan el verb de la principal és en temps passat (pretèrit perfet perifràstic, imperfet, plusquamperfet) o en condicional, i la subordinada exigeix subjuntiu.</p>
               <p>Regla de la concordança temporal: present de subj. → present/futur; imperfet de subj. → passat/condicional.</p>`
      },
      {
        title: 'Concordança de temps',
        icon: '📊',
        table: {
          headers: ['Verb principal (temps)', 'Verb subordinat', 'Exemple'],
          rows: [
            ['Present / Futur', 'Present de subj.', 'Vull que vingui. / Voldré que vingui.'],
            ['Passat (perifràstic)', 'Imperfet de subj.', 'Vaig voler que vingués.'],
            ['Imperfet', 'Imperfet de subj.', 'Volia que vingués.'],
            ['Condicional', 'Imperfet de subj.', 'Voldria que vingués.'],
            ['Plusquamperfet subj.', 'Per a irreals en el passat', 'Si hagués vingut, hauria estat millor.'],
          ]
        }
      },
      {
        title: 'Usos específics de l\'imperfet de subjuntiu',
        icon: '📋',
        rules: [
          { label: 'Estil indirecte en passat', example: '«Va demanar que tots arribessin puntuals.»' },
          { label: 'Desig hipotètic (amb ojala, tant de bo)', example: '«Tant de bo ho sabés!» → desig difícil d\'acomplir.' },
          { label: 'Fórmules de cortesia', example: '«Voldria que m\'expliqués...» → condicional + subj. imperfet.' },
        ]
      }
    ]
  },

  'Pronoms febles': {
    level: 'c1',
    icon: '🔵',
    subtitle: 'El sistema de pronoms febles del català: combinació i col·locació',
    sections: [
      {
        title: 'Què són els pronoms febles?',
        icon: '📌',
        body: `<p>Els pronoms febles (o àtons) substitueixen sintagmes nominals per evitar repeticions. El català té un sistema de pronoms febles especialment ric i complex, molt diferent del castellà, amb pronoms sense equivalent directe com «en», «hi» i els reflexius.</p>
               <p>Es col·loquen <strong>davant del verb</strong> (proclítics) en frases no imperatives i <strong>darrere del verb</strong> (enclítics, units amb guionet) en imperatius, infinitius i gerundis.</p>`
      },
      {
        title: 'Quadre dels pronoms febles principals',
        icon: '📊',
        table: {
          headers: ['Pronom', 'Funció', 'Exemple clàssic'],
          rows: [
            ['el, la, els, les', 'CD (cosa o persona determinada)', 'El veig. / La conec. / Els crido.'],
            ['em, et, es, ens, us', 'CD persona / reflexiu / recíproc', 'Em veuen. / Es pentina. / Ens estimem.'],
            ['li, els (li)', 'CI (persona)', 'Li explico el problema. / Els ho dono.'],
            ['en', 'CD partitiu / complement de «de» / quantitat', 'En vull tres. / En parlem. / En vinc, de París.'],
            ['hi', 'Complement de «a/en/amb» (lloc o altre) / substitut CI amb certes estructures', 'Hi vaig demà. / Hi penso molt. / No hi estic d\'acord.'],
            ['ho', 'Atribut / CD neutre / substitut d\'una frase sencera', 'Ho és, president. / Ho sé. / Ho diu sempre.'],
          ]
        }
      },
      {
        title: 'El pronom «en»: usos principals',
        icon: '🔵',
        rules: [
          { label: 'CD partitiu (sense article o amb indefinit)', example: '«Vols formatge?» «Sí, en vull.» / «En tinc molt.»' },
          { label: 'Substitut de complement amb «de»', example: '«Parleu de política?» «Sí, en parlem.»' },
          { label: 'Procedència (lloc d\'origen)', example: '«Vens de Barcelona?» «Sí, en vinc.»' },
          { label: 'Quantitat com a complement', example: '«Quants llibres tens?» «En tinc cinc.»' },
        ]
      },
      {
        title: 'El pronom «hi»: usos principals',
        icon: '🟢',
        rules: [
          { label: 'Lloc on es va o on s\'és', example: '«Vas al mercat?» «Sí, hi vaig.» / «Hi soc, a casa.»' },
          { label: 'Substitut de complement amb «en/a/amb»', example: '«Hi confio, en ell.» / «Hi estic d\'acord.»' },
          { label: '«Hi ha» (existència)', example: '«Hi ha molts participants.» (mai «Hay» sense hi!)' },
        ]
      },
      {
        title: 'Combinació de dos pronoms',
        icon: '📋',
        body: `<p>Quan dos pronoms febles van junts, l'ordre és fix: <strong>reflexiu/CI + CD/«en»/«hi»</strong>.</p>`,
        table: {
          headers: ['Combinació', 'Exemple', 'Nota'],
          rows: [
            ['me\'l, me la, me\'ls, me les', '«Me\'l dona»', 'em + el → me\'l'],
            ['te\'l, te la, te\'ls, te les', '«Te la porto»', 'et + la → te la'],
            ['li\'l, li la, li\'ls, li les', '«Li\'ls envia»', 'li + els → li\'ls'],
            ['me\'n, te\'n, se\'n, ens-en, us-en', '«Me\'n vaig»', 'em + en → me\'n (fui de allí!)'],
            ['m\'hi, t\'hi, s\'hi, ens-hi, us-hi', '«M\'hi trobo bé»', 'em + hi → m\'hi'],
            ['li ho, els ho', '«Li ho explico»', 'li + ho (sense contracció)'],
          ]
        }
      },
      {
        title: 'Errors freqüents per interferència del castellà',
        icon: '⚠️',
        rules: [
          { bad: '«Se lo digo»', good: 'Li ho dic. / Li ho explico.' },
          { bad: '«Hay muchos» → *Hi han molts', good: 'Hi ha molts participants. («hi ha» és invariable!)' },
          { bad: 'Omissió del «hi»: «Vaig demà» (per dir «hi vaig»)', good: 'Hi vaig demà. / Demà hi vaig.' },
          { bad: '«Se me olvidó»', good: 'Se m\'ha oblidat. / Me n\'he oblidat.' },
        ]
      }
    ]
  },

  'Frases fetes': {
    level: 'c1',
    icon: '💬',
    subtitle: 'Unitats fraseològiques, col·locacions i expressions idiomàtiques',
    sections: [
      {
        title: 'Fraseologia: més que «expressions curioses»',
        icon: '📌',
        body: `<p>Les frases fetes (o unitats fraseològiques) inclouen locucions, refranys, col·locacions i expressions idiomàtiques. El seu significat no es dedueix de les paraules per separat. Dominar-les és una marca clara de competència avançada.</p>
               <p>Al C1, no n'hi ha prou amb saber-les: cal saber <strong>quan i com</strong> usar-les sense caure en el registre massa col·loquial en contextos formals.</p>`
      },
      {
        title: 'Locucions verbals freqüents',
        icon: '📋',
        table: {
          headers: ['Expressió', 'Significat', 'Exemple'],
          rows: [
            ['anar de bòlit', 'estar molt ocupat, sense temps', 'Aquesta setmana anem de bòlit amb el projecte.'],
            ['fer els ulls grossos', 'ignorar deliberadament una falta', 'El director hi va fer els ulls grossos.'],
            ['posar-se les piles', 'esforçar-se, activar-se', 'Ja és hora que et poses les piles.'],
            ['perdre el fil', 'perdre el seguiment d\'un raonament', 'He perdut el fil de l\'explicació.'],
            ['tenir molta barra', 'tenir molt de descaro', 'Té molta barra per demanar un augment ara.'],
            ['fer la viu-viu', 'viure sense treballar gaire', 'Sempre fa la viu-viu i els altres ho fan tot.'],
            ['estar a l\'aguait', 'estar atent, vigilant', 'Hem d\'estar a l\'aguait de qualsevol canvi.'],
            ['tirar la tovallola', 'rendir-se, abandonar', 'No és moment de tirar la tovallola.'],
          ]
        }
      },
      {
        title: 'Col·locacions lèxiques',
        icon: '🔗',
        body: `<p>Les col·locacions són combinacions de paraules que «sonen bé» per convencions de la llengua. Aprendre-les és essencial perquè sovint no coincideixen amb el castellà.</p>`,
        table: {
          headers: ['Verb', 'Col·locació correcta', 'Incorrecte (calc)'],
          rows: [
            ['fer', 'fer una pregunta', '*realitzar una pregunta'],
            ['prendre', 'prendre una decisió', '*agafar una decisió'],
            ['dur', 'dur a terme', '*llevar a terme'],
            ['tenir', 'tenir en compte', '*agafar en compte'],
            ['donar', 'donar les gràcies', 'ok en castellà: «dar las gracias»'],
            ['fer', 'fer cas', '*posar atenció'],
          ]
        }
      },
      {
        title: 'Refranys i expressions amb context',
        icon: '📚',
        examples: [
          { text: '«Qui no vulgui pols, que no vagi a l\'era.» → Qui vol fer alguna cosa ha d\'acceptar-ne les conseqüències.' },
          { text: '«Ja plourà!» → Expressió d\'indiferència o escepticisme davant una promesa o amenaça.' },
          { text: '«Estar entre l\'espasa i la paret.» → Estar en una situació difícil sense bona sortida.' },
          { text: '«Fer de tripas cor» → *calc castellà. En català: «fer de necessitat virtut» o «armar-se de coratge».' },
        ]
      },
      {
        title: 'Registre i adequació',
        icon: '⚖️',
        body: `<p>Moltes frases fetes pertanyen al registre col·loquial. Al C1 cal saber quan és adequat usar-les i quan cal substituir-les per expressions formals.</p>`,
        rules: [
          { label: 'Col·loquial', example: '«Anem de bòlit» → Formal: «Ens trobem en una situació de gran càrrega de treball».' },
          { label: 'Col·loquial', example: '«Tirar la tovallola» → Formal: «Abandonar el projecte» / «Renunciar a la iniciativa».' },
          { label: 'Admesa en tots els registres', example: '«Tenir en compte», «donar suport a», «fer referència a».' },
        ]
      }
    ]
  },

  'Derivació i flexió': {
    level: 'c1',
    icon: '🧬',
    subtitle: 'Morfologia derivativa i flexiva del català avançat',
    sections: [
      {
        title: 'Morfologia al C1: per què és important?',
        icon: '📌',
        body: `<p>Dominar la morfologia permet <strong>crear paraules noves</strong> a partir d\'elements coneguts (derivació) i <strong>adaptar-les al context gramatical</strong> (flexió). Al C1, errors morfològics en textos formals penalitzen molt.</p>
               <p>La derivació i la composició amplien el lèxic; la flexió correcta garanteix la concordança i el registre adequat.</p>`
      },
      {
        title: 'Prefixos productius en català',
        icon: '📊',
        table: {
          headers: ['Prefix', 'Significat', 'Exemples'],
          rows: [
            ['des-', 'negació, reversió', 'desfer, desconèixer, desacord, desmuntar'],
            ['re-', 'repetició, intensitat', 'refer, rellegir, reforçar, reorganitzar'],
            ['sub-', 'inferioritat, insuficiència', 'subestimar, subordinat, subconjunt'],
            ['pre-', 'anterioritat', 'preveure, predeterminar, precedent'],
            ['co-, con-', 'conjunció, participació', 'coautoria, coexistir, conviure, cooperar'],
            ['anti-', 'oposició', 'antidemocràtic, anticossos, antisocial'],
            ['inter-', 'entre, mutuament', 'intercanvi, interacció, interdisciplinari'],
            ['multi-', 'multiplicitat', 'multicultural, multidisciplinari, multilingüe'],
          ]
        }
      },
      {
        title: 'Sufixos nominals productius',
        icon: '📊',
        table: {
          headers: ['Sufix', 'Valor', 'Exemples'],
          rows: [
            ['-ció / -ió', 'acció o resultat', 'formació, aplicació, decisió, revisió'],
            ['-ment', 'acció (des de verb) / mode (des de adj.)', 'desenvolupament, tractament / ràpidament'],
            ['-tat / -itat', 'qualitat abstracta', 'llibertat, qualitat, complexitat, diversitat'],
            ['-isme', 'doctrina, tendència', 'catalanisme, feminisme, liberalisme'],
            ['-ista', 'adherent, professional', 'periodista, especialista, activista'],
            ['-dor/-dora', 'agent', 'investigador, gestora, coordinador'],
            ['-ble', 'possibilitat passiva', 'assolible, sostenible, inqüestionable'],
            ['-atge', 'col·lectiu, procés', 'aprenentatge, rodatge, personatge'],
          ]
        }
      },
      {
        title: 'Flexió verbal: irregularitats freqüents al C1',
        icon: '🔀',
        body: `<p>Al C1 és fonamental dominar les formes verbals irregulars, especialment en el subjuntiu i els temps de passat.</p>`,
        table: {
          headers: ['Infinitiu', 'Ind. present (1a sg)', 'Subj. present (1a sg)', 'Perf. perifràstic (1a sg)'],
          rows: [
            ['ser', 'soc', 'sigui', 'vaig ser'],
            ['haver', 'he', 'hagi', 'vaig haver'],
            ['poder', 'puc', 'pugui', 'vaig poder'],
            ['voler', 'vull', 'vulgui', 'vaig voler'],
            ['saber', 'sé', 'sàpiga', 'vaig saber'],
            ['venir', 'vinc', 'vingui', 'vaig venir'],
            ['fer', 'faig', 'faci', 'vaig fer'],
            ['dir', 'dic', 'digui', 'vaig dir'],
          ]
        }
      },
      {
        title: 'Flexió nominal: gènere i nombre especials',
        icon: '📋',
        rules: [
          { label: 'Noms amb gènere no predictible', example: '«el mar / la mar» (ambdós); «el terra» (no «la terra» en sentit de sòl).' },
          { label: 'Plurals irregulars', example: '«el règim → els règims»; «el caràcter → els caràcters»; «la síntesi → les síntesis».' },
          { label: 'Substantius invariables en gènere', example: '«el/la cantant», «el/la testimoni», «el/la còmplice».' },
          { label: 'Adjectius amb formes especials', example: '«bo → bona → bons → bones» (però «bon» davant masc. sg.); «gran → gran → grans».' },
        ]
      },
      {
        title: 'Nominalitzacions: de verb a nom',
        icon: '✨',
        body: `<p>La nominalització (convertir verbs en noms) és una marca de registre acadèmic. Cal dominar-la per produir textos formals.</p>`,
        examples: [
          { text: '«analitzar» → «l\'anàlisi» / «la tasca d\'anàlisi»' },
          { text: '«implementar» → «la implementació» / «el desplegament de»' },
          { text: '«avaluar» → «l\'avaluació» / «el procés d\'avaluació»' },
          { text: '«Han decidit reduir costos» → «La decisió de reducció de costos implica...»' },
        ]
      }
    ]
  },

  'Temps verbals': {
    level: 'b2',
    icon: '⏱️',
    subtitle: 'Usos dels temps verbals del passat, present i futur',
    sections: [
      {
        title: 'El passat en català',
        icon: '📌',
        body: `<p>El català estàndard usa el <strong>passat perifràstic</strong> (vaig + infinitiu) per a accions passades acabades. El <strong>pretèrit perfet</strong> (he + participi) existeix però és menys freqüent en català central oral.</p>`
      },
      {
        title: 'Passat perifràstic vs. Imperfet',
        icon: '📊',
        table: {
          headers: ['Passat perifràstic', 'Imperfet', 'Ús'],
          rows: [
            ['Vaig menjar.', 'Menjava.', 'Acció puntual acabada vs. acció en curs/habitual'],
            ['Va trucar tres vegades.', 'Trucava cada dia.', 'Acció comptada o delimitada vs. hàbit'],
            ['Quan va entrar...', '...plorava (de fons)', 'Acció nova vs. acció de fons'],
          ]
        }
      },
      {
        title: 'Futur, condicional i plusquamperfet',
        icon: '📋',
        rules: [
          { label: 'Futur irregular', example: 'fer → faré, poder → podré, voler → voldré, saber → sabré, haver → hauré, ser → seré' },
          { label: 'Condicional irregular', example: 'fer → faria, poder → podria, voler → voldria, haver → hauria' },
          { label: 'Plusquamperfet', example: '«Havia acabat quan va arribar.» → havia/havies/havia/havíem/havíeu/havien + participi' },
        ]
      }
    ]
  },

  'Preposicions': {
    level: 'b2',
    icon: '🔧',
    subtitle: 'Usos de per/per a i altres preposicions catalanes',
    sections: [
      {
        title: 'Per vs. Per a',
        icon: '📊',
        table: {
          headers: ['Per', 'Per a'],
          rows: [
            ['Causa: «Ho dic per amor.»', 'Destinació: «Aquesta carta és per a tu.»'],
            ['Durada: «per una setmana»', 'Termini: «per a divendres»'],
            ['Mitjà: «per telèfon»', 'Opinió: «Per a mi, és clar.»'],
            ['A través de: «per la finestra»', 'Finalitat: «Estudio per a millorar.»'],
          ]
        }
      },
      {
        title: 'Règim preposicional de verbs freqüents',
        icon: '📋',
        rules: [
          { label: 'dependre de', example: '«Depèn de tu.» (no *dependre en)' },
          { label: 'quedar amb', example: '«Quedo amb ella demà.»' },
          { label: 'pensar en', example: '«Penso en tu.» / «Penso a fer-ho.» (infinitiu)' },
          { label: 'insistir a + inf.', example: '«Insisteix a venir.» (no *insistir en + inf.)' },
        ]
      },
      {
        title: 'Des de vs. De — A vs. En',
        icon: '📌',
        rules: [
          { label: 'Des de (origen temporal)', example: '«Treballo aquí des de fa tres anys.» → fins ara' },
          { label: 'De (procedència puntual)', example: '«Vinc de Barcelona.» → procedència, sense continuïtat' },
          { label: 'A (moviment / lloc fix)', example: '«Vaig a Barcelona.» / «Soc a casa.» / «A classe.»' },
          { label: 'En (lloc abstracte/general)', example: '«Treballo en un hospital.» / «En reunió.»' },
        ]
      }
    ]
  },

  'Construccions comparatives': {
    level: 'b2',
    icon: '⚖️',
    subtitle: 'Comparatius d\'igualtat, superioritat, inferioritat i superlatius',
    sections: [
      {
        title: 'Tipus de comparatius',
        icon: '📊',
        table: {
          headers: ['Tipus', 'Estructura', 'Exemple'],
          rows: [
            ['Superioritat', 'més + adj./adv. + que', 'És més alt que el seu germà.'],
            ['Inferioritat', 'menys + adj./adv. + que', 'Parla menys fluïdament.'],
            ['Igualtat (adj./adv.)', 'tan + adj./adv. + com', 'És tan intel·ligent com diuen.'],
            ['Igualtat (verb/nom)', 'tant com / tant, tanta, tants, tantes + nom + com', 'Treballa tant com pot.'],
          ]
        }
      },
      {
        title: 'Comparatius irregulars',
        icon: '📋',
        rules: [
          { label: 'bo → millor', example: '«És millor que l\'anterior.» (preferit en registre formal sobre «més bo»)' },
          { label: 'dolent → pitjor', example: '«El resultat és pitjor del que esperava.»' },
          { label: 'gran → major / més gran', example: '«El major repte...» (formal/abstracte) / «És més gran que jo» (mida/edat)' },
          { label: 'petit → menor / més petit', example: '«El menor dels mals.» / «És més petit que la seva germana.»' },
        ]
      },
      {
        title: 'Superlatiu absolut',
        icon: '✨',
        rules: [
          { label: 'Molt + adjectiu', example: '«És molt important.» — forma analítica (freqüent)' },
          { label: 'Adjectiu + -íssim', example: '«És importantíssim.» — forma sintètica (registre elevat)' },
          { label: 'Tan i tant', example: '«tan» davant adj./adv. / «tant/tanta/tants/tantes» davant nom o verb.' },
        ]
      },
      { title:'Quan comparem amb una frase', icon:'⚖️',
        body:"<p>Darrere de <strong>més</strong> o <strong>menys</strong>, si hi ha un verb, hi va <strong>del que</strong>. Si comparem un nom, l'article hi concorda.</p>",
        rules:[
          { label:'Amb un adjectiu o un adverbi: del que', example:'«És més lluny del que em pensava.»' },
          { label:'Amb un nom: del que, de la que, dels que, de les que', example:'«Hi ha més cadires de les que calen.»' },
          { label:'També: que no', example:'«És més lluny que no em pensava.»' },
        ] },
    ]
  },

  'Estil indirecte': {
    level: 'c1',
    icon: '💬',
    subtitle: 'Transformar el discurs directe en indirecte',
    sections: [
      {
        title: 'Canvis de temps verbal',
        icon: '📊',
        table: {
          headers: ['Estil directe', 'Estil indirecte (verb en passat)'],
          rows: [
            ['Present: «Parlo»', 'Imperfet: ...que parlava'],
            ['Passat perifràstic: «Vaig parlar»', 'Plusquamperfet: ...que havia parlat'],
            ['Futur: «Parlaré»', 'Condicional: ...que parlaria'],
            ['Present de subj.: «Parli»', 'Imperfet de subj.: ...que parlés'],
            ['Imperatiu: «Parla!»', 'Que + subj. imperfet: ...que parlés'],
          ]
        }
      },
      {
        title: 'Canvis de pronoms i adverbis',
        icon: '📋',
        rules: [
          { label: 'Pronoms personals', example: '«jo» → ell/ella; «tu» → jo; «nosaltres» → ells/elles' },
          { label: 'Adverbis de temps', example: '«avui» → aquell dia; «demà» → l\'endemà; «ahir» → el dia anterior' },
          { label: 'Adverbis de lloc', example: '«aquí» → allà; «aquest» → aquell' },
        ]
      },
      {
        title: 'Marcadors introductors',
        icon: '📌',
        rules: [
          { label: 'Declarativa', example: '«dir que», «afirmar que», «explicar que», «comentar que»' },
          { label: 'Interrogativa', example: '«preguntar si» (sí/no) / «preguntar on/quan/com/per què»' },
          { label: 'Imperativa', example: '«demanar que», «ordenar que», «proposar que» + subj. imperfet' },
        ]
      }
    ]
  },

  'Passiva i impersonal': {
    level: 'c1',
    icon: '🔄',
    subtitle: 'Veu passiva, passiva reflexa i construccions impersonals',
    sections: [
      {
        title: 'Tres construccions passives/impersonals',
        icon: '📊',
        table: {
          headers: ['Construcció', 'Estructura', 'Exemple'],
          rows: [
            ['Passiva perifràstica', 'ser + participi (concordat)', 'El document va ser signat pel director.'],
            ['Passiva reflexa', 'es + verb (concorda amb CD)', 'Es van vendre molts llibres.'],
            ['Impersonal', 'es + verb (singular, sense subjecte)', 'Es parla de canvis. / No es pot aparcar.'],
          ]
        }
      },
      {
        title: 'Quan usar cada construcció',
        icon: '📋',
        rules: [
          { label: 'Perifràstica', example: 'Quan l\'agent és important: «Va ser aprovat pel consell.»' },
          { label: 'Reflexa', example: 'Quan l\'agent és irrellevant o desconegut: «Es van prendre mesures.»' },
          { label: 'Impersonal', example: 'Per a instruccions o normes generals: «S\'ha d\'entregar avui.»' },
        ]
      },
      {
        title: 'Preferència del català',
        icon: '📌',
        body: `<p>El català prefereix la passiva reflexa i les construccions impersonals sobre la passiva perifràstica, que és poc freqüent en registre oral i periodístic. En textos formals, la passiva perifràstica s'usa quan l'agent és rellevant.</p>`
      }
    ]
  },


  // ── NIVELL B1 ──────────────────────────────────────────────

  'Imperfet i perifràstic B1': {
    level: 'b1',
    icon: '⏱️',
    subtitle: "Distingir quan usar l'imperfet o el passat perifràstic en contextos habituals",
    sections: [
      {
        title: 'La clau de la tria',
        icon: '📌',
        body: `<p>Al B1, la dificultat central és triar correctament entre el <strong>passat perifràstic</strong> (vaig + infinitiu) i l'<strong>imperfet</strong> (-ava/-ia). La regla bàsica: el perifràstic descriu accions puntuals i acabades; l'imperfet descriu accions en curs, habituals o de fons.</p>`
      },
      {
        title: 'Perifràstic vs. Imperfet: quadre comparatiu',
        icon: '📊',
        table: {
          headers: ['Temps', 'Usos principals', 'Exemple'],
          rows: [
            ['Passat perifràstic', 'Acció puntual i acabada; acció nova; acció comptada', 'Ahir va ploure a les sis. / Va trucar tres vegades.'],
            ['Imperfet', 'Hàbit del passat; acció en curs (de fons); descripció; estat', "Abans anava a la platja cada estiu. / Quan va entrar, plovia."],
          ]
        }
      },
      {
        title: 'Expressions temporals: ajuden, però no decideixen',
        icon: '📋',
        examples: [
          { text: "Solen anar amb perifràstic: de sobte, de cop, llavors, i després, finalment (un fet que passa en un moment, o el següent d'una història)" },
          { text: "Solen anar amb imperfet: sempre, sempre que, normalment, cada dia, sovint, abans… ara (un costum)" },
          { text: "Però no decideixen soles. «Ahir», «l'any passat» o «fa una setmana» diuen quan va passar, no el temps: «L'any passat vaig estudiar alemany» (un fet) / «L'any passat les classes començaven a les vuit» (un costum)." },
        ]
      },
      {
        title: 'Errors freqüents',
        icon: '⚠️',
        rules: [
          { bad: 'Ahir menjava pizza.', good: 'Ahir vaig menjar pizza. (acció puntual i acabada ahir)' },
          { bad: "Abans vaig anar a l'escola a peu cada dia; ara hi vaig en bicicleta.", good: "Abans anava a l'escola a peu cada dia; ara hi vaig en bicicleta. (hàbit del passat)" },
        ]
      }
    ]
  },

  'Pronoms febles B1': {
    level: 'b1',
    icon: '🟡',
    subtitle: "Els pronoms en, hi i les combinacions bàsiques",
    sections: [
      {
        title: "El pronom «en»",
        icon: '📌',
        body: `<p>«En» substitueix un complement directe que no porta article determinat (partitiu), o un complement introduït per «de». És un dels pronoms que més diferencia el català del castellà.</p>`
      },
      {
        title: "Usos de «en» i «hi»",
        icon: '📊',
        table: {
          headers: ['Pronom', 'Substitueix', 'Exemple'],
          rows: [
            ['en', 'CD partitiu (sense article / amb indefinit)', "«Vols pa?» «Sí, en vull.»"],
            ['en', "Complement amb «de»", "«Parles de la reunió?» «Sí, en parlo.»"],
            ['en', 'Procedència', "«Vens de Girona?» «Sí, en vinc.»"],
            ['hi', "Lloc on es va o on s'és", "«Vas al mercat?» «Sí, hi vaig.»"],
            ['hi', "Complement amb «a/en» (no lloc físic)", "«Hi penso molt, en la teva proposta.»"],
          ]
        }
      },
      {
        title: 'Col·locació del pronom',
        icon: '🔵',
        rules: [
          { label: 'Davant del verb (proclític)', example: "«En vull.» / «Hi vaig.» / «No el veig.»" },
          { label: "Darrere i unit (enclític) amb infinitiu/imperatiu", example: "«Vull menjar-ne.» / «Porta'l!» / «Anem-hi!»" },
        ]
      }
    ]
  },

  'Verbs irregulars B1': {
    level: 'b1',
    icon: '🔧',
    subtitle: 'Conjugació dels verbs irregulars més freqüents en present i passat',
    sections: [
      {
        title: 'Per què hi ha tanta irregularitat?',
        icon: '📌',
        body: `<p>Els verbs més usats en qualsevol llengua tendeixen a ser els més irregulars. En català, verbs com <strong>ser, estar, anar, fer, poder, voler, saber, tenir, venir, dir</strong> presenten formes pròpies que cal memoritzar.</p>`
      },
      // El present, partit en singular i plural (18/11/2026): amb les 7 columnes en una sola
      // taula, a 360 px feia 414 px en 271 i calia lliscar de costat per veure el plural.
      {
        title: "Verbs essencials: present d'indicatiu (singular)",
        icon: '📊',
        table: {
          headers: ['Verb', 'jo', 'tu', 'ell/ella'],
          rows: [
            ['ser', 'soc', 'ets', 'és'],
            ['estar', 'estic', 'estàs', 'està'],
            ['anar', 'vaig', 'vas', 'va'],
            ['fer', 'faig', 'fas', 'fa'],
            ['poder', 'puc', 'pots', 'pot'],
            ['voler', 'vull', 'vols', 'vol'],
            ['saber', 'sé', 'saps', 'sap'],
            ['tenir', 'tinc', 'tens', 'té'],
            ['venir', 'vinc', 'vens', 've'],
            ['dir', 'dic', 'dius', 'diu'],
          ]
        }
      },
      {
        title: "Verbs essencials: present d'indicatiu (plural)",
        icon: '📊',
        table: {
          headers: ['Verb', 'nosaltres', 'vosaltres', 'ells/elles'],
          rows: [
            ['ser', 'som', 'sou', 'són'],
            ['estar', 'estem', 'esteu', 'estan'],
            ['anar', 'anem', 'aneu', 'van'],
            ['fer', 'fem', 'feu', 'fan'],
            ['poder', 'podem', 'podeu', 'poden'],
            ['voler', 'volem', 'voleu', 'volen'],
            ['saber', 'sabem', 'sabeu', 'saben'],
            ['tenir', 'tenim', 'teniu', 'tenen'],
            ['venir', 'venim', 'veniu', 'venen'],
            ['dir', 'diem', 'dieu', 'diuen'],
          ]
        }
      },
      {
        title: 'Passat perifràstic dels irregulars',
        icon: '📋',
        body: `<p>El passat perifràstic dels verbs irregulars es forma amb l'auxiliar «anar» (vaig/vas/va...) + <strong>infinitiu</strong> del verb, de manera que la irregularitat del verb no afecta el passat perifràstic.</p>`,
        examples: [
          { text: 'Ahir vaig fer els deures. (fer → vaig fer)' },
          { text: 'Vas poder venir? (poder → vas poder)' },
          { text: 'Va dir la veritat. (dir → va dir)' },
        ]
      }
    ]
  },

  'Connectors B1': {
    level: 'b1',
    icon: '🔗',
    subtitle: 'Connectar idees amb causa, contrast, conseqüència i ordre',
    sections: [
      {
        title: 'Per a què serveixen els connectors?',
        icon: '📌',
        body: `<p>Els connectors (o marcadors discursius) uneixen frases i paràgrafs mostrant la relació lògica entre les idees. Sense connectors, el discurs és una llista d'idees soltes; amb connectors, és un text cohesionat.</p>`
      },
      {
        title: 'Connectors B1 per funció',
        icon: '📊',
        table: {
          headers: ['Funció', 'Connectors principals', 'Exemple'],
          rows: [
            ['Causa', 'perquè, ja que, com que, a causa de', 'No va venir perquè estava malalt.'],
            ['Conseqüència', 'per tant, per això, així doncs, llavors', 'Havia estudiat molt; per tant, va aprovar.'],
            ['Contrast', "però, tanmateix, en canvi, malgrat tot", "M'agrada molt; tanmateix, és massa car."],
            ['Ordre', 'primer / en primer lloc, després, finalment', 'Primer neteja, després menja.'],
            ['Addició', "a més, també, i a més, fins i tot", "A més, porta'n un per a la Júlia."],
          ]
        }
      },
      {
        title: 'Distinció causa / conseqüència',
        icon: '⚖️',
        rules: [
          { label: 'Causa (explica el motiu)', example: "«No va venir perquè estava malalt.» → La malaltia és la causa de no venir." },
          { label: 'Conseqüència (expressa el resultat)', example: "«Estava malalt; per tant, no va venir.» → No venir és el resultat de la malaltia." },
        ]
      }
    ]
  },

  'Futur i condicional B1': {
    level: 'b1',
    icon: '🔮',
    subtitle: 'Expressar plans, prediccions i hipòtesis amb futur i condicional',
    sections: [
      {
        title: 'Futur simple',
        icon: '📌',
        body: `<p>El futur simple s'usa per fer prediccions, promeses i suposicions. Es forma afegint les terminacions al <strong>infinitiu</strong>: -é, -às, -à, -em, -eu, -an.</p>`
      },
      {
        title: 'Futur simple: formes regulars i irregulars',
        icon: '📊',
        table: {
          headers: ['Persona', 'Parlar', 'Fer (irreg.)', 'Poder (irreg.)'],
          rows: [
            ['jo', 'parlaré', 'faré', 'podré'],
            ['tu', 'parlaràs', 'faràs', 'podràs'],
            ['ell/ella', 'parlarà', 'farà', 'podrà'],
            ['nosaltres', 'parlarem', 'farem', 'podrem'],
            ['vosaltres', 'parlareu', 'fareu', 'podreu'],
            ['ells/elles', 'parlaran', 'faran', 'podran'],
          ]
        }
      },
      {
        title: 'Condicional simple',
        icon: '📋',
        body: `<p>El condicional expressa accions possibles sota una condició, desitjos educats i hipòtesis. Terminacions: -ia, -ies, -ia, -íem, -íeu, -ien (afegides a l'infinitiu).</p>`,
        rules: [
          { label: 'Desig / petició educada', example: "«Voldria un cafè, si us plau.» / «Podries ajudar-me?»" },
          { label: 'Hipòtesi present', example: "«Si pogués, estudiaria català cada dia.»" },
          { label: 'Supòsit sobre el present', example: "«Deuria ser tard quan va arribar.»" },
        ]
      }
    ]
  },

  'Perífrasis B1': {
    level: 'b1',
    icon: '⚙️',
    subtitle: 'Perífrasis verbals habituals: obligació, possibilitat i aspecte',
    sections: [
      {
        title: 'Què és una perífrasi verbal?',
        icon: '📌',
        body: `<p>Una perífrasi verbal és la combinació d'un <strong>verb auxiliar conjugat</strong> + infinitiu (o gerundi). L'auxiliar perd el significat original i aporta un valor d'obligació, possibilitat, aspecte, etc.</p>`
      },
      {
        title: 'Perífrasis B1 essencials',
        icon: '📊',
        table: {
          headers: ['Perífrasi', 'Valor', 'Exemple'],
          rows: [
            ["haver de + inf.", 'Obligació', 'He de treballar demà.'],
            ['poder + inf.', 'Possibilitat / permís', 'Pots quedar-te si vols.'],
            ['voler + inf.', 'Voluntat', 'Vull aprendre català.'],
            ['estar a punt de + inf.', 'Imminència', 'El tren està a punt de sortir.'],
            ['estar + gerundi', 'Acció en curs', 'Estic llegint un llibre molt bo.'],
            ['acabar de + inf.', 'Acció recent', 'Acabo de dinar.'],
            ["deixar de + inf.", "Fi d'un hàbit/acció", 'He deixat de fumar.'],
          ]
        }
      },
      {
        title: 'Errors freqüents',
        icon: '⚠️',
        rules: [
          { bad: '*Tinc que estudiar.', good: "He d'estudiar. / Cal que estudiï. (No «tenir que» en català)" },
          { bad: '*Estic de treballar.', good: 'Estic treballant. (estar + gerundi, no infinitiu)' },
        ]
      }
    ]
  },

  'Subordinades B1': {
    level: 'b1',
    icon: '🔀',
    subtitle: 'Oracions subordinades causals, finals, temporals i condicionals bàsiques',
    sections: [
      {
        title: 'Oracions subordinades al B1',
        icon: '📌',
        body: `<p>Les oracions subordinades permeten expressar relacions complexes dins d'una mateixa frase. Al B1 cal dominar les quatre més freqüents: causals, finals, temporals i condicionals.</p>`
      },
      {
        title: 'Tipus de subordinades B1',
        icon: '📊',
        table: {
          headers: ['Tipus', 'Nexe i mode', 'Exemple'],
          rows: [
            ['Causal', 'perquè, ja que, com que + indicatiu', 'No vaig sortir perquè plovia.'],
            ['Final', 'perquè, per tal que + subjuntiu (si canvia el subjecte)', 'Ho faig perquè aprengueu.'],
            ['Temporal', 'quan, mentre, fins que + indicatiu (subjuntiu si és futur); abans que + subjuntiu', 'Quan arribi, <span style="white-space:nowrap">truqueu-me.</span>'],
            ['Condicional', 'si + indicatiu (condició real)', 'Si tens temps, vine.'],
          ]
        }
      },
      {
        title: "Distinció «perquè» causal vs. final",
        icon: '⚖️',
        rules: [
          { label: 'Causal: perquè + indicatiu', example: "«No he menjat perquè no tenia gana.» → La causa és explicada." },
          { label: 'Final: perquè + subjuntiu (canvi de subjecte)', example: "«T'ho dic perquè ho sàpigues.» → L'objectiu és que l'altre ho sàpiga." },
        ]
      }
    ]
  },

  'Oracions de relatiu B1': {
    level: 'b1',
    icon: '🪢',
    subtitle: 'Connectar oracions amb que, qui, on i el qual',
    sections: [
      {
        title: 'Què és una oració de relatiu',
        icon: '📌',
        body: `<p>Les oracions de relatiu serveixen per afegir informació sobre un nom (l'antecedent) sense haver de començar una frase nova. El pronom relatiu enllaça les dues idees: «El llibre. El llibre és teu.» → «El llibre <strong>que</strong> és teu.»</p>`
      },
      {
        title: 'Els relatius més freqüents al B1',
        icon: '📊',
        table: {
          headers: ['Relatiu', 'Funció', 'Exemple'],
          rows: [
            ['que', 'Subjecte o CD, sense preposició', 'El noi que viu aquí.'],
            ['qui', 'Persona darrere de preposició', "L'amic amb qui parlo."],
            ['el qual / la qual', 'Cosa o persona darrere de preposició', "L'empresa per a la qual treballo."],
            ['on', 'Lloc', 'La ciutat on visc.'],
            ['quan', 'Temps', 'El dia quan ens vam conèixer.'],
          ]
        }
      },
      {
        title: 'Error freqüent: «qui» només per a persones',
        icon: '⚠️',
        rules: [
          { label: 'Persona darrere de preposició → qui o el qual', example: "«La companya amb qui treballo.» / «La companya amb la qual treballo.»" },
          { label: 'Cosa darrere de preposició → el qual / la qual (mai qui)', example: "«El projecte en el qual participo.» (no «en qui»)" },
        ]
      }
    ]
  },

  'Preposicions B1': {
    level: 'b1',
    icon: '🧭',
    subtitle: 'Triar bé per/per a, a/en i evitar interferències del castellà',
    sections: [
      {
        title: 'Per què costen les preposicions',
        icon: '📌',
        body: `<p>Les preposicions catalanes no sempre coincideixen amb les castellanes. El repte principal no és construir una estructura, sinó <strong>seleccionar</strong> la preposició correcta i <strong>discriminar</strong> entre formes properes (per/per a, a/en) o evitar la «a» del complement directe que el castellà sí que posa.</p>`
      },
      {
        title: 'Valors bàsics i contrastos',
        icon: '📊',
        table: {
          headers: ['Preposició', 'Valor', 'Exemple'],
          rows: [
            ['per', 'Causa, motiu, mitjà', 'Ho faig per tu. / per correu.'],
            ['per a', 'Destinació, finalitat, beneficiari', 'Un regal per a tu.'],
            ['a', 'Topònim, destinació de lloc', 'Visc a Girona.'],
            ['en', 'Lloc (nom comú), transport', 'Treballo en una empresa. / en tren.'],
            ['de', 'Material, origen', 'Taula de fusta. / venir de.'],
            ['amb', 'Instrument, companyia', 'Tallar amb un ganivet. / amb tu.'],
          ]
        }
      },
      {
        title: 'Error freqüent: la «a» del complement directe',
        icon: '⚠️',
        rules: [
          { label: 'El CD no porta «a» de manera general', example: "«He saludat la veïna.» (no «*a la veïna»)" },
          { label: 'Interferència del castellà', example: "Cast. «Vi a Joan» → Cat. «Vaig veure en Joan» (sense «a»)" },
        ]
      }
    ]
  },

  'Ortografia B1': {
    level: 'b1',
    icon: '✏️',
    subtitle: 'Accents, dièresi, apòstrof i guionet sense errades',
    sections: [
      {
        title: 'Accentuació: la regla i el diacrític',
        icon: '📌',
        body: `<p>L'accent <strong>greu</strong> (à, è, ò) o <strong>agut</strong> (é, í, ó, ú) es posa segons si la paraula és aguda, plana o esdrúixola. A més, l'<strong>accent diacrític</strong> distingeix parelles de mots que només es diferencien per l'accent: <strong>sòl</strong> (terra) / <strong>sol</strong> (astre), <strong>més</strong> (quantitat) / <strong>mes</strong> (de l'any), <strong>sé</strong> (saber) / <strong>se</strong> (pronom).</p>`
      },
      {
        title: 'Dièresi, apòstrof i guionet',
        icon: '📊',
        table: {
          headers: ['Recurs', "Quan s'usa", 'Exemple'],
          rows: [
            ['Dièresi (ï, ü)', 'Trencar un hiat o fer sonar la u en gü/qü', 'raïm, països, pingüí'],
            ["Apòstrof (l', d')", 'el/la/de davant de vocal o h muda', "l'home, l'hora, d'aigua"],
            ['Guionet (-)', 'Numerals compostos i pronoms enclítics', 'vint-i-tres, saluda-la'],
          ]
        }
      },
      {
        title: 'Errors freqüents',
        icon: '⚠️',
        rules: [
          { label: 'No apostrofar davant de consonant', example: "«la clau», «de fusta» (mai «l'clau»)" },
          { label: 'Els vint porten «i», la resta de desenes no', example: 'vint-i-dos, però trenta-dos i quaranta-dos' },
        ]
      }
    ]
  },

  'Règim verbal B1': {
    level: 'b1',
    icon: '🔗',
    subtitle: 'Verbs que regeixen una preposició fixa',
    sections: [
      {
        title: 'Què és el règim verbal',
        icon: '📌',
        body: `<p>Molts verbs exigeixen una <strong>preposició concreta</strong> quan van seguits d'un complement. Aquesta preposició és fixa i sovint no coincideix amb la del castellà: dir «pensar amb tu» en lloc de «pensar <strong>en</strong> tu» és un dels errors més freqüents.</p>`
      },
      {
        title: 'Verbs freqüents i la seva preposició',
        icon: '📊',
        table: {
          headers: ['Verb', 'Preposició', 'Exemple'],
          rows: [
            ['pensar, confiar, fixar-se', 'en', 'Penso en tu. / Confio en tu.'],
            ['adonar-se', 'de', "M'adono de l'error."],
            ['acostumar-se', 'a', "M'acostumo a la rutina."],
            ['interessar-se', 'per', "S'interessa per l'art."],
          ]
        }
      },
      {
        title: 'Error freqüent: la interferència del castellà',
        icon: '⚠️',
        rules: [
          { label: 'pensar / confiar / fixar-se → EN, no «amb»', example: 'Penso en tu (no «*penso amb tu»).' },
          { label: 'La preposició depèn del verb, no de la traducció', example: 'Adonar-se DE, interessar-se PER, acostumar-se A.' },
        ]
      }
    ]
  },

  'Veu passiva B1': {
    level: 'b1',
    icon: '🔄',
    subtitle: 'La passiva amb ser i la passiva reflexa',
    sections: [
      {
        title: 'Dues maneres de fer la passiva',
        icon: '📌',
        body: `<p>En català la veu passiva es pot expressar de dues maneres: la <strong>passiva perifràstica</strong> (ser + participi), amb l'agent introduït per <strong>per</strong> («La casa va ser construïda per l'arquitecte»), i la <strong>passiva reflexa</strong> amb <strong>es</strong> («Es construeixen cases»), molt habitual quan l'agent no s'esmenta.</p>`
      },
      {
        title: 'Concordança',
        icon: '📊',
        table: {
          headers: ['Tipus', 'Concordança', 'Exemple'],
          rows: [
            ['Perifràstica', 'El participi concorda amb el subjecte', 'Les cartes van ser enviades.'],
            ['Reflexa', 'El verb concorda amb el pacient', 'Es venen pisos. / Es ven pa.'],
            ['Agent', "S'introdueix amb «per»", 'Pintat per un artista.'],
          ]
        }
      },
      {
        title: 'Quan fer servir cada una',
        icon: '⚠️',
        rules: [
          { label: 'Sense agent → millor la reflexa', example: 'Es parla català (millor que «és parlat»).' },
          { label: 'El participi sempre concorda', example: 'La novel·la va ser escrita / Els llibres van ser escrits.' },
        ]
      }
    ]
  },

  'Lèxic quotidià B1': {
    level: 'b1',
    icon: '🗣️',
    subtitle: 'Vocabulari essencial per a situacions de la vida quotidiana',
    sections: [
      {
        title: 'Registre estàndard al B1',
        icon: '📌',
        body: `<p>Al B1, cal dominar el vocabulari de la vida quotidiana en registre estàndard: salut, treball, medi ambient, serveis i relacions interpersonals. Un error típic és usar paraules castellanes quan existeix el terme català específic.</p>`
      },
      {
        title: 'Camps lèxics essencials B1',
        icon: '📊',
        table: {
          headers: ['Àmbit', 'Paraules clau'],
          rows: [
            ['Salut i cos', 'malalt/a, febre, mal de cap, metge/essa, cita, recepta, farmàcia, curar-se'],
            ['Feina i estudis', 'sou, jornada, contracte, feina, empresa, currículum, entrevista, formació'],
            ['Natura i medi', 'bosc, mar, muntanya, clima, contaminació, reciclatge, residus, energia'],
            ['Serveis', 'ajuntament, oficina, finestreta, tràmit, sol·licitud, impost, multa'],
            ['Relacions', 'amistat, confiança, discutir, reconciliar-se, malentès, disculpa'],
          ]
        }
      },
      {
        title: "Paraules que s'assemblen al castellà però difereixen",
        icon: '⚠️',
        rules: [
          { bad: '*el despacho (oficina)', good: 'el despatx' },
          { bad: '*el ordenador', good: "l'ordinador" },
          { bad: '*el coche', good: 'el cotxe' },
          { bad: '*el/la jefe/a', good: 'el/la cap' },
        ]
      }
    ]
  },

  'Desitjos, consells i prohibicions': {
    level:'b1', icon:'🙏', subtitle:'Dir què vols, aconsellar i prohibir amb el present de subjuntiu',
    sections:[
      { title:'Quan fem servir el subjuntiu?', icon:'📌',
        body:'<p>Quan volem, aconsellem o necessitem que <strong>una altra persona</strong> faci una cosa. Va darrere de <strong>que</strong>.</p>',
        rules:[
          { label:'Desig', example:"«Vull que vinguis.» / «Espero que t'agradi.»" },
          { label:'Consell', example:'«Et recomano que descansis.» / «És millor que hi vagis.»' },
          { label:'Necessitat', example:'«Cal que portis aigua.»' },
          { label:'Bons desitjos', example:'«Que vagi bé!» / «Que tinguis sort!»' },
        ] },
      { title:'Present de subjuntiu: verbs regulars', icon:'📊',
        table:{ headers:['Persona','parlar','perdre','dormir'], rows:[
          ['jo','parli','perdi','dormi'],
          ['tu','parlis','perdis','dormis'],
          ['ell/ella','parli','perdi','dormi'],
          ['nosaltres','parlem','perdem','dormim'],
          ['vosaltres','parleu','perdeu','dormiu'],
          ['ells/elles','parlin','perdin','dormin'],
        ] } },
      { title:'Verbs en -ir com «servir»', icon:'📊',
        body:'<p>Uns quants verbs en -ir fan com <strong>dormir</strong>, però la majoria fan com <strong>servir</strong>, amb <strong>-eix-</strong>.</p>',
        table:{ headers:['Persona','servir','llegir'], rows:[
          ['jo','serveixi','llegeixi'],
          ['tu','serveixis','llegeixis'],
          ['ell/ella','serveixi','llegeixi'],
          ['nosaltres','servim','llegim'],
          ['vosaltres','serviu','llegiu'],
          ['ells/elles','serveixin','llegeixin'],
        ] } },
      { title:"Canvis d'ortografia", icon:'✏️',
        body:'<p>Davant de la <strong>i</strong>, alguns verbs en -ar canvien una lletra. El so és el mateix.</p>',
        rules:[
          { label:'c → qu', example:'«tocar» → «toqui»' },
          { label:'g → gu', example:'«pagar» → «pagui»' },
          { label:'j → g', example:'«menjar» → «mengi»' },
          { label:'ç → c', example:'«començar» → «comenci»' },
        ] },
      { title:'Verbs irregulars freqüents', icon:'📋',
        table:{ headers:['Infinitiu','Jo, ell/ella','Nosaltres'], rows:[
          ['ser','sigui','siguem'],
          ['tenir','tingui','tinguem'],
          ['fer','faci','fem'],
          ['anar','vagi','anem'],
          ['poder','pugui','puguem'],
          ['venir','vingui','vinguem'],
          ['dir','digui','diguem'],
          ['saber','sàpiga','sapiguem'],
          ['veure','vegi','vegem'],
          ['beure','begui','beguem'],
          ['escriure','escrigui','escriguem'],
        ] } },
      { title:'Infinitiu o «que» + subjuntiu?', icon:'⚖️',
        rules:[
          { label:'La mateixa persona → infinitiu', example:'«Vull dormir.» (jo vull, jo dormo)' },
          { label:'Una altra persona → «que» + subjuntiu', example:'«Vull que dormis.» (jo vull, tu dorms)' },
        ] },
      { title:'Prohibir: «no» + subjuntiu', icon:'⚠️',
        body:"<p>L'imperatiu no es fa servir amb <strong>no</strong>. El pronom, que anava darrere, passa davant: toca-la → no la toquis.</p>",
        rules:[
          { bad:'No fes soroll.', good:'No facis soroll.' },
          { bad:"No preocupa't.", good:'No et preocupis.' },
        ] },
    ],
  },

  'Plusquamperfet i «tot i que»': {
    level:'b1', icon:'⏪', subtitle:'Dir què havia passat abans i explicar una dificultat',
    sections:[
      { title:'Per a què serveix el plusquamperfet?', icon:'📌',
        body:"<p>Diu què havia passat <strong>abans</strong> d'un altre fet del passat: «Quan vam arribar a la festa, en Pau <strong>ja havia marxat</strong>». Sovint va amb <strong>ja</strong>, <strong>encara no</strong> o <strong>mai</strong>.</p>" },
      { title:'Com es forma', icon:'📊',
        body:"<p>L'imperfet d'<strong>haver</strong> + participi.</p>",
        table:{ headers:['Persona','haver','Participi'], rows:[
          ['jo','havia','cantat'],
          ['tu','havies','perdut'],
          ['ell/ella','havia','dormit'],
          ['nosaltres','havíem','vist'],
          ['vosaltres','havíeu','fet'],
          ['ells/elles','havien','obert'],
        ] } },
      { title:'Tres temps del passat', icon:'⚖️',
        rules:[
          { label:'Abans: plusquamperfet', example:'«Quan vaig trucar, ja havia sopat.»' },
          { label:'Al mateix moment: imperfet', example:'«Quan vaig trucar, sopava.»' },
          { label:'Després: passat perifràstic', example:'«Quan vaig trucar, va sortir de seguida.»' },
        ] },
      { title:'Una dificultat que no ho impedeix', icon:'✨',
        body:'<p>El contrari de <strong>com que</strong> (causa).</p>',
        rules:[
          { label:'tot i que, encara que, malgrat que + verb', example:'«Tot i que era tard, vam sopar fora.»' },
          { label:'tot i, malgrat + nom', example:"«Malgrat l'hora, vam sopar fora.»" },
        ] },
    ],
  },

  'Imperfet de subjuntiu i hipòtesis': {
    level:'b2', icon:'💭', subtitle:'Desitjos, peticions en passat i situacions imaginàries',
    sections:[
      { title:"Quan fem servir l'imperfet de subjuntiu?", icon:'📌',
        rules:[
          { label:'Principal en condicional', example:"«M'agradaria que vinguessis.»" },
          { label:'Principal en passat', example:'«Volia que vinguessis.»' },
          { label:'Una hipòtesi, darrere de «si»', example:'«Si vinguessis, riuríem molt.»' },
          { label:'Darrere de «com si»', example:'«Parla com si ho sabés tot.»' },
        ] },
      { title:'Verbs regulars', icon:'📊',
        body:'<p>Els verbs com <strong>perdre</strong> tenen les mateixes terminacions que <strong>parlar</strong>: perdés, perdessis, perdés, perdéssim, perdéssiu, perdessin.</p>',
        table:{ headers:['Persona','parlar','dormir'], rows:[
          ['jo','parlés','dormís'],
          ['tu','parlessis','dormissis'],
          ['ell/ella','parlés','dormís'],
          ['nosaltres','parléssim','dormíssim'],
          ['vosaltres','parléssiu','dormíssiu'],
          ['ells/elles','parlessin','dormissin'],
        ] } },
      { title:'En valencià i en balear', icon:'🗺️',
        body:'<p>En valencià també és normal la forma en <strong>-ra</strong>: parlara, perdera, dormira. En balear, els verbs en -ar fan <strong>-às</strong>: parlàs.</p>' },
      { title:'Verbs irregulars freqüents', icon:'📋',
        table:{ headers:['Infinitiu','Jo, ell/ella','Nosaltres'], rows:[
          ['ser','fos','fóssim'],
          ['fer','fes','féssim'],
          ['tenir','tingués','tinguéssim'],
          ['venir','vingués','vinguéssim'],
          ['dir','digués','diguéssim'],
          ['poder','pogués','poguéssim'],
          ['voler','volgués','volguéssim'],
          ['viure','visqués','visquéssim'],
          ['conèixer','conegués','coneguéssim'],
          ['beure','begués','beguéssim'],
          ['saber','sabés','sabéssim'],
        ] } },
      { title:'El perfet de subjuntiu', icon:'✅',
        body:'<p>És el subjuntiu de «ha vingut»: <strong>hagi, hagis, hagi, hàgim, hàgiu, hagin</strong> + participi. En valencià, també <strong>haja, hages, haja, hàgem, hàgeu, hagen</strong>.</p>',
        rules:[
          { label:"Principal en present, i l'altra acció ja ha passat", example:'«És estrany que no hagin trucat.»' },
          { label:"Principal en present, i l'altra acció és d'ara o de després", example:'«És estrany que no truquin mai.»' },
        ] },
      { title:'Tres menes de condició', icon:'⚖️',
        rules:[
          { label:'És possible: «si» + present', example:'«Si tinc temps, hi aniré.»' },
          { label:'És imaginària: «si» + imperfet de subjuntiu', example:'«Si tingués temps, hi aniria.»' },
          { label:'Ja no pot ser: «si» + hagués + participi', example:'«Si hagués tingut temps, hi hauria anat.»' },
        ] },
      { title:'Errors freqüents', icon:'⚠️',
        rules:[
          { bad:'Si tindria temps, hi aniria.', good:'Si tingués temps, hi aniria.' },
          { bad:"M'agradaria que vens.", good:"M'agradaria que vinguessis." },
        ] },
    ]
  },

  'Relatius i preposicions': {
    level:'b2', icon:'🔗', subtitle:'Enllaçar frases amb «què», «qui» i «el qual», i saber quan cau la preposició',
    sections:[
      { title:"El relatiu darrere d'una preposició", icon:'📊',
        table:{ headers:['Parlem de','Relatiu','Exemple'], rows:[
          ['persones','qui, el qual','la noia amb qui visc'],
          ['coses','què, el qual','el tema de què parlem'],
          ['llocs','on, en què, en el qual','el pis on visc'],
        ] } },
      { title:'«El qual» concorda', icon:'📋',
        body:'<p>Concorda amb el nom que té al davant, i és el que va darrere de preposicions com <strong>segons</strong>, <strong>contra</strong>, <strong>sense</strong> o <strong>davant</strong>.</p>',
        rules:[
          { label:'el qual', example:'«el motiu pel qual escric»' },
          { label:'la qual', example:"«l'empresa per a la qual treballo»" },
          { label:'els quals', example:'«els criteris segons els quals decideixen»' },
          { label:'les quals', example:'«les eines amb les quals treballo»' },
        ] },
      { title:'«Cosa que», «la qual cosa»', icon:'✨',
        body:'<p>Reprenen tot el que acabem de dir: «Va fer tard, <strong>cosa que</strong> ens va molestar».</p>' },
      { title:'La preposició cau davant de «que»', icon:'📌',
        body:'<p>En els textos formals, <strong>a</strong>, <strong>de</strong>, <strong>en</strong> i <strong>amb</strong> desapareixen davant de la conjunció <strong>que</strong>.</p>',
        rules:[
          { label:"Davant d'un nom, hi és", example:"«Confio en tu.» / «M'he adonat de l'error.»" },
          { label:'Davant de «que», cau', example:"«Confio que vindràs.» / «M'he adonat que era tard.»" },
          { label:'Davant de «si», hi és', example:'«Depèn de si plou.»' },
        ] },
      { title:'Errors freqüents', icon:'⚠️',
        rules:[
          { bad:'Estic segur de que vindrà.', good:'Estic segur que vindrà.' },
          { bad:'Va fer tard, lo qual ens va molestar.', good:'Va fer tard, la qual cosa ens va molestar.' },
        ] },
    ]
  },

  // ── MÒDUL NOVETATS IEC ─────────────────────────────────────
  // Fonts: OIEC (2017) § 3.1.3 i § 4.3; Novetats de l'Ortografia catalana
  // (Servei de Correcció Lingüística IEC, act. 2021); Act_OIEC_1 (2021).
  // Matèria primera verificada: Recursos\OIEC\parells_abans_ara.md

  'Els diacrítics que queden': {
    level: 'iec',
    icon: '🎯',
    subtitle: "L'ortografia del 2016 va reduir els diacrítics a quinze mots: aquests són els que encara s'accentuen",
    sections: [
      {
        title: 'Què va passar el 2016?',
        icon: '📌',
        body: `<p>L'<strong>Ortografia catalana</strong> de l'IEC (ratificada el 2016, publicada el 2017) va reduir la llista de mots amb accent diacrític d'uns 150 a <strong>quinze monosíl·labs d'ús freqüent</strong>. L'accent diacrític serveix per a distingir mots que s'escriuen igual però volen dir coses diferents.</p>
               <p>Es poden memoritzar en <strong>cinc grups de tres</strong>, ordenats alfabèticament: <em>bé-déu-és · mà-més-món · pèl-què-sé · sí-sòl-són · té-ús-vós</em>.</p>`
      },
      {
        title: 'Els quinze mots (OIEC, quadre 32)',
        icon: '📊',
        table: {
          headers: ['Amb accent', 'Sense accent'],
          rows: [
            ['bé (avantatge; adverbi): «Ho fa bé»', 'be (anyell; lletra b): «un ramat de bens»'],
            ['déu (divinitat): «els déus grecs', 'deu (font; número 10; verb deure)'],
            ['és (verb ser)', 'es (pronom; article salat)'],
            ['mà (part del braç)', 'ma (possessiu: «ma mare»)'],
            ['més (quantitat): «en vull més»', 'mes (part de l\'any; conjunció)'],
            ['món (la Terra)', 'mon (possessiu: «mon pare»)'],
            ['pèl (filament de la pell)', 'pel (contracció per + el)'],
            ['què (amb preposició; interrogatiu)', 'que (relatiu; conjunció): «el llibre que llegeixo»'],
            ['sé (verb saber)', 'se (pronom): «no se sap res»'],
            ['sí (afirmació)', 'si (condicional; nota musical)'],
            ['sòl (terreny): «sòl urbà»', 'sol (astre; adjectiu; verb soler)'],
            ['són (verb ser)', 'son (ganes de dormir; possessiu)'],
            ['té (verb tenir)', 'te (pronom; infusió)'],
            ['ús (acció d\'usar)', 'us (pronom): «us estimo»'],
            ['vós (pronom fort)', 'vos (pronom feble: «vestiu-vos»)'],
          ]
        }
      },
      {
        title: 'La regla dels plurals',
        icon: '📋',
        rules: [
          { label: 'Conserven l\'accent en plural si el plural coincideix amb el del mot sense accent', example: 'béns, déus, pèls, quès, sís, sòls' },
          { label: 'NO el conserven quan els plurals ja es distingeixen sols', example: 'mans, mons, mesos, usos' },
        ]
      }
    ]
  },

  'Els diacrítics que han caigut': {
    level: 'iec',
    icon: '✂️',
    subtitle: "Mots que fins al 2016 duien accent diacrític i ara s'escriuen sense: el reflex antic ara és falta",
    sections: [
      {
        title: 'El canvi',
        icon: '📌',
        body: `<p>Tot mot que no sigui a la llista dels quinze <strong>ha perdut l'accent diacrític</strong>, tingui el significat que tingui. Escriure «*sóc», «*dóna» o «*vés» és, des del 2017, una falta d'ortografia — encara que durant dècades fos obligatori.</p>
               <p>El context desfà l'ambigüitat: «Soc de Reus», «Em dona la mà», «Ves a comprar pa».</p>`
      },
      {
        title: 'Parells abans → ara més freqüents',
        icon: '📊',
        table: {
          headers: ['Abans (fins 2016)', 'Ara', 'Convivia amb...'],
          rows: [
            ['sóc (verb ser)', 'soc', 'soc (tros de soca; esclop)'],
            ['dóna, dónes (verb donar)', 'dona, dones', 'dona (persona)'],
            ['véns, vénen (verb venir)', 'vens, venen', 'vens, venen (verb vendre)'],
            ['vés (imperatiu d\'anar)', 'ves', 'ves (de veure\'s)'],
            ['nét, néta (fill del fill)', 'net, neta', 'net (polit)'],
            ['ós (animal)', 'os', 'os (de l\'esquelet)'],
            ['móra (fruita)', 'mora', 'mora (magribina)'],
            ['bóta (recipient de vi)', 'bota', 'bota (calçat)'],
            ['mòlt (participi de moldre)', 'molt', 'molt (quantitatiu)'],
            ['fóra (condicional de ser)', 'fora', 'fora (adverbi)'],
            ['séc (plec)', 'sec', 'sec (eixut; verb seure)'],
            ['féu (passat de fer)', 'feu', 'feu (domini feudal; present de fer)'],
          ]
        }
      },
      {
        title: 'Compostos i derivats: mai amb diacrític',
        icon: '📋',
        rules: [
          { label: 'Els compostos aglutinats i els derivats dels quinze mots s\'escriuen sense accent', example: 'adeu, adeu-siau, marededeu, rodamon, a contrapel, repel, entresol, subsol' },
          { label: 'PERÒ els compostos amb guionet el mantenen, perquè cada component conserva la seva grafia', example: 'déu-n\'hi-do, cotó-en-pèl, mà-llarg, pèl-roig, més-dient' },
        ]
      }
    ]
  },

  'Guionets als compostos': {
    level: 'iec',
    icon: '🔗',
    subtitle: 'Quan els mots compostos porten guionet, quan s\'aglutinen i quan van separats',
    sections: [
      {
        title: 'Els casos amb guionet (OIEC § 4.3.2.2)',
        icon: '📊',
        table: {
          headers: ['Cas', 'Exemples'],
          rows: [
            ['Numerals: desena-unitat i unitat-cents', 'vint-i-quatre, seixanta-dos, tres-cents'],
            ['Punts cardinals com a primer element', 'nord-americà, sud-coreà, nord-est'],
            ['Reduplicatius i onomatopeies', 'ping-pong, zig-zag, xano-xano, poti-poti'],
            ['Vocal final + r-, s-, x- inicial', 'gira-sol, busca-raons, cul-de-sac, Poble-sec'],
            ['Primer element amb accent gràfic', 'mà-llarg, ciència-ficció, déu-n\'hi-do'],
            ['Noms propis compostos', 'Josep-Lluís, Castella-la Manxa'],
            ['Noms juxtaposats que complementen', 'vol Barcelona-València, diccionari català-castellà'],
          ]
        }
      },
      {
        title: 'La trampa dels derivats',
        icon: '⚠️',
        body: `<p>Els <strong>derivats</strong> dels compostos amb guionet <strong>perden el guionet</strong>: <em>ping-pong</em> però <em>pingponguista</em>; <em>zig-zag</em> però <em>zigzaguejar</em>; <em>cinc-cents</em> però <em>cinccentista</em>.</p>
               <p>Excepció: els derivats dels punts cardinals i dels compostos amb r/s/x el <strong>mantenen</strong>: <em>sud-americanització, poca-soltada</em>.</p>`
      },
      {
        title: 'Novetats del 2016 en aquest camp',
        icon: '🆕',
        rules: [
          { label: 'déu-n\'hi-do i cotó-en-pèl: abans s\'escrivien sense guionets', example: 'Ara: «Déu-n\'hi-do, quin sopar!»' },
          { label: 'Castella-la Manxa: abans s\'escrivia amb espais', example: 'Ara el guionet uneix «Castella» i «la Manxa»' },
        ]
      }
    ]
  },

  'Prefixos: junt o separat': {
    level: 'iec',
    icon: '🧩',
    subtitle: 'La regla general és aglutinar; el guionet davant majúscules va desaparèixer el 2021',
    sections: [
      {
        title: 'Regla general: tot junt',
        icon: '📌',
        body: `<p>Els mots amb prefix s'escriuen <strong>aglutinats</strong>, sense guionet: <em>exalcalde, vicepresidenta, contraespionatge, ultraconservador, arximilionari</em>. També amb dos prefixos: <em>exvicepresident</em>.</p>
               <p>La erra no es dobla (<em>antiràbic, extraradi, infraroig, vicerector</em>), excepte amb els prefixos <em>a-</em>, <em>cor-</em> i <em>ir-</em> (<em>arrítmia, corresponsable, irreal</em>) i el cas d'<strong>erradicar</strong> — que abans s'escrivia <em>eradicar</em>.</p>`
      },
      {
        title: 'El canvi del 2021: fora guionets davant majúscules',
        icon: '🆕',
        table: {
          headers: ['Fins al 2021 (OIEC impresa)', 'Des del 2021 (vigent)'],
          rows: [
            ['ex-URSS, ex-Iugoslàvia', 'ex URSS, ex Iugoslàvia'],
            ['manifestació anti-OTAN', 'manifestació anti OTAN'],
            ['selecció sub-21, pel·lícula súper-8', 'selecció sub 21, pel·lícula súper 8'],
            ['ex-director general', 'exdirector general (aglutinat: «exdirector» existeix)'],
            ['vice-primer ministre', 'vice primer ministre (separat: «*viceprimer» no existeix)'],
            ['actitud anti-nord-americana', 'actitud anti nord-americana (davant de mot amb guionet)'],
          ]
        }
      },
      {
        title: 'Junt o separat? El truc del nucli',
        icon: '📋',
        rules: [
          { label: 'Si el prefix + primer mot ja és una paraula (el prefix afecta el nucli), s\'aglutina', example: 'exministre de l\'Interior, vicepresidenta primera, subdirectora general' },
          { label: 'Si el prefix afecta tot un sintagma fet (i el prefix + primer mot no és cap paraula), va separat', example: 'ex alt càrrec, ex número dos, vice primera ministra (no existeix *viceprimera)' },
          { label: 'Novetat del novembre del 2025: encara que el sintagma no sigui fixat, si el primer mot no n\'és el nucli, el prefix se\'n separa', example: 'un producte anti males olors, la ruta està mega ben senyalitzada, trigarem súper poca estona' },
          { label: '«no-» amb guionet només en conceptes lexicalitzats', example: 'la no-violència, el no-res, art no-figuratiu — però: organització no governamental, els no fumadors' },
        ]
      }
    ]
  },

  "L'ortografia dels pronoms febles": {
    level: 'iec',
    icon: '✒️',
    subtitle: "L'IEC va publicar l'abril del 2024 el primer apartat ortogràfic complet dels pronoms febles",
    sections: [
      {
        title: 'Què va passar el 2024?',
        icon: '📌',
        body: `<p>Compte: aquí <strong>no s'ha canviat cap grafia</strong>. El que va fer l'IEC l'abril del 2024 és publicar un apartat nou de l'<em>Ortografia catalana</em> (§ 4.3, amb dos quadres) que <strong>fixa per primera vegada per escrit</strong> com s'escriuen els pronoms febles i les seves combinacions.</p>
               <p>Fins ara, molts d'aquests dubtes es resolien per tradició escolar o per manuals d'estil, i cadascú ho feia com podia. Ara hi ha una resposta oficial.</p>`
      },
      {
        title: 'Les quatre formes de cada pronom',
        icon: '📊',
        table: {
          headers: ['Forma', 'Quan', 'Exemples'],
          rows: [
            ['Reforçada (em, et, el, es, en)', 'Davant de verb començat per consonant', 'em treu, el rebien, es veu, en comprem'],
            ['Elidida (m\', t\', l\', s\', n\')', 'Davant de verb començat per vocal', "m'agrada, t'entén, s'asseu, n'agafen"],
            ['Plena (me, te, lo, se, ne, nos, vos)', 'Darrere de verb acabat en consonant o -u semivocàlica', 'saludar-me, vesteix-te, mou-te, perdoneu-lo'],
            ['Reduïda (\'m, \'t, \'l, \'ns, \'ls, \'s, \'n)', 'Darrere de verb acabat en vocal (que no sigui -u de diftong)', "mira'm, renta't, talla'l, perdre's"],
          ]
        }
      },
      {
        title: "La regla d'or: l'apòstrof, tan a la dreta com es pugui",
        icon: '📋',
        body: `<p>Quan l'apòstrof podria anar teòricament en més d'un lloc, <strong>va sempre el més a la dreta possible</strong>: <em>me'l donarà</em> (no *m'el donarà), <em>te l'obre</em> (no *t'el obre ni *te'l obre), <em>se n'adona</em> (no *se'n adona ni *s'en adona).</p>
               <p><strong>Una sola excepció:</strong> la combinació <em>el</em> + <em>en</em> s'escriu <strong>l'en</strong> (<em>l'en treu, excloeu-l'en</em>), perquè si l'apòstrof anés a la dreta sortiria *le'n, i <em>le</em> no existeix com a pronom. Ara bé, davant de verb començat per vocal torna la regla general: <em>el n'exclouen</em>.</p>`
      },
      {
        title: 'Els paranys més habituals',
        icon: '⚠️',
        rules: [
          { bad: "*mou't, *compreu-me-l'a", good: 'mou-te, compreu-me-la (verb acabat en -u de diftong: guionet, mai apòstrof)' },
          { bad: "*l'ignoren, *l'uneix", good: 'la ignoren, la uneix (la no s\'apostrofa davant i/u àtones, com l\'article)' },
          { bad: "*l'hi diu (registre formal)", good: 'la hi diu, cedim-la-hi (la + hi: es manté la vocal)' },
          { bad: "*s'us coneix", good: 'se us coneix (davant de us, es fa se)' },
        ]
      },
      {
        title: 'Registre: el col·loquial ara té grafia',
        icon: '🆕',
        body: `<p>La novetat més cridanera: l'IEC <strong>sanciona per escrit formes col·loquials</strong> per als textos que reprodueixen la llengua parlada (diàlegs, teatre, novel·la), tot i que s'eviten en registre formal.</p>
               <p><em>anem's-en</em> (per «anem-nos-en»), <em>mireu's-el</em> (per «mireu-vos-el»), <em>feu's-ho</em> (per «feu-vos-ho»); i els imperatius <em>digue'm, estigue't quiet, tingue'n cura</em> (per «digues-me, estigues-te, tingues-ne»).</p>`
      }
    ]
  },

  'Mites i confusions': {
    level: 'iec',
    icon: '🕵️',
    subtitle: 'El que la gent creu que va canviar (i no), i el que va canviar de debò sense que ningú se n\'adonés',
    sections: [
      {
        title: 'Mite 1: «Ara puc posar el diacrític si vull»',
        icon: '❌',
        body: `<p>Fals en prosa normal, però no per la raó que sembla. El que obre la porta a l'<strong>ús discrecional</strong> no és el tipus de text, sinó l'<strong>ambigüitat que el context no resol</strong>: aleshores un parell homògraf de fora de la llista pot dur accent. L'IEC en dona dos exemples, tots dos d'accents caiguts: «Troben uns <strong>óssos</strong> a Tavascan» i «Cafè <strong>mòlt</strong> natural». Passa sobretot en enunciats aïllats —titulars, etiquetes— i també en transcripcions paleogràfiques, dialectals o metalingüístiques. En un text corrent, «*Li dóna les claus» continua sent falta: el context ja hi diu que és el verb.</p>`
      },
      {
        title: 'Mite 2: «Els topònims també l\'han perdut»',
        icon: '❌',
        body: `<p>Fals: per les implicacions legals dels noms de lloc, els <strong>topònims conserven el diacrític</strong> encara que el mot no sigui a la llista: <em>Móra d'Ebre, Cóll, Jóc, el Camp de la Bóta, el clot de l'Ós</em>.</p>`
      },
      {
        title: 'Mite 3: «El 2016 va canviar l\'accentuació general»',
        icon: '❌',
        body: `<p>Fals: les <strong>regles generals d'accentuació no es van tocar</strong>. Els canvis d'accents van ser la llista de diacrítics i tres casos menors (la u darrere g com a <em>gúa</em>, formes balears i formes valencianes amb accent agut).</p>`
      },
      {
        title: 'Canvis reals que van passar desapercebuts (DIEC2)',
        icon: '📊',
        table: {
          headers: ['Ara', 'Abans'],
          rows: [
            ['hàndicap', 'handicap (a l\'anglesa)'],
            ['viking', 'víking'],
            ['zigurat', 'ziggurat'],
            ['alter ego (llatinisme, sense accents)', 'àlter ego'],
            ['kan, agakan', 'khan, aga khan'],
            ['maharajà', 'maharaja'],
          ]
        }
      }
    ]
  },

  'La e epentètica': {
    level: 'iec',
    icon: '➕',
    subtitle: 'Fabra no havia fixat res, i s\'escrivia de dues maneres: la reforma va decidir quan hi va la e',
    sections: [
      {
        title: 'D\'on ve el dubte',
        icon: '📌',
        body: `<p>Quan un mot compost o prefixat té un segon element que comença per <strong>s + consonant</strong>, hi ha d'anar una <strong>e</strong> al davant? Fabra no ho havia fixat, i durant dècades es va escriure de les dues maneres: <em>*polisportiu</em> i <em>poliesportiu</em>, <em>*microstructura</em> i <em>microestructura</em>.</p>
               <p>L'<strong>Ortografia catalana</strong> del 2016 ho resol i és un dels sis canvis que l'IEC destaca com a significatius, tot i que va passar molt més desapercebut que el dels diacrítics.</p>`
      },
      {
        title: 'La regla: el segon element existeix en català?',
        icon: '🔑',
        body: `<p>La pregunta que ho decideix tot: <strong>el segon element és un mot català que comença per e?</strong></p>
               <p>Si ho és, la e <strong>no es perd mai</strong>: <em>escola</em> → <em>autoescola</em>; <em>esportiu</em> → <em>poliesportiu</em>; <em>estructura</em> → <em>infraestructura</em>; <em>espatlles</em> → <em>guardaespatlles</em>; <em>esquelet</em> → <em>endoesquelet</em>, <em>exoesquelet</em>.</p>
               <p>Si no ho és —si el segon element és un radical culte que tot sol no vol dir res—, no hi va cap e: <em>microscopi</em> (no existeix <em>*escopi</em>), <em>batiscaf</em> (<em>*escaf</em>), <em>isòsceles</em> (<em>*esceles</em>), <em>Iugoslàvia</em> (<em>*Eslàvia</em>).</p>`
      },
      {
        title: 'Tres paranys',
        icon: '⚠️',
        rules: [
          { label: 'L\'accent al primer element: llavors la e no hi apareix, encara que el mot existeixi', example: 'aeròstat (cf. estat), megàspora (cf. espora), hipòstil (cf. estil), antístrofa (cf. estrofa)' },
          { label: 'El significat no coincideix amb el del mot independent', example: 'atmosfera, biosfera (cf. esfera); substrat, superstrat (cf. estrat); gimnosperma (cf. esperma)' },
          { label: 'Compostos antics amb tradició gràfica ja consolidada', example: 'restablir (cf. establir), prescriure, subscriure, manuscrit (cf. escriure, escrit), contrastar (cf. estar), transpirar, Txecoslovàquia' },
        ]
      },
      {
        title: 'Amb e i sense e',
        icon: '📋',
        table: {
          headers: ['Amb e', 'Sense e'],
          rows: [
            ['autoescola, autoestop, poliesportiu', 'microscopi, batiscaf, circumspecte'],
            ['infraestructura, superestructura', 'atmosfera, biosfera, estratosfera'],
            ['reestructurar, reescriure, preescolar', 'restablir, prescriure, subscriure'],
            ['guardaespatlles, barbaespès, alaestès', 'manuscrit, mecanoscrit, infrascrit'],
            ['endoesquelet, exoesquelet, termoestable', 'aeròstat, megàspora, hipòstil'],
          ]
        }
      }
    ]
  },

  'La dièresi que va caure': {
    level: 'iec',
    icon: '📐',
    subtitle: 'La reforma va suprimir la dièresi dels derivats cultes en -al: ara és «helicoidal», no «*helicoïdal»',
    sections: [
      {
        title: 'Què va passar el 2016',
        icon: '📌',
        body: `<p>És el sisè dels canvis que l'IEC destaca com a significatius, i el que menys s'ha comentat. La <strong>dièresi es va suprimir en els derivats cultes acabats en -al</strong>, d'acord amb la pronúncia general: on abans s'escrivia <em>*helicoïdal</em> o <em>*trapezoïdal</em>, ara s'escriu <strong>helicoidal</strong> i <strong>trapezoidal</strong>.</p>
               <p>La supressió no és total: hi ha una condició, i és la que ho decideix tot.</p>`
      },
      {
        title: 'La regla: mira el mot primitiu',
        icon: '🔑',
        body: `<p>La dièresi cau <strong>només si el mot primitiu no en duu</strong>. Dit d'una altra manera: si al mot d'origen la <em>i</em> ja forma un diftong, el derivat en -al se'l queda i no cal marcar res.</p>
               <p><em>trapezoide</em> → <strong>trapezoidal</strong> · <em>helicoide</em> → <strong>helicoidal</strong> · <em>col·loide</em> → <strong>col·loidal</strong> · <em>romboide</em> → <strong>romboidal</strong> · <em>esferoide</em> → <strong>esferoidal</strong> · <em>laic</em> → <strong>laical</strong> · <em>fluid</em> → <strong>fluidal</strong> · <em>coit</em> → <strong>coital</strong>.</p>
               <p>Però si el primitiu ja porta la dièresi o l'accent —perquè la <em>i</em> hi fa síl·laba tota sola—, el derivat la manté: <em>veí</em> → <strong>veïnal</strong> · <em>proïsme</em> → <strong>proïsmal</strong>.</p>`
      },
      {
        title: 'Compte: només afecta el sufix -al',
        icon: '⚠️',
        body: `<p>Els altres sufixos cultes <strong>continuen duent la dièresi</strong>, perquè hi desfan el diftong del primitiu. El mateix mot pot donar les dues coses:</p>
               <p><em>fluid</em> → <strong>fluidal</strong> (-al, sense) però <strong>fluïditat</strong>, <strong>fluïdesa</strong>, <strong>fluïditzar</strong> (amb).<br>
               <em>laic</em> → <strong>laical</strong> (-al, sense) però <strong>laïcisme</strong>, <strong>laïcat</strong>, <strong>laïcitzar</strong> (amb).</p>
               <p>I igualment: <em>arcaic</em> → <strong>arcaïtzant</strong>, <em>heroic</em> → <strong>heroïcitat</strong>, <em>estoic</em> → <strong>estoïcisme</strong>, <em>judaic</em> → <strong>judaïtzar</strong>, <em>mosaic</em> → <strong>mosaïcista</strong>, <em>druida</em> → <strong>druïdisme</strong>, <em>tiroide</em> → <strong>atiroïdisme</strong>.</p>`
      },
      {
        title: 'El mateix primitiu, dos resultats',
        icon: '📋',
        table: {
          headers: ['Primitiu', 'Amb -al (sense dièresi)', 'Altres sufixos (amb dièresi)'],
          rows: [
            ['fluid', 'fluidal', 'fluïditat, fluïdesa, fluïditzar'],
            ['laic', 'laical', 'laïcisme, laïcat, laïcitzar'],
            ['heroic', '—', 'heroïcitat'],
            ['veí (ja duu accent)', 'veïnal', '—'],
            ['proïsme (ja duu dièresi)', 'proïsmal', '—'],
          ]
        }
      }
    ]
  },

};

// ── CÀPSULES ──
// Una càpsula és un tros d'una categoria amb un objectiu i una microteoria. Els exercicis
// nous de la sessió d'avui en surten en aquest ordre, i la microteoria surt plegada al
// primer exercici de cada càpsula. La pantalla del nivell ensenya la categoria (14/10).
const CAPSULES = [
  { id:'b1-passat-1', categoria:'Imperfet i perifràstic B1', titol:'Feia o vaig fer?',
    objectiu:'Distingir un costum del passat (imperfet) d\'un fet concret i acabat (perifràstic).',
    microteoria:'<p>Tots dos temps parlen del passat. La diferència és com presentes l\'acció.</p><ul><li><strong>Passat perifràstic</strong> (<em>vaig fer</em>): un fet concret, que comença i s\'acaba. <em>Dissabte vaig anar al mercat.</em></li><li><strong>Imperfet</strong> (<em>feia</em>): un costum, una cosa que es repetia. <em>Abans anava al mercat cada dissabte.</em></li></ul><p>Compte: <em>ahir</em> o <em>l\'any passat</em> diuen <strong>quan</strong> va passar, però no trien el temps. <em>L\'any passat vaig estudiar alemany</em> (un fet); <em>l\'any passat les classes començaven a les vuit</em> (un costum).</p>',
    exercicis:['b1-ip1','b1-ip2','b1-ip7','b1-ip8','b1-ip9'] },
  { id:'b1-passat-2', categoria:'Imperfet i perifràstic B1', titol:'Situa l\'acció',
    objectiu:'Distingir l\'acció que estava en marxa (imperfet) de la que passa enmig (perifràstic).',
    microteoria:'<p>Sovint expliquem una cosa que va passar <strong>mentre n\'hi havia una altra en marxa</strong>.</p><ul><li>L\'acció en marxa, que ja havia començat i encara no s\'havia acabat, va en <strong>imperfet</strong>.</li><li>L\'acció que passa enmig, en <strong>perifràstic</strong>.</li></ul><p><em>Feia les maletes quan va trucar la Clara.</em><br><em>Mentre parlàvem, va arribar el seu germà.</em></p><p>Pregunta\'t: és el fons de l\'escena, o el que passa enmig?</p>',
    exercicis:['b1-ip10','b1-ip11','b1-ip3','b1-ip12'] },
  { id:'b1-passat-3', categoria:'Imperfet i perifràstic B1', titol:'Combina els dos temps',
    objectiu:'En un relat, el perifràstic fa avançar la història i l\'imperfet descriu.',
    microteoria:'<p>En un relat, cada temps fa una feina.</p><ul><li>El <strong>perifràstic</strong> fa avançar la història, un fet darrere l\'altre: <em>Va obrir la porta, va encendre el llum i va seure.</em></li><li>L\'<strong>imperfet</strong> descriu l\'escena i com estaven les coses: <em>Feia fred i la casa estava a les fosques.</em></li></ul><p>Sovint, un estat (imperfet) explica un fet (perifràstic): <em>Tenia son, i per això se\'n va anar a dormir d\'hora.</em></p>',
    exercicis:['b1-ip6','b1-ip13','b1-ip14','b1-ip15'] },
  { id:'b1-passat-4', categoria:'Imperfet i perifràstic B1', titol:'Una història nova',
    objectiu:'Aplicar-ho tot en textos nous i més llargs.',
    microteoria:'<p>Ja tens les tres claus:</p><ul><li>Costum o fet concret?</li><li>Fons de l\'escena o el que passa enmig?</li><li>Descripció o fet que fa avançar la història?</li></ul><p>Ara les aplicaràs en històries noves. Llegeix-les senceres abans de triar: el temps verbal depèn del que passa al voltant.</p>',
    exercicis:['b1-ip5','b1-ip4','b1-ip16','b1-ip17'] },
];

/* ═══════════════════════════════════════════════════════════
   EXERCICIS (5+ per categoria)
═══════════════════════════════════════════════════════════ */
const DATA = {
  a1: [
    // ── SALUTACIONS ──
    { id:'a1-u01-01', type:'choice', level:'a1', category:'Salutacions',
      question:'Són les nou del matí. Entres a classe. Què dius?',
      options:['Bona nit!','Bon dia!','Fins demà!'],
      correct:1,
      variants:[
        { question:'Són les cinc de la tarda. Arribes a la biblioteca. Com saludes?', options:['Bona nit!','Bona tarda!','Fins demà!'], correct:1, theory:'A la tarda pots saludar amb «Bona tarda!».', example:'Bona tarda!' },
        { question:"És de nit i te'n vas a dormir. Què dius?", options:['Bon dia!','Bona tarda!','Bona nit!'], correct:2, theory:'«Bona nit!» també serveix per acomiadar-se abans de dormir.', example:'Bona nit!' },
      ],
      theory:'«Bon dia» és una salutació adequada al matí.',
      example:'Bon dia! Em dic Salma.' },

    { id:'a1-u01-02', type:'reading', level:'a1', category:'Salutacions',
      question:'Quan es tornaran a veure?',
      text:'Adeu, Lina. Fins demà!',
      audio:'a1/a1-u01-02-v1.mp3',
      options:['Avui','Demà','Ahir'],
      correct:1,
      theory:"«Fins demà» situa la pròxima trobada l'endemà.",
      example:'Adeu! Fins demà al matí.' },

    { id:'a1-u01-03', type:'choice', level:'a1', category:'Salutacions',
      question:"Algú t'obre la porta i vols agrair-li l'ajuda. Què dius?",
      options:['Gràcies!','Com et dius?','Bona nit!'],
      correct:0,
      variants:[
        { question:'Et deixen una cadira i vols agrair-ho. Què dius?', options:['Moltes gràcies!','On és?','Fins dilluns!'], correct:0, theory:'«Moltes gràcies!» expressa agraïment.', example:'Moltes gràcies!' },
        { question:"Una persona t'indica on és el carrer. Com li ho agraeixes?", options:['Quants anys tens?',"Gràcies per l'ajuda!",'No ho entenc.'], correct:1, theory:'Agraïm una ajuda amb «Gràcies!».', example:"Gràcies per l'ajuda!" },
      ],
      theory:'«Gràcies» expressa agraïment.',
      example:"Moltes gràcies per l'ajuda." },

    { id:'a1-u01-04', type:'choice', level:'a1', category:'Salutacions',
      question:"Algú et diu «Gràcies». Quina resposta correspon a l'agraïment?",
      options:['Quants anys tens?','A la tarda.','De res.'],
      correct:2,
      variants:[
        { question:'Has deixat un llapis a una persona i et dona les gràcies. Què respons?', options:['A les dues.','De res!','Soc de Reus.'], correct:1, theory:'«De res!» respon a un agraïment.', example:'De res!' },
        { question:'—Moltes gràcies pel llibre! —___', options:['Quin dia és?','Tinc set.','De res!'], correct:2, theory:'Pots respondre «De res!» quan et donen les gràcies.', example:'—Moltes gràcies pel llibre! —De res!' },
      ],
      theory:'«De res» és una resposta habitual a un agraïment.',
      example:'—Gràcies pel full. —De res.' },

    { id:'a1-u01-05', type:'choice', level:'a1', category:'Salutacions',
      question:'Et pregunten «Com estàs?». Quina resposta parla de com et trobes?',
      options:['Em dic Eva.','Bé, gràcies.','Visc a Vic.'],
      correct:1,
      variants:[
        { question:'Algú et pregunta com et trobes avui. Quina resposta és adequada?', options:['A Girona.','Em dic Jan.','No gaire bé.'], correct:2, theory:'«No gaire bé» explica com es troba una persona.', example:'No gaire bé.' },
        { question:'—Com estàs? —___', options:['Així així.','Demà al matí.',"Soc d'Olot."], correct:0, theory:'«Així així» indica que no et trobes del tot bé.', example:'—Com estàs? —Així així.' },
      ],
      theory:"La pregunta demana l'estat de la persona, no el nom o el lloc on viu.",
      example:'—Com estàs? —No gaire bé.' },

    { id:'a1-u01-06', type:'reading', level:'a1', category:'Salutacions',
      question:'Quina funció té «Adeu» en aquest missatge?',
      text:'Ens veurem demà al taller. Adeu!',
      audio:'a1/a1-u01-06-v1.mp3',
      options:['Saludar en arribar','Demanar ajuda','Acomiadar-se'],
      correct:2,
      theory:'«Adeu» tanca aquest missatge.',
      example:'Adeu, fins aviat!' },

    { id:'a1-u01-07', type:'listen', level:'a1', category:'Salutacions',
      question:'En quin moment del dia parlen?',
      text:'—Bona tarda, Pau! —Hola! Com estàs? —Bé, gràcies. I tu? —Molt bé. Fins dilluns! —Adeu, bon cap de setmana!',
      audio:'a1/a1-u01-07-v1.mp3',
      options:['A la tarda','Al matí','A la nit'],
      correct:0,
      theory:'«Bona tarda» és la salutació de la tarda; al matí, «Bon dia», i a la nit, «Bona nit».',
      example:'Bona tarda! Com estàs?',
      variants:[
        { question:'En quin moment del dia parlen?', text:"—Bona nit, Laia! Te'n vas a dormir? —Sí, estic molt cansada. Fins demà! —Fins demà!", audio:'a1/a1-u01-07-var1-v1.mp3', options:['A la nit','Al matí','A la tarda'], correct:0, theory:"«Bona nit» és la salutació de la nit o de quan algú se'n va a dormir.", example:'Bona nit! Fins demà.' },
      ] },

    { id:'a1-u01-08', type:'listen', level:'a1', category:'Salutacions',
      question:'Com està la Rita?',
      text:'Hola, Pau! Soc la Rita. Com estàs? Jo, no gaire bé: avui necessito descansar. Ens veiem dilluns. Bon cap de setmana!',
      audio:'a1/a1-u01-08-v1.mp3',
      options:['No gaire bé','Molt bé','Així així'],
      correct:0,
      theory:'«No gaire bé» és una de les tres respostes a «Com estàs?»; «necessito descansar» ho confirma.',
      example:'—Com estàs? —No gaire bé.',
      variants:[
        { question:'Com està en Jan?', text:'Hola, Laia! Soc en Jan. Com estàs? Jo, així així: avui tinc molta feina. Ens veiem dijous. Adeu!', audio:'a1/a1-u01-08-var1-v1.mp3', options:['Així així','Molt bé','No gaire bé'], correct:0, theory:'«Així així» és una de les tres respostes a «Com estàs?»; «tinc molta feina» ho explica.', example:'—Com estàs? —Així així.' },
      ] },

    { id:'a1-u01-09', type:'listen', level:'a1', category:'Salutacions',
      question:'Quan es tornaran a veure?',
      text:"—Adeu, Laia! Fins demà! —Demà no puc venir: treballo. Fins dijous! —Dijous? Jo dijous no vinc. Ens veiem divendres, doncs. —D'acord. Fins divendres!",
      audio:'a1/a1-u01-09-v1.mp3',
      options:['Divendres','Dijous','Demà'],
      correct:0,
      theory:'Ella no pot demà i ell no pot dijous: es veuen divendres («Fins divendres!»).',
      example:'—Fins demà! —Demà no puc. Fins divendres!' },

    // ── DEMANAR AJUDA ──
    { id:'a1-u02-01', type:'choice', level:'a1', category:'Demanar ajuda',
      question:'No has sentit bé el nom. Què demanes?',
      options:['Quants anys tens?','Pots repetir-ho?','On vius?'],
      correct:1,
      variants:[
        { question:"No has sentit quan és la cita. Què pots preguntar?", options:['Quants anys tens?',"Pots repetir l'hora?",'On és la cita, si us plau?'], correct:1, theory:'Pots demanar que et repeteixin la informació.', example:"Pots repetir l'hora?" },
        { question:"T'han dit un carrer, però no has entès el nom. Què demanes?", options:['Quant val?','Quina hora és, si us plau?','Ho pots tornar a dir?'], correct:2, theory:'«Ho pots tornar a dir?» demana una repetició.', example:'Ho pots tornar a dir?' },
      ],
      theory:'Demanar una repetició permet tornar a sentir la informació.',
      example:'Pots repetir el nom, si us plau?' },

    { id:'a1-u02-02', type:'choice', level:'a1', category:'Demanar ajuda',
      question:'La persona parla massa de pressa. Què li dius?',
      options:['Més de pressa, si us plau.','Bon profit.','Més a poc a poc, si us plau.'],
      correct:2,
      variants:[
        { question:"No entens l'explicació perquè és massa ràpida. Què demanes?", options:['Pots tancar la finestra, si us plau?','On és el forn?','Pots parlar més a poc a poc?'], correct:2, theory:'«Més a poc a poc» demana que parlin més lentament.', example:'Pots parlar més a poc a poc?' },
        { question:'Vols que una persona redueixi el ritme quan parla. Què li dius?', options:['Més a poc a poc, si us plau.','Més de pressa, si us plau.','Fins demà, gràcies.'], correct:0, theory:'Per demanar un ritme més lent diem «més a poc a poc».', example:'Més a poc a poc, si us plau.' },
      ],
      theory:'«A poc a poc» demana un ritme més lent.',
      example:'Parla més a poc a poc, si us plau.' },

    { id:'a1-u02-03', type:'reorder', level:'a1', category:'Demanar ajuda',
      question:'Ordena la frase per indicar que no comprens una informació.',
      parts:['ho','No','entenc.'],
      correct:[1,0,2],
      theory:'«No ho entenc» es pot aprendre com una expressió sencera.',
      example:'No ho entenc. Pots repetir-ho?' },

    { id:'a1-u02-04', type:'choice', level:'a1', category:'Demanar ajuda',
      question:'Algú lletreja «ela, i, ena, a». Quin nom diu?',
      options:['Lina','Nila','Lia'],
      correct:0,
      variants:[
        { question:'Algú lletreja «ena, i, ela». Quin nom diu?', options:['Lina','Nil','Lia'], correct:1, theory:'Les lletres N-I-L formen «Nil».', example:'Nil' },
        { question:'Algú lletreja «o, ena, a». Quin nom diu?', options:['Noa','Anna','Ona'], correct:2, theory:'Les lletres O-N-A formen «Ona».', example:'Ona' },
      ],
      theory:'Les lletres L-I-N-A formen «Lina».',
      example:'«Ona» es lletreja «o, ena, a».' },

    { id:'a1-u02-05', type:'choice', level:'a1', category:'Demanar ajuda',
      question:'Veus una paraula nova i vols saber-ne el significat. Què preguntes?',
      options:['A quina hora és?','Què vol dir?','Quant val?'],
      correct:1,
      variants:[
        { question:'Llegeixes «obert», però no saps què significa. Què preguntes?', options:["Com s'escriu «obert»?",'Quina hora és?','Què vol dir «obert»?'], correct:2, theory:'«Què vol dir…?» demana el significat.', example:'Què vol dir «obert»?' },
        { question:'Vols saber el significat de «demà». Quina pregunta fas?', options:['Què vol dir «demà»?','On vius?',"Com s'escriu «demà»?"], correct:0, theory:'Per saber el significat pots preguntar «Què vol dir…?».', example:'Què vol dir «demà»?' },
      ],
      theory:'«Què vol dir?» demana el significat.',
      example:'Què vol dir «tancat»?' },

    { id:'a1-u02-06', type:'choice', level:'a1', category:'Demanar ajuda',
      question:"L'exercici diu «Tria una resposta». Què has de fer?",
      options:['Llegir totes les lletres en veu alta','Escriure tres noms','Escollir una opció'],
      correct:2,
      variants:[
        { question:"L'exercici diu «Completa la frase». Què has de fer?", options:['Escriure el que falta',"Canviar l'ordre de totes les paraules",'Escollir el color de la pantalla'], correct:0, theory:'«Completa» demana escriure el que falta.', example:'Escriure el que falta' },
        { question:"L'exercici diu «Ordena els fragments». Què has de fer?", options:['Escriure el teu nom','Posar-los en ordre','Triar una hora'], correct:1, theory:'«Ordena» demana posar els fragments en un ordre que tingui sentit.', example:'Posar-los en ordre' },
      ],
      theory:"«Tria» indica que has d'escollir entre opcions.",
      example:'Tria el dia que apareix al missatge.' },

    { id:'a1-u02-07', type:'listen', level:'a1', category:'Demanar ajuda',
      question:'Una persona no entén el nom. Què demana?',
      text:'—Hola! Em dic Nadia. —Perdona, no ho entenc. Pots repetir-ho, si us plau? —Sí, és clar. Em dic Nadia. —Ah, Nadia! Gràcies.',
      audio:'a1/a1-u02-07-v1.mp3',
      options:['Que repeteixi el nom','Que lletregi el nom','Que parli més a poc a poc'],
      correct:0,
      theory:'«Pots repetir-ho?» demana que tornin a dir el mateix. Lletrejar és dir les lletres una per una.',
      example:'Perdona, pots repetir-ho, si us plau?',
      variants:[
        { question:"Què demana l'home?", text:'—Perdona, com es diu això en català? —Paraigua. —Paraigua… Molt bé, gràcies!', audio:'a1/a1-u02-07-var1-v1.mp3', options:['Una paraula en català','Que repeteixi la paraula','Que parli més a poc a poc'], correct:0, theory:"«Com es diu això en català?» demana la paraula catalana d'una cosa.", example:'Com es diu això en català?' },
      ] },

    { id:'a1-u02-08', type:'listen', level:'a1', category:'Demanar ajuda',
      question:'Què demana primer?',
      text:'—Perdona, què vol dir «taller»? —És una classe pràctica. —Pots repetir-ho més a poc a poc, si us plau? —Sí: és… una classe… pràctica. —Ara ho entenc. Gràcies!',
      audio:'a1/a1-u02-08-v1.mp3',
      options:["El significat d'una paraula",'Que parli més a poc a poc',"Com s'escriu una paraula"],
      correct:0,
      theory:"«Què vol dir…?» demana el significat d'una paraula. Després demana «més a poc a poc».",
      example:'Perdona, què vol dir «taller»?',
      variants:[
        { question:'Què demana primer?', text:"—Perdona, pots parlar més a poc a poc, si us plau? —Sí, és clar. La classe… és… a la sala quatre. —Gràcies. I com s'escriu «sala»? —Essa, a, ela, a.", audio:'a1/a1-u02-08-var1-v1.mp3', options:['Que parli més a poc a poc',"Com s'escriu una paraula","El significat d'una paraula"], correct:0, theory:"Primer demana «més a poc a poc»; després, com s'escriu «sala».", example:'Més a poc a poc, si us plau.' },
      ] },

    { id:'a1-u02-09', type:'listen', level:'a1', category:'Demanar ajuda',
      question:"Com s'escriu el cognom de la Marta?",
      text:"—Bon dia. Em dic Marta Vila. —Com s'escriu el cognom, si us plau? —Ve baixa, i, ela, a. —Molt bé. Gràcies!",
      audio:'a1/a1-u02-09-v1.mp3',
      options:['Vila','Bila','Villa'],
      correct:0,
      theory:'«Ve baixa, i, ela, a» és «Vila»: comença amb «v» i té una sola «l».',
      example:"—Com s'escriu? —Ve baixa, i, ela, a." },

    // ── PRESENTACIONS ──
    { id:'a1-u03-01', type:'choice', level:'a1', category:'Presentacions',
      question:'Et pregunten «Com et dius?». Quina resposta dona el nom?',
      options:['A Reus.','Em dic Nil.','A les vuit.'],
      correct:1,
      variants:[
        { question:'Et demanen el nom. Quina resposta correspon?', options:['Tinc vint anys.','Em dic Aina.','Visc a Vic.'], correct:1, theory:'«Em dic» serveix per presentar el nom.', example:'Em dic Aina.' },
        { question:'—Com et dius? —___', options:['Soc de Salt.','Parlo català.','Em dic Omar.'], correct:2, theory:'La pregunta demana el nom de la persona.', example:'—Com et dius? —Em dic Omar.' },
      ],
      theory:'«Em dic» introdueix el nom de qui parla.',
      example:'Em dic Bruna.' },

    { id:'a1-u03-02', type:'fill', level:'a1', category:'Presentacions',
      question:'Completa amb la forma de «viure» que correspon a «jo».',
      sentence:'Jo ___ a Girona.',
      answers:['visc'],
      variants:[
        { question:'Completa amb «viure» en present.', sentence:'Tu ___ a Reus.', answers:['vius'], theory:'Amb «tu» diem «vius».', example:'Tu vius a Reus.' },
        { question:'Completa amb «viure» en present.', sentence:'La Mei ___ a Salt.', answers:['viu'], theory:'Amb «la Mei» diem «viu».', example:'La Mei viu a Salt.' },
      ],
      theory:'La primera persona del present de «viure» és «visc».',
      example:'Visc a Amposta.' },

    { id:'a1-u03-03', type:'reading', level:'a1', category:'Presentacions',
      question:'On viu la Mei?',
      text:'Em dic Mei. Soc de Vic i visc a Salt. Parlo xinès i català.',
      audio:'a1/a1-u03-03-v1.mp3',
      options:['A Salt','A Vic','A Reus'],
      correct:0,
      theory:'«Visc a Salt» dona la residència; «soc de Vic» dona la procedència.',
      example:'Soc de Reus, però visc a Valls.' },

    { id:'a1-u03-04', type:'fill', level:'a1', category:'Presentacions',
      question:'Completa amb una forma de «tenir».',
      sentence:'Jo ___ vint anys.',
      answers:['tinc'],
      variants:[
        { question:'Completa amb «tenir» en present.', sentence:'Tu ___ trenta anys.', answers:['tens'], theory:'Amb «tu» diem «tens».', example:'Tu tens trenta anys.' },
        { question:'Completa amb «tenir» en present.', sentence:'El Nil ___ vint anys.', answers:['té'], accentsEstrictes:['té'], theory:'Amb «el Nil» diem «té».', example:'El Nil té vint anys.' },
      ],
      theory:"L'edat s'expressa aquí amb «tenir»: «tinc vint anys».",
      example:'La seva germana té divuit anys.' },

    { id:'a1-u03-05', type:'choice', level:'a1', category:'Presentacions',
      question:'Expliques on vas néixer. Completa: «Soc ___ Amposta».',
      options:['a',"d'",'amb'],
      correct:1,
      variants:[
        { question:'Expliques on vas néixer. Completa: «Soc ___ Girona».', options:['a','amb','de'], correct:2, theory:'Diem «Soc de Girona» per indicar la procedència.', example:'Soc de Girona.' },
        { question:'Expliques on vas néixer. Completa: «Soc ___ Olot».', options:["d'",'a','amb'], correct:0, theory:"Davant d'«Olot» fem servir «d'»: «Soc d'Olot».", example:"Soc d'Olot." },
      ],
      theory:"Davant d'«Amposta», escrivim «d'» en aquesta expressió de procedència.",
      example:"Soc d'Olot." },

    { id:'a1-u03-06', type:'reading', level:'a1', category:'Presentacions',
      question:'Què cal copiar al camp «Cognoms»?',
      text:'Nom: Adil. Cognoms: Roca Soler. Edat: 24.',
      audio:'a1/a1-u03-06-v1.mp3',
      options:['Adil','24','Roca Soler'],
      correct:2,
      theory:'El nom i els cognoms ocupen camps diferents.',
      example:'Nom: Ona. Cognoms: Riera Mas.' },

    { id:'a1-u03-07', type:'listen', level:'a1', category:'Presentacions',
      question:"On viu l'Omar?",
      text:"—Hola! Com et dius? —Em dic Omar. —D'on ets, Omar? —Soc del Marroc. Ara visc a Lleida. —I quants anys tens? —Tinc vint anys.",
      audio:'a1/a1-u03-07-v1.mp3',
      options:['A Lleida','Al Marroc','A Reus'],
      correct:0,
      theory:"«Soc de» diu d'on ets; «visc a», on vius ara.",
      example:'Soc del Marroc i visc a Lleida.',
      variants:[
        { question:'On viu en Samir?', text:'—Hola! Com et dius? —Em dic Samir. Soc de Tunísia. La meva família viu a Lleida, i jo visc a Tarragona. —I parles català? —Sí, i també àrab i francès.', audio:'a1/a1-u03-07-var1-v1.mp3', options:['A Tarragona','A Tunísia','A Lleida'], correct:0, theory:"«Visc a Tarragona»: «soc de» diu d'on és; «visc a», on viu.", example:'Soc de Tunísia, però visc a Tarragona.' },
      ] },

    { id:'a1-u03-08', type:'listen', level:'a1', category:'Presentacions',
      question:'Quants anys té en Karim?',
      text:'Hola, bon dia. Em dic Karim Soler. Tinc trenta anys. Soc de Girona, però ara visc a Reus. Parlo àrab, català i castellà. Treballo de cuiner.',
      audio:'a1/a1-u03-08-v1.mp3',
      options:['Trenta','Tretze','Tres'],
      correct:0,
      theory:"L'edat es diu amb «tenir»: «tinc trenta anys». «Trenta» i «tretze» sonen semblants: escolta el final de la paraula.",
      example:'Tinc trenta anys.',
      variants:[
        { question:'Quants anys té la Laura?', text:'Hola, bon dia. Em dic Laura Pons. Tinc vint anys. Soc de Vic, però ara visc a Girona. El meu germà té dotze anys, i la meva germana, dos.', audio:'a1/a1-u03-08-var1-v1.mp3', options:['Vint','Dotze','Dos'], correct:0, theory:"«Tinc vint anys»: l'edat es diu amb «tenir». Dotze i dos són dels germans.", example:'Tinc vint anys.' },
      ] },

    { id:'a1-u03-09', type:'listen', level:'a1', category:'Presentacions',
      question:'Quina llengua parla només una mica?',
      text:'Us presento la meva companya de classe. Es diu Yuki. És del Japó, però viu a Vic. Parla japonès i anglès, i una mica de català.',
      audio:'a1/a1-u03-09-v1.mp3',
      options:['El català',"L'anglès",'El japonès'],
      correct:0,
      theory:'«Parla japonès i anglès, i una mica de català»: el català, només una mica.',
      example:'Parlo àrab i francès, i una mica de català.' },

    // ── PERSONES PROPERES ──
    { id:'a1-u04-01', type:'choice', level:'a1', category:'Persones properes',
      question:'Completa: «La meva germana és ___».',
      options:['petit','petita','petits'],
      correct:1,
      variants:[
        { question:'Completa: «El meu germà és ___».', options:['petita','petit','petites'], correct:1, theory:'Amb «el meu germà» fem servir «petit».', example:'El meu germà és petit.' },
        { question:'Completa: «Les meves germanes són ___».', options:['petit','petita','petites'], correct:2, theory:'Amb «les meves germanes» fem servir «petites».', example:'Les meves germanes són petites.' },
      ],
      theory:"L'adjectiu concorda amb «germana», en femení singular.",
      example:'La jaqueta és petita.' },

    { id:'a1-u04-02', type:'reading', level:'a1', category:'Persones properes',
      question:'Qui és la Berta respecte del Pol?',
      text:'La Rosa és la mare del Pol. La Berta és la germana del Pol.',
      audio:'a1/a1-u04-02-v1.mp3',
      options:['La mare','La germana','Una amiga'],
      correct:1,
      theory:'El text identifica la Berta com a germana del Pol.',
      example:"El Jan és el germà de l'Eva." },

    { id:'a1-u04-03', type:'fill', level:'a1', category:'Persones properes',
      question:"Escriu el plural d'«amiga».",
      sentence:'Una amiga; dues ___.',
      answers:['amigues'],
      variants:[
        { question:'Escriu el plural de «botiga».', sentence:'Una botiga; dues ___.', answers:['botigues'], theory:'El plural de «botiga» és «botigues».', example:'Una botiga; dues botigues.' },
        { question:'Escriu el plural de «germana».', sentence:'Una germana; dues ___.', answers:['germanes'], theory:'El plural de «germana» és «germanes».', example:'Una germana; dues germanes.' },
      ],
      theory:"El plural d'«amiga» és «amigues». La grafia canvia de g a gu davant d'e.",
      example:'Una botiga; dues botigues.' },

    { id:'a1-u04-04', type:'reading', level:'a1', category:'Persones properes',
      question:'Qui porta una camisa?',
      text:"L'Èric porta un jersei verd. La Joana porta una camisa blava.",
      audio:'a1/a1-u04-04-v1.mp3',
      options:['La Joana',"L'Èric",'Tots dos'],
      correct:0,
      theory:"La camisa correspon a la Joana; l'Èric porta un jersei.",
      example:'La Rita porta una jaqueta vermella.' },

    { id:'a1-u04-05', type:'fill', level:'a1', category:'Persones properes',
      question:'La bossa és teva i en parles tu. Completa amb el possessiu corresponent a «jo».',
      sentence:'És la ___ bossa.',
      answers:['meva','meua'],
      variants:[
        { question:'El llibre és teu i en parles tu. Completa amb la paraula que indica que et pertany.', sentence:'És el ___ llibre.', answers:['meu'], theory:"Quan parles d'un llibre que et pertany, dius «el meu llibre».", example:'És el meu llibre.' },
        { question:'Les bosses són teves i en parles tu. Completa amb la paraula que indica que et pertanyen.', sentence:'Són les ___ bosses.', answers:['meves','meues'], theory:'Pots dir «les meves bosses» o «les meues bosses».', example:'Són les meves bosses.' },
      ],
      theory:'El possessiu concorda amb «bossa». «Meva» i «meua» són variants vàlides.',
      example:'És el meu llibre.' },

    { id:'a1-u04-06', type:'choice', level:'a1', category:'Persones properes',
      question:'La bossa és al teu costat. Completa: «___ bossa».',
      options:['Aquests','Aquell','Aquesta'],
      correct:2,
      variants:[
        { question:'El llibre és al teu costat. Completa: «___ llibre».', options:['Aquest','Aquesta','Aquestes'], correct:0, theory:"«Aquest» acompanya «llibre» quan l'assenyalem a prop.", example:'Aquest llibre és meu.' },
        { question:'Les bosses són al teu costat. Completa: «___ bosses».', options:['Aquesta','Aquestes','Aquest'], correct:1, theory:'«Aquestes» acompanya el plural «bosses».', example:'Aquestes bosses són meves.' },
      ],
      theory:'«Aquesta» expressa proximitat i concorda amb «bossa».',
      example:'Aquest llibre és meu.' },

    { id:'a1-u04-07', type:'listen', level:'a1', category:'Persones properes',
      question:'Qui és en Biel?',
      text:'Mira, aquesta és la meva família. Aquest és el meu pare, en Jordi, i aquesta és la meva mare, la Carme. Aquest nen petit és el meu germà. Es diu Biel i té sis anys.',
      audio:'a1/a1-u04-07-v1.mp3',
      options:['El germà','El pare','Un amic'],
      correct:0,
      theory:'«El meu germà» és un fill dels meus pares. «Aquest» presenta algú que és a prop.',
      example:'Aquest és el meu germà. Es diu Biel.',
      variants:[
        { question:'Qui és la Rosa?', text:'Mira, aquesta és la meva família. Aquesta és la meva parella, la Marta. Aquest nen és el nostre fill, en Pol. I aquesta senyora és la seva àvia, la Rosa.', audio:'a1/a1-u04-07-var1-v1.mp3', options:["L'àvia del nen",'La parella','Una amiga'], correct:0, theory:"«Aquesta senyora és la seva àvia, la Rosa»: és l'àvia d'en Pol.", example:'Aquesta és la meva àvia.' },
      ] },

    { id:'a1-u04-08', type:'listen', level:'a1', category:'Persones properes',
      question:"Què porta l'amiga?",
      text:"Hola! Soc a l'estació i busco la meva amiga. Ella porta una jaqueta vermella. La seva parella porta un jersei verd, i el seu fill, una camisa blava.",
      audio:'a1/a1-u04-08-v1.mp3',
      options:['Una jaqueta vermella','Un jersei verd','Una camisa blava'],
      correct:0,
      theory:"Cada peça va amb una persona: l'amiga, «una jaqueta vermella»; la seva parella, «un jersei verd»; el seu fill, «una camisa blava».",
      example:'Ella porta una jaqueta vermella.',
      variants:[
        { question:'Què porta la germana?', text:'Hola! Soc a la porta del cinema. Jo porto un jersei verd. La meva germana porta una jaqueta negra, i el meu pare, una camisa blanca.', audio:'a1/a1-u04-08-var1-v1.mp3', options:['Una jaqueta negra','Un jersei verd','Una camisa blanca'], correct:0, theory:'«La meva germana porta una jaqueta negra.»', example:'Porto una jaqueta negra.' },
      ] },

    { id:'a1-u04-09', type:'listen', level:'a1', category:'Persones properes',
      question:'De qui és el jersei?',
      text:'—De qui és aquesta bossa? —És de la meva germana. —I aquell jersei gris? —Aquell és del meu pare. I les sabates negres són de la meva àvia.',
      audio:'a1/a1-u04-09-v1.mp3',
      options:['Del seu pare','De la seva germana','De la seva àvia'],
      correct:0,
      theory:'«Aquell jersei gris» és «del meu pare»: el jersei és del seu pare.',
      example:'Aquesta bossa és de la meva germana.' },

    // ── CASA I OBJECTES ──
    { id:'a1-u05-01', type:'choice', level:'a1', category:'Casa i objectes',
      question:'Quin espai de casa està destinat a preparar el menjar?',
      options:['La cuina','El bany','El dormitori'],
      correct:0,
      variants:[
        { question:'En quina habitació hi sol haver el llit per dormir?', options:['A la cuina','Al dormitori','Al bany'], correct:1, theory:"El dormitori és l'habitació destinada a dormir.", example:'Al dormitori' },
        { question:'En quin espai de casa hi ha habitualment la dutxa?', options:['Al menjador','Al dormitori','Al bany'], correct:2, theory:'La dutxa es troba habitualment al bany.', example:'Al bany' },
      ],
      theory:"La cuina és l'espai destinat a cuinar.",
      example:'A la cuina hi ha una nevera.' },

    { id:'a1-u05-02', type:'fill', level:'a1', category:'Casa i objectes',
      question:"Completa amb la forma de present d'«haver-hi».",
      sentence:'Al menjador ___ una taula.',
      answers:['hi ha'],
      variants:[
        { question:'Completa amb «haver-hi» en present.', sentence:'A la cuina ___ una nevera.', answers:['hi ha'], theory:'«Hi ha» presenta una cosa que trobem en un lloc.', example:'A la cuina hi ha una nevera.' },
        { question:'Completa amb «haver-hi» en present.', sentence:'Al dormitori ___ un llit.', answers:['hi ha'], theory:'Escrivim «hi ha» per indicar que trobem un llit en aquest lloc.', example:'Al dormitori hi ha un llit.' },
      ],
      theory:'«Hi ha» presenta una cosa que trobem en un lloc.',
      example:"A l'habitació hi ha un armari." },

    { id:'a1-u05-03', type:'reading', level:'a1', category:'Casa i objectes',
      question:'Què hi ha sota la taula?',
      text:'Les claus són damunt de la taula. La bossa és sota la taula.',
      audio:'a1/a1-u05-03-v1.mp3',
      options:['Les claus','La bossa','Una tassa'],
      correct:1,
      theory:'El text situa la bossa sota la taula.',
      example:'La capsa és sota el llit.' },

    { id:'a1-u05-04', type:'choice', level:'a1', category:'Casa i objectes',
      question:'Tria la forma escrita correcta.',
      options:['la armari','el armari',"l'armari"],
      correct:2,
      variants:[
        { question:'Tria la forma escrita correcta.', options:['la escola',"l'escola",'el escola'], correct:1, theory:"Escrivim «l'escola», amb apòstrof.", example:"l'escola" },
        { question:'Tria la forma escrita correcta.', options:['la habitació','el habitació',"l'habitació"], correct:2, theory:"Escrivim «l'habitació», amb apòstrof.", example:"l'habitació" },
      ],
      theory:"Amb «armari», l'article masculí s'apostrofa: «l'armari».",
      example:"L'armari és blanc." },

    { id:'a1-u05-05', type:'fill', level:'a1', category:'Casa i objectes',
      question:'Escriu el plural de «cadira».',
      sentence:'Hi ha dues ___.',
      answers:['cadires'],
      variants:[
        { question:'Escriu el plural de «taula».', sentence:'Al menjador hi ha dues ___.', answers:['taules'], theory:'El plural de «taula» és «taules».', example:'Al menjador hi ha dues taules.' },
        { question:'Escriu el plural de «llibre».', sentence:"A l'armari hi ha dos ___.", answers:['llibres'], theory:'El plural de «llibre» és «llibres».', example:"A l'armari hi ha dos llibres." },
      ],
      theory:'En «cadira», el plural canvia la terminació -a per -es.',
      example:'Una taula; dues taules.' },

    { id:'a1-u05-06', type:'choice', level:'a1', category:'Casa i objectes',
      question:'Completa: «Hi ha ___ taula i un sofà».',
      options:['una','un','uns'],
      correct:0,
      variants:[
        { question:'Completa: «Hi ha ___ armari al dormitori».', options:['un','una','unes'], correct:0, theory:'«Armari» va amb «un».', example:'Hi ha un armari al dormitori.' },
        { question:'Completa: «Hi ha ___ cadires al menjador».', options:['un','unes','una'], correct:1, theory:'«Cadires» és plural i va amb «unes».', example:'Hi ha unes cadires al menjador.' },
      ],
      theory:'«Taula» és un nom femení singular i aquí va amb «una».',
      example:'Hi ha una finestra.' },

    { id:'a1-u05-07', type:'listen', level:'a1', category:'Casa i objectes',
      question:'On és la llibreta?',
      text:"—On és la meva llibreta? —És al dormitori, damunt del llit. —No hi és. —Doncs mira dins de l'armari. —Ah, sí! És aquí. Gràcies!",
      audio:'a1/a1-u05-07-v1.mp3',
      options:["Dins de l'armari",'Damunt del llit','Sota la taula'],
      correct:0,
      theory:"En un diàleg, el lloc bo pot ser l'últim que es diu: «No hi és» descarta el primer.",
      example:"La llibreta és dins de l'armari.",
      variants:[
        { question:'On són les claus?', text:'—On són les meves claus? —Són a la cuina, dins de la bossa. —No hi són. —Doncs mira sota el sofà… No, espera: són damunt de la taula del menjador! —Ah, sí! Gràcies.', audio:'a1/a1-u05-07-var1-v1.mp3', options:['Damunt de la taula','Dins de la bossa','Sota el sofà'], correct:0, theory:'Al final les troba «damunt de la taula del menjador».', example:'Les claus són damunt de la taula.' },
      ] },

    { id:'a1-u05-08', type:'listen', level:'a1', category:'Casa i objectes',
      question:'On és el llibre?',
      text:'Hola! Soc a la feina. Les claus són dins de la bossa, i la bossa és damunt de la taula del menjador. El llibre és sota el llit, al dormitori.',
      audio:'a1/a1-u05-08-v1.mp3',
      options:['Sota el llit','Dins de la bossa','Damunt de la taula'],
      correct:0,
      theory:'«El llibre és sota el llit». Les claus són «dins de la bossa», i la bossa, «damunt de la taula».',
      example:'El llibre és sota el llit.',
      variants:[
        { question:'On és el bolígraf?', text:"Hola! Soc al tren. La meva llibreta és al dormitori, dins de l'armari. El bolígraf és al costat del llum, i el telèfon, damunt del sofà.", audio:'a1/a1-u05-08-var1-v1.mp3', options:['Al costat del llum',"Dins de l'armari",'Damunt del sofà'], correct:0, theory:'«El bolígraf és al costat del llum.»', example:'El bolígraf és al costat del llum.' },
      ] },

    { id:'a1-u05-09', type:'listen', level:'a1', category:'Casa i objectes',
      question:'Què hi ha al menjador?',
      text:'Es lloga un pis al centre. Té una cuina petita, un menjador amb un sofà gran i dos dormitoris. Al bany hi ha una dutxa. Al dormitori gran hi ha un llit i un armari.',
      audio:'a1/a1-u05-09-v1.mp3',
      options:['Un sofà','Una dutxa','Un armari'],
      correct:0,
      theory:'«Un menjador amb un sofà gran»: al menjador hi ha un sofà.',
      example:'Al bany hi ha una dutxa.' },

    // ── EL BARRI ──
    { id:'a1-u06-01', type:'choice', level:'a1', category:'El barri',
      question:'Necessites trobar el mercat. Què preguntes?',
      options:['Quant val el mercat?','Com et dius?','On és el mercat?'],
      correct:2,
      variants:[
        { question:'Busques la farmàcia. Què preguntes?', options:['Quant val la farmàcia?','On és la farmàcia?','Com estàs?'], correct:1, theory:'«On és…?» demana on es troba un lloc.', example:'On és la farmàcia?' },
        { question:'Necessites trobar la biblioteca. Quina pregunta fas?', options:['Com et dius?','Quan obre la biblioteca?','On és la biblioteca?'], correct:2, theory:'Per trobar un lloc podem preguntar «On és…?».', example:'On és la biblioteca?' },
      ],
      theory:"«On és…?» demana la ubicació d'un lloc concret.",
      example:'On és el centre cívic?' },

    { id:'a1-u06-02', type:'reading', level:'a1', category:'El barri',
      question:'Què hi ha al costat de la farmàcia?',
      text:"La farmàcia és al costat del forn. L'escola és davant del parc.",
      audio:'a1/a1-u06-02-v1.mp3',
      options:['El forn',"L'escola",'El parc'],
      correct:0,
      theory:'El text relaciona la farmàcia amb el forn.',
      example:"La biblioteca és al costat de l'escola." },

    { id:'a1-u06-03', type:'reading', level:'a1', category:'El barri',
      question:'Què has de fer quan arribis al forn?',
      text:"Per arribar a l'escola, continua recte fins al forn i gira a l'esquerra.",
      audio:'a1/a1-u06-03-v1.mp3',
      options:['Continuar recte','Girar a la dreta',"Girar a l'esquerra"],
      correct:2,
      theory:"La instrucció indica un gir a l'esquerra en arribar al forn.",
      example:'Continua recte fins a la plaça.' },

    { id:'a1-u06-04', type:'fill', level:'a1', category:'El barri',
      question:'Uneix «a» i «el» per completar la frase.',
      sentence:'Vaig ___ mercat.',
      answers:['al'],
      variants:[
        { question:'Uneix «a» i «els» per completar la frase.', sentence:'Vaig ___ tallers del barri.', answers:['als'], theory:"La combinació «a + els» s'escriu «als».", example:'Vaig als tallers del barri.' },
        { question:'Uneix «de» i «el» per completar la frase.', sentence:'La biblioteca és al costat ___ mercat.', answers:['del'], theory:"La combinació «de + el» s'escriu «del».", example:'La biblioteca és al costat del mercat.' },
      ],
      theory:"La combinació «a + el» s'escriu «al».",
      example:'Vaig al centre cívic.' },

    { id:'a1-u06-05', type:'reading', level:'a1', category:'El barri',
      question:'Què demana aquest avís?',
      text:'Avís: per a la inscripció al taller, cal portar el formulari.',
      audio:'a1/a1-u06-05-v1.mp3',
      options:['Un bitllet de tren','El formulari','Una jaqueta'],
      correct:1,
      theory:"L'avís diu que cal portar el formulari per inscriure's al taller.",
      example:'Per entrar al taller, cal mostrar la inscripció.' },

    { id:'a1-u06-06', type:'choice', level:'a1', category:'El barri',
      question:"L'oficina és al pis 3. Com ho diu el cartell?",
      options:['Primer pis','Segon pis','Tercer pis'],
      correct:2,
      variants:[
        { question:"L'aula és al pis 2. Com ho diu el cartell?", options:['Segon pis','Primer pis','Tercer pis'], correct:0, theory:'El pis número 2 és el segon pis.', example:'Segon pis' },
        { question:'El consultori és al pis 4. Com ho diu el cartell?', options:['Segon pis','Quart pis','Tercer pis'], correct:1, theory:'El pis número 4 és el quart pis.', example:'Quart pis' },
      ],
      theory:"L'ordinal de 3 en masculí és «tercer».",
      example:"L'aula és al quart pis." },

    { id:'a1-u06-07', type:'listen', level:'a1', category:'El barri',
      question:'On és la biblioteca?',
      text:"—Perdona, on és la biblioteca? —És a prop. Continua recte i gira a la dreta. La biblioteca és davant de l'estació. —Moltes gràcies! —De res.",
      audio:'a1/a1-u06-07-v1.mp3',
      options:["Davant de l'estació",'Al costat del forn','Davant del parc'],
      correct:0,
      theory:"«Davant de l'estació» diu on és el lloc; «continua recte» i «gira a la dreta» diuen com arribar-hi.",
      example:"La biblioteca és davant de l'estació.",
      variants:[
        { question:'Què hi ha al costat del mercat?', text:"—Perdona, on és el mercat? És a prop de la biblioteca? —No, la biblioteca és lluny. Gira a l'esquerra. El mercat és al costat de l'escola, i davant hi ha una plaça. —Moltes gràcies!", audio:'a1/a1-u06-07-var1-v1.mp3', options:["L'escola",'La biblioteca','La plaça'], correct:0, theory:"«El mercat és al costat de l'escola»; la plaça és davant.", example:"El mercat és al costat de l'escola." },
      ] },

    { id:'a1-u06-08', type:'listen', level:'a1', category:'El barri',
      question:'On és el taller de català?',
      text:'Atenció, si us plau. El taller de català és al tercer pis. La biblioteca és al segon pis. Per a la inscripció, cal pujar al primer pis. Gràcies.',
      audio:'a1/a1-u06-08-v1.mp3',
      options:['Al tercer pis','Al segon pis','Al primer pis'],
      correct:0,
      theory:'«El taller de català és al tercer pis». La biblioteca és al segon, i la inscripció, al primer.',
      example:'El taller és al tercer pis.',
      variants:[
        { question:'On és el taller de cuina?', text:"Atenció, si us plau. El taller de cuina és al primer pis, i el d'anglès, al quart pis. La sala d'exposicions és al segon pis. Gràcies.", audio:'a1/a1-u06-08-var1-v1.mp3', options:['Al primer pis','Al quart pis','Al segon pis'], correct:0, theory:'«El taller de cuina és al primer pis.»', example:'El taller és al primer pis.' },
      ] },

    { id:'a1-u06-09', type:'listen', level:'a1', category:'El barri',
      question:'Què hi ha davant de casa seva?',
      text:"Hola, Rita! Per venir a casa meva, baixa de l'autobús a la plaça. Gira a la dreta i continua recte. Casa meva és al costat del centre cívic, davant dels jardins.",
      audio:'a1/a1-u06-09-v1.mp3',
      options:['Els jardins','El centre cívic','La plaça'],
      correct:0,
      theory:'Casa seva és «davant dels jardins»; el centre cívic és al costat.',
      example:'El forn és davant dels jardins.' },

    // ── RUTINES ──
    { id:'a1-u07-01', type:'fill', level:'a1', category:'Rutines',
      question:'Completa amb «treballar» en present.',
      sentence:'Nosaltres ___ al matí.',
      answers:['treballem'],
      variants:[
        { question:'Completa amb «treballar» en present.', sentence:'Tu ___ a la tarda.', answers:['treballes'], theory:'Amb «tu» diem «treballes».', example:'Tu treballes a la tarda.' },
        { question:'Completa amb «treballar» en present.', sentence:'Elles ___ al matí.', answers:['treballen'], theory:'Amb «elles» diem «treballen».', example:'Elles treballen al matí.' },
      ],
      theory:'Amb «nosaltres», la forma del present és «treballem».',
      example:'Nosaltres estudiem a la tarda.' },

    { id:'a1-u07-02', type:'reading', level:'a1', category:'Rutines',
      question:'Quan estudia la Sara?',
      text:'La Sara treballa al matí i estudia a la tarda.',
      audio:'a1/a1-u07-02-v1.mp3',
      options:['Al matí','A la tarda','A la nit'],
      correct:1,
      theory:'«A la tarda» indica el moment en què estudia.',
      example:'Al matí camino; a la tarda llegeixo.' },

    { id:'a1-u07-03', type:'choice', level:'a1', category:'Rutines',
      question:'Completa: «La Sara ___ català cada dia».',
      options:['estudio','estudies','estudia'],
      correct:2,
      variants:[
        { question:'Completa: «Tu ___ català cada dia».', options:['estudies','estudia','estudiem'], correct:0, theory:'Amb «tu» diem «estudies».', example:'Tu estudies català cada dia.' },
        { question:'Completa: «Nosaltres ___ català al vespre».', options:['estudies','estudiem','estudia'], correct:1, theory:'Amb «nosaltres» diem «estudiem».', example:'Nosaltres estudiem català al vespre.' },
      ],
      theory:'La Sara correspon a «ella»: «estudia».',
      example:'El Karim treballa aquí.' },

    { id:'a1-u07-04', type:'fill', level:'a1', category:'Rutines',
      question:'Completa la frase sobre la teva rutina amb la paraula que falta.',
      sentence:'Jo ___ llevo a les set.',
      answers:['em'],
      variants:[
        { question:'Completa amb la paraula que falta.', sentence:'Tu ___ lleves a les vuit.', answers:['et'], theory:'Amb «tu» diem «et lleves».', example:'Tu et lleves a les vuit.' },
        { question:'Completa amb la paraula que falta.', sentence:'La Sara ___ lleva a les sis.', answers:['es'], theory:'Amb «la Sara» diem «es lleva».', example:'La Sara es lleva a les sis.' },
      ],
      theory:'La forma que practiquem és «em llevo».',
      example:'Em llevo i esmorzo.' },

    { id:'a1-u07-05', type:'choice', level:'a1', category:'Rutines',
      question:'Completa: «Jo ___ a classe cada dia».',
      options:['vaig','vas','va'],
      correct:0,
      variants:[
        { question:'Completa: «Tu ___ al mercat cada dissabte».', options:['vaig','va','vas'], correct:2, theory:'Amb «tu» diem «vas».', example:'Tu vas al mercat cada dissabte.' },
        { question:'Completa: «La Sara ___ a la biblioteca cada dia».', options:['va','vas','vaig'], correct:0, theory:'Amb «la Sara» diem «va».', example:'La Sara va a la biblioteca cada dia.' },
      ],
      theory:"La primera persona d'«anar» és «vaig».",
      example:'Vaig al centre cívic.' },

    { id:'a1-u07-06', type:'choice', level:'a1', category:'Rutines',
      question:'Avui tens el dia lliure. Quina frase és certa?',
      options:['Treballo avui.','No treballo avui.','Treballes avui?'],
      correct:1,
      variants:[
        { question:'Avui la Sara descansa tot el dia. Quina frase és certa?', options:['La Sara no estudia avui.','La Sara estudia avui.','La Sara treballa molt avui.'], correct:0, theory:"Posem «no» davant del verb per negar l'acció: «La Sara no estudia avui».", example:'Avui no treballo.' },
        { question:'Els diumenges et quedes a casa tot el dia. Quina frase és certa?', options:['Vaig a classe els diumenges.','No vaig a classe els diumenges.','Els diumenges vaig a la biblioteca.'], correct:1, theory:"«No vaig» nega l'acció d'anar-hi.", example:'No vaig a classe els diumenges.' },
      ],
      theory:"«No» davant del verb nega l'acció.",
      example:'No estudio diumenge.' },

    { id:'a1-u07-07', type:'listen', level:'a1', category:'Rutines',
      question:"Què fa l'Adil a la tarda?",
      text:'Em dic Adil. Cada dia em llevo a les set. Al matí treballo en un forn. Al migdia dino a casa. A la tarda vaig a classe de català i al vespre sopo amb la família.',
      audio:'a1/a1-u07-07-v1.mp3',
      options:['Va a classe de català','Treballa al forn','Sopa amb la família'],
      correct:0,
      theory:'Cada moment del dia va amb la seva acció: «a la tarda vaig a classe».',
      example:'A la tarda vaig a classe de català.',
      variants:[
        { question:'Què fa la Sara a la tarda?', text:'Em dic Sara. Cada dia em llevo a les sis. Al matí vaig a classe de català. Al migdia dino a la feina, i a la tarda treballo en una botiga. Al vespre, sopo amb la meva germana.', audio:'a1/a1-u07-07-var1-v1.mp3', options:['Treballa en una botiga','Va a classe de català','Sopa amb la seva germana'], correct:0, theory:'«A la tarda treballo en una botiga.» La classe és al matí.', example:'A la tarda treballo en una botiga.' },
      ] },

    { id:'a1-u07-08', type:'listen', level:'a1', category:'Rutines',
      question:'Quan treballa?',
      text:'—Treballes al matí? —No, al matí estudio. Treballo a la tarda, en un mercat. —I al vespre? —Al vespre faig esport. No treballo mai els diumenges.',
      audio:'a1/a1-u07-08-v2.mp3',
      options:['A la tarda','Al matí','Al vespre'],
      correct:0,
      theory:'«Treballo a la tarda». Al matí estudia i al vespre fa esport.',
      example:'Al matí estudio i a la tarda treballo.',
      variants:[
        { question:'Quan estudia?', text:'—Estudies a la tarda? —No, a la tarda treballo en un restaurant. Estudio al vespre, a casa. —I al matí? —Al matí dormo!', audio:'a1/a1-u07-08-var1-v1.mp3', options:['Al vespre','A la tarda','Al matí'], correct:0, theory:'«Estudio al vespre, a casa»; a la tarda treballa.', example:'Estudio al vespre.' },
      ] },

    { id:'a1-u07-09', type:'listen', level:'a1', category:'Rutines',
      question:'Què no fa mai el diumenge?',
      text:'—Què fas els caps de setmana? —Dissabte al matí camino amb una amiga. Sovint llegeixo al parc. I diumenge descanso: no cuino mai! Dino a casa de la meva mare.',
      audio:'a1/a1-u07-09-v1.mp3',
      options:['Cuinar','Caminar','Llegir'],
      correct:0,
      theory:'«Diumenge descanso: no cuino mai!» Dina a casa de la seva mare.',
      example:'Diumenge no cuino mai.' },

    // ── DIES I HORES ──
    { id:'a1-u08-01', type:'reading', level:'a1', category:'Dies i hores',
      question:'A quina hora obre dissabte?',
      text:'Biblioteca. Dissabte: de 10.00 a 13.00.',
      audio:'a1/a1-u08-01-v1.mp3',
      options:['A les nou','A les deu','A les tretze'],
      correct:1,
      theory:"L'hora inicial de l'horari és les deu.",
      example:'El centre obre de nou a dues.' },

    { id:'a1-u08-02', type:'choice', level:'a1', category:'Dies i hores',
      question:'Avui és dilluns. Quin dia serà demà?',
      options:['Diumenge','Dimecres','Dimarts'],
      correct:2,
      variants:[
        { question:'Avui és dijous. Quin dia serà demà?', options:['Dimecres','Dissabte','Divendres'], correct:2, theory:'Després de dijous ve divendres.', example:'Divendres' },
        { question:'Avui és diumenge. Quin dia serà demà?', options:['Dilluns','Dissabte','Dimarts'], correct:0, theory:'Després de diumenge ve dilluns.', example:'Dilluns' },
      ],
      theory:'El dia següent a dilluns és dimarts.',
      example:'Després de dijous ve divendres.' },

    { id:'a1-u08-03', type:'fill', level:'a1', category:'Dies i hores',
      question:'Escriu la paraula que falta per indicar a quina hora comença la classe.',
      sentence:'La classe comença ___ les nou.',
      answers:['a'],
      variants:[
        { question:"Escriu la paraula que falta per indicar l'hora de la cita.", sentence:'La cita és ___ les cinc.', answers:['a'], theory:"Diem «a les cinc» per indicar l'hora.", example:'La cita és a les cinc.' },
        { question:"Escriu la paraula que falta per indicar l'hora de sortida.", sentence:'El tren surt ___ les deu.', answers:['a'], theory:"Diem «a les deu» per indicar l'hora.", example:'El tren surt a les deu.' },
      ],
      theory:'«A les nou» indica a quina hora comença una activitat.',
      example:'La reunió comença a la una.' },

    { id:'a1-u08-04', type:'choice', level:'a1', category:'Dies i hores',
      question:'El rellotge marca les 09.30. Quina expressió correspon a aquesta hora?',
      options:['Dos quarts de deu','Dos quarts de nou','Un quart de deu'],
      correct:0,
      variants:[
        { question:'El rellotge marca les 09.15. Quina expressió correspon a aquesta hora?', options:['Un quart de nou','Un quart de deu','Dos quarts de deu'], correct:1, theory:'Les 09.15 són un quart de deu.', example:'Un quart de deu' },
        { question:'El rellotge marca les 09.45. Quina expressió correspon a aquesta hora?', options:['Tres quarts de nou','Dos quarts de deu','Tres quarts de deu'], correct:2, theory:'Les 09.45 són tres quarts de deu.', example:'Tres quarts de deu' },
      ],
      theory:"A les 09.30 han passat dos quarts de l'hora que acaba a les deu.",
      example:'09.15: un quart de deu.' },

    { id:'a1-u08-05', type:'reading', level:'a1', category:'Dies i hores',
      question:'Quina data hi correspon?',
      text:'La trobada és el 12 de novembre.',
      audio:'a1/a1-u08-05-v1.mp3',
      options:['12/10','12/11','11/12'],
      correct:1,
      theory:"Novembre és l'onzè mes: 12/11.",
      example:"El 4 d'abril es pot escriure 4/4." },

    { id:'a1-u08-06', type:'choice', level:'a1', category:'Dies i hores',
      question:'Completa: «La cita és ___ una».',
      options:['a les',"a l'",'a la'],
      correct:2,
      variants:[
        { question:'Completa: «El taller comença ___ dues».', options:['a les','a la',"a l'"], correct:0, theory:'Amb «dues» diem «a les dues».', example:'El taller comença a les dues.' },
        { question:'Completa: «La biblioteca obre ___ onze».', options:['a la','a les',"a l'"], correct:1, theory:'Diem «a les onze» per indicar aquesta hora.', example:'La biblioteca obre a les onze.' },
      ],
      theory:'Amb la una fem servir el singular: «a la una».',
      example:'A les dues tinc classe.' },

    { id:'a1-u08-07', type:'listen', level:'a1', category:'Dies i hores',
      question:'A quina hora és la classe?',
      text:'—A quina hora és la classe de català? —Els dimarts i els dijous, a les sis de la tarda. —I on és? —A la biblioteca, al primer pis.',
      audio:'a1/a1-u08-07-v1.mp3',
      options:['A les sis','A les set','A les deu'],
      correct:0,
      theory:"«A les sis de la tarda» diu l'hora; «els dimarts» diu quin dia es repeteix.",
      example:'La classe és a les sis de la tarda.',
      variants:[
        { question:'A quina hora és la classe dels dissabtes?', text:'—A quina hora és la classe de ioga? —Els dilluns, a les set del vespre, i els dimecres, a les sis. Els dissabtes, a les deu del matí. —Perfecte. Gràcies!', audio:'a1/a1-u08-07-var1-v1.mp3', options:['A les deu','A les set','A les sis'], correct:0, theory:'«Els dissabtes, a les deu del matí.»', example:'La classe és a les deu del matí.' },
      ] },

    { id:'a1-u08-08', type:'listen', level:'a1', category:'Dies i hores',
      question:'A quina hora obre el centre dijous?',
      text:'Centre cívic, bon dia. Avui, dimecres, el centre està tancat. Dijous obrim a les nou del matí i tanquem a la una. Dissabte obrim a les deu.',
      audio:'a1/a1-u08-08-v1.mp3',
      options:['A les nou','A les deu','A la una'],
      correct:0,
      theory:'«Dijous obrim a les nou». A la una tanquen, i a les deu obren dissabte.',
      example:'Dijous obrim a les nou del matí.',
      variants:[
        { question:'A quina hora obre la biblioteca dimarts?', text:'Biblioteca del barri, bon dia. Avui, dilluns, la biblioteca està tancada. Dimarts obrim a les deu del matí i tanquem a les vuit del vespre. Dissabte obrim a les nou.', audio:'a1/a1-u08-08-var1-v1.mp3', options:['A les deu','A les nou','A les vuit'], correct:0, theory:'«Dimarts obrim a les deu del matí»; a les vuit tanquen.', example:'Obrim a les deu del matí.' },
      ] },

    { id:'a1-u08-09', type:'listen', level:'a1', category:'Dies i hores',
      question:'A quina hora surt el tren de Lleida?',
      text:'Atenció, si us plau. El tren de Girona surt a un quart de deu. El tren de Lleida surt a dos quarts de deu, i el de Reus, a tres quarts de deu.',
      audio:'a1/a1-u08-09-v1.mp3',
      options:['A les 9.30','A les 9.15','A les 9.45'],
      correct:0,
      theory:'«Dos quarts de deu» són les 9.30: ha passat mitja hora després de les nou.',
      example:'El tren surt a dos quarts de deu.' },

    // ── COMPRES ──
    { id:'a1-u09-01', type:'choice', level:'a1', category:'Compres',
      question:"Vols saber el preu d'un pa. Què preguntes?",
      options:['Quant val?','On vius?','Quina hora és?'],
      correct:0,
      variants:[
        { question:"Vols saber el preu d'una llibreta. Què preguntes?", options:['On vius?','Quant costa?','Com et dius?'], correct:1, theory:'«Quant costa?» demana el preu.', example:'Quant costa?' },
        { question:'Vols saber què val una bossa. Quina pregunta fas?', options:['Quina hora és?','Quants anys tens?','Quin preu té?'], correct:2, theory:'«Quin preu té?» serveix per preguntar el preu.', example:'Quin preu té?' },
      ],
      theory:'«Quant val?» demana el preu.',
      example:'Quant costa aquest entrepà?' },

    { id:'a1-u09-02', type:'reading', level:'a1', category:'Compres',
      question:'Quin producte val dos euros el quilo?',
      text:'Pomes: 2 € el quilo. Peres: 3 € el quilo.',
      audio:'a1/a1-u09-02-v1.mp3',
      options:['Les peres','Les pomes','El pa'],
      correct:1,
      theory:"L'etiqueta de les pomes marca dos euros per quilo.",
      example:'Tomàquets: 4 € el quilo.' },

    { id:'a1-u09-03', type:'fill', level:'a1', category:'Compres',
      question:'Completa amb la preposició que uneix la quantitat i el producte.',
      sentence:'Vull un quilo ___ tomàquets.',
      answers:['de'],
      variants:[
        { question:'Completa amb la paraula que uneix la quantitat i el producte.', sentence:'Vull mig quilo ___ peres.', answers:['de'], theory:'Diem «mig quilo de peres».', example:'Vull mig quilo de peres.' },
        { question:'Completa amb la paraula que uneix la quantitat i el producte.', sentence:'Vull un litre ___ llet.', answers:['de'], theory:'Diem «un litre de llet».', example:'Vull un litre de llet.' },
      ],
      theory:'La construcció és «un quilo de» davant de «tomàquets».',
      example:'Mig quilo de pastanagues.' },

    { id:'a1-u09-04', type:'choice', level:'a1', category:'Compres',
      question:'Quina xifra correspon a «vint-i-set»?',
      options:['72','17','27'],
      correct:2,
      variants:[
        { question:'Quina xifra correspon a «vint-i-tres»?', options:['32','23','13'], correct:1, theory:'Vint-i-tres correspon a 23.', example:'23' },
        { question:'Quina xifra correspon a «trenta-set»?', options:['73','27','37'], correct:2, theory:'Trenta-set correspon a 37.', example:'37' },
      ],
      theory:'Vint-i-set correspon a 27.',
      example:'Vint-i-tres correspon a 23.' },

    { id:'a1-u09-05', type:'choice', level:'a1', category:'Compres',
      question:'Completa: «Vull ___ pomes».',
      options:['dues','una','un'],
      correct:0,
      variants:[
        { question:'Completa: «Vull ___ pans».', options:['una','un','dos'], correct:2, theory:'«Pans» és plural: «dos pans».', example:'Vull dos pans.' },
        { question:'Completa: «Vull ___ peres».', options:['dues','una','un'], correct:0, theory:'«Dues peres» és el model que practiquem; alguns parlars també fan servir «dos peres».', example:'Vull dues peres.' },
      ],
      theory:'«Dues pomes» és el model que practiquem. En alguns parlars també es diu «dos pomes».',
      example:'Dos pans i dues peres.' },

    { id:'a1-u09-06', type:'fill', level:'a1', category:'Compres',
      question:'No hi ha ni una poma. Completa amb una sola paraula.',
      sentence:'No queda ___ poma.',
      answers:['cap'],
      variants:[
        { question:'No hi ha ni una pera. Completa amb una sola paraula.', sentence:'No queda ___ pera.', answers:['cap'], theory:'Diem «cap pera» quan no en queda ni una.', example:'No queda cap pera.' },
        { question:'La gerra és buida. Completa per dir que no hi ha aigua.', sentence:"No queda ___ d'aigua.", answers:['gens','gens ni mica','ni gota','ni una gota','ni mica'], theory:"«Gens d'aigua» expressa que no en queda. També podem dir «ni gota d'aigua».", example:"No queda gens d'aigua." },
      ],
      theory:'«Cap» acompanya el nom comptable «poma» en aquesta frase negativa.',
      example:'No queda gens de llet.' },

    { id:'a1-u09-07', type:'listen', level:'a1', category:'Compres',
      question:'Quant val tot?',
      text:'—Bon dia! Què vol? —Vull un quilo de pomes i dos pans, si us plau. —Res més? —No, gràcies. Quant val tot? —Set euros amb cinquanta. —Aquí té. Adeu!',
      audio:'a1/a1-u09-07-v1.mp3',
      options:['Set euros amb cinquanta','Set euros amb quinze','Disset euros amb cinquanta'],
      correct:0,
      theory:'«Set euros amb cinquanta» és 7,50 €. Compte amb els parells que sonen semblants: «set» i «disset», «quinze» i «cinquanta».',
      example:'—Quant val tot? —Set euros amb cinquanta.',
      variants:[
        { question:'Quant val tot?', text:'—Bon dia! Vull un litre de llet i mig quilo de formatge, si us plau. —Res més? —No, gràcies. Quant val tot? —Dotze euros amb vint.', audio:'a1/a1-u09-07-var1-v1.mp3', options:['Dotze euros amb vint','Dos euros amb vint','Tretze euros amb vint'], correct:0, theory:'«Dotze euros amb vint»: dotze, no dos ni tretze.', example:'Són dotze euros amb vint.' },
      ] },

    { id:'a1-u09-08', type:'listen', level:'a1', category:'Compres',
      question:'Quant val el quilo de peres?',
      text:'Bon dia! Avui tenim peres a dos euros el quilo i taronges a tres euros el quilo. El formatge, a dotze euros el quilo.',
      audio:'a1/a1-u09-08-v1.mp3',
      options:['Dos euros','Dotze euros','Tres euros'],
      correct:0,
      theory:'«Peres a dos euros el quilo». «Dos» i «dotze» sonen semblants: a dotze hi ha el formatge.',
      example:'Les peres, a dos euros el quilo.',
      variants:[
        { question:'Quant val el quilo de taronges?', text:'Bon dia! Avui tenim taronges a tres euros el quilo, pomes a dos euros el quilo i formatge a quinze euros el quilo.', audio:'a1/a1-u09-08-var1-v1.mp3', options:['Tres euros','Dos euros','Quinze euros'], correct:0, theory:'«Taronges a tres euros el quilo.»', example:'Taronges: tres euros el quilo.' },
      ] },

    { id:'a1-u09-09', type:'listen', level:'a1', category:'Compres',
      question:'Què no ha de comprar?',
      text:"Hola, Laia! Avui compres tu, oi? Necessitem mig quilo de pastanagues, un litre de llet i dues ampolles d'aigua. Arròs, no: encara en tenim un paquet.",
      audio:'a1/a1-u09-09-v1.mp3',
      options:['Arròs','Llet','Aigua'],
      correct:0,
      theory:'«Arròs, no: encara en tenim un paquet.»',
      example:"Necessitem un litre de llet i un paquet d'arròs." },

    // ── MENJAR I BEURE ──
    { id:'a1-u10-01', type:'choice', level:'a1', category:'Menjar i beure',
      question:'No vols sucre al te. Què demanes?',
      options:['Te amb sucre','Te sense sucre','Sucre sense te'],
      correct:1,
      variants:[
        { question:'Vols cafè i hi vols llet. Què demanes?', options:['Cafè sense llet','Cafè amb llet','Llet sense cafè'], correct:1, theory:'«Amb llet» inclou la llet a la comanda.', example:'Cafè amb llet' },
        { question:'Vols un entrepà i no hi vols tomàquet. Què demanes?', options:['Un entrepà amb tomàquet','Tomàquet sense pa','Un entrepà sense tomàquet'], correct:2, theory:"«Sense tomàquet» indica que no en vols a l'entrepà.", example:'Un entrepà sense tomàquet' },
      ],
      theory:'«Sense sucre» exclou el sucre de la beguda.',
      example:'Cafè sense llet.' },

    { id:'a1-u10-02', type:'reading', level:'a1', category:'Menjar i beure',
      question:'Qui demana aigua?',
      text:'La Júlia demana aigua. En Pau demana suc.',
      audio:'a1/a1-u10-02-v1.mp3',
      options:['En Pau','Tots dos','La Júlia'],
      correct:2,
      theory:"La comanda d'aigua correspon a la Júlia.",
      example:'La Rita demana un te.' },

    { id:'a1-u10-03', type:'reorder', level:'a1', category:'Menjar i beure',
      question:'Ordena la comanda. Comença pel producte i acaba amb la fórmula de cortesia.',
      parts:['si us plau.','Un entrepà','de formatge,'],
      correct:[1,2,0],
      theory:'La comanda indica el producte, el tipus i la fórmula de cortesia.',
      example:'Un suc de taronja, si us plau.' },

    { id:'a1-u10-04', type:'fill', level:'a1', category:'Menjar i beure',
      question:'Completa amb una forma del verb «agradar» en present.',
      sentence:"M'___ les maduixes.",
      answers:['agraden'],
      variants:[
        { question:'Completa amb «agradar» en present.', sentence:"M'___ la sopa.", answers:['agrada'], theory:"Amb «la sopa» diem «m'agrada».", example:"M'agrada la sopa." },
        { question:'Completa amb «agradar» en present.', sentence:"M'___ els tomàquets.", answers:['agraden'], theory:"Amb «els tomàquets» diem «m'agraden».", example:"M'agraden els tomàquets." },
      ],
      theory:'«Les maduixes» és plural; per això fem servir «agraden».',
      example:"M'agrada la sopa." },

    { id:'a1-u10-05', type:'choice', level:'a1', category:'Menjar i beure',
      question:"Una persona diu «No m'agrada el te». A tu no t'agrada. Què respons?",
      options:['A mi també.','A mi tampoc.','A mi sí.'],
      correct:1,
      variants:[
        { question:"Una persona diu «M'agrada la sopa». A tu també t'agrada. Què respons?", options:['A mi tampoc.','A mi no.','A mi també.'], correct:2, theory:'«També» expressa que coincidiu en un gust afirmatiu.', example:'A mi també.' },
        { question:"Una persona diu «M'agrada el cafè». A tu no t'agrada. Què respons?", options:['A mi no.','A mi també.','A mi sí.'], correct:0, theory:'«A mi no» expressa un gust diferent en aquest context.', example:'A mi no.' },
      ],
      theory:'«Tampoc» afegeix coincidència amb una afirmació negativa.',
      example:'—No puc venir. —Jo tampoc.' },

    { id:'a1-u10-06', type:'choice', level:'a1', category:'Menjar i beure',
      question:"Vols dir que el cafè no t'agrada de cap manera. Quina frase ho expressa?",
      options:["No m'agrada gaire.","M'agrada molt.","No m'agrada gens."],
      correct:2,
      variants:[
        { question:"Vols dir que les olives no t'agraden de cap manera. Quina frase ho expressa?", options:["No m'agraden gens.","No m'agraden gaire.","M'agraden molt."], correct:0, theory:"«No… gens» expressa que no t'agraden de cap manera.", example:"No m'agraden gens." },
        { question:"El te t'agrada una mica, però no gaire. Quina frase ho expressa?", options:["No m'agrada gens.","No m'agrada gaire.","M'agrada molt."], correct:1, theory:'«No gaire» expressa un grau baix; «gens» expressa absència.', example:"No m'agrada gaire." },
      ],
      theory:"«Gens» vol dir que no t'agrada de cap manera; «no gaire», que t'agrada poc.",
      example:"No m'agraden gens les olives." },

    { id:'a1-u10-07', type:'listen', level:'a1', category:'Menjar i beure',
      question:'Què demana la Marta?',
      text:'—Hola, Marta! Què vols? —Un cafè amb llet, si us plau. I tu? —Jo, un te sense sucre i un entrepà de formatge.',
      audio:'a1/a1-u10-07-v1.mp3',
      options:['Un cafè amb llet','Un te sense sucre','Un entrepà de formatge'],
      correct:0,
      theory:"La Marta demana «un cafè amb llet»; l'altra persona, «un te sense sucre» i «un entrepà de formatge».",
      example:'Un cafè amb llet, si us plau.',
      variants:[
        { question:'Què demana en Jordi?', text:'—Hola, Jordi! Què vols? —Un suc de taronja, si us plau. I tu? —Jo, un cafè sense llet i un entrepà de formatge.', audio:'a1/a1-u10-07-var1-v1.mp3', options:['Un suc de taronja','Un cafè sense llet','Un entrepà de formatge'], correct:0, theory:'En Jordi demana «un suc de taronja»; la resta ho demana ella.', example:'Un suc de taronja, si us plau.' },
      ] },

    { id:'a1-u10-08', type:'listen', level:'a1', category:'Menjar i beure',
      question:'Què no li agrada gaire?',
      text:"—T'agrada el te? —No gaire. M'agrada més el cafè. —I les maduixes? —M'agraden molt! —A mi també.",
      audio:'a1/a1-u10-08-v1.mp3',
      options:['El te','El cafè','Les maduixes'],
      correct:0,
      theory:'«No gaire» vol dir que agrada poc: el te. El cafè li agrada més, i les maduixes, molt.',
      example:"—T'agrada el te? —No gaire.",
      variants:[
        { question:'Què no li agrada gens?', text:"—T'agrada la sopa? —Sí, m'agrada molt. —I el peix? —No m'agrada gens. Però m'agraden les maduixes.", audio:'a1/a1-u10-08-var1-v1.mp3', options:['El peix','La sopa','Les maduixes'], correct:0, theory:"«No m'agrada gens» va pel peix; la sopa i les maduixes li agraden.", example:"No m'agrada gens el peix." },
      ] },

    { id:'a1-u10-09', type:'listen', level:'a1', category:'Menjar i beure',
      question:'Què no li agrada a la Rita?',
      text:"Hola, Marc! Per al sopar de divendres: a la Rita no li agraden els tomàquets, en Pol no menja formatge, i a mi m'agrada tot. Faig una truita de patates?",
      audio:'a1/a1-u10-09-v1.mp3',
      options:['Els tomàquets','El formatge','La truita'],
      correct:0,
      theory:"«A la Rita no li agraden els tomàquets»; el formatge és d'en Pol.",
      example:"No m'agraden els tomàquets." },

    // ── NECESSITATS ──
    { id:'a1-u11-01', type:'choice', level:'a1', category:'Necessitats',
      question:'Necessites beure aigua. Quina frase ho expressa?',
      options:['Tinc son.','Tinc set.','Tinc fred.'],
      correct:1,
      variants:[
        { question:'Necessites menjar. Quina frase ho expressa?', options:['Tinc set.','Tinc gana.','Tinc fred.'], correct:1, theory:'La gana és la necessitat de menjar.', example:'Tinc gana.' },
        { question:'Necessites dormir. Quina frase ho expressa?', options:['Tinc set.','Tinc calor.','Tinc son.'], correct:2, theory:'La son és la necessitat de dormir.', example:'Tinc son.' },
      ],
      theory:'La set és la necessitat de beure.',
      example:'Tinc set. Puc beure aigua?' },

    { id:'a1-u11-02', type:'fill', level:'a1', category:'Necessitats',
      question:'Completa amb una forma de «tenir».',
      sentence:'Jo ___ fred.',
      answers:['tinc'],
      variants:[
        { question:'Completa amb «tenir» en present.', sentence:'Tu ___ gana.', answers:['tens'], theory:'Amb «tu» diem «tens gana».', example:'Tu tens gana.' },
        { question:'Completa amb «tenir» en present.', sentence:'La Rita ___ son.', answers:['té'], accentsEstrictes:['té'], theory:'Amb «la Rita» diem «té son».', example:'La Rita té son.' },
      ],
      theory:'Amb «jo», la forma és «tinc»: «tinc fred».',
      example:'Tinc gana.' },

    { id:'a1-u11-03', type:'reading', level:'a1', category:'Necessitats',
      question:'Quina part del cos li fa mal?',
      text:'Em dic Marc. Em fa mal el peu.',
      audio:'a1/a1-u11-03-v1.mp3',
      options:['El cap','La mà','El peu'],
      correct:2,
      theory:'El text diu que li fa mal el peu.',
      example:'Em fa mal el cap.' },

    { id:'a1-u11-04', type:'fill', level:'a1', category:'Necessitats',
      question:'Completa amb una forma del verb «fer» en present.',
      sentence:'Em ___ mal les cames.',
      answers:['fan'],
      variants:[
        { question:'Completa amb «fer» en present.', sentence:'Em ___ mal el cap.', answers:['fa'], theory:'Amb «el cap» diem «em fa mal».', example:'Em fa mal el cap.' },
        { question:'Completa amb «fer» en present.', sentence:'Em ___ mal els peus.', answers:['fan'], theory:'Amb «els peus» diem «em fan mal».', example:'Em fan mal els peus.' },
      ],
      theory:'«Les cames» és plural: «em fan mal».',
      example:'Em fa mal la mà.' },

    { id:'a1-u11-05', type:'choice', level:'a1', category:'Necessitats',
      question:'Completa la frase que descriu el temps: «Avui ___ fred».',
      options:['fa','tinc','soc'],
      correct:0,
      variants:[
        { question:'Completa la frase sobre el temps: «Avui ___ calor».', options:['tinc','soc','fa'], correct:2, theory:'«Fa calor» descriu el temps.', example:'Avui fa calor.' },
        { question:'Completa la frase sobre una sensació personal: «Jo ___ fred».', options:['tinc','fa','soc'], correct:0, theory:'«Tinc fred» expressa una sensació de la persona.', example:'Jo tinc fred.' },
      ],
      theory:'«Fa fred» descriu el temps. «Tinc fred» descriu una sensació personal.',
      example:'Avui fa calor.' },

    { id:'a1-u11-06', type:'choice', level:'a1', category:'Necessitats',
      question:'Completa: «Per a aquesta activitat, he ___ portar una llibreta».',
      options:['a','de','amb'],
      correct:1,
      variants:[
        { question:'Completa: «Per entrar al taller, has ___ mostrar la inscripció».', options:['de','a','amb'], correct:0, theory:'Diem «has de» per expressar una obligació.', example:'Per entrar al taller, has de mostrar la inscripció.' },
        { question:'Completa: «Demà he ___ portar el llibre».', options:['a','de','amb'], correct:1, theory:'La construcció és «he de portar».', example:'Demà he de portar el llibre.' },
      ],
      theory:'«Haver de + infinitiu» expressa aquí una obligació.',
      example:'He de portar el formulari.' },

    { id:'a1-u11-07', type:'listen', level:'a1', category:'Necessitats',
      question:'Què li fa mal a la Laia?',
      text:'—Hola, Laia! Com estàs? —No gaire bé. Tinc fred i em fa mal el cap. —Vols un te? —Sí, gràcies. I necessito descansar.',
      audio:'a1/a1-u11-07-v1.mp3',
      options:['El cap','El peu','Les cames'],
      correct:0,
      theory:'«Em fa mal el cap» diu quina part del cos fa mal; «tinc fred» és una sensació.',
      example:'Tinc fred i em fa mal el cap.',
      variants:[
        { question:'Què li passa a en Marc?', text:'—Hola, Marc! Tens fred? —No, fred no. Però em fan mal les cames. —I el cap? —El cap, no. Només les cames.', audio:'a1/a1-u11-07-var1-v1.mp3', options:['Li fan mal les cames','Li fa mal el cap','Té fred'], correct:0, theory:"«Em fan mal les cames»: amb més d'una part del cos, «fan».", example:'Em fan mal les cames.' },
      ] },

    { id:'a1-u11-08', type:'listen', level:'a1', category:'Necessitats',
      question:'Quin temps fa avui?',
      text:'Bon dia! Avui no fa sol: plou i fa fred. No neva. Tinc fred i necessito un paraigua.',
      audio:'a1/a1-u11-08-v1.mp3',
      options:['Plou','Fa sol','Neva'],
      correct:0,
      theory:'«Plou i fa fred». Les altres dues van amb «no»: «no fa sol», «no neva».',
      example:'Avui plou i fa fred.',
      variants:[
        { question:'Quin temps fa avui?', text:'Bon dia! Avui no fa fred: fa sol i fa calor. No plou, i no necessito el paraigua. Passejo pel parc!', audio:'a1/a1-u11-08-var1-v1.mp3', options:['Fa sol','Plou','Fa fred'], correct:0, theory:'«Fa sol i fa calor»; no plou ni fa fred.', example:'Avui fa sol.' },
      ] },

    { id:'a1-u11-09', type:'listen', level:'a1', category:'Necessitats',
      question:'Què no cal portar?',
      text:"Atenció! Demà anem d'excursió a la muntanya. Cal portar aigua i una jaqueta, perquè fa fred. No cal portar menjar: dinem en un restaurant.",
      audio:'a1/a1-u11-09-v1.mp3',
      options:['Menjar','Aigua','Una jaqueta'],
      correct:0,
      theory:'«No cal portar menjar: dinem en un restaurant.»',
      example:'Cal portar aigua. No cal portar menjar.' },

    // ── QUEDAR AMB ALGÚ ──
    { id:'a1-u12-01', type:'reading', level:'a1', category:'Quedar amb algú',
      question:'On es trobaran?',
      text:'Ens veiem dissabte a les deu davant del mercat.',
      audio:'a1/a1-u12-01-v1.mp3',
      options:['A casa','Davant del mercat','A la biblioteca'],
      correct:1,
      theory:'El lloc indicat és davant del mercat.',
      example:'Ens veiem a la plaça.' },

    { id:'a1-u12-02', type:'choice', level:'a1', category:'Quedar amb algú',
      question:'Et proposen quedar avui, però treballes i no hi pots anar. Què respons?',
      options:['Sí, em va bé.','Avui no puc.','Bon profit.'],
      correct:1,
      variants:[
        { question:'Et proposen quedar demà i hi pots anar. Què respons per acceptar?', options:['Demà no puc.','Bon profit.','Demà em va bé.'], correct:2, theory:'«Em va bé» accepta la proposta.', example:'Demà em va bé.' },
        { question:'Et proposen quedar divendres, però tens classe. Què respons?', options:['Divendres no puc.','Sí, divendres em va bé.','De res.'], correct:0, theory:'«No puc» indica que no pots acceptar la proposta.', example:'Divendres no puc.' },
      ],
      theory:"«Avui no puc» indica que no pots acceptar la proposta d'avui.",
      example:'Avui no puc. I demà?' },

    { id:'a1-u12-03', type:'fill', level:'a1', category:'Quedar amb algú',
      question:'Escriu el dia que falta.',
      sentence:'Dilluns, dimarts, ___, dijous.',
      answers:['dimecres'],
      variants:[
        { question:'Escriu el dia que falta.', sentence:'Dimecres, dijous, ___, dissabte.', answers:['divendres'], theory:'Després de dijous ve divendres.', example:'Dimecres, dijous, divendres, dissabte.' },
        { question:'Escriu el dia que falta.', sentence:'Divendres, dissabte, ___, dilluns.', answers:['diumenge'], theory:'Després de dissabte ve diumenge.', example:'Divendres, dissabte, diumenge, dilluns.' },
      ],
      theory:'Després de dimarts ve dimecres.',
      example:'Quedem dimecres a les sis.' },

    { id:'a1-u12-04', type:'choice', level:'a1', category:'Quedar amb algú',
      question:'Completa la resposta: «—Per què no vens? —___ treballo».',
      options:['Perquè','Per què','Però'],
      correct:0,
      variants:[
        { question:'Completa: «—Per què no vens? —___ tinc classe».', options:['Per què','Perquè','Però'], correct:1, theory:'«Perquè» introdueix el motiu de no venir.', example:'—Per què no vens? —Perquè tinc classe.' },
        { question:'Completa: «No vinc ___ no em trobo bé».', options:['per què','però','perquè'], correct:2, theory:'«Perquè» uneix la causa amb el que explica.', example:'No vinc perquè no em trobo bé.' },
      ],
      theory:'«Perquè» introdueix la causa en aquesta resposta.',
      example:'No vinc perquè no em trobo bé.' },

    { id:'a1-u12-05', type:'choice', level:'a1', category:'Quedar amb algú',
      question:'Completa amb el connector de contrast: «Vull venir, ___ no puc».',
      options:['i','perquè','però'],
      correct:2,
      variants:[
        { question:"Completa amb la paraula que expressa contrast: «M'agrada el cafè, ___ ara no en vull».", options:['i','perquè','però'], correct:2, theory:"«Però» contraposa el gust i la decisió de no prendre'n.", example:"M'agrada el cafè, però ara no en vull." },
        { question:'Completa amb la paraula que expressa contrast: «Vull sortir, ___ avui he de treballar».', options:['però','i','perquè'], correct:0, theory:'«Però» contraposa dues idees.', example:'Vull sortir, però avui he de treballar.' },
      ],
      theory:'«Però» contraposa la voluntat de venir i la impossibilitat de fer-ho.',
      example:"M'agrada, però no en vull." },

    { id:'a1-u12-06', type:'reading', level:'a1', category:'Quedar amb algú',
      question:'Quan i on han acordat trobar-se?',
      text:"—Quedem divendres a les sis al parc? —Divendres no puc. Dissabte, al mateix lloc i a la mateixa hora, sí. —D'acord!",
      audio:'a1/a1-u12-06-v1.mp3',
      options:['Divendres a les sis al parc','Dissabte a les sis al parc','Dissabte a les set a la biblioteca'],
      correct:1,
      theory:"El dia canvia a dissabte; el lloc i l'hora es mantenen.",
      example:"—Dijous no puc. —I divendres? —D'acord." },

    { id:'a1-u12-07', type:'listen', level:'a1', category:'Quedar amb algú',
      question:'Quan queden?',
      text:"—Quedem diumenge al matí? —Diumenge no puc perquè treballo. Et va bé dijous a la tarda? —Sí, perfecte. A les cinc, davant de l'estació? —D'acord. Fins dijous!",
      audio:'a1/a1-u12-07-v1.mp3',
      options:['Dijous a la tarda','Diumenge al matí','Dijous al matí'],
      correct:0,
      theory:'La primera proposta (diumenge) es rebutja; queden amb la segona: «dijous a la tarda».',
      example:'—Et va bé dijous a la tarda? —Sí, perfecte.',
      variants:[
        { question:'Quan queden?', text:"—Quedem dissabte a la tarda? —Dissabte no puc perquè vaig al poble. Et va bé divendres al vespre? —Divendres treballo fins tard. I diumenge al matí? —Sí, perfecte. A les onze a la plaça? —D'acord. Fins diumenge!", audio:'a1/a1-u12-07-var1-v1.mp3', options:['Diumenge al matí','Dissabte a la tarda','Divendres al vespre'], correct:0, theory:'Ella no pot dissabte i ell no pot divendres: queden diumenge al matí.', example:'Et va bé diumenge al matí?' },
      ] },

    { id:'a1-u12-08', type:'listen', level:'a1', category:'Quedar amb algú',
      question:'Quin dia proposa quedar?',
      text:"Hola, Marc! Soc l'Anna. Dimecres no puc quedar perquè treballo. Dijous tampoc. Divendres a les set, davant del centre cívic? Fins aviat!",
      audio:'a1/a1-u12-08-v1.mp3',
      options:['Divendres','Dimecres','Dijous'],
      correct:0,
      theory:'Dimecres no pot i dijous tampoc; proposa «divendres a les set».',
      example:'Divendres a les set, davant del centre cívic?',
      variants:[
        { question:'Quin dia proposa quedar?', text:'Hola, Pere! Soc la Carla. Dilluns no puc quedar perquè tinc classe. Dimarts tampoc, perquè treballo. Dimecres a les sis, davant de la biblioteca? Fins aviat!', audio:'a1/a1-u12-08-var1-v1.mp3', options:['Dimecres','Dilluns','Dimarts'], correct:0, theory:'Dilluns i dimarts no pot: proposa dimecres a les sis.', example:'Dimecres a les sis, davant de la biblioteca?' },
      ] },

    { id:'a1-u12-09', type:'listen', level:'a1', category:'Quedar amb algú',
      question:'On queden?',
      text:"—Quedem diumenge? —Sí, em va bé. On quedem? Al parc o a la plaça? —A la plaça no: hi ha molta gent. Davant de la biblioteca, al costat del parc? —D'acord. Fins diumenge!",
      audio:'a1/a1-u12-09-v1.mp3',
      options:['Davant de la biblioteca','A la plaça','Al parc'],
      correct:0,
      theory:'Queden «davant de la biblioteca», que és al costat del parc.',
      example:'Quedem al parc o a la plaça?' },
  ],
  b1: [
    // ── IMPERFET I PERIFRÀSTIC B1 ──
    { id:'b1-ip1', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal correcte:',
      text:'Abans ___ al parc cada diumenge amb els meus pares; ara hi anem poc.',
      options:['vaig anar','anava','vaig anar-hi'],
      correct:1,
      variants:[
        { text:'Quan tenia temps, ___ a la biblioteca cada divendres.', options:['anava','vaig anar','vaig anar-hi'], correct:0, theory:"«Quan tenia temps» vol dir «cada vegada que en tenia»: un costum → imperfet. El perifràstic «vaig anar» presentaria una sola vegada, concreta i acabada.", explicacions:[null,'El perifràstic presenta una sola vegada, concreta i acabada. «Quan tenia temps… cada divendres» parla d\'un costum.','A més del temps, sobra el pronom: «hi» i «a la biblioteca» diuen el mateix lloc dues vegades.'] },
        { text:'Ara agafo la bicicleta, però abans ___ a l\'escola caminant cada dia.', options:['vaig anar','vaig anar-hi','anava'], correct:2, theory:"«Abans… cada dia», en contrast amb «ara»: un costum del passat → imperfet. El perifràstic «vaig anar» presentaria un sol dia, concret i acabat.", explicacions:['El perifràstic presenta una sola vegada, concreta i acabada. «Abans… cada dia» parla d\'un costum.','A més del temps, sobra el pronom: «hi» i «a l\'escola» diuen el mateix lloc dues vegades.',null] },
      ],
      theory:"«Abans… cada diumenge», en contrast amb «ara»: un costum del passat → imperfet. El passat perifràstic s'usa per a accions puntuals i acabades.", example:'Abans jugava al carrer cada tarda.', explicacions:['El perifràstic presenta una sola vegada, concreta i acabada. «Abans» i «cada diumenge» parlen d\'un costum que ja no es fa.',null,'A més del temps, sobra el pronom: «hi» i «al parc» diuen el mateix lloc dues vegades.'] },

    { id:'b1-ip2', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal correcte:',
      text:'Ahir a les vuit ___ el llum abans d\'anar a dormir.',
      options:['apagava','vaig apagar','apago'],
      correct:1,
      variants:[
        { text:'Dijous passat a les deu ___ el cotxe i vaig entrar a treballar.', options:['vaig aparcar','aparcava','aparco'], correct:0, theory:"Una acció concreta, seguida d'una altra («vaig entrar a treballar») → passat perifràstic. L'imperfet «aparcava» indicaria un hàbit o una acció de fons.", explicacions:[null,'Amb l\'imperfet semblaria un costum o una acció a mig fer. Aquí és una acció acabada, seguida d\'una altra («i vaig entrar»).','És present, i la frase parla de dijous passat.'] },
        { text:'La setmana passada, abans de marxar de vacances, ___ el llum del passadís i vaig tancar la porta amb clau.', options:['apago','apagava','vaig apagar'], correct:2, theory:"Dues accions concretes, l'una darrere l'altra (apagar el llum i tancar la porta) → passat perifràstic. «La setmana passada», sola, no decidiria res: també podria anar amb un costum d'aquells dies.", explicacions:['És present, i la frase parla de la setmana passada.','L\'imperfet no fa avançar el relat. Aquí són dues accions seguides: primer apagar el llum, després tancar la porta.',null] },
      ],
      theory:"«Ahir a les vuit» situa l'acció en un moment puntual i acabat → passat perifràstic. L'imperfet «apagava» indicaria un hàbit o una acció de fons, no una acció concreta d'ahir.", example:'Quan vaig arribar, ell ja dormia.', explicacions:['L\'imperfet presentaria l\'acció com un costum o com una cosa a mig fer. Aquí és una acció concreta d\'ahir, que s\'acaba.',null,'És present, i la frase parla d\'ahir.'] },

    { id:'b1-ip3', type:'fill', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Omple amb la forma correcta (imperfet o perifràstic):',
      sentence:'Quan vivia a Londres, ___ (conèixer) la Sara en una festa d\'aniversari.',
      display:'«conèixer», 1a persona del singular',
      answers:['vaig conèixer','coneguí'],
      variants:[
        { sentence:'Quan tenia quinze anys, ___ (guanyar) un concurs de dibuix a l\'escola.', display:'«guanyar», 1a persona del singular', answers:['vaig guanyar','guanyí'], theory:'«Quan tenia quinze anys» és el fons. Guanyar un concurs és un fet concret: perifràstic.', accentsEstrictes:['guanyí'] },
        { sentence:'Mentre estudiava a la universitat, ___ (decidir) canviar de carrera.', display:'«decidir», 1a persona del singular', answers:['vaig decidir','decidí'], theory:"«Mentre estudiava a la universitat» marca la circumstància de fons (imperfet). «Vaig decidir» és l'acció puntual que passa en aquell moment (perifràstic). Imperfet per al context, perifràstic per a l'acció principal.", example:"Mentre vivia a Girona, vaig decidir aprendre a nedar. / Quan treballava a la biblioteca, vaig conèixer la Marta.", accentsEstrictes:[] },
      ],
      theory:'«Quan vivia a Londres» és el fons, una època: imperfet. Conèixer la Sara en una festa és un fet concret d\'aquella època: perifràstic. («Coneixia» voldria dir que ja la coneixia d\'abans.)', example:'Quan treballava a la biblioteca, vaig conèixer el meu millor amic.', accentsEstrictes:['coneguí'] },

    { id:'b1-ip4', type:'reorder', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Ordena les frases perquè la narració tingui sentit:',
      parts:['Va tancar el llibre i va apagar el llum.','Aquella nit llegia tranquil·lament al llit.','De sobte va sentir un soroll estrany.','Normalment s\'adormia molt aviat.'],
      correct:[3,1,0,2], alternates:[[3,1,2,0],[1,0,3,2],[1,3,0,2],[1,3,2,0]], theory:"Imperfets per a hàbits/fons (normalment s'adormia, llegia); perifràstics per a accions noves (va sentir, va tancar). La frase d'hàbit no marca cap moment concret, així que pot anar al principi com a fons o intercalada: hi ha més d'un ordre que funciona.", example:'Mentre dormia (imperfet fons), va sonar el telèfon (perifràstic nou).' },

    { id:'b1-ip5', type:'reading', level:'b1', category:'Imperfet i perifràstic B1',
      text:"L'Arnau vivia en un poble petit quan era jove. Cada matí es llevava d'hora i anava a treballar al camp. Un dia, però, va rebre una carta important: l'acceptaven a la universitat de la ciutat. Va decidir marxar i va canviar completament la seva vida.",
      question:"Quina funció té «anava a treballar al camp» al text?",
      options:['Expressa una acció puntual que va canviar la vida del personatge','Descriu un hàbit quotidià del passat','Indica una acció acabada en un moment concret'],
      correct:1, theory:"«Anava» (imperfet) descriu la rutina habitual de fons. Les accions que canvien el curs de la narració («va rebre», «va decidir», «va canviar») van en perifràstic.", example:"Cada dia estudiava (imperfet hàbit). Un dia va suspendre (perifràstic puntual).", explicacions:['Això ho fan «va rebre», «va decidir» i «va canviar», en perifràstic. «Anava», en imperfet, no canvia res: és la rutina.',null,'Una acció acabada en un moment concret aniria en perifràstic. «Cada matí» diu que es repetia.'] },

    { id:'b1-ip6', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Quin parell de frases utilitza correctament els dos temps?',
      text:'En una narració podem combinar l\'imperfet (per a l\'estat de fons) i el perifràstic (per a l\'acció puntual i delimitada). Cada temps té el seu rol en la frase.',
      options:['Aquell vespre, en Lluc tenia pressa, per tant va agafar un taxi.','Aquell vespre, en Lluc tenia pressa, per tant agafava un taxi.','Aquell vespre, en Lluc va tenir pressa, per tant agafava un taxi.'],
      correct:0,
      variants:[
        { options:["Aquell migdia, l'Eduard tenia gana, per tant va menjar tres entrepans.","Aquell migdia, l'Eduard va tenir gana, per tant menjava tres entrepans.","Aquell migdia, l'Eduard tenia gana, per tant menjava tres entrepans."], correct:0, theory:"«Tenia gana» descriu com estava aquell migdia (imperfet). «Va menjar tres entrepans» és el fet que en resulta, concret i acabat (perifràstic). «Menjava» el presentaria com un costum o una acció a mig fer.", explicacions:[null,'«Menjava tres entrepans» presentaria el menjar com un costum o una acció a mig fer, i aquell migdia és una sola vegada.','L\'estat està ben triat, però «menjava» no: aquell migdia és una sola vegada, i el menjar és el fet que en resulta.'] },
        { options:["La Júlia estava nerviosa per l'examen, per tant no dormia en tota la nit.","La Júlia estava nerviosa per l'examen, per tant no va dormir en tota la nit.","La Júlia va estar nerviosa per l'examen, per tant no dormia en tota la nit."], correct:1, theory:"«Estava nerviosa» descriu com estava (imperfet). «No va dormir en tota la nit» és el fet que en resulta: una nit sencera, del principi al final (perifràstic).", explicacions:['«En tota la nit» tanca el fet: una nit sencera, del principi al final. Això és perifràstic.',null,'«No dormia» no encaixa amb «en tota la nit», que presenta la nit sencera i tancada.'] },
      ],
      theory:'«Tenia pressa» descriu com estava aquell vespre: imperfet. «Va agafar un taxi» és el fet que en resulta, concret i acabat: perifràstic.', example:"Tenia gana (estat), per tant vaig menjar (acció puntual).", explicacions:[null,'«Agafava un taxi» presentaria el taxi com un costum o com una acció a mig fer. Aquell vespre és una sola vegada: perifràstic.','«Va tenir pressa» també és bo, però «agafava» no: aquell vespre és una sola vegada, i el taxi és el fet que en resulta.'] },
    { id:'b1-ip7', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal:',
      text:'Sempre que podia, ___ amb els avis per telèfon.',
      options:['parlava','vaig parlar','parlo'],
      correct:0,
      explicacions:[null,'El perifràstic presenta una sola vegada, concreta i acabada. «Sempre que podia» diu que passava moltes vegades.','És present, i «podia» situa la frase en el passat.'],
      theory:'«Sempre que podia» parla d\'una cosa que es repetia: és un costum i va en imperfet, com el mateix «podia».',
      example:'Sempre que plovia, ens quedàvem a casa.',
      variants:[
        { text:'Quan feia bo, els diumenges ___ a dinar a la platja.', options:['vam anar','anàvem','anem'], correct:1, explicacions:['El perifràstic seria una sola vegada. «Els diumenges», en plural, vol dir cada diumenge: un costum.',null,'És present, i «feia» situa la frase en el passat.'], theory:'«Els diumenges» i «quan feia bo» parlen d\'una cosa que es repetia: costum, imperfet.' },
        { text:'Ara camino fins a la feina, però abans ___ l\'autobús cada matí.', options:['agafo','vaig agafar','agafava'], correct:2, explicacions:['És present, i «abans» situa l\'acció en el passat.','El perifràstic presentaria un sol matí. «Abans… cada matí» diu que es repetia.',null], theory:'«Abans… cada matí», en contrast amb «ara»: un costum del passat, en imperfet.' },
      ], },
    { id:'b1-ip8', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal:',
      text:'L\'any passat, pel meu aniversari, la Marta ___ un pastís de xocolata i el vam menjar al jardí.',
      options:['feia','va fer','fa'],
      correct:1,
      explicacions:['L\'imperfet presentaria el pastís com un costum o com una acció a mig fer. Aquí és un fet d\'un dia concret, seguit d\'un altre («el vam menjar»).',null,'És present, i la frase parla de l\'any passat.'],
      theory:'Un aniversari concret i dues accions seguides (fer el pastís i menjar-lo): perifràstic. «L\'any passat», sol, no decidiria res.',
      example:'Aquell dia vam sopar fora i després vam anar al cine.',
      variants:[
        { text:'Dissabte passat, en Pau ___ la bicicleta i va anar fins a la platja.', options:['va agafar','agafa','agafava'], correct:0, explicacions:[null,'És present, i la frase parla de dissabte passat.','Amb l\'imperfet semblaria un costum o una acció a mig fer. Aquí és una acció acabada, seguida d\'una altra.'], theory:'Un dissabte concret i dues accions seguides: primer agafa la bicicleta, després va a la platja. Perifràstic.' },
        { text:'Fa dues setmanes, la Núria ___ la primera classe de ioga, i li va agradar molt.', options:['fa','feia','va fer'], correct:2, explicacions:['És present, i «fa dues setmanes» parla del passat.','L\'imperfet presentaria la classe com un costum o com una acció a mig fer. Era la primera: una sola vegada.',null], theory:'«La primera classe», fa dues setmanes: una sola vegada, concreta i acabada. Perifràstic.' },
      ], },
    { id:'b1-ip9', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Quina forma completa el diàleg?',
      text:'—Coneixes Cadaqués?<br>—Sí, i tant! Abans hi ___ cada estiu amb la família.',
      options:['vam anar','anirem','anàvem'],
      correct:2,
      explicacions:['El perifràstic presentaria un sol estiu. «Cada estiu» diu que es repetia.','És futur, i «abans» parla del passat.',null],
      theory:'«Abans» i «cada estiu»: un costum del passat, en imperfet.',
      example:'—I què fèieu? —Anàvem a la platja cada dia.',
      variants:[
        { text:'—Coneixes Cadaqués?<br>—Sí, hi ___ fa tres anys, per Sant Joan, i em va encantar.', options:['vaig anar','anava','aniré'], correct:0, explicacions:[null,'L\'imperfet presentaria un costum. Aquí és un viatge concret, d\'un Sant Joan.','És futur, i «fa tres anys» parla del passat.'], theory:'Una sola vegada, amb data («fa tres anys, per Sant Joan»): perifràstic.' },
        { text:'—Què fèieu, abans, els caps de setmana?<br>—Normalment ___ a caminar per la muntanya.', options:['sortirem','sortíem','vam sortir'], correct:1, explicacions:['És futur, i la pregunta és sobre el passat.',null,'El perifràstic seria un sol cap de setmana. «Normalment» diu que passava sovint.'], theory:'«Normalment» i «abans»: un costum del passat, en imperfet.' },
      ], },
    { id:'b1-ip10', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal:',
      text:'___ tranquil·lament pel parc quan, de sobte, va començar a ploure.',
      options:['Passejàvem','Vam passejar','Passegem'],
      correct:0,
      explicacions:[null,'El perifràstic presentaria el passeig acabat, de principi a final. Aquí la pluja arriba enmig del passeig: estava en marxa.','És present, i «va començar» situa la frase en el passat.'],
      theory:'Passejar és l\'acció que estava en marxa; la pluja és el que passa enmig. L\'acció en marxa va en imperfet; la que la interromp, en perifràstic.',
      example:'Dormia quan va sonar el telèfon.',
      variants:[
        { text:'La Laia ___ el sopar quan, de sobte, es va apagar el llum de la cuina.', options:['prepara','preparava','va preparar'], correct:1, explicacions:['És present, i «es va apagar» situa la frase en el passat.',null,'Amb el perifràstic, el sopar seria una acció acabada. Aquí el llum s\'apaga mentre el preparava.'], theory:'Preparar el sopar és el que estava en marxa; l\'apagada és el que passa enmig.' },
        { text:'Quan vam arribar a casa, els nens encara ___.', options:['van dormir','dormen','dormien'], correct:2, explicacions:['El perifràstic presentaria el son com una cosa acabada. «Encara» diu que continuava quan vam arribar.','És present, i «vam arribar» situa la frase en el passat.',null], theory:'Quan vam arribar, dormir era una acció que continuava en marxa («encara»): imperfet.' },
      ], },
    { id:'b1-ip11', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal:',
      text:'Llegia al sofà quan, de sobte, ___ el timbre.',
      options:['sonava','va sonar','sona'],
      correct:1,
      explicacions:['L\'imperfet presentaria el timbre com una altra acció en marxa, o com un costum. «De sobte» marca una cosa que passa en un moment.',null,'És present, i «llegia» situa la frase en el passat.'],
      theory:'Llegir és el fons, l\'acció en marxa. El timbre és el que passa enmig, de sobte: perifràstic.',
      example:'Feia les maletes quan va trucar la Clara.',
      variants:[
        { text:'Esperàvem l\'autobús quan ___ en Marc amb el cotxe i ens va portar a casa.', options:['va passar','passa','passava'], correct:0, explicacions:[null,'És present, i «esperàvem» situa la frase en el passat.','L\'imperfet deixaria el pas d\'en Marc a mig fer, i la frase continua amb una acció acabada («ens va portar»).'], theory:'Esperar és el fons. En Marc passa enmig, i després fa una altra cosa: perifràstic.' },
        { text:'Dinàvem tranquil·lament quan ___ la Carla per dir-nos que havia aprovat.', options:['truca','trucava','va trucar'], correct:2, explicacions:['És present, i «dinàvem» situa la frase en el passat.','Amb l\'imperfet, la trucada semblaria una altra acció en marxa o un costum. És una trucada concreta, que arriba enmig del dinar.',null], theory:'Dinar és el fons; la trucada, el que passa enmig: perifràstic.' },
      ], },
    { id:'b1-ip12', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Quina forma completa el missatge?',
      text:'Ahir no et vaig poder contestar: ___ en metro quan em vas escriure, i allà no hi ha cobertura.',
      options:['vaig viatjar','viatjava','viatjaré'],
      correct:1,
      explicacions:['El perifràstic presentaria el viatge com una acció acabada. El missatge arriba mentre viatjava: estava en marxa.',null,'És futur, i la frase parla d\'ahir.'],
      theory:'Viatjar en metro és el que estava en marxa quan va arribar el missatge: imperfet.',
      example:'No et vaig contestar perquè em dutxava.',
      variants:[
        { text:'No et vaig agafar el telèfon perquè ___ i no podia mirar el mòbil.', options:['conduïa','conduiré','vaig conduir'], correct:0, explicacions:[null,'És futur, i la frase parla d\'una trucada que ja ha passat.','Amb el perifràstic, conduir seria una acció acabada. La trucada arriba mentre conduïa.'], theory:'Conduir és el que estava fent quan va sonar el telèfon: imperfet, com «no podia».' },
        { text:'Quan en Jordi va sortir de la feina, encara ___, i va arribar a casa xop.', options:['plourà','va ploure','plovia'], correct:2, explicacions:['És futur, i la frase parla del passat.','El perifràstic presentaria la pluja com una cosa acabada. «Encara» diu que continuava quan va sortir.',null], theory:'La pluja ja havia començat i continuava quan va sortir («encara»): imperfet.' },
      ], },
    { id:'b1-ip13', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal:',
      text:'En Pol va arribar a casa, va deixar la motxilla a l\'entrada i ___ a la cuina a buscar alguna cosa per menjar.',
      options:['anava','va anar','anirà'],
      correct:1,
      explicacions:['L\'imperfet aturaria la història: presentaria l\'acció com un fons o un costum, i aquí és el fet següent de la llista.',null,'És futur, i la frase explica què va fer.'],
      theory:'Són fets seguits, l\'un darrere l\'altre: arribar, deixar la motxilla, anar a la cuina. Una seqüència així fa avançar la història: perifràstic.',
      example:'Va obrir la porta, va encendre el llum i va seure.',
      variants:[
        { text:'La Carme va obrir la carta, la va llegir dues vegades i ___ a plorar d\'alegria.', options:['va començar','començarà','començava'], correct:0, explicacions:[null,'És futur, i la frase explica què va fer.','Amb l\'imperfet, l\'última acció quedaria com un fons. És el fet següent de la seqüència: primer obre la carta, després la llegeix, després plora.'], theory:'Tres fets seguits: obrir, llegir, començar a plorar. Perifràstic.' },
        { text:'Vam sortir del cine, vam sopar en un restaurant del port i després ___ a peu fins a l\'hotel.', options:['tornàvem','tornarem','vam tornar'], correct:2, explicacions:['«I després» encadena un fet més a la seqüència: perifràstic. L\'imperfet el convertiria en un fons o en un costum.','És futur, i la frase explica què vam fer.',null], theory:'Una seqüència de fets («i després»): cada un fa avançar la història. Perifràstic.' },
      ], },
    { id:'b1-ip14', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Tria el temps verbal:',
      text:'Vam obrir la porta. La casa ___ a les fosques i feia olor de tancat.',
      options:['estava','va estar','estarà'],
      correct:0,
      explicacions:[null,'El perifràstic presentaria l\'estat com un fet tancat, amb principi i final. Aquí només es descriu com estava la casa quan vam entrar.','És futur, i el relat és en passat.'],
      theory:'Després d\'obrir la porta, la frase descriu l\'escena d\'aquell moment: imperfet, com «feia olor».',
      example:'Quan vam sortir, feia fred i no hi havia ningú pel carrer.',
      variants:[
        { text:'Quan en Biel va arribar a la platja, feia sol i ___ molta gent a la sorra.', options:['hi haurà','hi havia','hi va haver'], correct:1, explicacions:['És futur, i el relat és en passat.',null,'El perifràstic presentaria la gent com un fet tancat, amb principi i final. Aquí es descriu l\'escena en el moment d\'arribar.'], theory:'La frase descriu com era la platja quan hi va arribar: imperfet («feia sol», «hi havia»).' },
        { text:'Vam entrar al restaurant. El local ___ les parets plenes de fotos antigues.', options:['va tenir','tindrà','tenia'], correct:2, explicacions:['El perifràstic presentaria l\'estat com un fet tancat, amb principi i final. Aquí es descriu el que es veia en entrar.','És futur, i el relat és en passat.',null], theory:'Descriu com era el restaurant quan vam entrar: imperfet.' },
      ], },
    { id:'b1-ip15', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Quina forma completa el correu?',
      text:'Hola, Anna! Dissabte vam anar d\'excursió al Montseny. Quan vam arribar al cim, ___ tanta boira que no vèiem res, així que vam baixar de seguida.',
      options:['hi va haver','hi havia','hi haurà'],
      correct:1,
      explicacions:['El perifràstic presentaria la boira com un fet tancat. Aquí descriu l\'escena en el moment d\'arribar al cim, com «no vèiem res».',null,'És futur, i el correu explica el que va passar dissabte.'],
      theory:'La boira descriu com era el cim quan hi vam arribar: imperfet, com «no vèiem res». Els fets de l\'excursió («vam anar», «vam arribar», «vam baixar») van en perifràstic.',
      example:'Quan vam arribar, plovia, així que vam entrar en un bar.',
      variants:[
        { text:'Hola, Anna! Dissabte vam anar d\'excursió al Montseny. Quan vam arribar al cim, hi havia tanta boira que no vèiem res, així que ___ de seguida.', options:['vam baixar','baixarem','baixàvem'], correct:0, explicacions:[null,'És futur, i el correu explica el que va passar dissabte.','«Així que» presenta el fet que va venir després: fa avançar la història, en perifràstic.'], theory:'La boira i «no vèiem res» descriuen l\'escena (imperfet). Baixar és el fet que en resulta: perifràstic.' },
        { text:'Hola, Anna! Dijous vaig anar a veure el pis nou de la Rosa. ___ molt de sol i unes vistes precioses, i de seguida em va agradar.', options:['Va tenir','Tindrà','Tenia'], correct:2, explicacions:['El perifràstic presentaria el sol com un fet tancat. Aquí es descriu com és el pis: imperfet.','És futur, i el correu explica la visita de dijous.',null], theory:'Descriure el pis va en imperfet; els fets de la visita («vaig anar», «em va agradar»), en perifràstic.' },
      ], },
    { id:'b1-ip16', type:'reading', level:'b1', category:'Imperfet i perifràstic B1',
      text:'Aquell estiu, la Mariona treballava en un càmping de la costa. Cada matí obria la recepció a les vuit i atenia els clients que arribaven. Un dia, però, va entrar una dona que buscava la seva filla. La Mariona la va reconèixer de seguida: era la seva professora de piano de quan era petita.',
      question:'Per què «va entrar» és en passat perifràstic?',
      options:['Perquè és una acció que es repetia cada dia','Perquè és un fet concret que trenca la rutina','Perquè descriu com era el càmping'],
      correct:1,
      explicacions:['Això seria un costum, i els costums van en imperfet, com «obria» i «atenia».',null,'Les descripcions van en imperfet («treballava»). «Va entrar» no descriu: explica què va passar.'],
      theory:'«Obria» i «atenia» descriuen la rutina de cada matí (imperfet). «Un dia, però, va entrar» és el fet concret que trenca la rutina i fa avançar la història (perifràstic).',
      example:'Cada dia estudiava a la biblioteca. Un dia, hi va trobar un vell amic.',
      variants:[
        { question:'Quina funció té «atenia els clients» al text?', options:['Explica un fet concret que va passar un dia','Descriu la feina que feia cada dia','Diu el que va fer després de reconèixer la dona'], correct:1, explicacions:['Aquest paper el fa «va entrar», el fet concret d\'un dia. «Atenia», en imperfet, és part de la rutina.',null,'Després de reconèixer-la, el text ja no explica res més. «Atenia» és en imperfet: la rutina de cada matí.'], theory:'«Atenia», com «obria», és en imperfet perquè descriu el que feia cada matí: un costum.' },
        { question:'Per què «era la seva professora» és en imperfet?', options:['Perquè és un fet que va passar un dia concret','Perquè és una acció que fa avançar la història','Perquè descriu qui era aquella dona'], correct:2, explicacions:['El fet concret és «la va reconèixer». «Era» no explica cap fet: diu qui era la dona.','El que fa avançar la història són els perifràstics («va entrar», «la va reconèixer»). «Era» descriu.',null], theory:'«Era» descriu; els perifràstics («va entrar», «la va reconèixer») expliquen el que va passar.' },
      ], },
    { id:'b1-ip17', type:'choice', level:'b1', category:'Imperfet i perifràstic B1',
      question:'Quina forma completa la història?',
      text:'Aquell matí, en Joan esmorzava tranquil·lament, com cada dia. De sobte, ___ el mòbil: era la seva germana, que tenia una notícia.',
      options:['sonava','sona','va sonar'],
      correct:2,
      explicacions:['«De sobte» marca un fet que passa en un moment i trenca la rutina: perifràstic. L\'imperfet el convertiria en fons o en costum.','És present, i la història és en passat.',null],
      theory:'L\'esmorzar és la rutina, el fons (imperfet). El mòbil sona de sobte, enmig: perifràstic.',
      example:'Cada tarda passejava pel parc. Aquell dimarts, però, va trobar una carta al banc.',
      variants:[
        { text:'Aquell matí, en Joan esmorzava tranquil·lament, com ___ cada dia. De sobte, va sonar el mòbil.', options:['feia','farà','va fer'], correct:0, explicacions:[null,'És futur, i la història és en passat.','«Cada dia» parla d\'un costum: imperfet. El perifràstic seria una sola vegada.'], theory:'«Com feia cada dia»: un costum, en imperfet.' },
        { text:'En Joan va agafar el mòbil. ___ la seva germana, que tenia una notícia: s\'havia apuntat a la marató.', options:['Va ser','Era','Serà'], correct:1, explicacions:['Aquí no s\'explica cap fet: es diu qui trucava. Això és descripció, en imperfet.',null,'És futur, i la història és en passat.'], theory:'Dir qui trucava és descriure l\'escena: imperfet, com «tenia una notícia».' },
      ], },

    // ── PRONOMS FEBLES B1 ──
    { id:'b1-pf1', type:'choice', level:'b1', category:'Pronoms febles B1',
      question:'Quin pronom substitueix correctament el complement subratllat?',
      text:'«Vas <u>al gimnàs</u>?» → «Sí, ___ vaig cada dia.»',
      options:['el','hi','en'],
      correct:1,
      variants:[
        { text:'«Vas <u>a la piscina</u>?» → «Sí, ___ vaig cada dimecres.»', options:['hi','en','el'], correct:0 },
        { text:'«Has anat <u>a la reunió</u>?» → «Sí, ___ vaig anar a les deu.»', options:['en','el','hi'], correct:2 },
      ],
      theory:"«Hi» substitueix el lloc al qual es va («anar a»).", example:"«Vas al mercat?» «Sí, hi vaig ara.»" },

    { id:'b1-pf2', type:'choice', level:'b1', category:'Pronoms febles B1',
      question:'Completa amb el pronom correcte:',
      text:'«Vols més arròs?» → «Sí, ___ vull una mica.»',
      options:['el','hi','en'],
      correct:2,
      variants:[
        { text:'«Vols més pa?» → «No, no ___ vull.»', options:['en','hi','el'], correct:0, theory:"«En» substitueix un CD sense article (partitiu): «No vull pa» → «No en vull»." },
        { text:'«Tens germans?» → «Sí, ___ tinc dos.»', options:['hi','el','en'], correct:2, theory:"«En» substitueix un CD sense article, també quan porta un numeral: «Tinc dos germans» → «En tinc dos». El numeral es queda a la frase." },
      ],
      theory:"«En» substitueix un CD partitiu (sense article, quantitat indeterminada). «Arròs» sense article → «en vull».", example:"«Tens pa?» «Sí, en tinc.»" },

    { id:'b1-pf3', type:'fill', level:'b1', category:'Pronoms febles B1',
      question:"Substitueix el complement subratllat pel pronom adequat: «Parlo molt <u>de la meva feina</u>.»",
      sentence:'___ parlo molt.',
      display:'pronom feble adequat',
      answers:['en'],
      variants:[
        { question:"Substitueix el complement subratllat pel pronom adequat: «Vinc <u>de la biblioteca</u>.»", sentence:'___ vinc ara mateix.', display:'pronom feble adequat', answers:['en'], theory:"«En» substitueix el lloc d'on es ve, introduït per «de»: «Vinc de la biblioteca» → «En vinc»." },
        { question:"Substitueix el complement subratllat pel pronom adequat: «Tinc ganes <u>de vacances</u>.»", sentence:'___ tinc moltes.', display:'pronom feble adequat', answers:['en'], theory:"«En» substitueix complements introduïts per «de»: «Tinc ganes de vacances» → «En tinc ganes»." },
      ],
      theory:"«Parlar de + cosa» → pronom «en». «En parlo molt» substitueix «de la meva feina».", example:"«Parles de política?» «Sí, en parlo.»" },

    { id:'b1-pf4', type:'choice', level:'b1', category:'Pronoms febles B1',
      question:'Tria l\'opció que usa correctament el pronom feble:',
      text:'Vull comprar-___ tres, de pomes.',
      options:['en','hi','ne'],
      correct:2,
      variants:[
        { question:'Tria la forma enclítica correcta per a «en» darrere d\'infinitiu:', text:'He de menjar-___ cinc, de nous.', options:['hi','ne','en'], correct:1 },
        { question:'Quina frase és correcta en català?', text:'', options:["Puc comprar-ne tres, de taronges.","Puc comprar-en tres, de taronges.","Ne puc comprar tres, de taronges."], correct:0 },
      ],
      theory:"Davant del verb: «En vull tres». Darrere de l'infinitiu (enclític), «en» pren la forma «ne» unida amb guionet: «Vull comprar-ne tres». Fora de posició enclítica, la forma és «en».", example:"Vull menjar-ne. / Puc comprar-ne dos. / En tinc molts (davant del verb)." },

    { id:'b1-pf5', type:'reading', level:'b1', category:'Pronoms febles B1',
      text:'—Has estat mai a Menorca?\n—Sí, hi vaig anar fa dos estius. Em va agradar molt. M\'hi podria quedar per sempre!\n—I hi tornaràs?\n—Segur que sí!',
      question:'Quina funció té «hi» a «m\'hi podria quedar»?',
      options:['Substitueix una quantitat de cosa','Substitueix un complement de lloc (a Menorca)','Substitueix un complement introduït per «de»'],
      correct:1, theory:"«Hi» pot indicar lloc (referit a Menorca ja esmentat). «Quedar-s'hi» = quedar-se en aquell lloc.", example:"«Et quedes a casa?» «Sí, m'hi quedo.»" },

    { id:'b1-pf6', type:'fill', level:'b1', category:'Pronoms febles B1',
      question:'Completa amb «en» o «hi»:',
      text:'Alguns verbs com pensar, confiar o fixar-se introdueixen el complement amb «en»; el pronom feble que el substitueix no és el mateix que el dels complements amb «de».',
      sentence:"Penses molt en els teus amics? — Sí, ___ penso molt.",
      display:'pronom feble adequat',
      answers:['hi'],
      variants:[
        { text:'Alguns verbs com pensar, confiar o fixar-se introdueixen el complement amb «en»; el pronom feble que el substitueix no és el mateix que el dels complements amb «de».', sentence:"Confies en el teu equip? — Sí, ___ confio plenament.", display:'pronom feble adequat', answers:['hi'] },
        { text:'Alguns verbs com pensar, confiar o fixar-se introdueixen el complement amb «en»; el pronom feble que el substitueix no és el mateix que el dels complements amb «de».', sentence:"T'has fixat en el detall? — Sí, ja m'___ he fixat.", display:'pronom feble adequat', answers:['hi'] },
      ],
      theory:"«Pensar en + persona/cosa» → pronom «hi». «En» s'usa per a complements amb «de».", example:"«Hi penso sempre, en tu.» (pensar en tu → hi)" },

    // ── VERBS IRREGULARS B1 ──
    { id:'b1-vi1', type:'fill', level:'b1', category:'Verbs irregulars B1',
      question:'Conjuga el verb en la persona indicada (present d\'indicatiu):',
      text:'El verb «fer» és un dels verbs irregulars més freqüents en català. La 1a persona del singular té una forma especial que no segueix el patró regular dels verbs en -er.',
      sentence:'Jo ___ (fer) els deures cada vespre.',
      display:'fer → 1a persona singular',
      answers:['faig','faç'],
      variants:[
        { text:'El verb «anar» és un dels verbs irregulars més freqüents en català. La 1a persona del singular del present té una forma especial que no coincideix amb la castellana.', sentence:'Jo ___ (anar) a la feina amb bicicleta.', display:'anar → 1a persona singular', answers:['vaig'], theory:"«Anar» és irregular: jo vaig, tu vas, ell va, nosaltres anem, vosaltres aneu, ells van.", example:'Vaig al mercat cada dissabte. / Ells van a l\'escola a peu.' },
        { text:'El verb «venir» és un dels verbs irregulars més freqüents en català. La 1a persona del singular del present té una forma especial.', sentence:'Jo ___ (venir) de la feina a les sis.', display:'venir → 1a persona singular', answers:['vinc'], theory:"«Venir» és irregular: jo vinc, tu vens, ell ve, nosaltres venim, vosaltres veniu, ells venen.", example:'Vinc de Girona. / Vens a sopar dissabte?' },
      ],
      theory:"«Fer» és irregular: jo faig, tu fas, ell fa, nosaltres fem, vosaltres feu, ells fan.", example:"Jo faig el sopar. / Ell fa molt de soroll.", formes:{ 'faç':{ etiqueta:'balear', nota:"«Faç» és la 1a persona del present de «fer» en balear i en alguns parlars valencians; la general és «faig».", font:'GEIEC 5.5.1 c' } } },

    { id:'b1-vi2', type:'choice', level:'b1', category:'Verbs irregulars B1',
      question:'Quina és la forma correcta de «venir» en primera persona del plural?',
      text:'El verb «venir» en català és irregular. Atenció a les interferències del castellà: les formes catalanes no coincideixen amb les castellanes i cal conèixer-les bé.',
      options:['vins','venimos','venín','venim'],
      correct:3,
      variants:[
        { question:'Quina és la forma correcta de «venir» en tercera persona del plural?', options:['vienes','vénen','venen','vinen'], correct:2, theory:"«Venen» és la 3a persona del plural de «venir» en present. No és «vienen» (castellà) ni «vinen». I s'escriu sense accent: «vénen» és la grafia d'abans del 2017.", example:"Els meus cosins venen demà. / Venen tots a sopar a casa." },
        { question:'Quina és la forma correcta de «tenir» en primera persona del plural?', text:'El verb «tenir» és irregular. Atenció a les interferències del castellà.', options:['tenim','tenemos','tenin','tenis'], correct:0, theory:"«Tenim» és la 1a persona del plural de «tenir» en present. No és «tenemos» (castellà).", example:"Tenim molta feina aquesta setmana. / Nosaltres tenim un gos." },
      ],
      theory:"«Venim» és la 1a persona del plural de «venir» en present. No és «venimos» (castellà).", example:"Venim d'Alemanya. / Nosaltres venim a peu." },

    { id:'b1-vi3', type:'fill', level:'b1', category:'Verbs irregulars B1',
      question:'Escriu la forma correcta:',
      text:'El verb «saber» és irregular en present. La 1a persona és «sé», però la 3a persona del singular té una forma pròpia que cal no confondre amb la de «poder» o «voler».',
      sentence:'Ella ___ (saber) molt bé on és el mercat.',
      display:'saber → present, 3a persona singular',
      answers:['sap'],
      variants:[
        { text:'El verb «voler» és irregular en present. La 3a persona del singular té una forma pròpia que cal no confondre amb la del subjuntiu.', sentence:'Ell ___ (voler) anar al cinema, però no té diners.', display:'voler → present, 3a persona singular', answers:['vol'], theory:"«Voler» en present: jo vull, tu vols, ell vol, nosaltres volem, vosaltres voleu, ells volen.", example:'La Marta vol estudiar medicina.' },
        { text:'El verb «poder» és irregular en present. La 3a persona del singular té una forma pròpia que cal no confondre amb la del subjuntiu (amb «pugu-»).', sentence:'La meva germana no ___ (poder) venir: treballa fins tard.', display:'poder → present, 3a persona singular', answers:['pot'], theory:"«Poder» en present: jo puc, tu pots, ell pot, nosaltres podem, vosaltres podeu, ells poden.", example:'En Pau no pot venir a sopar.' },
      ],
      theory:"«Saber» en present: jo sé, tu saps, ell sap, nosaltres sabem, vosaltres sabeu, ells saben.", example:"Ell sap parlar quatre idiomes." },

    { id:'b1-vi4', type:'choice', level:'b1', category:'Verbs irregulars B1',
      question:'Quina forma de «poder» és correcta per a «ells»?',
      text:'El verb «poder» és irregular en present d\'indicatiu. Les formes del subjuntiu (amb «pugu-») són correctes en subjuntiu, però la 3a persona del plural del present d\'indicatiu segueix un altre patró.',
      options:['puguen','poden','pugan','podin'],
      correct:1,
      variants:[
        { question:'Quina forma de «poder» és correcta per a «vosaltres»?', text:'El verb «poder» és irregular en present d\'indicatiu. Les formes amb «pugu-» pertanyen al subjuntiu; el present d\'indicatiu segueix un altre patró, i cada persona té la seva terminació.', options:['puguen','podin','podeu','podem'], correct:2 },
        { question:'Quina forma de «saber» és correcta per a «ells»?', text:'El verb «saber» és irregular en present d\'indicatiu. La 3a persona del plural no segueix el patró del subjuntiu.', options:['sapen','saben','sapien','sàpiguen'], correct:1, theory:"«Saber» en present d'indicatiu: jo sé, tu saps, ell sap, nosaltres sabem, vosaltres sabeu, ells saben. «Sàpiguen» és una forma del subjuntiu («que ells sàpiguen»), no de l'indicatiu.", example:"Ells saben parlar tres idiomes." },
      ],
      theory:"«Poder» en present: jo puc, tu pots, ell pot, nosaltres podem, vosaltres podeu, ells poden. «Puguin» (i la variant «puguen») són formes del present de subjuntiu («que ells puguin»), no de l'indicatiu. «Pugan» i «podin» no existeixen.", example:"Ells poden venir demà si volen." },

    { id:'b1-vi5', type:'reorder', level:'b1', category:'Verbs irregulars B1',
      question:'Ordena per formar una frase correcta:',
      parts:['volem','els meus amics i jo','aprendre','català molt bé'],
      correct:[1,0,2,3], theory:"Subjecte + verb conjugat (1a pl. de «voler»: «volem») + infinitiu + complement.", example:"Els meus amics i jo volem aprendre català molt bé." },

    { id:'b1-vi6', type:'choice', level:'b1', category:'Verbs irregulars B1',
      question:"Quin és el paradigma complet correcte del present de «tenir»?",
      options:[
        'tinc, tens, té, tenim, teneu, tinen',
        'tinc, tens, té, tenim, teniu, tenen',
        'tenc, tens, te, tenim, teniu, tene'
      ],
      correct:1,
      variants:[
        { question:'Quin és el paradigma complet correcte del present de «venir»?', options:['vinc, vens, ve, venim, veniu, venen','vinc, véns, ve, venim, veniu, vénen','vinc, vens, vé, venim, veneu, venen'], correct:0, theory:"«Venir» és irregular: vinc (1a sg.), vens (2a), ve (3a), venim (1a pl.), veniu (2a pl.), venen (3a pl.). «Vens» i «venen» s'escriuen sense accent des del 2017 (abans, «véns» i «vénen»), «ve» no en porta, i la 2a pl. és «veniu» (no «veneu»).", example:"Jo vinc de la feina. Ella ve amb nosaltres. Vosaltres veniu demà? Ells venen tard." },
        { question:'Quin és el paradigma complet correcte del present de «poder»?', options:['puc, pots, pot, podem, podeu, poden','puc, pucs, pot, podim, podeu, puden','puig, puts, pot, podem, podeu, puguen'], correct:0, theory:"«Poder» és irregular: puc (1a sg.), pots (2a), pot (3a), podem (1a pl.), podeu (2a pl.), poden (3a pl.). La 1a persona és «puc» (no «puig»), i el plural manté el radical «pod-» (no «podim» ni «puden»).", example:"Jo no puc venir. Tu pots entrar. Vosaltres podeu seure aquí." },
      ],
      theory:"«Tenir» és irregular: tinc (1a sg.), tens (2a), té (3a), tenim (1a pl.), teniu (2a pl.), tenen (3a pl.). Atenció: 2a pl. és «teniu» (no «teneu») i 3a pl. és «tenen» (no «tinen»).",
      example:"Jo tinc fred. Ell té raó. Vosaltres teniu sort. Ells tenen pressa." },

    // ── CONNECTORS B1 ──
    { id:'b1-con1', type:'choice', level:'b1', category:'Connectors B1',
      question:'Quin connector indica causa?',
      text:'No vull sortir ___ fa molt de fred.',
      options:['per tant','ja que','en canvi'],
      correct:1,
      variants:[
        { text:'No et sento ___ parles molt baix.', options:['per tant','en canvi','ja que'], correct:2 },
        { text:'Porta un paraigua ___ sembla que plourà.', options:['ja que','per tant','en canvi'], correct:0 },
      ],
      theory:"«Ja que» introdueix la causa. «Per tant» indica conseqüència. «En canvi» indica contrast.", example:'No vaig poder venir ja que tenia febre.' },

    { id:'b1-con2', type:'fill', level:'b1', category:'Connectors B1',
      question:'Omple amb el connector adequat (contrast):',
      sentence:"M'agrada la muntanya; ___, el mar és més relaxant per a mi.",
      display:'connector de contrast',
      answers:['tanmateix','en canvi','no obstant això','no obstant','això no obstant'],
      variants:[
        { sentence:"El meu germà prefereix la ciutat; ___, jo m'estimo més viure al poble.", display:'connector de contrast', answers:['en canvi','tanmateix','no obstant això','no obstant','això no obstant'] },
        { sentence:"L'examen semblava fàcil; ___, molts alumnes el van suspendre.", display:'connector de contrast', answers:['tanmateix','no obstant això','no obstant','això no obstant','amb tot'], theory:"«Tanmateix», «no obstant això» i «amb tot» expressen contrast i van entre pauses: «; tanmateix,». «Però» també indica contrast, però no s'escriu seguit de coma i per això no encaixa en aquest patró." },
      ],
      theory:"«Tanmateix», «en canvi» i «no obstant això» expressen contrast i van entre pauses: «; tanmateix,». «Però» també indica contrast, però no s'escriu seguit de coma i per això no encaixa en aquest patró.", example:"El pla era bo; tanmateix, va fracassar." },

    { id:'b1-con3', type:'reorder', level:'b1', category:'Connectors B1',
      question:'Ordena per formar una seqüència lògica:',
      parts:['Finalment, va aconseguir el treball dels seus somnis.','Primer, va fer el currículum i el va enviar.','Més tard, va practicar molt per a l\'entrevista.','Després, li van proposar una entrevista.'],
      correct:[1,3,2,0], theory:"Connectors d'ordre temporal: «primer» obre la seqüència, «després» i «més tard» la fan avançar i «finalment» la tanca. «Després» i «més tard» són intercanviables: l'ordre dels passos del mig el decideix el contingut. Atenció: «a més» expressa addició lògica, no seqüència cronològica.", example:"Primer vaig estudiar, després vaig fer l'examen, finalment vaig celebrar-ho." },

    { id:'b1-con4', type:'choice', level:'b1', category:'Connectors B1',
      question:'Quina frase usa incorrectament el connector?',
      options:["Va estudiar molt; per tant, va aprovar.","No va venir perquè tenia febre.","Va fer fred; perquè no van sortir."],
      correct:2,
      variants:[
        { options:["Com que plovia molt, no vam sortir.","No van venir per tant tenien molt de treball.","No va poder dormir perquè feia molta calor."], correct:1 },
        { options:["Va ploure molt; per consegüent, el concert es va cancel·lar.","Va ploure molt; ja que, el concert es va cancel·lar.","Va ploure molt, però el concert no es va cancel·lar."], correct:1, theory:"«Ja que» introdueix una causa, i aquí el que ve darrere és una conseqüència. Cal un connector consecutiu: «Va ploure molt; per consegüent, el concert es va cancel·lar.»" },
      ],
      theory:"«Perquè» introdueix la causa en una frase subordinada, no una frase principal. Cal dir: «Va fer fred; per tant, no van sortir.»", example:"Correcte: «No van sortir perquè feia fred.» / «Feia fred; per tant, no van sortir.»" },

    { id:'b1-con5', type:'reading', level:'b1', category:'Connectors B1',
      text:"La contaminació de l'aire és un problema greu a les grans ciutats. A causa dels cotxes i de la indústria, la qualitat de l'aire ha empitjorat molt. Tanmateix, alguns municipis han pres mesures importants. Per exemple, han creat zones de baixes emissions. A més, han ampliat el transport públic. Per tant, la situació podria millorar en els propers anys.",
      question:'Quantes relacions lògiques diferents s\'estableixen al text?',
      options:['Causa, conseqüència, condició i finalitat','Causa, contrast, addició i conseqüència','Causa, contrast, ordre i comparació'],
      correct:1, theory:"«A causa de» (causa) / «Tanmateix» (contrast) / «A més» (addició) / «Per tant» (conseqüència).", example:"Identifica el connector → identifica la relació lògica." },

    { id:'b1-con6', type:'fill', level:'b1', category:'Connectors B1',
      question:'Tria el connector de conseqüència adequat:',
      text:'Els connectors de conseqüència lliguen una causa amb el seu resultat lògic. Quin encaixa en un registre formal per introduir la conseqüència?',
      sentence:"Ha après molt de vocabulari nou; ___, pot llegir textos més complexos.",
      display:'connector de conseqüència (registre formal)',
      answers:['per tant','per això','així doncs','en conseqüència','per consegüent'],
      variants:[
        { sentence:"La carretera estava tallada; ___, vam haver de fer un llarg desviament.", display:'connector de conseqüència (registre formal)', answers:['per tant','per això','així doncs','en conseqüència','per consegüent'] },
        { sentence:"Va plegar tard de la feina; ___, no va arribar a temps al sopar.", display:'connector de conseqüència (registre formal)', answers:['per tant','per això','així doncs','en conseqüència','per consegüent'] },
      ],
      theory:"«Per tant», «per això» i «així doncs» introdueixen la conseqüència d'allò que s'ha dit abans.", example:"Va treballar molt; per tant, va tenir èxit." },

    // ── FUTUR I CONDICIONAL B1 ──
    { id:'b1-fc1', type:'fill', level:'b1', category:'Futur i condicional B1',
      question:'Escriu la forma de futur correcta:',
      text:'El verb «fer» és irregular no només en present sinó també en futur: la base canvia respecte a l\'infinitiu. Recorda com es forma.',
      sentence:'Demà ___ (fer) molt bon temps, diuen a la ràdio.',
      display:'fer → 3a persona singular futur',
      answers:['farà'],
      variants:[
        { text:'El verb «venir» és irregular en futur: la base canvia respecte a l\'infinitiu. Recorda com es forma.', sentence:'La meva cosina ___ (venir) a visitar-nos la setmana que ve.', display:'venir → 3a persona singular futur', answers:['vindrà'], theory:"«Venir» és irregular al futur: vindré, vindràs, vindrà, vindrem, vindreu, vindran.", example:'Demà vindré més d\'hora. / Per Nadal vindran els cosins.' },
        { text:'El verb «tenir» és irregular en futur: la base canvia respecte a l\'infinitiu. Recorda com es forma.', sentence:'L\'any que ve ___ (tenir, jo) més temps per a les meves aficions.', display:'tenir → 1a persona singular futur', answers:['tindré'], theory:"«Tenir» és irregular al futur: tindré, tindràs, tindrà, tindrem, tindreu, tindran.", example:'Demà tindrem examen. / Quan tindràs vacances?' },
      ],
      theory:"«Fer» és irregular al futur: faré, faràs, farà, farem, fareu, faran.", example:"Demà farà sol. / L'any que ve faré un viatge." },

    { id:'b1-fc2', type:'choice', level:'b1', category:'Futur i condicional B1',
      question:'Quina frase expressa un desig educat?',
      text:'En català, el condicional s\'usa per fer peticions de manera cortesa i suavitzada. És l\'equivalent del «would like» en anglès o del «quisiera» en castellà formal.',
      options:["Vull un cafè!","Voldria un cafè.","Dona'm un cafè."],
      correct:1,
      variants:[
        { options:["Voldria reservar una taula per a quatre.","Reserva'm una taula per a quatre.","Vull que em reservis una taula."], correct:0 },
        { options:["Parla'm amb el director.","Vull parlar amb el director.","Voldria parlar amb el director."], correct:2 },
      ],
      theory:"El condicional «voldria» suavitza la petició i la fa educada. És equivalent a «would like» en anglès.", example:"Voldria reservar una taula per a dos, si us plau." },

    { id:'b1-fc3', type:'fill', level:'b1', category:'Futur i condicional B1',
      question:'Completa amb el condicional:',
      sentence:"Si tingués més temps, ___ (estudiar) música.",
      display:'estudiar → 1a pers. sing. condicional',
      answers:['estudiaria'],
      variants:[
        { sentence:"Si tingués més diners, ___ (viatjar) per tot el món.", display:'viatjar → 1a pers. sing. condicional', answers:['viatjaria'] },
        { sentence:"Si visqués a la costa, ___ (nedar) al mar cada matí.", display:'nedar → 1a pers. sing. condicional', answers:['nedaria'] },
      ],
      theory:"Condicional en -ia: estudiar → estudiaria. S'usa per a hipòtesis sobre el present.", example:"Si pogués, viuria a la muntanya." },

    { id:'b1-fc4', type:'choice', level:'b1', category:'Futur i condicional B1',
      question:'Quin temps verbal és el correcte?',
      text:"Si tens fred, ___ la finestra.",
      options:['tancaries','tanquis','tanca'],
      correct:2,
      variants:[
        { text:'Si et sents malament, ___.', options:['descansares','descansis','descansa'], correct:2, theory:"En les condicionals reals (si + present d'indicatiu), quan es dona un consell o una instrucció, la forma natural de la conseqüència és l'imperatiu: «descansa». ✗ «Descansis» (present de subjuntiu) no escau en la conseqüència d'una condicional real. ✗ «Descansares» (imperfet de subjuntiu valencià, equivalent a «descansessis») és propi de la condició de les condicionals irreals." },
        { text:'Si tens set, ___ una mica d\'aigua.', options:['beuries','beu','beguessis'], correct:1, theory:"En les condicionals reals (si + present d'indicatiu), quan es dona un consell o una instrucció, la forma natural de la conseqüència és l'imperatiu: «beu». ✗ «Beuries» (condicional) és propi de les condicionals irreals: «Si tinguessis set, beuries aigua». ✗ «Beguessis» (imperfet de subjuntiu) és propi de la condició de les condicionals irreals, no de la conseqüència." },
      ],
      theory:"En les condicionals reals (si + present d'indicatiu), l'apòdosi va en imperatiu, present o futur d'indicatiu. Aquí, com que es dona una instrucció, la forma natural és l'imperatiu «tanca». ✗ «Tancaries» (condicional) és propi de les condicionals irreals: «Si tinguessis fred, tancaries la finestra». ✗ «Tanquis» (present de subjuntiu) no escau en l'apòdosi d'una condicional real.", example:"Si tens gana, menja alguna cosa." },

    { id:'b1-fc5', type:'reading', level:'b1', category:'Futur i condicional B1',
      text:"—Quin seria el teu treball ideal?\n—M'agradaria ser periodista. Viatjaria molt i escriuria sobre cultures diferents. A més, podria conèixer persones molt interessants. I tu?\n—Jo voldria treballar en una editorial. Corregiria texts i descobriria nous autors.",
      question:'Quina funció gramatical tenen els condicionals del text?',
      options:['Expressen accions passades que ja no es fan','Expressen hipòtesis sobre un futur ideal imaginat','Expressen ordres i instruccions'],
      correct:1, theory:"El condicional «m'agradaria», «viatjaria», «escriuria», «podria», «voldria», «corregiria» expressen hipòtesis sobre un futur desitjat o imaginat.", example:"«Viuria a París si pogués» → hipòtesi sobre el futur." },

    { id:'b1-fc6', type:'fill', level:'b1', category:'Futur i condicional B1',
      question:'Forma el futur correcte:',
      sentence:"L'any que ve ___ (poder) anar de vacances a Grècia.",
      display:'poder → 1a pers. sing. futur',
      answers:['podré'],
      variants:[
        { sentence:"Quan acabi els estudis, ___ (poder, jo) buscar una bona feina.", display:'poder → 1a pers. sing. futur', answers:['podré'] },
        { text:'El verb «saber» és irregular en futur: la base canvia respecte a l\'infinitiu. Recorda com es forma.', sentence:"Demà ja ___ (saber, jo) els resultats de l'examen.", display:'saber → 1a pers. sing. futur', answers:['sabré'], theory:"«Saber» és irregular al futur: sabré, sabràs, sabrà, sabrem, sabreu, sabran." },
      ],
      theory:"«Poder» és irregular al futur: podré, podràs, podrà, podrem, podreu, podran.", example:"Demà podré venir a la reunió." },

    // ── PERÍFRASIS B1 ──
    { id:'b1-per1', type:'choice', level:'b1', category:'Perífrasis B1',
      question:'Quina perífrasi expressa obligació?',
      text:'___ presentar el passaport a la frontera.',
      options:['Vull','He de','Acabo de'],
      correct:1,
      variants:[
        { text:'___ presentar la documentació a secretaria.', options:['He de','Vull','Acabo de'], correct:0 },
        { text:'Per aprovar l\'examen, ___ treballar molt.', options:['acabes de','vols','has de'], correct:2 },
      ],
      theory:"«Haver de + infinitiu» expressa obligació. «Voler» és voluntat. «Acabar de» indica acció recentment acabada.", example:"He de pagar la factura avui." },

    { id:'b1-per2', type:'fill', level:'b1', category:'Perífrasis B1',
      question:'Omple amb la perífrasi correcta per indicar una acció recent:',
      sentence:'___ (dinar). Ara no puc menjar res més.',
      display:"acabar de + infinitiu (1a pers. sing.)",
      answers:['Acabo de dinar','Acabe de dinar','Acab de dinar'],
      formes:{
        'Acabe de dinar':{ etiqueta:'valencià', nota:"«Acabe» és la 1a persona del present en valencià; la general és «acabo».", font:'GEIEC 5.3.1' },
        'Acab de dinar':{ etiqueta:'balear', nota:"«Acab» és la 1a persona del present en balear; la general és «acabo».", font:'GEIEC 5.3.1' } },
      variants:[
        { sentence:'___ (arribar). Encara no m\'he tret l\'abric.', display:"acabar de + infinitiu (1a pers. sing.)", answers:['Acabo d\'arribar','Acabe d\'arribar','Acab d\'arribar'],
          formes:{
            'Acabe d\'arribar':{ etiqueta:'valencià', nota:"«Acabe» és la 1a persona del present en valencià; la general és «acabo».", font:'GEIEC 5.3.1' },
            'Acab d\'arribar':{ etiqueta:'balear', nota:"«Acab» és la 1a persona del present en balear; la general és «acabo».", font:'GEIEC 5.3.1' } } },
        { sentence:'___ (parlar) amb ella. M\'ha dit que ve de seguida.', display:"acabar de + infinitiu (1a pers. sing.)", answers:['Acabo de parlar','Acabe de parlar','Acab de parlar'],
          formes:{
            'Acabe de parlar':{ etiqueta:'valencià', nota:"«Acabe» és la 1a persona del present en valencià; la general és «acabo».", font:'GEIEC 5.3.1' },
            'Acab de parlar':{ etiqueta:'balear', nota:"«Acab» és la 1a persona del present en balear; la general és «acabo».", font:'GEIEC 5.3.1' } } },
      ],
      theory:"«Acabar de + infinitiu» expressa una acció que s'ha realitzat fa molt poc temps.", example:"Acabo d'arribar. / Acabes de telefonar?" },

    { id:'b1-per3', type:'choice', level:'b1', category:'Perífrasis B1',
      question:'Quina frase és incorrecta en català?',
      options:["He de fer la compra.","Tinc que fer la compra.","Cal que faci la compra."],
      correct:1,
      variants:[
        { options:["He d'estudiar per a l'examen.","Tinc que estudiar per a l'examen.","Cal que estudiï per a l'examen."], correct:1, theory:"«Tenir que» és un calc del castellà «tener que» i no és normatiu en català. ✓ «He d'estudiar» és la forma correcta per a l'obligació personal. ✓ «Cal que estudiï» (cal + subjuntiu) és una alternativa impersonal correcta. Atenció: «tenir de» (sense «que») s'evita en els registres formals." },
        { options:["Tenim que parlar de les vacances.","Hem de parlar de les vacances.","Cal que parlem de les vacances."], correct:0, theory:"«Tenir que» és un calc del castellà «tener que» i no és normatiu en català. ✓ «Hem de parlar» és la forma correcta per a l'obligació personal. ✓ «Cal que parlem» (cal + subjuntiu) és una alternativa impersonal correcta. Atenció: «tenir de» (sense «que») s'evita en els registres formals." },
      ],
      theory:"«Tenir que» és un calc del castellà «tener que» i no és normatiu en català. ✓ «He de fer la compra» és la forma correcta per a l'obligació personal. ✓ «Cal que faci la compra» (cal + subjuntiu) és una alternativa impersonal correcta. Atenció: «Tinc de...» (sense «que») tampoc és normatiu en la majoria de contextos.", example:"He de trucar a la meva mare. / Ha de venir demà. / Cal que faci els deures." },

    { id:'b1-per4', type:'fill', level:'b1', category:'Perífrasis B1',
      question:'Completa amb la perífrasi d\'acció en curs:',
      sentence:'No la molestis! ___ (estudiar) per a l\'examen de demà.',
      display:'estar + gerundi (3a pers. sing.)',
      answers:['Està estudiant'],
      variants:[
        { sentence:'No facis soroll! El nadó ___ (dormir) a l\'habitació.', display:'estar + gerundi (3a pers. sing.)', answers:['està dormint'] },
        { sentence:'No els truquis ara: ___ (sopar) tots junts.', display:'estar + gerundi (3a pers. pl.)', answers:['estan sopant'] },
      ],
      theory:"«Estar + gerundi» indica que l'acció es desenvolupa en aquest mateix moment.", example:"Estic menjant. / Esteu treballant?" },

    { id:'b1-per5', type:'reading', level:'b1', category:'Perífrasis B1',
      text:'La Neus acaba de trobar feina en una empresa nova. Avui ha de signar el contracte i ha d\'anar a comprar roba nova per al primer dia. Ara mateix està preparant la documentació que li han demanat. Per fi deixarà de treballar en torns.',
      question:'Quantes perífrasis verbals apareixen al text i quins valors expressen?',
      options:['Quatre: acció recent, obligació, acció en curs i fi d\'un hàbit','Cinc: acció recent, obligació (×2), acció en curs i fi d\'un hàbit','Sis: acció recent, obligació (×2), acció en curs, futur i fi d\'un hàbit'],
      correct:1, theory:'Hi ha cinc perífrasis: «acaba de trobar» (acció recent), «ha de signar» i «ha d\'anar» (obligació ×2), «està preparant» (acció en curs) i «deixarà de treballar» (fi d\'un hàbit). «Deixarà» és el futur de l\'auxiliar, no una perífrasi més.', example:"Identificar cada perífrasi: auxiliar + infinitiu/gerundi → valor aspectual o modal." },

    { id:'b1-per6', type:'choice', level:'b1', category:'Perífrasis B1',
      question:'Quina perífrasi indica intenció de fer una cosa?',
      text:'Avui a la nit ___ preparar l\'examen.',
      options:["penso","acabo de","deixo de"],
      correct:0,
      variants:[
        { text:'Demà ___ trucar el meu amic per felicitar-lo.', options:['deixo de','penso','acabo de'], correct:1 },
        { text:'L\'any que ve ___ canviar de feina.', options:['acabo de','deixo de','penso'], correct:2 },
      ],
      theory:"«Pensar + infinitiu» expressa intenció o pla. Atenció: «anar a + infinitiu» amb valor de futur («vaig a estudiar») és un calc del castellà; en català només és correcte en passat («anava a estudiar quan...»).", example:"Penso trucar-li aquesta tarda. / Pensem anar-hi aviat." },

    // ── SUBORDINADES B1 ──
    { id:'b1-sub1', type:'choice', level:'b1', category:'Subordinades B1',
      question:'Tria la forma que completa la frase:',
      text:'Quan ___ de la feina, et trucaré.',
      options:['sortiria','surts','surti'],
      correct:2,
      variants:[
        { text:'Quan ___ la paella, posa-la a la taula.', options:['estaria','estigui','està'], correct:1, theory:"En una temporal amb «quan» referida al futur, el més habitual és el present de subjuntiu: «quan estigui». ✗ «Estaria» (condicional) només hi va quan la frase parla del passat. ✗ «Està» (present d'indicatiu) expressa un fet habitual, no una acció futura. El futur d'indicatiu («quan estarà») també s'admet, però avui és menys habitual." },
        { text:'Avisa\'m quan ___ els resultats.', options:['sàpigues','sabries','saps'], correct:0, theory:"En una temporal amb «quan» referida al futur, el més habitual és el present de subjuntiu: «quan sàpigues». ✗ «Sabries» (condicional) només hi va quan la frase parla del passat. ✗ «Saps» (present d'indicatiu) expressa un fet habitual, no una acció futura. El futur d'indicatiu («quan sabràs») també s'admet, però avui és menys habitual." },
      ],
      theory:"En una temporal amb «quan» referida al futur, el més habitual és el present de subjuntiu: «quan surti». ✗ «Sortiria» (condicional) només hi va quan la frase parla del passat: «Va dir que em trucaria quan sortiria». ✗ «Surts» (present d'indicatiu) expressa un fet habitual, no una acció futura. El futur d'indicatiu («quan sortiré») també s'admet, però avui és menys habitual.", example:"Quan arribi, avisa'm. / Quan tingui temps, vindré." },

    { id:'b1-sub2', type:'fill', level:'b1', category:'Subordinades B1',
      question:'Omple amb el mode verbal correcte (indicatiu o subjuntiu):',
      text:'La conjunció «perquè» pot expressar causa (amb indicatiu) o finalitat (amb subjuntiu). Aquí la intenció és la finalitat: amb quin mode va el verb?',
      sentence:"T'ho explico perquè ho ___ (saber, 2a pers. sing.).",
      display:'saber (2a pers. sing.) — tria el mode segons la finalitat',
      answers:['sàpigues','sàpies'],
      formes:{ 'sàpies':{ etiqueta:'valencià', nota:"«Sàpies» és la forma valenciana (i eivissenca); en registre formal s'estén «sàpigues».", font:'GEIEC 5.5.1, 5.5.4' } },
      variants:[
        { text:'La conjunció «perquè» pot expressar causa (amb indicatiu) o finalitat (amb subjuntiu). Aquí la intenció és la finalitat: amb quin mode va el verb?', sentence:"Et deixo els apunts perquè els ___ (estudiar, 2a pers. sing.) abans de l'examen.", display:'estudiar (2a pers. sing.) — tria el mode segons la finalitat', answers:['estudiïs'] },
        { text:'La conjunció «perquè» pot expressar causa (amb indicatiu) o finalitat (amb subjuntiu). Aquí la intenció és la finalitat: amb quin mode va el verb?', sentence:"Parla més fluix perquè el nadó no es ___ (despertar, 3a pers. sing.).", display:'despertar (3a pers. sing.) — tria el mode segons la finalitat', answers:['desperti','desperte'],
          formes:{ 'desperte':{ etiqueta:'valencià', nota:"«Desperte» és el present de subjuntiu valencià, tan acceptable com «desperti».", font:'GEIEC 5.3.3' } } },
      ],
      theory:"«Perquè» final + canvi de subjecte → subjuntiu. «Perquè» causal + indicatiu.", example:"Ho faig perquè aprenguis. (final, subj.) / Ho faig perquè ja ho saps. (causal, ind.)" },

    { id:'b1-sub3', type:'choice', level:'b1', category:'Subordinades B1',
      question:'Quina frase és una condicional real?',
      options:["Si tingués diners, viatjaria més.","Si tens diners, pots viatjar molt.","Si hagués tingut diners, hauria viatjat."],
      correct:1,
      variants:[
        { options:["Si fes sol, aniríem a la platja.","Si fa sol, anirem a la platja.","Si hagués fet sol, hauríem anat a la platja."], correct:1 },
        { options:["Si pots venir, vine.","Si poguessis venir, vindries.","Si haguessis pogut venir, hauries vingut."], correct:0 },
      ],
      theory:"Condicional real: si + present d'indicatiu + present/futur/imperatiu. Les altres dues expressen hipòtesis irreals.", example:"Si fa sol, anirem a la platja." },

    { id:'b1-sub4', type:'choice', level:'b1', category:'Subordinades B1',
      question:"Quin mode verbal s'usa amb «perquè» causal? Tria la frase correcta:",
      options:['Porto el paraigua perquè plou.','Porto el paraigua perquè plogui.','Porto el paraigua per tal que plou.'],
      correct:0,
      variants:[
        { question:'Quina frase usa «perquè» com a connector causal (amb indicatiu)?', options:["No va venir perquè estigués cansada.","No va venir perquè estava cansada.","No va venir per tal que estigués cansada."], correct:1 },
        { question:'Quina frase usa «perquè» com a connector final (amb subjuntiu)?', options:["Li explica la recepta perquè l'aprendrà.","Li explica la recepta perquè l'aprèn.","Li explica la recepta perquè l'aprengui."], correct:2 },
      ],
      theory:"La clau és el valor de «perquè»: causal (expressa el motiu d'una acció passada o present) → indicatiu; final (expressa l'objectiu de l'acció) → subjuntiu. «Per tal que» sempre porta subjuntiu. El canvi de subjecte és freqüent en les finals però no n'és la causa.",
      example:"Ho faig perquè em sento malament [causal, ind.]. / Ho faig perquè et sentis millor [final, subj., canvi de subjecte]." },

    { id:'b1-sub5', type:'reading', level:'b1', category:'Subordinades B1',
      text:"Mentre estudiava per a l'examen, va sonar el telèfon. Era la seva amiga, que li deia que no podria venir a la festa perquè tenia molta feina. Li va proposar que quedessin un altre dia perquè poguessin parlar amb tranquil·litat.",
      question:'Quines oracions subordinades apareixen al text?',
      options:['Temporal, causal, condicional i comparativa','Temporal, causal, final i substantiva','Causal, final, concessiva i condicional'],
      correct:1, theory:"«Mentre estudiava» (temporal) / «perquè tenia» (causal, indicatiu) / «perquè poguessin» (final, subjuntiu) / «que li deia que» (substantiva).", example:"Identificar el nexe → identificar el tipus de subordinada." },

    { id:'b1-sub6', type:'choice', level:'b1', category:'Subordinades B1',
      question:'Quina frase té la subordinada temporal correctament construïda?',
      options:["Truqueu-me quan hauríeu arribat.","Truqueu-me quan arribàveu.","Truqueu-me quan arribeu.","Truqueu-me quan arribaríeu."],
      correct:2,
      variants:[
        { question:'Quina frase té la subordinada temporal correctament construïda?', options:['Digues-m\'ho quan te n\'hauries assabentat.','Digues-m\'ho quan te n\'assabentaves.','Digues-m\'ho quan te n\'assabentis.','Digues-m\'ho quan te n\'assabentaries.'], correct:2, theory:"En una temporal referida al futur, el més habitual és el present de subjuntiu: «quan te n'assabentis». El condicional («te n'assabentaries», «te n'hauries assabentat») només hi va quan la frase parla del passat, i l'imperfet («te n'assabentaves») situa l'acció en el passat. El futur d'indicatiu («quan te n'assabentaràs») s'admet, però és menys habitual." },
        { question:'Quina frase té la subordinada temporal correctament construïda?', options:['Vine quan podries.','Vine quan puguis.','Vine quan hauries pogut.','Vine quan podies.'], correct:1, theory:"En una temporal referida al futur, el més habitual és el present de subjuntiu: «quan puguis». El condicional («podries», «hauries pogut») només hi va quan la frase parla del passat, i l'imperfet («podies») situa l'acció en el passat. El futur d'indicatiu («quan podràs») s'admet, però és menys habitual." },
      ],
      theory:"En una temporal referida al futur, el més habitual és el present de subjuntiu: «quan arribeu». Per marcar que l'acció ha de quedar acabada, s'usa el perfet de subjuntiu: «quan hàgiu llegit tota la documentació, passeu a signar». El condicional («arribaríeu», «hauríeu arribat») només hi va quan la frase parla del passat, i l'imperfet («arribàveu») situa l'acció en el passat. El futur d'indicatiu («quan arribareu») s'admet, però és menys habitual.", example:"Quan tingui temps, vindré. / Avisa'm quan surtin." },

    // ── LÈXIC QUOTIDIÀ B1 ──
    { id:'b1-lq1', type:'choice', level:'b1', category:'Lèxic quotidià B1',
      question:'Quina és la paraula catalana correcta?',
      text:"He de trucar al ___ per demanar una cita mèdica.",
      options:['médico','metge','doctor'],
      correct:1,
      variants:[
        { text:'La ___ em va dir que havia de descansar més.', options:['doctora','médica','metgessa'], correct:2 },
        { text:'En Joan treballa de ___ en un hospital de Barcelona.', options:['metge','médico','doctor'], correct:0 },
      ],
      theory:"«Metge/metgessa» és el terme català estàndard per al professional sanitari. ✗ «Médico» és castellà. ✗ «Doctor» en català designa qui té un doctorat; per a qui exerceix la medicina, la forma estàndard és «metge/metgessa».", example:"La meva metgessa diu que haig de descansar més." },

    { id:'b1-lq2', type:'fill', level:'b1', category:'Lèxic quotidià B1',
      question:'Omple amb la paraula catalana adequada (evita el calc):',
      sentence:"Treballo en un ___ molt gran, al centre de la ciutat.",
      display:'habitació on treballa una persona, amb taula i cadira (masculí)',
      answers:['despatx'],
      variants:[
        { question:'Omple amb la paraula catalana adequada (evita el calc):', sentence:"He d'anar a la ___ a treure diners.", display:'finestra petita d\'atenció al públic (terme català, no «ventanilla»)', answers:['finestreta'],
          theory:"«Finestreta» és la finestra petita per on s'atén el públic a un banc, una estació o una oficina. El calc «*ventanilla» no hi val. Al cotxe i a l'avió, en canvi, també se'n diu finestreta.", example:'Va fer cua a la finestreta 3. / Vull seient de finestreta.' },
        { question:'Omple amb la paraula catalana adequada (evita el calc):', sentence:"Hem comprat una ___ nova per a la cuina.", display:'peça que obre i tanca el pas de l\'aigua (terme català, no «grifo»)', answers:['aixeta'],
          theory:"«Aixeta» és la peça que obre i tanca el pas de l'aigua. El calc «*grifo» no hi val. D'aquí ve l'expressió «tancar l'aixeta», que vol dir deixar de donar diners a algú.", example:'Obre l\'aixeta de l\'aigua freda. / Els inversors li van tancar l\'aixeta.' },
      ],
      theory:"«Despatx» = oficina pròpia o habitació de treball. «Oficina» = espai laboral general. Cap dels dos és «despacho».", example:"El director té un despatx molt gran. / Treballo en una oficina compartida." },

    { id:'b1-lq3', type:'choice', level:'b1', category:'Lèxic quotidià B1',
      question:'Quin terme és incorrecte en català?',
      options:['el cotxe','el carro (de tracció animal)','el car (vehicle)'],
      correct:2,
      variants:[
        { question:'Quin terme és incorrecte en català?', options:['l\'ordinador','el computador','el computer'], correct:2, theory:"«Ordinador» és el terme català habitual per a aquesta màquina, i «computador» també és al DIEC, tot i que s'usa menys. ✗ «Computer» és anglès i no és català.", example:"L'ordinador de la feina va molt lent." },
        { question:'Quin terme és incorrecte en català?', options:['el mòbil','el móvil','el telèfon mòbil'], correct:1, theory:"«Mòbil» s'escriu amb accent greu en català; ✗ «móvil», amb accent agut, és la forma castellana. «Telèfon mòbil» és la forma completa.", example:"M'he deixat el mòbil a casa." },
      ],
      theory:"Per al vehicle de motor, el català usa «cotxe». ✗ «Car» (anglès) i el seu calc no són catalans. «Carro» sí que existeix en català, però designa un vehicle de tracció animal (carruatge), no un cotxe.", example:"Vine en cotxe o en transport públic?" },

    { id:'b1-lq4', type:'reorder', level:'b1', category:'Lèxic quotidià B1',
      question:'Ordena per formar una frase correcta:',
      parts:['la meva cap','una reunió important','ha convocat','per demà al matí'],
      correct:[0,2,1,3], theory:"«Cap» és el terme català per a «jefe/jefa». La frase és: «La meva cap ha convocat una reunió important per demà al matí.»", example:"La meva cap és molt exigent. / El cap del departament és nou." },

    { id:'b1-lq5', type:'reading', level:'b1', category:'Lèxic quotidià B1',
      text:"Avui he anat a l'ajuntament a fer un tràmit. Havia de renovar el certificat d'empadronament. La funcionària de la finestreta em va dir que havia de demanar cita prèvia per internet. Amb sort, podré anar-hi la setmana que ve.",
      question:'Quins mots del text pertanyen al camp lèxic dels serveis i tràmits administratius?',
      options:['ajuntament, tràmit, certificat, empadronament, finestreta, cita','ajuntament, tràmit, setmana, sort, internet, certificat','empadronament, finestreta, cita, sort, setmana, avui'],
      correct:0, theory:"El camp lèxic administratiu inclou: ajuntament, tràmit, certificat, empadronament, finestreta, cita prèvia, funcionari/a.", example:"Vocabulari de serveis: tràmit, sol·licitud, impost, multa, finestreta, cita." },

    { id:'b1-lq6', type:'fill', level:'b1', category:'Lèxic quotidià B1',
      question:'Substitueix el mot incorrecte pel terme català:',
      sentence:"He de reciclar la *basura abans de sortir de casa.",
      display:'terme català per a «basura» (femení singular, concorda amb «la»)',
      answers:['brossa'],
      variants:[
        { sentence:"Hauríem de comprar un *cubo nou per a la brossa.", display:'terme català per a «cubo» (masculí, concorda amb «un»)', answers:['cubell','poal'], theory:"«Cubo» és castellà. En català, el recipient s'anomena «cubell» o «poal», masculins, que concorden amb «un»." },
        { sentence:"Cada matí passa el camió de la *basura pel nostre carrer.", display:'terme català per a «basura» (femení singular, concorda amb «la»)', answers:['brossa'] },
      ],
      theory:"«Brossa» (col·loquial) i «residus» (formal) equivalen a «basura»; «deixalles» i «escombraries» s'usen en plural («les deixalles»). Aquí cal un femení singular que concordi amb «la»: «brossa».", example:"Llença la brossa al contenidor. / Cal separar els residus orgànics." },

    // ── ORACIONS DE RELATIU B1 ──
    { id:'b1-rel1', type:'fill', level:'b1', category:'Oracions de relatiu B1',
      question:'Omple amb el pronom relatiu correcte:',
      sentence:"La pel·lícula ___ m'has recomanat no la trobo a cap plataforma.",
      display:'relatiu de complement directe (cosa), sense preposició',
      answers:['que'],
      variants:[
        { sentence:"El mecànic ___ ha arreglat el cotxe és molt de fiar.", display:'relatiu de subjecte (persona), sense preposició', answers:['que'] },
        { sentence:"El formulari ___ has d'emplenar és a la carpeta de l'escriptori.", display:'relatiu de complement directe (cosa), sense preposició', answers:['que'] },
      ],
      theory:"El relatiu «que» és el més freqüent: funciona com a subjecte o complement directe, tant per a persones com per a coses, i no porta mai preposició al davant.", example:"El noi que viu al costat és metge. / El llibre que vaig comprar és apassionant." },

    { id:'b1-rel2', type:'fill', level:'b1', category:'Oracions de relatiu B1',
      question:'Omple amb el pronom relatiu correcte:',
      sentence:'El company amb ___ comparteixo despatx ha marxat de vacances.',
      display:'relatiu de persona darrere de preposició',
      answers:['qui','el qual'],
      variants:[
        { sentence:"La directora a ___ has d'enviar el correu és la Sra. Puig.", display:'relatiu de persona darrere de preposició', answers:['qui','la qual'] },
        { sentence:"La metgessa de ___ em parlaves fa anys que s'ha jubilat.", display:'relatiu de persona darrere de preposició', answers:['qui','la qual'] },
      ],
      theory:"Darrere d'una preposició i referit a persones, s'usa «qui» (o «el qual/la qual»). Mai «que» tot sol darrere de preposició.", example:"L'amic amb qui viatjo és puntual. / La persona de qui parlo és l'alcaldessa." },

    { id:'b1-rel3', type:'fill', level:'b1', category:'Oracions de relatiu B1',
      question:'Omple amb el pronom relatiu correcte:',
      sentence:"L'hotel ___ ens allotjarem té piscina i vistes al mar.",
      display:'relatiu de lloc',
      answers:['on'],
      variants:[
        { sentence:'La sala ___ fan les reunions té aforament per a cinquanta persones.', display:'relatiu de lloc', answers:['on'] },
        { sentence:'El parc ___ jugàvem de petits ara és un aparcament.', display:'relatiu de lloc', answers:['on'] },
      ],
      theory:"«On» és el relatiu de lloc i equival a «en què» o «al qual». Substitueix un complement de lloc.", example:"La ciutat on vaig néixer és petita. / El restaurant on vam sopar era excel·lent." },

    { id:'b1-rel4', type:'choice', level:'b1', category:'Oracions de relatiu B1',
      question:'Tria el pronom relatiu correcte:',
      text:'El museu ___ vol visitar la Laia tanca els dimarts.',
      options:['que','qui','on','quan'],
      correct:0,
      variants:[
        { text:'La botiga ___ compren els ingredients obre molt aviat.', options:['que','qui','on','quan'], correct:2 },
        { text:'La persona per ___ preguntaves és la meva tutora.', options:['que','qui','on','quan'], correct:1 },
      ],
      theory:"«Que» per a subjecte/CD sense preposició; «qui» per a persones darrere de preposició; «on» per a lloc; «quan» per a temps.", example:"El llibre que llegeixo / L'amic amb qui parlo / El poble on visc." },

    { id:'b1-rel5', type:'choice', level:'b1', category:'Oracions de relatiu B1',
      question:'Tria el pronom relatiu correcte:',
      text:'L\'empresa per a ___ treballa la Sara és multinacional.',
      options:['la qual','qui','que','on'],
      correct:0,
      variants:[
        { text:'L\'ordinador amb ___ treballo és molt lent.', options:['el qual','qui','que','on'], correct:0 },
        { text:"La persona a ___ m'he adreçat ha estat molt amable.", options:['qual','qui','que','on'], correct:1 },
      ],
      theory:'Darrere de preposició, per a coses, «el qual / la qual» va bé sempre; amb «a», «de», «en» i «amb» també es pot fer servir «què»: «l\'ordinador amb el qual treballo» o «amb què treballo». Per a persones, «qui» o «el qual / la qual»: «la persona a qui m\'he adreçat». «Qui» no va mai amb coses, i «que» no va mai darrere de preposició.', example:"L'empresa per a la qual treballo / La companya amb qui (amb la qual) col·laboro." },

    { id:'b1-rel6', type:'reorder', level:'b1', category:'Oracions de relatiu B1',
      question:'Ordena per formar una oració de relatiu correcta:',
      parts:['és molt conegut','que treballa aquí','l\'arquitecte'],
      correct:[2,1,0],
      theory:"L'oració de relatiu («que treballa aquí») s'insereix just després de l'antecedent que modifica («L'arquitecte») i abans del predicat principal («és molt conegut»).", example:"L'arquitecte que treballa aquí és molt conegut." },

    // ── PREPOSICIONS B1 ──
    { id:'b1-prep1', type:'choice', level:'b1', category:'Preposicions B1',
      question:'Tria la preposició correcta:',
      text:'He comprat aquestes flors ___ la teva mare, que avui fa anys.',
      options:['amb','per','per a','de'],
      correct:2,
      variants:[
        { text:'No vam arribar a temps ___ un embús a l\'autopista.', options:['per a','amb','en','per'], correct:3 },
        { text:'Han preparat una sorpresa ___ tots els convidats.', options:['de','per a','per','amb'], correct:1 },
      ],
      theory:"«Per a» indica destinació o beneficiari (les flors van destinades a la mare). «Per» indica causa o motiu (no arribar a temps a causa d'un embús). Distingir-les és el nucli de l'ús d'aquesta parella.", example:"Ho faig per tu (per la teva causa) / Ho compro per a tu (perquè ho rebis)." },

    { id:'b1-prep2', type:'choice', level:'b1', category:'Preposicions B1',
      question:'Tria la preposició correcta:',
      text:'___ dues hores hem enllestit tota la feina.',
      options:['A','De','En','Amb'],
      correct:2,
      variants:[
        { text:'Aquest estiu passarem les vacances ___ Menorca.', options:['de','a','en','amb'], correct:1 },
        { text:'M\'agrada molt viatjar ___ tren per la comoditat.', options:['a','de','en'], correct:2 },
      ],
      theory:"Amb topònims s'usa «a» («a Menorca»). Per indicar la durada s'usa «en» («en dues hores»). Amb els mitjans de transport valen «en» i «amb» («en tren», «amb tren»). I per a un lloc amb article definit, se sol usar «a» («a la platja»).", example:"Visc a Girona, en un pis del centre." },

    { id:'b1-prep3', type:'choice', level:'b1', category:'Preposicions B1',
      question:'Tria l\'opció correcta:',
      text:'Aquest matí he saludat ___ veïna del tercer a l\'ascensor.',
      options:['a la','la','per la','amb la'],
      correct:1,
      variants:[
        { text:'Ahir vaig veure ___ teva cosina pel carrer.', options:['amb la','a la','la','per la'], correct:2 },
        { text:'Cada dia acompanyo ___ filla petita a l\'escola.', options:['per la','a la','amb la','la'], correct:3 },
      ],
      theory:"En català el complement directe NO porta «a» de manera general («he saludat la veïna», no «*a la veïna»). Aquesta és una interferència molt freqüent del castellà («saludé a la vecina»). La «a» davant del CD només s'admet en casos molt concrets (pronoms, ambigüitat).", example:"Estimo la meva família (no «*a la meva família»)." },

    { id:'b1-prep4', type:'fill', level:'b1', category:'Preposicions B1',
      question:'Completa amb la preposició adequada:',
      sentence:'Aquesta taula és ___ fusta massissa i pesa molt.',
      answers:['de'],
      variants:[
        { sentence:'Els meus avis venen ___ un poble petit de la Cerdanya.', answers:["d'"] },
        { sentence:'Aquesta camisa és ___ cotó i és molt fresca.', answers:['de'] },
      ],
      theory:"La preposició «de» expressa el material de què està fet un objecte («de fusta», «de cotó») i també l'origen o procedència («venir de»). És una de les preposicions amb més valors en català.", example:"Una figura de fusta vinguda de l'Empordà." },

    { id:'b1-prep5', type:'fill', level:'b1', category:'Preposicions B1',
      question:'Completa amb la preposició adequada:',
      sentence:'He tallat el pa ___ un ganivet ben esmolat.',
      answers:['amb'],
      variants:[
        { sentence:'Cada tarda surt a passejar ___ el seu gos pel parc.', answers:['amb'] },
        { sentence:'La besàvia va escriure la carta ___ una ploma antiga.', answers:['amb'] },
      ],
      theory:"La preposició «amb» expressa l'instrument amb què es fa una acció («tallar amb un ganivet») i també la companyia («passejar amb el gos»). El castellà fa servir «con» per als dos valors.", example:"Hi vaig anar amb el cotxe, amb la meva germana." },

    { id:'b1-prep6', type:'fill', level:'b1', category:'Preposicions B1',
      question:'Completa amb la preposició adequada:',
      sentence:'No vam poder sortir ___ culpa de la pluja.',
      answers:['per'],
      variants:[
        { sentence:'Et felicito ___ la teva valentia d\'ahir.', answers:['per'] },
        { sentence:'Normalment ens comuniquem ___ correu electrònic.', answers:['per'] },
      ],
      theory:"«Per» expressa la causa o el motiu («per culpa de», «felicitar per») i també el mitjà a través del qual es fa alguna cosa («per correu electrònic»). No s'ha de confondre amb «per a», que indica destinació o finalitat.", example:"T'ho dic per correu, per la teva tranquil·litat." },

    // ── ORTOGRAFIA B1 ──
    { id:'b1-ort1', type:'choice', level:'b1', category:'Ortografia B1',
      question:'Tria la forma correcta segons el sentit:',
      text:'Aquesta vall té un ___ molt fèrtil, ideal per al conreu.',
      options:['sòl','sol'],
      correct:0,
      variants:[
        { text:"No vull ___ pa, gràcies, ja n'he menjat prou.", options:['mes','més'], correct:1 },
        { text:'Encara no ___ si podré venir dissabte.', options:['sé','se'], correct:0 },
      ],
      theory:"L'accent diacrític distingeix mots que només es diferencien per l'accent: sòl (terra) ≠ sol (astre); més (quantitat) ≠ mes (de l'any); sé (verb saber) ≠ se (pronom).", example:"El sòl és fèrtil. / Avui fa sol. / No en vull més. / Sé la resposta." },

    { id:'b1-ort2', type:'choice', level:'b1', category:'Ortografia B1',
      question:"Tria l'única forma escrita correctament:",
      text:"La ___ d'aquest aparell és molt senzilla.",
      options:['practica','pràctica','práctica'],
      correct:1,
      variants:[
        { text:'Demà tinc un ___ de matemàtiques molt important.', options:['exàmen','éxamen','examen'], correct:2 },
        { text:'Aquesta màquina funciona amb energia ___.', options:['elèctrica','electrica','eléctrica'], correct:0 },
      ],
      theory:"L'accent és greu (à, è, ò) o agut (é, í, ó, ú) segons la paraula. Les esdrúixoles sempre s'accentuen (pràctica, elèctrica); les planes acabades en -en NO (examen). Un accent de més o mal posat també és una errada.", example:"pràctica, elèctrica (esdrúixoles) / examen (plana en -en, sense accent)." },

    { id:'b1-ort3', type:'choice', level:'b1', category:'Ortografia B1',
      question:'Tria la forma correcta:',
      text:'A la tardor anem a la vinya a collir el ___.',
      options:['raim','raím','raïm'],
      correct:2,
      variants:[
        { text:"Aquest estiu visitarem diversos ___ d'Europa.", options:['paisos','països','paísos'], correct:1 },
        { text:'Al zoo hem vist un ___ molt graciós.', options:['pingüí','pingui','pinguí'], correct:0 },
      ],
      theory:"La dièresi (ï, ü) trenca el hiat perquè la i o la u no formin diftong (raïm, països) i indica que la u sona darrere de g o q (pingüí, qüestió).", example:"raïm (ra-ïm), països (pa-ï-sos), pingüí (pin-gü-í)." },

    { id:'b1-ort4', type:'fill', level:'b1', category:'Ortografia B1',
      question:"Completa amb l'article (el, la o l') i el nom de la pista:",
      sentence:'Hem llogat ___ a primera línia de mar. (apartament)',
      answers:["l'apartament"],
      variants:[
        { sentence:"No trobo ___ de l'armari. (clau)", answers:['la clau'] },
        { sentence:'Tota ___ es va quedar sorpresa. (assemblea)', answers:["l'assemblea"] },
      ],
      theory:"L'article el/la s'apostrofa en l' davant de vocal o h muda (l'apartament, l'assemblea, l'home), però es manté davant de consonant (la clau) i davant de i/u àtones (la idea, la universitat).", example:"l'home, l'hora, l'assemblea / la clau, la universitat." },

    { id:'b1-ort5', type:'fill', level:'b1', category:'Ortografia B1',
      question:"Completa amb la preposició «de» (apostrofada, d', si cal) i el nom de la pista:",
      sentence:'He omplert una ampolla ___ ben fresca. (aigua)',
      answers:["d'aigua"],
      variants:[
        { sentence:"M'he comprat una funda ___ nova. (ordinador)", answers:["d'ordinador"] },
        { sentence:'Aquesta joguina és ___ pintada a mà. (fusta)', answers:['de fusta'] },
      ],
      theory:"La preposició de s'apostrofa en d' davant de vocal o h muda (d'aigua, d'ordinador, d'hora), però es manté «de» davant de consonant (de fusta).", example:"un got d'aigua, una hora d'espera / una taula de fusta." },

    { id:'b1-ort6', type:'fill', level:'b1', category:'Ortografia B1',
      question:'Escriu el número en lletres (amb guionets):',
      sentence:'El meu avi té ___ anys. (67)',
      answers:['seixanta-set'],
      variants:[
        { sentence:'He comptat ___ ous a la caixa. (28)', answers:['vint-i-vuit'] },
        { sentence:'La cursa popular fa ___ quilòmetres. (42)', answers:['quaranta-dos'] },
      ],
      theory:"Els numerals compostos porten guionet entre la desena i la unitat i entre la unitat i la centena (regla D-U-C). Els vint porten «i» (vint-i-tres), però la resta de desenes no (trenta-un, quaranta-dos).", example:"vint-i-tres, trenta-un, quaranta-dos, dos-cents." },

    // ── RÈGIM VERBAL B1 ──
    { id:'b1-rv1', type:'choice', level:'b1', category:'Règim verbal B1',
      question:'Tria la preposició que regeix el verb:',
      text:"Fixa't ___ aquell quadre de la paret, és preciós.",
      options:['en','amb','a','per'],
      correct:0,
      variants:[
        { text:"No es va fixar ___ cap detall de l'habitació.", options:['amb','en','a','de'], correct:1 },
        { text:'Fixeu-vos ___ les diferències entre els dos textos.', options:['a','amb','en','de'], correct:2 },
      ],
      theory:"El verb «fixar-se» regeix la preposició «en» (fixar-se en alguna cosa). Dir «fixar-se amb» és un castellanisme molt estès que cal evitar.", example:"Fixa't en això. / No m'havia fixat en aquest detall." },

    { id:'b1-rv2', type:'choice', level:'b1', category:'Règim verbal B1',
      question:'Tria la preposició que regeix el verb:',
      text:'Quan estic de viatge sempre penso ___ vosaltres.',
      options:['en','amb','a','de'],
      correct:0,
      variants:[
        { text:"No para de pensar ___ les vacances d'estiu.", options:['amb','en','a','de'], correct:1 },
        { text:'Pensa ___ la sort que tens i valora-ho.', options:['de','a','en','amb'], correct:2 },
      ],
      theory:"«Pensar en» (pensar en algú o alguna cosa) és la forma correcta; «pensar amb» és un error d'interferència. Amb infinitiu s'usa «pensar a» (pensa a tancar la porta).", example:"Penso en tu. / Pensa a comprar pa." },

    { id:'b1-rv3', type:'choice', level:'b1', category:'Règim verbal B1',
      question:'Tria la preposició que regeix el verb:',
      text:'Em vaig adonar ___ la gravetat de la situació.',
      options:['de','en','a','amb'],
      correct:0,
      variants:[
        { text:"Encara no s'ha adonat ___ la sort que té.", options:['en','de','a','amb'], correct:1 },
        { text:'Et vas adonar ___ res del que passava?', options:['a','en','de','amb'], correct:2 },
      ],
      theory:"El verb «adonar-se» regeix la preposició «de» (adonar-se d'alguna cosa). Quan segueix una oració, es manté: «adonar-se que».", example:"M'adono de l'error. / M'adono que m'he equivocat." },

    { id:'b1-rv4', type:'fill', level:'b1', category:'Règim verbal B1',
      question:'Completa amb la preposició que regeix el verb:',
      sentence:"De mica en mica m'he acostumat ___ la rutina nova.",
      answers:['a'],
      variants:[
        { sentence:'Costa molt acostumar-se ___ un horari nocturn.', answers:['a'] },
        { sentence:"Els nens s'acostumen ___ les normes de seguida.", answers:['a'] },
      ],
      theory:"El verb «acostumar-se» regeix la preposició «a» (acostumar-se a alguna cosa o a fer alguna cosa).", example:"M'acostumo al fred. / S'ha d'acostumar a matinar." },

    { id:'b1-rv5', type:'fill', level:'b1', category:'Règim verbal B1',
      question:'Completa amb la preposició que regeix el verb:',
      sentence:"Pots explicar-m'ho tot: confio ___ tu plenament.",
      answers:['en'],
      variants:[
        { sentence:'No confiïs ___ les promeses que no es compleixen.', answers:['en'] },
        { sentence:'Confiem ___ la seva experiència per resoldre-ho.', answers:['en'] },
      ],
      theory:"El verb «confiar» regeix «en» (confiar en algú o en alguna cosa). Dir «confiar amb» és un castellanisme. Amb un altre sentit, «confiar alguna cosa a algú» vol dir encarregar-la-hi.", example:"Confio en tu. / Li va confiar un secret." },

    { id:'b1-rv6', type:'fill', level:'b1', category:'Règim verbal B1',
      question:'Completa amb la preposició que regeix el verb:',
      sentence:"Des de petita s'interessa ___ la natura i els animals.",
      answers:['per'],
      variants:[
        { sentence:"No s'ha interessat mai ___ la política.", answers:['per'] },
        { sentence:"Cada cop hi ha més gent que s'interessa ___ les llengües.", answers:['per'] },
      ],
      theory:"El verb «interessar-se» regeix la preposició «per» (interessar-se per algú o per alguna cosa). És la forma normativa; «interessar-se en» en aquest sentit és una interferència del castellà.", example:"S'interessa per l'art. / Em vaig interessar pel tema." },

    // ── VEU PASSIVA B1 ──
    { id:'b1-pas1', type:'choice', level:'b1', category:'Veu passiva B1',
      question:'Tria el participi amb la concordança correcta:',
      text:'La novel·la va ser ___ per una autora catalana.',
      options:['escrita','escrit','escrites'],
      correct:0,
      variants:[
        { text:'Els documents van ser ___ pel director.', options:['signat','signats','signades'], correct:1 },
        { text:'La proposta va ser ___ per tothom.', options:['acceptat','acceptades','acceptada'], correct:2 },
      ],
      theory:"En la passiva perifràstica (ser + participi), el participi concorda en gènere i nombre amb el subjecte: «la novel·la va ser escrita», «els documents van ser signats».", example:"La carta va ser escrita. / Els premis van ser lliurats." },

    { id:'b1-pas2', type:'choice', level:'b1', category:'Veu passiva B1',
      question:'Tria la forma correcta de la passiva reflexa:',
      text:'Aquests cotxes elèctrics ___ a Martorell.',
      options:['es fabriquen','es fabrica','fabriquen'],
      correct:0,
      variants:[
        { text:'Al mercat ___ verdura fresca cada dia.', options:['es venen','es ven','venen'], correct:1 },
        { text:'Els records per als turistes ___ en aquella botiga.', options:['es ven','venen','es venen'], correct:2 },
      ],
      theory:"En la passiva reflexa (es + verb) el verb concorda amb el pacient: «els cotxes es fabriquen» (plural), «es ven verdura» (singular). El pronom «es» és imprescindible. En els parlars nord-occidentals, si el nom va darrere del verb, també és correcte no concordar-hi: «es fabrica cotxes».", example:"Es venen pisos. / Es necessita personal." },

    { id:'b1-pas3', type:'fill', level:'b1', category:'Veu passiva B1',
      question:"Completa amb la preposició que introdueix l'agent:",
      sentence:'El quadre va ser pintat ___ un artista famós.',
      answers:['per'],
      variants:[
        { sentence:'El jaciment va ser descobert ___ uns excursionistes.', answers:['per'] },
        { sentence:'El nou pavelló va ser dissenyat ___ una arquitecta local.', answers:['per'] },
      ],
      theory:"En la passiva perifràstica, l'agent (qui fa l'acció) s'introdueix amb la preposició «per»: «pintat per un artista».", example:"La ciutat va ser fundada pels romans." },

    { id:'b1-pas4', type:'fill', level:'b1', category:'Veu passiva B1',
      question:'Escriu el participi concordat amb el subjecte:',
      sentence:'Les cartes van ser ___ ahir al matí. (enviar)',
      answers:['enviades'],
      variants:[
        { sentence:'Les obres van ser ___ amb un any de retard. (acabar)', answers:['acabades'] },
        { sentence:"Els premis van ser ___ per l'alcalde. (lliurar)", answers:['lliurats'] },
      ],
      theory:"El participi de la passiva concorda amb el subjecte: «les cartes van ser enviades» (femení plural), «els premis van ser lliurats» (masculí plural).", example:"La casa va ser venuda. / Els acords van ser signats." },

    { id:'b1-pas5', type:'reorder', level:'b1', category:'Veu passiva B1',
      question:'Ordena per formar una oració passiva correcta:',
      parts:['va ser inaugurada',"per l'alcaldessa",'la nova biblioteca'],
      correct:[2,0,1],
      theory:"L'oració passiva perifràstica segueix l'ordre: subjecte + ser + participi + «per» + agent.", example:"La nova biblioteca va ser inaugurada per l'alcaldessa." },

    { id:'b1-pas6', type:'fill', level:'b1', category:'Veu passiva B1',
      question:'Completa amb la passiva reflexa (es + verb concordat):',
      sentence:'Els croissants d\'aquesta pastisseria ___ cada matí. (fer)',
      answers:['es fan'],
      variants:[
        { sentence:'En aquest restaurant ___ un arròs excel·lent. (cuinar)', answers:['es cuina'] },
        { sentence:'Aquestes joguines de fusta ___ a mà. (pintar)', answers:['es pinten'] },
      ],
      theory:"La passiva reflexa es forma amb «es» + el verb concordat amb el pacient: «els croissants es fan» (plural), «es cuina un arròs» (singular). En els parlars nord-occidentals, si el nom va darrere del verb, també és correcte no concordar-hi: «es fa croissants».", example:"Es construeixen cases. / Es parla català." },

    { id:'b1-dcp1', type:'fill', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Completa el desig amb el present de subjuntiu:',
      text:'Darrere de «espero que», «vull que» o «cal que», el verb va en present de subjuntiu.',
      sentence:"Espero que el regal t'___ (agradar) molt.",
      display:"subjuntiu, 3a pers. sing. d'«agradar»",
      answers:['agradi','agrade'],
      formes:{ agrade:{ etiqueta:'valencià', nota:'«Agrade» és la forma valenciana, tan acceptable com «agradi».', font:'GEIEC 5.3.3' } },
      variants:[
        { sentence:'Vull que la Júlia ___ (arribar) abans de les deu.', display:"subjuntiu, 3a pers. sing. d'«arribar»", answers:['arribi','arribe'], formes:{ arribe:{ etiqueta:'valencià', nota:'«Arribe» és la forma valenciana, tan acceptable com «arribi».', font:'GEIEC 5.3.3' } } },
        { question:'Completa la instrucció amb el present de subjuntiu:', sentence:'Cal que tothom ___ (seguir) les instruccions.', display:'subjuntiu, 3a pers. sing. de «seguir»', answers:['segueixi','seguisca'], formes:{ seguisca:{ etiqueta:'valencià', nota:'«Seguisca» és la forma valenciana, tan acceptable com «segueixi».', font:'GEIEC 5.3.2' } }, theory:'La majoria de verbs en -ir fan com «servir»: segueixi, segueixis, segueixi, seguim, seguiu, segueixin. En valencià: seguisca, seguisques, seguisca, seguim, seguiu, seguisquen.', example:'Cal que algú serveixi el cafè. / Espero que això no es repeteixi.' },
      ],
      theory:'El present de subjuntiu dels verbs en -ar: parli, parlis, parli, parlem, parleu, parlin. En valencià: parle, parles, parle, parlem, parleu, parlen.', example:'Vull que en Joan parli amb mi. / Cal que algú tanqui la porta.' },

    { id:'b1-dcp2', type:'choice', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Tria la forma correcta:',
      text:'Vull que ___ feliç.',
      options:['ets','siguis','seràs'],
      correct:1,
      variants:[
        { text:'Espero que no ___ cap problema amb la feina nova.', options:['tens','tenies','tinguis'], correct:2 },
        { text:'Cal que el metge et ___ el genoll.', options:['vegi','veu','veurà'], correct:0 },
      ],
      theory:'Molts verbs irregulars canvien en subjuntiu: ser → sigui, tenir → tingui, veure → vegi, fer → faci, anar → vagi.', example:'Vull que tinguis sort. / Cal que siguem puntuals.' },

    { id:'b1-dcp3', type:'fill', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Escriu la forma de subjuntiu correcta:',
      text:'Compte: aquest verb és irregular en present de subjuntiu.',
      sentence:"La Marta vol que li ___ (dir, jo) l'hora de la reunió.",
      display:'subjuntiu, 1a pers. sing. de «dir»',
      answers:['digui','diga'],
      formes:{ diga:{ etiqueta:'valencià', nota:'«Diga» és la forma valenciana, tan acceptable com «digui».', font:'GEIEC 5.5.1' } },
      variants:[
        { sentence:'Espero que demà la Rosa ___ (poder) venir.', display:'subjuntiu, 3a pers. sing. de «poder»', answers:['pugui','puga'], formes:{ puga:{ etiqueta:'valencià', nota:'«Puga» és la forma valenciana, tan acceptable com «pugui».', font:'GEIEC 5.5.1' } } },
        { sentence:"La cap vol que l'informe ___ (ser) més curt.", display:'subjuntiu, 3a pers. sing. de «ser»', answers:['sigui','siga'], formes:{ siga:{ etiqueta:'valencià', nota:'«Siga» és la forma valenciana, tan acceptable com «sigui».', font:'GEIEC 5.5.1' } } },
      ],
      theory:'Irregulars freqüents: dir → digui, poder → pugui, ser → sigui, tenir → tingui, venir → vingui, voler → vulgui.', example:'Vull que vinguis. / Espero que puguem parlar.' },

    { id:'b1-dcp4', type:'choice', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Infinitiu o subjuntiu? Tria la forma correcta:',
      text:'Diumenge vull ___ fins tard.',
      options:['dormir','que dormo','dormi'],
      correct:0,
      variants:[
        { text:'En Nil vol que jo ___ el sopar.', options:['fer','faig','faci'], correct:2 },
        { text:'No cal ___ paraigua: ja no plou.', options:['porti','portar','que portar'], correct:1 },
      ],
      theory:"Si l'acció la fa la mateixa persona que la vol, infinitiu: vull dormir. Si la fa una altra persona, «que» + subjuntiu: vull que dormis. Amb «caldre», si no diem qui ho ha de fer, infinitiu: no cal portar res.", example:'Vull aprendre a nedar. / Vull que la meva filla aprengui a nedar.' },

    // A «vostè», no a «tu»: el valencià «no toques» és igual que l'indicatiu general, l'error que es prova (decisió del 08/10).
    { id:'b1-dcp5', type:'fill', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Escriu la prohibició, a «vostè»:',
      text:"Per dir a algú que no faci una cosa no es fa servir l'imperatiu, sinó el present de subjuntiu.",
      sentence:'Senyora Roca, no ___ (tocar) la planxa, que crema!',
      display:'subjuntiu, 3a pers. sing. de «tocar»',
      answers:['toqui','toque'],
      formes:{ toque:{ etiqueta:'valencià', nota:'«Toque» és la forma valenciana, tan acceptable com «toqui».', font:'GEIEC 5.3.3' } },
      variants:[
        { question:'Escriu la prohibició, a «tu»:', sentence:'Pol, no ___ (escriure) a la paret!', display:"subjuntiu, 2a pers. sing. d'«escriure»", answers:['escriguis','escrigues'], formes:{ escrigues:{ etiqueta:'valencià', nota:'«Escrigues» és la forma valenciana, tan acceptable com «escriguis».', font:'GEIEC 5.5.1' } } },
        { question:'Escriu la prohibició, a «tu»:', sentence:"Carla, no ___ (beure) aigua d'aquesta font!", display:'subjuntiu, 2a pers. sing. de «beure»', answers:['beguis','begues'], formes:{ begues:{ etiqueta:'valencià', nota:'«Begues» és la forma valenciana, tan acceptable com «beguis».', font:'GEIEC 5.5.1' } } },
      ],
      theory:"A «tu»: escriu → no escriguis; beu → no beguis. A «vostè»: no escrigui, no begui, no toqui. En els verbs en -car i -gar, davant de la i s'escriu qu i gu: toqui, pagui.", example:'No cridis! / No paguis encara.' },

    { id:'b1-dcp6', type:'choice', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Tria la prohibició correcta:',
      text:'No ___, que no passa res!',
      options:["preocupa't",'preocupis-te','et preocupis'],
      correct:2,
      variants:[
        { text:'Aquest iogurt fa mala olor: no ___!', options:["te'l mengis","menja-te'l","mengis-te'l"], correct:0 },
        { text:'Acaben de pintar la porta: no ___!', options:['toca-la','la toquis','toquis-la'], correct:1 },
      ],
      theory:"Quan demanes una cosa, el pronom va darrere del verb: toca-la, menja-te'l. Quan la prohibeixes, va davant: no la toquis, no te'l mengis.", example:"Obre-la! / No l'obris!" },

    { id:'b1-dcp7', type:'choice', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Dones un consell. Tria la forma correcta:',
      text:"Si et fa mal l'esquena, et recomano que ___ al fisioterapeuta.",
      options:['vas','vagis','aniràs'],
      correct:1,
      variants:[
        { text:'És millor que la Laia ho ___ avui mateix.', options:['sàpiga','sap','sabrà'], correct:0 },
        { text:"Et convé que algú t'___ a preparar l'entrevista.", options:['ajuda','ajudarà','ajudi'], correct:2 },
      ],
      theory:'Per aconsellar, «et recomano que», «és millor que» i «et convé que» van amb subjuntiu.', example:'Et recomano que descansis. / És millor que ho parleu.' },

    { id:'b1-dcp8', type:'choice', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Què li dius? Tria la forma correcta:',
      text:"«Demà tinc l'examen.» «Que ___ molt bé!»",
      options:['va','anirà','vagi'],
      correct:2,
      variants:[
        { text:"«Me'n vaig a dormir.» «Que ___ bé!»", options:['dorms','dormis','dormiràs'], correct:1 },
        { text:'«Marxem de vacances!» «Que ___ bon viatge!»', options:['tingueu','teniu','tindreu'], correct:0 },
      ],
      theory:'Per desitjar una cosa a algú, «que» + subjuntiu: Que vagi bé! Que descansis! Que tingueu sort!', example:'Que passis un bon dia! / Que us ho passeu bé!' },

    { id:'b1-dcp9', type:'reorder', level:'b1', category:'Desitjos, consells i prohibicions',
      question:'Ordena les parts per formar una frase correcta:',
      text:"Fixa't en qui vol i en qui ha de fer l'acció.",
      parts:['que','Vull','la teva germana','vingui al casament.'],
      correct:[1,0,2,3],
      theory:'Qui vol (jo) i qui ha de venir (la teva germana) són persones diferents: vull que + subjuntiu.', example:'Volem que els avis vinguin a dinar.' },

    { id:'b1-dcp10', type:'reading', level:'b1', category:'Desitjos, consells i prohibicions',
      text:"Hola, Martí! Et deixo el pis fins diumenge. Vull que t'hi trobis com a casa, però et demano un parell de coses. No fumis a dins i, si surts de nit, no facis soroll a l'escala: la veïna del primer es lleva a les cinc. Cal que reguis les plantes dissabte. No cal que compris res: la nevera és plena. Espero que t'agradi el barri!",
      question:'Què NO és necessari que faci en Martí?',
      options:['Regar les plantes','Anar a comprar menjar','Vigilar el soroll a la nit'],
      correct:1,
      variants:[
        { question:"Per què no ha de fer soroll a l'escala?", options:["Perquè la veïna es lleva molt d'hora",'Perquè la veïna treballa de nit',"Perquè a l'edifici hi ha un nadó"], correct:0, theory:'La nota ho diu darrere dels dos punts: la veïna del primer es lleva a les cinc.' },
      ],
      theory:'«No cal que» vol dir que no és necessari: la nevera és plena. En canvi, «cal que reguis les plantes» i «no facis soroll» sí que ho ha de complir.', example:"No cal que vinguis. (= no és necessari) / No vinguis. (= t'ho prohibeixo)" },

    { id:'b1-ptq1', type:'fill', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:'Completa amb el plusquamperfet:',
      text:"El plusquamperfet diu què havia passat abans d'un altre fet del passat. Es fa amb l'imperfet d'«haver» i un participi.",
      sentence:'Quan vam arribar al cinema, la pel·lícula ja ___ (començar).',
      display:'plusquamperfet, 3a pers. sing. de «començar»',
      answers:['havia començat'],
      variants:[
        { sentence:'No tenia gana perquè ja ___ (dinar, jo).', display:'plusquamperfet, 1a pers. sing. de «dinar»', answers:['havia dinat'] },
        { sentence:'Els nens dormien perquè ___ (jugar) tot el matí.', display:'plusquamperfet, 3a pers. pl. de «jugar»', answers:['havien jugat'] },
      ],
      theory:'havia, havies, havia, havíem, havíeu, havien + participi: havia començat, havien jugat.', example:'Quan vaig trucar, ja havies marxat.' },

    { id:'b1-ptq2', type:'choice', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:'Tria el temps verbal correcte:',
      text:'Vaig trucar a la Rosa, però ja ___ de casa.',
      options:['ha sortit','havia sortit','sortirà'],
      correct:1,
      variants:[
        { text:'Quan vaig ser al carrer, vaig veure que ___ les claus a dins.', options:['em deixaré',"m'he deixat","m'havia deixat"], correct:2 },
        { text:"Abans d'aquell viatge, no ___ mai amb avió.", options:['havíem volat','hem volat','volarem'], correct:0 },
      ],
      theory:"Si tot passa en el passat i un fet és anterior a l'altre, el primer va en plusquamperfet: primer va sortir, després li vaig trucar → quan li vaig trucar, ja havia sortit.", example:'Ahir vaig trobar el llibre que havia perdut.' },

    { id:'b1-ptq3', type:'fill', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:'Completa amb el plusquamperfet:',
      text:'Compte: aquest verb té un participi irregular.',
      sentence:"Vam triar una altra pel·lícula perquè aquella ja l'___ (veure, nosaltres).",
      display:'plusquamperfet, 1a pers. pl. de «veure»',
      answers:['havíem vist','havíem vista'],
      variants:[
        { sentence:'La botiga encara no ___ (obrir) i ja hi havia cua.', display:"plusquamperfet, 3a pers. sing. d'«obrir»", answers:['havia obert'] },
        { sentence:'En Quim estava tranquil perquè ja ___ (fer) els deures.', display:'plusquamperfet, 3a pers. sing. de «fer»', answers:['havia fet'] },
      ],
      theory:'Participis irregulars freqüents: veure → vist, obrir → obert, fer → fet, escriure → escrit, dir → dit, venir → vingut.', example:"Ja t'ho havia dit. / Encara no havien escrit la carta." },

    { id:'b1-ptq4', type:'choice', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:'Què va passar primer?',
      text:'Quan vaig trucar, la Mar ja havia sopat.',
      options:['La Mar va sopar','Vaig trucar','Les dues coses alhora'],
      correct:0,
      variants:[
        { text:'Quan vam arribar a la festa, en Pau ja havia marxat.', options:['Vam arribar a la festa','En Pau va marxar','Les dues coses alhora'], correct:1 },
        { text:'Quan vaig trucar, la Mar sopava.', options:['La Mar va sopar','Vaig trucar','Les dues coses alhora'], correct:2, theory:"«Sopava» és un imperfet: l'acció estava en curs en el moment de la trucada." },
      ],
      theory:'El plusquamperfet marca el fet que passa abans; el passat perifràstic, el que passa després.', example:'Quan vaig entrar, ja havien apagat el llum. (Primer: apagar el llum.)' },

    { id:'b1-ptq5', type:'choice', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:'Tria el connector adequat:',
      text:'___ feia molt fred, vam sopar a la terrassa.',
      options:['Com que','Tot i que','Per això'],
      correct:1,
      variants:[
        { text:'La Berta va anar a treballar ___ tenia febre.', options:['perquè','així que','tot i que'], correct:2 },
        { text:'___ estudia molt, sempre treu notes baixes.', options:['Encara que','Com que','Per tant'], correct:0 },
      ],
      theory:'«Tot i que» i «encara que» introdueixen una dificultat que no impedeix el que passa després. «Com que» introdueix la causa.', example:"Tot i que és tard, no tinc son. / Com que és tard, me'n vaig a dormir." },

    { id:'b1-ptq6', type:'choice', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:"Fixa't en què va darrere del buit i tria l'opció correcta:",
      text:'___ la pluja, el concert es va fer.',
      options:['Tot i que','Encara que','Malgrat'],
      correct:2,
      variants:[
        { text:'___ el soroll, el nen dorm.', options:['Tot i','Tot i que','Encara que'], correct:0 },
        { text:'___ el restaurant és car, sempre és ple.', options:['Tot i','Tot i que','Malgrat'], correct:1 },
      ],
      theory:"Davant d'un nom, «tot i» o «malgrat»: tot i la pluja, malgrat la pluja. Davant d'una frase amb verb, «tot i que», «encara que» o «malgrat que»: tot i que plovia.", example:'Malgrat el cansament, va continuar. / Tot i que estava cansada, va continuar.' },

    { id:'b1-ptq7', type:'fill', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:'Completa amb «tot i que» o «com que»:',
      text:'Pensa si la primera part és la causa de la segona o una dificultat.',
      sentence:'___ estava molt cansada, la Fina va sortir a ballar.',
      display:'«tot i que» o «com que»',
      answers:['Tot i que'],
      variants:[
        { sentence:"___ plovia molt, vam haver d'agafar un taxi.", display:'«tot i que» o «com que»', answers:['Com que'] },
        { sentence:'___ no sabia nedar, en Roc es va quedar a la sorra.', display:'«tot i que» o «com que»', answers:['Com que'] },
      ],
      theory:'«Com que» + causa: com que plovia, vam agafar un taxi. «Tot i que» + dificultat: tot i que plovia, hi vam anar a peu.', example:'Tot i que és petit, el pis és molt còmode.' },

    { id:'b1-ptq8', type:'reorder', level:'b1', category:'Plusquamperfet i «tot i que»',
      question:'Ordena les parts per formar una frase correcta:',
      text:"Un dels dos fets va passar abans que l'altre.",
      parts:['algú','Quan','havia obert la finestra.','van tornar a casa,'],
      correct:[1,3,0,2],
      theory:'La finestra es va obrir abans que tornessin: per això va en plusquamperfet («havia obert»).', example:'Quan ens vam llevar, havia nevat.' },

    { id:'b1-ptq9', type:'reading', level:'b1', category:'Plusquamperfet i «tot i que»',
      text:"Diumenge la Gemma va arribar a l'aeroport dues hores abans del vol. Tot i que ho havia preparat tot la nit abans, a la cua es va adonar que no duia el passaport. Llavors li va trucar el seu pare: l'havia trobat damunt la taula de la cuina. L'hi va portar amb taxi, i quan va arribar, els altres passatgers ja havien pujat a l'avió. Per sort, encara no havien tancat la porta.",
      question:'On era el passaport?',
      options:['A la maleta','Al taxi','A casa'],
      correct:2,
      variants:[
        { question:'Què havien fet els altres passatgers quan va arribar el pare?', options:["Havien pujat a l'avió",'Havien tornat a casa','Encara feien cua'], correct:0, theory:"«Ja havien pujat a l'avió» és un plusquamperfet: ho van fer abans que arribés el pare." },
      ],
      theory:"El pare l'havia trobat damunt la taula de la cuina: la Gemma se l'havia deixat a casa.", example:"Es va adonar que s'havia deixat el mòbil." },
  ],
  a2: [
    // ── SER, ESTAR I SEMBLAR ──
    { id:'a2-ses1', type:'choice', level:'a2', category:'Ser, estar i semblar',
      question:'Tria el verb adequat per completar la frase:',
      text:'La conec molt bé: la Berta ___ una persona molt alegre i sociable.',
      options:['està','és','sembla'],
      correct:1,
      variants:[
        { text:"L'Antoni ___ dentista des de fa molts anys.", options:['és','sembla','està'], correct:0, theory:"Per dir la professió amb un nom («dentista»), només hi va «ser». ✗ «Està» és agramatical amb un nom. ✗ «Sembla» diria que només ho aparenta, i «des de fa molts anys» diu que és un fet." },
        { text:'Conec bé la música que toca el Pau: ___ molt alegre i rítmica.', options:['sembla','està','és'], correct:2, theory:"«Conec bé la música» indica que ho saps del cert → SER (una característica, no una impressió). ✗ «Sembla» implicaria que només t'ho sembla, però has dit que la coneixes bé. ✗ «Està» no escau: l'alegria i el ritme són característiques de la música, no un estat passatger." },
      ],
      theory:"«La conec molt bé» indica que ho saps del cert → SER (fet, no impressió). ✗ «Sembla» implicaria que només t'ho sembla, però has dit que la coneixes bé. ✗ «Està» és agramatical: amb un sintagma nominal («una persona…») només hi va «ser».", example:"La Maria és molt divertida, però avui està trista." },

    { id:'a2-ses2', type:'choice', level:'a2', category:'Ser, estar i semblar',
      question:"Quin verb és el correcte per completar la frase?",
      text:'Ara el Martí ___ molt nerviós perquè té un examen important.',
      options:['és','estava','està'],
      correct:2,
      variants:[
        { text:'Ara la Jana ___ contenta perquè avui és el seu aniversari.', options:['estava','està','és'], correct:1, theory:'«Contenta» diu com està ara la Jana, per l\'aniversari: és un estat, «està». «És contenta» parlaria del seu caràcter, i «estava» és passat, però la frase parla d\'ara.' },
        { text:'Ara l\'Oriol ___ distret perquè ha dormit poc.', options:['està','és','estava'], correct:0, theory:'«Distret» diu com està ara l\'Oriol, perquè ha dormit poc: un estat, «està». «És distret» parlaria de la seva manera de ser, i «estava» és passat, però la frase parla d\'ara.' },
      ],
      theory:'«Ara… perquè té un examen» parla d\'un estat d\'ara: «està». «És nerviós» parlaria de la seva manera de ser, i «estava» és passat, però la frase parla d\'ara.', example:'Avui estic de mal humor. / Normalment soc una persona alegre.' },

    { id:'a2-ses3', type:'fill', level:'a2', category:'Ser, estar i semblar',
      question:'Omple amb el verb correcte (ser, estar o semblar):',
      text:'Aquí has de triar entre ser, estar i semblar. Pensa en la diferència entre un tret real i la simple impressió que algú fa als altres.',
      sentence:"L'Aniol ___ tímid, però en realitat és molt obert quan el coneixes.",
      display:"verb d'aparença (la impressió que dona)",
      answers:['sembla'],
      variants:[
        { sentence:"La Rosa ___ seriosa, però en realitat té molt bon humor.", answers:['sembla'] },
        { sentence:"Aquest restaurant ___ car, però els preus són molt raonables.", answers:['sembla'] },
      ],
      theory:"«Semblar» expressa l'aparença que una persona dona als altres, sense implicar que sigui una característica real.", example:"En Martí sembla tímid, però és molt obert." },

    { id:'a2-ses4', type:'choice', level:'a2', category:'Ser, estar i semblar',
      question:'Tria la frase correcta:',
      text:'La Gina i la seva amiga comparteixen el mateix caràcter. En català, quan volem evitar repetir un adjectiu amb els verbs ser, estar i semblar, cal usar un pronom especial.',
      options:["La Gina és simpàtica i la seva amiga també la és.","La Gina és simpàtica i la seva amiga també ho és.","La Gina és simpàtica i la seva amiga també és."],
      correct:1,
      variants:[
        { question:'Tria la frase correcta:', text:'En Bernat és responsable. En català, quan volem evitar repetir un adjectiu amb el verb ser, cal usar un pronom especial.', options:["En Bernat és responsable i la seva parella també ho és.","En Bernat és responsable i la seva parella la és també.","En Bernat és responsable i la seva parella també és."], correct:0 },
        { question:'Tria la frase correcta:', text:'La Sara sembla cansada. En català, quan volem evitar repetir un adjectiu amb el verb semblar, cal usar un pronom especial.', options:["La Sara sembla cansada i la seva companya sembla.","La Sara sembla cansada i la seva companya la sembla.","La Sara sembla cansada i la seva companya ho sembla."], correct:2 },
      ],
      theory:"El pronom «ho» substitueix l'atribut ja esmentat amb els verbs ser, estar i semblar. No es pot ometre ni usar «la/el».", example:"La Marta és tímida i la seva germana també ho és." },

    { id:'a2-ses5', type:'fill', level:'a2', category:'Ser, estar i semblar',
      question:'Omple amb ser o estar:',
      text:'El cansament és un estat temporal que canvia d\'un dia a l\'altre. En català, els estats temporals es construeixen amb un verb diferent que els trets permanents de caràcter.',
      sentence:'El Josep ___ cansat avui perquè ha treballat moltes hores.',
      display:'ser o estar?',
      answers:['està'],
      variants:[
        { text:'La preocupació és un estat d\'ànim temporal que canvia segons les circumstàncies. En català, els estats temporals es construeixen amb un verb diferent que els trets permanents.', sentence:'La Núria ___ preocupada perquè demà té un examen important.', answers:['està'] },
        { text:'La nacionalitat és un tret permanent, no un estat temporal. En català, els trets permanents es construeixen amb un verb diferent que els estats passatgers.', sentence:'El meu veí ___ de Girona, però viu a Lleida des de fa anys.', answers:['és'], accentsEstrictes:['és'] },
      ],
      theory:"El cansament és un estat físic temporal → «estar». Atenció: «ser cansat» té un significat diferent i vol dir ser esgotador o pesat («Aquesta feina és molt cansada»).", example:'Avui la Marta està cansada. / Normalment és molt activa.' },

    { id:'a2-ses6', type:'reading', level:'a2', category:'Ser, estar i semblar',
      text:"L'Emma és una persona molt sociable i alegre. Avui, però, està una mica trista perquè la seva amiga no ha pogut venir. Tot i així, sembla contenta quan parla amb nosaltres.",
      audio:'a2/a2-ses6-v1.mp3',
      question:'Quina afirmació és correcta?',
      options:['L\'Emma normalment és trista, però avui està alegre tot i que sembla cansada.','L\'Emma normalment és alegre, però avui està trista tot i que sembla contenta.','L\'Emma normalment és alegre, i avui també ho està, tot i que sembla trista.'],
      correct:1, theory:"«És» (permanent), «està» (avui), «sembla» (aparença). Cada verb té una funció diferent.", example:"Ser: permanent. Estar: transitori. Semblar: aparença." },

    { id:'a2-ses7', type:'listen', level:'a2', category:'Ser, estar i semblar',
      question:'Com és en Pere normalment?',
      text:'—Com és el teu germà? —En Pere és molt tranquil i sociable. Però aquests dies està nerviós perquè comença una feina nova. —Doncs ahir semblava content. —Sí, sembla content, però està preocupat.',
      audio:'a2/a2-ses7-v1.mp3',
      options:['Tranquil i sociable','Nerviós i preocupat','Content i tímid'],
      correct:0,
      theory:"«És tranquil i sociable» diu com és en Pere; «està nerviós» i «està preocupat» són aquests dies, i «sembla content», l'aparença.",
      example:'En Pere és tranquil, però aquests dies està nerviós.',
      variants:[
        { question:'Com és la Clara normalment?', text:'—Com és la teva germana? —La Clara és molt alegre i oberta. Però aquests dies està preocupada perquè té exàmens. —Doncs avui semblava tranquil·la. —Sembla tranquil·la, però està nerviosa.', audio:'a2/a2-ses7-var1-v1.mp3', options:['Alegre i oberta','Nerviosa i preocupada','Tranquil·la i tímida'], correct:0, theory:'«És alegre i oberta» (manera de ser); «està preocupada» i «nerviosa» (ara); «sembla tranquil·la» (aparença).', example:'La Clara és alegre, però avui està nerviosa.' },
      ] },

    { id:'a2-ses8', type:'listen', level:'a2', category:'Ser, estar i semblar',
      question:'Com està la Marta avui?',
      text:'Avui la Marta està molt nerviosa: té una entrevista de feina. Normalment és una persona tranquil·la i sembla segura de tot, però ara no para quieta.',
      audio:'a2/a2-ses8-v1.mp3',
      options:['Nerviosa','Tranquil·la','Segura'],
      correct:0,
      theory:"«Està nerviosa» és avui; «és tranquil·la», sempre, i «sembla segura», l'aparença.",
      example:'Avui la Marta està nerviosa.',
      variants:[
        { question:'Com està en Jordi avui?', text:'En Jordi normalment és una persona nerviosa, però avui està molt tranquil: ha acabat els exàmens. Sembla cansat, però no ho està.', audio:'a2/a2-ses8-var1-v1.mp3', options:['Tranquil','Nerviós','Cansat'], correct:0, theory:'«Avui està molt tranquil»; nerviós, ho és normalment; cansat, només ho sembla («no ho està»).', example:'Sembla cansat, però no ho està.' },
      ] },

    { id:'a2-ses9', type:'listen', level:'a2', category:'Ser, estar i semblar',
      question:'Com és el veí, de veritat?',
      text:"Ahir vaig conèixer el meu nou veí. Sembla seriós, però és molt divertit: m'ho vaig passar molt bé parlant amb ell. Avui està una mica trist perquè ha perdut la feina.",
      audio:'a2/a2-ses9-v1.mp3',
      options:['Divertit','Seriós','Trist'],
      correct:0,
      theory:'«Sembla seriós, però és molt divertit»: és divertit; trist, només ho està avui.',
      example:'Sembla seriós, però és molt divertit.' },

    // ── ADJECTIUS DE CARÀCTER ──
    { id:'a2-adc1', type:'choice', level:'a2', category:'Adjectius de caràcter',
      question:'Quina és la forma femenina correcta de «simpàtic»?',
      text:'En català, molts adjectius de caràcter canvien de forma segons el gènere. Prova de trobar la forma femenina correcta de «simpàtic».',
      options:['simpàtique','simpàtica','simpàtics'],
      correct:1,
      variants:[
        { question:'Quina és la forma femenina correcta de «antipàtic»?', text:'En català, molts adjectius de caràcter canvien de forma segons el gènere. Prova de trobar la forma femenina correcta de «antipàtic».', options:['antipàtiques','antipàtique','antipàtica'], correct:2 },
        { question:'Quina és la forma femenina correcta de «pràctic»?', text:'En català, els adjectius acabats en -c segueixen una regla regular per formar el femení. Prova de trobar la forma correcta.', options:['pràctica','pràctiques','pràctice'], correct:0 },
      ],
      theory:"Els adjectius acabats en -c fan el femení en -ca: simpàtic → simpàtica, antipàtic → antipàtica.", example:"En Santi sembla antipàtic, però la Berta és molt simpàtica." },

    { id:'a2-adc2', type:'fill', level:'a2', category:'Adjectius de caràcter',
      question:"Omple amb la forma correcta de l'adjectiu:",
      text:"Els adjectius en català han de concordar en gènere amb el nom que acompanyen. «Extravertit» (masculí) canvia de forma quan descriu una dona.",
      sentence:"La Conxa és molt ___ (extravertit): li encanta conèixer gent nova.",
      display:"forma femenina d'«extravertit»",
      answers:['extravertida'],
      variants:[
        { text:"Els adjectius en català han de concordar en gènere amb el nom que acompanyen. «Divertit» (masculí) canvia de forma quan descriu una dona.", sentence:"La Sara és molt ___ (divertit): sempre ens fa riure a tots.", display:"forma femenina de «divertit»", answers:['divertida'] },
        { text:"Els adjectius en català han de concordar en gènere amb el nom que acompanyen. «Decidit» (masculí) canvia de forma quan descriu una dona.", sentence:"La meva germana és molt ___ (decidit): sap el que vol i ho aconsegueix.", display:"forma femenina de «decidit»", answers:['decidida'] },
      ],
      theory:"Els adjectius acabats en -t fan el femení en -da: extravertit → extravertida, divertit → divertida.", example:"La Berta és extravertida i el seu germà és introvertit." },

    { id:'a2-adc3', type:'choice', level:'a2', category:'Adjectius de caràcter',
      question:'Quina paraula significa el contrari de «tímid»?',
      text:'En català hi ha molts adjectius de caràcter que es contraposen en parells. Pensa quin s\'oposa millor a «tímid».',
      options:['introvertit','obert','seriós'],
      correct:1,
      variants:[
        { question:'Quina paraula significa el contrari de «pessimista»?', text:'En català hi ha adjectius de caràcter que es contraposen en parells. Pensa quin s\'oposa millor a «pessimista».', options:['optimista','realista','espontani'], correct:0, theory:"«Optimista» és qui veu les coses pel costat bo i confia que sortiran bé. És el contrari de «pessimista».", example:"Tot i els problemes, és molt optimista i sempre troba una solució." },
        { question:'Quina paraula significa el contrari de «antipàtic»?', text:'En català hi ha adjectius de caràcter que es contraposen en parells. Pensa quin s\'oposa millor a «antipàtic».', options:['seriós','divertit','simpàtic'], correct:2, theory:"«Simpàtic» és qui és agradable i cau bé a la gent. És el contrari d'«antipàtic».", example:"El nou veí és molt simpàtic: sempre ens saluda amb un somriure." },
      ],
      theory:"«Obert» s'usa per a persones que es comuniquen sense reserves ni dificultat.", example:"Sembla tímida, però quan la coneixes és molt oberta i parladora." },

    { id:'a2-adc4', type:'fill', level:'a2', category:'Adjectius de caràcter',
      question:'Forma el plural correcte:',
      text:'Els adjectius en català han de concordar en gènere i nombre amb el nom. Els adjectius acabats en -ble (amable, sociable...) no canvien entre masculí i femení, però sí fan el plural.',
      sentence:'Els meus companys de classe són molt ___ (sociable).',
      display:"plural de «sociable»",
      answers:['sociables'],
      variants:[
        { text:'Els adjectius en català han de concordar en gènere i nombre amb el nom. Els adjectius acabats en -ble (amable, responsable...) no canvien entre masculí i femení, però sí fan el plural.', sentence:'Les meves veïnes són persones molt ___ (amable).', display:"plural de «amable»", answers:['amables'] },
        { text:'Els adjectius en català han de concordar en gènere i nombre amb el nom. Els adjectius acabats en -ble (amable, responsable...) no canvien entre masculí i femení, però sí fan el plural.', sentence:'Els treballadors d\'aquesta empresa són molt ___ (responsable).', display:"plural de «responsable»", answers:['responsables'] },
      ],
      theory:"Els adjectius acabats en -ble (amable, sociable) no canvien entre masculí i femení. El plural afegeix -s.", example:"Són persones molt amables i sociables." },

    { id:'a2-adc5', type:'reading', level:'a2', category:'Adjectius de caràcter',
      text:"Soc un noi amb ganes de conèixer gent nova. Soc valent, decidit, obert i generós. M'agrada la feina que faig i col·laborar per tenir un món millor. M'encanta fer activitats a l'aire lliure.",
      audio:'a2/a2-adc5-v1.mp3',
      question:'Quins adjectius usa per descriure el seu caràcter?',
      options:['tímid, reservat, introvertit','valent, decidit, obert, generós','alegre, espontani, sociable'],
      correct:1, theory:"Llegeix atentament i identifica els adjectius. Tots quatre apareixen explícitament en la descripció.", example:"«valent, decidit, obert i generós» → quatre adjectius de caràcter." },

    { id:'a2-adc6', type:'choice', level:'a2', category:'Adjectius de caràcter',
      question:'Quina forma plural és correcta?',
      text:'L\'adjectiu «tranquil» té una particularitat ortogràfica en femení relacionada amb la ela geminada (l·l). Pensa com queden les formes de plural.',
      options:['tranquils i tranquil·les','tranquiles i tranquilas','tranquils i tranquiles'],
      correct:0,
      variants:[
        { question:'Quina és la forma femenina singular correcta de «tranquil»?', text:'L\'adjectiu «tranquil» té una particularitat ortogràfica relacionada amb la ela geminada (l·l) que afecta les formes femenines.', options:['tranquila','tranquil·la','tranquíla'], correct:1 },
        { question:'Quina frase té l\'adjectiu correctament escrit?', text:'Recorda la particularitat de la l·l geminada de «tranquil» en les formes femenines.', options:['Elles estan molt tranquiles.','Elles estan molt tranquils.','Elles estan molt tranquil·les.'], correct:2 },
      ],
      theory:"«Tranquil» fa femení «tranquil·la» (l·l geminada) i plurals «tranquils» (masc.) i «tranquil·les» (fem.).", example:"Ells són molt tranquils. / Elles són molt tranquil·les." },

    { id:'a2-adc7', type:'listen', level:'a2', category:'Adjectius de caràcter',
      question:'Com és la Laia amb la gent que no coneix?',
      text:"—La meva companya de pis es diu Laia. És molt amable i generosa: sempre m'ajuda. Però amb la gent nova és tímida i no parla gaire. —I tu, com ets? —Jo soc més extravertida: parlo amb tothom.",
      audio:'a2/a2-adc7-v1.mp3',
      options:['Tímida','Extravertida','Impacient'],
      correct:0,
      theory:'«Amb la gent nova és tímida» és la Laia; qui parla diu de si mateixa que és extravertida.',
      example:'La Laia és amable i generosa, però una mica tímida.',
      variants:[
        { question:"Com és l'Arnau quan ha d'esperar?", text:'—El meu company de feina es diu Arnau. És molt sociable i divertit: parla amb tothom. Però és una mica impacient: no li agrada esperar. —I tu, com ets? —Jo soc més tranquil i reservat.', audio:'a2/a2-adc7-var1-v1.mp3', options:['Impacient','Tranquil','Reservat'], correct:0, theory:'«És una mica impacient: no li agrada esperar.» Tranquil i reservat és qui parla.', example:'És una mica impacient.' },
      ] },

    { id:'a2-adc8', type:'listen', level:'a2', category:'Adjectius de caràcter',
      question:'Què tenen en comú en Joan i la Núria?',
      text:'—Com són els nous companys de feina? —En Joan és molt simpàtic, divertit i amable, però una mica impacient. La Núria és seriosa, amable i força formal.',
      audio:'a2/a2-adc8-v1.mp3',
      options:['Són amables','Són divertits','Són seriosos'],
      correct:0,
      theory:'«Amable» surt a les dues llistes: en Joan és «simpàtic, divertit i amable»; la Núria, «seriosa, amable i força formal».',
      example:'En Joan i la Núria són amables.',
      variants:[
        { question:"Què tenen en comú la Mar i l'Emma?", text:"—Com són les teves noves veïnes? —La Mar és molt sincera i oberta, però una mica distant. L'Emma és sincera, tímida i molt generosa.", audio:'a2/a2-adc8-var1-v1.mp3', options:['Són sinceres','Són obertes','Són generoses'], correct:0, theory:"Totes dues són «sinceres»; oberta, només la Mar; generosa, només l'Emma.", example:'Totes dues són molt sinceres.' },
      ] },

    { id:'a2-adc9', type:'listen', level:'a2', category:'Adjectius de caràcter',
      question:'Com NO ha de ser la persona nova?',
      text:'Busquem una persona per compartir pis. Som tres persones tranquil·les i ordenades. Volem algú sincer i obert. No volem gent impacient ni egocèntrica.',
      audio:'a2/a2-adc9-v1.mp3',
      options:['Impacient','Sincera','Oberta'],
      correct:0,
      theory:'«No volem gent impacient ni egocèntrica»; sincera i oberta, sí.',
      example:'Busquem una persona sincera i oberta.' },

    // ── PASSAT PERIFRÀSTIC ──
    { id:'a2-pas1', type:'fill', level:'a2', category:'Passat perifràstic',
      question:'Omple amb la forma correcta del passat perifràstic:',
      sentence:"Ahir la Joana ___ (arribar) tard a la feina.",
      display:'passat perifràstic, 3a pers. sing.',
      answers:['va arribar'],
      variants:[
        { sentence:"Diumenge passat en Pau ___ (perdre) el tren de les vuit.", answers:['va perdre'] },
        { sentence:"La setmana passada la Marta ___ (comprar) un cotxe nou.", answers:['va comprar'] },
      ],
      theory:"Passat perifràstic = anar (present) + infinitiu. Per a «ella»: va + arribar = va arribar.", example:"Ahir va arribar tard. / Fa una setmana vaig veure'l." },

    { id:'a2-pas2', type:'choice', level:'a2', category:'Passat perifràstic',
      question:'Quina forma de passat perifràstic és correcta per a «nosaltres»?',
      text:'El passat perifràstic es forma amb l\'auxiliar «anar» en present + infinitiu. La conjugació de l\'auxiliar per a «nosaltres» no segueix la forma del present regular d\'«anar».',
      options:['anem menjar','vam menjar','vem menjar'],
      correct:1,
      variants:[
        { options:['vam estudiar','estudiem','vem estudiar'], correct:0 },
        { options:['vem escriure','vam escriure','anem escriure'], correct:1 },
      ],
      theory:"Conjugació: jo vaig, tu vas, ell/ella va, nosaltres vam, vosaltres vau, ells/elles van + infinitiu.", example:"Ahir vam menjar tots junts a casa de l'àvia." },

    { id:'a2-pas3', type:'reorder', level:'a2', category:'Passat perifràstic',
      question:'Ordena les parts per formar una frase de passat correcta:',
      parts:['quan vaig arribar del Pakistan,','el primer dia','em vaig matricular','a classes de català'],
      correct:[0,1,2,3],
      theory:"Resultat: «Quan vaig arribar del Pakistan, el primer dia em vaig matricular a classes de català.» En català és molt natural col·locar la circumstància temporal específica («el primer dia») a l'inici de l'oració principal, just darrere de la subordinada temporal.", example:"Quan vaig arribar, em vaig posar a estudiar de seguida." },

    { id:'a2-pas4', type:'choice', level:'a2', category:'Passat perifràstic',
      question:"Quin connector s'usa per indicar una acció posterior en una narració?",
      text:"Vaig entrar a l'aula. ___ vaig veure que era la classe equivocada.",
      options:['Al principi','Llavors','Finalment'],
      correct:1,
      variants:[
        { text:'Vaig trucar a la porta. ___ vaig escoltar un soroll estrany.', options:['Llavors','Al principi','Finalment'], correct:0 },
        { text:'Vaig obrir la finestra. ___ vaig veure que plovia molt.', options:['Al principi','Finalment','Llavors'], correct:2 },
      ],
      theory:"«Llavors» i «aleshores» introdueixen una acció posterior o una conseqüència en una seqüència narrativa.", example:"Vaig obrir la porta. Llavors vaig veure que no hi havia ningú." },

    { id:'a2-pas5', type:'fill', level:'a2', category:'Passat perifràstic',
      question:'Omple amb el passat perifràstic correcte:',
      sentence:"Ahir els meus amics ___ (venir) a casa i van fer un sopar.",
      display:"passat perifràstic 3a pers. pl. de «venir»",
      answers:['van venir','varen venir'],
      variants:[
        { sentence:"El cap de setmana els nens ___ (jugar) al parc tota la tarda.", display:"passat perifràstic 3a pers. pl. de «jugar»", answers:['van jugar','varen jugar'], theory:"Passat perifràstic de «jugar» en 3a pers. pl.: van jugar (forma oral estàndard) o varen jugar (forma literària/occidental, igualment correcta). L'auxiliar «van/varen» + infinitiu «jugar»." },
        { sentence:"A la tarda les meves germanes ___ (sortir) a fer un volt pel centre.", display:"passat perifràstic 3a pers. pl. de «sortir»", answers:['van sortir','varen sortir'], theory:"Passat perifràstic de «sortir» en 3a pers. pl.: van sortir (forma oral estàndard) o varen sortir (forma literària/occidental, igualment correcta). L'auxiliar «van/varen» + infinitiu «sortir»." },
      ],
      theory:"Passat perifràstic de «venir» en 3a pers. pl.: van venir (forma oral estàndard) o varen venir (forma literària/occidental, igualment correcta). L'auxiliar «van/varen» + infinitiu «venir».", example:"Van venir tots a la festa. / Varen venir de molt lluny." },

    { id:'a2-pas6', type:'reading', level:'a2', category:'Passat perifràstic',
      text:"Quan vaig arribar a l'escola, vaig anar directament a l'aula. Vaig seure i de seguida va arribar el professor. Es va presentar i vam fer una activitat. Després va passar llista, però no hi va trobar el meu nom.",
      question:'Quants verbs en passat perifràstic hi ha al text?',
      options:['3','5','8'],
      correct:2, theory:"Compta totes les formes «vaig/vas/va/vam/vau/van + infinitiu»: vaig arribar, vaig anar, vaig seure, va arribar, es va presentar, vam fer, va passar, va trobar = 8.", example:"Vaig arribar → va + arribar = passat perifràstic." },

    // ── PRONOMS FEBLES A2 ──
    { id:'a2-pfa1', type:'choice', level:'a2', category:'Pronoms febles A2',
      question:'Quin pronom substitueix «el llibre» (masculí singular)?',
      text:'«Has vist el llibre?» «Sí, ___ tinc jo.»',
      options:['la','el','en'],
      correct:1,
      variants:[
        { question:'Quin pronom substitueix «el paraigua» (masculí singular)?', text:'«On és el paraigua?» «___ tinc jo.»', options:['en','la','el'], correct:2 },
        { question:'Quin pronom substitueix «el carnet» (masculí singular)?', text:'«Has portat el carnet?» «Sí, ___ porto sempre.»', options:['el','la','en'], correct:0 },
      ],
      theory:"El pronom «el» substitueix un CD masculí singular determinat. «La» és per al femení, «en» per a partitius.", example:"«On és el gat?» «El tinc a casa.»" },

    { id:'a2-pfa2', type:'fill', level:'a2', category:'Pronoms febles A2',
      question:'Substitueix el CD subratllat pel pronom feble adequat:',
      sentence:"Convido <u>les meves amigues</u>. → ___ convido.",
      display:'pronom CD femení plural',
      answers:['les'],
      variants:[
        { question:'Substitueix el CD subratllat pel pronom feble adequat:', sentence:"Compro <u>els bitllets</u>. → ___ compro.", display:'pronom CD masculí plural', answers:['els'], theory:"«Els» substitueix un CD masculí plural determinat. El pronom va davant del verb conjugat." },
        { question:'Substitueix el CD subratllat pel pronom feble adequat:', sentence:"Saludo <u>la meva germana</u>. → ___ saludo.", display:'pronom CD femení singular', answers:['la'], theory:"«La» substitueix un CD femení singular determinat. El pronom va davant del verb conjugat." },
      ],
      theory:"«Les» substitueix un CD femení plural determinat. El pronom va davant del verb conjugat.", example:"«Has vist les claus?» «Sí, les he vistes a la taula.»" },

    { id:'a2-pfa3', type:'choice', level:'a2', category:'Pronoms febles A2',
      question:"Quina frase usa correctament el pronom feble?",
      text:"Vols dir «He vingut per veure la directora.» Quina és la construcció correcta amb el pronom feble?",
      options:["L'he vingut per veure.","He vingut per veure-la.","He vingut per-la veure."],
      correct:1,
      variants:[
        { text:'Vols dir «Hem sortit per recollir la Nina a l\'escola.» Quina és la construcció correcta amb el pronom feble?', options:["Hem sortit per recollir-la.","Les hem sortit per recollir.","Hem sortit per-la recollir."], correct:0 },
        { text:'Vols dir «Va tornar per buscar les claus.» Quina és la construcció correcta amb el pronom feble?', options:["Va tornar les per buscar.","Va tornar per-les buscar.","Va tornar per buscar-les."], correct:2 },
      ],
      theory:"Quan l'infinitiu expressa finalitat darrere de «per» (o va darrere de «sense», «de»...), el pronom feble va enclític: darrere i unit a l'infinitiu amb guionet («per veure-la»). Atenció: en les perífrasis verbals («haver de», «tornar a»...) el pronom sí que pot anar davant del verb conjugat: «Ho he de fer» / «He de fer-ho».", example:'He vingut per veure-la. / M\'alegro de conèixer-lo. / Va marxar sense dir-ho.' },

    { id:'a2-pfa4', type:'choice', level:'a2', category:'Pronoms febles A2',
      question:"Quin pronom s'usa per substituir una quantitat indeterminada?",
      text:'«Vols pa?» «Sí, ___ vull, gràcies.»',
      options:['el','ho','en'],
      correct:2,
      variants:[
        { text:'«Tens llet?» «Sí, ___ tinc al frigorífic.»', options:['ho','en','el'], correct:1 },
        { text:'«Necessites temps?» «Sí, ___ necessito molt.»', options:['en','el','ho'], correct:0 },
      ],
      theory:"«En» s'usa com a pronom partitiu quan el CD no porta article determinat o quan hi ha quantitat indeterminada.", example:"«Tens germans?» «Sí, en tinc dos.» / «Vols cafè?» «En vull una mica.»" },

    { id:'a2-pfa5', type:'fill', level:'a2', category:'Pronoms febles A2',
      question:'Omple el buit amb el pronom feble adequat:',
      text:'Per substituir un adjectiu o atribut amb els verbs ser, estar i semblar, el català fa servir un pronom neutre que no concorda en gènere ni nombre.',
      sentence:"«La Raquel és divertida?» «Sí, ___ és, i molt.»",
      display:"pronom que substitueix l'adjectiu «divertida»",
      answers:['ho'],
      variants:[
        { sentence:"«Els teus pares estan contents?» «Sí, ___ estan molt.»", display:"pronom que substitueix l'adjectiu «contents»", answers:['ho','hi'] },
        { sentence:"«Aquesta pel·lícula sembla avorrida?» «Doncs sí, ___ sembla bastant.»", display:"pronom que substitueix l'adjectiu «avorrida»", answers:['ho'] },
      ],
      theory:"«Ho» substitueix l'atribut (adjectiu) dels verbs ser, estar i semblar. No s'usa «la» o «el» per substituir adjectius.", example:"«Sembla tímid?» «Sí, ho sembla, però no ho és.»" },

    { id:'a2-pfa6', type:'choice', level:'a2', category:'Pronoms febles A2',
      question:'Quina frase usa correctament el pronom feble?',
      text:'En frases declaratives amb verb conjugat, el pronom feble es col·loca DAVANT del verb. La posició darrere del verb (enclítica) s\'usa en imperatiu o infinitiu, no en oracions normals.',
      options:["Busco els documents. Busco-los demà.","Busco els documents. Els busco demà.","Busco els documents. Busco'ls demà."],
      correct:1,
      variants:[
        { options:["Espero els meus amics. Els espero a la plaça.","Espero els meus amics. Espero-los a la plaça.","Espero els meus amics. Espero'ls a la plaça."], correct:0 },
        { options:["Truco les meves germanes. Truco-les avui.","Truco les meves germanes. Truco'ls avui.","Truco les meves germanes. Les truco avui."], correct:2 },
      ],
      theory:"En frases declaratives amb verb conjugat, el pronom feble va davant del verb: els busco, la crido, ho faig.", example:"Els documents? Els busco demà. / Necessito buscar-los ara." },

    { id:'a2-pfa7', type:'listen', level:'a2', category:'Pronoms febles A2',
      question:'Què no ha pogut comprar?',
      text:"—Has comprat el pa? —Sí, l'he comprat al forn del costat. —I les pomes? —No, no les he trobades. Però he comprat peres: en tinc un quilo.",
      audio:'a2/a2-pfa7-v1.mp3',
      options:['Les pomes','El pa','Les peres'],
      correct:0,
      theory:"«No les he trobades»: «les» substitueix «les pomes». «L'he comprat» és el pa, i «en tinc un quilo», les peres.",
      example:'—I les pomes? —No les he trobades.',
      variants:[
        { question:'Què no ha pogut comprar?', text:"—Has comprat la llet? —Sí, l'he comprada al supermercat. —I els ous? —No, no els he trobats. Però he comprat formatge: en tinc mig quilo.", audio:'a2/a2-pfa7-var1-v1.mp3', options:['Els ous','La llet','El formatge'], correct:0, theory:"«No els he trobats»: «els» són els ous. La llet, «l'he comprada»; del formatge, «en tinc mig quilo».", example:'Els ous, no els he trobats.' },
      ] },

    { id:'a2-pfa8', type:'listen', level:'a2', category:'Pronoms febles A2',
      question:'Què no troba?',
      text:'—Tens les claus de casa? —Sí, les tinc a la bossa. —I el teu telèfon? —No el trobo! —Vols que et passi la cartera? —Sí, si us plau, moltes gràcies.',
      audio:'a2/a2-pfa8-v1.mp3',
      options:['El telèfon','Les claus','La cartera'],
      correct:0,
      theory:'«No el trobo»: «el» substitueix «el telèfon». «Les tinc» són les claus.',
      example:'—I el teu telèfon? —No el trobo!',
      variants:[
        { question:'Què no troba?', text:'—Tens el telèfon? —Sí, el tinc a la butxaca. —I la cartera? —També la tinc. Però les claus… no les trobo! —Tranquil, jo tinc les meves.', audio:'a2/a2-pfa8-var1-v1.mp3', options:['Les claus','El telèfon','La cartera'], correct:0, theory:'«No les trobo»: «les» són les claus. El telèfon i la cartera, els té.', example:'Les claus, no les trobo.' },
      ] },

    { id:'a2-pfa9', type:'listen', level:'a2', category:'Pronoms febles A2',
      question:'A qui ha vist?',
      text:"Hola, mama! Ja he vist la Laia: l'he trobada al mercat. En Marc, no l'he vist, però li he enviat un missatge. Les seves germanes, les veuré dissabte.",
      audio:'a2/a2-pfa9-v1.mp3',
      options:['La Laia','En Marc','Les germanes'],
      correct:0,
      theory:"«L'he trobada al mercat» és la Laia; en Marc, «no l'he vist»; les germanes, «les",
      example:"Has vist la Laia? Sí, l'he vista al mercat." },

    // ── IMPERFET D'INDICATIU ──
    { id:'a2-imp1', type:'fill', level:'a2', category:"Imperfet d'indicatiu",
      question:"Omple amb l'imperfet correcte:",
      text:"L'imperfet d'indicatiu s'usa per a hàbits i rutines del passat. Els verbs de la 1a conjugació (-ar) segueixen el patró: -ava, -aves, -ava, -àvem, -àveu, -aven.",
      sentence:"De petit, el meu avi sempre ___ (explicar) contes fantàstics.",
      display:"imperfet, 3a pers. sing. d'«explicar»",
      answers:['explicava'],
      variants:[
        { sentence:"De jove, la meva mare ___ (cantar) a la coral del poble cada setmana.", display:"imperfet, 3a pers. sing. de «cantar»", answers:['cantava'] },
        { sentence:"Quan vivíem al poble, sempre ___ (passejar, nosaltres) vora el riu al capvespre.", display:"imperfet, 1a pers. pl. de «passejar»", answers:['passejàvem'] },
      ],
      theory:"L'imperfet s'usa per a hàbits i rutines del passat. Terminació 3a pers. sing. verbs -ar: -ava.", example:'Quan tenia deu anys, cada estiu anava a la platja. / Sempre llegíem abans de dormir.' },

    { id:'a2-imp2', type:'choice', level:'a2', category:"Imperfet d'indicatiu",
      question:"Quina forma d'imperfet és correcta per a «nosaltres» amb «ser»?",
      text:"El verb «ser» té un imperfet completament irregular: les formes regulars no hi funcionen. Tria la forma correcta per a «nosaltres».",
      options:['erem','érem','eram'],
      correct:1,
      variants:[
        { question:'Quina forma de l\'imperfet de «ser» és correcta per a «ells/elles»?', text:'El verb «ser» té un imperfet completament irregular. Tria la forma correcta per a «ells/elles».', options:['eren','éren','eran'], correct:0 },
        { question:'Quina forma de l\'imperfet de «ser» és correcta per a «jo»?', text:'El verb «ser» té un imperfet completament irregular. Tria la forma correcta per a «jo».', options:['éra','ere','era'], correct:2 },
      ],
      theory:"El verb «ser» en imperfet és irregular: era, eres, era, érem, éreu, eren. La primera persona del plural porta accent: érem.", example:"Quan érem petits, érem molt entremaliadets." },

    { id:'a2-imp3', type:'choice', level:'a2', category:"Imperfet d'indicatiu",
      question:"Quan s'usa l'imperfet en lloc del passat perifràstic?",
      text:"En català hi ha dos temps de passat principals: l'imperfet i el passat perifràstic. El passat perifràstic s'usa per a accions puntuals i acabades; l'imperfet, per a situacions més duradores.",
      options:['Per a accions acabades en un moment concret del passat','Per a descripcions, hàbits i estats del passat','Per a accions que passen ara'],
      correct:1,
      variants:[
        { question:'Quina frase usa l\'imperfet correctament?', options:['Ahir vaig córrer deu quilòmetres.','Demà aniré al metge.','De petita, cada estiu anava a la platja.'], correct:2 },
        { question:'Quina frase usa l\'imperfet correctament?', options:['Sempre que plovia, llegia a la vora del foc.','El curs passat vaig estudiar molt.','Ara menjo un entrepà.'], correct:0 },
      ],
      theory:"Imperfet = descripció, hàbit, estat sense moment concret. Passat perifràstic = acció acabada en un moment específic.", example:"Cada dia anava a l'escola a peu. (hàbit) / Ahir vaig anar en cotxe. (acció concreta)" },

    { id:'a2-imp4', type:'fill', level:'a2', category:"Imperfet d'indicatiu",
      question:"Completa amb la perífrasi d'hàbit passat:",
      text:"La perífrasi «soler + infinitiu» en imperfet expressa un hàbit del passat: allò que algú feia regularment. Recorda com es conjuga «soler» en imperfet.",
      sentence:"La meva àvia ___ (soler) anar al mercat cada dissabte al matí.",
      display:"imperfet de «soler» (3a pers. sing.)",
      answers:['solia'],
      variants:[
        { sentence:"Quan érem joves, ___ (soler, nosaltres) sopar tots junts cada diumenge.", display:"imperfet de «soler» (1a pers. pl.)", answers:['solíem'] },
        { sentence:"De petits, els meus germans ___ (soler) jugar al carrer fins que es feia fosc.", display:"imperfet de «soler» (3a pers. pl.)", answers:['solien'] },
      ],
      theory:"«Soler + infinitiu» expressa un hàbit del passat. En imperfet: solia, solies, solia, solíem, solíeu, solien.", example:"Solia anar al gimnàs tres cops per setmana." },

    { id:'a2-imp5', type:'reading', level:'a2', category:"Imperfet d'indicatiu",
      text:"Quan era petit, el meu pare solia portar-me al parc cada diumenge. Jo sempre portava la meva pilota i jugava amb altres nens. La meva mare, en canvi, preferia quedar-se a casa i llegir.",
      question:"Per a quina funció s'usa l'imperfet en aquest text?",
      options:['Per a accions puntuals i acabades en un dia concret','Per a descriure hàbits i rutines del passat','Per a parlar de plans de futur'],
      correct:1, theory:"El text usa l'imperfet per a hàbits repetits («solia», «sempre portava», «jugava», «preferia»). Cap acció és puntual.", example:"Solia portar-me = era un hàbit regular del passat." },

    { id:'a2-imp6', type:'fill', level:'a2', category:"Imperfet d'indicatiu",
      question:"Escriu la forma correcta de l'imperfet:",
      text:"El verb «fer» és irregular en imperfet: no segueix el patró regular en -ava, sinó un de propi. Recorda'n la forma.",
      sentence:"Quan tenia vint anys, ___ (fer) molt esport i tenia molta energia.",
      display:"imperfet 1a pers. sing. de «fer»",
      answers:['feia'],
      variants:[
        { text:"El verb «dir» és irregular en imperfet i es conjuga com «fer». Recorda'n la forma.", sentence:"De petita, la meva mare sempre em ___ (dir) que estudiés molt.", display:"imperfet 3a pers. sing. de «dir»", answers:['deia'], theory:"«Dir» fa l'imperfet d'indicatiu amb -ei-, com «fer» i «riure»: jo deia, tu deies, ell deia, nosaltres dèiem, vosaltres dèieu, ells deien.", example:"El meu avi sempre deia que la paciència ho és tot." },
        { text:"El verb «riure» és irregular en imperfet i es conjuga com «fer». Recorda'n la forma.", sentence:"Quan ens explicava acudits, tothom ___ (riure) molt.", display:"imperfet 3a pers. sing. de «riure»", answers:['reia'], theory:"«Riure» fa l'imperfet d'indicatiu amb -ei-, com «fer» i «dir»: jo reia, tu reies, ell reia, nosaltres rèiem, vosaltres rèieu, ells reien.", example:'Quan tenia sis anys, reia molt amb els dibuixos animats.' },
      ],
      theory:"«Fer» en imperfet d'indicatiu: jo feia, tu feies, ell feia, nosaltres fèiem, vosaltres fèieu, ells feien. La terminació -ia/-ies és regular per als verbs de la 2a conjugació.", example:"Quan tenia vint anys, feia molt esport cada dia." },

    { id:'a2-imp7', type:'listen', level:'a2', category:"Imperfet d'indicatiu",
      question:'Què feia a la tarda quan era jove?',
      text:"Quan era jove, vivia en un poble de muntanya. Cada matí anava a l'escola a peu i, a la tarda, ajudava el meu avi a l'hort. Els diumenges tota la família dinava junta. Ara visc a la ciutat i agafo el metro cada dia.",
      audio:'a2/a2-imp7-v1.mp3',
      options:["Ajudava l'avi a l'hort","Anava a l'escola a peu",'Agafava el metro'],
      correct:0,
      theory:"«A la tarda ajudava el meu avi a l'hort»: un hàbit del passat, en imperfet. L'escola era al matí, i el metro és d'ara («agafo»).",
      example:"Quan era jove, ajudava el meu avi a l'hort.",
      variants:[
        { question:'Què feia a la tarda quan era petita?', text:"Quan era petita, vivia a la ciutat, en un pis molt petit. Cada matí agafava l'autobús per anar a l'escola i, a la tarda, anava a classe de piano. Els dissabtes visitàvem els avis al poble.", audio:'a2/a2-imp7-var1-v1.mp3', options:['Anava a classe de piano',"Agafava l'autobús",'Visitava els avis'], correct:0, theory:"«A la tarda, anava a classe de piano»; l'autobús era al matí, i els avis, els dissabtes.", example:'A la tarda anava a classe de piano.' },
      ] },

    { id:'a2-imp8', type:'listen', level:'a2', category:"Imperfet d'indicatiu",
      question:'Què feien els diumenges?',
      text:'—Què feies els estius quan eres petit? —Anàvem al poble dels avis. Cada dia em llevava tard i jugava al carrer amb els cosins. A la tarda fèiem bicicleta, i els diumenges anàvem a la platja.',
      audio:'a2/a2-imp8-v1.mp3',
      options:['Anaven a la platja','Feien bicicleta','Jugaven al carrer'],
      correct:0,
      theory:'«Els diumenges anàvem a la platja». La bicicleta era a la tarda, i el carrer, cada dia.',
      example:'Els diumenges anàvem a la platja.',
      variants:[
        { question:'Què feia els diumenges a la tarda?', text:'—Què feies els caps de setmana quan eres jove? —Els dissabtes treballava al bar del meu tiet. Els diumenges al matí jugàvem a bàsquet, i a la tarda anàvem al cinema amb els amics.', audio:'a2/a2-imp8-var1-v1.mp3', options:['Anava al cinema','Jugava a bàsquet','Treballava al bar'], correct:0, theory:'«A la tarda anàvem al cinema»; al matí jugaven a bàsquet, i els dissabtes treballava.', example:'Els diumenges anàvem al cinema.' },
      ] },

    { id:'a2-imp9', type:'listen', level:'a2', category:"Imperfet d'indicatiu",
      question:'On treballava fa deu anys?',
      text:'Fa deu anys vivia a Girona i treballava en una botiga. Cada dia hi anava en bicicleta. Ara visc a Tarragona i treballo en un hospital. I de petit, volia treballar en una escola!',
      audio:'a2/a2-imp9-v1.mp3',
      options:['En una botiga','En un hospital','En una escola'],
      correct:0,
      theory:'«Fa deu anys… treballava en una botiga»; ara treballa en un hospital.',
      example:'Abans treballava en una botiga; ara treballo en un hospital.' },

    // ── LÈXIC A2: CARÀCTER I EMOCIONS ──
    { id:'a2-lex1', type:'choice', level:'a2', category:"Lèxic A2: caràcter i emocions",
      question:"Quina expressió s'usa per dir que algú sent molta vergonya i vol desaparèixer?",
      text:'El català té expressions molt vives per descriure reaccions emocionals intenses. Per a la vergonya màxima, hi ha una expressió que evoca la imatge de desaparèixer del tot.',
      options:['em poso a riure','em vull fondre','em quedo sense paraules'],
      correct:1,
      variants:[
        { options:['em vull fondre','em quedo sense paraules','em poso a riure'], correct:0 },
        { options:['em quedo sense paraules','em poso a riure','em vull fondre'], correct:2 },
      ],
      theory:"«Em vull fondre» expressa la màxima vergonya: voler desaparèixer. Prové de la imatge de fondre's com si fos mantega.", example:"Quan vaig dir el nom equivocat, em volia fondre!" },

    { id:'a2-lex2', type:'fill', level:'a2', category:'Passat perifràstic',
      question:'Omple amb el connector temporal adequat:',
      sentence:"___ vaig arribar a la porta, vaig adonar-me que havia oblidat les claus.",
      display:'connector temporal que introdueix el moment en què passa alguna cosa',
      answers:['quan'],
      variants:[
        { sentence:"___ vaig encendre l'ordinador, em vaig adonar que no tenia internet.", answers:['quan'] },
        { sentence:"___ el tren va sortir de l'estació, vaig veure que havia pujat al vagó equivocat.", answers:['quan'] },
      ],
      theory:"«Quan» introdueix el moment precís en què una acció té lloc.", example:"Quan vaig obrir la porta, vaig veure que no hi havia ningú." },

    { id:'a2-lex3', type:'choice', level:'a2', category:'Passat perifràstic',
      question:"Quin connector indica el moment inicial d'una narració?",
      options:['finalment','al principi','llavors'],
      correct:1,
      variants:[
        { question:'Quin connector marca la continuació d\'una seqüència temporal?', options:['llavors','al principi','finalment'], correct:0 },
        { question:'Quin connector indica la conclusió d\'una narració?', options:['al principi','llavors','finalment'], correct:2 },
      ],
      theory:"«Al principi» situa el lector al moment inicial del relat. Seqüència típica: al principi → llavors/aleshores → finalment.", example:"Al principi no entenia res. Llavors vaig demanar ajuda. Finalment ho vaig entendre." },

    { id:'a2-pas7', type:'listen', level:'a2', category:'Passat perifràstic',
      question:'Què va fer dissabte a la tarda?',
      text:"Dissabte passat al matí vaig anar al mercat amb la meva mare. Després vam dinar a casa de l'àvia. A la tarda vaig quedar amb els amics i vam anar al cinema. Vaig arribar a casa a les onze, molt cansada.",
      audio:'a2/a2-pas7-v1.mp3',
      options:['Va anar al cinema amb els amics','Va anar al mercat amb la mare',"Va dinar a casa de l'àvia"],
      correct:0,
      theory:"«A la tarda vaig quedar amb els amics i vam anar al cinema»; el mercat va ser al matí, i el dinar a casa de l'àvia, al migdia.",
      example:'A la tarda vam anar al cinema.',
      variants:[
        { question:'Què va fer diumenge a la tarda?', text:'Diumenge passat al matí vaig anar a córrer amb el meu germà. Després vam dinar en un restaurant del port. A la tarda vaig visitar la meva àvia i vaig tornar a casa a les nou.', audio:'a2/a2-pas7-var1-v1.mp3', options:['Va visitar la seva àvia','Va anar a córrer amb el seu germà','Va dinar en un restaurant'], correct:0, theory:'«A la tarda vaig visitar la meva àvia.»', example:'A la tarda vaig visitar la meva àvia.' },
      ] },

    { id:'a2-pas8', type:'listen', level:'a2', category:'Passat perifràstic',
      question:'Què va fer ahir a la nit?',
      text:"—Vas anar al concert ahir? —No, no hi vaig anar. Vaig arribar tard a casa, vaig sopar amb la família i vam veure una pel·lícula. —I abans-d'ahir? —Abans-d'ahir sí que vaig sortir: vaig anar al teatre amb la Marta.",
      audio:'a2/a2-pas8-v1.mp3',
      options:['Va veure una pel·lícula','Va anar al concert','Va anar al teatre'],
      correct:0,
      theory:"«Vam veure una pel·lícula» és ahir. Al concert «no hi va anar», i al teatre va anar-hi abans-d'ahir.",
      example:'Ahir vam veure una pel·lícula.',
      variants:[
        { question:'Què va fer ahir a la nit?', text:'—Vas anar al teatre ahir? —No, ahir no hi vaig anar. Vaig treballar fins tard i després vaig sopar amb un amic. —I dissabte? —Dissabte sí: vaig anar al concert de la Marta.', audio:'a2/a2-pas8-var1-v1.mp3', options:['Va sopar amb un amic','Va anar al teatre','Va anar al concert'], correct:0, theory:'Ahir «no hi vaig anar» (al teatre): va sopar amb un amic. El concert va ser dissabte.', example:'Ahir vaig sopar amb un amic.' },
      ] },

    { id:'a2-pas9', type:'listen', level:'a2', category:'Passat perifràstic',
      question:'Quan va anar a Montserrat?',
      text:"Hola, Joan! Vaig arribar a Barcelona fa una setmana. El primer dia vaig visitar la Sagrada Família, i fa dos dies vam anar a Montserrat amb uns amics. L'any passat no vaig poder venir, però aquest any sí!",
      audio:'a2/a2-pas9-v1.mp3',
      options:['Fa dos dies','Fa una setmana',"L'any passat"],
      correct:0,
      theory:'«Fa dos dies vam anar a Montserrat»; fa una setmana va arribar.',
      example:'Fa dos dies vam anar a Montserrat.' },

    { id:'a2-lex4', type:'reading', level:'a2', category:"Lèxic A2: caràcter i emocions",
      text:"Un dia vaig anar a buscar el meu nebot a l'escola. Llavors, un senyor gran em va dir que el nen havia estat molt bo. Jo li vaig dir: «Quin avi tan simpàtic que tens!». El nen, molt enfadat, em va respondre: «No és el meu avi, és el meu pare!». La veritat és que em vaig posar molt vermella.",
      audio:'a2/a2-lex4-v1.mp3',
      question:"Com es va sentir la persona que explica l'anècdota al final?",
      options:['Contenta i divertida','Avergonyida','Sorpresa però tranquil·la'],
      correct:1, theory:"«Em vaig posar molt vermella» indica vergonya intensa. Posar-se vermell/a és una reacció física associada a la vergonya.", example:"Quan vaig dir alguna cosa inoportuna, em vaig posar vermella de vergonya." },

    { id:'a2-lex5', type:'choice', level:'a2', category:"Lèxic A2: caràcter i emocions",
      question:"Tria l'adjectiu correcte per completar la frase:",
      text:"Estic molt ___ perquè demà tinc una entrevista de feina.",
      options:['nerviós/osa','seriós/osa','tímid/ida'],
      correct:0,
      variants:[
        { text:'Estic molt ___ perquè avui és el primer dia de feina.', options:['seriós/osa','tímid/ida','nerviós/osa'], correct:2 },
        { text:"L'Oriol estava molt ___ perquè havia de parlar davant de tothom.", options:['tímid','nerviós','seriós'], correct:1 },
      ],
      theory:"«Nerviós/osa» s'usa amb «estar» per a un estat d'agitació temporal. «Seriós/osa» i «tímid/ida» solen descriure característiques permanents de caràcter, no estats transitoris.", example:"Estic nerviosa avui. / Normalment soc força tranquil·la." },

    { id:'a2-lex6', type:'listen', level:'a2', category:'Lèxic A2: caràcter i emocions',
      question:'Com va reaccionar el cap?',
      text:'Ahir, a la reunió, vaig dir malament el nom del cap davant de tothom. Al principi, tots es van quedar callats. Llavors el cap es va posar a riure, i jo em vaig posar molt vermella. Després em vaig disculpar i tot va anar bé.',
      audio:'a2/a2-lex6-v1.mp3',
      options:['Es va posar a riure','Es va enfadar','Es va quedar callat'],
      correct:0,
      theory:'«El cap es va posar a riure»; els qui es van quedar callats són els altres, i qui es va posar vermella, qui ho explica.',
      example:'Es va posar a riure i jo em vaig posar vermella.',
      variants:[
        { question:'Com va reaccionar la senyora?', text:"La setmana passada, en un restaurant, vaig tirar un got d'aigua damunt d'una senyora. Al principi, els meus amics es van quedar callats. Llavors la senyora es va enfadar molt. Jo em vaig posar vermell i em vaig disculpar. Finalment, tot va anar bé.", audio:'a2/a2-lex6-var1-v1.mp3', options:['Es va enfadar','Es va quedar callada','Es va posar vermella'], correct:0, theory:'«La senyora es va enfadar molt»; callats, els amics; vermell, qui parla.', example:'La senyora es va enfadar molt.' },
      ] },

    { id:'a2-lex7', type:'listen', level:'a2', category:'Lèxic A2: caràcter i emocions',
      question:'Com està la Júlia?',
      text:'—Hola, Júlia! Et veig trista. —No, no estic trista: estic cansada. Ahir vaig dormir poc. I una mica nerviosa, perquè demà tinc un examen. —Doncs jo estic molt content: he aprovat el meu!',
      audio:'a2/a2-lex7-v1.mp3',
      options:['Cansada i nerviosa','Trista i cansada','Contenta i nerviosa'],
      correct:0,
      theory:"«No estic trista: estic cansada» i «una mica nerviosa». Qui està content és l'altre.",
      example:'Estic cansada i una mica nerviosa.',
      variants:[
        { question:'Com està en Pau?', text:"—Hola, Pau! Et veig content. —Sí, estic molt content: demà començo una feina nova! Però també estic una mica nerviós. —Doncs jo estic trista: el meu millor amic se'n va a viure lluny.", audio:'a2/a2-lex7-var1-v1.mp3', options:['Content i nerviós','Trist i nerviós','Content i trist'], correct:0, theory:'«Estic molt content… però també una mica nerviós.» Trista, ella.', example:'Estic content, però una mica nerviós.' },
      ] },

    { id:'a2-lex8', type:'listen', level:'a2', category:'Lèxic A2: caràcter i emocions',
      question:"Com es va quedar l'altra noia?",
      text:'Dissabte vaig anar a una festa amb un vestit nou. Quan vaig arribar, una altra noia portava el mateix vestit! Ella es va quedar molt sorpresa. Jo em vaig posar vermella: estava molt avergonyida. Per sort, ningú no es va enfadar: al final, vam riure totes dues.',
      audio:'a2/a2-lex8-v1.mp3',
      options:['Sorpresa','Avergonyida','Enfadada'],
      correct:0,
      theory:'«Ella es va quedar molt sorpresa»; avergonyida, la que parla.',
      example:'Es va quedar molt sorpresa.' },


    // PREGUNTES I INTERROGACIÓ
    { id:'a2-pi1', type:'choice', level:'a2', category:'Preguntes i interrogació',
      question:'Quina paraula interrogativa és correcta per preguntar per un lloc?',
      text:'___ és la biblioteca?',
      options:['Quan','On','Com','Qui'],
      correct:1,
      variants:[
        { text:'___ quedem, a la plaça o a l\'estació?', options:['Quan','Qui','On','Com'], correct:2 },
        { text:'___ és el lavabo, si us plau?', options:['Com','Qui','Quan','On'], correct:3 },
      ],
      theory:'«On» pregunta per llocs. «Quan» per temps. «Com» per manera. «Qui» per persones.', example:'On és l\'escola? / On vius?' },
    { id:'a2-pi2', type:'fill', level:'a2', category:'Preguntes i interrogació',
      question:'Completa la pregunta amb la paraula interrogativa correcta:',
      text:'En català, l\'interrogatiu per demanar el nom d\'algú no és el mateix que el que fem servir per preguntar per la seva identitat. Vigila la interferència del castellà.',
      sentence:'___ es diu el teu professor?',
      display:'interrogatiu per a noms de persones', answers:['Com'],
      variants:[
        { sentence:'___ es diu la teva germana petita?', display:'interrogatiu per a noms de persones', answers:['Com'] },
        { sentence:'___ es diuen els teus avis?', display:'interrogatiu per a noms de persones', answers:['Com'] },
      ],
      theory:'«Com» s\'usa per preguntar el nom: «Com et dius?» / «Com es diu?». No «Qui» per a noms.', example:'Com et dius? / Com es diu ella?' },
    { id:'a2-pi3', type:'choice', level:'a2', category:'Preguntes i interrogació',
      question:'Quina pregunta és correcta en català?',
      text:'En català, el pronom subjecte (jo, tu, ell...) s\'omet habitualment perquè la terminació verbal ja indica la persona. A més, «tu» en català mai porta accent (a diferència del castellà «tú»).',
      options:['Quants anys tens tú?','Quants anys tens?','Quants anys tu tens?'],
      correct:1,
      variants:[
        { question:'Quina pregunta és correcta en català?', options:['D\'on ets?','D\'on tu ets?','D\'on ets tú?'], correct:0, theory:"En català el pronom subjecte (tu, ell, ella) s'omet habitualment perquè la desinència verbal ja l'indica. Atenció: en català «tu» no porta accent gràfic (a diferència del castellà «tú»): «D'on ets tú?» conté un accent inexistent, i «D'on tu ets?» força l'ordre de la frase." },
        { question:'Quina pregunta és correcta en català?', options:['Com et dius tú?','Com tu et dius?','Com et dius?'], correct:2, theory:"En català el pronom subjecte (tu, ell, ella) s'omet habitualment perquè la desinència verbal ja l'indica. Atenció: en català «tu» no porta accent gràfic (a diferència del castellà «tú»): «Com et dius tú?» conté un accent inexistent, i «Com tu et dius?» força l'ordre de la frase." },
      ],
      theory:'En català el pronom subjecte (tu, ell, ella) s\'omet habitualment perquè la desinència verbal ja l\'indica. «Tu» és opcional i se sol ometre. Atenció: en català «tu» no porta accent gràfic (a diferència del castellà «tú»); l\'opció «Quants anys tens tú?» conté, a més d\'un ordre forçat, un accent inexistent en català.', example:'Quants anys tens? / D\'on ets? / Que treballes?' },
    { id:'a2-pi4', type:'fill', level:'a2', category:'Preguntes i interrogació',
      question:'Omple amb la paraula interrogativa correcta:',
      text:'Per preguntar pel preu d\'una cosa, l\'interrogatiu de quantitat té una forma invariable, diferent de la que concorda amb noms comptables.',
      sentence:'___ costa aquest llibre?',
      display:'interrogatiu per a preus', answers:['Quant'],
      variants:[
        { sentence:'___ val l\'entrada del museu?', display:'interrogatiu per a preus', answers:['Quant'] },
        { sentence:'___ has pagat per aquestes sabates?', display:'interrogatiu per a preus', answers:['Quant'] },
      ],
      theory:'«Quant» (invariable) per a preus i quantitats indeterminades. «Quants/Quantes» per a quantitats comptables: «Quants llibres tens?»', example:'Quant costa? / Quant val? / Quants en vols?' },
    { id:'a2-pi5', type:'choice', level:'a2', category:'Preguntes i interrogació',
      question:'Com es forma una pregunta de confirmació en català?',
      text:'Les preguntes de confirmació s\'usen per verificar informació que es creu certa.',
      options:['Parles català, no?','Parles català, ¿verdad?','Tu parles català, si?'],
      correct:0,
      variants:[
        { options:['Vius aquí, ¿verdad?','Vius aquí, no?','Tu vius aquí, si?'], correct:1 },
        { options:['Tu ja has menjat, si?','Ja has menjat, ¿verdad?','Ja has menjat, oi?'], correct:2 },
      ],
      theory:'La fórmula de confirmació en català és «no?» (o «oi?» en registre col·loquial). «Coletilla» és un castellanisme; «¿Verdad?» és castellà i «Si?» no és la forma estàndard.', example:'Ets d\'aquí, no? / Vindràs a sopar, oi?' },
    { id:'a2-pi6', type:'reorder', level:'a2', category:'Preguntes i interrogació',
      question:'Ordena les paraules per formar una pregunta correcta:',
      text:'En les preguntes en català, la paraula interrogativa va al principi. El pronom subjecte (tu) és opcional i sol anar després del verb.',
      parts:['vens','d\'on','tu','?'],
      correct:[1,0,2,3],
      theory:'Les paraules interrogatives van al principi. El pronom subjecte (tu) és opcional i sol anar després del verb.', example:'D\'on vens? / On vas? / Quan arribes?' },

    { id:'a2-pi7', type:'listen', level:'a2', category:'Preguntes i interrogació',
      question:'Què vol saber primer el client?',
      text:'—Perdona, quant costa aquest llibre? —Dotze euros. —I quants en queden? —Només dos. Per què ho preguntes? —Perquè en vull un per a mi i un per al meu germà.',
      audio:'a2/a2-pi7-v1.mp3',
      options:['El preu del llibre','Quants llibres queden','On és la llibreria'],
      correct:0,
      theory:'«Quant costa?» pregunta pel preu; «quants», per la quantitat, i «per què», pel motiu. La primera pregunta és la del preu.',
      example:'Perdona, quant costa aquest llibre?',
      variants:[
        { question:'Què vol saber primer?', text:"—Perdona, on és la parada de l'autobús? —Al final del carrer, a la dreta. —I quan passa el pròxim? —D'aquí a deu minuts. —I quant costa el bitllet? —Dos euros i mig.", audio:'a2/a2-pi7-var1-v1.mp3', options:['On és la parada',"Quan passa l'autobús",'Quant costa el bitllet'], correct:0, theory:'La primera pregunta és «on» (lloc); després, «quan» (temps) i «quant» (preu).', example:"On és la parada de l'autobús?" },
      ] },

    { id:'a2-pi8', type:'listen', level:'a2', category:'Preguntes i interrogació',
      question:"Què vol saber amb l'última pregunta?",
      text:"—Bon dia, truco per la classe de cuina. Quan comença? —Dilluns vinent. —I on és? —Al centre cívic. —Com m'hi apunto? —Per internet. —I quant costa? —Trenta euros.",
      audio:'a2/a2-pi8-v1.mp3',
      options:['El preu de la classe','On és la classe','Quan comença la classe'],
      correct:0,
      theory:"L'última pregunta és «quant costa?», que demana el preu. «On» demana el lloc, i «quan», el moment.",
      example:'—I quant costa? —Trenta euros.',
      variants:[
        { question:"Què vol saber amb l'última pregunta?", text:'—Bon dia, truco pel curs de fotografia. Quant costa? —Quaranta euros. —I quan comença? —Dimarts vinent. —I on és? —A la biblioteca del barri.', audio:'a2/a2-pi8-var1-v1.mp3', options:['On és el curs','Quan comença','Quant costa'], correct:0, theory:"L'última pregunta és «I on és?»: vol saber el lloc.", example:'I on és el curs?' },
      ] },

    { id:'a2-pi9', type:'listen', level:'a2', category:'Preguntes i interrogació',
      question:'Quina pregunta no respon?',
      text:'—Bon dia! És una enquesta de la biblioteca. Quants anys té? —Quaranta-dos. —On viu? —Aquí, a Sabadell. —I on treballa? —Ui, això prefereixo no dir-ho.',
      audio:'a2/a2-pi9-v1.mp3',
      options:['On treballa','Quants anys té','On viu'],
      correct:0,
      theory:'A «On treballa?» respon «prefereixo no dir-ho».',
      example:'—On treballa? —Prefereixo no dir-ho.' },

    { id:'a2-fob1', type:'fill', level:'a2', category:'Futur i obligació',
      question:'Escriu la forma de futur correcta:',
      text:"En la majoria de verbs, el futur es forma amb l'infinitiu sencer i una terminació: cantar → cantaré.",
      sentence:'Dissabte que ve ___ (visitar, nosaltres) els avis.',
      display:'futur, 1a pers. pl. de «visitar»',
      answers:['visitarem'],
      variants:[
        { sentence:'Aquest vespre els meus pares ___ (sopar) en un restaurant.', display:'futur, 3a pers. pl. de «sopar»', answers:['soparan'] },
        { sentence:'El curs que ve la Nora i en Pol ___ (estudiar) a Girona.', display:"futur, 3a pers. pl. d'«estudiar»", answers:['estudiaran'] },
      ],
      theory:'Futur dels verbs regulars: infinitiu + -é, -às, -à, -em, -eu, -an.', example:'Demà parlaré amb la Rosa. / Diumenge dinarem a fora.' },

    { id:'a2-fob2', type:'choice', level:'a2', category:'Futur i obligació',
      question:'Tria la forma de futur correcta:',
      text:'Si no corres, ___ el tren.',
      options:['perderàs','perdràs','perdreràs'],
      correct:1,
      variants:[
        { text:'Demà la Rut i jo ___ a fer pa.', options:['aprendrem','aprenderem','aprendrerem'], correct:0 },
        { text:'A la festa en Jan només ___ aigua.', options:['beurerà','beverà','beurà'], correct:2 },
      ],
      theory:'Els verbs acabats en -re perden la -e final davant de la terminació: perdre → perdré, aprendre → aprendré, beure → beuré.', example:'Avui vendré el cotxe. / Ells viuran a Olot.' },

    { id:'a2-fob3', type:'fill', level:'a2', category:'Futur i obligació',
      question:'Escriu la forma de futur correcta:',
      text:"«Tenir» i «venir» canvien una mica en futur: la «e» de l'arrel passa a «i», i «-nir» es converteix en «-ndr-».",
      sentence:"L'any que ve la Júlia ___ (tenir) divuit anys.",
      display:'futur, 3a pers. sing. de «tenir»',
      answers:['tindrà','tendrà'],
      formes:{ 'tendrà':{ etiqueta:'balear', nota:'«Tendrà» és la forma balear; la general és «tindrà».', font:'GEIEC 5.5.2' } },
      variants:[
        { sentence:'Demà els meus cosins ___ (venir) a dinar.', display:'futur, 3a pers. pl. de «venir»', answers:['vindran','vendran'], formes:{ vendran:{ etiqueta:'balear', nota:'«Vendran» és la forma balear; la general és «vindran».', font:'GEIEC 5.5.2' } } },
        { sentence:'Diumenge ___ (tenir, nosaltres) convidats a casa.', display:'futur, 1a pers. pl. de «tenir»', answers:['tindrem','tendrem'], formes:{ tendrem:{ etiqueta:'balear', nota:'«Tendrem» és la forma balear; la general és «tindrem».', font:'GEIEC 5.5.2' } } },
      ],
      theory:'Futur irregular: tenir → tindré, tindràs, tindrà, tindrem, tindreu, tindran; venir → vindré, vindràs, vindrà, vindrem, vindreu, vindran.', example:'Demà tindré més temps. / Vindràs amb nosaltres?' },

    { id:'a2-fob10', type:'fill', level:'a2', category:'Futur i obligació',
      question:'Escriu la forma de futur correcta:',
      text:"Compte: aquest verb no fa el futur amb l'infinitiu sencer.",
      sentence:'Demà no ___ (poder, jo) venir a classe.',
      display:'futur, 1a pers. sing. de «poder»',
      answers:['podré'],
      variants:[
        { sentence:"L'any que ve els meus pares ___ (fer) un viatge.", display:'futur, 3a pers. pl. de «fer»', answers:['faran'] },
        { sentence:'Segur que demà la Mar ___ (voler) venir amb nosaltres.', display:'futur, 3a pers. sing. de «voler»', answers:['voldrà'] },
      ],
      theory:'Futurs irregulars: poder → podré, podràs, podrà…; voler → voldré, voldràs, voldrà…; fer → faré, faràs, farà…', example:'Diumenge podrem descansar. / Què faràs demà?' },

    { id:'a2-fob4', type:'choice', level:'a2', category:'Futur i obligació',
      question:"Tria l'opció correcta per expressar una obligació:",
      text:'Demà ___ llevar-me a les sis.',
      options:['he de','tinc que','he'],
      correct:0,
      variants:[
        { text:'Avui nosaltres ___ comprar els bitllets.', options:['tenim que','hem de','hem'], correct:1 },
        { text:'Si vols aprovar, ___ fer els deures.', options:['has','tens que','has de'], correct:2 },
      ],
      theory:"L'obligació s'expressa amb «haver de» + infinitiu. «Tenir que» + infinitiu no és correcte en català.", example:'He de trucar al metge. / Hem de marxar.' },

    { id:'a2-fob5', type:'fill', level:'a2', category:'Futur i obligació',
      question:'Omple amb «haver de» en present:',
      sentence:'Els nens ___ dormir nou hores.',
      display:'haver de, 3a pers. pl.',
      answers:['han de'],
      variants:[
        { sentence:'Per anar al museu, vosaltres ___ girar a la dreta.', display:'haver de, 2a pers. pl.', answers:['heu de'] },
        { question:"Omple amb «haver de» en present i l'infinitiu:", sentence:'Demà tinc un examen: aquesta nit ___ (estudiar, jo).', display:'haver de + estudiar, 1a pers. sing.', answers:["he d'estudiar","haig d'estudiar"] },
      ],
      theory:"Present: he de (o haig de), has de, ha de, hem de, heu de, han de. Darrere, sempre un infinitiu. Davant de vocal o h, «de» passa a «d'»: he d'obrir.", example:'Has de descansar més. / Haig de fer la compra.' },

    { id:'a2-fob6', type:'choice', level:'a2', category:'Futur i obligació',
      question:'Quina expressió de temps hi va bé?',
      text:'___ anirem a la muntanya amb els amics.',
      options:['Dissabte passat','Dissabte que ve',"Abans-d'ahir"],
      correct:1,
      variants:[
        { text:'___ la Clara començarà una feina nova.', options:['El mes que ve','El mes passat','Fa un mes'], correct:0 },
        { text:'Avui plou, però ___ farà sol.', options:['ahir',"abans-d'ahir",'demà passat'], correct:2 },
      ],
      theory:"El futur va amb expressions com «demà», «demà passat», «dissabte que ve», «el mes que ve» o «d'aquí a dos dies».", example:"D'aquí a una setmana farem una festa." },

    { id:'a2-fob7', type:'reorder', level:'a2', category:'Futur i obligació',
      question:'Ordena les parts per formar una frase correcta:',
      text:"Fixa't en què va just darrere d'«haver de».",
      parts:['tocar','No','aquest botó','heu de'],
      correct:[1,3,0,2],
      theory:"«No» va davant d'«haver de», i l'infinitiu, just darrere: No heu de tocar aquest botó.", example:'No has de parlar tan fort.' },

    { id:'a2-fob8', type:'reading', level:'a2', category:'Futur i obligació',
      text:"—Què faràs aquest cap de setmana?\n—Dissabte he d'estudiar, perquè dilluns tinc un examen. Diumenge, si fa bon temps, aniré a la platja amb la Mar. Si plou, ens quedarem a casa i veurem una pel·lícula.",
      question:'Què farà diumenge si plou?',
      options:['Anirà a la platja amb la Mar','Veurà una pel·lícula',"Estudiarà per a l'examen"],
      correct:1,
      theory:'Diu «Si plou, ens quedarem a casa i veurem una pel·lícula». La platja és només si fa bon temps, i estudiar és dissabte.', example:'Si fa sol, sortirem. Si no, jugarem a casa.' },

    { id:'a2-fob9', type:'choice', level:'a2', category:'Futur i obligació',
      question:'Tria la forma correcta:',
      text:"No et preocupis: demà jo t'___ a fer la mudança.",
      options:['ajudarà','ajudaré','ajudare'],
      correct:1,
      variants:[
        { text:'Demà en Pau ___ tard: té una reunió.', options:['arribaré','arriberà','arribarà'], correct:2 },
        { text:"Nosaltres us ___ a l'estació.", options:['esperarem','esperarém','esperaran'], correct:0 },
      ],
      theory:'En futur porten accent «jo» (-é), «tu» (-às) i «ell/ella» (-à). «Nosaltres» (-em), «vosaltres» (-eu) i «ells/elles» (-an), no.', example:'Jo cantaré, tu cantaràs i ella cantarà. / Nosaltres cantarem.' },

    { id:'a2-fob11', type:'listen', level:'a2', category:'Futur i obligació',
      question:'Quan podran quedar?',
      text:'Hola, Mar! Soc la Júlia. Dissabte no podré anar a la platja, perquè he de cuidar el meu germà. Diumenge al matí aniré al mercat, però a la tarda sí que podrem quedar. Fins diumenge!',
      audio:'a2/a2-fob11-v1.mp3',
      options:['Diumenge a la tarda','Dissabte','Diumenge al matí'],
      correct:0,
      theory:'Dissabte la Júlia no podrà i diumenge al matí anirà al mercat; podran quedar diumenge a la tarda.',
      example:'A la tarda sí que podrem quedar.',
      variants:[
        { question:'Quan estarà lliure en Marc?', text:'Hola, Pau! Soc en Marc. Demà al matí no podré venir a córrer, perquè he d\'anar al metge. A la tarda tindré classe, però dijous al vespre estaré lliure. Ja m\'ho diràs!', audio:'a2/a2-fob11-var1-v1.mp3', options:['Dijous al vespre','Demà al matí','Demà a la tarda'], correct:0, theory:'Demà al matí va al metge i a la tarda té classe; estarà lliure dijous al vespre.', example:'Dijous al vespre estaré lliure.' },
      ] },

    { id:'a2-fob12', type:'listen', level:'a2', category:'Futur i obligació',
      question:'Què ha de fer aquesta tarda?',
      text:'—Vens al cinema aquesta tarda? —No puc: he d\'estudiar. —I no has d\'anar a comprar? —No, avui hi anirà la meva mare. Jo faré el sopar demà.',
      audio:'a2/a2-fob12-v1.mp3',
      options:['Estudiar','Anar a comprar','Fer el sopar'],
      correct:0,
      theory:'«He d\'estudiar» és per a aquesta tarda; a comprar hi anirà la mare, i el sopar el farà demà.',
      example:'Avui he d\'estudiar.',
      variants:[
        { question:'Què ha de fer dissabte al matí?', text:'—Què faràs dissabte al matí? —He de netejar el pis. —I no has de treballar? —No, aquest dissabte no. A la tarda rentaré el cotxe.', audio:'a2/a2-fob12-var1-v1.mp3', options:['Netejar el pis','Treballar','Rentar el cotxe'], correct:0, theory:'Al matí ha de netejar el pis; dissabte no treballa i el cotxe el rentarà a la tarda.', example:'He de netejar el pis.' },
      ] },

    { id:'a2-fob13', type:'listen', level:'a2', category:'Futur i obligació',
      question:'Quan s\'han de tornar els llibres?',
      text:'Atenció, si us plau. Demà la biblioteca obrirà a les deu i tancarà a les dues. Recordeu que els llibres d\'aquesta setmana s\'han de tornar abans de divendres.',
      audio:'a2/a2-fob13-v1.mp3',
      options:['Abans de divendres','Demà a les deu','Demà a les dues'],
      correct:0,
      theory:'Les deu i les dues són l\'horari de demà; els llibres s\'han de tornar abans de divendres.',
      example:'Els llibres s\'han de tornar abans de divendres.',
      variants:[
        { question:'A quina hora obrirà dissabte la piscina?', text:'Atenció, si us plau. Dissabte que ve la piscina no obrirà a les deu, com sempre, sinó a les quatre, i tancarà a les vuit. Recordeu que heu de portar el carnet.', audio:'a2/a2-fob13-var1-v1.mp3', options:['A les quatre','A les deu','A les vuit'], correct:0, theory:'Obre normalment a les deu, però dissabte obrirà a les quatre; a les vuit tancarà.', example:'Dissabte obrirà a les quatre.' },
      ] },

    { id:'a2-ich1', type:'choice', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Demanes a algú que faci una cosa. Tria la forma correcta:',
      text:"Pau, ___ més a poc a poc, que no t'entenc!",
      options:['parlar','parles','parla'],
      correct:2,
      variants:[
        { text:'Nens, ___ les joguines, que hem de marxar!', options:['recollir','recolliu','recullen'], correct:1 },
        { text:'Carme, ___ aquest correu, que és important!', options:['llegeix','llegeixes','llegir'], correct:0 },
      ],
      theory:"En la majoria de verbs, l'imperatiu de «tu» és igual que «ell/ella» en present (parla, llegeix), i el de «vosaltres», igual que «vosaltres» en present (parleu, recolliu).", example:'Escolta això! / Mengeu, que es refreda!' },

    { id:'a2-ich2', type:'fill', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:"Escriu l'imperatiu de «tu»:",
      text:'Compte: aquest verb té un imperatiu irregular.',
      sentence:'Jana, ___ (venir) aquí un moment!',
      display:'imperatiu, tu, de «venir»',
      answers:['vine'],
      variants:[
        { sentence:'Biel, ___ (fer) els deures abans de sopar!', display:'imperatiu, tu, de «fer»', answers:['fes'] },
        { sentence:'Rut, ___ (dir) alguna cosa!', display:'imperatiu, tu, de «dir»', answers:['digues'] },
      ],
      theory:'Imperatius irregulars molt freqüents: venir → vine; fer → fes; dir → digues; anar → ves; ser → sigues; tenir → tingues.', example:'Ves amb compte! / Sigues puntual.' },

    { id:'a2-ich3', type:'choice', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Demanes a algú que no faci una cosa. Tria la forma correcta:',
      text:'No ___ soroll, que el nen dorm!',
      options:['fes','fas','facis'],
      correct:2,
      variants:[
        { text:'No ___ por, que el gos és molt bo!', options:['té','tinguis','tens'], correct:1 },
        { text:'No ___ ara, que encara no estic a punt!', options:['vinguis','vine','vens'], correct:0 },
      ],
      theory:"Per dir a algú que no faci una cosa no es fa servir l'imperatiu, sinó el present de subjuntiu: fes → no facis; vine → no vinguis; parla → no parlis.", example:'No parlis tan fort! / No mengis tan de pressa.' },

    { id:'a2-ich4', type:'choice', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Completa la comparació:',
      text:"El metro és més ràpid ___ l'autobús.",
      options:['com','que','quant'],
      correct:1,
      variants:[
        { text:'Aquesta sopa és menys salada ___ la teva.', options:['que','com','quant'], correct:0 },
        { text:'Aquest sofà és tan còmode ___ el teu.', options:['que','quant','com'], correct:2 },
      ],
      theory:'«Més» i «menys» van amb «que»: més ràpid que, menys salada que. «Tan» va amb «com»: tan còmode com.', example:'La Mar és més alta que jo. / Sóller és tan bonic com Deià.' },

    { id:'a2-ich5', type:'fill', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Completa la comparació:',
      text:"«Bo» i «dolent» tenen un comparatiu propi, d'una sola paraula.",
      sentence:'Aquest pa és bo, però el de la fleca encara és ___.',
      display:'comparatiu de «bo»',
      answers:['millor','més bo'],
      accentsEstrictes:['més'],
      variants:[
        { sentence:'La primera pel·lícula era dolenta, i la segona encara era ___.', display:'comparatiu de «dolenta»', answers:['pitjor','més dolenta'], accentsEstrictes:['més'] },
        { sentence:'Els tomàquets del supermercat són bons, però els del mercat encara són ___.', display:'comparatiu de «bons»', answers:['millors','més bons'], accentsEstrictes:['més'] },
      ],
      theory:'«Millor» vol dir «més bo», i «pitjor», «més dolent». Totes dues formes són correctes. El plural és «millors» i «pitjors».', example:'Avui el temps és pitjor que ahir.' },

    { id:'a2-ich6', type:'choice', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Completa la comparació:',
      text:'En Nil és ___ alt com el seu pare.',
      options:['tant','tan','tanta'],
      correct:1,
      variants:[
        { text:'Jo treballo ___ com tu.', options:['tant','tan','tantes'], correct:0 },
        { text:'A la sala hi ha ___ cadires com persones.', options:['tant','tan','tantes'], correct:2 },
      ],
      theory:"«Tan» va davant d'un adjectiu o d'un adverbi (tan alt com, tan bé com). Darrere d'un verb, «tant» (treballo tant com tu). Davant d'un nom concorda: tant, tanta, tants, tantes.", example:'És tan simpàtica com tu. / Tinc tants llibres com ella.' },

    { id:'a2-ich7', type:'fill', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Omple el buit amb el pronom adequat:',
      text:'Per no repetir un lloc fem servir un pronom que, en aquestes frases, va davant del verb i no canvia mai.',
      sentence:"M'agrada molt aquesta piscina: ___ vaig cada dilluns.",
      display:'pronom que substitueix «a la piscina»',
      answers:['hi'],
      variants:[
        { sentence:'«Ja has anat al metge?» «No, ___ aniré demà.»', display:'pronom que substitueix «al metge»', answers:['hi'] },
        { sentence:'El parc és a prop i sempre ___ anem a peu.', display:'pronom que substitueix «al parc»', answers:['hi'] },
      ],
      theory:'«Hi» substitueix un lloc amb «a» o «en»: Vaig a la piscina → Hi vaig.', example:'«Vas a la biblioteca?» «Sí, hi vaig ara.»' },

    { id:'a2-ich8', type:'choice', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Tria el pronom correcte:',
      text:'«La Marta és a casa?» «No, no ___ és.»',
      options:['la','hi','els'],
      correct:1,
      variants:[
        { text:'«Quan aneu a Reus?» «___ anem dilluns.»', options:['Hi','Ho','Els'], correct:0 },
        { text:'«Vas sovint al teatre?» «No, no ___ vaig gaire.»', options:['el','ho','hi'], correct:2 },
      ],
      theory:"«Hi» substitueix el lloc on és algú o on va: és a casa → hi és; vaig al teatre → hi vaig. «El», «la», «els» i «les» substitueixen coses o persones, no llocs on s'és o on es va.", example:'«En Joan és a la feina?» «Sí, hi és.»' },

    { id:'a2-ich9', type:'reading', level:'a2', category:'Imperatiu, comparacions i «hi»',
      text:'Hola, Pol! Aquest cap de setmana som fora. Si us plau, rega les plantes del balcó: la gran necessita més aigua que les petites. Dona menjar al gat, però no li donis llet, que li fa mal. Les claus, les té la veïna del segon. Gràcies!',
      question:'Què NO ha de fer en Pol?',
      options:['Donar llet al gat','Regar la planta gran','Anar a buscar les claus'],
      correct:0,
      theory:'La nota diu «no li donis llet». En canvi, «rega les plantes» és una instrucció que ha de seguir, i les claus les ha de demanar a la veïna.', example:'Tanca la porta, però no apaguis el llum.' },

    { id:'a2-ich10', type:'listen', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Què NO ha de fer en Nil?',
      text:'Nil, soc la mare. Arribaré tard. Treu el gos, si us plau, i posa la taula. No facis el sopar: ja el faré jo.',
      audio:'a2/a2-ich10-v1.mp3',
      options:['El sopar','Treure el gos','Posar la taula'],
      correct:0,
      theory:'«No facis el sopar»; «treu» i «posa» són coses que sí que ha de fer.',
      example:'No facis el sopar.',
      variants:[
        { question:'Què NO ha de fer la Laia?', text:'Laia, soc el pare. Rega les plantes i compra pa, si us plau. No posis la rentadora, que no va bé. Demà la miraré.', audio:'a2/a2-ich10-var1-v1.mp3', options:['Posar la rentadora','Regar les plantes','Comprar pa'], correct:0, theory:'«No posis la rentadora»; «rega» i «compra» són coses que sí que ha de fer.', example:'No posis la rentadora.' },
      ] },

    { id:'a2-ich11', type:'listen', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'Què és més barat que el tren?',
      text:'—Com anem a Girona? En tren o en autobús? —El tren és més ràpid que l\'autobús, però és més car. —I en cotxe? —El cotxe és més còmode, però no en tenim.',
      audio:'a2/a2-ich11-v1.mp3',
      options:['L\'autobús','El cotxe','Cap dels dos'],
      correct:0,
      theory:'Si el tren és més car que l\'autobús, l\'autobús és més barat.',
      example:'El tren és més car que l\'autobús.',
      variants:[
        { question:'Quin pis té més llum?', text:'—Has vist els tres pisos? —Sí. El del centre és més gran que els altres, i el de l\'estació és més barat. —I el de la platja? —El de la platja té més llum que tots.', audio:'a2/a2-ich11-var1-v1.mp3', options:['El de la platja','El del centre','El de l\'estació'], correct:0, theory:'El del centre és el gran i el de l\'estació, el barat; el que té més llum és el de la platja.', example:'El de la platja té més llum.' },
      ] },

    { id:'a2-ich12', type:'listen', level:'a2', category:'Imperatiu, comparacions i «hi»',
      question:'On va avui?',
      text:'—Vas al gimnàs avui? —No, avui no hi vaig. Vaig a la biblioteca. —I al mercat? —Al mercat hi aniré demà.',
      audio:'a2/a2-ich12-v1.mp3',
      options:['A la biblioteca','Al gimnàs','Al mercat'],
      correct:0,
      theory:'Al gimnàs «no hi vaig» i al mercat «hi aniré demà».',
      example:'Al gimnàs, avui no hi vaig.',
      variants:[
        { question:'On és la Marta?', text:'—La Marta és a casa? —No, no hi és. —És a la feina? —Tampoc: avui fa festa. És a casa de l\'àvia.', audio:'a2/a2-ich12-var1-v1.mp3', options:['A casa de l\'àvia','A casa','A la feina'], correct:0, theory:'A casa «no hi és» i a la feina «tampoc»: és a casa de l\'àvia.', example:'A casa no hi és.' },
      ] },
  ],

  b2: [
    // CONNECTORS
    { id:'b2-con1', type:'choice', level:'b2', category:'Connectors',
      question:'Quin connector introdueix una conseqüència lògica?',
      text:'Va treballar molt dur durant tot l\'any. ___, va aconseguir el premi.',
      options:['Tanmateix','Per consegüent','Malgrat que','Sempre que'],
      correct:1, variants:[
        { options:['Per consegüent','Malgrat que','Sempre que','Tanmateix'], correct:0 },
        { options:['Tanmateix','Sempre que','Malgrat que','Per consegüent'], correct:3 },
      ],
      theory:'«Per consegüent», «per tant» i «és per això que» introdueixen el resultat d\'una causa anterior.', example:'No va estudiar; per tant, va suspendre.' },
    { id:'b2-con2', type:'choice', level:'b2', category:'Connectors',
      question:'Quin connector expressa una relació de causa?',
      text:'No va poder assistir a la reunió ___ estava malalt de gravetat.',
      options:['per tant','ja que','tanmateix','a més'],
      correct:1, variants:[
        { options:['ja que','tanmateix','a més','per tant'], correct:0 },
        { options:['tanmateix','a més','per tant','ja que'], correct:3 },
      ],
      theory:'«Ja que», «atès que», «donat que» i «com que» expressen causa.', example:'No va venir, ja que tenia feina urgent.' },
    { id:'b2-con3', type:'fill', level:'b2', category:'Connectors',
      question:'Omple amb el connector d\'addició formal (no «també»):',
      sentence:'La mesura redueix costos. ___, millora l\'eficiència del sistema.',
      display:'connector d\'addició formal',
      answers:['a més','a més a més','així mateix','addicionalment','igualment'],
      variants:[
        { sentence:'El nou pla amplia la cobertura sanitària. ___, escurça les llistes d\'espera.', display:'connector d\'addició formal', answers:['a més','a més a més','així mateix','addicionalment','igualment'], accentsEstrictes:['més'] },
        { sentence:'La proposta és econòmicament sostenible. ___, respecta el medi ambient.', display:'connector d\'addició formal', answers:['a més','a més a més','així mateix','addicionalment','igualment'], accentsEstrictes:['més'] },
      ],
      theory:'En registre formal, «a més», «a més a més» o «així mateix» substitueixen el col·loquial «també».', example:'La proposta és viable; a més, compta amb el suport tècnic necessari.', accentsEstrictes:['més'] },
    { id:'b2-con4', type:'reorder', level:'b2', category:'Connectors',
      question:'Ordena les frases perquè el text sigui lògicament coherent:',
      text:'Els connectors textuals marquen la relació lògica entre les idees: causalitat, addició, contrast o conclusió. Ordena els fragments d\'un informe sobre qualitat de vida urbana.',
      parts:['Per consegüent, la qualitat de vida dels veïns s\'ha deteriorat.','En primer lloc, s\'ha detectat un augment del soroll urbà.','D\'altra banda, la qualitat de l\'aire ha empitjorat notablement.','Finalment, recomanem adoptar mesures immediates.'],
      correct:[1,2,0,3], theory:'Estructura: problema → dades → conseqüència → recomanació.', example:'En primer lloc... D\'altra banda... Per consegüent... Finalment...' },
    { id:'b2-con5', type:'reading', level:'b2', category:'Connectors',
      text:'L\'ús adequat dels connectors és fonamental en qualsevol text formal. Tanmateix, molts escriptors tendeixen a abusar dels connectors simples, com ara «però» o «i». Per consegüent, el resultat és un discurs que sembla poc elaborat, malgrat que el contingut pugui ser valuós.',
      question:'Quin problema principal identifica el text?',
      options:['Que els connectors no tenen cap funció en els textos formals','Que l\'ús repetitiu de connectors simples empobreix el discurs','Que cal evitar del tot els connectors en el registre formal'],
      correct:1, theory:'«Abusar dels connectors simples» i «poc elaborat» apunten a la resposta. Fixa\'t en el contrast entre «contingut valuós» i «discurs poc elaborat».', example:'Paraules clau: «tendeixen a abusar», «poc elaborat».' },
    { id:'b2-con6', type:'choice', level:'b2', category:'Connectors',
      question:'Quin connector introdueix una informació que contrasta amb l\'anterior?',
      text:'El projecte tenia molts punts forts. ___, presentava algunes mancances tècniques.',
      options:['Per tant','Ja que','Tanmateix','Addicionalment'],
      correct:2, variants:[
        { options:['Tanmateix','Per tant','Addicionalment','Ja que'], correct:0 },
        { options:['Per tant','Addicionalment','Ja que','Tanmateix'], correct:3 },
      ],
      theory:'«Tanmateix», «no obstant això» i «malgrat tot» introdueixen un contrast respecte al que s\'ha dit.', example:'El resultat va ser positiu; tanmateix, cal continuar treballant.' },

    // SUBJUNTIU
    { id:'b2-sub1', type:'fill', level:'b2', category:'Subjuntiu',
      question:'Omple amb la forma correcta del present de subjuntiu:',
      sentence:'Vull que ___ a temps a la reunió d\'avui.',
      display:'arribar (2a pers. sing.)', answers:['arribis'],
      variants:[
        { sentence:'Desitjo que ___ molt aquest viatge.', display:'gaudir (2a pers. sing.)', answers:['gaudeixis','gaudisques','gaudesquis'],
          formes:{ 'gaudisques':{ etiqueta:'valencià', nota:"«Gaudisques» és el present de subjuntiu valencià; el general és «gaudeixis».", font:'GEIEC 5.3.2' },
            'gaudesquis':{ etiqueta:'balear', nota:"«Gaudesquis» és el present de subjuntiu balear; el general és «gaudeixis».", font:'GEIEC 5.3.2' } }, theory:"Amb «desitjo que» el verb subordinat va en subjuntiu. A la 2a persona del singular la terminació és -is: «gaudeixis». El pronom «tu» no hi cal: la desinència ja diu de qui es parla, i en català el pronom subjecte només s'expressa per a marcar contrast o èmfasi." },
        { sentence:'Espero que ___ la decisió correcta.', display:'prendre (2a pers. sing.)', answers:['prenguis','prengues'],
          formes:{ 'prengues':{ etiqueta:'valencià', nota:"«Prengues» és el present de subjuntiu valencià, tan acceptable com «prenguis».", font:'GEIEC 5.3.3, quadre 210' } }, theory:"Amb «espero que», que aquí expressa un desig, el verb subordinat va en subjuntiu. A la 2a persona del singular la terminació és -is: «prenguis». El pronom «tu» no hi cal: la desinència ja diu de qui es parla." },
      ],
      theory:'Amb «vull que» el verb subordinat va en subjuntiu. A la 2a persona del singular la terminació és -is. El pronom «tu» no hi cal: la desinència ja diu de qui es parla, i en català el pronom subjecte només s\'expressa per a marcar contrast o èmfasi.', example:'Espero que puguis venir demà. / Vull que hi arribis d\'hora.' },
    { id:'b2-sub2', type:'choice', level:'b2', category:'Subjuntiu',
      question:'Quina frase usa el subjuntiu correctament?',
      text:'El mode verbal de la subordinada depèn del verb principal: certesa o dubte. Tria la frase que combina correctament «dubtar» amb el mode adequat.',
      options:['Dubto que ve demà.','Dubto que vindrà demà.','Dubto que vingui demà.','Dubto de que ve.'],
      correct:2, variants:[
        { options:['Dubto que vingui demà.','Dubto que ve demà.','Dubto de que ve.','Dubto que vindrà demà.'], correct:0 },
        { question:'Tria la frase amb mode verbal correcte:', options:['Dubtem que el tren arriba a temps.','Dubtem que el tren arribarà a temps.','Dubtem que el tren arribi a temps.','Dubtem de que el tren arriba a temps.'], correct:2, theory:"Amb «dubtar que», afirmatiu, la subordinada va en subjuntiu, perquè el dubte expressa una actitud no factual: «Dubtem que el tren arribi a temps». Només quan es nega el dubte («No dubtem que arribarà») passa a indicatiu. A «Dubtem de que el tren arriba», a més del mode, sobra la preposició: davant de «que», «de» s'elideix." },
      ],
      theory:"Amb «dubto que» s'usa el subjuntiu, perquè el dubte expressa una actitud no factual. Només quan es nega el dubte («No dubto que vindrà») la subordinada passa a indicatiu.", example:'Dubto que sigui possible acabar-ho avui.' },
    { id:'b2-sub3', type:'fill', level:'b2', category:'Subjuntiu',
      text:'Després del verb principal cal decidir el mode de la subordinada: la certesa demana un mode i el dubte o el desig, un altre.',
      question:'Indicatiu o subjuntiu? Omple el buit:',
      sentence:'Sé que la Berta ___ molt bé el català des de petita.',
      display:'parlar (3a pers. sing.) — indicatiu o subjuntiu?', answers:['parla'],
      variants:[
        { text:'Després del verb principal cal decidir el mode de la subordinada: la certesa demana un mode i el dubte o el desig, un altre.', sentence:'És evident que el projecte ___ molta feina al darrere.', display:'tenir (3a pers. sing.) — indicatiu o subjuntiu?', answers:['té'], theory:"«És evident que» introdueix un fet cert → indicatiu: «té». «Vull que parli» (desig) → subjuntiu.", accentsEstrictes:['té'] },
        { text:'Després del verb principal cal decidir el mode de la subordinada: la certesa demana un mode i el dubte o el desig, un altre.', sentence:'Sé del cert que els teus cosins ___ a la festa de demà.', display:'venir (3a pers. pl.) — indicatiu o subjuntiu?', answers:['venen','vindran'], theory:'«Sé del cert que» expressa certesa → indicatiu: «venen». «Vull que parli» (desig) → subjuntiu.' },
      ],
      theory:'«Sé que» introdueix un fet cert → indicatiu. «Vull que parli» (desig) → subjuntiu.', example:'Sé que parla tres idiomes. / Vull que parli més a poc a poc.' },
    { id:'b2-sub4', type:'choice', level:'b2', category:'Subjuntiu',
      question:'Tria la forma verbal correcta per a una subordinada temporal de futur:',
      text:'T\'ho explicaré quan ___ més temps disponible.',
      options:['tindria','tingui','tinc','tingués'],
      correct:1, variants:[
        { options:['tingui','tindria','tingués','tinc'], correct:0 },
        { options:['tinc','tingués','tindria','tingui'], correct:3 },
      ],
      theory:"En les temporals referides al futur, el més habitual és el present de subjuntiu: «quan tingui». El futur d'indicatiu («quan tindré») també s'admet, però és menys habitual. ✗ «Tindria» (condicional) i «tingués» (imperfet de subjuntiu) només hi van quan la frase parla del passat: «Va dir que m'ho explicaria quan tingués temps». ✗ «Tinc» (present d'indicatiu) expressa un fet habitual, no una acció futura.", example:'Quan arribi, truqueu-me. / Ho farem quan puguem.' },
    { id:'b2-sub5', type:'fill', level:'b2', category:'Subjuntiu',
      sentence:'Cal que tots els participants ___ el formulari abans del divendres.',
      question:'Completa amb la forma de subjuntiu correcta:',
      display:'emplenar (3a pers. pl. present subj.)', answers:['emplenin','omplin'],
      variants:[
        { sentence:'Cal que els alumnes ___ els deures abans de dilluns.', display:'entregar (3a pers. pl. present subj.)', answers:['entreguin','lliurin'] },
        { sentence:'Cal que ___ la sol·licitud amb antelació.', display:'presentar (2a pers. sing. present subj.)', answers:['presentis'] },
      ],
      theory:'«Cal que» exigeix subjuntiu. 3a pers. pl. del present de subj. en verbs -ar: -in.', example:'Cal que emplenin el formulari. / Cal que signin el document.' },
    { id:'b2-sub6', type:'choice', level:'b2', category:'Subjuntiu',
      question:'Quina construcció és correcta amb «encara que» hipotètic?',
      text:'La conjunció «encara que» pot regir indicatiu o subjuntiu segons si el fet és real o hipotètic. Per a una hipòtesi (la pluja no és segura), tria la construcció correcta.',
      options:['Encara que plourà, sortirem.','Encara que plou, sortirem.','Encara que plogui, sortirem.','Encara que plovent, sortirem.'],
      correct:2, variants:[
        { options:['Encara que plogui, sortirem.','Encara que plourà, sortirem.','Encara que plovent, sortirem.','Encara que plou, sortirem.'], correct:0 },
        { question:'Tria la construcció correcta amb «malgrat que» hipotètic:', text:'La locució concessiva «malgrat que» pot anar amb indicatiu o amb subjuntiu segons si el fet és real o hipotètic. Per a una hipòtesi (la pluja no és segura), tria la construcció correcta.', options:['Malgrat que plourà, sortirem.','Malgrat que plovent, sortirem.','Malgrat que plou, sortirem.','Malgrat que plogui, sortirem.'], correct:3, theory:"«Malgrat que» amb valor hipotètic (la condició és incerta) va amb subjuntiu: «malgrat que plogui». Si el fet és real, va amb indicatiu: «malgrat que plou» (ja plou).", example:"Malgrat que plogui, sortirem. / Malgrat que plou, sortim igualment." },
      ],
      theory:'«Encara que» amb valor hipotètic (la condició és incerta) va amb subjuntiu.', example:'Encara que plogui, sortirem. / Encara que plou (ja plou), sortim igualment.' },

    // COHESIÓ TEXTUAL
    { id:'b2-coh1', type:'reorder', level:'b2', category:'Cohesió textual',
      question:'Ordena les parts per formar un paràgraf coherent:',
      text:'Un text ben cohesionat articula les idees des del plantejament inicial fins a la conclusió. Ordena els fragments d\'un informe de política pública.',
      parts:['D\'altra banda, cal considerar els aspectes econòmics de la mesura.','En primer lloc, analitzarem els factors socials que hi intervenen.','Finalment, presentarem les nostres conclusions i recomanacions.','A continuació, veurem l\'impacte ambiental a curt i llarg termini.'],
      correct:[1,0,3,2], alternates:[[1,3,0,2]], theory:'Un text ben estructurat segueix: introducció → arguments ordenats → conclusió. «A continuació» i «d\'altra banda» poden intercanviar-se: tots dos introdueixen arguments intermedis.', example:'En primer lloc... A continuació... D\'altra banda... Finalment...' },
    { id:'b2-coh2', type:'choice', level:'b2', category:'Cohesió textual',
      question:'Quin mecanisme de cohesió usa la frase subratllada?',
      text:'La nova política mediambiental ha generat un ampli debat. <u>Aquesta mesura</u> ha rebut crítiques de nombrosos experts.',
      options:['El·lipsi del subjecte','Referència anafòrica amb sinònim','Connector de contrast','Referència catafòrica'],
      correct:1, variants:[
        { options:['Referència anafòrica amb sinònim','El·lipsi del subjecte','Referència catafòrica','Connector de contrast'], correct:0 },
        { options:['Connector de contrast','Referència catafòrica','El·lipsi del subjecte','Referència anafòrica amb sinònim'], correct:3 },
      ],
      theory:'«Aquesta mesura» és una referència anafòrica que reprèn «la nova política» per evitar la repetició.', example:'La reforma va ser aprovada. Aquesta decisió va generar polèmica.' },
    { id:'b2-coh3', type:'fill', level:'b2', category:'Cohesió textual',
      text:'Un text ben cohesionat evita repetir el subjecte a cada oració: es pot ometre o enllaçar les accions amb connectors.',
      question:'Substitueix la repetició innecessària del subjecte per un mecanisme de cohesió:',
      sentence:'El director va presentar l\'informe, va respondre preguntes i ___ va marxar sense fer declaracions.',
      display:'connector temporal',
      answers:['tot seguit','a continuació','posteriorment','finalment','seguidament','després','acte seguit'],
      variants:[
        { sentence:'La candidata va saludar el públic, va exposar el seu programa i ___ va respondre les crítiques amb calma.', display:'connector temporal', answers:['tot seguit','a continuació','posteriorment','finalment','seguidament','després','acte seguit'] },
        { sentence:'La investigadora va recollir les dades, les va analitzar i ___ en va publicar els resultats.', display:'connector temporal', answers:['tot seguit','a continuació','posteriorment','finalment','seguidament','després','acte seguit'] },
      ],
      theory:'En català el pronom subjecte s\'omet quan el context queda clar (el·lipsi). El connector temporal afegeix ordre.', example:'El director va parlar, va respondre preguntes i tot seguit va marxar.' },
    { id:'b2-coh4', type:'reorder', level:'b2', category:'Cohesió textual',
      question:'Ordena el paràgraf perquè sigui coherent:',
      text:'Els textos informatius articulen les idees seguint una lògica interna. Llegeix els fragments sobre el mercat laboral i reconstrueix l\'ordre coherent.',
      parts:['Concretament, al sector tecnològic s\'han creat 10.000 llocs de treball nous.','En definitiva, les dades confirmen una tendència positiva per a l\'economia.','L\'any passat, el mercat laboral català va mostrar signes clars de recuperació.','Tanmateix, alguns sectors com el comerç minorista encara presenten dificultats.'],
      correct:[2,0,3,1], theory:'Estructura: idea general → especificació → matís → conclusió.', example:'Idea general → Detall → Objecció → Conclusió.' },
    { id:'b2-coh5', type:'reading', level:'b2', category:'Cohesió textual',
      text:'El canvi climàtic afecta tots els ecosistemes del planeta. Aquesta problemàtica requereix una resposta coordinada a escala global. Per consegüent, els governs han de col·laborar més estretament. Sense aquesta cooperació, els esforços individuals seran insuficients.',
      question:'Quina funció té «Sense aquesta cooperació» en l\'última frase?',
      options:['Introdueix un exemple concret de la cooperació entre governs','Reprèn anafòricament la col·laboració i diu què passarà si falta','Contradiu la idea anterior i proposa una alternativa a la cooperació'],
      correct:1, theory:'«Aquesta cooperació» és una referència anafòrica. «Sense +» planteja l\'escenari negatiu que reforça la recomanació.', example:'«Sense aquest suport, el projecte fracassarà.»' },
    { id:'b2-coh6', type:'choice', level:'b2', category:'Cohesió textual',
      question:'Quina opció fa un ús correcte de la referència pronominal?',
      text:'La referència pronominal evita repetir el mateix nom un cop i un altre. Un text ben escrit substitueix el nom per un pronom només quan queda clar a qui es refereix.',
      options:['La directora va parlar. La directora va dir que la directora acceptava.','La directora va parlar. Va dir que acceptava la proposta.','La directora va parlar. Ella va dir que ella acceptava.'],
      correct:1, variants:[
        { options:['La directora va parlar. Va dir que acceptava la proposta.','La directora va parlar. La directora va dir que la directora acceptava.','La directora va parlar. Ella va dir que ella acceptava.'], correct:0 },
        { question:'Quina versió evita correctament la repetició del subjecte?', options:['L\'advocat va exposar el cas. L\'advocat va concloure que l\'advocat era innocent.','L\'advocat va exposar el cas. Va concloure que el client era innocent.','L\'advocat va exposar el cas. Ell va concloure que ell era innocent.'], correct:1, theory:"En català, el pronom subjecte s'omet quan el context queda clar (el·lipsi). Repetir el nom o «ell» és redundant." },
      ],
      theory:'En català, el pronom subjecte s\'omet quan el context queda clar (el·lipsi). Repetir el nom o «ella» és redundant.', example:'Va parlar i va dir que acceptava. (El subjecte s\'entén pel context.)' },

    // COMPRENSIÓ LECTORA
    { id:'b2-com1', type:'reading', level:'b2', category:'Comprensió lectora',
      text:'El transport públic de les grans ciutats s\'enfronta a reptes importants. D\'una banda, la demanda creixent de mobilitat sostenible; de l\'altra, la necessitat de modernitzar infraestructures antigues sense paralitzar el servei.',
      question:'Quin és el problema central que descriu el text?',
      options:['La manca de passatgers que fan servir el transport públic','Modernitzar la xarxa i atendre la demanda sense aturar el servei','La contaminació que provoquen els autobusos de les ciutats'],
      correct:1, theory:'Identifica la idea central buscant la tensió principal que el text descriu.', example:'Paraules clau: «reptes», «demanda creixent», «modernitzar», «sense paralitzar».' },
    { id:'b2-com2', type:'reading', level:'b2', category:'Comprensió lectora',
      text:'Les biblioteques públiques han evolucionat molt més enllà del seu rol tradicional. Avui són espais de formació, inclusió digital i cohesió social. Malgrat les retallades pressupostàries dels darrers anys, moltes d\'elles han ampliat els seus serveis i han incrementat el nombre de visitants.',
      question:'Quin element del text contradiu una expectativa lògica?',
      options:['Que les biblioteques tinguin menys llibres','Que hagin augmentat visitants malgrat les retallades','Que les biblioteques ofereixin formació digital'],
      correct:1, theory:'«Malgrat» introdueix una paradoxa: la reducció de pressupost hauria d\'implicar menys serveis, però el resultat és el contrari.', example:'«Malgrat» = hi ha un obstacle que no impedeix el resultat esperat.' },
    { id:'b2-com3', type:'reading', level:'b2', category:'Comprensió lectora',
      text:'La dieta mediterrània s\'associa sovint amb un estil de vida saludable. No obstant això, estudis recents matisen que no és la dieta en si mateixa, sinó el conjunt d\'hàbits que l\'acompanyen allò que explica els seus beneficis.',
      question:'Quina és la tesi principal del text?',
      options:['La dieta mediterrània no és tan saludable com es creia','Els beneficis s\'expliquen pels hàbits, no per la dieta sola','Calen més estudis per saber si la dieta és saludable'],
      correct:1, theory:'El connector «no obstant això» i l\'estructura «no... sinó...» marquen la tesi real.', example:'Busca el verb principal de la frase introduïda per «sinó».' },
    { id:'b2-com4', type:'choice', level:'b2', category:'Comprensió lectora',
      question:'Quin to predomina en: «Sembla que la solució és evident; ara bé, cal ser prudents i analitzar totes les variables»?',
      text:'El to d\'un text es detecta pels mots que tria l\'autor. Fixa\'t en «sembla» i «ara bé» i dedueix quina actitud transmeten.',
      options:['Afirmatiu i optimista sense reserves','Cautelós i matisat','Negatiu i pessimista'],
      correct:1, variants:[
        { options:['Cautelós i matisat','Negatiu i pessimista','Afirmatiu i optimista sense reserves'], correct:0 },
        { question:'Quin to té la frase: «Els resultats semblen prometedors, tot i que caldria verificar-los»?', text:'El to d\'un text es detecta pels mots que tria l\'autor. Fixa\'t en «semblen» i «tot i que» i dedueix quina actitud transmeten.', options:['Negatiu i pessimista','Afirmatiu i optimista sense reserves','Cautelós i matisat'], correct:2, theory:"«Semblen» relativitza, i «tot i que» hi afegeix una reserva. El to global és de cautela reflexiva." },
      ],
      theory:'«Sembla que» relativitza, i «ara bé» frena l\'entusiasme. El to global és de cautela reflexiva.', example:'Paraules com «sembla», «ara bé», «cal ser prudents» → to matisat.' },
    { id:'b2-com5', type:'reading', level:'b2', category:'Comprensió lectora',
      text:'L\'abandonament escolar prematur continua sent un dels principals reptes. Les causes són múltiples: factors econòmics familiars, manca de motivació i metodologies docents poc adaptades. Per abordar-lo eficaçment, cal actuar de manera transversal.',
      question:'Quina afirmació és correcta d\'acord amb el text?',
      options:['L\'abandonament escolar té una sola causa principal','Hi ha diverses causes i cal una resposta multidimensional','El problema ja s\'ha resolt amb les noves metodologies'],
      correct:1, theory:'«Causes són múltiples» i «actuar de manera transversal» apunten a la resposta.', example:'«Múltiples» → no hi ha una sola causa. «Transversal» → resposta diversa.' },

    // PRODUCCIÓ ESCRITA
    { id:'b2-pro4', type:'choice', level:'b2', category:'Producció escrita',
      question:'Quina estructura és la més adequada per a l\'inici d\'una carta formal?',
      text:'Una carta o un correu formal s\'obre amb una fórmula protocol·lària que manté la distància amb el destinatari i indica l\'objecte de l\'escrit. S\'eviten les salutacions col·loquials.',
      options:['Escolti, li escric perquè tinc un problema...','Em plau adreçar-me a vostè en relació amb...','Mira, vull parlar-te d\'una cosa important...'],
      correct:1, variants:[
        { options:['Em plau adreçar-me a vostè en relació amb...','Escolti, li escric perquè tinc un problema...','Mira, vull parlar-te d\'una cosa important...'], correct:0 },
        { question:'Quina fórmula és adequada per a un correu electrònic professional?', options:['Mira, vull parlar-te d\'una cosa important...','Em poso en contacte amb vostè per comunicar-li la resolució...','Escolti, li escric per dir-li que ja tenim la resolució del tema...'], correct:1 },
      ],
      theory:'Les cartes formals s\'inicien amb fórmules protocol·làries: «Em plau adreçar-me a vostè», «Em poso en contacte amb vostè per»...', example:'Em plau adreçar-me a vostè en relació amb la sol·licitud presentada el dia 10.' },
    { id:'b2-pro6', type:'choice', level:'b2', category:'Producció escrita',
      question:'Quina conclusió és la més adequada per a un text formal d\'opinió?',
      text:'La conclusió d\'un text formal tanca el discurs de manera coherent i evita les expressions col·loquials. Tria l\'opció adequada.',
      options:['Doncs res, per acabar, que tot això és molt important i que s\'hi hauria de fer alguna cosa.','En definitiva, les evidències presentades posen de manifest la necessitat d\'una actuació immediata.','D\'altra banda, caldria analitzar també l\'impacte econòmic de la mesura, que encara no s\'ha tractat.'],
      correct:1, variants:[
        { options:['En definitiva, les evidències presentades posen de manifest la necessitat d\'una actuació immediata.','Doncs res, per acabar, que tot això és molt important i que s\'hi hauria de fer alguna cosa.','D\'altra banda, caldria analitzar també l\'impacte econòmic de la mesura, que encara no s\'ha tractat.'], correct:0 },
        { question:'Quina frase tanca adequadament un text acadèmic?', options:['Doncs res, que per acabar diré que cal fer alguna cosa i de pressa.','Cal afegir, a més, que el cost econòmic de la mesura encara no s\'ha calculat.','Per tot el que s\'ha exposat, es pot concloure que cal una actuació immediata.'], correct:2 },
      ],
      theory:'Una conclusió formal usa connectors de síntesi («en definitiva», «per concloure») i reprèn la tesi de manera elevada.', example:'En definitiva, cal adoptar un enfocament integral que abasti tots els aspectes de la qüestió.' },
    { id:'b2-pro7', type:'fill', level:'b2', category:'Producció escrita',
      text:'En un text argumentatiu, els connectors de contrast guien el lector des d\'un punt positiu cap a una objecció o limitació, sense recórrer al col·loquial «però».',
      question:'Omple amb el connector de contrast adequat:',
      sentence:'El projecte té molts punts forts. ___, el pressupost inicial sembla insuficient.',
      display:'connector de contrast formal (no «però»)',
      answers:['Tanmateix','No obstant això','No obstant','Això no obstant','Ara bé','Tot i això','Malgrat això','Malgrat tot'],
      theory:'En textos B2, els connectors de contrast formals (tanmateix, ara bé, no obstant això) demostren domini del registre escrit. «Però» és correcte però menys marcat.', example:'El pla és ambiciós. Tanmateix, caldria revisar el calendari.', accentsEstrictes:['bé'] },
    { id:'b2-pro8', type:'fill', level:'b2', category:'Producció escrita',
      text:'Les cartes i correus formals s\'obren amb fórmules fixes que estableixen el to professional i marquen el tractament de vostè.',
      question:'Omple amb la fórmula d\'obertura formal correcta:',
      sentence:'Em ___ adreçar-me a vostè per sol·licitar informació sobre el procés de matrícula.',
      display:'verb de cortesia formal (1a pers. sing.)',
      answers:["plau","plau d'","complau","complau d'","em complau","em complau d'"],
      theory:'«Em plau (de) + infinitiu» és la fórmula estàndard d\'obertura formal en català. Davant d\'infinitiu començat en vocal, «de» s\'apostrofa: «em plau d\'adreçar-me». Alternativa equivalent: «Em dirigeixo a vostè per...»', example:'Em plau adreçar-me a vostè per confirmar la recepció del seu escrit.' },
    { id:'b2-pro9', type:'fill', level:'b2', category:'Producció escrita',
      text:'El tancament d\'una carta o correu formal inclou una fórmula de disponibilitat estandarditzada que precedeix l\'acomiadament.',
      question:'Omple amb la fórmula de tancament formal correcta:',
      sentence:'Quedo a la vostra ___ per a qualsevol consulta addicional.',
      display:'substantiu de disponibilitat (fórmula de tancament)',
      answers:['disposició','disposició i servei'],
      theory:'«Quedo a la vostra disposició» és la fórmula estàndard de tancament en català formal. Va seguida de l\'acomiadament: «Atentament» o «Ben cordialment».', example:'Quedo a la vostra disposició. Atentament, [signatura]' },

    // LÈXIC FORMAL
    { id:'b2-lex1', type:'choice', level:'b2', category:'Lèxic formal B2',
      question:'Quin verb és el més adequat en un context formal?',
      text:'En el seu discurs, la directora va ___ que les mesures entrarien en vigor immediatament.',
      options:['dir','anunciar','comentar','explicar-li'],
      correct:1, variants:[
        { options:['anunciar','dir','explicar-li','comentar'], correct:0 },
        { question:'Quin verb és el més adequat en context formal: «La presidenta va ___ que aprovaven el pressupost»?', text:'', options:['dir','comentar','manifestar','explicar-li'], correct:2 },
      ],
      theory:'En registres formals cal usar verbs precisos: «afirmar», «manifestar», «anunciar» en lloc del genèric «dir».', example:'La ministra va anunciar noves mesures fiscals per al proper exercici.' },
    { id:'b2-lex2', type:'choice', level:'b2', category:'Lèxic formal B2',
      question:'Quin sinònim és el més precís per a «tenir» en un context institucional?',
      text:'El departament ___ tots els recursos necessaris per dur a terme el projecte.',
      options:['té','disposa de','agafa','porta'],
      correct:1, variants:[
        { options:['disposa de','agafa','té','porta'], correct:0 },
        { text:'L\'entitat ___ tots els recursos necessaris per executar el pla.', options:['té','porta','agafa','disposa de'], correct:3 },
      ],
      theory:'«Disposar de» és la forma formal equivalent a «tenir» quan es parla de recursos o capacitats institucionals.', example:'L\'organisme disposa de personal qualificat i equipament modern.' },
    { id:'b2-lex3', type:'fill', level:'b2', category:'Lèxic formal B2',
      question:'Substitueix «coses» per un substantiu precís:',
      sentence:'El ministre va parlar de moltes ___ importants durant la conferència.',
      display:'substantiu precís (no «coses»)',
      answers:['qüestions','aspectes','temes','punts','elements'],
      variants:[
        { sentence:'L\'informe analitza diversos ___ que afecten l\'economia regional.', display:'substantiu precís (no «coses»)', answers:['factors','aspectes','elements','àmbits','sectors'] },
        { sentence:'La comissió va estudiar les ___ plantejades pels veïns.', display:'substantiu precís (no «coses»)', answers:['qüestions','demandes','propostes','peticions','reclamacions'] },
      ],
      theory:'«Cosa» és el substantiu genèric per excel·lència. Substitueix-lo per «qüestió», «aspecte», «element» o «factor» segons el context.', example:'El ministre va abordar qüestions fonamentals per al futur del sector.' },
    { id:'b2-lex4', type:'choice', level:'b2', category:'Lèxic formal B2',
      question:'Quina expressió és un calc del castellà que cal evitar en català formal?',
      text:'Una de les expressions següents és un calc del castellà molt estès en registre formal, tot i ser incorrecte. Detecta-la entre les alternatives genuïnes.',
      options:['a partir de','a nivell de','quant a','pel que fa a'],
      correct:1, variants:[
        { options:['a nivell de','quant a','pel que fa a','a partir de'], correct:0 },
        { question:'Quina de les expressions NO és un calc del castellà?', text:'Tres d\'aquestes expressions són calcs del castellà molt estesos en el registre formal; només una és genuïna. Troba-la.', options:['a nivell de','en base a','quant a','a nivell econòmic'], correct:2 },
      ],
      theory:'«A nivell de» és un calc de «a nivel de». En català: «quant a», «pel que fa a», «en matèria de», «en l\'àmbit de».', example:'✗ A nivell econòmic → ✓ Quant a l\'economia.' },
    { id:'b2-lex5', type:'fill', level:'b2', category:'Lèxic formal B2',
      question:'Tria el verb precís per completar la frase formal:',
      sentence:'Les autoritats van ___ les mesures de seguretat davant el risc d\'inundació.',
      display:'verb formal precís (no «fer» ni «posar»)',
      answers:['reforçar','endurir','implementar','intensificar','activar','extremar','reactivar','ampliar','incrementar','augmentar','portar a terme','dur a terme'],
      variants:[
        { sentence:'El govern va ___ una nova llei per protegir el medi ambient.', display:'verb formal precís (no «fer»)', answers:['aprovar','promulgar','impulsar','elaborar','redactar','desplegar'], theory:"En registre formal, en comptes del verb comodí «fer», es tria un verb precís. Per a una llei: «aprovar», «promulgar», «impulsar», «elaborar»." },
        { sentence:'L\'empresa va ___ un pla de formació per als seus treballadors.', display:'verb formal precís (no «fer»)', answers:['implementar','desenvolupar','impulsar','elaborar','engegar','dissenyar'], theory:"En registre formal, en comptes del verb comodí «fer», es tria un verb precís. Per a un pla: «implementar», «desenvolupar», «impulsar», «engegar»." },
      ],
      theory:'En contextos de seguretat i gestió, verbs com «reforçar», «implementar», «activar» aporten precisió al discurs formal.', example:'Les autoritats van activar el protocol d\'emergència davant la situació.' },
    { id:'b2-lex6', type:'reorder', level:'b2', category:'Lèxic formal B2',
      question:'Ordena les paraules per formar una frase formal i ben construïda:',
      text:'En registre formal, el verb sol anar al centre de la frase (subjecte + verb + complements). Les construccions passives i els substantius tècnics aporten precisió.',
      parts:['un increment notable','es constata','de temperatura global','en les darreres dècades'],
      correct:[1,0,2,3], theory:'Frases nominals formals: verb impersonal (passiva reflexa) + sintagma nominal complex. «Es constata» és marca de registre acadèmic.', example:'Es constata un increment notable de la temperatura global en les darreres dècades.' },

    // INTERFERÈNCIES
    { id:'b2-int1', type:'fill', level:'b2', category:'Interferències',
      question:'Substitueix el calc del castellà pel verb català correcte:',
      sentence:'Vaig ___ que havia oblidat les claus a casa.',
      display:'verb pronominal: ___-me (no «donar-me compte»)',
      answers:['adonar-me'],
      variants:[
        { sentence:'No sé si has volgut ___ del problema, però és greu.', display:'verb pronominal: ___-te (no «donar-te compte»)', answers:['adonar-te'] },
        { sentence:'Tothom es va ___ de seguida que alguna cosa no anava bé.', display:'verb pronominal: es va ___ (no «donar-se compte»)', answers:['adonar'] },
      ],
      theory:'«Donar-se compte» és un calc de «darse cuenta». La forma correcta en català és «adonar-se (de)».', example:'Em vaig adonar que havia oblidat les claus.' },
    { id:'b2-int2', type:'choice', level:'b2', category:'Interferències',
      question:'Quina frase és correcta en català?',
      text:'Per dir que t\'has fonamentat en alguna cosa per actuar, una de les opcions és un calc del castellà. Tria l\'única frase correcta en català.',
      options:['Ho vaig fer en base a les teves instruccions.','Ho vaig fer basant-me en les teves instruccions.','Ho vaig realitzar a base de seguir les instruccions.'],
      correct:1, variants:[
        { options:['Ho vaig fer basant-me en les teves instruccions.','Ho vaig fer en base a les teves instruccions.','Ho vaig realitzar a base de seguir les instruccions.'], correct:0 },
        { question:'Tria la frase catalana correcta:', options:['En base a les dades, es va decidir actuar.','D\'acord amb les dades, es va decidir actuar.','A base de dades, es va decidir actuar.'], correct:1 },
      ],
      theory:'«En base a» és un calc del castellà. La forma catalana correcta és «basant-se en», «a partir de» o «d\'acord amb».', example:'✗ En base a les dades. ✓ A partir de les dades disponibles.' },
    { id:'b2-int3', type:'fill', level:'b2', category:'Interferències',
      question:'Substitueix «realitzar» pel verb català adequat:',
      sentence:'Van ___ una investigació exhaustiva sobre l\'origen del problema.',
      display:'verb català correcte (no «realitzar»)',
      answers:['fer','dur a terme','efectuar','portar a terme'],
      variants:[
        { sentence:'L\'equip mèdic va ___ diverses proves abans del diagnòstic.', display:'verb català correcte (no «realitzar»)', answers:['fer','dur a terme','efectuar','portar a terme'] },
        { sentence:'Els tècnics van ___ les reparacions necessàries en pocs dies.', display:'verb català correcte (no «realitzar»)', answers:['fer','dur a terme','efectuar','portar a terme'] },
      ],
      theory:'«Realitzar» és sovint un calc innecessari. La forma preferida és «fer», «dur a terme» o «efectuar». «Emprendre» o «iniciar» volen dir començar, no fer.', example:'Van dur a terme una investigació exhaustiva.' },
    { id:'b2-int4', type:'choice', level:'b2', category:'Interferències',
      question:'Quin ús del gerundi és incorrecte en català?',
      text:'El gerundi pot indicar diferents relacions temporals amb el verb principal, però no totes són correctes en català. Identifica l\'ús que constitueix una interferència.',
      options:['Caminant pel parc, va pensar en ella. (simultani)','Va acabar la reunió, enviant l\'acta tot seguit. (posterior)','Essent una qüestió complexa, cal analitzar-la. (explicatiu)'],
      correct:1, variants:[
        { options:['Va acabar la reunió, enviant l\'acta tot seguit. (posterior)','Essent una qüestió complexa, cal analitzar-la. (explicatiu)','Caminant pel parc, va pensar en ella. (simultani)'], correct:0 },
        { question:'Quina frase conté un ús incorrecte del gerundi en català?', options:['Cantant, va entrar a l\'aula.','Essent un cas greu, cal actuar aviat.','Va tancar l\'ordinador, marxant de seguida.'], correct:2 },
      ],
      theory:'El gerundi de posterioritat (acció POSTERIOR a la principal) és un calc del castellà. Cal usar coordinades: «Va acabar la reunió i tot seguit envià l\'acta».', example:'✗ Va acabar el treball, enviant-lo. ✓ Va acabar el treball i l\'envià per correu.' },
    { id:'b2-int5', type:'fill', level:'b2', category:'Interferències',
      question:'Substitueix «lo important» per la construcció catalana correcta:',
      sentence:'___ és que tothom participi activament en la presa de decisions.',
      display:'construcció sense «lo»',
      answers:['l\'important','el que és important','allò que és important','la cosa important','el més important','allò més important'],
      variants:[
        { question:'Substitueix «lo greu» per la construcció catalana correcta:', sentence:'___ del cas és que ningú no va denunciar la situació.', display:'construcció sense «lo»', answers:['el greu','el que és greu','allò que és greu','la cosa greu','el més greu','allò més greu'], accentsEstrictes:['és','més'] },
        { question:'Substitueix «lo bo» per la construcció catalana correcta:', sentence:'___ va ser que ho van solucionar entre tots.', display:'construcció sense «lo»', answers:['el bo','el que és bo','allò que és bo','la cosa bona','el més bo','allò més bo','el millor'], accentsEstrictes:['és','més'] },
      ],
      theory:'En un text formal, «lo» no és acceptable amb aquest valor. S\'usa l\'article «el»: «l\'important», «el que és important». «Allò important» també s\'ha d\'evitar.', example:'✗ Lo millor és descansar. ✓ El millor és descansar.', accentsEstrictes:['és','més'] },
    { id:'b2-int6', type:'choice', level:'b2', category:'Interferències',
      question:'Quina expressió és un calc del castellà que cal evitar?',
      text:'Per expressar concessió (l\'equivalent de «aunque»), el català disposa de diverses locucions pròpies, però una de les opcions és un calc del castellà. Tria la que cal evitar.',
      options:['malgrat que','tot i que','a pesar de que','per bé que'],
      correct:2, variants:[
        { options:['a pesar de que','malgrat que','tot i que','per bé que'], correct:0 },
        { question:'Quina forma és genuïnament catalana per expressar concessió?', text:'Per expressar concessió (l\'equivalent de «aunque»), el català disposa de locucions pròpies, però aquí només una de les opcions és genuïna: les altres són calcs o deformacions. Tria la correcta.', options:['malgrat de que','incluso si','malgrat que','a pesar de que'], correct:2 },
      ],
      theory:'«A pesar de» és una locució genuïna recollida al DIEC, però davant la conjunció «que» la preposició «de» cau: «a pesar que». Per això «a pesar de que» és incorrecte (coincideix amb la forma castellana). En registre formal es prefereixen «malgrat que», «tot i que» i «per bé que».',  example:'✗ A pesar de que plovia, van sortir. ✓ A pesar que plovia, van sortir. / ✓ Malgrat que plovia, van sortir.' },

    // PERÍFRASIS VERBALS
    { id:'b2-per1', type:'choice', level:'b2', category:'Perífrasis verbals',
      question:'Quina perífrasi expressa una obligació impersonal?',
      text:'___ presentar la documentació original abans del dia 15.',
      options:['Es pot','Cal','Solia','Acabava de'],
      correct:1, variants:[
        { options:['Cal','Acabava de','Solia','Es pot'], correct:0 },
        { question:'Quina frase expressa una obligació impersonal?', text:'', options:['Solia enviar un informe mensual.','Acabava de rebre el document.','Cal presentar la documentació original.','Es pot demanar una pròrroga.'], correct:2 },
      ],
      theory:'«Cal + infinitiu» expressa necessitat o obligació impersonal. Equivalents: «és necessari + inf.», «s\'ha de + inf.».', example:'Cal lliurar el treball abans del termini establert.' },
    { id:'b2-per2', type:'choice', level:'b2', category:'Perífrasis verbals',
      question:'Quina perífrasi expressa una acció molt recent?',
      text:'Els cadells ___ néixer: encara no han obert els ulls.',
      options:['han de','acaben de','solen','tornen a'],
      correct:1, variants:[
        { options:['acaben de','han de','tornen a','solen'], correct:0 },
        { text:'Ara no tinc gana: ___ dinar.', options:['torno a','he de','solc','acabo de'], correct:3 },
      ],
      theory:'«Acabar de + infinitiu» expressa una acció molt recent (aspecte perfectiu immediat).', example:'Acabo d\'arribar. / Acabes de dir una cosa molt interessant.' },
    { id:'b2-per3', type:'fill', level:'b2', category:'Perífrasis verbals',
      question:'Omple amb la perífrasi adequada per expressar repetició:',
      sentence:'Ja ha comès aquest error dues vegades. Si ___ cometre\'l, haurà de rebre formació addicional.',
      display:'perífrasi de repetició (+ infinitiu)',
      answers:['torna a','vol tornar a'],
      variants:[
        { sentence:'El sistema ja ha fallat un cop avui. Si ___ fallar, l\'haurem de reiniciar.', display:'perífrasi de repetició (+ infinitiu)', answers:['torna a','vol tornar a'] },
        { sentence:'Aquesta cançó m\'encanta; sempre la ___ escoltar quan tinc un mal dia.', display:'perífrasi de repetició (+ infinitiu)', answers:['torno a','torne a','torn a'],
          formes:{
            'torne a':{ etiqueta:'valencià', nota:"«Torne» és la 1a persona del present en valencià; la general és «torno».", font:'GEIEC 5.3.1' },
            'torn a':{ etiqueta:'balear', nota:"«Torn» és la 1a persona del present en balear; la general és «torno».", font:'GEIEC 5.3.1' } } },
      ],
      theory:'«Tornar a + infinitiu» expressa la repetició d\'una acció. Equivalent a «una altra vegada + verb».', example:'Ha tornat a arribar tard. / Si torna a fallar, caldrà prendre mesures.' },
    { id:'b2-per4', type:'choice', level:'b2', category:'Perífrasis verbals',
      question:'Quina forma verbal indica que l\'acció era en curs i es va interrompre?',
      text:'Quan va sonar el telèfon, ___ la presentació per a la reunió.',
      options:['havia acabat','estava preparant','va preparar','prepararia'],
      correct:1, variants:[
        { options:['estava preparant','havia acabat','prepararia','va preparar'], correct:0 },
        { question:'Quina forma verbal indica que una acció era en curs i va ser interrompuda?', text:'Quan va sonar el telèfon, ___ la presentació per a la reunió.', options:['havia escrit','va escriure','escriuria','estava escrivint'], correct:3 },
      ],
      theory:'«Estar + gerundi» en imperfet expressa una acció en curs que es veu interrompuda (aspecte progressiu del passat).', example:'Estava escrivint l\'informe quan va arribar la notícia.' },
    { id:'b2-per5', type:'fill', level:'b2', category:'Perífrasis verbals',
      question:'Usa la perífrasi correcta per expressar la cessació d\'un hàbit:',
      sentence:'Fa tres anys que ___ fumar gràcies al programa de deshabituació.',
      display:'perífrasi de cessament (+ infinitiu)',
      answers:['va deixar de','ha deixat de','vaig deixar de'],
      variants:[
        { sentence:'Des que es va jubilar, ___ matinar cada dia.', display:'perífrasi de cessament (+ infinitiu)', answers:['ha deixat de','va deixar de'] },
        { sentence:'Per qüestions de salut, fa mesos que ___ prendre cafeïna.', display:'perífrasi de cessament (+ infinitiu)', answers:['he deixat de','vaig deixar de','ha deixat de','va deixar de'] },
      ],
      theory:'«Deixar de + infinitiu» expressa la interrupció d\'un hàbit. Diferent de «parar de» (interrupció temporal).', example:'Ha deixat de menjar carn des de fa uns mesos.' },
    { id:'b2-per6', type:'choice', level:'b2', category:'Perífrasis verbals',
      question:'Quina perífrasi expressa que alguna cosa passarà immediatament?',
      text:'Espera, ___ sortir. No marxis encara.',
      options:['acabo de','estic a punt de','solia','haig de'],
      correct:1, variants:[
        { options:['estic a punt de','acabo de','haig de','solia'], correct:0 },
        { question:'Quina frase expressa imminència?', text:'', options:['Haig de sortir aviat.','Solia sortir a les cinc.','Estic a punt de tancar l\'ordinador.','Acabo de sortir de la feina.'], correct:2 },
      ],
      theory:'«Estar a punt de + infinitiu» expressa imminència. Atenció: «anar a + infinitiu» amb valor de futur és un calc del castellà en present; només és correcte en passat («anava a sortir quan vas trucar»).', example:'Afanya\'t, que el tren està a punt de sortir.' },
    { id:'b2-per7', type:'choice', level:'b2', category:'Perífrasis verbals',
      question:'Tria la manera correcta de dir que és probable:',
      text:'La Nora no contesta: ___ ocupada.',
      options:["deu d'estar",'té que estar','deu estar'],
      correct:2,
      variants:[
        { text:'No són a casa: ___ a la platja.', options:['deuen ser','deuen de ser','tenen que ser'], correct:0 },
        { text:'Quan van marxar, ___ molt cansats.', options:['tenien que estar','devien estar',"devien d'estar"], correct:1 },
      ],
      theory:'Per dir que una cosa és probable: «deure» + infinitiu, sense «de». «Tenir que» no és correcte.',
      example:'Deu ser tard. / Devien tenir pressa.' },
    { id:'b2-per8', type:'fill', level:'b2', category:'Perífrasis verbals',
      question:'Completa amb el verb «deure»:',
      text:'No ho sabem segur, però ens ho sembla.',
      sentence:'Aquest quadre ___ (deure, present) valer una fortuna.',
      display:'present, 3a pers. sing. de «deure»',
      answers:['deu'],
      variants:[
        { sentence:'Els nens fan molts badalls: ___ (deure, present) tenir son.', display:'present, 3a pers. pl. de «deure»', answers:['deuen'] },
        { sentence:'Aquella nit ___ (deure, imperfet) fer molt de fred, perquè el llac es va glaçar.', display:'imperfet, 3a pers. sing. de «deure»', answers:['devia'] },
      ],
      theory:'Present: dec, deus, deu, devem, deveu, deuen. Imperfet: devia, devies, devia, devíem, devíeu, devien.',
      example:'Deus tenir gana. / Devia ser molt jove.' },

    // TEMPS VERBALS
    { id:'b2-tv1', type:'choice', level:'b2', category:'Temps verbals',
      question:'Quina forma verbal expressa una acció puntual i acabada en el passat?',
      text:'Ahir ___ al cinema amb els meus amics.',
      options:['anava','vaig anar','he anat','hagués anat'],
      correct:1, variants:[
        { options:['vaig anar','anava','hagués anat','he anat'], correct:0 },
        { question:'Quina forma és correcta per a: «Ahir a la nit, ___ al sopar de gala»?', text:'', options:['anava','vaig assistir','hagi assistit','hagués assistit'], correct:1 },
      ],
      theory:'El passat perifràstic (vaig + infinitiu) expressa accions passades puntuals i acabades. L\'imperfet «anava» indicaria un hàbit o acció de fons en curs.', example:'Vaig trucar tres vegades però no va respondre.' },
    { id:'b2-tv2', type:'choice', level:'b2', category:'Temps verbals',
      question:'Quin temps verbal s\'usa per a una acció habitual en el passat?',
      text:'Abans ___ a la platja cada estiu amb la família; ara hi anem molt poc.',
      options:['vaig anar','havia anat','anava','aniré'],
      correct:2, variants:[
        { options:['anava','vaig anar','aniré','havia anat'], correct:0 },
        { question:'Quin temps verbal expressa un hàbit del passat: «Abans ___ molt; ara gairebé no tinc temps de llegir»?', text:'', options:['vaig llegir','havia llegit','llegiré','llegia'], correct:3, theory:'L\'imperfet expressa hàbits, accions repetides o estats en el passat. «Abans llegia molt; ara…» contraposa un costum d\'abans amb el present → imperfet.' },
      ],
      theory:'L\'imperfet expressa hàbits, accions repetides o estats en el passat. «Abans… ara» contraposa un costum d\'abans amb el present → imperfet. «Cada estiu», sola, no ho decidiria.', example:'Quan era jove, estudiava fins a les dotze cada nit.' },
    { id:'b2-tv3', type:'fill', level:'b2', category:'Temps verbals',
      question:'Completa amb un verb de moviment en passat perifràstic (va + infinitiu):',
      sentence:'Quan el professor ___ a classe, tots els alumnes es van aixecar.',
      answers:['va entrar','va anar','va arribar','va venir'],
      variants:[
        { question:'Completa amb un verb de comunicació en passat perifràstic (va + infinitiu):', sentence:'Quan la directora ___ la notícia, tothom va aplaudir.', answers:['va anunciar','va dir','va comunicar','va donar','va explicar'] },
        { question:'Completa amb un verb de moviment en passat perifràstic (va + infinitiu):', sentence:'Quan va sentir el seu nom, ___ de la cadira d\'un salt.', answers:['es va aixecar','es va alçar','va aixecar-se','va alçar-se'] },
      ],
      theory:'Passat perifràstic: anar conjugat (vaig/vas/va/vam/vau/van) + infinitiu. 3a pers. sing.: «va» + infinitiu.', example:'Va entrar sense trucar. / Vas dir la veritat?' },
    { id:'b2-tv4', type:'choice', level:'b2', category:'Temps verbals',
      question:'Quina oració diu que vam acabar de menjar abans que arribés?',
      text:'Quan expliquem dues accions passades, el temps verbal indica quina va acabar primer i quina encara estava en curs.',
      options:['Quan va arribar, ja menjàvem.','Quan va arribar, ja havíem menjat.','Quan va arribar, vam menjar.'],
      correct:1, variants:[
        { options:['Quan va arribar, ja havíem menjat.','Quan va arribar, vam menjar.','Quan va arribar, ja menjàvem.'], correct:0 },
        { question:'Quina oració diu que va sortir abans de la trucada?', options:['Quan va trucar, ja sortia.','Quan va trucar, va sortir.','Quan va trucar, ja havia sortit.'], correct:2, theory:'El plusquamperfet (havia + participi) expressa una acció acabada abans d\'una altra acció passada: «ja havia sortit» és anterior a «va trucar». «Ja sortia» vol dir que estava sortint o a punt de sortir, i «va sortir», que va sortir després de la trucada.' },
      ],
      theory:'El plusquamperfet (havia + participi) expressa una acció acabada abans d\'una altra acció passada: «ja havíem menjat» és anterior a «va arribar». «Ja menjàvem» (imperfet) vol dir que encara menjàvem quan va arribar, i «vam menjar», que vam menjar després.', example:'Quan va trucar, ja havia sortit. / L\'informe que havia escrit era excel·lent.' },
    { id:'b2-tv5', type:'fill', level:'b2', category:'Temps verbals',
      question:'Omple amb el futur simple del verb indicat:',
      sentence:'Si el temps ho permet, ___ una excursió diumenge.',
      display:'fer (1a pers. pl. futur simple)', answers:['farem'],
      variants:[
        { sentence:'Si aproves l\'examen, ___ anar de vacances tots junts.', display:'poder (1a pers. pl. futur simple)', answers:['podrem'], theory:"El futur simple de «poder» és irregular: podré, podràs, podrà, podrem, podreu, podran." },
        { sentence:'Si t\'esforces una mica més, ___ el resultat que vols.', display:'tenir (2a pers. sing. futur simple)', answers:['tindràs'], theory:"El futur simple de «tenir» és irregular: tindré, tindràs, tindrà, tindrem, tindreu, tindran." },
      ],
      theory:'El futur simple de «fer» és irregular: faré, faràs, farà, farem, fareu, faran. Altres irregulars: poder → podré, voler → voldré, saber → sabré.', example:'Demà faré el sopar jo. / Quan acabi, t\'ho diré.' },
    { id:'b2-tv6', type:'reading', level:'b2', category:'Temps verbals',
      text:'De jove, la Maria escrivia en el seu diari cada nit. Un dia, però, va perdre el quadern i mai més va tornar a agafar el costum. Ara diu que escriurà les seves memòries quan es jubili.',
      question:'Quina funció té cada temps verbal del text?',
      options:['Perifràstic per a hàbits, imperfet per a fets puntuals i futur per a plans','Imperfet per a hàbits, perifràstic per a fets puntuals i futur per a plans','Imperfet per a tot el passat i present per a plans i desitjos'],
      correct:1, theory:'«Escrivia» (hàbit), «va perdre / va tornar» (accions puntuals), «escriurà» (futur). Cada temps té una funció aspectual específica.', example:'Imperfet → hàbit/fons / Perifràstic → puntual / Futur → prospectiu.' },
    { id:'b2-tv7', type:'choice', level:'b2', category:'Temps verbals',
      question:'Quina forma del condicional és correcta?',
      text:'Si tingués més temps, ___ al gimnàs cada dia.',
      options:['anava','aniré','aniria','anés'],
      correct:2, variants:[
        { options:['aniria','anava','anés','aniré'], correct:0 },
        { question:'Tria la forma correcta del resultat en una condicional hipotètica irreal: «Si hagués tingut temps, ___ de viatge»:', text:'', options:['anava','aniré','hauria anat','anés'], correct:2, theory:"En les condicionals irreals referides al passat (si + plusquamperfet de subjuntiu: «si hagués tingut»), el resultat va en condicional perfet: «hauria anat»." },
      ],
      theory:'En condicionals hipotètiques (si + imperfet subj.), el resultat va en condicional simple: -ia. «Aniria» = condicional d\'«anar».', example:'Si pogués, ho faria de seguida. / Ho compraria si fos més barat.' },

    // PREPOSICIONS
    { id:'b2-prep1', type:'choice', level:'b2', category:'Preposicions',
      question:'Tria la preposició correcta:',
      text:'Aquesta documentació és ___ departament de recursos humans.',
      options:['pel','per al','per a el','per el'],
      correct:1, variants:[
        { options:['per al','pel','per el','per a el'], correct:0 },
        { question:'Tria la forma correcta: «Aquest informe és ___ junta directiva»:', text:'', options:['per la','per a la','per al','pel'], correct:1 },
      ],
      theory:'«Per a» indica destinació o destinatari; «per» indica causa, durada o mitjà. Davant de l\'article masculí totes dues es contreuen: per a + el = per al, per + el = pel (i per als, pels en plural). Amb l\'article femení no hi ha contracció: per a la, per la.', example:'És per al director (destinació). / Han tancat pel mal temps (causa). / Aquesta carta és per a tu.' },
    { id:'b2-prep2', type:'fill', level:'b2', category:'Preposicions',
      question:'Omple amb «per» o «per a»:',
      sentence:'Haurem d\'entregar el projecte ___ la setmana que ve.',
      display:'«per» o «per a» (termini de temps)', answers:['per a'],
      variants:[
        { sentence:'Necessito l\'informe acabat ___ divendres.', display:'«per» o «per a» (termini de temps)', answers:['per a'] },
        { sentence:'Estaré de viatge ___ tres setmanes.', display:'«per» o «per a» (durada)', answers:['per'] },
      ],
      theory:'Termini (data límit) → «per a»: «per a divendres», «per a la setmana que ve». Durada → «per»: «estaré fora per dues setmanes».', example:'Ho necessito per a demà. / Estaré fora per dues setmanes.' },
    { id:'b2-prep3', type:'choice', level:'b2', category:'Preposicions',
      question:'Quin verb porta la preposició «en»?',
      text:'Alguns verbs porten una preposició fixa (règim verbal) que cal memoritzar.',
      options:['Consisteix ___ tres fases.','Depèn ___ nosaltres.','Es dedica ___ la docència.'],
      correct:0, variants:[
        { options:['Depèn ___ nosaltres.','Es dedica ___ la docència.','Consisteix ___ tres fases.'], correct:2 },
        { options:['Es dedica ___ la docència.','Consisteix ___ tres fases.','Depèn ___ nosaltres.'], correct:1 },
      ],
      theory:'«Consistir en» és el règim fix. «Dependre de» (no «dependre en»). «Dedicar-se a» (no «dedicar-se en»).', example:'El projecte consisteix en tres etapes. / Es dedica a la docència.' },
    { id:'b2-prep4', type:'fill', level:'b2', category:'Preposicions',
      question:'Tria la preposició correcta per al verb «quedar»:',
      sentence:'He quedat ___ la Núria per dinar avui.',
      display:'preposició de companyia', answers:['amb'],
      variants:[
        { question:'Tria la preposició correcta per al verb «pensar»:', sentence:'Sovint penso ___ les vacances de l\'estiu passat.', display:'preposició de règim de «pensar»', answers:['en'], theory:"«Pensar» porta la preposició «en» davant del complement: pensar en algú o en alguna cosa. Si el complement és una cosa i es pronominalitza, passa a «hi»: «Hi penso sovint».", example:"Penso molt en els meus avis. / No hi pensis més." },
        { question:'Tria la preposició correcta per al verb «dependre»:', sentence:'La decisió final no depèn ___ mi, sinó del comitè.', display:'preposició de règim de «dependre»', answers:['de'], theory:"«Dependre» porta la preposició «de»: dependre d'algú o d'alguna cosa.", example:"Tot depèn del temps que faci. / Aquesta decisió no depèn de nosaltres." },
      ],
      theory:'«Quedar amb» algú = quedar per trobar-se (companyia). «Amb» expressa companyia o instrument.', example:'Quedo amb ella a les dues. / Ho escriu amb llapis.' },
    { id:'b2-prep5', type:'choice', level:'b2', category:'Preposicions',
      question:'Quina frase és correcta?',
      text:'Per indicar la durada d\'una acció que continua fins al present, el català té una construcció pròpia.',
      options:['Treballo aquí des de fa tres anys.','Treballo aquí desde fa tres anys.','Treballo aquí desde tres anys.'],
      correct:0, variants:[
        { options:['Treballo aquí desde fa tres anys.','Treballo aquí des de fa tres anys.','Treballo aquí desde tres anys.'], correct:1 },
        { options:['Visc aquí desde fa cinc anys.','Visc aquí desde cinc anys.','Visc aquí des de fa cinc anys.'], correct:2 },
      ],
      theory:'«Des de fa» + una quantitat de temps expressa des de quan dura una acció que continua fins al present: «des de fa un mes». Amb una quantitat de temps cal «fa»; «des de» sol va amb un moment concret («des de dilluns», «des del 2020»). «Desde» és la forma castellana.', example:'Estudio català des de fa un mes. / Hi visc des del 2020.' },
    { id:'b2-prep6', type:'fill', level:'b2', category:'Preposicions',
      question:'Completa amb «a» o «en»:',
      sentence:'Ara no pot atendre\'t, està ___ una reunió.',
      display:'«a» o «en» (situació/context)', answers:['en'],
      variants:[
        { sentence:'En aquest moment es troba ___ una situació molt delicada.', display:'«a» o «en» (situació/context)', answers:['en'] },
        { sentence:'Cada matí va ___ l\'oficina amb transport públic.', display:'«a» o «en» (destinació/lloc físic)', answers:['a'] },
      ],
      theory:'«Estar en una reunió» (o «en reunió», «en formació») expressa una situació o activitat en curs. «A» introdueix un lloc físic concret o una destinació: «a l\'oficina», «va a la reunió».', example:'Està en una reunió. / Vaig a la reunió. / Treballo a casa.' },
    { id:'b2-prep7', type:'choice', level:'b2', category:'Preposicions',
      question:'Per a quin cas s\'usa «per» (i no «per a»)?',
      text:'La tria entre «per» i «per a» depèn del valor que vols expressar. Tria el cas en què correspon «per» (i no «per a»).',
      options:['Indicar el destinatari d\'un regal','Indicar la causa d\'una acció','Indicar un termini de lliurament'],
      correct:1, variants:[
        { options:['Indicar la causa d\'una acció','Indicar el destinatari d\'un regal','Indicar un termini de lliurament'], correct:0 },
        { options:['Indicar un termini de lliurament','Indicar el destinatari d\'un regal','Indicar la causa d\'una acció'], correct:2 },
      ],
      theory:'«Per» indica causa («ho dic per amor»), mitjà («per correu»), durada («per un mes») i «a través de» («per la finestra»). «Per a» indica destinació, finalitat i termini.', example:'Ho faig per tu (causa: amor). / Ho faig per a tu (destinació: t\'ho dono).' },

    // CONSTRUCCIONS COMPARATIVES
    { id:'b2-cmp1', type:'choice', level:'b2', category:'Construccions comparatives',
      question:'Quina frase expressa igualtat correctament?',
      text:'Per dir que dues coses tenen el mateix grau d\'una qualitat, cal triar bé el quantificador i la paraula que introdueix el segon terme. Tria la frase correcta.',
      options:['Aquesta proposta és tan bona que l\'anterior.','Aquesta proposta és tan bona com l\'anterior.','Aquesta proposta és tant bona com l\'anterior.','Aquesta proposta és más bona que l\'anterior.'],
      correct:1, variants:[
        { options:['Aquesta proposta és tan bona com l\'anterior.','Aquesta proposta és tant bona com l\'anterior.','Aquesta proposta és tan bona que l\'anterior.','Aquesta proposta és más bona que l\'anterior.'], correct:0 },
        { question:'Quina frase expressa igualtat correctament?', options:['El resultat és tan bo que l\'anterior.','El resultat és más bo que l\'anterior.','El resultat és tant bo com l\'anterior.','El resultat és tan bo com l\'anterior.'], correct:3, theory:"Igualtat amb adjectiu o adverbi: «tan + adj./adv. + com». Atenció a la diferència d'una sola lletra: ✓ «tan bo» (sense -t davant adjectiu) ✗ «tant bo». «Tant» només va davant un NOM: «tanta gent», «tants llibres». El segon terme va amb «com», no amb «que». «Más» és castellà." },
      ],
      theory:'Igualtat amb adjectiu o adverbi: «tan + adj./adv. + com». Atenció a la diferència d\'una sola lletra: ✓ «tan bona» (sense -t davant adjectiu) ✗ «tant bona». «Tant» només va davant un NOM: «tanta gent», «tants llibres». El segon terme va amb «com», no amb «que». «Más» és castellà.', example:'✓ Tan bona com l\'anterior. ✗ Tant bona. / «tant» + nom: tanta feina, tants anys.' },
    { id:'b2-cmp2', type:'choice', level:'b2', category:'Construccions comparatives',
      question:'Quina forma comparativa és correcta?',
      text:'Per expressar superioritat, només una de les frases segueix la construcció catalana correcta. Tria-la.',
      options:['Aquest mètode és más eficient que l\'altre.','Aquest mètode és més eficient que l\'altre.','Aquest mètode és major d\'eficient que l\'altre.'],
      correct:1, variants:[
        { options:['Aquest mètode és més eficient que l\'altre.','Aquest mètode és major d\'eficient que l\'altre.','Aquest mètode és más eficient que l\'altre.'], correct:0 },
        { question:'Quina és la construcció comparativa de superioritat correcta?', options:['La nova versió és más clara que l\'anterior.','La nova versió és major de clara que l\'anterior.','La nova versió és més clara que l\'anterior.'], correct:2 },
      ],
      theory:'Superioritat: «més + adj. + que». «Más» és castellà. «Major» és comparatiu irregular de «gran», no aplicable a tots els adjectius.', example:'És més clar que la versió anterior. / Parla més lentament.' },
    { id:'b2-cmp3', type:'choice', level:'b2', category:'Construccions comparatives',
      question:'Quin és el comparatiu irregular de «bo»?',
      text:'Alguns adjectius tenen, a més de la forma regular amb «més», un comparatiu sintètic irregular. Tria el que correspon a «bo».',
      options:['més bo','millor','major'],
      correct:1, variants:[
        { options:['millor','major','més bo'], correct:0 },
        { question:'Quin comparatiu irregular correspon a «dolent»?', text:'Alguns adjectius tenen, a més de la forma regular amb «més», un comparatiu sintètic irregular. Tria el que correspon a «dolent».', options:['més dolent','pitjor','menor'], correct:1, theory:"«Dolent» té un comparatiu irregular: «pitjor», que és el contrari de «millor». «Menor» és el comparatiu de «petit».", example:"Aquesta opció és pitjor que la primera. / Avui fa pitjor temps que ahir." },
      ],
      theory:'«Bo» té un comparatiu irregular: «millor». «Més bo» també existeix, però no és la forma irregular. «Major» és el comparatiu de «gran».', example:'Aquesta opció és millor que la primera. / El millor resultat possible.' },
    { id:'b2-cmp4', type:'fill', level:'b2', category:'Construccions comparatives',
      question:'Completa amb «tant» o «tan»:',
      sentence:'No havia vist mai ___ gent junta en un mateix lloc.',
      display:'quantitatiu «tant» concordat amb el nom (gènere i nombre)', answers:['tanta'],
      variants:[
        { sentence:'No sabia que tenies ___ llibres a casa!', display:'quantitatiu «tant» concordat amb el nom (gènere i nombre)', answers:['tants'] },
        { sentence:'Mai no havia menjat una cosa ___ bona com aquesta.', display:'davant d\'adjectiu: forma invariable, no concorda', answers:['tan'] },
      ],
      theory:'Davant de nom: «tant/tanta/tants/tantes + nom» (concorda en gènere i nombre). Davant d\'adjectiu o adverbi: «tan + adj./adv.».', example:'Tanta gent! / Tants problemes! / Tan aviat! / Tan bé!' },
    { id:'b2-cmp5', type:'choice', level:'b2', category:'Construccions comparatives',
      question:'Quin superlatiu absolut és correcte en registre formal?',
      text:'El superlatiu absolut indica el grau màxim d\'una qualitat. En registre formal, tria la frase que el construeix correctament, sense recórrer a «molt» ni a calcs del castellà.',
      options:['És importantíssim.','És la cosa más important.','És molt millor.'],
      correct:0, variants:[
        { options:['És la cosa más important.','És molt millor.','És importantíssim.'], correct:2 },
        { question:'Tria el superlatiu absolut sintètic correcte per a «clar»:', options:['És la cosa más clara.','És molt millor.','És claríssim.'], correct:2 },
      ],
      theory:'Superlatiu absolut sintètic: adj. + -íssim (registre elevat). «Más» és castellà. «Molt millor» és un comparatiu de superioritat reforçat («millor» ja vol dir «més bo»), no un superlatiu absolut; per al grau màxim de «bo» cal «boníssim» o «molt bo».', example:'Un resultat excel·lentíssim. / Un text claríssim.' },
    { id:'b2-cmp6', type:'reading', level:'b2', category:'Construccions comparatives',
      text:'El nou sistema és menys complex que l\'anterior, però no tan intuïtiu com esperàvem. Tot i que el rendiment és millor, la interfície resulta pitjor pel que fa a l\'ergonomia. En definitiva, cap dels dos és perfecte.',
      question:'Quants tipus de comparació s\'usen al text?',
      options:['Superioritat regular, igualtat i comparatius irregulars','Inferioritat, igualtat i comparatius irregulars','Inferioritat i superioritat regular, sense cap igualtat'],
      correct:1, theory:'«menys complex» (inferioritat), «tan intuïtiu com» (igualtat), «millor» i «pitjor» (comparatius irregulars: incorporen el «més» de bo i dolent). No hi ha cap superioritat regular («més… que»).', example:'Identifica cada estructura comparativa i el seu tipus.' },
    { id:'b2-cmp7', type:'choice', level:'b2', category:'Construccions comparatives',
      question:"Tria l'opció que completa la comparació:",
      text:'El pis és més petit ___ semblava a les fotos.',
      options:['de que','del que','del qual'],
      correct:1,
      variants:[
        { text:'He gastat més diners ___ tenia previstos.', options:['dels que','dels quals','de que'], correct:0, theory:"L'article concorda amb el nom que comparem: més diners → dels que; més feina → de la que." },
        { text:'La pel·lícula és millor ___ deien els diaris.', options:['del qual','de que','del que'], correct:2 },
      ],
      theory:'Si darrere de «més» o «menys» comparem amb una frase que té verb, hi va «del que»: més petit del que semblava. També és correcte «que no»: més petit que no semblava.',
      example:'Fa menys fred del que deien. / Hi ha més gent de la que esperava.' },


    // +1 COMPRENSIÓ LECTORA
    { id:'b2-cl6', type:'reading', level:'b2', category:'Comprensió lectora',
      text:'La situació lingüística dels territoris de parla catalana és complexa. El català és llengua oficial a Catalunya, les Illes Balears i la Comunitat Valenciana, però el seu ús social varia molt segons el context i la generació dels parlants. A Andorra és l\'única llengua oficial.',
      question:'Quina afirmació és correcta segons el text?',
      options:['El català és oficial a tots els territoris on es parla','El català és l\'única llengua oficial d\'Andorra','L\'ús del català és uniforme en tots els territoris'],
      correct:1, theory:'La comprensió lectora requereix distingir el que diu el text del que un pot suposar. L\'única afirmació directament al text és la d\'Andorra.', example:'Llegeix atentament i no afegeixis informació que no hi és.' },
    // +1 CONNECTORS
    { id:'b2-con7', type:'fill', level:'b2', category:'Connectors',
      text:'Quan el resultat d\'una situació contradiu el que esperàvem, hi enllacem les idees amb un connector concessiu o adversatiu.',
      question:'Omple amb el connector adequat:',
      sentence:'Els pronòstics eren pessimistes; ___, els resultats van superar les expectatives.',
      display:'connector concessiu/adversatiu', answers:['tot i així','tanmateix','malgrat tot','no obstant això','no obstant','això no obstant','amb tot','així i tot'],
      variants:[
        { text:'Quan el resultat d\'una situació contradiu el que esperàvem, hi enllacem les idees amb un connector concessiu o adversatiu.', sentence:'Feia molt mal temps; ___, la cursa es va celebrar igualment.', display:'connector concessiu/adversatiu', answers:['tot i així','tanmateix','malgrat tot','no obstant això','no obstant','això no obstant','amb tot','així i tot'] },
        { text:'Quan el resultat d\'una situació contradiu el que esperàvem, hi enllacem les idees amb un connector concessiu o adversatiu.', sentence:'Tenia molt poca experiència; ___, va aconseguir la feina.', display:'connector concessiu/adversatiu', answers:['tot i així','tanmateix','malgrat tot','no obstant això','no obstant','això no obstant','amb tot','així i tot'] },
      ],
      theory:'«Tot i així» i «tanmateix» introdueixen una conclusió inesperada que contradiu allò que la premissa feia esperar.', example:'Era difícil; tot i així, ho van aconseguir.' },
    // +1 SUBJUNTIU
    { id:'b2-sub7', type:'choice', level:'b2', category:'Subjuntiu',
      question:'Quina oració requereix subjuntiu?',
      text:'Segons el verb principal, la subordinada pot exigir subjuntiu o indicatiu. Tria l\'oració que requereix subjuntiu.',
      options:['Crec que vingui demà.','Dubto que vingui demà.','Sé que vingui demà.'],
      correct:1, variants:[
        { options:['Dubto que vingui demà.','Crec que vingui demà.','Sé que vingui demà.'], correct:0 },
        { question:'Quina frase usa correctament el subjuntiu?', options:['Sé que ho sàpiga.','Crec que ho sàpiga.','Nega que ho sàpiga.'], correct:2, theory:'Els verbs de negació, com «negar», regeixen subjuntiu perquè la subordinada no és un fet afirmat: «Nega que ho sàpiga». ✗ «Sé que ho sàpiga»: «saber» porta indicatiu («Sé que ho sap»). ✗ «Crec que ho sàpiga»: «creure» en afirmatiu també porta indicatiu («Crec que ho sap»).' },
      ],
      theory:'Els verbs de dubte, com «dubtar», regeixen subjuntiu perquè la subordinada no és un fet afirmat. ✗ «Crec que vingui»: «creure» en afirmatiu porta indicatiu («Crec que ve»), perquè presenta la subordinada com a probable o real. ✗ «Sé que vingui»: «saber» expressa certesa i porta indicatiu («Sé que ve»). Compte: si es nega «creure», s\'admeten tots dos modes: «No crec que vingui» i «No crec que vindrà».', example:'Dubto que ho sàpiga. / No crec que vingui. / Crec que vindrà. / Sé que vindrà.' },
    // +1 LÈXIC FORMAL
    { id:'b2-lf7', type:'choice', level:'b2', category:'Lèxic formal B2',
      question:'Quina és la forma lèxica més adequada en un correu professional?',
      text:'Un correu professional demana un tractament i un lèxic propis del registre formal. Tria la fórmula més adequada.',
      options:['Et faig saber que la reunió s\'ha cancel·lat.','T\'aviso que la reunió s\'ha cancel·lat.','Li comunico que la reunió ha estat cancel·lada.'],
      correct:2, variants:[
        { options:['Li comunico que la reunió ha estat cancel·lada.','Et faig saber que la reunió s\'ha cancel·lat.','T\'aviso que la reunió s\'ha cancel·lat.'], correct:0 },
        { question:'Quina frase és adequada per a un correu professional formal?', options:['Et faig saber que la sol·licitud ha estat aprovada.','T\'aviso que la sol·licitud ha estat aprovada.','Li comunico que la sol·licitud ha estat aprovada.'], correct:2 },
      ],
      theory:'En registre formal s\'usa el tractament de vostè (li, la, el) i verbs com «comunicar», «informar», «notificar». «Avisar» i «fer saber» pertanyen a registres menys formals.', example:'Li comunico que... / Li faig arribar... / Em plau informar-lo/la que...' },
    // +1 INTERFERÈNCIES
    { id:'b2-int7', type:'choice', level:'b2', category:'Interferències',
      question:'Quina frase és correcta en català?',
      text:'El verb «dependre» exigeix una construcció concreta davant d\'una condició introduïda per «si». Dues de les frases la deformen per influència del castellà. Tria la correcta.',
      options:['Això depèn de si vens o no.','Això depèn de si o no vens.','Això depèn si vens o no.'],
      correct:0, variants:[
        { options:['Això depèn de si o no vens.','Això depèn si vens o no.','Això depèn de si vens o no.'], correct:2 },
        { question:'Tria la frase correcta amb «dependre de si»:', options:['Depèn si fas el treball o no.','Depèn de si fas el treball o no.','Depèn de si o no fas el treball.'], correct:1 },
      ],
      theory:'«Dependre de si» és la construcció catalana correcta. Ometre «de» davant «si» és una interferència del castellà «depende si».', example:'Depèn de si tinc temps. / Dependrà de si aproven el pressupost.' },

    // ORTOGRAFIA B2
    { id:'b2-ort1', type:'choice', level:'b2', category:'Ortografia B2',
      question:'Quina frase és ortogràficament correcta?',
      text:'Els accents diacrítics distingeixen paraules iguals: «sé» (saber) vs «se» (pronom), «més» (quantitat) vs «mes» (mes de l\'any). Cal usar-los sempre que calgui.',
      options:['Se que tens mes temps que jo per acabar la feina.','Sé que tens mes temps que jo per acabar la feina.','Sé que tens més temps que jo per acabar la feina.','Se que tens més temps que jo per acabar la feina.'],
      correct:2, variants:[
        { options:['Sé que tens més temps que jo per acabar la feina.','Se que tens mes temps que jo per acabar la feina.','Sé que tens mes temps que jo per acabar la feina.','Se que tens més temps que jo per acabar la feina.'], correct:0 },
        { question:'Quina frase té els accents diacrítics correctes?', options:['Se que dorms mes hores que jo.','Se que dorms més hores que jo.','Sé que dorms mes hores que jo.','Sé que dorms més hores que jo.'], correct:3 },
      ],
      theory:'«Sé» (1a pers. verb saber) porta accent diacrític per distingir-lo de «se» (pronom reflexiu). «Més» (quantitat/comparatiu) porta accent per distingir-lo de «mes» (unitat de temps).', example:'Sé la resposta (≠ se\'n va). / Vull més temps (≠ el mes de maig).' },

    { id:'b2-ort2', type:'choice', level:'b2', category:'Ortografia B2',
      question:'Quina paraula de la frase conté un error ortogràfic?',
      text:'La baca beu aigua fresca a la font del bosc cada matí.',
      options:['baca','beu','bosc','fresca'],
      correct:0, variants:[
        { options:['beu','baca','bosc','fresca'], correct:1 },
        { options:['beu','fresca','bosc','baca'], correct:3 },
      ],
      theory:'«Vaca» s\'escriu amb v. Grups freqüents amb v per records: animals (vaca, vedell, voltor, vespa); colors (verd, vermell, violeta); verbs habituals (veure, venir, viure, voler, valer, vèncer). En cas de dubte, consulta el DIEC o l\'Optimot.', example:'vaca, vedell, voltor, verd, vermell, veure, venir, viure ↔ beure, blanc, bosc, botiga, brot.' },

    { id:'b2-ort3', type:'choice', level:'b2', category:'Ortografia B2',
      question:'Quin grup de paraules té totes les grafies correctes?',
      text:'El so /s/ sord entre vocals s\'escriu «ss» (possible, classe). Davant a/o/u s\'escriu «ç» (plaça, força). El so /z/ sonor entre vocals s\'escriu «s» (rosa, casa).',
      options:['posible, classe, plaça, rosa','possible, classse, plaça, rosa','possible, classe, plaça, rosa','possible, classe, plassa, rosa'],
      correct:2, variants:[
        { options:['possible, classe, plaça, rosa','posible, classe, plaça, rosa','possible, classse, plaça, rosa','possible, classe, plassa, rosa'], correct:0 },
        { question:'Quin grup de paraules té l\'ortografia completament correcta?', options:['posible, classa, plaça, rosa','possible, classe, plasa, rosa','possible, classse, plaça, rosa','possible, classe, plaça, rosa'], correct:3 },
      ],
      theory:'So /s/ sord entre vocals → ss (possible, classe). So /s/ davant a/o/u → ç (plaça). So /z/ sonor entre vocals → s (rosa). Tres s consecutives no existeixen mai en català.', example:'possible, classe, massa (/s/) / casa, rosa (/z/) / plaça, dolç, força (ç + a/o/u).' },

    { id:'b2-ort4', type:'choice', level:'b2', category:'Ortografia B2',
      question:'Quina opció mostra un ús correcte de la dièresi en totes les paraules?',
      text:'La dièresi (ï, ü) indica que la vocal forma síl·laba per separat i es pronuncia a part. Ara bé, algunes terminacions i sufixos no la porten mai, encara que la pronúncia ho pugui suggerir.',
      options:['veïna, raïm, altruïsme','conduïr, veïna, heroïna','veïna, raïm, heroïna','construïr, distribuïr, fluïr'],
      correct:2, variants:[
        { options:['veïna, raïm, heroïna','veïna, raïm, altruïsme','conduïr, veïna, heroïna','construïr, distribuïr, fluïr'], correct:0 },
        { question:'Quina paraula porta dièresi correctament?', options:['altruïsme','conduïr','construïr','raïm'], correct:3 },
      ],
      theory:'La dièresi marca que la i o la u sona independent de la vocal anterior. EXCEPCIONS (mai dièresi): infinitius -uir/-air (conduir, construir, fluir); sufixos -isme/-ista (altruisme); prefixos anti-, co-, semi-.', example:'veïna, raïm, heroïna, Raül ✓ / conduir, altruisme, antiinflamatori (sense dièresi) ✓.' },

    { id:'b2-ort5', type:'fill', level:'b2', category:'Ortografia B2',
      question:'Omple el buit amb la forma correcta de la preposició:',
      sentence:'Les fotografies ___ estiu que vam fer aquell juliol eren molt boniques.',
      display:'de → d\' (si correspon)',
      answers:["d'"],
      variants:[
        { sentence:'Em va agradar molt el llibre ___ història que em vas recomanar.', display:'de → d\' (si correspon)', answers:["d'"] },
        { text:'Abans d\'apostrofar, fixa\'t en com sona la «i» de «ioga».', sentence:'És professor ___ ioga des de fa molts anys.', display:'de → d\' (només si correspon!)', answers:['de'] },
      ],
      theory:'La preposició «de» s\'apostrofa davant paraula que comença en vocal o h muda: d\'estiu, d\'hivern, d\'una, d\'hora. NO s\'apostrofa davant i o u semiconsonàntiques: de ioga, de Wuhan.', example:'les fotos d\'estiu, una tarda d\'hivern, el gust d\'una victòria.' },

    { id:'b2-ort6', type:'choice', level:'b2', category:'Ortografia B2',
      question:'Quina frase conté un error ortogràfic?',
      text:'Atenció als errors habituals de dièresi: uns mots la porten i d\'altres que semblen demanar-la no la porten mai.',
      options:['El raïm és especialment dolç a la tardor.','La veïna de dalt té una veu molt bonica.','Cal conduïr amb prudència per la carretera.','El pingüí és un ocell que no pot volar.'],
      correct:2, variants:[
        { options:['Cal conduïr amb prudència per la carretera.','El raïm és especialment dolç a la tardor.','El pingüí és un ocell que no pot volar.','La veïna de dalt té una veu molt bonica.'], correct:0 },
        { question:'Quina paraula conté un error d\'ús de dièresi (porta dièresi on no toca)?', options:['raïm','veïna','conduïr','heroïna'], correct:2 },
      ],
      theory:'Els infinitius acabats en -uir no porten dièresi: conduir, construir, produir, destruir. La dièresi (ï) apareix en altres contextos (veïna, raïm) però mai en la terminació -uir d\'un infinitiu.', example:'conduir, construir, produir (sense ï) / veïna, raïm, heroïna (amb ï).' },

    // PRONOMS FEBLES B2
    { id:'b2-pfb1', type:'choice', level:'b2', category:'Pronoms febles B2',
      question:'Quin pronom feble substitueix correctament el complement en cursiva?',
      text:'Has comprat <i>les entrades</i> del concert?',
      options:['la','ho','les','en'],
      correct:2, variants:[
        { options:['les','ho','la','en'], correct:0 },
        { question:'Quin pronom substitueix «els cotxes» com a objecte directe?', text:'Has aparcat <i>els cotxes</i> al garatge?', options:['la','ho','en','els'], correct:3, theory:"El pronom de CD concorda en gènere i nombre amb el nom que substitueix. «Els cotxes» = masculí plural → «els». El/la (sing. def.), els/les (pl. def.), ho (neutre), en (partitiu)." },
      ],
      theory:'El pronom de CD concorda en gènere i nombre amb el nom que substitueix. «Les entrades» = femení plural → «les». El/la (sing. def.), els/les (pl. def.), ho (neutre), en (partitiu).', example:'Has vist el gat? → L\'he vist. / Has llegit les cartes? → Les he llegides.' },

    { id:'b2-pfb2', type:'choice', level:'b2', category:'Pronoms febles B2',
      question:'Quin pronom substitueix el complement indirecte en cursiva?',
      text:'Has donat les gràcies <i>a la professora</i>?',
      options:['la','li','els','ho'],
      correct:1, variants:[
        { options:['li','la','ho','els'], correct:0 },
        { question:'Quin pronom substitueix el CI «a la seva mare» (singular)?', text:'En Pau ha escrit una carta <i>a la seva mare</i>?', options:['la','ho','li','els'], correct:2, theory:"El pronom de CI és «li» (singular) i «els» (plural), independentment del gènere. «A la seva mare» = CI singular → «li». Atenció: «la» és pronom de CD, no de CI." },
      ],
      theory:'El pronom de CI és «li» (singular) i «els» (plural), independentment del gènere. «A la professora» = CI singular → «li». Atenció: «la» és pronom de CD, no de CI.', example:'Has escrit a la Maria? → Li he escrit. / Has trucat als teus pares? → Els he trucat.' },

    { id:'b2-pfb3', type:'choice', level:'b2', category:'Pronoms febles B2',
      question:'Quin pronom completa correctament la frase?',
      text:'A Barcelona ___ viuen moltes famílies nouvingudes.',
      options:['hi','en','ho','li'],
      correct:0, variants:[
        { options:['en','hi','li','ho'], correct:1 },
        { question:'Quin pronom substitueix «de Barcelona» com a complement de procedència?', text:'«Que vens de Barcelona?» «Sí, ___ vinc amb el tren de les nou.»', options:['hi','li','en','ho'], correct:2, theory:"«En» substitueix complements introduïts per «de», com el lloc d'on es ve: «de Barcelona» → «en vinc». «Hi» substitueix un complement de lloc amb «a» o «en»." },
      ],
      theory:'«Hi» substitueix un complement de lloc (a/en + lloc) o un complement de règim verbal amb «a/en». «En» substitueix complements introduïts per «de» o un CD partitiu. «A Barcelona» = lloc → «hi».', example:'Vius a Barcelona? → Hi visc. / Vens de Barcelona? → En vinc. / Confies en ell? → Hi confio.' },

    { id:'b2-pfb4', type:'choice', level:'b2', category:'Pronoms febles B2',
      question:'Quina frase té la posició correcta del pronom feble?',
      text:'En indicatiu, el pronom feble va DAVANT el verb (proclític): «Ho porto». En imperatiu afirmatiu, va DARRERE amb guió (enclític): «Porta-ho». En imperatiu negatiu, torna davant: «No ho portis».',
      options:['Ho digues a la directora ara.','Digues-ho a la directora ara.','Digues ho a la directora ara.','La digues a la directora ara.'],
      correct:1, variants:[
        { options:['Digues-ho a la directora ara.','Ho digues a la directora ara.','La digues a la directora ara.','Digues ho a la directora ara.'], correct:0 },
        { question:'Quina frase té la posició correcta del pronom en imperatiu afirmatiu?', options:['Ho fes ara!','Fes ho ara!','Fes-ho ara!','La fes!'], correct:2 },
      ],
      theory:'En l\'imperatiu afirmatiu, el pronom feble sempre va postposat al verb unit amb guió: Escriu-ho, Porta\'l, Vine-hi. En indicatiu va proclíticament (davant el verb): Ho escric, L\'he portat. En imp. negatiu, torna a ser proclític: No ho escriguis.', example:'Escriu-ho ara! / Porta\'l! / Vine-hi! // No ho escriguis (imp. neg. → davant el verb).' },

    { id:'b2-pfb5', type:'fill', level:'b2', category:'Pronoms febles B2',
      question:'Substitueix el CD (les notes) i el CI (a mi) pel pronom combinat correcte:',
      sentence:'El director m\'ha promès les notes. → El director ___ ha promès.',
      display:'CI de 1a persona + CD femení plural (forma i ordre correctes)',
      answers:['me les'],
      variants:[
        { question:'Substitueix el CD (els documents) i el CI (a tu) pel pronom combinat correcte:', sentence:'T\'enviaré els documents per correu. → ___ enviaré per correu.', display:'CI de 2a persona + CD masculí plural (forma i ordre correctes)', answers:["te'ls"], theory:"Quan es combinen CI i CD, l'ordre és sempre CI + CD: me'l, te'ls, me les, li ho... «A tu» (CI) → te · «els documents» (CD masc. pl.) → els · Combinació: te'ls." },
        { question:'Substitueix el CD (el regal) i el CI (a mi) pel pronom combinat correcte:', sentence:'La meva amiga m\'ha portat el regal. → La meva amiga ___ ha portat.', display:'CI de 1a persona + CD masculí singular (forma i ordre correctes)', answers:["me l'"], theory:"Quan es combinen CI i CD, l'ordre és sempre CI + CD: me'l, te'ls, me les, li ho... «A mi» (CI) → me · «el regal» (CD masc. sing.) → el · Combinació: me'l, que davant de vocal s'escriu «me l'»: «me l'ha portat»." },
      ],
      theory:'Quan es combinen CI i CD, l\'ordre és sempre CI + CD: me\'l, te\'ls, me les, li ho... «A mi» (CI) → me · «les notes» (CD fem. pl.) → les · Combinació: me les.', example:'M\'has donat el regal → Me l\'has donat. / T\'ha explicat la situació → Te l\'ha explicada.' },

    { id:'b2-pfb6', type:'reading', level:'b2', category:'Pronoms febles B2',
      text:'La Júlia havia comprat un regal especial per al seu nebot, però quan en va parlar a la mare del nen, li va dir que el nen ja en tenia un d\'igual. La Júlia ho va trobar molt divertit.',
      question:'A quin element fa referència «en» en la frase «quan en va parlar a la mare»?',
      options:['Al regal, que és el complement de «parlar de»','A la mare del nen, que és el CI de la frase','Al fet de trobar-ho divertit (pronom neutre)','Al nebot, que és el CD de la frase'],
      correct:0, theory:'«En» substitueix un complement introduït per «de» (parlar de + cosa → en va parlar). «Li» → CI singular (a la mare). «Ho» → pronom neutre per a un fet o atribut. «En tenia un» → partitiu (quantitat de regal).', example:'Va parlar del problema → En va parlar. / Vens del treball? → En vinc.' },
    { id:'b2-pfb7', type:'fill', level:'b2', category:'Pronoms febles B2',
      question:'Completa amb els dos pronoms que falten:',
      text:"Un pronom diu què, i l'altre, on o a qui.",
      sentence:"—Quants llibres has portat a l'escola? —___ he portat sis.",
      display:'quantitat + lloc',
      answers:["N'hi"],
      variants:[
        { sentence:'—Em deixes una mica de sal? —Sí, ara ___ porto.', display:'a tu + quantitat', answers:["te'n"], theory:"«Et» + «en» → te'n: et porto sal → te'n porto." },
        { sentence:'—Has posat les claus al calaix? —Sí, ___ he posades fa una estona.', display:'«les claus» + lloc', answers:['les hi'], theory:'«Les» (les claus) + «hi» (al calaix) → les hi.' },
      ],
      theory:"«En» + «hi» → n'hi: he portat sis llibres a l'escola → n'hi he portat sis.",
      example:"Hi ha pa? → N'hi ha. / Et dono diners. → Te'n dono." },
    { id:'b2-pfb8', type:'choice', level:'b2', category:'Pronoms febles B2',
      question:'Tria els pronoms correctes:',
      text:'—Has donat el sobre a la Rita? —Sí, ___ he donat.',
      options:['li ho',"l'ho","l'hi"],
      correct:2,
      variants:[
        { text:'—Has ensenyat les fotos a en Ramon? —Sí, ___ he ensenyades.', options:['les hi','les ho','la hi'], correct:0, theory:'«Les» (les fotos) + «li» (a en Ramon) → les hi. En valencià: li les.' },
        { text:'—Has dit als teus pares que vindràs? —Sí, ___ he dit.', options:['els en','els ho','els li'], correct:1, theory:'«Els» (als pares) + «ho» (que vindràs) → els ho.' },
      ],
      theory:"«El» (el sobre) + «li» (a la Rita) → l'hi. En valencià: li'l, li l'.",
      example:"Dono el llibre a la Rita. → L'hi dono. / Dono la clau a en Pau. → La hi dono." },

    // ── IMPERFET DE SUBJUNTIU I HIPÒTESIS (29/12/2026) ──
    { id:'b2-ih1', type:'fill', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:"Completa amb l'imperfet de subjuntiu:",
      text:'El verb principal és en condicional: el que ve darrere de «que» va en imperfet de subjuntiu.',
      sentence:"M'agradaria que el pis ___ (tenir) més llum.",
      display:'imperfet de subjuntiu, 3a pers. sing. de «tenir»',
      answers:['tingués','tinguera','tengués'],
      accentsEstrictes:['tingués','tengués'],
      formes:{ tinguera:{ etiqueta:'valencià', nota:'«Tinguera» és la forma valenciana, tan acceptable com «tingués».', font:'GEIEC 5.3.3' }, 'tengués':{ etiqueta:'balear', nota:'«Tengués» és la forma balear; la general és «tingués».', font:'GEIEC 5.5.2' } },
      variants:[
        { sentence:"Voldria que el tren ___ (arribar) a l'hora, per una vegada.", display:"imperfet de subjuntiu, 3a pers. sing. d'«arribar»", answers:['arribés','arribara','arribàs'], accentsEstrictes:['arribés'], formes:{ arribara:{ etiqueta:'valencià', nota:'«Arribara» és la forma valenciana, tan acceptable com «arribés».', font:'GEIEC 5.3.3' }, 'arribàs':{ etiqueta:'balear', nota:'«Arribàs» és la forma balear; la general és «arribés».', font:'GEIEC 5.3.2' } } },
        { sentence:'Preferiríem que la reunió ___ (ser) dimarts.', display:'imperfet de subjuntiu, 3a pers. sing. de «ser»', answers:['fos','fora'], accentsEstrictes:[], formes:{ fora:{ etiqueta:'valencià', nota:'«Fora» és la forma valenciana, tan acceptable com «fos».', font:'GEIEC 5.3.3' } } },
      ],
      theory:"Condicional + «que» + imperfet de subjuntiu: m'agradaria que tinguessis temps. Amb el present, en canvi, present de subjuntiu: vull que tinguis temps.",
      example:"M'agradaria que vinguessis. / Voldria que fos més barat." },
    { id:'b2-ih2', type:'choice', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:'Tria la forma correcta:',
      text:'El metge em va recomanar que ___ més aigua.',
      options:['beuré','bevia','begués'],
      correct:2,
      variants:[
        { text:'No volíem que els veïns ens ___ discutir.', options:['sentissin','sentien','sentirien'], correct:0 },
        { text:'Vam esperar que ___ de ploure per sortir.', options:['parava','parés','pararà'], correct:1 },
      ],
      theory:'Si el verb principal és en passat i demana subjuntiu, el segon verb va en imperfet de subjuntiu: em recomana que begui → em va recomanar que begués.',
      example:'Volia que em truquessis. / Em van demanar que esperés.' },
    { id:'b2-ih3', type:'fill', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:"Completa amb l'imperfet de subjuntiu:",
      text:'Compte: aquest verb és irregular.',
      sentence:'La professora volia que jo ___ (dir) la meva opinió.',
      display:'imperfet de subjuntiu, 1a pers. sing. de «dir»',
      answers:['digués','diguera'],
      accentsEstrictes:['digués'],
      formes:{ diguera:{ etiqueta:'valencià', nota:'«Diguera» és la forma valenciana, tan acceptable com «digués».', font:'GEIEC 5.3.3' } },
      variants:[
        { sentence:"Em va saber greu que l'Òscar no ___ (fer) cap foto.", display:'imperfet de subjuntiu, 3a pers. sing. de «fer»', answers:['fes','fera'], accentsEstrictes:[], formes:{ fera:{ etiqueta:'valencià', nota:'«Fera» és la forma valenciana, tan acceptable com «fes».', font:'GEIEC 5.3.3' } } },
        { sentence:"Em va alegrar que ___ (poder, vosaltres) venir a l'estrena.", display:'imperfet de subjuntiu, 2a pers. pl. de «poder»', answers:['poguéssiu','poguéreu'], accentsEstrictes:[], formes:{ 'poguéreu':{ etiqueta:'valencià', nota:'«Poguéreu» és la forma valenciana, tan acceptable com «poguéssiu».', font:'GEIEC 5.3.3' } } },
      ],
      theory:"Molts irregulars porten -gu-: digués, tingués, vingués, pogués, volgués, begués. N'hi ha que no: ser → fos, fer → fes.",
      example:'Volia que vinguéssim tots. / Em va estranyar que no digués res.' },
    { id:'b2-ih4', type:'choice', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:'Tria la forma que completa la hipòtesi:',
      text:'Si ___ més a prop del mar, hi aniríem cada dia.',
      options:['viurem','visquéssim','viuríem'],
      correct:1,
      variants:[
        { text:'Si tu ___ al meu lloc, què faries?', options:['fossis','series','seràs'], correct:0 },
        { text:'Si no ___ tan tard, et convidaria a passar.', options:['seria','serà','fos'], correct:2 },
      ],
      theory:"Per imaginar una situació que no és real: «si» + imperfet de subjuntiu, i l'altra part en condicional. Darrere de «si» no hi va mai el condicional.",
      example:'Si tingués temps, aprendria a cosir. / Què faries si et toqués la loteria?' },
    { id:'b2-ih5', type:'fill', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:'Completa amb el condicional compost:',
      text:'La hipòtesi parla del passat: ja no es pot canviar.',
      sentence:'Si haguéssim reservat taula, no ___ (esperar) tanta estona.',
      display:"condicional compost, 1a pers. pl. d'«esperar»",
      answers:['hauríem esperat'],
      variants:[
        { sentence:'Si no hagués plogut, la festa ___ (ser) al jardí.', display:'condicional compost, 3a pers. sing. de «ser»', answers:['hauria estat','hauria sigut'] },
        { sentence:'Quina llàstima! Si haguessis vingut, ___ (riure) molt.', display:'condicional compost, 2a pers. sing. de «riure»', answers:['hauries rigut'] },
      ],
      theory:"Hipòtesi en el passat: «si» + hagués, haguessis, hagués… + participi, i l'altra part amb hauria, hauries, hauria… + participi.",
      example:"Si m'ho haguessis dit, hauria vingut. / Si ho hagués sabut, no hauria comprat res." },
    { id:'b2-ih6', type:'choice', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:'Què vol dir la frase?',
      text:'Si en Marc hagués estudiat, hauria aprovat.',
      options:['En Marc va estudiar i va aprovar.','En Marc encara pot aprovar.','En Marc no va estudiar i no va aprovar.'],
      correct:2,
      variants:[
        { text:'Si la Neus tingués vacances, aniria a Menorca.', options:['La Neus no té vacances.','La Neus va anar a Menorca.','La Neus té vacances.'], correct:0, theory:"«Si tingués» parla d'una situació d'ara que no és real o que és poc probable." },
        { text:'Si la Neus té vacances, anirà a Menorca.', options:['La Neus no té vacances.','Potser la Neus tindrà vacances.','La Neus ja és a Menorca.'], correct:1, theory:"«Si» + present parla d'una possibilitat real: pot ser que tingui vacances." },
      ],
      theory:"«Si hagués estudiat» parla d'una cosa que no va passar. Per tant, el resultat, «hauria aprovat», tampoc no va passar.",
      example:'Si haguéssim sortit abans, hauríem arribat a temps. (Vam fer tard.)' },
    { id:'b2-ih7', type:'fill', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:"Completa la comparació amb l'imperfet de subjuntiu:",
      text:'«Com si» compara amb una situació imaginària.',
      sentence:'Em parla com si ___ (ser, jo) una criatura.',
      display:'imperfet de subjuntiu, 1a pers. sing. de «ser»',
      answers:['fos','fora'],
      formes:{ fora:{ etiqueta:'valencià', nota:'«Fora» és la forma valenciana, tan acceptable com «fos».', font:'GEIEC 5.3.3' } },
      variants:[
        { sentence:'Va passar pel meu costat com si no em ___ (conèixer).', display:'imperfet de subjuntiu, 3a pers. sing. de «conèixer»', answers:['conegués','coneguera'], accentsEstrictes:['conegués'], formes:{ coneguera:{ etiqueta:'valencià', nota:'«Coneguera» és la forma valenciana, tan acceptable com «conegués».', font:'GEIEC 5.3.3' } } },
        { sentence:'Aquests dos gasten com si ___ (tenir) molts diners.', display:'imperfet de subjuntiu, 3a pers. pl. de «tenir»', answers:['tinguessin','tingueren','tenguessin'], formes:{ tingueren:{ etiqueta:'valencià', nota:'«Tingueren» és la forma valenciana, tan acceptable com «tinguessin».', font:'GEIEC 5.3.3' }, tenguessin:{ etiqueta:'balear', nota:'«Tenguessin» és la forma balear; la general és «tinguessin».', font:'GEIEC 5.5.2' } } },
      ],
      theory:'Darrere de «com si», imperfet de subjuntiu, encara que el verb principal sigui en present: parla com si ho sabés tot.',
      example:'Menges com si no haguessis esmorzat. / Riu com si fos petit.' },
    { id:'b2-ih8', type:'choice', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:'Present o imperfet de subjuntiu? Mira el verb principal:',
      text:'Cal que la Nora ___ abans de les vuit.',
      options:['arriba','arribi','arribés'],
      correct:1,
      variants:[
        { text:'Caldria que la Nora ___ abans de les vuit.', options:['arriba','arribarà','arribés'], correct:2 },
        { text:'Em van demanar que ___ la data de naixement.', options:['escrivís','escriuré','escrivia'], correct:0 },
      ],
      theory:'Principal en present o futur → present de subjuntiu: cal que arribi. Principal en condicional o en passat → imperfet de subjuntiu: caldria que arribés, calia que arribés.',
      example:'Vull que ho provis. / Voldria que ho provessis.' },
    { id:'b2-ih9', type:'reorder', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:'Ordena les parts per formar una frase correcta:',
      text:'És una queixa expressada amb educació.',
      parts:['que el veí','no posés la música',"M'agradaria",'tan alta.'],
      correct:[2,0,1,3],
      theory:"«M'agradaria que» + imperfet de subjuntiu serveix per demanar una cosa amb més delicadesa que «vull que».",
      example:"M'agradaria que em fessis un favor." },
    { id:'b2-ih10', type:'reading', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      text:"L'any passat em van oferir una feina a Girona. La meva germana em va aconsellar que l'acceptés; en Raül, en canvi, tenia por que me n'anés. Al final vaig dir que no. Si hagués dit que sí, ara guanyaria més, però hauria hagut de deixar el pis i els amics. De tant en tant penso què hauria passat si hagués estat més valenta. Ara bé, si algú em tornés a fer la mateixa oferta, respondria igual.",
      question:'Què va fer amb la feina de Girona?',
      options:['La va acceptar.','La va rebutjar.',"Encara s'ho pensa."],
      correct:1,
      variants:[
        { question:'Què faria si li tornessin a oferir la feina?', options:['Tornaria a dir que no.',"Aquesta vegada l'acceptaria.",'Ho consultaria amb la germana.'], correct:0, theory:"Ho diu l'última frase: «respondria igual». I la primera vegada va dir que no." },
      ],
      theory:'«Si hagués dit que sí» és una hipòtesi en el passat: vol dir que va dir que no.',
      example:'Si hagués acceptat, ara viuria a Girona. (No va acceptar.)' },
    { id:'b2-ih11', type:'fill', level:'b2', category:'Imperfet de subjuntiu i hipòtesis',
      question:'Completa amb el perfet de subjuntiu:',
      text:"Parlem ara d'una cosa que ja ha passat, o que encara no ha passat.",
      sentence:'És estrany que no ___ (trucar, ells) encara.',
      display:'perfet de subjuntiu, 3a pers. pl. de «trucar»',
      answers:['hagin trucat','hagen trucat'],
      formes:{ 'hagen trucat':{ etiqueta:'valencià', nota:'«Hagen trucat» és la forma valenciana, tan acceptable com «hagin trucat».', font:'GEIEC 5.5.1' } },
      variants:[
        { sentence:'Em sap greu que ___ (perdre, tu) el tren per culpa meva.', display:'perfet de subjuntiu, 2a pers. sing. de «perdre»', answers:['hagis perdut','hages perdut'], formes:{ 'hages perdut':{ etiqueta:'valencià', nota:'«Hages perdut» és la forma valenciana, tan acceptable com «hagis perdut».', font:'GEIEC 5.5.1' } } },
        { sentence:'No crec que la Clara ja ___ (sortir) de la feina.', display:'perfet de subjuntiu, 3a pers. sing. de «sortir»', answers:['hagi sortit','haja sortit'], formes:{ 'haja sortit':{ etiqueta:'valencià', nota:'«Haja sortit» és la forma valenciana, tan acceptable com «hagi sortit».', font:'GEIEC 5.5.1' } } },
      ],
      theory:'Perfet de subjuntiu: hagi, hagis, hagi, hàgim, hàgiu, hagin + participi. És el subjuntiu de «ha trucat»: ja han trucat → és estrany que ja hagin trucat.',
      example:"M'alegro que hagis vingut. / Espero que hàgiu dormit bé." },

    // ── RELATIUS I PREPOSICIONS (29/12/2026) ──
    { id:'b2-rp1', type:'choice', level:'b2', category:'Relatius i preposicions',
      question:"Tria l'opció adequada en un text formal:",
      text:'Aquest és el company ___ et vaig parlar.',
      options:['de qui','que','del que'],
      correct:0,
      variants:[
        { text:"No trobo l'eina amb ___ vam muntar el moble.", options:['qui','que','la qual'], correct:2 },
        { text:'La raó ___ va plegar és un misteri.', options:['per la que','per la qual','que'], correct:1 },
      ],
      theory:"Amb preposició: «qui» o «el qual» per a persones; «què» o «el qual» per a coses. «El que», «la que» darrere d'una preposició s'eviten en els textos formals.",
      example:'La noia amb qui parles és la Mireia. / El motiu pel qual escric és aquest.' },
    { id:'b2-rp2', type:'fill', level:'b2', category:'Relatius i preposicions',
      question:'Completa amb «el qual», «la qual», «els quals» o «les quals»:',
      text:'Darrere de preposicions com «davant», «segons» o «contra» hi va «el qual», que concorda amb el nom que hi ha abans.',
      sentence:'Han publicat els criteris segons ___ es donaran els ajuts.',
      display:'relatiu, concordat amb «criteris»',
      answers:['els quals'],
      variants:[
        { sentence:'És una malaltia contra ___ encara no hi ha vacuna.', display:'relatiu, concordat amb «malaltia»', answers:['la qual'] },
        { sentence:'Són unes normes sense ___ el club no funcionaria.', display:'relatiu, concordat amb «normes»', answers:['les quals'] },
      ],
      theory:'el qual (masculí singular), la qual (femení singular), els quals (masculí plural), les quals (femení plural).',
      example:'La porta davant la qual vam esperar era tancada.' },
    { id:'b2-rp3', type:'choice', level:'b2', category:'Relatius i preposicions',
      question:'Tria el relatiu correcte:',
      text:'Les dades de ___ disposem són incompletes.',
      options:['que','què','qui'],
      correct:1,
      variants:[
        { text:'Les eines amb ___ treballen són molt antigues.', options:['què','qui','que'], correct:0 },
        { text:'Les dades ___ hem rebut són incompletes.', options:['què','qui','que'], correct:2, theory:'Aquí no hi ha cap preposició al davant: «que», sense accent.' },
      ],
      theory:'Darrere de «a», «de», «en» i «amb», per a coses: «què», amb accent. Sense preposició: «que», sense accent.',
      example:'El llibre de què parlem. / El llibre que llegim.' },
    { id:'b2-rp4', type:'choice', level:'b2', category:'Relatius i preposicions',
      question:"Tria l'opció adequada per reprendre tota la frase:",
      text:'Va arribar una hora tard, ___ va molestar tothom.',
      options:['lo qual','la qual cosa','el qual'],
      correct:1,
      variants:[
        { text:'Ens han abaixat el lloguer, ___ ens ha alegrat molt.', options:['cosa que','lo que','la qual'], correct:0 },
        { text:'No contesta els missatges, ___ em fa patir.', options:['el qual','lo qual','cosa que'], correct:2 },
      ],
      theory:'Per referir-nos a tot el que acabem de dir: «cosa que» o «la qual cosa». «Lo qual» no és correcte.',
      example:'Ha aprovat, cosa que ens alegra. / Plovia, la qual cosa ens va obligar a tornar.' },
    { id:'b2-rp5', type:'choice', level:'b2', category:'Relatius i preposicions',
      question:"Tria l'opció adequada en un text formal:",
      text:'Estic convençuda ___ ho faran bé.',
      options:['de que','que','en que'],
      correct:1,
      variants:[
        { text:'Ens hem acostumat ___ el bus faci tard.', options:['a que','de que','que'], correct:2 },
        { text:"M'he oblidat ___ avui era festa.", options:['que','de que','en que'], correct:0 },
      ],
      theory:'Davant de la conjunció «que», les preposicions «a», «de», «en» i «amb» cauen: convençuda del resultat → convençuda que ho faran bé.',
      example:'Confio en tu. → Confio que vindràs. / Em vaig adonar que plovia.' },
    { id:'b2-rp6', type:'choice', level:'b2', category:'Relatius i preposicions',
      question:'Hi va preposició? Mira què ve darrere del buit:',
      text:"S'han adonat ___ l'error.",
      options:['que','de','en'],
      correct:1,
      variants:[
        { text:"S'han adonat ___ faltava una signatura.", options:['de que','a que','que'], correct:2 },
        { text:'Insisteixen ___ paguem avui mateix.', options:['que','en que','amb que'], correct:0 },
      ],
      theory:"Davant d'un nom, la preposició hi és: adonar-se de l'error, insistir en el pagament. Davant de «que», cau: adonar-se que faltava, insistir que paguem.",
      example:'Es queixa del soroll. / Es queixa que hi ha soroll.' },
    { id:'b2-rp7', type:'fill', level:'b2', category:'Relatius i preposicions',
      question:'Transforma la frase. Què hi va, al buit?',
      text:"Fixa't si el que ve darrere és «que» o «si».",
      sentence:"Tinc por d'una tempesta. → Tinc por ___ hi hagi una tempesta.",
      display:'una paraula',
      answers:['que'],
      variants:[
        { sentence:'Tot depèn del temps. → Tot depèn ___ si fa bon temps.', display:'una paraula', answers:['de'], theory:'Davant de «si», la preposició no cau: depèn de si fa bon temps.' },
        { sentence:'Estem contents de la teva visita. → Estem contents ___ ens visitis.', display:'una paraula', answers:['que'] },
      ],
      theory:"La preposició «de» cau davant de «que»: por d'una tempesta, però por que hi hagi una tempesta.",
      example:'Tinc ganes de festa. → Tinc ganes que sigui festa.' },
    { id:'b2-rp8', type:'reorder', level:'b2', category:'Relatius i preposicions',
      question:'Ordena les parts per formar una frase correcta:',
      text:'La preposició va davant del relatiu.',
      parts:['amb la qual','Aquesta és','vaig viatjar a Roma.',"l'amiga"],
      correct:[1,3,0,2],
      theory:"«La qual» concorda amb «l'amiga». També seria correcte «amb qui», perquè és una persona.",
      example:'Aquests són els veïns amb els quals sopem.' },
    { id:'b2-rp9', type:'reading', level:'b2', category:'Relatius i preposicions',
      text:"Benvolguts veïns,\nAl març començaran les obres de la teulada, que duraran un mes i mig. L'empresa amb la qual hem signat el contracte ens ha assegurat que no treballarà als vespres. Som conscients que les obres us causaran molèsties, sobretot als qui treballeu des de casa. Per això hem demanat que els divendres no es faci soroll. Confiem que ho entendreu.\nLa persona a qui us podeu adreçar és la Montse, del segon primera.",
      question:'A qui afectaran més les obres?',
      options:['A la Montse, del segon',"A l'empresa que fa les obres",'Als qui treballen al pis'],
      correct:2,
      variants:[
        { question:'En què confien els qui escriuen la nota?', options:['En la comprensió dels veïns','En una teulada més segura',"En l'ajuda de la Montse"], correct:0, theory:'«Confiem que ho entendreu»: davant de «que», la preposició «en» ha caigut.' },
      ],
      theory:'La nota ho diu: «us causaran molèsties, sobretot als qui treballeu des de casa».',
      example:'Els qui viviu lluny podeu sortir abans.' },
  ],

  c1: [
    // SUBJUNTIU AVANÇAT
    { id:'c1-sa1', type:'choice', level:'c1', category:'Subjuntiu avançat',
      question:'Tria la forma correcta per a una condició hipotètica irreal en el present:',
      text:'Si jo ___ al govern, canviaria moltes coses urgentment.',
      options:['soc','fos','sigui','havia estat'],
      correct:1, variants:[
        { options:['fos','soc','havia estat','sigui'], correct:0 },
        { question:'Tria la forma correcta per a: «Si jo ___ més jove, viatjaria arreu del món»:', text:'', options:['soc','sigui','havia estat','fos'], correct:3 },
      ],
      theory:'Condicionals hipotètiques irreals: si + imperfet de subjuntiu + condicional simple.', example:'Si tingués més temps, aprendria japonès.' },
    { id:'c1-sa2', type:'choice', level:'c1', category:'Subjuntiu avançat',
      question:'Tria la forma correcta per a una condicional irreal en el passat:',
      text:'Si ___ estudiat més, hauria aprovat l\'examen sense problemes.',
      options:['havia','hagués','hauria','hagi'],
      correct:1, variants:[
        { options:['hagués','havia','hagi','hauria'], correct:0 },
        { options:['hauria','hagi','havia','hagués'], correct:3 },
      ],
      theory:'Condicionals irreals en el passat: si + plusquamperfet de subjuntiu (hagués + participi) + condicional compost.', example:'Si hagués vingut a temps, hauria pogut saludar-te.' },
    { id:'c1-sa3', type:'fill', level:'c1', category:'Subjuntiu avançat',
      question:'Completa la frase temporal de futur amb la forma verbal correcta:',
      sentence:'Enviarem la proposta definitiva quan ___ totes les esmenes incorporades.',
      display:'tenir (present de subjuntiu)', answers:['tinguem','tingui','tinga'],
      formes:{ 'tinga':{ etiqueta:'valencià', nota:"«Tinga» és el present de subjuntiu valencià, tan acceptable com «tingui».", font:'GEIEC quadre 211' } },
      variants:[
        { sentence:'Us comunicarem la resolució tan bon punt el comitè ___ una decisió.', display:'prendre (3a pers. sing. present subj.)', answers:['prengui','prenga'],
          formes:{ 'prenga':{ etiqueta:'valencià', nota:"«Prenga» és el present de subjuntiu valencià, tan acceptable com «prengui».", font:'GEIEC quadre 210' } } },
        { sentence:'Procedirem a la signatura del contracte una vegada ___ revisades totes les clàusules.', display:'estar (3a pers. pl. present subj.)', answers:['estiguin','estiguen'], formes:{ 'estiguen':{ etiqueta:'valencià', nota:"«Estiguen» és el present de subjuntiu valencià, tan acceptable com «estiguin».", font:'GEIEC 5.3.3' } } },
      ],
      theory:"En les temporals referides al futur (amb «quan», «tan bon punt», «una vegada»...), el més habitual és el present de subjuntiu: «quan + subj.». El futur d'indicatiu també s'admet («quan tindrem»), però avui és menys habitual.", example:'Ho faré quan tingui temps. / Sortirem quan acabi la reunió.' },
    { id:'c1-sa4', type:'choice', level:'c1', category:'Subjuntiu avançat',
      question:'Quina frase usa el subjuntiu correctament en una oració relativa?',
      text:'En les oracions de relatiu, el subjuntiu indica que l\'antecedent és indefinit o inexistent (no se sap si existeix): «Necessito un pis que tingui terrassa». L\'indicatiu indica que l\'antecedent és conegut: «Tinc un pis que té terrassa».',
      options:['Tinc un col·laborador que sàpiga moltes llengües.','Busco un col·laborador que sàpiga moltes llengües.','Conec un col·laborador que sàpiga moltes llengües.'],
      correct:1, variants:[
        { options:['Busco un col·laborador que sàpiga moltes llengües.','Tinc un col·laborador que sàpiga moltes llengües.','Conec un col·laborador que sàpiga moltes llengües.'], correct:0 },
        { question:'Quina frase usa el subjuntiu correctament en una oració de relatiu?', options:['Conec una persona que parli xinès.','Busco algú que sàpiga programar.','Tinc un amic que sàpiga cuinar molt bé.'], correct:1 },
      ],
      theory:'Quan l\'antecedent del relatiu és indefinit (no se sap si existeix), el verb de la subordinada va en subjuntiu.', example:'Busco algú que parli japonès. (subj.) / Conec algú que parla japonès. (ind.)' },
    { id:'c1-sa5', type:'fill', level:'c1', category:'Subjuntiu avançat',
      question:'Completa amb la forma de subjuntiu correcta per a un desig hipotètic:',
      text:'«Tant de bo» expressa un desig. Amb imperfet de subjuntiu, el desig es presenta com a difícil o impossible («Tant de bo pogués volar!»); amb present, com a possible.',
      sentence:'Tant de bo ___ possible que tothom visqués en pau!',
      display:'ser (imperfet subj. 3a pers. sing.)', answers:['fos','fora'],
      formes:{ 'fora':{ etiqueta:'valencià', nota:"«Fora» és l'imperfet de subjuntiu valencià, d'ús en tots els registres; la forma general és «fos».", font:'GEIEC 5.3.3, quadre 211' } },
      variants:[
        { text:'«Tant de bo» expressa un desig; l\'imperfet de subjuntiu el presenta com a difícil o molt improbable.', sentence:'Tant de bo ___ tornar enrere i esmenar aquell error!', display:'poder (imperfet subj. 1a pers. sing.)', answers:['pogués','poguera'],
          formes:{ 'poguera':{ etiqueta:'valencià', nota:"«Poguera» és l'imperfet de subjuntiu valencià, d'ús en tots els registres; la forma general és «pogués».", font:'GEIEC 5.3.3, quadre 211' } }, accentsEstrictes:['pogués'] },
        { text:'«Tant de bo» expressa un desig; l\'imperfet de subjuntiu el presenta com a difícil o molt improbable.', sentence:'Tant de bo ___ tu aquí per veure-ho amb els teus propis ulls!', display:'estar (imperfet subj. 2a pers. sing.)', answers:['estiguessis','estigueres'],
          formes:{ 'estigueres':{ etiqueta:'valencià', nota:"«Estigueres» és l'imperfet de subjuntiu valencià, d'ús en tots els registres; la forma general és «estiguessis».", font:'GEIEC 5.3.3' } } },
      ],
      theory:'«Tant de bo» amb imperfet de subjuntiu: desig difícil o impossible. Amb present: desig possible.', example:'Tant de bo pugui venir! (possible) / Tant de bo pogués volar! (impossible)' },
    { id:'c1-sa6', type:'choice', level:'c1', category:'Subjuntiu avançat',
      question:'Quin connector concessiu completa correctament aquesta frase formal?',
      text:'___ els resultats siguin positius, cal continuar vigilant l\'evolució.',
      options:['Atès que','Per bé que','Ja que','Per tant'],
      correct:1, variants:[
        { options:['Per bé que','Atès que','Per tant','Ja que'], correct:0 },
        { question:'Quin connector concessiu completa correctament: «___ el pressupost sigui limitat, el projecte és viable»?', text:'', options:['Ja que','Atès que','Per tant','Per bé que'], correct:3 },
      ],
      theory:"«Per bé que» és un connector concessiu que admet tant el subjuntiu com l'indicatiu. «Atès que» i «Ja que» són causals (+ indicatiu) i «Per tant» és consecutiu.", example:'Per bé que els indicadors millorin, no hem de relaxar la vigilància.' },

    // CONNECTORS CONCESSIUS
    { id:'c1-cc1', type:'fill', level:'c1', category:'Connectors concessius',
      question:'Omple amb el connector concessiu adequat davant un sintagma nominal:',
      sentence:'___ les dificultats tècniques considerables, l\'equip va assolir tots els objectius.',
      display:'connector concessiu + sintagma nominal (sense verb conjugat)',
      answers:['malgrat','tot i'],
      variants:[
        { sentence:'___ la manca de pressupost, el projecte va arribar a bon port.', display:'connector concessiu + sintagma nominal (sense verb conjugat)', answers:['malgrat','tot i'] },
        { question:'Omple amb el connector concessiu adequat davant un infinitiu:', sentence:'___ saber que era arriscat, va decidir tirar endavant la idea.', display:'connector concessiu + infinitiu (sense verb conjugat)', answers:['tot i','malgrat'] },
      ],
      theory:'«Malgrat» i «tot i» van seguits de nom, pronom o infinitiu. «Malgrat que» i «tot i que» van seguits de verb conjugat.', example:'Malgrat la pluja, vam sortir. / Tot i ploure, vam sortir.' },
    { id:'c1-cc2', type:'choice', level:'c1', category:'Connectors concessius',
      question:'Quin connector concessiu va obligatòriament amb subjuntiu?',
      text:'Els connectors concessius expressen un obstacle que no impedeix la conclusió principal. Alguns van sempre amb indicatiu (si bé), d\'altres sempre amb subjuntiu, i alguns admeten els dos modes.',
      options:['si bé','ni que','tot i que','malgrat que'],
      correct:1, variants:[
        { options:['ni que','si bé','malgrat que','tot i que'], correct:0 },
        { options:['tot i que','malgrat que','si bé','ni que'], correct:3 },
      ],
      theory:"«Ni que» introdueix una concessió no factual (una hipòtesi), i per això va sempre amb subjuntiu: «No li diré res, ni que m'ho demani». «Si bé» fa el contrari: només introdueix fets, en indicatiu. «Tot i que» i «malgrat que» admeten tots dos modes, com també «per bé que».", example:"Ni que m'ho demanis de genolls, no hi aniré." },
    { id:'c1-cc3', type:'fill', level:'c1', category:'Connectors concessius',
      question:'Omple amb el connector concessiu que només admet indicatiu:',
      sentence:'___ les mesures adoptades han estat insuficients, representen un primer pas en la bona direcció.',
      display:'connector concessiu',
      answers:['si bé'],
      variants:[
        { sentence:'___ el creixement econòmic s\'ha desaccelerat, els indicadors d\'ocupació es mantenen estables.', display:'connector concessiu', answers:['si bé'], accentsEstrictes:['bé'] },
        { sentence:'___ la proposta ha rebut crítiques, compta amb un suport parlamentari majoritari.', display:'connector concessiu', answers:['si bé'], accentsEstrictes:['bé'] },
      ],
      theory:'«Si bé» només introdueix fets: va amb indicatiu o sense verb («si bé amb una mica de retard»). «Encara que», «tot i que», «malgrat que» i «per bé que» admeten tots dos modes; «ni que», només el subjuntiu.', example:'Si bé els resultats milloren, la situació continua sent preocupant.', accentsEstrictes:['bé'] },
    { id:'c1-cc4', type:'reorder', level:'c1', category:'Connectors concessius',
      text:'Una bona frase concessiva situa el contrast i el resultat en l\'ordre adequat perquè el missatge flueixi.',
      question:'Ordena per formar una frase concessiva ben construïda:',
      parts:['el projecte va ser un èxit notable','malgrat les nombroses dificultats inicials','i va superar totes les expectatives del comitè'],
      correct:[1,0,2], theory:'Estructura: connector concessiu + obstacle → acció principal + resultat positiu malgrat tot.', example:'Malgrat les dificultats → el projecte va ser un èxit → i va superar les expectatives.' },
    { id:'c1-cc5', type:'reading', level:'c1', category:'Connectors concessius',
      text:'Tot i que el cost inicial de les energies renovables era elevat, la seva implantació s\'ha accelerat. Per bé que alguns sectors continuïn resistint-se a la transició, les dades indiquen que el punt de no retorn ja s\'ha superat. Malgrat tot, la velocitat del canvi continua sent insuficient.',
      question:'Quina funció comparteixen «tot i que», «per bé que» i «malgrat tot» en el text?',
      options:['Introduir les causes que expliquen la situació que es descriu','Expressar obstacles que no impedeixen el resultat principal','Marcar l\'ordre cronològic dels fets que s\'hi descriuen'],
      correct:1, theory:'Els tres connectors són concessius: introdueixen un obstacle que no impedeix la conclusió principal.', example:'Tot i que [obstacle]... [la situació continua].' },
    { id:'c1-cc6', type:'choice', level:'c1', category:'Connectors concessius',
      question:'En quina frase s\'usa incorrectament un connector concessiu?',
      text:"Els connectors concessius poden anar amb un nom («malgrat la pluja»), amb un infinitiu («tot i ploure») o, amb «que», amb un verb conjugat («malgrat que plovia»).",
      options:['Malgrat la crisi econòmica, l\'empresa va créixer força.','Tot i ploure molt tota la tarda, van sortir a caminar.','A pesar de que és un bon professional, no el contractaran.'],
      correct:2, variants:[
        { options:['A pesar de que és un bon professional, no el contractaran.','Malgrat la crisi econòmica, l\'empresa va créixer força.','Tot i ploure molt tota la tarda, van sortir a caminar.'], correct:0 },
        { text:"Els connectors concessius presenten un obstacle que no impedeix la conclusió. N'hi ha que admeten fets i hipòtesis, i n'hi ha que només admeten fets.", options:['Per bé que plou, sortirem igualment.','Tot i que plovia molt, vam sortir a caminar per la muntanya.','Si bé plogués demà, sortiríem igualment.'], correct:2, theory:"«Si bé» només introdueix fets reals, en indicatiu: «Si bé plovia, vam sortir». Per a una hipòtesi («si plogués demà») cal un altre connector: «Encara que plogués demà, sortiríem». «Per bé que» admet l'indicatiu («Per bé que plou») i el subjuntiu, i «tot i que plovia» també és correcte." },
      ],
      theory:"Davant de la conjunció «que», la preposició «de» cau: «a pesar que», no «a pesar de que». «Malgrat» amb un nom i «tot i» amb un infinitiu són correctes.", example:"A pesar que era tard, van sortir a caminar." },

    // LÈXIC FORMAL C1
    { id:'c1-lf1', type:'fill', level:'c1', category:'Lèxic formal',
      question:'Omple amb el verb formal precís adequat:',
      sentence:'Va ___ nombroses iniciatives rellevants per al conjunt del país.',
      display:'verb formal precís (en lloc de «va fer»)',
      answers:['dur a terme','impulsar','executar','implementar'],
      theory:'Al C1 cal substituir verbs genèrics («fer», «dir», «tenir») per alternatives precises: dur a terme, impulsar, implementar, constatar, evidenciar.', example:'Va dur a terme les reformes. / Va impulsar nous projectes. / Va implementar les mesures.' },
    { id:'c1-lf2', type:'fill', level:'c1', category:'Lèxic formal',
      text:'En l\'escriptura acadèmica, el subjecte genèric «la gent» se substitueix per fonts epistèmiques precises.',
      question:'Omple amb la font epistèmica formal adequada:',
      sentence:'___ constaten que el canvi climàtic constitueix una problemàtica d\'escala global.',
      display:'font epistèmica formal (en lloc de «la gent»)',
      answers:['Diverses evidències científiques','Els estudis disponibles','Les recerques recents','Nombrosos estudis','Els estudis','Les evidències científiques','Les investigacions','Les recerques'],
      theory:'En registre acadèmic: «la gent» → font específica (estudis, evidències, investigacions). El verb també canvia: «dir» → constatar / evidenciar / demostrar.', example:'Les evidències científiques constaten... / Els estudis disponibles indiquen... / La recerca recent demostra...' },
    { id:'c1-lf3', type:'fill', level:'c1', category:'Lèxic formal',
      question:'Omple amb la nominalització correcta del verb indicat:',
      sentence:'___ de les dades ha posat de manifest irregularitats significatives en la gestió.',
      display:'nominalització d\'«analitzar» (amb l\'article adequat)',
      answers:["L'anàlisi","La tasca d'anàlisi"],
      variants:[
        { sentence:'___ del nou protocol ha millorat substancialment l\'eficiència del servei.', display:'nominalització d\'«implementar» (amb l\'article adequat)', answers:["La implementació","La implantació","L'aplicació"] },
        { sentence:'___ de les conclusions tindrà lloc la setmana vinent davant el comitè.', display:'nominalització de «presentar» (amb l\'article adequat)', answers:["La presentació","L'exposició"] },
      ],
      theory:'La nominalització (verb → nom) és una marca de registre acadèmic: analitzar → anàlisi. Atenció: «anàlisi» és femení, però l\'article s\'apostrofa perquè comença per vocal àtona: l\'anàlisi (com l\'aula, l\'hora). Concordança en femení: l\'anàlisi detallada, l\'anàlisi realitzada.', example:'L\'anàlisi de les dades ha evidenciat... / La implementació del projecte...' },
    { id:'c1-lf4', type:'choice', level:'c1', category:'Lèxic formal',
      question:'Quina paraula encaixa millor en el context acadèmic?',
      text:'L\'estudi ___ l\'existència d\'una correlació directa entre les dues variables.',
      options:['diu','constata','explica','comenta'],
      correct:1, variants:[
        { options:['constata','diu','comenta','explica'], correct:0 },
        { question:'Quin verb acadèmic encaixa millor: «La investigació ___ l\'existència d\'un patró sistemàtic»?', text:'', options:['comenta','diu','evidencia','explica'], correct:2 },
      ],
      theory:'«Constatar» és un verb epistèmic que expressa que quelcom ha quedat verificat empíricament. Molt freqüent en textos científics.', example:'L\'estudi constata / evidencia / posa de manifest / demostra...' },
    { id:'c1-lf6', type:'fill', level:'c1', category:'Lèxic formal',
      question:'Omple amb l\'expressió d\'obligació impersonal formal:',
      sentence:'___ que les administracions competents implementin mesures concretes per fer front a la problemàtica.',
      display:'expressió d\'obligació impersonal formal',
      answers:['S\'imposa','Cal','Resulta imprescindible','És necessari'],
      theory:'En informes institucionals, l\'obligació impersonal s\'expressa amb «s\'imposa que», «cal que», «resulta imprescindible que» + subjuntiu. Eviten el subjecte «el govern» i aporten objectivitat.', example:'S\'imposa que les institucions actuïn. / Cal que s\'adoptin mesures urgents.', accentsEstrictes:['és'] },

    // ARGUMENTACIÓ
    { id:'c1-arg1', type:'reorder', level:'c1', category:'Argumentació',
      text:'Un argument acadèmic segueix una progressió lògica: afirmació, matís, exemple i conclusió. Fixa\'t en els connectors per trobar l\'ordre.',
      question:'Ordena per construir un argument acadèmic ben estructurat:',
      parts:['Tot i això, alguns experts qüestionen l\'eficàcia real d\'aquestes polítiques.','Les mesures de reducció d\'emissions han demostrat resultats positius en diverses metròpolis.','Per consegüent, cal un enfocament holístic que combini diverses estratègies complementàries.','Concretament, argumenten que sense canvis en el model de consum, l\'impacte és limitat.'],
      correct:[1,0,3,2], theory:'Estructura: tesi → contraargument → matís → conclusió integradora.', example:'Afirmació → Objecció («tot i això») → Matís → Conclusió («per consegüent»).' },
    { id:'c1-arg3', type:'reading', level:'c1', category:'Argumentació',
      text:'Alguns defensors de la intel·ligència artificial sostenen que aquesta tecnologia resoldrà els grans problemes de la humanitat. Ara bé, cal matisar que les eines tecnològiques no actuen de manera autònoma: la seva eficàcia depèn de les decisions humanes. Per consegüent, el debat no hauria de centrar-se en la tecnologia, sinó en la responsabilitat dels seus creadors.',
      question:'Quina estratègia argumentativa usa l\'autor?',
      options:['Defensa la IA i n\'enumera els avantatges sense matisos','Recull una tesi, la matisa i desplaça el debat cap als creadors','Refuta del tot la idea que la IA pugui resoldre cap problema'],
      correct:1, theory:'L\'autor usa l\'estratègia de «sí, però»: reconeix la posició contrària, la matisa i redirigeix la conclusió.', example:'Reconèixer → Matisar («Ara bé») → Concloure diferent («Per consegüent»).' },
    { id:'c1-arg4', type:'choice', level:'c1', category:'Argumentació',
      question:'Quina expressió serveix per introduir una tesi en un text acadèmic?',
      text:'En un text acadèmic, la tesi s\'introdueix amb expressions impersonals i objectives que eviten el «jo».',
      options:['Jo diria que les mesures adoptades no han estat gaire encertades.','Es fa palès que les mesures adoptades han estat insuficients.','La veritat és que les mesures adoptades han estat bastant fluixes.'],
      correct:1, variants:[
        { options:['Es fa palès que les mesures adoptades han estat insuficients.','Jo diria que les mesures adoptades no han estat gaire encertades.','La veritat és que les mesures adoptades han estat bastant fluixes.'], correct:0 },
        { question:'Quina expressió introdueix una tesi en registre acadèmic?', options:['La veritat és que cal un enfocament una mica diferent.','Les evidències indiquen que cal un enfocament diferent.','Jo penso que la situació és greu i cal canviar d\'enfocament.'], correct:1 },
      ],
      theory:'En registre acadèmic, la tesi s\'introdueix amb expressions impersonals i objectives: «Es fa palès que», «Cal tenir present que», «Les evidències indiquen que».', example:'Es fa palès que les polítiques actuals no han assolit els objectius previstos.' },
    { id:'c1-arg5', type:'fill', level:'c1', category:'Argumentació',
      question:'Omple amb el connector argumentatiu que introdueix un matís a la posició anterior:',
      text:'Un connector de matís reconeix parcialment l\'afirmació anterior i hi introdueix una reserva o limitació, sense negar-la del tot. Aquí es busca un connector parentètic, que no sigui la conjunció «però».',
      sentence:'Els resultats han estat satisfactoris. ___, cal no perdre de vista les limitacions metodològiques.',
      display:'connector de matís (no «però»)',
      answers:['ara bé','dit això','cal matisar que','no obstant això','no obstant','això no obstant','tanmateix','amb tot','tot i així'],
      variants:[
        { text:'Un connector de matís reconeix parcialment l\'afirmació anterior i hi introdueix una reserva o limitació, sense negar-la del tot. Aquí es busca un connector parentètic, que no sigui la conjunció «però».', sentence:'La proposta presenta avantatges evidents. ___, no s\'han quantificat els costos d\'implementació.', display:'connector de matís (no «però»)', answers:['ara bé','dit això','no obstant això','no obstant','això no obstant','tanmateix','amb tot','tot i així'], accentsEstrictes:['bé'] },
        { text:'Un connector de matís reconeix parcialment l\'afirmació anterior i hi introdueix una reserva o limitació, sense negar-la del tot. Aquí es busca un connector parentètic, que no sigui la conjunció «però».', sentence:'L\'estudi aporta dades valuoses. ___, la mostra analitzada resulta poc representativa.', display:'connector de matís (no «però»)', answers:['ara bé','dit això','no obstant això','no obstant','això no obstant','tanmateix','amb tot','tot i així'], accentsEstrictes:['bé'] },
      ],
      theory:'«Ara bé» i «dit això» introdueixen un matís que relativitza sense contradir frontalment. Característics del registre formal C1.', example:'La mesura ha estat eficaç. Ara bé, cal avaluar els seus efectes a llarg termini.', accentsEstrictes:['bé'] },

    // COMPRENSIÓ CRÍTICA
    { id:'c1-crit1', type:'reading', level:'c1', category:'Comprensió crítica',
      text:'La globalització ha provocat una paradoxa singular: mentre s\'accelera la homogeneïtzació cultural, assistim a un renaixement de les identitats locals. Aquesta tensió dialèctica no és una anomalia, sinó el reflex d\'una necessitat humana fonamental: la cerca d\'arrels davant la desorientació del canvi vertiginós.',
      question:'Quina és la tesi implícita de l\'autor?',
      options:['La globalització és intrínsecament negativa per a les cultures locals','La revitalització de les identitats locals és una resposta natural i esperada','La homogeneïtzació cultural és inevitable i positiva'],
      correct:1, theory:'«No és una anomalia» i «necessitat fonamental» → l\'autor legitima i naturalitza el fenomen.', example:'Identifica les paraules valoratives de l\'autor i la seva posició real.' },
    { id:'c1-crit2', type:'reading', level:'c1', category:'Comprensió crítica',
      text:'La crisi de la biodiversitat sovint queda eclipsada pel debat sobre el canvi climàtic, com si tots dos fenòmens fossin compartiments estancs. En realitat, constitueixen dues cares d\'una mateixa crisi sistèmica. Separar-los no és tan sols una simplificació: és un error estratègic que permet tractar els símptomes ignorant la malaltia de fons.',
      question:'Quina posició defensa implícitament l\'autor?',
      options:['La crisi de biodiversitat és menys important que el canvi climàtic','Cal tractar la biodiversitat i el clima com una sola crisi','El debat sobre el canvi climàtic ja no té cap sentit avui dia'],
      correct:1, theory:'«Dues cares d\'una mateixa crisi» i «tractar els símptomes» argumenten la necessitat d\'un enfocament integrat.', example:'«Dues cares d\'una mateixa crisi» = interconnectats. «Tractar els símptomes» = abordar-los per separat és insuficient.' },
    { id:'c1-crit3', type:'choice', level:'c1', category:'Comprensió crítica',
      question:'Quin recurs argumentatiu usa l\'autor en: «Separar-los no és tan sols una simplificació: és un error estratègic»?',
      text:'Analitza l\'estructura de la frase: «no és tan sols X: és Y». Pensa en la relació entre les dues afirmacions i quin efecte retòric produeix la progressió de X cap a Y.',
      options:['Una contradicció interna entre les dues afirmacions','Una gradació ascendent: l\'error va més enllà d\'una mera simplificació','Una concessió que reconeix la validesa de la posició contrària'],
      correct:1, variants:[
        { options:['Una gradació ascendent: l\'error va més enllà d\'una mera simplificació','Una contradicció interna entre les dues afirmacions','Una concessió que reconeix la validesa de la posició contrària'], correct:0 },
        { options:['Una concessió que reconeix la validesa de la posició contrària','Una contradicció interna entre les dues afirmacions','Una gradació ascendent: l\'error va més enllà d\'una mera simplificació'], correct:2 },
      ],
      theory:'L\'estructura «no és tan sols X: és Y» on Y > X expressa una gradació ascendent que reforça la gravetat.', example:'«No és tan sols un error: és una irresponsabilitat.» → Y és pitjor que X.' },
    { id:'c1-crit4', type:'reading', level:'c1', category:'Comprensió crítica',
      text:'L\'anomenada «fatiga de compassió» afecta les professions d\'ajuda. Paradoxalment, les persones més empàtiques en són les primeres víctimes. Alguns experts proposen establir límits emocionals estrictes; d\'altres, en canvi, consideren que la solució no passa per la distància afectiva, sinó per una gestió emocional activa.',
      question:'Quina és la tensió central que planteja el text?',
      options:['Si la fatiga de compassió existeix realment o és un mite','Fixar límits emocionals o gestionar activament les emocions','Si els professionals empàtics haurien de canviar de professió'],
      correct:1, theory:'«Alguns experts... d\'altres, en canvi» presenta dues solucions enfrontades. La tensió és entre les dues propostes.', example:'«Alguns... d\'altres, en canvi» → dos bàndols en tensió.' },
    { id:'c1-crit5', type:'choice', level:'c1', category:'Comprensió crítica',
      question:'Quin to predomina en: «Podria semblar que les dades parlen per si soles. Res més lluny de la realitat»?',
      text:'Per identificar el to, fixa\'t en l\'estructura: què afirma la primera frase i com hi respon la segona. Quin efecte produeix en el lector?',
      options:['Optimista: celebra que les dades siguin tan clares','Crític: desmenteix una idea ingènua sobre les dades','Dubitatiu: no acaba de saber si les dades són fiables'],
      correct:1, variants:[
        { options:['Crític: desmenteix una idea ingènua sobre les dades','Optimista: celebra que les dades siguin tan clares','Dubitatiu: no acaba de saber si les dades són fiables'], correct:0 },
        { options:['Dubitatiu: no acaba de saber si les dades són fiables','Optimista: celebra que les dades siguin tan clares','Crític: desmenteix una idea ingènua sobre les dades'], correct:2 },
      ],
      theory:'«Res més lluny de la realitat» és una expressió correctiva molt forta. L\'autor primer presenta una posició i tot seguit l\'enderroca completament.', example:'«Podria semblar X / Res més lluny» → refutació directa d\'una creença prèvia.' },

    // PRODUCCIÓ FORMAL
    { id:'c1-pro3', type:'choice', level:'c1', category:'Producció formal',
      question:'Quina expressió és la més adequada per referir-se a dades en un text acadèmic?',
      text:'En un text acadèmic, les referències a dades han de ser objectives i impersonals.',
      options:['Com tothom sap, les dades disponibles demostren que...','D\'acord amb les evidències disponibles, cal concloure que...','Personalment, penso que les dades disponibles demostren que...'],
      correct:1, variants:[
        { options:['D\'acord amb les evidències disponibles, cal concloure que...','Com tothom sap, les dades disponibles demostren que...','Personalment, penso que les dades disponibles demostren que...'], correct:0 },
        { question:'Quina expressió és la més adequada per citar dades en un informe acadèmic?', options:['Tothom sap que les dades disponibles confirmen plenament que...','Sembla que les dades, més o menys, venen a dir que...','D\'acord amb les evidències disponibles, es constata que...'], correct:2 },
      ],
      theory:'Les dades s\'introdueixen amb expressions epistèmiques objectives: «D\'acord amb», «Segons», «Les evidències indiquen», «Les dades posen de manifest».', example:'D\'acord amb les evidències disponibles, es constata una millora significativa dels indicadors.' },
    { id:'c1-pro5', type:'fill', level:'c1', category:'Producció formal',
      text:'En els textos formals, les afirmacions s\'introdueixen amb fórmules impersonals que en remarquen l\'evidència sense esmentar qui ho diu.',
      question:'Omple amb l\'expressió impersonal formal adequada:',
      sentence:'___ que les polítiques actuals no han assolit els resultats esperats en matèria d\'habitatge.',
      display:'expressió impersonal epistèmica',
      answers:['es fa palès','és evident','cal constatar','s\'observa','es constata','es fa evident','queda palès','es posa de manifest'],
      variants:[
        { text:'En els textos formals, les afirmacions s\'introdueixen amb fórmules impersonals que en remarquen l\'evidència sense esmentar qui ho diu.', sentence:'___ que la inversió en recerca repercuteix directament en la competitivitat econòmica.', display:'expressió impersonal epistèmica', answers:['es fa palès','és evident','cal constatar','s\'observa','es constata','es fa evident','queda palès','es posa de manifest'], accentsEstrictes:['és'] },
        { text:'En els textos formals, les afirmacions s\'introdueixen amb fórmules impersonals que en remarquen l\'evidència sense esmentar qui ho diu.', sentence:'A partir de les dades recollides, ___ una tendència sostinguda a l\'envelliment de la població.', display:'expressió impersonal epistèmica', answers:['s\'observa','es constata','es fa palès','es posa de manifest','queda palès'], accentsEstrictes:[] },
      ],
      theory:'En registre acadèmic, s\'evita la 1a persona del singular; s\'admet el plural de modèstia («hem observat»). Expressions impersonals: «es fa palès», «es constata», «s\'observa», «es posa de manifest».', example:'Es fa palès que la situació requereix una intervenció urgent.', accentsEstrictes:['és'] },

    // ORACIONS DE RELATIU
    { id:'c1-rel1', type:'choice', level:'c1', category:'Oracions de relatiu',
      question:'Tria el relatiu correcte en registre culte:',
      text:'La proposta ___ et vaig parlar ahir no compleix els requisits legals.',
      options:['de la que','de la qual','que','de qui'],
      correct:1, variants:[
        { options:['de la qual','de la que','de qui','que'], correct:0 },
        { options:['de qui','que','de la que','de la qual'], correct:3 },
      ],
      theory:'Darrere de preposició, el registre formal demana «el qual / la qual» (o «què», si l\'antecedent és una cosa): «la proposta de la qual et vaig parlar». «De la que» és col·loquial; «que» sense la preposició, també; i «qui» només es fa servir per a persones.', example:'El document al qual fas referència no és vàlid.' },
    { id:'c1-rel2', type:'fill', level:'c1', category:'Oracions de relatiu',
      text:'Quan el relatiu va precedit d\'una preposició, el registre formal no admet el simple «que»: demana «el qual» o, amb «a», «de», «en» i «amb», «què».',
      question:'Completa amb el relatiu compost (preposició + «el qual»):',
      sentence:'El projecte ___ hem treballat durant mesos ha estat finalment aprovat.',
      display:'relatiu compost (preposició + «qual»)', answers:['en el qual'], noDemanades:['en què'],
      variants:[
        { text:'Quan el relatiu va precedit d\'una preposició, el registre formal no admet el simple «que»: demana «el qual» o, amb «a», «de», «en» i «amb», «què».', sentence:'La comissió ___ pertanyo es reuneix cada dimarts.', display:'relatiu compost (preposició «a» + «qual»)', answers:['a la qual'], noDemanades:['a què'] },
        { text:'Quan el relatiu va precedit d\'una preposició, el registre formal no admet el simple «que»: demana «el qual» o, amb «a», «de», «en» i «amb», «què».', sentence:'Aquests són els principis ___ es fonamenta la nostra proposta.', display:'relatiu compost (preposició «en» + «qual»)', answers:['en els quals'], noDemanades:['en què'] },
      ],
      theory:'Quan el relatiu va precedit de preposició, en registre formal cal usar «el qual / la qual» (o «què», si l\'antecedent és una cosa), no el simple «que».', example:'El comitè al qual pertanyo... / La reunió en la qual es va decidir...' },
    { id:'c1-rel3', type:'choice', level:'c1', category:'Oracions de relatiu',
      question:'Quina frase usa correctament les oracions de relatiu?',
      text:'Una relativa especificativa (sense comes) restringeix l\'antecedent: no es refereix a tots els elements, sinó només als que compleixen la condició. Una relativa explicativa (entre comes) hi afegeix informació sobre tots. El pronom relatiu tampoc no es tria lliurement.',
      options:['Els participants que, tots ells, havien superat la prova van ser admesos.','Els participants que havien superat la prova van ser admesos.','Els participants, qui havien superat la prova, van ser admesos.'],
      correct:1, variants:[
        { options:['Els participants que havien superat la prova van ser admesos.','Els participants que, tots ells, havien superat la prova van ser admesos.','Els participants, qui havien superat la prova, van ser admesos.'], correct:0 },
        { question:'Quina frase usa correctament les oracions de relatiu?', options:['Els alumnes, qui havien aprovat, van rebre el diploma.','Els alumnes que havien aprovat van rebre el diploma.','Els alumnes que tots ells havien aprovat van rebre el diploma.'], correct:1 },
      ],
      theory:'«Qui» només fa de subjecte en una relativa sense antecedent: «Els qui vulguin participar…». Amb antecedent, el subjecte és «que» (o «el qual», en una explicativa).', example:'Els qui vulguin participar que s\'apuntin. / Els estudiants que han aprovat...' },
    { id:'c1-rel4', type:'fill', level:'c1', category:'Oracions de relatiu',
      question:'Converteix la frase en relativa explicativa afegint comes:',
      sentence:'Escriu la versió correcta de: El director que va signar el document és el responsable.',
      display:'insereix comes per fer-la explicativa',
      answers:['El director, que va signar el document, és el responsable.'],
      variants:[
        { sentence:'Escriu la versió correcta de: La meva germana que viu a Berlín ve per Nadal.', display:'insereix comes per fer-la explicativa', answers:['La meva germana, que viu a Berlín, ve per Nadal.'], accentsEstrictes:[] },
        { sentence:'Escriu la versió correcta de: El nostre director general que es jubila aquest any va fundar l\'empresa.', display:'insereix comes per fer-la explicativa', answers:['El nostre director general, que es jubila aquest any, va fundar l\'empresa.'], accentsEstrictes:[] },
      ],
      theory:'Relativa especificativa (sense comes): identifica quin director. Relativa explicativa (amb comes): afegeix info sobre un director ja identificat.', example:'El professor, que sap japonès, és el millor. (explicativa)', accentsEstrictes:['és'] },
    { id:'c1-rel5', type:'choice', level:'c1', category:'Oracions de relatiu',
      question:'Quin relatiu és el correcte en registre formal?',
      text:'La comissió ___ va elaborar l\'informe presentarà les seves conclusions dimecres.',
      options:['que','la qual','qui','on'],
      correct:0, variants:[
        { options:['la qual','que','on','qui'], correct:1 },
        { options:['qui','on','la qual','que'], correct:3 },
      ],
      theory:'En una relativa especificativa (sense comes), el relatiu que fa de subjecte és «que», també en registre formal. «El qual / la qual» de subjecte només és possible en una explicativa (entre comes). «Qui» no fa de subjecte d\'una relativa amb antecedent.', example:'La comissió que va elaborar l\'informe... / Hem parlat amb la comissió, la qual presentarà l\'informe dimecres.' },

    // SUBJUNTIU IMPERFET
    { id:'c1-si1', type:'fill', level:'c1', category:'Subjuntiu imperfet',
      question:'Usa el subjuntiu imperfet per completar la frase:',
      sentence:'El director va demanar que tots els membres ___ puntuals a la reunió.',
      display:'arribar (3a pers. pl. subj. imperfet)', answers:['arribessin','arribaren'],
      formes:{ 'arribaren':{ etiqueta:'valencià', nota:"«Arribaren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «arribessin».", font:'GEIEC 5.3.3' } },
      variants:[
        { sentence:'La professora va insistir que els alumnes ___ els treballs a temps.', display:'lliurar (3a pers. pl. subj. imperfet)', answers:['lliuressin','entreguessin','lliuraren','entregaren'],
          formes:{ 'lliuraren':{ etiqueta:'valencià', nota:"«Lliuraren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «lliuressin».", font:'GEIEC 5.3.3' },
            'entregaren':{ etiqueta:'valencià', nota:"«Entregaren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «entreguessin».", font:'GEIEC 5.3.3' } } },
        { sentence:'Ningú no esperava que la situació ___ tan ràpidament.', display:'canviar (3a pers. sing. subj. imperfet)', answers:['canviés','canviara','canviàs'],
          formes:{ 'canviara':{ etiqueta:'valencià', nota:"«Canviara» és l'imperfet de subjuntiu valencià, d'ús en tots els registres; la forma general és «canviés».", font:'GEIEC 5.3.3' },
            'canviàs':{ etiqueta:'balear', nota:"«Canviàs» és l'imperfet de subjuntiu balear; la forma general és «canviés».", font:'GEIEC 5.3.3' } } },
      ],
      theory:'Verb principal en passat → verb subordinat en imperfet de subjuntiu. 3a persona plural: -essin.', example:'Va demanar que tots portessin la documentació.' },
    { id:'c1-si2', type:'choice', level:'c1', category:'Subjuntiu imperfet',
      question:'Quina frase usa correctament la concordança temporal?',
      text:'La concordança temporal exigeix que el verb subordinat estigui en imperfet de subjuntiu quan el verb principal és en condicional o en passat: «m\'agradaria que t\'hi quedessis», «va demanar que l\'ajudessin».',
      options:['Voldria que vingui aviat.','Voldria que vingués aviat.','Volia que vindrà aviat.'],
      correct:1, variants:[
        { options:['Voldria que vingués aviat.','Voldria que vingui aviat.','Volia que vindrà aviat.'], correct:0 },
        { options:['Volia que ho expliquessis tu.','Volia que ho expliquis tu.','Volia que ho explicaràs tu.'], correct:0 },
      ],
      theory:'Condicional (m\'agradaria) → subjuntiu imperfet (quedessis). El condicional actua com un «passat» per a la concordança temporal.', example:'Voldria que m\'expliqués la situació.' },
    { id:'c1-si3', type:'fill', level:'c1', category:'Subjuntiu imperfet',
      text:'En passar a estil indirecte en passat, els temps verbals de la frase original es desplacen cap enrere.',
      question:'Completa en estil indirecte al passat:',
      sentence:'Va dir: «Vull que tots facin l\'exercici». → Va dir que volia que tots ___ l\'exercici.',
      display:'fer (3a pers. pl. subj. imperfet)', answers:['fessin','feren'],
      formes:{ 'feren':{ etiqueta:'valencià', nota:"«Feren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «fessin».", font:'GEIEC 5.3.3' } },
      variants:[
        { text:'En passar a estil indirecte en passat, els temps verbals de la frase original es desplacen cap enrere.', sentence:'Va dir: «Espero que vinguin tots». → Va dir que esperava que ___ tots.', display:'venir (3a pers. pl. subj. imperfet)', answers:['vinguessin','vingueren'],
          formes:{ 'vingueren':{ etiqueta:'valencià', nota:"«Vingueren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «vinguessin».", font:'GEIEC 5.3.3' } }, theory:"Estil indirecte al passat: el present de subj. «vinguin» es transforma en imperfet «vinguessin» quan el verb introductori és en passat." },
        { text:'En passar a estil indirecte en passat, els temps verbals de la frase original es desplacen cap enrere.', sentence:'Va dir: «Em sap greu que marxis». → Va dir que li sabia greu que ___.', display:'marxar (2a pers. sing. subj. imperfet)', answers:['marxessis','marxares'],
          formes:{ 'marxares':{ etiqueta:'valencià', nota:"«Marxares» és l'imperfet de subjuntiu valencià, d'ús en tots els registres; la forma general és «marxessis».", font:'GEIEC 5.3.3' } }, theory:"Estil indirecte al passat: el present de subj. «marxis» es transforma en imperfet «marxessis» quan el verb introductori és en passat." },
      ],
      theory:'Estil indirecte al passat: el present de subj. «facin» es transforma en imperfet «fessin» quan el verb introductori és en passat.', example:'Va dir que volia que fessin silenci.' },
    { id:'c1-si4', type:'choice', level:'c1', category:'Subjuntiu imperfet',
      question:'Quina forma verbal d\'imperfet de subjuntiu és incorrecta?',
      text:'Les formes de l\'imperfet de subjuntiu es construeixen sobre el radical del passat: vaig dir → digués, vaig fer → fes, vaig veure → veiés. Una de les opcions següents, però, no és una forma correcta d\'imperfet de subjuntiu.',
      options:['fos (ser)','tingués (tenir)','pugués (poder)'],
      correct:2, variants:[
        { options:['pugués (poder)','fos (ser)','tingués (tenir)'], correct:0 },
        { question:'Quina d\'aquestes formes verbals no existeix en català?', text:'Les formes de l\'imperfet de subjuntiu es construeixen sobre el radical del passat: vaig dir → digués, vaig fer → fes, vaig veure → veiés. Una de les formes següents, però, no existeix en cap temps verbal.', options:['pogués','pugués','podia'], correct:1 },
      ],
      theory:'La forma correcta de «poder» en imperfet de subjuntiu és «pogués». «Pugués» és una confusió amb el present de subj. «pugui».', example:'Si pogués venir, ho faria. (subj. imperfet)' },
    { id:'c1-si5', type:'fill', level:'c1', category:'Subjuntiu imperfet',
      question:'Usa «tant de bo» + imperfet de subjuntiu per a un desig difícil:',
      sentence:'Tant de bo ___ més temps per dedicar-me als projectes que m\'agraden!',
      display:'tenir (1a pers. sg. imperfet subj.)', answers:['tingués','tinguera'],
      formes:{ 'tinguera':{ etiqueta:'valencià', nota:"«Tinguera» és l'imperfet de subjuntiu valencià, d'ús en tots els registres; la forma general és «tingués».", font:'GEIEC 5.3.3, quadre 211' } },
      variants:[
        { sentence:'Tant de bo ___ tots plegats arribar a un acord abans de final d\'any!', display:'poder (1a pers. pl. imperfet subj.)', answers:['poguéssim','poguérem'],
          formes:{ 'poguérem':{ etiqueta:'valencià', nota:"«Poguérem» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «poguéssim».", font:'GEIEC 5.3.3, quadre 211' } }, accentsEstrictes:[] },
        { sentence:'Tant de bo ___ ell aquí per ajudar-nos amb aquest embolic!', display:'ser (3a pers. sg. imperfet subj.)', answers:['fos','fora'],
          formes:{ 'fora':{ etiqueta:'valencià', nota:"«Fora» és l'imperfet de subjuntiu valencià, d'ús en tots els registres; la forma general és «fos».", font:'GEIEC 5.3.3, quadre 211' } }, accentsEstrictes:[] },
      ],
      theory:'«Tant de bo» + imperfet de subjuntiu: desig poc probable o impossible en el present.', example:'Tant de bo tingués temps! (poc probable)', accentsEstrictes:['tingués'] },
    { id:'c1-si6', type:'choice', level:'c1', category:'Subjuntiu imperfet',
      question:'Quina opció completa correctament la condicional irreal en el passat?',
      text:'Si hagués sabut la veritat, ___ d\'una altra manera.',
      options:['actuaria','hauria actuat','hagués actuat'],
      correct:1, variants:[
        { options:['hauria actuat','actuaria','hagués actuat'], correct:0 },
        { options:['hagués actuat','actuaria','hauria actuat'], correct:2 },
      ],
      theory:'Condicional irreal en el passat: si + plusquamperfet de subj. + condicional compost (hauria + participi).', example:'Si hagués estudiat més, hauria aprovat.' },

    // PRONOMS FEBLES
    { id:'c1-pf1', type:'choice', level:'c1', category:'Pronoms febles',
      question:'Quin pronom feble substitueix correctament «de política» en la resposta?',
      text:'«Parleu de política?» «Sí, ___ parlem sovint.»',
      options:['la','hi','en','ho'],
      correct:2, variants:[
        { options:['en','la','ho','hi'], correct:0 },
        { question:'Quin pronom feble substitueix correctament «de política» en: «Parleu de política?» «Sí, ___ parlem sovint.»?', text:'', options:['hi','ho','en','li'], correct:2 },
      ],
      theory:'El pronom «en» substitueix complements introduïts per «de» (temes, matèries). «Parlar de X» → «en parlar».', example:'«Parles de la reunió?» «Sí, en parlo.»' },
    { id:'c1-pf2', type:'fill', level:'c1', category:'Pronoms febles',
      text:'Els complements de lloc tenen pronoms febles propis que els substitueixen sense repetir el sintagma.',
      question:'Substitueix el sintagma subratllat pel pronom feble adequat:',
      sentence:'Vaig <u>al mercat</u> demà. → ___ vaig demà.',
      display:'pronom de lloc de destinació', answers:['hi'],
      variants:[
        { sentence:'Vas <u>a l\'escola</u> cada matí? → Sí, ___ vaig cada matí.', display:'pronom de lloc de destinació', answers:['hi'] },
        { sentence:'Has estat mai <u>a Girona</u>? → No, no ___ he estat mai.', display:'pronom de lloc (complement de lloc)', answers:['hi'] },
      ],
      theory:'«Hi» substitueix complements de lloc on es va o on s\'és (complement introduït per «a» o «en»).', example:'«Vas a la reunió?» «Sí, hi vaig.»' },
    { id:'c1-pf3', type:'choice', level:'c1', category:'Pronoms febles',
      question:'Quina combinació de pronoms febles és correcta per a «Li explico el que ha passat»?',
      text:'Fixa\'t en el complement directe: no és un nom, sinó una oració sencera.',
      options:['Lo li explico.','Li ho explico.','El li explico.'],
      correct:1, variants:[
        { options:['Li ho explico.','Lo li explico.','El li explico.'], correct:0 },
        { question:'Quina combinació de pronoms febles és correcta per a «Explica a la Maria el que va passar»?', options:['Lo li explica.','Li ho explica.','El li explica.'], correct:1 },
      ],
      theory:'Quan el CD és una frase o concepte abstracte, s\'usa «ho» (neutre). Ordre: CI (li) + CD (ho) → li ho.', example:'«Li dic que vindré.» → «Li ho dic.»' },
    { id:'c1-pf4', type:'fill', level:'c1', category:'Pronoms febles',
      question:'Omple amb el pronom feble partitiu correcte:',
      sentence:'Vols formatge? Sí, ___ vull una mica, si us plau.',
      display:'pronom partitiu (quantitat indeterminada)', answers:['en'],
      variants:[
        { sentence:'Tens fills? Sí, ___ tinc tres.', display:'pronom partitiu (quantitat indeterminada)', answers:['en'] },
        { sentence:'Queda pa? No, no ___ queda gens.', display:'pronom partitiu (quantitat indeterminada)', answers:['en'] },
      ],
      theory:'«En» s\'usa com a pronom partitiu quan el CD no porta article determinat o porta un quantificador.', example:'«Tens germanes?» «Sí, en tinc dues.»' },
    { id:'c1-pf5', type:'choice', level:'c1', category:'Pronoms febles',
      question:'En un text formal, quina frase conté un ús incorrecte d\'«haver-hi»?',
      text:'En registre formal, «haver-hi» no concorda en nombre amb el sintagma que el segueix. Tria la frase que no ho respecta.',
      options:['Hi ha molts participants a la sala.','Hi han molts participants a la sala.','A la sala hi ha molts participants.'],
      correct:1, variants:[
        { options:['Hi han molts participants a la sala.','A la sala hi ha molts participants.','Hi ha molts participants a la sala.'], correct:0 },
        { question:'En un text formal, quina frase conté un ús incorrecte d\'«haver-hi»?', options:['Hi ha moltes opcions disponibles.','Hi han moltes opcions disponibles.','A la sala hi ha dues portes.'], correct:1 },
      ],
      theory:'En registre formal, «hi ha» no concorda en nombre: «hi ha moltes persones». La concordança («hi han») és general a la parla informal de bona part del domini, però els registres formals l\'eviten.', example:'✓ Hi ha moltes persones. ✗ (en un text formal) Hi han moltes persones.' },
    { id:'c1-pf6', type:'fill', level:'c1', category:'Pronoms febles',
      question:'Pronominalitza CD i CI: «Dona el llibre a la Maria» → «Dona-___»:',
      sentence:'Escriu la combinació de pronoms que va darrere el guionet.',
      display:'CI (li) + CD masculí sing. (el → \'l)', answers:['li\'l','dona-li\'l','l\'hi','dona-l\'hi'],
      variants:[
        { question:'Pronominalitza CD i CI: «Compra el bitllet al teu germà» → «Compra-___»:', answers:['li\'l','compra-li\'l','l\'hi','compra-l\'hi'] },
        { question:'Pronominalitza CD i CI: «Porta el cafè a la senyora» → «Porta-___»:', answers:['li\'l','porta-li\'l','l\'hi','porta-l\'hi'] },
      ],
      theory:'Ordre en imperatius: verb + CI + CD. «li» + «el» → «li\'l» (contracció), unit amb guionet al verb. En català central també s\'accepta «l\'hi» (dona-l\'hi), molt habitual en la parla.', example:'Dona-li\'l. / Dona-l\'hi. / Porta-me\'l.' },

    // FRASES FETES
    { id:'c1-ff1', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quina frase feta catalana significa «actuar precipitadament, sense saber ben bé què cal fer, perquè es tenen moltes coses entre mans»?',
      text:'Les frases fetes no es tradueixen literalment. Cal aprendre-les en context, associant-les al seu significat global i no a les paraules que les componen.',
      options:['Estar a les vores','Anar de bòlit','Tenir moltes mans'],
      correct:1, variants:[
        { options:['Anar de bòlit','Estar a les vores','Tenir moltes mans'], correct:0 },
        { question:'Quina frase feta catalana significa «actuar precipitadament, sense saber ben bé què cal fer, perquè es tenen moltes coses entre mans»?', options:['Tirar la tovallola','Fer la viu-viu','Anar de bòlit'], correct:2 },
      ],
      theory:'«Anar de bòlit» vol dir actuar precipitadament, sense saber ben bé què cal fer (DIEC). El DNV de l\'AVL hi afegeix el motiu: estar desorientat o tenir moltes ocupacions.', example:'Aquesta setmana anem de bòlit amb el tancament del projecte.' },
    { id:'c1-ff2', type:'fill', level:'c1', category:'Frases fetes',
      question:'Omple la frase feta amb el verb adequat:',
      sentence:'No és moment de ___ la tovallola; cal continuar lluitant.',
      display:'verb de la locució (abandonar la lluita)', answers:['tirar','llançar','llençar'],
      variants:[
        { sentence:'Sempre intenta ___ aigua al seu molí en les negociacions.', display:'verb de la locució (actuar en interès propi)', answers:['portar','dur'],
          theory:'«Portar (o dur) aigua al seu molí» vol dir orientar un assumpte cap al propi interès. El verb forma part de la locució: no s\'hi val a dir-hi «*enviar» ni «*conduir».', example:'Cadascú intentava portar aigua al seu molí durant la negociació.' },
        { sentence:'Davant del problema, la direcció va decidir ___ cartes en l\'assumpte.', display:'verb de la locució (intervenir-hi)', answers:['prendre'],
          theory:'«Prendre cartes en un assumpte» vol dir intervenir-hi decididament. Ve del joc de cartes: qui pren cartes entra a la partida.', example:'La inspecció va prendre cartes en l\'assumpte al cap d\'una setmana.' },
      ],
      theory:'«Llançar la tovallola» significa rendir-se. Ve de la boxa, on es llança la tovallola al ring per reconèixer la derrota. El DNV de l\'AVL la recull com «tirar (o llançar) la tovallola», i «llençar» també s\'admet: el DIEC dona «llençar» també amb el sentit de «llançar».', example:'Malgrat les dificultats, no hem de llançar la tovallola ara.' },
    { id:'c1-ff3', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quina col·locació lèxica és correcta en català?',
      text:'Les col·locacions lèxiques (verb + nom) sovint difereixen entre el català i el castellà. Molts errors provenen de traduir literalment la combinació castellana.',
      options:['agafar una decisió','prendre una decisió','fer una decisió'],
      correct:1, variants:[
        { options:['prendre una decisió','agafar una decisió','fer una decisió'], correct:0 },
        { question:'Quina col·locació lèxica és correcta en català?', options:['agafar una mesura','fer una mesura','prendre una mesura'], correct:2, theory:"«Prendre una mesura» és la col·locació correcta en català, com «prendre una decisió». «Agafar» seria un calc incorrecte en aquest context." },
      ],
      theory:'«Prendre una decisió» és la col·locació correcta en català. «Agafar» seria un calc incorrecte en aquest context.', example:'El consell va prendre la decisió d\'ajornar la reunió.' },
    { id:'c1-ff4', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quina frase feta catalana significa «trobar-se en una situació difícil, sense cap sortida bona entre dues opcions»?',
      text:'Moltes frases fetes parteixen d\'una imatge concreta i la fan servir en sentit figurat.',
      options:['Estar entre l\'enclusa i el martell','Estar en la corda fluixa','Estar amb l\'aigua fins al coll'],
      correct:0, variants:[
        { options:['Estar en la corda fluixa','Estar amb l\'aigua fins al coll','Estar entre l\'enclusa i el martell'], correct:2 },
        { options:['Estar amb l\'aigua fins al coll','Estar entre l\'enclusa i el martell','Estar en la corda fluixa'], correct:1 },
      ],
      theory:'«Estar entre l\'enclusa i el martell» vol dir trobar-se en una situació difícil, sense cap sortida bona; és el mateix que «estar entre l\'espasa i la paret».', example:'Es trobava entre l\'enclusa i el martell: tant si acceptava com si refusava, sortia perdent.' },
    { id:'c1-ff6', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quina frase feta s\'usa per expressar que algú viu còmodament sense fer-hi gaire res?',
      text:'Algunes frases fetes fan referència a actituds vitals: viure sense esforç, estar a l\'aguait, o rendir-se. Associa cadascuna a la situació que descriu.',
      options:['Fer la viu-viu','Estar a l\'aguait','Tirar la tovallola'],
      correct:0, variants:[
        { options:['Tirar la tovallola','Fer la viu-viu','Estar a l\'aguait'], correct:1 },
        { options:['Estar a l\'aguait','Tirar la tovallola','Fer la viu-viu'], correct:2 },
      ],
      theory:'«Fer la viu-viu» significa viure sense gaire esforç, aprofitant-se de la situació.', example:'Mentre els companys treballaven, ell feia la viu-viu sense aportar res al grup.' },

    // DERIVACIÓ I FLEXIÓ
    { id:'c1-df1', type:'fill', level:'c1', category:'Derivació i flexió',
      question:'Forma la nominalització (substantiu) del verb indicat:',
      sentence:'La ___ de les mesures ha requerit la col·laboració de totes les parts implicades.',
      display:'nominalització d\'«implementar»', answers:['implementació'],
      variants:[
        { sentence:'L\'___ dels resultats es farà la setmana vinent.', display:'nominalització d\'«avaluar»', answers:['avaluació'] },
        { sentence:'L\'___ del nou sistema ha estat tot un èxit.', display:'nominalització d\'«aplicar»', answers:['aplicació'] },
      ],
      theory:'El sufix «-ció / -ió» forma noms d\'acció: implementar → implementació; aplicar → aplicació.', example:'avaluar → avaluació; decidir → decisió; organitzar → organització.' },
    { id:'c1-df2', type:'choice', level:'c1', category:'Derivació i flexió',
      question:'Quina paraula derivada amb el prefix «des-» és correcta?',
      text:'El prefix «des-» indica negació o inversió de l\'acció i s\'afegeix directament al radical sense canviar-ne l\'ortografia: des + fer = desfer, des + muntar = desmuntar. Les formes castellanitzades no existeixen en català.',
      options:['desconèixer','desconexar','desconexió'],
      correct:0, variants:[
        { options:['desconexar','desconexió','desconèixer'], correct:2 },
        { options:['desconexió','desconèixer','desconexar'], correct:1 },
      ],
      theory:'El prefix «des-» expressa negació o reversió: «desconèixer» (no conèixer), «desfer» (revertir «fer»). Cal usar les arrels catalanes: «desconexió» no existeix; el nom és «desconnexió», de «connexió», amb dues enes.', example:'desfer / desconèixer / desaparèixer / desmuntar / desacord.' },
    { id:'c1-df3', type:'fill', level:'c1', strictAccents:true, category:'Derivació i flexió',
      text:'Alguns mots acabats en consonant formen el plural de manera que cal vigilar l\'accentuació i les regles ortogràfiques.',
      question:'Forma el plural correcte del mot indicat:',
      sentence:'Els ___ polítics autoritaris solen restringir les llibertats fonamentals.',
      display:'plural de «règim»', answers:['règims'],
      variants:[
        { sentence:'Aquests dos ___ tenen personalitats completament oposades.', display:'plural de «caràcter»', answers:['caràcters'] },
        { sentence:'Els ___ finals comencen la setmana que ve.', display:'plural de «examen»', answers:['exàmens'], theory:"«Examen» és pla i acaba en -en, per això no porta accent. El plural «exàmens» també és pla, però acaba en -ens, que no és cap de les terminacions que van sense accent (vocal, -as, -es, -is, -os, -us, -en, -in): per això s'accentua. Igual: fenomen → fenòmens, dolmen → dòlmens.", example:"Els exàmens finals comencen dilluns. / Dos fenòmens difícils d'explicar." },
      ],
      theory:'Els mots plans acabats en consonant formen el plural afegint «-s»: «règim» → «règims». No «règimes».', example:'règim → règims; caràcter → caràcters; síntesi → síntesis.' },
    { id:'c1-df4', type:'choice', level:'c1', category:'Derivació i flexió',
      question:'Quin és el nom d\'agent correcte derivat del verb «traduir»?',
      text:'Els noms d\'agent d\'alguns verbs de la tercera conjugació no segueixen el patró regular de derivació, sinó que adopten una forma culta d\'origen llatí.',
      options:['traduïdor','traductor','traduhidor'],
      correct:1, variants:[
        { options:['traductor','traduïdor','traduhidor'], correct:0 },
        { question:'Quin és el nom d\'agent correcte derivat del verb «produir»?', options:['produïdor','produhidor','productor'], correct:2 },
      ],
      theory:'El nom d\'agent de «traduir» és «traductor» (forma culta d\'origen llatí), no «traduïdor». Molts verbs en -ir presenten noms d\'agent irregulars: «produir» → «productor», «seduir» → «seductor». De «conduir», el DIEC recull «conductor» i també «conduïdor» (persona que guia els altres).',
      example:'traduir → traductor / conduir → conductor / produir → productor / seduir → seductor.' },
    { id:'c1-df5', type:'fill', level:'c1', category:'Derivació i flexió',
      question:'Forma l\'adjectiu derivat amb el sufix «-ble» a partir del verb indicat:',
      sentence:'L\'objectiu és ___, però requerirà un esforç considerable.',
      display:'adjectiu derivat d\'«assolir» (que es pot assolir)', answers:['assolible'],
      variants:[
        { sentence:'Cal un model de creixement més ___ amb el medi ambient.', display:'adjectiu derivat de «sostenir» (que es pot mantenir)', answers:['sostenible'] },
        { sentence:'L\'explicació era clara i perfectament ___.', display:'adjectiu derivat de «comprendre» (que es pot entendre)', answers:['comprensible'] },
      ],
      theory:'El sufix «-ble» forma adjectius de possibilitat passiva: assolir → assolible; sostenir → sostenible.', example:'resoldre → resoluble; comprendre → comprensible.' },

    // ESTIL INDIRECTE
    { id:'c1-ei1', type:'fill', level:'c1', category:'Estil indirecte',
      text:'En l\'estil indirecte amb verb introductor en passat, el futur de la frase original es transforma en condicional simple.',
      question:'Completa la transformació a estil indirecte:',
      sentence:'La directora va dir: «El projecte s\'entregarà demà.» → Va dir que el projecte s\'___ l\'endemà.',
      display:'futur → condicional simple (3a pers. sing.)',
      answers:['entregaria','lliuraria'],
      theory:'Futur → condicional en estil indirecte passat. «Demà» → «l\'endemà». «Aquí» → «allà». «Avui» → «aquell dia».', example:'«Vindré» → va dir que vindria. / «Ho faré» → va prometre que ho faria.' },
    { id:'c1-ei2', type:'fill', level:'c1', category:'Estil indirecte',
      text:'Quan reportem en passat el que algú deia, el present de la frase original es desplaça cap a un temps passat.',
      question:'Completa la transformació en estil indirecte:',
      sentence:'Va dir: «Estic cansat.» → Va dir que ___ cansat.',
      display:'estar (imperfet, 3a pers. sing.)', answers:['estava'],
      variants:[
        { sentence:'Va dir: «Treballo molt.» → Va dir que ___ molt.', display:'treballar (imperfet, 3a pers. sing.)', answers:['treballava'], theory:"Present → imperfet en estil indirecte (verb introductor en passat). «Treballo» → «treballava»." },
        { sentence:'Va dir: «Tinc gana.» → Va dir que ___ gana.', display:'tenir (imperfet, 3a pers. sing.)', answers:['tenia'], theory:"Present → imperfet en estil indirecte (verb introductor en passat). «Tinc» → «tenia»." },
      ],
      theory:'Present → imperfet en estil indirecte (verb introductor en passat). «Estic» → «estava».', example:'«Treballo molt» → va dir que treballava molt.' },
    { id:'c1-ei3', type:'choice', level:'c1', category:'Estil indirecte',
      question:'Quina transformació a estil indirecte és correcta?',
      text:'En l\'estil indirecte, les preguntes parcials (on, qui, com, quan...) es transformen en subordinades amb el mateix mot interrogatiu però sense «que» introductori. El temps verbal retrocedeix un pas al passat.',
      options:['Va preguntar: «On vius?» → Va preguntar on vivies.','Va preguntar: «On vius?» → Va preguntar que on vius.','Va preguntar: «On vius?» → Va preguntar on viuràs.'],
      correct:0, variants:[
        { options:['Va preguntar: «On vius?» → Va preguntar que on vius.','Va preguntar: «On vius?» → Va preguntar on viuràs.','Va preguntar: «On vius?» → Va preguntar on vivies.'], correct:2 },
        { question:'Quina transformació a estil indirecte és correcta?', options:['Va preguntar: «Quan arribes?» → Va preguntar que quan arribava.','Va preguntar: «Quan arribes?» → Va preguntar quan arribaràs.','Va preguntar: «Quan arribes?» → Va preguntar quan arribava.'], correct:2 },
      ],
      theory:'Interrogatives indirectes: «preguntar si/on/quan/com...» (sense «que»). El verb passa a imperfet si el verb introductor és en passat.', example:'«Quan arribes?» → Va preguntar quan arribava.' },
    { id:'c1-ei4', type:'fill', level:'c1', category:'Estil indirecte',
      text:'Un imperatiu en estil directe es transforma en estil indirecte amb «demanar/ordenar que» + subjuntiu imperfet.',
      question:'Completa la transformació a estil indirecte:',
      sentence:'«El cap va dir: Envieu l\'informe avui!» → El cap va demanar que ___ l\'informe aquell dia.',
      display:'imperatiu → subjuntiu imperfet (3a pers. pl.)',
      answers:['enviessin','lliuressin','trametessin','enviaren','lliuraren','trameteren'],
      formes:{ 'enviaren':{ etiqueta:'valencià', nota:"«Enviaren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «enviessin».", font:'GEIEC 5.3.3' },
            'lliuraren':{ etiqueta:'valencià', nota:"«Lliuraren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «lliuressin».", font:'GEIEC 5.3.3' },
            'trameteren':{ etiqueta:'valencià', nota:"«Trameteren» és l'imperfet de subjuntiu valencià (no el passat simple); la forma general és «trametessin».", font:'GEIEC 5.3.3' } },
      theory:'Imperatius → «demanar/ordenar que + subjuntiu imperfet» en estil indirecte quan el verb introductori és en passat. «Avui» → «aquell dia».', example:'«Veniu!» → Va demanar que vinguessin. / «Escriu-me!» → Va demanar que li escrigués.' },
    { id:'c1-ei5', type:'choice', level:'c1', category:'Estil indirecte',
      question:'Quina transformació de l\'adverbi de temps és correcta?',
      text:'Fa una setmana, la Marta va dir: «Vindré avui». Ara ho expliques en estil indirecte.',
      options:['Va dir que vindria avui.','Va dir que vindria aquell dia.','Va dir que venia avui.'],
      correct:1, variants:[
        { options:['Va dir que vindria aquell dia.','Va dir que venia avui.','Va dir que vindria avui.'], correct:0 },
        { question:'Quina transformació de l\'adverbi de temps és correcta en estil indirecte?', text:'Fa una setmana, la Marta va dir: «Vindré demà». Ara ho expliques en estil indirecte.', options:['Va dir que vindria avui.','Va dir que venia aquell dia.','Va dir que vindria l\'endemà.'], correct:2 },
      ],
      theory:'«Avui» en estil indirecte (passat) → «aquell dia». «Demà» → «l\'endemà». «Ahir» → «el dia anterior». «Aquí» → «allà».', example:'«Avui» → aquell dia. / «Demà» → l\'endemà. / «Aquí» → allà.' },
    { id:'c1-ei6', type:'fill', level:'c1', category:'Estil indirecte',
      text:'Quan reportem una pregunta de sí o no, cal un verb introductor adequat seguit del nexe corresponent.',
      question:'Tria el marcador introductori correcte:',
      sentence:'«Tens el document?» → Em ___ si tenia el document.',
      display:'marcador d\'interrogativa indirecta de sí/no', answers:['va preguntar','va demanar'],
      variants:[
        { sentence:'«Has acabat la feina?» → Em ___ si havia acabat la feina.', display:'marcador d\'interrogativa indirecta de sí/no', answers:['va preguntar','va demanar'] },
        { sentence:'«Veniu demà?» → Ens ___ si veníem l\'endemà.', display:'marcador d\'interrogativa indirecta de sí/no', answers:['va preguntar','va demanar'] },
      ],
      theory:'Interrogatives indirectes de sí/no → «preguntar si». Parcials → «preguntar on/quan/com». No s\'usa «dir que» per a preguntes.', example:'Va preguntar si havia acabat. / Va preguntar quan vindria.' },
    { id:'c1-ei7', type:'reading', level:'c1', category:'Estil indirecte',
      text:'En la roda de premsa, la ministra va afirmar que les mesures entrarien en vigor el mes següent. Va explicar que el govern havia treballat durant mesos en la proposta i que confiava que els resultats serien positius. Quan un periodista li va preguntar si hi hauria exempcions, va respondre que aquella decisió s\'estudiava encara.',
      question:'Quins canvis s\'han produït en passar de discurs directe a indirecte?',
      options:['Cap canvi: el text original ja estava redactat en estil indirecte','Els temps verbals s\'han desplaçat i els adverbis s\'han adaptat','Només han canviat els pronoms personals i els noms propis'],
      correct:1, theory:'«Entraran» → «entrarien» (cond.); «hem treballat» → «havia treballat» (plusq.); «el proper mes» → «el mes següent» (adverbi adaptat).', example:'Identifica cada canvi de temps verbal al text.' },

    // PASSIVA I IMPERSONAL
    { id:'c1-pi1', type:'choice', level:'c1', category:'Passiva i impersonal',
      question:'Quina és la construcció preferida en català per expressar passiva sense agent?',
      text:'En català, hi ha dues maneres d\'expressar la passiva. Una és la més habitual en tota mena de registres; l\'altra és correcta, però més restringida. Tria com traduiries: «El projecte fue aprobado».',
      options:['El projecte va ser aprovat.','Es va aprovar el projecte.','El projecte ha sigut aprovat.'],
      correct:1, variants:[
        { options:['Es va aprovar el projecte.','El projecte ha sigut aprovat.','El projecte va ser aprovat.'], correct:0 },
        { question:'Quina és la construcció preferida en català per expressar passiva sense agent? Tria com traduiries «La decisión fue aprobada»:', text:"En català, hi ha dues maneres d'expressar la passiva. Una és la més habitual en tota mena de registres; l'altra és correcta, però més restringida.", options:['La decisió ha sigut aprovada.','La decisió va ser aprovada.','Es va aprovar la decisió.'], correct:2, theory:"El català prefereix la passiva reflexa (es + verb) quan l'agent és irrellevant: és la més habitual en tota mena de registres. La passiva amb «ser» («va ser aprovada», «ha sigut aprovada») és correcta, però menys habitual. «Sigut» és una variant del participi de «ser», tan correcta com «estat»." },
      ],
      theory:"El català prefereix la passiva reflexa (es + verb) quan l'agent és irrellevant: és la més habitual en tota mena de registres. La passiva amb «ser» («va ser aprovat», «ha sigut aprovat») és correcta, però menys habitual. «Sigut» és una variant del participi de «ser», tan correcta com «estat».", example:'Es van prendre mesures. / Es va signar l\'acord. / Es va decidir ajornar.' },
    { id:'c1-pi2', type:'fill', level:'c1', category:'Passiva i impersonal',
      text:'La passiva reflexa amb «es» fa concordar el verb amb allò que rep l\'acció, sense esmentar qui la fa.',
      question:'Completa amb la forma de passiva reflexa correcta:',
      sentence:'___ moltes entrades per al concert en poques hores.',
      display:'vendre (passiva reflexa, plural)', answers:['Es van vendre','Van vendre\'s','S\'han venut'],
      variants:[
        { sentence:'___ diverses mesures durant la reunió d\'ahir.', display:'aprovar (passiva reflexa, plural)', answers:['Es van aprovar','Van aprovar-se','S\'han aprovat'] },
        { sentence:'___ tots els documents abans del termini.', display:'signar (passiva reflexa, plural)', answers:['Es van signar','Van signar-se','S\'han signat'] },
      ],
      theory:'Passiva reflexa: «es + verb». Quan el CD és plural, el verb concorda: «Es van vendre moltes entrades» (plural).', example:'Es van vendre totes les entrades. / Es van aprovar les mesures.' },
    { id:'c1-pi3', type:'choice', level:'c1', category:'Passiva i impersonal',
      question:'Quina construcció és la més adequada per a una norma general en text institucional?',
      text:'En textos institucionals i normatius, la construcció impersonal amb «es» aporta objectivitat evitant designar un subjecte específic: és la marca d\'un text oficial i formal.',
      options:['Els estudiants han d\'entregar els treballs abans del dia 15.','S\'han d\'entregar els treballs abans del dia 15.','Tu has d\'entregar els treballs el dia 15.'],
      correct:1, variants:[
        { options:['S\'han d\'entregar els treballs abans del dia 15.','Tu has d\'entregar els treballs el dia 15.','Els estudiants han d\'entregar els treballs abans del dia 15.'], correct:0 },
        { question:'Quina construcció és la més adequada per a una norma general en text institucional?', options:['Tots heu de lliurar el mòbil en arribar.','Us demano que em lliureu el mòbil en arribar.','S\'ha de lliurar el mòbil en arribar.'], correct:2 },
      ],
      theory:'Per a normes generals, la impersonal amb «es/se» evita mencionar l\'agent i dona un to objectiu i institucional.', example:'S\'ha de presentar la documentació. / Es recomana llegir les instruccions.' },
    { id:'c1-pi4', type:'fill', level:'c1', category:'Passiva i impersonal',
      question:'Completa amb l\'auxiliar de passiva perifràstica correcte:',
      sentence:'El premi ___ concedit pel jurat a la millor novel·la de l\'any.',
      display:'auxiliar de passiva perifràstica (passat)',
      answers:['va ser','fou'],
      theory:'Passiva perifràstica: subjecte pacient + «ser» conjugat + participi concordat + «per» + agent. «Va ser concedit» (masc. sing.). «Van ser concedits» (masc. pl.).', example:'El premi va ser concedit. / Les mesures van ser aprovades. / L\'acord va ser signat.' },
    { id:'c1-pi5', type:'choice', level:'c1', category:'Passiva i impersonal',
      question:'Quina frase usa incorrectament la passiva?',
      text:'La passiva pronominal («es van publicar») no admet la combinació de dos auxiliars alhora. Identifica quina de les opcions barreja incorrectament dos elements passius.',
      options:['Es van publicar els resultats ahir.','Va ser decidit no fer canvis.','Es van ser aprovades les mesures.'],
      correct:2, variants:[
        { options:['Es van ser aprovades les mesures.','Es van publicar els resultats ahir.','Va ser decidit no fer canvis.'], correct:0 },
        { question:'Quina frase usa incorrectament la passiva?', options:['Es van publicar els resultats.','Van ser aprovades les mesures.','Es van ser presentades les conclusions.'], correct:2, theory:"«Es van ser presentades» combina impròpiament passiva reflexa i perifràstica. Cal usar-ne una sola: «Es van presentar» o «Van ser presentades»." },
      ],
      theory:'«Es van ser aprovades» combina impropriament passiva reflexa i perifràstica. Cal usar-ne una sola: «Es van aprovar» O «Van ser aprovades».', example:'Correcte: Es van aprovar / Van ser aprovades. Incorrecte: *Es van ser aprovades.' },
    { id:'c1-pi6', type:'fill', level:'c1', category:'Passiva i impersonal',
      text:'Les construccions impersonals amb «es» expressen normes o prohibicions sense identificar un subjecte concret.',
      question:'Omple amb la forma impersonal correcta:',
      sentence:'En aquest museu no ___ fer fotografies amb flaix.',
      display:'impersonal amb «es» + infinitiu (no permetre)', answers:['es permet','es deixa','es pot'],
      variants:[
        { sentence:'En aquesta biblioteca no ___ parlar en veu alta.', display:'impersonal amb «es» + infinitiu (no permetre)', answers:['es permet','es deixa','es pot'] },
        { sentence:'En tot el recinte esportiu no ___ fumar.', display:'impersonal amb «es» + infinitiu (no permetre)', answers:['es permet','es deixa','es pot'] },
      ],
      theory:'Impersonal normativa: «no es + verb conjugat» o «no es pot + infinitiu». El verb va en singular quan no hi ha subjecte gramatical explícit.', example:'No es permet fumar. / Es recomana reservar. / No es pot aparcar aquí.' },
    { id:'c1-pi7', type:'reading', level:'c1', category:'Passiva i impersonal',
      text:'L\'acord va ser signat per tots els membres del consell. En la mateixa sessió, es van aprovar tres resolucions addicionals i es va decidir convocar una nova reunió. Cal destacar que no es va plantejar cap objecció formal per part dels assistents.',
      question:'Quines construccions passives i impersonals s\'usen al text i per a quina funció?',
      options:['Només passiva perifràstica, perquè totes les accions tenen un agent explícit','Perifràstica per destacar l\'agent; pronominal i impersonal per centrar-se en l\'acció','Perifràstica per amagar l\'agent; pronominal i impersonal per destacar qui actua'],
      correct:1, theory:'«Va ser signat pel consell» (perifràstica: agent rellevant) / «Es van aprovar», «es va decidir», «es va plantejar» (reflexa: agent irrellevant).', example:'Perifràstica quan l\'agent és important; reflexa quan no ho és.' },

    // +1 exercici per a categories existents amb 5 exercicis
    { id:'c1-arg6', type:'choice', level:'c1', category:'Argumentació',
      question:'Quina estratègia argumentativa s\'usa en: «Certament, hi ha arguments a favor. Tanmateix, les evidències apunten en la direcció contrària»?',
      text:'Fixa\'t en el connector que obre cada frase i en la relació que estableix entre les dues.',
      options:['Refutació directa sense concessions','Concessió retòrica seguida de contraargument','Simple enumeració de dues posicions'],
      correct:1, variants:[
        { options:['Concessió retòrica seguida de contraargument','Refutació directa sense concessions','Simple enumeració de dues posicions'], correct:0 },
        { options:['Simple enumeració de dues posicions','Refutació directa sense concessions','Concessió retòrica seguida de contraargument'], correct:2 },
      ],
      theory:'La concessió retòrica («certament») reconeix la posició contrària sense abandonar la pròpia, i el contraargument («tanmateix») reorienta el discurs. És una marca de maduresa argumentativa.', example:'«És cert que X. No obstant, cal tenir present que Y.»' },
    { id:'c1-crit6', type:'choice', level:'c1', category:'Comprensió crítica',
      question:'Quin recurs usa l\'autor en: «Paradoxalment, com menys s\'hi pensa, millor es resol»?',
      text:'Fixa\'t en la relació entre «menys» i «millor». Què vol fer veure l\'autor?',
      options:['Una contradicció lògica que invalida tot el raonament','Una afirmació que sembla contradir el sentit comú però és certa','Una ironia: l\'autor vol fer entendre just el contrari del que diu'],
      correct:1, variants:[
        { options:['Una afirmació que sembla contradir el sentit comú però és certa','Una contradicció lògica que invalida tot el raonament','Una ironia: l\'autor vol fer entendre just el contrari del que diu'], correct:0 },
        { options:['Una ironia: l\'autor vol fer entendre just el contrari del que diu','Una contradicció lògica que invalida tot el raonament','Una afirmació que sembla contradir el sentit comú però és certa'], correct:2 },
      ],
      theory:'La paradoxa aparent («paradoxalment + afirmació contraintuïtiva») és un recurs que capta l\'atenció i suggereix una veritat no òbvia. Al C1 cal identificar la intenció darrere del recurs retòric.', example:'«Paradoxalment, la simplicitat és el concepte més complex d\'assolir.»' },
    { id:'c1-pro6', type:'choice', level:'c1', category:'Producció formal',
      question:'Quina fórmula de tancament és la més adequada per a un informe acadèmic?',
      text:'El tancament d\'un informe acadèmic recull la tesi principal sense afegir idees noves, usa un verb epistèmic impersonal i evita completament el registre col·loquial i les referències personals.',
      options:['Per acabar, vull agrair a tots els lectors l\'atenció que han dedicat a aquest informe.','Les consideracions anteriors permeten concloure que cal adoptar un enfocament integral.','Les consideracions anteriors obren, a més, un debat nou sobre el finançament del projecte.'],
      correct:1, variants:[
        { options:['Les consideracions anteriors permeten concloure que cal adoptar un enfocament integral.','Per acabar, vull agrair a tots els lectors l\'atenció que han dedicat a aquest informe.','Les consideracions anteriors obren, a més, un debat nou sobre el finançament del projecte.'], correct:0 },
        { question:'Quina fórmula de tancament és la més adequada per a un informe acadèmic?', options:['Moltes gràcies per l\'atenció; esperem que l\'informe us sigui útil.','Cal estudiar, a més, una qüestió nova: el finançament del projecte.','Es conclou, per tant, que cal adoptar un enfocament integral.'], correct:2 },
      ],
      theory:'El tancament d\'un informe formal recull la tesi amb un verb epistèmic impersonal, sense referències personals ni registre col·loquial.', example:'«Les dades permeten afirmar que...» / «Es conclou, per tant, que...»' },
    { id:'c1-rel6', type:'fill', level:'c1', category:'Oracions de relatiu',
      question:'Completa amb el relatiu de lloc que concorda amb l\'antecedent:',
      text:'Amb antecedent, un complement de lloc es pot introduir amb un adverbi invariable o amb un relatiu compost, que concorda amb l\'antecedent en gènere i nombre.',
      sentence:'La sala ___ es va celebrar la cerimònia era d\'un luxe inusitat.',
      display:'relatiu compost', answers:['en la qual','a la qual'],
      variants:[
        { sentence:'L\'edifici ___ treballa la delegació està al centre de la ciutat.', answers:['en el qual','al qual'] },
        { sentence:'El poble ___ va néixer és molt petit i tranquil.', answers:['en el qual','al qual'] },
      ],
      theory:'Relatius de lloc: l\'adverbi «on», invariable, és el més habitual. Amb antecedent també es pot fer servir una preposició amb «què» o amb «el qual», i aquest concorda amb l\'antecedent: la sala en la qual, l\'edifici en el qual.', example:'La ciutat on va néixer. / L\'empresa en la qual treballa.' },



    // +1 per categoria C1
    { id:'c1-sa7', type:'fill', level:'c1', category:'Subjuntiu avançat',
      question:'Completa amb la forma correcta del subjuntiu:',
      sentence:'Per molt que la professora ho ___, l\'alumne no ho entendrà.',
      display:'explicar (3a pers. sing. subjuntiu present)', answers:['expliqui','explique'],
      formes:{ 'explique':{ etiqueta:'valencià', nota:"«Explique» és el present de subjuntiu valencià, tan acceptable com «expliqui».", font:'GEIEC 5.3.3' } },
      variants:[
        { sentence:'Per molt que tu ___, no canviaràs la meva opinió.', display:'insistir (2a pers. sing. subjuntiu present)', answers:['insisteixis','insistisques','insistesquis'],
          formes:{ 'insistisques':{ etiqueta:'valencià', nota:"«Insistisques» és el present de subjuntiu valencià; el general és «insisteixis».", font:'GEIEC 5.3.2' },
            'insistesquis':{ etiqueta:'balear', nota:"«Insistesquis» és el present de subjuntiu balear; el general és «insisteixis».", font:'GEIEC 5.3.2' } } },
        { sentence:'Per molt que ell ___, no arribarà a temps a la cita.', display:'córrer (3a pers. sing. subjuntiu present)', answers:['corri','córrega'],
          formes:{ 'córrega':{ etiqueta:'valencià', nota:"En valencià «córrer» velaritza: «córrega». La forma general és «corri».", font:'GEIEC 5.5.1' } } },
      ],
      theory:'«Per molt que» + subjuntiu expressa una concessió hipotètica: sigui quin sigui el grau de l\'acció, el resultat no canvia.', example:'Per molt que corris, no arribaràs. / Per molt que estudiï, suspendrà.' },
    { id:'c1-cc7', type:'choice', level:'c1', category:'Connectors concessius',
      text:'No tots els connectors concessius expressen el mateix grau de realitat: alguns plantegen un fet constatat i d\'altres una hipòtesi.',
      question:'Quin connector introdueix una concessió real (no hipotètica)?',
      options:['Encara que + subjuntiu','Tot i que + indicatiu','Per molt que + subjuntiu'],
      correct:1, variants:[
        { options:['Tot i que + indicatiu','Encara que + subjuntiu','Per molt que + subjuntiu'], correct:0 },
        { options:['Per molt que + subjuntiu','Encara que + subjuntiu','Tot i que + indicatiu'], correct:2 },
      ],
      theory:'«Tot i que» + indicatiu expressa una concessió de fet real. «Encara que» i «per molt que» + subjuntiu expressen concessions hipotètiques o subjectives.', example:'Tot i que plou, sortim. (fet real) / Encara que plogués, sortiríem. (hipotètic)' },
    { id:'c1-lf7', type:'fill', level:'c1', category:'Lèxic formal',
      text:'Les expressions buides com «la cosa és que» se substitueixen en registre acadèmic per substantius precisos que condensen el contingut.',
      question:'Omple amb el substantiu formal precís:',
      sentence:'Una ___ de dades disponibles impedeix extreure conclusions definitives sobre el fenomen.',
      display:'substantiu precís (en lloc de «la cosa és que no tenim prous dades»)',
      answers:['insuficiència','manca','mancança','falta','absència','escassetat'],
      theory:'En registre acadèmic s\'eviten paraules buit (cosa, tema) i s\'usen substantius precisos. «La cosa és que no tenim dades» → «La insuficiència/manca de dades».', example:'La manca de dades... / La insuficiència d\'evidències... / L\'escassetat d\'informació...' },
    { id:'c1-ff7', type:'choice', level:'c1', category:'Frases fetes',
      text:'Les frases fetes tenen un significat figurat que no es dedueix del sentit literal de les paraules.',
      question:'Quina és la interpretació correcta de «posar-se les piles»?',
      options:['Comprar piles per a un dispositiu electrònic','Espavilar-se i posar-se a treballar amb energia','Preparar-se físicament per a una activitat esportiva'],
      correct:1, variants:[
        { options:['Espavilar-se i posar-se a treballar amb energia','Comprar piles per a un dispositiu electrònic','Preparar-se físicament per a una activitat esportiva'], correct:0 },
        { question:'Quina és la interpretació correcta de «perdre el fil»?', options:['Rendir-se i abandonar la tasca a mig fer','Deixar de seguir un raonament o una conversa','Treballar molt dur fins a l\'extenuació'], correct:1, theory:"«Perdre el fil» és una locució verbal que vol dir perdre el seguiment d'un raonament o d'una conversa.", example:"Parlava tan de pressa que vaig perdre el fil." },
      ],
      theory:'«Posar-se les piles» és una expressió col·loquial que vol dir afanyar-se, o sortir d\'una situació difícil amb una actitud desperta i diligent (CPNL). No és al DIEC.', example:'«Posa\'t les piles o no acabaràs mai el projecte.»' },
    { id:'c1-df7', type:'fill', level:'c1', category:'Derivació i flexió',
      question:'Forma el substantiu abstracte a partir del verb indicat:',
      sentence:'La ___ del text és imprescindible per entendre\'l bé.',
      display:'comprendre → substantiu abstracte de procés', answers:['comprensió'],
      variants:[
        { sentence:'La ___ del color depèn molt de la llum de l\'entorn.', display:'percebre → substantiu abstracte de procés', answers:['percepció'] },
        { sentence:'La ___ d\'aquest terme és massa ambigua i cal precisar-la.', display:'definir → substantiu abstracte de procés', answers:['definició'] },
      ],
      theory:'El sufix -ió/-sió/-ció forma substantius de procés o resultat a partir de verbs: comprendre→comprensió, decidir→decisió, actuar→actuació.', example:'comprendre→comprensió / percebre→percepció / definir→definició' },
    { id:'c1-pro7', type:'fill', level:'c1', category:'Producció formal',
      question:'Omple amb el nom que expressa el propòsit de l\'informe:',
      sentence:'El present informe té per ___ examinar l\'impacte de les polítiques lingüístiques en l\'educació secundària.',
      display:'nom que indica el propòsit de l\'informe',
      answers:['objecte','objectiu'],
      theory:'«Tenir per objecte + infinitiu» és la fórmula canònica per formular el propòsit d\'un informe acadèmic o institucional en català.', example:'El present estudi té per objecte analitzar... / La present anàlisi té per objecte avaluar...' },
    { id:'c1-pro8', type:'fill', level:'c1', category:'Producció formal',
      text:'En textos acadèmics extensos, les transicions entre apartats usen el participi en construcció absoluta per indicar que s\'ha tractat un punt i se\'n passa a un altre.',
      question:'Omple amb el participi de transició acadèmica adequat:',
      sentence:'___ els factors externs, cal examinar ara les causes internes del fenomen.',
      display:'participi en construcció absoluta (transició entre apartats)',
      answers:['Analitzats','Examinats','Vistos','Revisats','Tractats'],
      theory:'El participi absolut («Analitzats els factors...») és una marca de registre acadèmic formal. Equivalent a «Després d\'haver analitzat els factors...» però molt més concís i precís.', example:'Examinats els antecedents, cal centrar-se en les conseqüències. / Revisats els resultats, es conclou que...' },

    // ── FRASES FETES C1 — Dificultat augmentada ──────────────────────

    { id:'c1-ff8', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quina frase feta expressa millor la idea que algú va ignorar deliberadament tots els advertiments?',
      text:'El responsable ___ a totes les advertències del comitè de seguretat. Les tres frases fetes de les opcions descriuen actituds diferents: ignorar activament, perdre el seguiment, o tolerar una falta.',
      options:['va fer el sord','va perdre el fil','va fer els ulls grossos'],
      correct:0, variants:[
        { options:['va perdre el fil','va fer els ulls grossos','va fer el sord'], correct:2 },
        { options:['va fer els ulls grossos','va fer el sord','va perdre el fil'], correct:1 },
      ],
      theory:'«Fer el sord» significa ignorar deliberadament una petició o avís (negar-se a «escoltar»). «Fer els ulls grossos» és diferent: implica haver vist una falta però decidir no sancionar-la. «Perdre el fil» és perdre el seguiment d\'un raonament.',
      example:'Va fer el sord a totes les crítiques i va continuar endavant amb el seu pla original.' },

    { id:'c1-ff9', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quina diferència de significat hi ha entre «fer el sord» i «fer els ulls grossos»?',
      text:'Dues frases fetes que sovint es confonen. Pensa en quina situació faries servir cadascuna.',
      options:['«Fer el sord» és fingir que no se sent; «fer els ulls grossos», mirar amb sorpresa.','«Fer el sord» és no voler escoltar; «fer els ulls grossos», deixar passar una falta que s\'ha vist.','«Fer el sord» és deixar passar una falta que s\'ha vist; «fer els ulls grossos», no voler escoltar.'],
      correct:1, variants:[
        { options:['«Fer el sord» és no voler escoltar; «fer els ulls grossos», deixar passar una falta que s\'ha vist.','«Fer el sord» és deixar passar una falta que s\'ha vist; «fer els ulls grossos», no voler escoltar.','«Fer el sord» és fingir que no se sent; «fer els ulls grossos», mirar amb sorpresa.'], correct:0 },
        { options:['«Fer el sord» és deixar passar una falta que s\'ha vist; «fer els ulls grossos», no voler escoltar.','«Fer el sord» és fingir que no se sent; «fer els ulls grossos», mirar amb sorpresa.','«Fer el sord» és no voler escoltar; «fer els ulls grossos», deixar passar una falta que s\'ha vist.'], correct:2 },
      ],
      theory:'La distinció és semànticament rellevant: «fer el sord» → no vull rebre el missatge (negar-se a percebre). «Fer els ulls grossos» → he vist la irregularitat però la perdono o la deixo passar conscientment.',
      example:'«Va fer el sord a les meves crides d\'ajuda.» / «El supervisor va fer els ulls grossos davant l\'error del becari.»' },

    { id:'c1-ff10', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quina expressió indica que el model de gestió té greus problemes estructurals i és a punt de col·lapsar?',
      text:'Diverses locucions catalanes amb «fer» descriuen actituds o estats. Tria la que indica que un sistema pateix fallades greus i és a punt de col·lapsar.',
      options:['fa mans i mànigues','fa aigua','fa el sord'],
      correct:1, variants:[
        { options:['fa aigua','fa mans i mànigues','fa el sord'], correct:0 },
        { options:['fa el sord','fa mans i mànigues','fa aigua'], correct:2 },
      ],
      theory:'«Fer aigua» significa tenir fallades greus, estar a punt de fracassar o col·lapsar. «Fer mans i mànigues» és l\'esforç màxim per aconseguir alguna cosa (sentit positiu). «Fer el sord» és ignorar.',
      example:'El sistema de finançament fa aigua des de fa anys i cal una reforma urgent.' },

    { id:'c1-ff11', type:'fill', level:'c1', category:'Frases fetes',
      text:'El català té diverses locucions per dir que algú controla del tot una situació. Recorda-les senceres.',
      question:'Completa amb la locució correcta: «Amb aquell acord estratègic, la cooperativa ja ___ i ningú no li podia imposar res.»',
      sentence:'Amb aquell acord estratègic, la cooperativa ja ___ i ningú no li podia imposar res.',
      display:'locució que significa «tenir tot el control de la situació» (en present o en passat)',
      answers:['tenia la paella pel mànec','tallava el bacallà','té la paella pel mànec','talla el bacallà'],
      variants:[
        { question:'Completa amb la locució correcta: «Després de comprar la majoria d\'accions, aquell fons ja ___ dins el consell.»', sentence:'Després de comprar la majoria d\'accions, aquell fons ja ___ dins el consell.', display:'locució que significa «tenir tot el control de la situació» (en present o en passat)', answers:['tenia la paella pel mànec','tallava el bacallà','té la paella pel mànec','talla el bacallà'], accentsEstrictes:['té'] },
        { question:'Completa amb la locució correcta: «Al departament tothom sabia qui ___: era ella qui decidia de debò.»', sentence:'Al departament tothom sabia qui ___: era ella qui decidia de debò.', display:'locució que significa «tenir tot el control de la situació» (en present o en passat)', answers:['tenia la paella pel mànec','tallava el bacallà','té la paella pel mànec','talla el bacallà'], accentsEstrictes:['té'] },
      ],
      theory:'«Tenir la paella pel mànec» expressa que algú controla completament una situació. «Tallar el bacallà» és similar però emfatitza l\'autoritat de decisió dins un grup. Totes dues són vàlides aquí.',
      example:'Des que va assumir la presidència, ella tenia la paella pel mànec i ningú no gosava contradir-la.', accentsEstrictes:['té'] },

    { id:'c1-ff12', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quin refrany s\'aplica a una persona que vol gestionar deu projectes a la vegada i cap no li surt bé?',
      text:'Els refranys expressen saviesa popular de manera concisa. Cadascun d\'aquests tres es basa en una imatge física ben diferent: pensa quina situació descriu cadascuna.',
      options:[
        'De mica en mica s\'omple la pica.',
        'Qui molt abraça, poc estreny.',
        'Qui dia passa, any empeny.'
      ],
      correct:1, variants:[
        { options:['Qui molt abraça, poc estreny.','Qui dia passa, any empeny.','De mica en mica s\'omple la pica.'], correct:0 },
        { options:['Qui dia passa, any empeny.','De mica en mica s\'omple la pica.','Qui molt abraça, poc estreny.'], correct:2 },
      ],
      theory:'«Qui molt abraça, poc estreny» critica la dispersió d\'esforços: voler fer massa coses alhora porta a no fer-ne cap bé. «De mica en mica» elogia la constància progressiva. «Qui dia passa, any empeny» parla de la rapidesa amb què passa el temps.',
      example:'Ha obert tres negocis alhora i tots van malament. Qui molt abraça, poc estreny.' },

    { id:'c1-ff13', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quin refrany defensa que és millor tenir una cosa petita però segura que arriscar-se per una de gran i incerta?',
      text:'Identifica quin dels tres refranys expressa el principi de preferir la certesa petita a la possibilitat gran. Fixa\'t en la imatge que usa cada refrany per transmetre la seva idea.',
      options:[
        'Qui dia passa, any empeny.',
        'Més val un ocell a la mà que cent volant.',
        'El qui avisa no és traïdor.'
      ],
      correct:1, variants:[
        { options:['Més val un ocell a la mà que cent volant.','Qui dia passa, any empeny.','El qui avisa no és traïdor.'], correct:0 },
        { options:['El qui avisa no és traïdor.','Qui dia passa, any empeny.','Més val un ocell a la mà que cent volant.'], correct:2 },
      ],
      theory:'«Més val un ocell a la mà que cent volant» defensa la prudència: allò que tens assegurat val més que una promesa incerta, per gran que sigui. S\'usa per defensar opcions conservadores en negociació o presa de decisions.',
      example:'Podien arriscar-se per un contracte milionari incert, però van preferir renovar el client actual: més val un ocell a la mà que cent volant.' },

    { id:'c1-ff14', type:'reading', level:'c1', category:'Frases fetes',
      text:'La directora no té pèls a la llengua quan es tracta de dir el que pensa. Ahir, en plena reunió del consell, va declarar que el pla pressupostari feia aigua i que calia girar la truita abans no fos massa tard. Alguns membres no es van donar per al·ludits, però la majoria va entendre que el missatge anava directament per a ells.',
      question:'Quantes locucions idiomàtiques apareixen al text i quines són?',
      options:['Quatre: «no tenir pèls a la llengua», «fer aigua», «girar la truita» i «fer el sord».','Quatre: «no tenir pèls a la llengua», «fer aigua», «girar la truita» i «no donar-se per al·ludit».','Tres: «no tenir pèls a la llengua», «girar la truita» i «fer el sord».'],
      correct:1,
      theory:'Les quatre locucions presents: 1) «no tenir pèls a la llengua» (parlar sense embuts); 2) «fer aigua» (tenir greus problemes); 3) «girar la truita» (capgirar la situació); 4) «no donar-se per al·ludit» (fer com si no anés amb tu). «Fer el sord» no apareix al text.',
      example:'Per identificar locucions: cerca grups de paraules amb significat figurat (no literal) que funcionen com una unitat.' },

    { id:'c1-ff15', type:'fill', level:'c1', category:'Frases fetes',
      question:'Tria la col·locació lèxica correcta: «La portaveu va ___ la paraula per respondre les acusacions en la roda de premsa.»',
      sentence:'La portaveu va ___ la paraula per respondre les acusacions en la roda de premsa.',
      display:'verb de la col·locació amb «la paraula»',
      answers:['prendre'],
      variants:[
        { question:'Tria la col·locació lèxica correcta: «El consell va ___ una decisió històrica aquella tarda.»', sentence:'El consell va ___ una decisió històrica aquella tarda.', display:'verb de la col·locació amb «una decisió»', answers:['prendre'],
          theory:'Les decisions es PRENEN: el DIEC recull «prendre una decisió». No hi encaixen «*fer» ni el castellanisme «*tomar». El verb de la col·locació és fix.', example:'Van prendre una decisió difícil. / Cal prendre mesures urgents.' },
        { question:'Tria la col·locació lèxica correcta: «L\'alcalde va ___ la benvinguda als nous veïns del municipi.»', sentence:'L\'alcalde va ___ la benvinguda als nous veïns del municipi.', display:'verb de la col·locació amb «la benvinguda»', answers:['donar'],
          theory:'La benvinguda es DONA. Amb el mateix substantiu no hi encaixen ni «*fer» ni «*prendre»: cada col·locació té el seu verb i no es dedueix del significat. També es dona el condol, l\'enhorabona i les gràcies.', example:'Va donar la benvinguda als assistents. / Li van donar el condol.' },
      ],
      theory:'«Prendre la paraula» (intervenir, parlar en una reunió) és la locució que recull el DIEC; amb «agafar» no hi és.',
      example:'El president de la comissió va prendre la paraula per tancar el debat. / En el parlament, es demana la paraula abans de prendre-la.' },

    { id:'c1-ff16', type:'choice', level:'c1', category:'Frases fetes',
      question:'Quin és el significat precís de «ficar el nas en alguna cosa»?',
      text:'Moltes locucions parteixen d\'una part del cos i la fan servir en sentit figurat. Quin comportament descriu aquesta?',
      options:['Deixar-se veure a penes, de tant en tant.','Intervenir en un afer sense tenir-hi cap dret.','Notar de seguida que alguna cosa no va bé.'],
      correct:1, variants:[
        { options:['Intervenir en un afer sense tenir-hi cap dret.','Deixar-se veure a penes, de tant en tant.','Notar de seguida que alguna cosa no va bé.'], correct:0 },
        { options:['Notar de seguida que alguna cosa no va bé.','Deixar-se veure a penes, de tant en tant.','Intervenir en un afer sense tenir-hi cap dret.'], correct:2 },
      ],
      theory:'«Ficar el nas en alguna cosa» vol dir intervenir-hi sense tenir-hi dret: ficar-se on no el demanen. Si és a tot arreu, «ficar el nas per tot arreu», és tafanejar-ho tot. No s\'ha de confondre amb «tenir nas», que vol dir ser perspicaç.',
      example:'No fiquis el nas en els afers dels veïns: no és cosa teva.' },

    { id:'c1-ff17', type:'fill', level:'c1', category:'Frases fetes',
      text:'En registre institucional, la locució «fer mans i mànigues» se sol substituir per un equivalent formal que expressa el màxim esforç.',
      question:'Omple amb l\'equivalent formal de «fer mans i mànigues»:',
      sentence:'L\'empresa va ___ tots els recursos disponibles per implementar el projecte.',
      display:'equivalent formal de «fer mans i mànigues» (verb precís)',
      answers:['mobilitzar','desplegar','activar'],
      theory:'«Fer mans i mànigues» = mobilitzar el màxim d\'esforços i recursos. En registre institucional: «mobilitzar tots els recursos», «desplegar el màxim d\'esforços», «activar tots els mecanismes disponibles».', example:'L\'equip va mobilitzar tots els recursos per resoldre la crisi. / Va desplegar el màxim d\'esforços.' },

    { id:'c1-ff18', type:'reading', level:'c1', category:'Frases fetes',
      text:'En les negociacions laborals, la patronal va decidir anar pel dret: va posar les cartes sobre la taula i va deixar clar qui tallava el bacallà. Els sindicats, que no s\'esperaven tanta contundència, van fer mans i mànigues per contrarestar la proposta, però eren conscients que tenien poca tela per tallar. Finalment, com que no volien sortir perdent, van optar per acceptar una part de les condicions: al cap i a la fi, més val un ocell a la mà que cent volant.',
      question:'Quina locució del text indica que algú va ser molt directe i transparent en les seves intencions?',
      options:[
        'Únicament «tallar el bacallà».',
        '«Anar pel dret» i «posar les cartes sobre la taula».',
        '«Fer mans i mànigues» i «tenir poca tela per tallar».'
      ],
      correct:1,
      theory:'«Anar pel dret» (actuar sense rodeos) i «posar les cartes sobre la taula» (ser transparent sobre les intencions pròpies) expressen totes dues directesa i transparència. «Tallar el bacallà» indica poder de decisió, no transparència.',
      example:'«Anar pel dret» i «posar les cartes sobre la taula» s\'usen sovint juntes per emfatitzar una actitud franca i sense subterfugis.' },

    { id:'c1-ff19', type:'fill', level:'c1', category:'Frases fetes',
      question:'Reformula la locució «no tenir pèls a la llengua» per incloure-la en un informe acadèmic sobre comunicació corporativa.',
      sentence:'La cultura de la transparència requereix professionals que s\'expressin amb ___ i que no defugin les qüestions difícils.',
      display:'expressió formal equivalent a «no tenir pèls a la llengua»',
      answers:['total franquesa','plena franquesa','franquesa i claredat','claredat i franquesa','franquesa','sinceritat'],
      variants:[
        { question:'Reformula la locució «fer els ulls grossos» per a un informe sobre control intern.', sentence:'Un sistema d\'auditoria rigorós no pot ___ les irregularitats detectades en els comptes.', display:'expressió formal equivalent a «fer els ulls grossos»', answers:['passar per alt','ignorar','tolerar','obviar'],
          theory:'«Fer els ulls grossos» → en registre formal: «passar per alt», «ignorar», «tolerar», «obviar». Vol dir fer veure que no es veu una irregularitat. En un informe de control intern la locució literal desentona.', example:'Formal: «L\'auditoria no pot passar per alt les desviacions detectades.»' },
        { question:'Reformula la locució «anar al gra» per a un manual d\'estil professional.', sentence:'Un bon informe ha d\'exposar les conclusions amb ___, sense divagacions innecessàries.', display:'expressió formal equivalent a «anar al gra»', answers:['concisió','brevetat','claredat'],
          theory:'«Anar al gra» → en registre formal, el nom que en recull el sentit: «concisió», «brevetat», «claredat». La locució descriu anar de dret a l\'essencial sense preàmbuls.', example:'Formal: «Exposar les conclusions amb concisió, sense digressions.»' },
      ],
      theory:'«No tenir pèls a la llengua» → en registre formal: «expressar-se amb total franquesa», «parlar sense eufemismes», «adoptar una comunicació directa». En un text acadèmic o institucional, la locució se sol substituir per un equivalent més neutre.',
      example:'Formal: «Expressar-se amb total franquesa i sense eufemismes.» / Molt formal: «Adoptar una comunicació directa i transparent, sense ambigüitats.»' },


    // ── ALTRES CATEGORIES C1 — Dificultat augmentada ─────────────────

    { id:'c1-sa8', type:'choice', level:'c1', category:'Subjuntiu avançat',
      question:'Tria la forma verbal correcta. «Per molt que ___ l\'informe, no convencerà el consell sense dades sòlides.»',
      text:'«Per molt que» introdueix una concessió que pondera el grau: per molt que es faci una cosa, el resultat no canvia.',
      options:['presenti','presenta','presentarà'],
      correct:0, variants:[
        { options:['presenta','presenti','presentarà'], correct:1 },
        { options:['presentarà','presenta','presenti'], correct:2 },
      ],
      theory:'«Per molt que» expressa una concessió graduada i, amb aquest valor ponderatiu, va amb subjuntiu, a diferència de «tot i que» (que pot portar indicatiu si és un fet real). «Per molt que» + subjuntiu = malgrat qualsevol grau de l\'acció, el resultat no canvia.',
      example:'Per molt que ho expliqui, no l\'entendrà. / Per molt que treballin, no acabaran a temps.' },

    { id:'c1-sa9', type:'fill', level:'c1', category:'Subjuntiu avançat',
      text:'Quan plantegem una hipòtesi impossible referida al passat, la part introduïda per «si» demana un temps verbal compost concret.',
      question:'Completa amb la forma correcta per a una condicional irreal en el passat:',
      sentence:'Si el comitè ___ (revisar) l\'informe amb prou antelació, els errors s\'haurien detectat abans.',
      display:'revisar — plusquamperfet de subjuntiu (3a pers. sg.)',
      answers:['hagués revisat','haguera revisat'],
      formes:{ 'haguera revisat':{ etiqueta:'valencià', nota:"«Haguera» és l'imperfet de subjuntiu valencià de «haver», d'ús en tots els registres; la forma general és «hagués».", font:'GEIEC 5.3.3, quadre 104' } },
      variants:[
        { sentence:'Si tu ___ (estudiar) una mica més, hauries aprovat l\'examen sense problemes.', display:'estudiar — plusquamperfet de subjuntiu (2a pers. sg.)', answers:['haguessis estudiat','hagueres estudiat'],
          formes:{ 'hagueres estudiat':{ etiqueta:'valencià', nota:"«Hagueres» és l'imperfet de subjuntiu valencià de «haver», d'ús en tots els registres; la forma general és «haguessis».", font:'GEIEC 5.3.3' } }, accentsEstrictes:[] },
        { sentence:'Si ___ (saber) la veritat a temps, no hauríem signat aquell contracte.', display:'saber — plusquamperfet de subjuntiu (1a pers. pl.)', answers:['haguéssim sabut','haguérem sabut'],
          formes:{ 'haguérem sabut':{ etiqueta:'valencià', nota:"«Haguérem» és l'imperfet de subjuntiu valencià de «haver» (no el passat simple); la forma general és «haguéssim».", font:'GEIEC 5.3.3' } }, accentsEstrictes:[] },
      ],
      theory:'Condicional irreal en el passat: si + plusquamperfet de subjuntiu (hagués/haguessis/hagués/haguéssim/haguéssiu/haguessin + participi). L\'apòdosi porta el condicional compost: «haurien + participi».',
      example:'Si hagués sabut la veritat, hauria actuat d\'una altra manera. / Si haguéssiu avisat, ho hauríem evitat.', accentsEstrictes:['hagués'] },

    { id:'c1-cc8', type:'choice', level:'c1', category:'Connectors concessius',
      question:'Quina diferència hi ha entre «si bé» i «tot i que»?',
      text:'No tots els connectors concessius són intercanviables: el mode verbal que admeten els diferencia.',
      options:[
        'No hi ha cap diferència: tots dos admeten exactament els mateixos modes verbals i les mateixes construccions.',
        '«Si bé» només introdueix fets, amb indicatiu o sense verb; «tot i que» també pot anar amb subjuntiu.',
        '«Si bé» va sempre amb subjuntiu, fins i tot amb fets reals; «tot i que» va sempre amb indicatiu.'
      ],
      correct:1, variants:[
        { options:['«Si bé» només introdueix fets, amb indicatiu o sense verb; «tot i que» també pot anar amb subjuntiu.','No hi ha cap diferència: tots dos admeten exactament els mateixos modes verbals i les mateixes construccions.','«Si bé» va sempre amb subjuntiu, fins i tot amb fets reals; «tot i que» va sempre amb indicatiu.'], correct:0 },
        { options:['«Si bé» va sempre amb subjuntiu, fins i tot amb fets reals; «tot i que» va sempre amb indicatiu.','No hi ha cap diferència: tots dos admeten exactament els mateixos modes verbals i les mateixes construccions.','«Si bé» només introdueix fets, amb indicatiu o sense verb; «tot i que» també pot anar amb subjuntiu.'], correct:2 },
      ],
      theory:'«Si bé» només introdueix fets: va amb indicatiu o sense verb («si bé amb una mica de retard»). «Tot i que» va sobretot amb indicatiu, però també admet el subjuntiu. Cap dels dos no té cap marca de registre.',
      example:'Si bé els resultats milloren, persisteix la incertesa. / Tot i que els resultats millorin, cal prudència.' },

    { id:'c1-arg7', type:'reading', level:'c1', category:'Argumentació',
      text:'«Si permetem que els joves abandonin els estudis obligatoris, demà tindrem una societat analfabeta. Per tant, és imperatiu reforçar els mecanismes de control i sanció als centres educatius.»',
      question:'Quina fal·làcia argumentativa conté aquest raonament?',
      options:['Argumentum ad hominem: ataca la persona en lloc de l\'argument.','Pendent lliscant: suposa, sense provar-ho, que un pas petit durà a un desastre.','Fal·làcia de la falsa dicotomia: presenta dues opcions com les úniques possibles.'],
      correct:1,
      theory:'La fal·làcia del «pendent lliscant» pressuposa que un pas moderat portarà inevitablement a una conseqüència extrema (aquí: abandó escolar → analfabetisme total), sense justificar els passos intermedis. Al C1 cal identificar i evitar aquesta estructura en la pròpia argumentació.',
      example:'Estructura pendent lliscant: «Si X → inevitablement → Y extrem». La detecció requereix preguntar: on és la justificació de cada pas de la cadena causal?' },

    { id:'c1-lf8', type:'fill', level:'c1', category:'Lèxic formal',
      text:'L\'estil acadèmic comprimeix oracions verbals en estructures nominals: el verb «aplicar» es converteix en el nom «aplicació».',
      question:'Omple amb la nominalització correcta:',
      sentence:'La ___ d\'increment fiscal va ser adoptada amb l\'objectiu de reducció del dèficit públic.',
      display:'nominalització de «decidir» (nom d\'acció)',
      answers:['decisió','resolució'],
      theory:'La nominalització encadenada (verb → nom + nom complement) és la marca distintiva del registre acadèmic dens. «Van decidir incrementar» → «la decisió d\'increment».', example:'decidir → decisió / incrementar → increment / reduir → reducció / adoptar → adopció.' },

    { id:'c1-pi8', type:'choice', level:'c1', category:'Passiva i impersonal',
      question:'Quina frase usa correctament la passiva reflexa amb concordança de nombre?',
      text:'En la passiva reflexa, el verb concorda en nombre amb el subjecte pacient, tant si va davant com si va darrere: «es van vendre totes les entrades» (plural), «es va vendre una entrada» (singular).',
      options:[
        'Aquestes mesures es va prendre per resoldre la situació.',
        'Aquestes mesures es van prendre per resoldre la situació.',
        'Aquestes mesures van prendre per resoldre la situació.'
      ],
      correct:1, variants:[
        { options:['Aquestes mesures es van prendre per resoldre la situació.','Aquestes mesures es va prendre per resoldre la situació.','Aquestes mesures van prendre per resoldre la situació.'], correct:0 },
        { question:'Quina frase usa correctament la passiva reflexa amb concordança de nombre?', options:['Els resultats van publicar ahir.','Els resultats es va publicar ahir.','Els resultats es van publicar ahir.'], correct:2 },
      ],
      theory:'En la passiva reflexa (es + verb), el verb concorda en nombre amb el subjecte pacient: «aquestes mesures es van prendre» (plural), «aquesta mesura es va prendre» (singular). Sense «es», la frase no és passiva. En els parlars nord-occidentals, si el nom va darrere del verb, també és correcte no concordar-hi: «es va prendre mesures». Davant de consonant, «se» («se van prendre») és viu en part del valencià, del balear i del gironí, i hi és acceptable a la llengua oral; en els registres formals és preferible «es». Davant de [s], «se» és la forma habitual: «se celebra».',
      example:'Es va aprovar la mesura (subjecte sing.) / Es van aprovar les mesures (subjecte pl.).' },

  ],

  // ── MÒDUL NOVETATS IEC ──────────────────────────────────────
  // Fonts verificades: OIEC § 3.1.3 (quadre 32), § 4.3.1-4.3.2;
  // Novetats de l'Ortografia catalana (IEC, 2021); Act_OIEC_1 (2021).
  // Vegeu Recursos\OIEC\parells_abans_ara.md
  iec: [

    // ── ELS DIACRÍTICS QUE QUEDEN ──
    { id:'iec-dq1', type:'choice', level:'iec', category:'Els diacrítics que queden',
      question:'Quin d\'aquests grups conté només mots que conserven l\'accent diacrític?',
      text:'Tots els mots apareixen escrits amb accent, però només en un dels grups totes les grafies són vigents: als altres, l\'accent és el diacrític antic que va caure el 2016.',
      options:['bé, món i sòl','sóc, vés i dóna','nét, ós i móra'],
      correct:0,
      variants:[
        { options:['vénen, véns i fóra','déu, pèl i vós','móra, bóta i mòlt'], correct:1 },
        { options:['bóta, mòlt i vés','nét, sóc i ós','més, sé i té'], correct:2 },
      ],
      theory:"La llista vigent té quinze mots, memoritzables en grups de tres: bé-déu-és · mà-més-món · pèl-què-sé · sí-sòl-són · té-ús-vós. Tota la resta de diacrítics van desaparèixer amb l'ortografia del 2016.", example:'Ho ha fet bé. / La fi del món. / El preu del sòl.' },

    { id:'iec-dq2', type:'fill', level:'iec', strictAccents:true, category:'Els diacrítics que queden',
      question:'Escriu el mot adequat (amb accent o sense):',
      sentence:"El ramat de ___ pastura vora el riu.",
      display:'anyells (en plural)',
      answers:['bens'],
      variants:[
        { sentence:"Va declarar tots els seus ___ immobles a Hisenda.", display:'propietats, riqueses (en plural)', answers:['béns'] },
        { sentence:"Aquest arròs t'ha quedat molt ___.", display:'adverbi de manera', answers:['bé'] },
      ],
      theory:"«Bé» (avantatge, riquesa; adverbi) duu accent i el conserva al plural: béns. «Be» (anyell; la lletra b) no en duu: bens, bes. El plural manté l'accent només quan xoca gràficament amb el del mot sense accent (béns/bens). Compte: «mà» i «món» NO el conserven (mans, mons), perquè aquests plurals no topen amb cap homògraf — el plural de «ma» és «mes» i el de «mon», «mos».", example:'Ho faig pel teu bé. / Béns immobles. / Un ramat de bens. / Les mans, els mons (sense accent).' },

    { id:'iec-dq3', type:'fill', level:'iec', strictAccents:true, category:'Els diacrítics que queden',
      question:'Escriu el mot adequat (amb accent o sense):',
      text:'El context decideix si toca la forma amb diacrític o la forma sense.',
      sentence:"L'aigua d'aquesta ___ termal surt a seixanta graus.",
      display:'font natural d\'aigua',
      answers:['deu'],
      variants:[
        { sentence:"Els ___ grecs vivien al mont Olimp.", display:'divinitats (en plural)', answers:['déus'] },
        { sentence:"Em ___ cent euros des de divendres passat.", display:'verb deure, 2a persona singular', answers:['deus'] },
      ],
      theory:"«Déu» només duu accent quan vol dir 'divinitat' (plural déus, amb accent conservat). La font (una deu), el número 10 i les formes del verb deure s'escriuen sense.", example:'Creure en Déu. / Una deu termal. / Em deus diners.' },

    { id:'iec-dq4', type:'fill', level:'iec', strictAccents:true, category:'Els diacrítics que queden',
      question:'Escriu el mot adequat (amb accent o sense):',
      text:'El context decideix si toca la forma amb diacrític o la forma sense.',
      sentence:"El preu del ___ urbà ha pujat molt en aquesta ciutat.",
      display:'terreny (singular)',
      answers:['sòl'],
      variants:[
        { sentence:"Aquesta planta només creix en ___ sorrencs.", display:'terrenys (en plural)', answers:['sòls'] },
        { sentence:"Després de la tempesta ha sortit el ___.", display:'l\'astre que ens il·lumina', answers:['sol'] },
      ],
      theory:"«Sòl» ('terreny') duu accent — és l'únic cas de la llista on s'accentua el mot MENYS freqüent — i el conserva al plural: sòls. «Sol» (astre, nota musical, adjectiu, verb soler) no en duu.", example:'Un sòl fèrtil. / La llum del sol. / Es troba molt sol.' },

    { id:'iec-dq5', type:'fill', level:'iec', strictAccents:true, category:'Els diacrítics que queden',
      question:'Escriu el mot adequat (amb accent o sense):',
      text:'El context decideix si toca la forma amb diacrític o la forma sense.',
      sentence:"No sé de ___ em parles.",
      display:'darrere preposició',
      answers:['què'],
      variants:[
        { sentence:"El llibre ___ llegeixo és apassionant.", display:'relatiu sense preposició', answers:['que'] },
        { sentence:"Quan acabi la reunió, ja em diràs el ___.", display:'el quid de la qüestió', answers:['què'] },
      ],
      theory:"«Què» duu accent quan és interrogatiu, exclamatiu, relatiu precedit de preposició (amb què, de què) o nom ('el quid': el què). «Que» relatiu sense preposició, conjunció o quantitatiu no en duu.", example:'El martell amb què han picat. / El vestit que portes. / Ja em diràs el què.' },

    { id:'iec-dq6', type:'reading', level:'iec', category:'Els diacrítics que queden',
      text:"És tard i tinc molta son, però sé que una tassa de te em farà bé. Al món no hi ha res més reconfortant.",
      question:'Per què s\'accentuen «és», «sé», «bé», «món» i «més» en aquest text?',
      options:[
        'Tenen un homògraf que s\'escriu igual però significa una altra cosa',
        'Són mots aguts acabats en vocal i segueixen la regla general d\'accentuació',
        'La reforma del 2016 els va afegir de nou a la llista de mots accentuats'
      ],
      correct:0,
      theory:"Els cinc són a la llista dels quinze diacrítics: es distingeixen d'un homògraf (es, se, be, mon, mes). En canvi, «son» (ganes de dormir) i «te» (infusió) s'escriuen sense accent perquè són les formes sense diacrític dels parells són/son i té/te.", example:'Tinc son (ganes de dormir) / Tots són aquí (verb ser). Una tassa de te / Té molta sort.' },

    // ── ELS DIACRÍTICS QUE HAN CAIGUT ──
    { id:'iec-dc1', type:'choice', level:'iec', category:'Els diacrítics que han caigut',
      question:'Quina és la grafia vigent?',
      text:'Jo ___ de Reus, i tu?',
      options:['soc','sóc','sòc'],
      correct:0,
      variants:[
        { text:'D\'on ___ els teus pares?', options:['vénen','venen','vènen'], correct:1 },
        { text:'___ a comprar pa abans que tanquin.', options:['Vés','Vès','Ves'], correct:2 },
      ],
      theory:"Les formes del verb ser (soc), venir (vens, venen) i l'imperatiu d'anar (ves) van perdre el diacrític el 2016: no són a la llista dels quinze. El context ja distingeix «soc de Reus» d'un soc de fusta, o «venen de França» de «venen fruita».", example:'Soc mestre. / Els meus cosins venen demà. / Ves-hi ara.' },

    { id:'iec-dc2', type:'choice', level:'iec', category:'Els diacrítics que han caigut',
      question:'Quina frase segueix del tot la normativa vigent?',
      options:[
        'La meva neta em dona la mà.',
        'La meva néta em dona la mà.',
        'La meva neta em dóna la mà.'
      ],
      correct:0,
      variants:[
        { options:['L\'ós bru viu als Pirineus.','L\'os bru viu als Pirineus.','L\'òs bru viu als Pirineus.'], correct:1 },
        { options:['Els nets vénen a dinar cada diumenge.','Els néts venen a dinar cada diumenge.','Els nets venen a dinar cada diumenge.'], correct:2, theory:"«Nets» (fills dels fills) i «venen» (verb venir) han perdut l'accent diacrític. Vigileu les frases mig actualitzades: una sola grafia antiga ja les fa incorrectes." },
      ],
      theory:"«Neta» (filla del fill), «dona» (verb donar) i «os» (animal) han perdut l'accent diacrític. «Mà», en canvi, és a la llista dels quinze i el manté. Vigileu les frases mig actualitzades: una sola grafia antiga ja les fa incorrectes.", example:'El net de la veïna. / Em dona bons consells. / Un os polar.' },

    { id:'iec-dc3', type:'choice', level:'iec', category:'Els diacrítics que han caigut',
      question:'Els compostos i derivats dels quinze mots amb diacrític no porten accent. Quina és la grafia vigent?',
      options:['adeu','adéu','adèu'],
      correct:0,
      variants:[
        { options:['rodamón','rodamon','rodamòn'], correct:1 },
        { options:['subsòl','sub-sol','subsol'], correct:2 },
      ],
      theory:"Encara que «déu» conservi l'accent, els seus compostos aglutinats no: adeu, adeu-siau, marededeu, pregadeu. El mateix passa amb rodamon (de món), a contrapel (de pèl) i entresol o subsol (de sòl). Només els compostos AMB guionet mantenen l'accent del component: déu-n'hi-do, cotó-en-pèl.", example:'Va dir adeu i va marxar. / Un rodamon incansable. / El pàrquing és al subsol.' },

    { id:'iec-dc4', type:'fill', level:'iec', strictAccents:true, category:'Els diacrítics que han caigut',
      question:'Escriu el mot segons la grafia vigent:',
      text:'Tots aquests mots duien accent diacrític fins al 2016.',
      sentence:"Per esmorzar he menjat pa amb mel i una ___ acabada de collir.",
      display:'fruita del romeguer o de la morera',
      answers:['mora'],
      variants:[
        { sentence:"El vi ha envellit dos anys dins una ___ de roure.", display:'recipient gran de fusta per al vi', answers:['bota'] },
        { sentence:"La farina no és res més que blat ___.", display:'participi del verb moldre', answers:['molt'] },
      ],
      theory:"«Móra» (fruita), «bóta» (recipient) i «mòlt» (participi de moldre) van perdre l'accent: ara s'escriuen com els seus antics homògrafs mora, bota i molt. El context desfà l'ambigüitat.", example:'Un pastís de mores. / Una bota de vi ranci. / Cafè molt fi, acabat de moldre.' },

    { id:'iec-dc5', type:'fill', level:'iec', strictAccents:true, category:'Els diacrítics que han caigut',
      question:'Escriu la forma verbal segons la grafia vigent:',
      text:'Tots aquests verbs duien accent diacrític fins al 2016.',
      sentence:"Els meus cosins ___ a sopar cada divendres.",
      display:'verb venir, 3a persona plural del present',
      answers:['venen'],
      variants:[
        { sentence:'Jo ___ la persona que tanca la botiga cada vespre.', display:'verb ser, 1a persona singular del present', answers:['soc'] },
        { sentence:"La padrina sempre em ___ bons consells.", display:'verb donar, 3a persona singular del present', answers:['dona'] },
      ],
      theory:"Véns/vénen, sóc i dóna/dónes s'escriuen ara sense accent: venen, soc, dona. La confusió possible amb «venen» (vendre), «soc» (de fusta) o «dona» (persona) es resol pel context, com passa amb la majoria d'homògrafs de la llengua.", example:'Venen de Girona (venir) / Venen pisos (vendre). Soc aquí. / Em dona la raó.' },

    { id:'iec-dc6', type:'reading', level:'iec', category:'Els diacrítics que han caigut',
      text:"El rodamon va dir adeu al seu net i se'n va anar a veure món.",
      question:'Per què «rodamon», «adeu» i «net» s\'escriuen sense accent, i «món» amb accent?',
      options:[
        'Els compostos i derivats no duen diacrític; «món» sí perquè és a la llista dels quinze',
        'És una errada del text: la grafia correcta és «rodamón», «adéu» i «nét» amb accent',
        'Perquè són mots plans i no s\'accentuen; «món» és agut i per això s\'accentua'
      ],
      correct:0,
      theory:"«Món» conserva el diacrític (llista dels quinze), però els seus compostos aglutinats (rodamon) el perden, igual que adeu (de déu) i net ('fill del fill', fora de la llista). L'accentuació general no hi té res a veure: tots són monosíl·labs o compostos.", example:'Fer la volta al món. / Un rodamon que ha vist món.' },

    // ── GUIONETS ALS COMPOSTOS ──
    { id:'iec-gc1', type:'choice', level:'iec', category:'Guionets als compostos',
      question:'Quina xifra està ben escrita en lletres?',
      options:['vint-i-quatre','vint i quatre','vintiquatre'],
      correct:0,
      variants:[
        { options:['tres cents deu','tres-cents deu','trescents deu'], correct:1 },
        { options:['seixanta dos','seixantados','seixanta-dos'], correct:2 },
      ],
      theory:"Els numerals duen guionet entre desena i unitat (vint-i-quatre, seixanta-dos) i entre unitat i «cents» (tres-cents). Truc escolar: D-U-C (desena-unitat, unitat-cents). Els derivats, en canvi, s'aglutinen: cinccentista, Noucentisme. Els noms de segle mantenen el guionet i van en minúscula: el cinc-cents (segle XVI), el nou-cents (segle XX) — a diferència del moviment artístic, el Noucentisme, que és nom propi.", example:'Vint-i-un anys. / Dues-centes persones. / La pintura del nou-cents. / El Noucentisme.' },

    { id:'iec-gc2', type:'choice', level:'iec', category:'Guionets als compostos',
      question:'Quina forma és correcta?',
      text:'Els turistes ___ han omplert la ciutat aquest estiu.',
      options:['nord-americans','nordamericans','nord americans'],
      correct:0,
      variants:[
        { text:'El cinema ___ viu una època daurada.', options:['sudcoreà','sud-coreà','sud coreà'], correct:1 },
        { text:'Bufa un vent del ___ que glaça.', options:['nordest','nord est','nord-est'], correct:2 },
      ],
      theory:"Els compostos que comencen amb un punt cardinal duen guionet: nord-americà, sud-coreà, nord-est, Sud-àfrica. I els seus derivats també el conserven: sud-americanització.", example:'La costa nord-americana. / El sud-est asiàtic.' },

    { id:'iec-gc3', type:'choice', level:'iec', category:'Guionets als compostos',
      question:'Els derivats dels compostos amb guionet solen perdre\'l. Quina parella està ben escrita?',
      options:['ping-pong i pingponguista','ping-pong i ping-ponguista','pingpong i pingponguista'],
      correct:0,
      variants:[
        { options:['zigzag i zigzaguejar','zig-zag i zigzaguejar','zig-zag i zig-zaguejar'], correct:1 },
        { options:['cinc-cents i cinc-centista','cinccents i cinccentista','cinc-cents i cinccentista'], correct:2 },
      ],
      theory:"Els compostos reduplicatius duen guionet (ping-pong, zig-zag), però els seus derivats s'aglutinen: pingponguista, zigzaguejar. El mateix patró segueixen els numerals: cinc-cents però cinccentista.", example:'Una partida de ping-pong. / El camí zigzagueja muntanya amunt.' },

    { id:'iec-gc4', type:'fill', level:'iec', strictAccents:true, category:'Guionets als compostos',
      question:'Escriu el mot compost (pensa si duu guionet):',
      text:'Quan el primer element acaba en vocal i el segon comença per r-, s- o x-, el compost duu guionet.',
      sentence:"Al marge del camp hi creix un ___ enorme que segueix la llum.",
      display:'flor groga que gira cap al sol',
      answers:['gira-sol'],
      variants:[
        { sentence:"No suporto la gent ___ , que sempre vol discutir per tot.", display:'compost de buscar + raons', answers:['busca-raons'] },
        { sentence:"Aquell carreró és un ___ : no té sortida.", display:'atzucac (compost de tres elements)', answers:['cul-de-sac'] },
      ],
      theory:"El guionet evita lectures errònies quan el primer element acaba en vocal i el segon comença per r, s o x: gira-sol (no *girasol), busca-raons, cama-sec, cul-de-sac. També en topònims: Poble-sec, Coma-ruga.", example:'Un camp de gira-sols. / Viu al Poble-sec.' },

    { id:'iec-gc5', type:'fill', level:'iec', strictAccents:true, category:'Guionets als compostos',
      question:'Escriu l\'expressió segons la grafia vigent:',
      text:'Els compostos amb guionet conserven l\'accent diacrític dels seus components.',
      sentence:"___ , quin dinar que ens han preparat!",
      display:'exclamació de ponderació (compost de quatre elements)',
      answers:["déu-n'hi-do"],
      variants:[
        { sentence:"M'he empassat tota una novel·la de ___ en un cap de setmana.", display:'gènere literari d\'anticipació científica', answers:['ciència-ficció'] },
        { sentence:"El germà petit és ___ , com el pare: tots dos amb aquella cabellera de foc.", display:'de cabells vermells (compost de pèl)', answers:['pèl-roig'] },
      ],
      theory:"Quan l'element de l'esquerra duu accent gràfic, el compost s'escriu amb guionet i l'accent es conserva: déu-n'hi-do (i déu-n'hi-doret), ciència-ficció, pèl-roig, mà-llarg, camí-raler, cotó-en-pèl, el més-enllà. Hi ha, però, uns quants compostos antics de tradició consolidada que s'escriuen aglutinats: adesiara, quefer, queviure, usdefruit.", example:"Déu-n'hi-do, quina calor! / Una sèrie de ciència-ficció. / Però: adesiara, usdefruit." },

    { id:'iec-gc6', type:'choice', level:'iec', category:'Guionets als compostos',
      question:'Quina forma és la vigent?',
      options:['Castella-la Manxa','Castella la Manxa','Castella - la Manxa'],
      correct:0,
      variants:[
        { question:'Quina forma és la vigent?', options:['el vol Barcelona València','el vol Barcelona-València','el vol Barcelona/València'], correct:1 },
        { question:'Quina forma és la vigent?', options:['un diccionari català castellà','un diccionari catalanocastellà','un diccionari català-castellà'], correct:2 },
      ],
      theory:"El guionet uneix noms propis compostos (Castella-la Manxa, que abans s'escrivia amb espais; Josep-Lluís) i noms juxtaposats que complementen un altre nom: vol Barcelona-València, relació causa-efecte, míssil terra-aire.", example:'Viatja a Castella-la Manxa. / La relació causa-efecte.' },

    // ── PREFIXOS: JUNT O SEPARAT ──
    { id:'iec-pj1', type:'choice', level:'iec', category:'Prefixos: junt o separat',
      question:'Quina forma és correcta?',
      text:"L'___ del meu poble ara fa de consultor.",
      options:['exalcalde','ex-alcalde','ex alcalde'],
      correct:0,
      variants:[
        { text:'La ___ del club ha convocat eleccions.', options:['vice-presidenta','vicepresidenta','vice presidenta'], correct:1 },
        { text:'Es dedicava al ___ durant la guerra freda.', options:['contra-espionatge','contra espionatge','contraespionatge'], correct:2 },
      ],
      theory:"Regla general: davant d'un sol mot, els prefixos s'escriuen aglutinats, sense guionet ni espai: exalcalde, vicepresidenta, contraespionatge, ultraconservador. Fins i tot amb dos prefixos: exvicepresident, exeurodiputat. Compte, però: això val perquè al darrere hi ha un mot sol. Davant d'una expressió fixada, dos prefixos també se separen — ex vice primer ministre.", example:"L'expresident. / La sotsdirectora. / Un exeurodiputat. / Però: l'ex vice primer ministre." },

    { id:'iec-pj2', type:'choice', level:'iec', category:'Prefixos: junt o separat',
      question:'Des de l\'actualització oficial del 2021, com s\'escriu el prefix davant una sigla o una majúscula?',
      options:["una manifestació anti OTAN","una manifestació anti-OTAN","una manifestació antiOTAN"],
      correct:0,
      variants:[
        { question:'Des de l\'actualització oficial del 2021, com s\'escriu el prefix davant una sigla o una majúscula?', options:["un país de l'ex-URSS","un país de l'ex URSS","un país de l'exURSS"], correct:1 },
        { question:'Des de l\'actualització oficial del 2021, com s\'escriu el prefix davant una xifra?', options:["la selecció sub21","la selecció sub-21","la selecció sub 21"], correct:2 },
      ],
      theory:"L'OIEC impresa (2017) hi posava guionet (anti-OTAN, ex-URSS, sub-21), però l'actualització del juliol del 2021 va canviar la regla: davant majúscules, sigles, xifres, símbols o cursives, el prefix s'escriu SEPARAT: anti OTAN, ex URSS, selecció sub 21, pel·lícula súper 8. La mateixa separació val davant d'un mot que ja duu guionet, que des del novembre del 2025 és un apartat a part: actitud anti nord-americana, ex camí-raler, pseudo ciència-ficció. Excepció: si el resultat és un nom propi nou, s'aglutina i la majúscula es trasllada: Anticrist, Prealps, Cisjordània.", example:"l'ex Iugoslàvia / l'era pre Gutenberg / un pseudo Dalí / una actitud anti nord-americana" },

    { id:'iec-pj3', type:'choice', level:'iec', category:'Prefixos: junt o separat',
      question:'Quina frase segueix la normativa vigent?',
      options:[
        "L'exministre de l'Interior va dimitir ahir.",
        "L'ex ministre de l'Interior va dimitir ahir.",
        "L'ex-ministre de l'Interior va dimitir ahir."
      ],
      correct:0,
      variants:[
        { options:["Han citat a declarar un exalt càrrec.","Han citat a declarar un ex alt càrrec.","Han citat a declarar un ex-alt càrrec."], correct:1 },
        { options:["La viceprimera ministra visita Brussel·les.","La vice-primera ministra visita Brussel·les.","La vice primera ministra visita Brussel·les."], correct:2 },
      ],
      theory:"Dues preguntes. La primera: el que ve darrere del prefix és una expressió fixada? Si ho és, el prefix va SEPARAT: ex alt càrrec, ex número dos, vice primera ministra, anti pena de mort. Si no ho és, s'aglutina amb el primer mot: exministre de l'Interior, exalcaldessa d'Alacant, excompany de pis, antiprivatització de la sanitat pública. La segona, afegida el novembre del 2025: encara que el sintagma no sigui fixat, si el primer mot no n'és el nucli, el prefix també se'n separa — un producte anti males olors, la ruta està mega ben senyalitzada. Com a comprovació ràpida, mira si prefix + primer mot fan una paraula que existeixi: exministre sí, *exalt no.", example:"exministre de l'Interior, exalcaldessa d'Alacant (aglutinats) / ex alt càrrec, anti males olors (separats)" },

    { id:'iec-pj4', type:'choice', level:'iec', category:'Prefixos: junt o separat',
      question:'Darrere de prefix, la erra de vegades es dobla i de vegades no. Quina parella està ben escrita?',
      options:['erradicar i extraradi','eradicar i extraradi','erradicar i extrarradi'],
      correct:0,
      variants:[
        { options:['antirràbic i arrítmia','antiràbic i arítmia','antiràbic i arrítmia'], correct:2 },
        { options:['infrarroig i irreal','infraroig i irreal','infraroig i ireal'], correct:1 },
      ],
      theory:"Regla general: la erra NO es dobla darrere de prefix (antiràbic, extraradi, infraroig, vicerector, preromà). Sí que es dobla amb els prefixos a- ('no' o verbalitzador), cor- i ir- (arrítmia, corresponsable, irreal) i en el cas d'erradicar — que abans de la reforma s'escrivia «eradicar».", example:'Cal erradicar la pobresa. / Llum infraroja. / Una proposta irrebatible.' },

    { id:'iec-pj5', type:'fill', level:'iec', strictAccents:true, category:'Prefixos: junt o separat',
      question:'Escriu l\'expressió amb «no» (pensa si duu guionet):',
      text:'Quan «no + nom/adjectiu» s\'ha lexicalitzat com a concepte d\'especialitat, s\'escriu amb guionet.',
      sentence:"Gandhi va fer de la ___ la seva forma de lluita.",
      display:'concepte sociopolític: absència de violència',
      answers:['no-violència'],
      variants:[
        { sentence:"Amb els anys, la seva pintura va derivar cap a l'art ___.", display:'que no representa la realitat (terme d\'art)', answers:['no-figuratiu'] },
        { sentence:"El ___ és un dels grans temes de la filosofia existencialista.", display:'el contrari de l\'ésser (terme filosòfic)', answers:['no-res'] },
      ],
      theory:"«No-» duu guionet quan el conjunt és un concepte lexicalitzat d'un camp d'especialitat: la no-violència, el no-res, un no-metall, la no-ficció, art no-figuratiu, països no-alineats. Abans del 2016 el guionet només es posava amb noms, mai amb adjectius; ara el criteri és la lexicalització.", example:'Un pacte de no-agressió. / El principi de no-intervenció.' },

    { id:'iec-pj6', type:'fill', level:'iec', strictAccents:true, category:'Prefixos: junt o separat',
      question:'Escriu l\'expressió amb «no» (pensa si duu guionet):',
      text:'Quan «no» conserva el seu valor d\'adverbi i el conjunt no és cap concepte fixat, s\'escriu separat i sense guionet.',
      sentence:"Treballa en una organització ___ que reparteix aliments.",
      display:'que no depèn del govern (dues paraules)',
      answers:['no governamental'],
      variants:[
        { sentence:"La comunicació ___ sovint diu més que les paraules.", display:'gestos, mirades, postures (dues paraules)', answers:['no verbal'] },
        { sentence:"Els ___ poden demanar taula a la terrassa interior.", display:'les persones que no fumen (dues paraules)', answers:['no fumadors'] },
      ],
      theory:"Sense lexicalització, «no» és un adverbi i va separat: organització no governamental, comunicació no verbal, els no fumadors, la no obligatorietat. Si la llengua ja té un mot equivalent, encara millor: inexistència (i no «no existència»), disconforme (i no «no conforme»).", example:'Una equació no lineal. / Els no residents. / Manca de resposta (millor que «no resposta»).' },

    // ── MITES I CONFUSIONS ──
    { id:'iec-mc1', type:'choice', level:'iec', category:'Mites i confusions',
      question:'En un text normal hi ha la frase «Li dona les claus». És correcte escriure-hi «dóna» amb accent per desfer l\'ambigüitat?',
      options:['No: en prosa corrent el diacrític només s\'admet si el context no resol l\'ambigüitat','Sí: quan hi ha risc de confusió, l\'accent diacrític sempre és opcional i recomanable','Sí, però només si el mot ambigu apareix més d\'una vegada dins del mateix paràgraf'],
      correct:0,
      variants:[
        { question:'Un diari titula «Véns o no véns?» amb accent per marcar que és el verb venir. És admissible?', options:['Només si el titular sencer s\'escriu entre cometes o en lletra cursiva','No: cap mot fora de la llista dels quinze pot dur mai accent diacrític','Sí: en enunciats aïllats realment ambigus, com els titulars, és admès'], correct:2 },
        { question:'En l\'edició d\'un manuscrit antic, l\'editor manté accents diacrítics que avui no són a la llista. És admissible?', options:['Sí: les transcripcions de textos paleogràfics o dialectals admeten l\'ús discrecional','No: tota edició moderna ha d\'aplicar la llista vigent de quinze diacrítics','Només si l\'editorial ho justifica en una nota a peu de pàgina de la primera pàgina'], correct:0 },
      ],
      theory:"El que autoritza el diacrític discrecional no és el tipus de text, sinó l'ambigüitat: és acceptable en parells homògrafs fora de la llista quan l'enunciat admet més d'una lectura i el context no la resol. Els exemples que en dona l'IEC són «Troben uns óssos a Tavascan» i «Cafè mòlt natural». S'hi admet sobretot en enunciats aïllats — titulars, etiquetes — i també en transcripcions paleogràfiques, dialectals o metalingüístiques. En prosa corrent, en canvi, «*dóna» és falta: el context ja desambigua.", example:'Titular: «Troben uns óssos a Tavascan» / Prosa corrent: «Em dona les claus» (sense accent).' },

    { id:'iec-mc2', type:'choice', level:'iec', category:'Mites i confusions',
      question:'Com s\'escriu el nom d\'aquest municipi de la Ribera d\'Ebre?',
      options:['Móra la Nova','Mora la Nova','Mòra la Nova'],
      correct:0,
      variants:[
        { question:'Quina és la grafia correcta d\'aquest topònim de la vall de Queralbs?', options:['el clot de l\'Os','el clot de l\'Ós','el clot de l\'Òs'], correct:1 },
        { question:'Quina és la grafia correcta d\'aquest barri de Barcelona?', options:['el Camp de la Bòta','el Camp de la Bota','el Camp de la Bóta'], correct:2 },
      ],
      theory:"Els topònims són l'excepció oficial: per les implicacions legals dels noms de lloc, conserven l'accent diacrític encara que el mot no sigui a la llista dels quinze: Móra d'Ebre, Móra la Nova, Cóll, Jóc, el Camp de la Bóta, el clot de l'Ós. La móra que es menja, en canvi, s'escriu mora.", example:'Viu a Móra la Nova i esmorza pa amb mores.' },

    { id:'iec-mc3', type:'choice', level:'iec', category:'Mites i confusions',
      question:'Quina d\'aquestes formes recull el diccionari des de la reforma ortogràfica?',
      options:['hàndicap','handicap','hándicap'],
      correct:0,
      variants:[
        { question:'Quina d\'aquestes formes recull el diccionari des de la reforma ortogràfica?', options:['ziggurat','zigurat','zigurrat'], correct:1 },
        { question:'Quina d\'aquestes formes recull el diccionari des de la reforma ortogràfica?', options:['víking','wiking','viking'], correct:2 },
      ],
      theory:"La reforma va retocar la grafia d'una colla de manlleus del DIEC sense que gairebé ningú se n'adonés: hàndicap (abans handicap), viking (abans víking), zigurat (abans ziggurat), kan (abans khan), maharajà (abans maharaja), ídix (abans jiddisch).", example:'Superar un hàndicap. / Un drakkar viking. / El zigurat d\'Ur.' },

    { id:'iec-mc4', type:'choice', level:'iec', category:'Mites i confusions',
      question:'Què va canviar realment la reforma del 2016 en matèria d\'accents?',
      options:[
        'La llista de diacrítics i tres casos menors; les regles generals van quedar intactes',
        'Va suprimir tots els accents diacrítics, que ja no s\'escriuen en cap context',
        'Va simplificar les regles generals d\'accentuació dels mots aguts i esdrúixols'
      ],
      correct:0,
      variants:[
        { question:'Després del 2016, quants mots conserven l\'accent diacrític en català?', options:['Cap: es van suprimir tots els accents diacrítics','Uns cent cinquanta, com abans de la reforma','Quinze monosíl·labs d\'ús freqüent (més els topònims)'], correct:2 },
        { question:'Les regles generals d\'accentuació (aguts, plans, esdrúixols) van canviar el 2016?', options:['Sí: es van simplificar per acostar l\'escriptura a la pronúncia real','No: només es va tocar la llista de diacrítics i tres casos menors','Sí: els mots plans i els esdrúixols ja no duen mai accent gràfic'], correct:1 },
      ],
      theory:"El gruix de la reforma d'accents és la reducció dels diacrítics de ~150 a 15. Els altres tres canvis són menors i molt específics: la u tònica darrere g (gúa, agúo), l'accentuació de formes balears (anomèn, dispòs) i l'acceptació de l'accent agut valencià (café, comprén). Les regles generals d'accentuació no es van tocar.", example:'«Camió», «fàcil» i «música» s\'accentuen exactament igual que abans del 2016.' },

    { id:'iec-mc5', type:'reading', level:'iec', category:'Mites i confusions',
      text:"Sóc conscient que el món ha canviat: la meva néta em va ensenyar que ara moltes coses s'escriuen diferent.",
      question:'Quins mots del text NO segueixen la normativa vigent?',
      options:['«Sóc» i «néta»','«món» i «néta»','«Sóc» i «món»'],
      correct:0,
      variants:[
        { text:"Cada matí em preparo un té ben calent i em menjo dues llesques de pa amb mèl.", question:'Quins mots del text NO segueixen la normativa vigent?', options:['Cap: el text és del tot correcte','«té» i «mèl»','Només «mèl»'], correct:1 },
      ],
      theory:"«Sóc» i «néta» duen diacrítics suprimits el 2016 (ara: soc, neta); «món» és a la llista dels quinze i està ben escrit. A la variant: «te» (infusió) mai no ha dut accent (té és el verb tenir) i «mel» tampoc (no té cap homògraf): no tot accent que sona antic era un diacrític real.", example:'Soc conscient. / La meva neta. / El món sencer. / Un te calent amb mel.' },

    { id:'iec-mc6', type:'reading', level:'iec', category:'Mites i confusions',
      text:"Molta gent creu que després del 2016 ja no cal escriure cap accent diacrític. La reforma, però, en va mantenir quinze de ben vius: si escrius «el sol de la cuina és brut», el lector es pensarà que parles d'astronomia.",
      question:'Quin error il·lustra la frase final del text?',
      options:[
        'L\'omissió del diacrític de «sòl», que continua sent obligatori',
        'L\'ús d\'un accent diacrític que la reforma del 2016 va suprimir',
        'Cap error: «sol» hi és correcte perquè la llista de diacrítics es va buidar'
      ],
      correct:0,
      variants:[
        { text:"Els diacrítics no van desaparèixer del tot: si escrius «no en se res», el lector hi trobarà a faltar alguna cosa.", question:'Quin error il·lustra la frase final del text?', options:['Cap error: «se» hi és correcte perquè és un pronom feble','L\'ús d\'un accent diacrític que la reforma del 2016 va suprimir','L\'omissió del diacrític de «sé», que continua sent obligatori'], correct:2 },
      ],
      theory:"El mite que «ja no hi ha diacrítics» fa cometre faltes noves: sòl (terreny), sé (saber), més, què o món continuen exigint l'accent. La reforma va reduir la llista, no la va eliminar.", example:'El sòl de la cuina (terreny, paviment) / El sol de migdia (astre). No en sé res.' },

    // ── L'ORTOGRAFIA DELS PRONOMS FEBLES (annex oficial, abril 2024) ──
    { id:'iec-pf1', type:'choice', level:'iec', category:"L'ortografia dels pronoms febles",
      question:"Quina és la grafia correcta?",
      text:"Quan l'apòstrof podria anar teòricament en més d'una posició, la norma diu on va: sempre el més a la dreta possible.",
      options:["me'l donarà","m'el donarà","me el donarà"],
      correct:0,
      variants:[
        { text:"Combina els pronoms «te» + «el» amb el verb «obre» (començat per vocal).", options:["te'l obre","t'el obre","te l'obre"], correct:2 },
        { text:"Combina els pronoms «se» + «en» amb el verb «adona» (començat per vocal).", options:["s'en adona","se n'adona","se'n adona"], correct:1 },
      ],
      theory:"Regla d'or (OIEC § 4.3.3d): l'apòstrof es col·loca tan a la dreta com sigui possible. Per això «me'l donarà» (no *m'el donarà) i, quan el verb comença per vocal, l'apòstrof salta a tocar del verb: «te l'obre», «se n'adona».", example:"me'l donarà · te l'obre · se n'adona · me'n vaig" },

    { id:'iec-pf2', type:'choice', level:'iec', category:"L'ortografia dels pronoms febles",
      question:"L'única excepció a la regla de l'apòstrof: com s'escriu la combinació «el» + «en»?",
      text:"Si apliquéssim la regla general (apòstrof a la dreta), sortiria una forma que no existeix.",
      options:["l'en treu","le'n treu","l'ne treu"],
      correct:0,
      variants:[
        { question:"Com s'escriu la combinació «el» + «en» darrere del verb?", text:'Mateixa excepció, amb el pronom posposat.', options:["excloeu-le'n","excloeu-l'en","excloeu-len"], correct:1 },
        { question:"I si el verb comença per vocal, com queda la combinació «el» + «en»?", text:"Davant de verb començat per vocal, l'excepció decau i torna la regla general.", options:["l'en exclouen","le n'exclouen","el n'exclouen"], correct:2 },
      ],
      theory:"«El» + «en» s'escriu l'en (l'en treu, excloeu-l'en) i no *le'n, perquè «le» no existeix com a pronom en català: és l'única excepció a la regla de l'apòstrof a la dreta. Ara bé, davant de verb començat per vocal la combinació s'escriu el n': «el n'exclouen», «el n'han exclòs».", example:"L'en treu de seguida. / Excloeu-l'en. / Però: el n'han exclòs." },

    { id:'iec-pf3', type:'fill', level:'iec', strictAccents:true, category:"L'ortografia dels pronoms febles",
      question:'Escriu el pronom «la» amb el verb (pensa si s\'apostrofa o no):',
      text:"El pronom «la» segueix la mateixa regla que l'article: no s'apostrofa davant de i o u àtones.",
      sentence:"Tothom ___ (la + ignorar, 3a pers. sing.) quan parla.",
      display:'pronom «la» + ignora',
      answers:['la ignora'],
      variants:[
        { sentence:"El pont ___ (la + unir) amb l'altra riba.", display:'pronom «la» + uneix', answers:['la uneix'] },
        { sentence:"Sempre ___ (la + escoltar, 3a pers. sing.) amb atenció.", display:'pronom «la» + escolta', answers:["l'escolta"] },
      ],
      theory:"El pronom «la» no s'apostrofa davant de les vocals i o u àtones, precedides o no de h — exactament com l'article definit: «la ignoren», «la uneix», «la humilia». Sí que s'apostrofa davant de qualsevol altra vocal: «l'escolta», «l'aconseguiré».", example:"La ignoren. / La uneix. / La humilia. / Però: l'escolta, l'obre, l'estimo." },

    { id:'iec-pf4', type:'choice', level:'iec', category:"L'ortografia dels pronoms febles",
      question:'Quina és la grafia correcta?',
      text:"Fixa't en quina lletra acaba el verb: no és el mateix acabar en vocal que acabar en -u de diftong.",
      options:["mou-te","mou't","mou-t'"],
      correct:0,
      variants:[
        { text:"El verb «renta» acaba en vocal plena.", options:["renta-te","renta't","renta-t'"], correct:1 },
        { text:"El verb «compreu» acaba en -u semivocàlica (diftong).", options:["compreu-me'la","compreu'm-la","compreu-me-la"], correct:2 },
      ],
      theory:"Darrere d'un verb acabat en vocal, el pronom pren la forma reduïda amb apòstrof: mira'm, renta't, talla'l. Però darrere d'un verb acabat en -u semivocàlica (segon element d'un diftong: mou, escriu, beu), NO hi ha apòstrof: el pronom pren la forma plena i s'hi enllaça amb guionet: mou-te, escriu-me, compreu-me-la.", example:"renta't (acaba en vocal) / mou-te (acaba en -u de diftong)" },

    { id:'iec-pf5', type:'fill', level:'iec', strictAccents:true, category:"L'ortografia dels pronoms febles",
      question:'Escriu la combinació de pronoms correcta:',
      text:"Davant del pronom «us» i davant del pronom «hi», el pronom que els precedeix no s'apostrofa.",
      sentence:"De seguida ___ (es + us) coneix que sou germans.",
      display:'combinació «es» + «us»',
      answers:['se us'],
      variants:[
        { text:"El pronom «la» tampoc no s'apostrofa davant de «hi» (la i és àtona).", sentence:"La contrasenya, no ___ (la + hi) diguis a ningú.", display:'combinació «la» + «hi»', answers:['la hi'] },
        { text:"Davant de verb començat pel so [s], la forma plena evita el xoc de dues sibilants.", sentence:"Cada any ___ (es + celebrar) una festa al carrer.", display:'combinació «es» + «celebra»', answers:['se celebra','es celebra'] },
      ],
      theory:"Davant del pronom «us», el pronom es pren la forma plena i no s'apostrofa: «se us coneix» (mai *s'us). Igualment, «la» no s'apostrofa davant de «hi», perquè la i és àtona: «la hi diu», «cedim-la-hi» — en registre formal és preferible a «l'hi», que reflecteix la pronúncia oral. I davant de verb començat pel so [s], se sol usar la forma plena per evitar dues sibilants seguides: «se senten crits», «se celebra una festa» (tot i que «es celebra» també és acceptable).",
      example:"se us coneix · la hi diu · se senten crits · se celebra una festa" },

    { id:'iec-pf6', type:'reading', level:'iec', category:"L'ortografia dels pronoms febles",
      text:"—Va, nois, que fa tard: anem's-en! —va cridar des de la porta—. I vosaltres, mireu's-el bé abans de marxar, que després us queixareu.",
      question:'Què tenen d\'especial les formes «anem\'s-en» i «mireu\'s-el» d\'aquest diàleg?',
      options:[
        "Són formes col·loquials que l'IEC ha sancionat per escrit per a reproduir la llengua parlada",
        'Són faltes d\'ortografia: les úniques formes admeses són «anem-nos-en» i «mireu-vos-el»',
        'Són formes antigues que la normativa del 2016 va suprimir definitivament'
      ],
      correct:0,
      variants:[
        { text:"—Digue'm la veritat —va insistir—. I tu, estigue't quiet d'una vegada.", question:"Què tenen d'especial les formes «digue'm» i «estigue't» d'aquest diàleg?", options:["Són faltes d'ortografia: només s'admeten «digues-me» i «estigues-te»",'Són variants informals admeses, pròpies de la llengua oral','Són formes exclusives del valencià, no admeses en la resta del domini'], correct:1 },
      ],
      theory:"L'annex del 2024 reconeix per escrit formes col·loquials que abans no tenien cap grafia sancionada: «anem's-en» (per anem-nos-en), «mireu's-el» (per mireu-vos-el), «feu's-ho» (per feu-vos-ho), i els imperatius «digue'm, estigue't, tingue'n cura» (per digues-me, estigues-te, tingues-ne). Serveixen per a textos que reprodueixen la llengua parlada — diàlegs, teatre, novel·la — però s'eviten en els registres formals.",
      example:"Diàleg: «Anem's-en!» / Registre formal: «Anem-nos-en»." },

    // ── LA E EPENTÈTICA ──
    { id:'iec-ep1', type:'choice', level:'iec', category:'La e epentètica',
      question:'Quina forma és correcta?',
      text:'El poble ha inaugurat un ___ nou al costat de l\'escola.',
      options:['poliesportiu','polisportiu','poli-esportiu'],
      correct:0,
      variants:[
        { text:'La direcció vol ___ tot el departament abans de l\'estiu.', options:['restructurar','reestructurar','res-estructurar'], correct:1 },
        { text:'El president va arribar envoltat de ___.', options:['guardaspatlles','guarda-espatlles','guardaespatlles'], correct:2 },
      ],
      theory:"Quan el segon element és un mot català que comença per e, aquesta e no es perd mai: esportiu → poliesportiu, estructura → reestructurar, espatlles → guardaespatlles. Fabra no ho havia fixat i s'escrivia de les dues maneres; l'ortografia del 2016 va triar sempre la forma amb e.", example:'Un poliesportiu municipal. / Cal reestructurar el deute. / Els guardaespatlles del cantant.' },

    { id:'iec-ep2', type:'choice', level:'iec', category:'La e epentètica',
      question:'Quina forma és correcta?',
      text:'Van observar la mostra amb el ___ del laboratori.',
      options:['microscopi','microescopi','micro-escopi'],
      correct:0,
      variants:[
        { text:'El ___ va baixar fins als tres mil metres de fondària.', options:['batiescaf','batiscaf','bati-escaf'], correct:1 },
        { text:'Un triangle ___ té dos costats iguals i un de desigual.', options:['isoesceles','iso-sceles','isòsceles'], correct:2 },
      ],
      theory:"Si el segon element és un radical culte que tot sol no vol dir res en català, no hi va cap e: microscopi, batiscaf, isòsceles, circumspecte, anastomosi, Iugoslàvia. La prova és mirar si existeix el mot solt: *escopi, *escaf, *esceles i *Eslàvia no existeixen, i per això no hi ha e.", example:'Mirar pel microscopi. / Un triangle isòsceles. / La costa de Iugoslàvia.' },

    { id:'iec-ep3', type:'fill', level:'iec', strictAccents:true, category:'La e epentètica',
      question:'Escriu el mot compost (pensa si duu e):',
      text:'El segon element és un mot català ben viu.',
      sentence:'Els insectes tenen un ___ dur que els protegeix per fora.',
      display:'esquelet extern (compost amb exo-)',
      answers:['exoesquelet'],
      variants:[
        { sentence:'Aquest plàstic és ___ : no es deforma amb la calor.', display:'que es manté estable (compost amb termo-)', answers:['termoestable'] },
        { sentence:'El satèl·lit descriu una òrbita ___ sobre l\'equador.', display:'que es manté sempre sobre el mateix punt (compost amb geo-)', answers:['geoestacionari'] },
      ],
      theory:"També en la composició culta hi va la e si el segon element coincideix amb un mot català equivalent: esquelet → endoesquelet, exoesquelet, neuroesquelet; estable → termoestable, metaestable; estacionari → geoestacionari; esclerosi → arterioesclerosi; esteroide → corticoesteroide; espat → feldespat.", example:'L\'exoesquelet dels crustacis. / Un material termoestable. / Un satèl·lit geoestacionari.' },

    { id:'iec-ep4', type:'fill', level:'iec', strictAccents:true, category:'La e epentètica',
      question:'Escriu el mot (compte: aquí la e NO hi va):',
      text:'Són compostos antics que ja tenien una grafia consolidada, i la reforma els va respectar.',
      sentence:'Els tècnics van ___ el subministrament d\'aigua al cap de dos dies.',
      display:'tornar a establir (infinitiu)',
      answers:['restablir'],
      variants:[
        { sentence:'El metge li va ___ un antibiòtic per a una setmana.', display:'receptar (infinitiu, format sobre escriure)', answers:['prescriure'] },
        { sentence:'El document original és un ___ del segle XIV.', display:'text escrit a mà (nom, format sobre escrit)', answers:['manuscrit'] },
      ],
      theory:"Un grup de compostos antics no duu la e encara que el segon element sigui un mot català reconeixible: restablir (cf. establir), contrastar (cf. estar), transpirar (cf. espirar), adscriure, inscriure, prescriure, subscriure (cf. escriure), infrascrit, manuscrit, mecanoscrit (cf. escrit), constrènyer (cf. estrènyer), Txecoslovàquia (cf. Eslovàquia). Costa identificar-los com a compostos, i és justament per això que mantenen la grafia de sempre.", example:'Restablir el diàleg. / Prescriure un tractament. / Un manuscrit il·luminat.' },

    { id:'iec-ep5', type:'choice', level:'iec', category:'La e epentètica',
      question:'Quan l\'accent recau en el primer element, la e no hi apareix. Quina forma és correcta?',
      options:['aeròstat','aeroestat','aeroèstat'],
      correct:0,
      variants:[
        { question:'Mateix cas, amb un terme de botànica. Quina forma és correcta?', options:['megaespora','megàspora','megaèspora'], correct:1 },
        { question:'Mateix cas, amb un terme d\'arquitectura. Quina forma és correcta?', options:['hipoestil','hipoèstil','hipòstil'], correct:2 },
      ],
      theory:"Alguns compostos cultes no duen mai la e tot i que el segon element sigui identificable, perquè l'accent cau al primer formant: aeròstat (cf. estat), megàspora (cf. espora), hipòstil (cf. estil), antístrofa (cf. estrofa). Un segon grup tampoc no en duu perquè el significat s'ha allunyat del mot independent: atmosfera i biosfera (cf. esfera), substrat i superstrat (cf. estrat), gimnosperma (cf. esperma).", example:'Un aeròstat captiu. / Una sala hipòstila. / La biosfera terrestre.' },

    { id:'iec-ep6', type:'reading', level:'iec', category:'La e epentètica',
      text:'L\'autoescola del barri fa les classes en un poliesportiu reconvertit, però el microscopi de l\'aula de ciències continua guardat al laboratori.',
      question:'Per què «autoescola» i «poliesportiu» duen e i «microscopi» no?',
      options:[
        'Perquè «escola» i «esportiu» són mots catalans i «*escopi» no existeix',
        'Perquè «micro-» és un prefix culte i «auto-» i «poli-» són prefixos catalans',
        'Perquè «microscopi» és un manlleu modern i els altres dos són mots patrimonials'
      ],
      correct:0,
      variants:[
        { text:'El manuscrit explica com es va restablir el subministrament d\'aigua després de la riuada.', question:'Per què «manuscrit» i «restablir» no duen e, si «escrit» i «establir» sí que són mots catalans?', options:['Perquè el segon element hi ha canviat de significat respecte del mot independent','Perquè són compostos antics amb una tradició gràfica ja consolidada','Perquè els elements «manu-» i «re-» no admeten mai la e epentètica'], correct:1 },
      ],
      theory:"La prova decisiva no és si el mot és culte o patrimonial, sinó si el segon element existeix tot sol en català amb el mateix sentit: escola i esportiu sí, *escopi no. A banda hi ha les excepcions de sempre: l'accent al primer formant (aeròstat), el canvi de significat (biosfera) i els compostos antics ja consolidats (restablir, manuscrit).", example:'autoescola, poliesportiu (amb e) / microscopi, restablir, manuscrit (sense e).' },

    // ── LA DIÈRESI QUE VA CAURE ──
    { id:'iec-di1', type:'choice', level:'iec', category:'La dièresi que va caure',
      question:'Quina forma és correcta?',
      text:'L\'escala del campanar puja fent una corba ___.',
      options:['helicoidal','helicoïdal','helicòidal'],
      correct:0,
      variants:[
        { text:'Al laboratori van preparar una dissolució ___.', options:['col·loïdal','col·loidal','col·lòidal'], correct:1 },
        { text:'La finca té una planta ___ de quatre costats desiguals.', options:['trapezoïdal','trapezòidal','trapezoidal'], correct:2 },
      ],
      theory:"L'ortografia del 2016 va suprimir la dièresi dels derivats cultes acabats en -al: ara s'escriu helicoidal, col·loidal, trapezoidal, romboidal, esferoidal, laical, fluidal i coital, tots sense. Fins a la reforma es feien amb dièresi.", example:'Una escala helicoidal. / Una dissolució col·loidal. / Una planta trapezoidal.' },

    { id:'iec-di2', type:'choice', level:'iec', category:'La dièresi que va caure',
      question:'Quina forma és correcta?',
      text:'Van mesurar la ___ del vidre fos a mil graus.',
      options:['fluïditat','fluiditat','fluíditat'],
      correct:0,
      variants:[
        { text:'El ___ defensa la separació entre la religió i l\'Estat.', options:['laicisme','laïcisme','laícisme'], correct:1 },
        { text:'L\'___ va ser una de les grans escoles filosòfiques gregues.', options:['estoicisme','estoícisme','estoïcisme'], correct:2 },
      ],
      theory:"El canvi afecta NOMÉS el sufix -al. Amb la resta de sufixos cultes la dièresi es manté, perquè hi desfà el diftong del primitiu: fluïditat, fluïdesa, fluïditzar (de fluid); laïcisme, laïcat, laïcitzar (de laic); estoïcisme (d'estoic); heroïcitat (d'heroic); arcaïtzant (d'arcaic); judaïtzar (de judaic); mosaïcista (de mosaic); druïdisme (de druida).", example:'La fluïditat de l\'oli. / El laïcisme republicà. / L\'estoïcisme de Sèneca.' },

    { id:'iec-di3', type:'fill', level:'iec', strictAccents:true, category:'La dièresi que va caure',
      question:'Escriu el derivat que demana la frase:',
      text:'Del mateix mot primitiu en surten formes amb dièresi i sense: ho decideix el sufix.',
      sentence:'Van mesurar la ___ de l\'oli a diferents temperatures.',
      display:'qualitat de fluid (sufix -itat)',
      answers:['fluïditat'],
      variants:[
        { sentence:'L\'informe descriu el comportament ___ de la massa dins del motlle.', display:'relatiu al fluid (sufix -al)', answers:['fluidal'] },
        { sentence:'La comunitat ___ es va organitzar al marge de la parròquia.', display:'relatiu als laics (sufix -al)', answers:['laical'] },
      ],
      theory:"El contrast més clar de la regla: «fluid» dona fluïditat, fluïdesa i fluïditzar amb dièresi, però fluidal sense; i «laic» dona laïcisme, laïcat i laïcitzar amb dièresi, però laical sense. No és el mot primitiu el que decideix, sinó el sufix que s'hi afegeix.", example:'fluïditat / fluidal · laïcisme / laical.' },

    { id:'iec-di4', type:'fill', level:'iec', strictAccents:true, category:'La dièresi que va caure',
      question:'Escriu el derivat en -al (pensa si duu dièresi):',
      text:'Ara mira el mot primitiu abans de decidir.',
      sentence:'El camí ___ que uneix les dues masies s\'ha asfaltat aquest estiu.',
      display:'relatiu als veïns, de «veí»',
      answers:['veïnal'],
      variants:[
        { sentence:'L\'amor ___ és un dels fonaments de la doctrina cristiana.', display:'relatiu al proïsme, de «proïsme»', answers:['proïsmal'] },
        { sentence:'La cara ___ d\'aquest cristall té quatre costats iguals dos a dos.', display:'relatiu al romboide, de «romboide»', answers:['romboidal'] },
      ],
      theory:"La supressió té una condició: la dièresi cau només si el primitiu no en duu. Quan al mot d'origen la i ja fa síl·laba tota sola —perquè hi porta accent o dièresi—, el derivat en -al se la queda: veí → veïnal, proïsme → proïsmal. En canvi romboide té diftong, i per això romboidal va sense.", example:'Un camí veïnal. / L\'amor proïsmal. / Una cara romboidal.' },

    { id:'iec-di5', type:'choice', level:'iec', category:'La dièresi que va caure',
      question:'Quina parella està ben escrita?',
      options:['laical i laïcisme','laïcal i laicisme','laical i laicisme'],
      correct:0,
      variants:[
        { options:['heroicitat i heroic','heroïcitat i heroic','heroïcitat i heroïc'], correct:1 },
        { options:['arcaic i arcaitzant','arcaïc i arcaïtzant','arcaic i arcaïtzant'], correct:2 },
      ],
      theory:"Cal separar tres coses: el primitiu (laic, heroic, arcaic: mai amb dièresi, perquè hi ha diftong), el derivat en -al (laical: sense, des del 2016) i els derivats amb els altres sufixos (laïcisme, heroïcitat, arcaïtzant: amb dièresi, perquè el diftong s'hi desfà en perdre l'accent).", example:'laic → laical (sense) i laïcisme (amb). / heroic → heroïcitat.' },

    { id:'iec-di6', type:'reading', level:'iec', category:'La dièresi que va caure',
      text:'L\'informe descriu primer el comportament fluidal de la pasta dins del motlle i, unes línies més avall, la fluïditat que assoleix quan s\'escalfa. Les dues formes surten del mateix mot.',
      question:'Per què «fluidal» va sense dièresi i «fluïditat» amb dièresi?',
      options:[
        'Perquè el sufix -al manté el diftong i el sufix -itat el desfà',
        'Perquè «fluidal» és un adjectiu i «fluïditat» és un nom abstracte format amb un sufix culte',
        'Perquè «fluïditat» és un cultisme modern i «fluidal» una forma patrimonial molt més antiga'
      ],
      correct:0,
      variants:[
        { text:'El camí veïnal voreja tota la finca; al capdamunt s\'hi veu una construcció de planta trapezoidal.', question:'Per què «veïnal» duu dièresi i «trapezoidal» no, si tots dos acaben en -al?', options:['Perquè «veïnal» deriva d\'un nom comú i «trapezoidal» deriva d\'un adjectiu de geometria','Perquè «veïnal» és un mot patrimonial antic i «trapezoidal» és un cultisme modern','Perquè a «veí» la i ja fa síl·laba tota sola i a «trapezoide» hi forma diftong'], correct:2 },
      ],
      theory:"Tota la regla es resol amb una pregunta sobre el primitiu: la i hi forma diftong? Si hi forma diftong (fluid, trapezoide, laic), el derivat en -al no duu dièresi perquè el diftong s'hi manté; els altres sufixos sí que en duen perquè el desfan. Si la i ja hi fa síl·laba tota sola (veí, proïsme), el derivat la conserva sempre.", example:'fluid → fluidal (sense) i fluïditat (amb). / veí → veïnal (sempre amb).' },

  ]
};
