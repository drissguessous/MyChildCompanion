import type { Chapter } from '../types';

export const GEN_D_6AP_EVEIL_1: Chapter[] = [
  {
    id: "6AP-eveil-o1",
    levelId: "6AP",
    subjectId: "eveil",
    title: "L’énergie électrique",
    lang: "fr",
    objectives: [
      "Citer des sources d’énergie qui servent à produire l’électricité",
      "Expliquer les transformations d’énergie dans un appareil",
      "Respecter les règles de sécurité électrique"
    ],
    lesson: [
      {
        type: "p",
        text: "Le soir, à Midelt, Touda appuie sur l’interrupteur et la lampe s’allume. D’où vient l’énergie qui fait briller cette lampe ? Et que devient-elle ?"
      },
      {
        type: "h",
        text: "Qu’est-ce que l’énergie ?"
      },
      {
        type: "p",
        text: "L’énergie permet d’éclairer, de chauffer, de mettre en mouvement. Elle existe sous plusieurs formes : lumineuse, électrique, thermique (la chaleur), chimique (dans les aliments, les piles, le gaz) et l’énergie du mouvement (le vent, l’eau qui coule)."
      },
      {
        type: "rule",
        text: "L’énergie ne se crée pas à partir de rien et ne disparaît pas : elle passe d’une forme à une autre, ou d’un objet à un autre."
      },
      {
        type: "h",
        text: "Comment produit-on l’électricité ?"
      },
      {
        type: "list",
        items: [
          "Centrale hydraulique : l’eau retenue par un barrage descend et fait tourner une turbine.",
          "Éolienne : le vent fait tourner les pales.",
          "Panneaux photovoltaïques : ils transforment directement la lumière du soleil en électricité.",
          "Centrale thermique : la chaleur du charbon ou du gaz qui brûle transforme l’eau en vapeur, et la vapeur fait tourner une turbine.",
          "Pile : elle transforme de l’énergie chimique en une petite quantité d’énergie électrique."
        ]
      },
      {
        type: "p",
        text: "Dans beaucoup de centrales, la turbine entraîne un alternateur. C’est cette machine qui produit l’électricité. Des câbles la transportent ensuite jusqu’aux maisons."
      },
      {
        type: "rule",
        text: "Une source d’énergie est renouvelable si la nature la renouvelle sans cesse : soleil, vent, eau. Elle est non renouvelable si sa réserve s’épuise : charbon, pétrole, gaz naturel."
      },
      {
        type: "example",
        text: "Le Maroc utilise le soleil près de Ouarzazate, le vent près de Tarfaya et l’eau de ses barrages, comme celui de Bin El Ouidane. Ces trois sources sont renouvelables."
      },
      {
        type: "h",
        text: "Que fait l’appareil avec l’électricité ?"
      },
      {
        type: "p",
        text: "Un appareil électrique reçoit de l’énergie électrique et la transforme. Pour l’analyser : 1. je nomme l’énergie reçue ; 2. je cherche l’effet utile ; 3. je cherche l’énergie perdue, souvent de la chaleur."
      },
      {
        type: "example",
        text: "Une lampe reçoit de l’énergie électrique. Elle donne de la lumière : c’est l’effet utile. Elle devient aussi un peu chaude : cette chaleur est une énergie perdue."
      },
      {
        type: "example",
        text: "Un ventilateur transforme l’énergie électrique en mouvement. Un fer à repasser la transforme en chaleur. Un haut-parleur la transforme en son."
      },
      {
        type: "h",
        text: "Le danger électrique"
      },
      {
        type: "rule",
        text: "Le courant des prises de la maison peut tuer. On ne met jamais un objet dans une prise, on ne touche pas un appareil avec les mains mouillées et on n’approche pas d’un câble dénudé ou tombé au sol."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Dire que la prise « fabrique » l’électricité : elle la fait seulement arriver. L’électricité est produite dans une centrale.",
          "Confondre éolienne et panneau solaire : la première utilise le vent, le second la lumière."
        ]
      },
      {
        type: "p",
        text: "En résumé : on produit l’électricité à partir d’autres formes d’énergie, puis les appareils la transforment en lumière, en chaleur, en mouvement ou en son."
      },
      {
        type: "tip",
        text: "Pour tes expériences, utilise seulement une pile de 4,5 V et une petite ampoule adaptée. Tu pourras tout observer en sécurité."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Une éolienne produit de l’électricité grâce :",
        choices: [
          "au soleil",
          "au vent",
          "au charbon"
        ],
        answer: 1,
        explanation: "Le vent pousse les pales de l’éolienne. Leur mouvement fait tourner la machine qui produit l’électricité."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Un ventilateur transforme l’énergie électrique principalement en :",
        choices: [
          "lumière",
          "son",
          "mouvement"
        ],
        answer: 2,
        explanation: "L’effet utile du ventilateur est de faire tourner ses pales : c’est un mouvement. Il fait aussi un peu de bruit et de chaleur, mais ce n’est pas son rôle."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Vrai ou faux : on peut faire des expériences avec les prises électriques de la maison.",
        answer: false,
        explanation: "Faux. Le courant des prises peut tuer. Pour une expérience, on utilise une pile de 4,5 V."
      },
      {
        id: "q4",
        type: "text",
        prompt: "Quel objet transforme directement la lumière du soleil en électricité ? (deux mots)",
        accept: [
          "panneau solaire",
          "panneaux solaires",
          "un panneau solaire",
          "le panneau solaire",
          "les panneaux solaires",
          "des panneaux solaires",
          "panneau photovoltaïque",
          "panneaux photovoltaïques",
          "un panneau photovoltaïque",
          "cellule photovoltaïque",
          "cellules photovoltaïques"
        ],
        explanation: "Le panneau solaire photovoltaïque reçoit la lumière et fournit de l’électricité, sans turbine."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "Vrai ou faux : un fer à repasser transforme l’énergie électrique en chaleur.",
        answer: true,
        explanation: "Vrai. Le courant chauffe la semelle du fer, et cette chaleur aide à enlever les plis."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Laquelle de ces sources d’énergie n’est pas renouvelable ?",
        choices: [
          "le charbon",
          "le vent",
          "l’eau des barrages",
          "le soleil"
        ],
        answer: 0,
        explanation: "Le charbon se forme en des millions d’années et sa réserve diminue quand on le brûle. Le vent, l’eau et le soleil se renouvellent sans cesse."
      },
      {
        id: "q7",
        type: "text",
        prompt: "Dans une centrale hydraulique, quelle machine l’eau fait-elle tourner ?",
        accept: [
          "turbine",
          "une turbine",
          "la turbine",
          "turbines",
          "les turbines"
        ],
        explanation: "L’eau descend du barrage et pousse les pales de la turbine. La turbine entraîne ensuite l’alternateur, qui produit l’électricité."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Une lampe allumée devient chaude. Cette chaleur est :",
        choices: [
          "l’effet utile de la lampe",
          "une énergie créée à partir de rien",
          "de l’énergie lumineuse",
          "une énergie perdue"
        ],
        answer: 3,
        explanation: "On allume une lampe pour avoir de la lumière. La chaleur n’est pas ce qu’on recherche : c’est une énergie perdue pour l’éclairage."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Explique le trajet de l’énergie depuis l’eau d’un barrage jusqu’à la lampe de ta chambre.",
        modelAnswer: "L’eau du barrage descend et fait tourner une turbine. La turbine entraîne un alternateur, qui transforme le mouvement en énergie électrique. Des câbles transportent l’électricité jusqu’à la maison. Quand j’appuie sur l’interrupteur, la lampe transforme l’énergie électrique en lumière et en un peu de chaleur.",
        points: 2,
        explanation: "La réponse doit suivre l’ordre : eau en mouvement, turbine, alternateur, câbles, lampe. À chaque étape, l’énergie change de forme ou se déplace."
      }
    ]
  },
  {
    id: "6AP-eveil-o2",
    levelId: "6AP",
    subjectId: "eveil",
    title: "La consommation d’énergie électrique",
    lang: "fr",
    objectives: [
      "Lire la puissance d’un appareil en watts",
      "Calculer l’énergie consommée en wattheures et en kilowattheures",
      "Proposer des gestes pour économiser l’électricité"
    ],
    lesson: [
      {
        type: "p",
        text: "Chaque mois, la famille de Jilali, à Khouribga, reçoit une facture d’électricité. Ce mois-ci, elle a augmenté. Quels appareils consomment le plus ? Comment le savoir ?"
      },
      {
        type: "h",
        text: "La puissance d’un appareil"
      },
      {
        type: "p",
        text: "Sur chaque appareil, une étiquette indique sa puissance en watts (symbole W) ou en kilowatts (kW). La puissance indique la quantité d’énergie que l’appareil utilise à chaque seconde. Un radiateur est beaucoup plus puissant qu’une petite lampe."
      },
      {
        type: "rule",
        text: "1 kW = 1 000 W. Pour passer des watts aux kilowatts, on divise par 1 000."
      },
      {
        type: "h",
        text: "L’énergie consommée"
      },
      {
        type: "p",
        text: "L’énergie consommée dépend de deux choses : la puissance de l’appareil et la durée d’utilisation. Une petite lampe allumée toute la journée peut consommer autant qu’un gros appareil utilisé quelques minutes."
      },
      {
        type: "rule",
        text: "Énergie consommée = puissance × durée. Si la puissance est en watts et la durée en heures, l’énergie est en wattheures (Wh). Si la puissance est en kilowatts, l’énergie est en kilowattheures (kWh). 1 kWh = 1 000 Wh."
      },
      {
        type: "h",
        text: "La méthode de calcul"
      },
      {
        type: "list",
        items: [
          "1. Je lis la puissance et je la mets en kW si on demande des kWh.",
          "2. Je mets la durée en heures.",
          "3. Je multiplie, puis j’écris l’unité."
        ]
      },
      {
        type: "example",
        text: "Une télévision de 100 W reste allumée 4 heures. Énergie : 100 × 4 = 400. Elle consomme 400 Wh, c’est-à-dire 400 ÷ 1 000 = 0,4 kWh."
      },
      {
        type: "example",
        text: "Un radiateur de 2 000 W fonctionne 3 heures. Je convertis : 2 000 W = 2 kW. Énergie : 2 × 3 = 6. Il consomme 6 kWh."
      },
      {
        type: "example",
        text: "Une lampe de 10 W est allumée 5 heures par jour pendant 30 jours. Durée totale : 5 × 30 = 150 heures. Énergie : 10 × 150 = 1 500 Wh, soit 1,5 kWh pour le mois."
      },
      {
        type: "h",
        text: "Le compteur et la facture"
      },
      {
        type: "p",
        text: "Le compteur électrique mesure l’énergie en kWh. Pour connaître la consommation d’un mois, on fait une soustraction : nombre lu à la fin du mois moins nombre lu au début."
      },
      {
        type: "example",
        text: "Début du mois : 4 520 kWh. Fin du mois : 4 655 kWh. Consommation : 4 655 − 4 520 = 135 kWh."
      },
      {
        type: "h",
        text: "Économiser l’électricité"
      },
      {
        type: "list",
        items: [
          "Éteindre la lumière en quittant une pièce et profiter de la lumière du jour.",
          "Choisir des lampes LED, qui donnent la même lumière avec moins d’énergie.",
          "Éteindre complètement les appareils au lieu de les laisser en veille.",
          "Bien fermer le réfrigérateur et ne pas y mettre un plat encore chaud."
        ]
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Confondre puissance (W) et énergie (Wh ou kWh) : il faut multiplier par la durée.",
          "Multiplier des minutes : 30 minutes, c’est 0,5 heure."
        ]
      },
      {
        type: "p",
        text: "En résumé : plus un appareil est puissant et plus il fonctionne longtemps, plus il consomme. Économiser l’énergie protège l’environnement et réduit la facture."
      },
      {
        type: "tip",
        text: "Deviens gardien de l’énergie à la maison : chaque lampe éteinte au bon moment compte vraiment !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Combien de watts y a-t-il dans 3 kW ?",
        answer: 3000,
        unit: "W",
        explanation: "1 kW = 1 000 W, donc 3 × 1 000 = 3 000 W."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Quelle unité utilise le compteur pour mesurer l’énergie consommée ?",
        choices: [
          "le kilowattheure (kWh)",
          "le volt (V)",
          "le mètre (m)",
          "le kilogramme (kg)"
        ],
        answer: 0,
        explanation: "Le compteur mesure une énergie électrique, en kilowattheures. Le volt mesure une tension, le mètre une longueur et le kilogramme une masse."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Un four de 2 kW fonctionne 2 heures. Combien de kWh consomme-t-il ?",
        answer: 4,
        unit: "kWh",
        explanation: "Énergie = puissance × durée : 2 × 2 = 4 kWh."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Vrai ou faux : un appareil laissé en veille ne consomme jamais d’électricité.",
        answer: false,
        explanation: "Faux. Le petit voyant reste allumé et l’appareil attend un signal : il consomme un peu d’énergie, jour et nuit."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Une télévision de 80 W reste allumée 5 heures. Combien de wattheures consomme-t-elle ?",
        answer: 400,
        unit: "Wh",
        explanation: "Énergie = puissance × durée : 80 × 5 = 400 Wh."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Quel appareil consomme le plus d’énergie en une heure ?",
        choices: [
          "une lampe LED de 10 W",
          "un ordinateur de 60 W",
          "un radiateur de 1 500 W"
        ],
        answer: 2,
        explanation: "La durée est la même pour les trois. C’est donc l’appareil le plus puissant qui consomme le plus : le radiateur."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Un fer à repasser de 2 000 W fonctionne pendant 30 minutes. Combien de kWh consomme-t-il ?",
        answer: 1,
        unit: "kWh",
        explanation: "On convertit : 2 000 W = 2 kW et 30 minutes = 0,5 heure. Énergie : 2 × 0,5 = 1 kWh."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Le compteur d’une maison indique 7 310 kWh au début du mois et 7 428 kWh à la fin. Quelle est la consommation du mois ?",
        answer: 118,
        unit: "kWh",
        explanation: "On fait une soustraction : 7 428 − 7 310 = 118 kWh."
      },
      {
        id: "q9",
        type: "number",
        prompt: "On remplace une lampe de 60 W par une lampe LED de 9 W. Combien de wattheures économise-t-on en 100 heures d’éclairage ?",
        answer: 5100,
        unit: "Wh",
        explanation: "À chaque heure, on économise 60 − 9 = 51 Wh. En 100 heures : 51 × 100 = 5 100 Wh, soit 5,1 kWh."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Donne trois gestes simples pour réduire la consommation d’électricité de ta maison, et explique pourquoi chacun est utile.",
        modelAnswer: "1. J’éteins la lumière quand je sors d’une pièce : la durée d’utilisation diminue. 2. Nous choisissons des lampes LED : leur puissance est plus petite pour la même lumière. 3. J’éteins complètement la télévision au lieu de la laisser en veille : elle ne consomme plus d’énergie quand personne ne la regarde.",
        points: 2,
        explanation: "L’énergie consommée est égale à puissance × durée. Un bon geste diminue donc la puissance, ou la durée, ou les deux."
      }
    ]
  },
  {
    id: "6AP-eveil-o3",
    levelId: "6AP",
    subjectId: "eveil",
    title: "Les leviers et leur loi",
    lang: "fr",
    objectives: [
      "Reconnaître les éléments d’un levier",
      "Comprendre comment un levier diminue l’effort",
      "Appliquer la loi du levier dans des cas simples"
    ],
    lesson: [
      {
        type: "p",
        text: "Dans un champ près d’Imilchil, une grosse pierre gêne le passage. Brahim n’arrive pas à la soulever avec les mains. Son oncle glisse une longue barre de fer sous la pierre, pose la barre sur un caillou et appuie à l’autre bout : la pierre se lève ! Pourquoi est-ce plus facile ?"
      },
      {
        type: "h",
        text: "Qu’est-ce qu’un levier ?"
      },
      {
        type: "rule",
        text: "Un levier est une barre rigide qui peut tourner autour d’un point fixe, appelé point d’appui. On l’utilise pour soulever, serrer, couper ou déplacer un objet."
      },
      {
        type: "list",
        items: [
          "Le point d’appui : le point autour duquel la barre tourne (ici, le caillou).",
          "La force motrice : l’effort exercé par la personne.",
          "La force résistante : la force exercée par la charge (ici, la pierre).",
          "Le bras de levier : la distance entre le point d’appui et une force. Il y en a deux."
        ]
      },
      {
        type: "p",
        text: "Une force se mesure en newtons (symbole N). Sur la Terre, un objet de 1 kg pèse environ 10 N."
      },
      {
        type: "h",
        text: "La loi du levier"
      },
      {
        type: "rule",
        text: "À l’équilibre : force motrice × bras de la force motrice = force résistante × bras de la force résistante."
      },
      {
        type: "p",
        text: "Conséquence : plus on appuie loin du point d’appui, moins l’effort à fournir est grand. C’est pour cela que l’oncle de Brahim choisit une longue barre et pose le caillou tout près de la pierre."
      },
      {
        type: "h",
        text: "Appliquer la loi : la méthode"
      },
      {
        type: "list",
        items: [
          "1. Je repère le point d’appui et les deux forces.",
          "2. Je note les deux bras, dans la même unité.",
          "3. Je calcule le produit que je connais entièrement.",
          "4. Je divise par le nombre connu de l’autre côté."
        ]
      },
      {
        type: "example",
        text: "Une charge de 300 N est à 1 m du point d’appui. On appuie à 3 m de ce point. Produit connu : 300 × 1 = 300. Force motrice : 300 ÷ 3 = 100. Une force de 100 N suffit pour l’équilibre : l’effort est trois fois plus petit."
      },
      {
        type: "example",
        text: "Sur une balançoire à bascule, Safia pèse 300 N et s’assoit à 2 m du point d’appui. Son cousin pèse 400 N. Où doit-il s’asseoir pour l’équilibre ? Produit connu : 300 × 2 = 600. Distance : 600 ÷ 400 = 1,5. Il s’assoit à 1,5 m du point d’appui, de l’autre côté."
      },
      {
        type: "example",
        text: "La balançoire est-elle en équilibre avec 50 N à 4 m d’un côté et 60 N à 3 m de l’autre ? D’un côté : 50 × 4 = 200. De l’autre : 60 × 3 = 180. Les produits sont différents : elle penche du côté de la force de 50 N."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Mesurer le bras à partir du bout de la barre : on mesure toujours à partir du point d’appui.",
          "Croire que le plus lourd fait toujours descendre la balançoire : la distance compte aussi.",
          "Oublier l’unité : newton (N) pour une force, mètre (m) pour une distance."
        ]
      },
      {
        type: "p",
        text: "En résumé : un levier a un point d’appui, une force motrice et une force résistante. Un long bras du côté de l’effort rend le travail plus facile."
      },
      {
        type: "tip",
        text: "Pose une règle sur un crayon et place des pièces identiques de chaque côté : tu retrouveras la loi du levier en t’amusant."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Le point fixe autour duquel tourne un levier s’appelle :",
        choices: [
          "la force motrice",
          "le point d’appui",
          "la charge"
        ],
        answer: 1,
        explanation: "La barre tourne autour du point d’appui. La force motrice est l’effort de la personne, et la charge est l’objet à déplacer."
      },
      {
        id: "q2",
        type: "tf",
        prompt: "Vrai ou faux : plus le bras de la force motrice est long, plus l’effort à fournir est petit.",
        answer: true,
        explanation: "Vrai. Le produit force × bras reste le même : si le bras augmente, la force nécessaire diminue."
      },
      {
        id: "q3",
        type: "text",
        prompt: "Comment s’appelle la force exercée par la charge ? La force…",
        accept: [
          "résistante",
          "force résistante",
          "la force résistante"
        ],
        explanation: "La charge résiste au mouvement : sa force est appelée force résistante. L’effort de la personne est la force motrice."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Une charge de 200 N est à 1 m du point d’appui. On appuie à 4 m du point d’appui. Quelle force faut-il pour l’équilibre ?",
        answer: 50,
        unit: "N",
        explanation: "Produit connu : 200 × 1 = 200. Force : 200 ÷ 4 = 50 N."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Pour soulever une lourde pierre avec une barre, où faut-il placer le point d’appui ?",
        choices: [
          "près de la pierre",
          "près de la main",
          "toujours au milieu de la barre"
        ],
        answer: 0,
        explanation: "Près de la pierre, le bras de la charge est court et celui de l’effort est long. L’effort est donc plus petit."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Sur une balançoire, Ghali (250 N) est à 2 m du point d’appui. Quelle distance doit choisir un enfant de 200 N, de l’autre côté, pour l’équilibre ?",
        answer: 2.5,
        unit: "m",
        explanation: "Produit connu : 250 × 2 = 500. Distance : 500 ÷ 200 = 2,5 m. L’enfant plus léger s’assoit plus loin."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Vrai ou faux : un levier avec 30 N à 2 m d’un côté et 20 N à 3 m de l’autre est en équilibre.",
        answer: true,
        explanation: "Vrai. D’un côté : 30 × 2 = 60. De l’autre : 20 × 3 = 60. Les deux produits sont égaux."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Un maçon appuie avec une force de 100 N à 2 m du point d’appui. La charge est à 0,5 m de ce point, de l’autre côté. Quelle force résistante peut-il équilibrer ?",
        answer: 400,
        unit: "N",
        explanation: "Produit connu : 100 × 2 = 200. Force résistante : 200 ÷ 0,5 = 400 N. Le levier multiplie son effort par 4."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Un petit enfant veut jouer à la balançoire à bascule avec son père, qui est bien plus lourd. Où doivent-ils s’asseoir pour être en équilibre ? Explique avec la loi du levier.",
        modelAnswer: "Le père doit s’asseoir près du point d’appui et l’enfant loin du point d’appui. À l’équilibre, le produit force × distance est le même des deux côtés. Comme la force du père est plus grande, sa distance doit être plus petite. Comme celle de l’enfant est plus petite, sa distance doit être plus grande.",
        points: 2,
        explanation: "On compare les deux produits force × bras. Une grande force avec un petit bras peut équilibrer une petite force avec un grand bras."
      }
    ]
  },
  {
    id: "6AP-eveil-o4",
    levelId: "6AP",
    subjectId: "eveil",
    title: "Types de leviers (projet technologique)",
    lang: "fr",
    objectives: [
      "Distinguer les trois types de leviers",
      "Classer des outils de la vie quotidienne",
      "Réaliser un petit projet technologique avec un levier"
    ],
    lesson: [
      {
        type: "p",
        text: "Une paire de ciseaux, une brouette, une pince à épiler : ces trois objets sont des leviers. Pourtant, ils ne sont pas organisés de la même façon. Comment les classer ?"
      },
      {
        type: "h",
        text: "Rappel : les trois éléments"
      },
      {
        type: "p",
        text: "Dans tout levier, on trouve le point d’appui (A), la force résistante de la charge (R) et la force motrice de la personne (M). Pour connaître le type, on regarde lequel des trois est placé entre les deux autres."
      },
      {
        type: "rule",
        text: "Levier inter-appui : le point d’appui est au milieu. Levier inter-résistant : la charge est au milieu. Levier inter-moteur : l’effort est au milieu."
      },
      {
        type: "h",
        text: "Des exemples pour chaque type"
      },
      {
        type: "list",
        items: [
          "Inter-appui : balançoire à bascule, ciseaux, tenailles, pied-de-biche, balance à deux plateaux.",
          "Inter-résistant : brouette, casse-noix, décapsuleur.",
          "Inter-moteur : pince à épiler, pince à sucre, canne à pêche."
        ]
      },
      {
        type: "h",
        text: "La méthode pour classer un outil"
      },
      {
        type: "list",
        items: [
          "1. Je cherche ce qui ne bouge pas quand l’outil tourne : c’est le point d’appui.",
          "2. Je cherche où se trouve l’objet à couper, à soulever ou à serrer : c’est la charge.",
          "3. Je cherche où je pose la main : c’est l’effort.",
          "4. Je regarde lequel est au milieu et je donne le type."
        ]
      },
      {
        type: "example",
        text: "La brouette. Le point d’appui est l’axe de la roue, à l’avant. La charge est le sable, dans la caisse. L’effort est aux poignées, à l’arrière. La charge est au milieu : c’est un levier inter-résistant."
      },
      {
        type: "example",
        text: "Les ciseaux. L’axe (la petite vis) est le point d’appui. Le papier est à un bout, les doigts sont à l’autre bout. Le point d’appui est au milieu : c’est un levier inter-appui, et même un levier double, car il y a deux lames."
      },
      {
        type: "example",
        text: "La pince à épiler. Les deux branches sont soudées à une extrémité : c’est le point d’appui. Le poil est à l’autre extrémité. Les doigts serrent entre les deux : c’est un levier inter-moteur."
      },
      {
        type: "h",
        text: "À quoi sert chaque type ?"
      },
      {
        type: "rule",
        text: "Un levier inter-résistant diminue toujours l’effort, car le bras de l’effort est le plus long. Un levier inter-moteur ne diminue pas l’effort, mais il rend le geste plus précis ou plus ample. Un levier inter-appui peut faire l’un ou l’autre selon la place du point d’appui."
      },
      {
        type: "h",
        text: "Le projet : une petite catapulte"
      },
      {
        type: "list",
        items: [
          "Matériel : une règle plate de 30 cm, un crayon rond, du ruban adhésif, un bouchon en plastique, une boulette de papier.",
          "Fabrication : je pose le crayon sur la table et je le fixe avec du ruban adhésif. Je colle le bouchon à un bout de la règle. Je pose la règle sur le crayon et la boulette dans le bouchon.",
          "Essais : j’appuie sur l’autre bout. Je déplace le crayon et je note, à chaque essai, la distance parcourue par la boulette.",
          "Conclusion : je présente un dessin avec A, R et M, et je dis quel réglage envoie la boulette le plus loin."
        ]
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Regarder le milieu de l’objet au lieu de l’élément placé entre les deux autres.",
          "Confondre casse-noix et ciseaux : dans le casse-noix, l’axe est au bout et la noix est au milieu."
        ]
      },
      {
        type: "p",
        text: "En résumé : appui au milieu, inter-appui ; charge au milieu, inter-résistant ; effort au milieu, inter-moteur. Le nom du type dit ce qui est au milieu."
      },
      {
        type: "tip",
        text: "Ne vise jamais une personne avec ta catapulte, même avec du papier. Et note tous tes essais : un bon technicien apprend de chacun d’eux."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Une paire de ciseaux est un levier :",
        choices: [
          "inter-moteur",
          "inter-résistant",
          "inter-appui"
        ],
        answer: 2,
        explanation: "L’axe des ciseaux, qui est le point d’appui, se trouve entre les doigts et le papier."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Une brouette est un levier :",
        choices: [
          "inter-résistant",
          "inter-appui",
          "inter-moteur"
        ],
        answer: 0,
        explanation: "La roue est le point d’appui, les mains sont aux poignées et le chargement est entre les deux. La charge est au milieu."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Une pince à épiler est un levier :",
        choices: [
          "inter-appui",
          "inter-moteur",
          "inter-résistant"
        ],
        answer: 1,
        explanation: "Le point d’appui est le bout où les branches se rejoignent. Les doigts serrent entre ce point et la pointe de la pince."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Vrai ou faux : dans un levier inter-appui, le point d’appui est entre l’effort et la charge.",
        answer: true,
        explanation: "Vrai. « Inter » signifie « entre » : c’est l’appui qui est placé entre les deux forces."
      },
      {
        id: "q5",
        type: "text",
        prompt: "Dans un casse-noix, qu’est-ce qui se trouve au milieu : l’appui, la charge ou l’effort ?",
        accept: [
          "la charge",
          "charge",
          "la noix",
          "noix",
          "force résistante",
          "la force résistante"
        ],
        explanation: "L’axe est à un bout et les mains serrent à l’autre. La noix, qui est la charge, est au milieu : le casse-noix est un levier inter-résistant."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Quel outil est du même type que la balançoire à bascule ?",
        choices: [
          "le décapsuleur",
          "la brouette",
          "la pince à sucre",
          "les tenailles"
        ],
        answer: 3,
        explanation: "La balançoire est un levier inter-appui. Les tenailles aussi : leur axe est entre les mains et l’objet serré."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Vrai ou faux : une brouette diminue l’effort nécessaire pour soulever le chargement.",
        answer: true,
        explanation: "Vrai. Les poignées sont plus loin de la roue que le chargement. Le bras de l’effort est le plus long, donc l’effort est plus petit que le poids de la charge."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Dans une brouette, une charge de 400 N est à 0,5 m de l’axe de la roue. Les poignées sont à 1,6 m de cet axe. Quelle force faut-il pour soulever la charge (sans compter le poids de la brouette) ?",
        answer: 125,
        unit: "N",
        explanation: "Produit connu : 400 × 0,5 = 200. Force : 200 ÷ 1,6 = 125 N. C’est bien plus petit que 400 N."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Hanae a trouvé un décapsuleur dans la cuisine. Explique comment elle peut trouver son type de levier.",
        modelAnswer: "Elle repère les trois éléments. Le bout du décapsuleur posé sur le dessus de la capsule est le point d’appui. Le bord de la capsule qui se soulève est la charge. La main tient l’autre bout : c’est l’effort. La charge est placée entre le point d’appui et l’effort. Le décapsuleur est donc un levier inter-résistant.",
        points: 2,
        explanation: "On applique toujours la même méthode : trouver l’appui, la charge et l’effort, puis regarder lequel est au milieu."
      }
    ]
  },
  {
    id: "6AP-eveil-o5",
    levelId: "6AP",
    subjectId: "eveil",
    title: "L’air autour de nous",
    lang: "fr",
    objectives: [
      "Prouver que l’air existe, occupe de l’espace et a une masse",
      "Connaître la composition de l’air",
      "Expliquer pourquoi il faut protéger la qualité de l’air"
    ],
    lesson: [
      {
        type: "p",
        text: "Anir retourne un verre « vide » et l’enfonce tout droit dans une bassine d’eau. Surprise : l’eau n’entre presque pas dans le verre ! Le verre était-il vraiment vide ?"
      },
      {
        type: "h",
        text: "L’air est partout"
      },
      {
        type: "p",
        text: "L’air est un mélange de gaz. Il est invisible et sans odeur. On le sent quand le vent souffle ou quand on agite un éventail. La couche d’air qui entoure la Terre s’appelle l’atmosphère."
      },
      {
        type: "h",
        text: "Les propriétés de l’air"
      },
      {
        type: "rule",
        text: "L’air est de la matière : il occupe de l’espace et il a une masse. Il n’a pas de forme propre : il remplit tout le récipient. On peut le comprimer (réduire son volume) et le laisser se détendre."
      },
      {
        type: "example",
        text: "Il occupe de l’espace. Le verre d’Anir était plein d’air : l’air empêche l’eau d’entrer. Si Anir penche le verre sous l’eau, des bulles s’échappent et l’eau prend la place de l’air."
      },
      {
        type: "example",
        text: "Il a une masse. On pèse un ballon de basket peu gonflé, puis on ajoute de l’air et on le pèse de nouveau. La balance indique quelques grammes de plus : c’est la masse de l’air ajouté. Un litre d’air pèse environ 1,2 g."
      },
      {
        type: "example",
        text: "Il se comprime. On tire le piston d’une seringue sans aiguille, on bouche le bout avec le doigt et on pousse : le piston avance un peu. Quand on le lâche, il revient. Avec de l’eau à la place de l’air, le piston ne bouge presque pas."
      },
      {
        type: "h",
        text: "De quoi l’air est-il fait ?"
      },
      {
        type: "rule",
        text: "L’air sec contient environ 78 % de diazote, 21 % de dioxygène et 1 % d’autres gaz, dont le dioxyde de carbone. Il contient aussi une quantité variable de vapeur d’eau."
      },
      {
        type: "p",
        text: "Cela signifie que dans 100 litres d’air, il y a environ 78 litres de diazote et 21 litres de dioxygène. Le dioxygène est indispensable à la respiration des êtres vivants et aux combustions."
      },
      {
        type: "h",
        text: "L’air et la vie"
      },
      {
        type: "list",
        items: [
          "Les êtres humains, les animaux et les plantes respirent le dioxygène de l’air.",
          "À la lumière, les plantes vertes absorbent du dioxyde de carbone et rejettent du dioxygène.",
          "Les fumées des voitures, des usines et des déchets brûlés polluent l’air et gênent la respiration."
        ]
      },
      {
        type: "p",
        text: "Pour protéger l’air, on peut marcher ou utiliser le bus pour les petits trajets, planter des arbres et ne jamais brûler les déchets."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Dire qu’une bouteille sans eau est « vide » : elle est pleine d’air.",
          "Croire que l’air est surtout fait de dioxygène : le gaz le plus abondant est le diazote.",
          "Dire que l’air ne pèse rien : sa masse est petite, mais elle existe."
        ]
      },
      {
        type: "p",
        text: "En résumé : l’air est un mélange de gaz invisible, qui occupe de l’espace, a une masse et se comprime. Il est composé surtout de diazote et de dioxygène."
      },
      {
        type: "tip",
        text: "Ouvre la fenêtre de ta chambre quelques minutes chaque jour : l’air se renouvelle et tu te sens mieux pour travailler."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Quel gaz est le plus abondant dans l’air ?",
        choices: [
          "le dioxygène",
          "le dioxyde de carbone",
          "le diazote"
        ],
        answer: 2,
        explanation: "L’air contient environ 78 % de diazote, contre 21 % de dioxygène et très peu de dioxyde de carbone."
      },
      {
        id: "q2",
        type: "tf",
        prompt: "Vrai ou faux : l’air a une masse.",
        answer: true,
        explanation: "Vrai. Un ballon bien gonflé est un peu plus lourd que le même ballon peu gonflé. Un litre d’air pèse environ 1,2 g."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Vrai ou faux : on ne peut pas comprimer l’air.",
        answer: false,
        explanation: "Faux. Dans une seringue bouchée, le piston avance quand on pousse : le volume de l’air diminue. On dit qu’on le comprime."
      },
      {
        id: "q4",
        type: "text",
        prompt: "Quel gaz de l’air est indispensable à notre respiration ?",
        accept: [
          "dioxygène",
          "le dioxygène",
          "oxygène",
          "l’oxygène",
          "l’oxygène",
          "O2"
        ],
        explanation: "Notre corps utilise le dioxygène de l’air. On l’appelle souvent simplement « oxygène »."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Environ combien de litres de dioxygène y a-t-il dans 200 litres d’air ? (utilise 21 %)",
        answer: 42,
        unit: "L",
        explanation: "21 % signifie 21 litres pour 100 litres. Pour 200 litres, c’est deux fois plus : 21 × 2 = 42 litres."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "On enfonce un verre retourné, bien droit, dans l’eau. Pourquoi l’eau n’entre-t-elle presque pas ?",
        choices: [
          "Parce que l’air occupe la place",
          "Parce que le verre est trop lourd",
          "Parce que l’eau est froide"
        ],
        answer: 0,
        explanation: "Le verre est rempli d’air. Comme l’air ne peut pas sortir, il garde sa place et empêche l’eau de monter."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Un litre d’air pèse environ 1,2 g. Quelle est la masse de 50 litres d’air ?",
        answer: 60,
        unit: "g",
        explanation: "On multiplie : 1,2 × 50 = 60 g."
      },
      {
        id: "q8",
        type: "text",
        prompt: "Comment appelle-t-on la couche d’air qui entoure la Terre ?",
        accept: [
          "atmosphère",
          "l’atmosphère",
          "l’atmosphère"
        ],
        explanation: "L’atmosphère entoure la Terre. Elle contient l’air que nous respirons et nous protège d’une partie des rayons du soleil."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Propose une expérience simple, avec une bouteille en plastique et une bassine d’eau, pour montrer qu’une bouteille « vide » contient de l’air.",
        modelAnswer: "J’enfonce dans la bassine une bouteille ouverte et « vide », couchée ou un peu penchée. J’observe des bulles qui sortent du goulot, pendant que l’eau entre. Les bulles sont de l’air. J’en conclus que la bouteille n’était pas vide : elle était pleine d’air, et l’eau a pris sa place.",
        points: 2,
        explanation: "Une bonne réponse contient trois parties : ce que je fais, ce que j’observe (les bulles) et ce que je conclus (l’air occupait l’espace)."
      }
    ]
  },
  {
    id: "6AP-eveil-o6",
    levelId: "6AP",
    subjectId: "eveil",
    title: "Les combustions",
    lang: "fr",
    objectives: [
      "Nommer les trois éléments nécessaires à une combustion",
      "Distinguer combustion complète et incomplète",
      "Connaître les gestes de sécurité contre le feu et le monoxyde de carbone"
    ],
    lesson: [
      {
        type: "p",
        text: "Dans une maison d’Ifrane, l’hiver, on allume un poêle à bois. Le bois brûle, donne de la chaleur et devient de la cendre. Que se passe-t-il exactement ? Et pourquoi faut-il toujours laisser entrer un peu d’air frais ?"
      },
      {
        type: "h",
        text: "Qu’est-ce qu’une combustion ?"
      },
      {
        type: "rule",
        text: "Une combustion est une transformation chimique : un corps brûle avec le dioxygène de l’air. Elle dégage de la chaleur, souvent de la lumière, et elle forme de nouvelles substances."
      },
      {
        type: "list",
        items: [
          "Le combustible est ce qui brûle : bois, papier, charbon, gaz butane, cire de bougie.",
          "Le comburant est ce qui fait brûler : en général, le dioxygène de l’air.",
          "La source de chaleur fait démarrer la combustion : allumette, étincelle."
        ]
      },
      {
        type: "h",
        text: "Le triangle du feu"
      },
      {
        type: "rule",
        text: "Pour qu’un feu brûle, il faut trois éléments réunis : un combustible, un comburant et de la chaleur. Si on supprime un seul des trois, le feu s’éteint."
      },
      {
        type: "example",
        text: "Un adulte pose un verre retourné sur une bougie allumée. La flamme diminue, puis s’éteint. Explication : la bougie consomme du dioxygène et l’air ne se renouvelle plus sous le verre. Quand il n’y a plus assez de dioxygène, la combustion s’arrête."
      },
      {
        type: "example",
        text: "Comment éteint-on un feu ? En fermant le robinet de gaz, on enlève le combustible. En couvrant avec une couverture épaisse, on prive le feu de dioxygène. En versant de l’eau sur du bois, on enlève surtout de la chaleur."
      },
      {
        type: "h",
        text: "Combustion complète ou incomplète ?"
      },
      {
        type: "p",
        text: "Si l’air arrive bien, la combustion du gaz est complète : la flamme est bleue et il se forme du dioxyde de carbone et de l’eau. Si l’air manque, la combustion est incomplète : la flamme est jaune, elle fume, et il se forme du carbone (la suie noire) et du monoxyde de carbone."
      },
      {
        type: "rule",
        text: "Le monoxyde de carbone est un gaz très toxique. Il est invisible et n’a pas d’odeur : on ne peut pas le sentir. Il peut tuer en peu de temps."
      },
      {
        type: "example",
        text: "Pour reconnaître le dioxyde de carbone, on utilise l’eau de chaux. C’est un liquide transparent qui se trouble, c’est-à-dire devient blanc, au contact de ce gaz."
      },
      {
        type: "h",
        text: "Les règles de sécurité"
      },
      {
        type: "list",
        items: [
          "Aérer la pièce où fonctionne un chauffe-eau à gaz, un réchaud ou un brasero, et ne jamais boucher les grilles d’aération.",
          "Ne jamais dormir dans une pièce fermée avec un brasero allumé.",
          "En cas de maux de tête ou de vertiges : ouvrir les fenêtres, sortir et prévenir un adulte. Au Maroc, la Protection civile répond au 15.",
          "Ne jamais verser d’eau sur de l’huile en feu : l’adulte coupe le gaz et couvre la poêle."
        ]
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Confondre les deux gaz : le dioxyde de carbone trouble l’eau de chaux ; le monoxyde de carbone est le gaz très toxique des combustions incomplètes.",
          "Dire que le dioxygène brûle : c’est le combustible qui brûle, le dioxygène fait brûler."
        ]
      },
      {
        type: "p",
        text: "En résumé : combustible + comburant + chaleur donnent le feu. Avec assez d’air, la combustion est complète ; quand l’air manque, elle devient dangereuse."
      },
      {
        type: "tip",
        text: "Le feu et les allumettes, c’est toujours avec un adulte. Et toi, tu peux rappeler à ta famille d’aérer : c’est un geste qui sauve."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Quel est le comburant dans une combustion ordinaire ?",
        choices: [
          "le dioxygène de l’air",
          "le bois",
          "l’eau",
          "la cendre"
        ],
        answer: 0,
        explanation: "Le comburant fait brûler le combustible. Dans la vie courante, c’est le dioxygène de l’air. Le bois est un combustible."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Combien d’éléments composent le triangle du feu ?",
        answer: 3,
        unit: "éléments",
        explanation: "Il y en a 3 : le combustible, le comburant et la chaleur. C’est pour cela qu’on parle de triangle."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Vrai ou faux : le monoxyde de carbone se reconnaît facilement à son odeur.",
        answer: false,
        explanation: "Faux. Ce gaz est invisible et sans odeur. C’est ce qui le rend si dangereux : il faut donc aérer avant tout malaise."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Pourquoi une couverture épaisse posée sur un petit feu peut-elle l’éteindre ?",
        choices: [
          "Elle apporte du combustible",
          "Elle empêche l’arrivée du dioxygène",
          "Elle augmente la chaleur"
        ],
        answer: 1,
        explanation: "Sous la couverture, l’air ne se renouvelle plus. Le feu manque de comburant et s’éteint."
      },
      {
        id: "q5",
        type: "text",
        prompt: "Quel gaz trouble l’eau de chaux ?",
        accept: [
          "dioxyde de carbone",
          "le dioxyde de carbone",
          "CO2",
          "gaz carbonique",
          "le gaz carbonique"
        ],
        explanation: "L’eau de chaux devient blanche en présence de dioxyde de carbone. C’est le test qui permet de le reconnaître."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Une flamme de gaz jaune, qui laisse de la suie noire, montre une combustion :",
        choices: [
          "complète",
          "terminée",
          "incomplète"
        ],
        answer: 2,
        explanation: "La suie est du carbone qui n’a pas entièrement brûlé, car l’air manque. Il peut aussi se former du monoxyde de carbone : il faut aérer et faire vérifier l’appareil."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Vrai ou faux : on peut verser de l’eau sur une poêle d’huile en feu.",
        answer: false,
        explanation: "Faux. L’eau projette l’huile brûlante et agrandit le feu. Un adulte coupe le gaz et couvre la poêle avec un couvercle."
      },
      {
        id: "q8",
        type: "text",
        prompt: "Dans la combustion d’une bougie, comment appelle-t-on la cire : combustible ou comburant ?",
        accept: [
          "combustible",
          "le combustible",
          "un combustible"
        ],
        explanation: "La cire est ce qui brûle : c’est le combustible. Le comburant est le dioxygène de l’air."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Une famille utilise un chauffe-eau à gaz dans une petite salle de bain sans fenêtre ouverte. Explique le danger et donne deux conseils.",
        modelAnswer: "Dans une pièce fermée, le dioxygène n’est pas renouvelé. La combustion du gaz devient incomplète et produit du monoxyde de carbone, un gaz très toxique, invisible et sans odeur. Conseils : aérer la pièce et garder les grilles d’aération dégagées ; faire vérifier régulièrement le chauffe-eau et son conduit par un technicien.",
        points: 2,
        explanation: "Il faut relier trois idées : l’air manque, la combustion devient incomplète, du monoxyde de carbone se forme. Les conseils doivent permettre à l’air de circuler ou à l’appareil de bien fonctionner."
      }
    ]
  },
  {
    id: "6AP-eveil-o7",
    levelId: "6AP",
    subjectId: "eveil",
    title: "Les transformations de la matière",
    lang: "fr",
    objectives: [
      "Nommer les changements d’état",
      "Distinguer transformation physique et transformation chimique",
      "Savoir que la masse se conserve quand la matière change d’état"
    ],
    lesson: [
      {
        type: "p",
        text: "Dans la cuisine, Rabia observe : le beurre fond dans la poêle, l’eau bout dans la bouilloire, le pain grille et noircit. La matière change sans cesse. Mais ces changements sont-ils tous de la même sorte ?"
      },
      {
        type: "h",
        text: "Les trois états de la matière"
      },
      {
        type: "list",
        items: [
          "Solide : il garde sa forme, comme un glaçon ou une pierre.",
          "Liquide : il coule et prend la forme du récipient, comme l’eau ou l’huile.",
          "Gaz : il se répand dans tout l’espace, comme l’air ou la vapeur d’eau."
        ]
      },
      {
        type: "h",
        text: "Les changements d’état"
      },
      {
        type: "rule",
        text: "Fusion : du solide au liquide. Solidification : du liquide au solide. Vaporisation : du liquide au gaz. Liquéfaction (souvent appelée condensation) : du gaz au liquide."
      },
      {
        type: "p",
        text: "On chauffe pour obtenir la fusion et la vaporisation. On refroidit pour obtenir la liquéfaction et la solidification. Au niveau de la mer, la glace fond à 0 °C et l’eau pure bout à 100 °C."
      },
      {
        type: "p",
        text: "La vaporisation peut se faire de deux façons : l’ébullition, rapide, avec de grosses bulles, et l’évaporation, lente, à la surface du liquide. Le linge sèche par évaporation."
      },
      {
        type: "example",
        text: "De la buée apparaît sur la vitre froide d’une voiture à Ifrane. La vapeur d’eau de l’air touche la vitre, se refroidit et devient liquide : c’est une liquéfaction."
      },
      {
        type: "h",
        text: "Transformation physique ou chimique ?"
      },
      {
        type: "rule",
        text: "Dans une transformation physique, la substance reste la même : la glace fondue est toujours de l’eau. Dans une transformation chimique, des substances disparaissent et de nouvelles substances se forment."
      },
      {
        type: "list",
        items: [
          "1. Je me demande : ai-je obtenu une nouvelle substance ?",
          "2. Je cherche des indices : nouvelle couleur, nouvelle odeur, gaz, fumée, cendre.",
          "3. Je me demande si on peut revenir facilement en arrière, par exemple en refroidissant."
        ]
      },
      {
        type: "example",
        text: "Le beurre fond, puis durcit quand on le remet au froid. C’est toujours du beurre : transformation physique."
      },
      {
        type: "example",
        text: "Le papier brûle. Il reste de la cendre, et de la fumée s’échappe. On ne peut pas retrouver le papier : transformation chimique."
      },
      {
        type: "example",
        text: "Un clou laissé sous la pluie se couvre de rouille, une matière brune et fragile. Le fer a réagi avec le dioxygène de l’air et l’eau : transformation chimique."
      },
      {
        type: "h",
        text: "Et la masse ?"
      },
      {
        type: "p",
        text: "Quand un glaçon de 20 g fond dans un verre fermé, on obtient 20 g d’eau liquide. Le volume change un peu, mais la masse reste la même."
      },
      {
        type: "rule",
        text: "Pendant un changement d’état, la masse ne change pas."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Confondre fondre et dissoudre : la glace fond à la chaleur ; le sucre se dissout dans l’eau, c’est-à-dire se mélange à elle.",
          "Dire que le nuage blanc au-dessus d’une casserole est de la vapeur : la vapeur d’eau est invisible. On voit de toutes petites gouttes d’eau liquide."
        ]
      },
      {
        type: "p",
        text: "En résumé : si la substance reste la même, la transformation est physique ; si une nouvelle substance apparaît, elle est chimique."
      },
      {
        type: "tip",
        text: "Ta cuisine est un vrai laboratoire ! Choisis trois transformations, note-les dans un carnet et essaie de les classer."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Le passage de l’état liquide à l’état solide s’appelle :",
        choices: [
          "la fusion",
          "la solidification",
          "la vaporisation"
        ],
        answer: 1,
        explanation: "L’eau liquide devient de la glace solide quand on la refroidit : c’est la solidification. La fusion est le changement inverse."
      },
      {
        id: "q2",
        type: "text",
        prompt: "Comment s’appelle le passage de l’état solide à l’état liquide ?",
        accept: [
          "fusion",
          "la fusion"
        ],
        explanation: "Un glaçon qui devient liquide subit une fusion. Dans la vie courante, on dit qu’il fond."
      },
      {
        id: "q3",
        type: "number",
        prompt: "À quelle température l’eau pure bout-elle au niveau de la mer ?",
        answer: 100,
        unit: "°C",
        explanation: "Au niveau de la mer, l’eau pure bout à 100 °C. En haute montagne, elle bout à une température un peu plus basse."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Vrai ou faux : la rouille sur un vélo est le résultat d’une transformation chimique.",
        answer: true,
        explanation: "Vrai. Le fer réagit avec l’eau et le dioxygène de l’air et forme une nouvelle substance : la rouille."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "La glace qui fond est une transformation :",
        choices: [
          "chimique",
          "sans aucun changement",
          "physique"
        ],
        answer: 2,
        explanation: "L’état change, mais la substance reste de l’eau. C’est une transformation physique."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Un glaçon de 35 g fond entièrement dans un récipient fermé. Quelle est la masse d’eau liquide obtenue ?",
        answer: 35,
        unit: "g",
        explanation: "La masse se conserve pendant un changement d’état. On obtient donc 35 g d’eau."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Laquelle de ces situations est une transformation chimique ?",
        choices: [
          "le bois qui brûle",
          "le chocolat qui fond",
          "l’eau qui bout",
          "le linge qui sèche"
        ],
        answer: 0,
        explanation: "Le bois qui brûle forme de la cendre et des gaz : ce sont de nouvelles substances. Dans les autres cas, seul l’état change."
      },
      {
        id: "q8",
        type: "text",
        prompt: "Le linge mouillé sèche au soleil sans bouillir. Comment s’appelle cette vaporisation lente ?",
        accept: [
          "évaporation",
          "l’évaporation",
          "l’évaporation",
          "une évaporation"
        ],
        explanation: "L’eau passe lentement à l’état gazeux à la surface du tissu : c’est l’évaporation. L’ébullition, elle, est rapide et fait des bulles."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Badr fait griller du pain, puis fait fondre du beurre dessus. Quelle transformation est physique et laquelle est chimique ? Justifie.",
        modelAnswer: "Le beurre qui fond est une transformation physique : il passe de solide à liquide, mais c’est toujours du beurre, et il durcit de nouveau au froid. Le pain qui grille et brunit est une transformation chimique : sa couleur, son goût et son odeur changent, de nouvelles substances se forment et on ne peut pas revenir en arrière.",
        points: 2,
        explanation: "On se demande à chaque fois si une nouvelle substance apparaît. Le retour en arrière facile est un indice de transformation physique."
      }
    ]
  },
  {
    id: "6AP-eveil-o8",
    levelId: "6AP",
    subjectId: "eveil",
    title: "Les composantes d’un écosystème",
    lang: "fr",
    objectives: [
      "Définir un écosystème",
      "Distinguer les composantes vivantes et non vivantes",
      "Montrer l’influence du milieu sur les êtres vivants"
    ],
    lesson: [
      {
        type: "p",
        text: "Dans la cédraie du Moyen Atlas, on trouve des cèdres, des singes magots, des oiseaux, des champignons, mais aussi un sol humide, de l’air frais et de la neige en hiver. Tout cela forme un ensemble. Comment s’appelle-t-il et de quoi est-il fait ?"
      },
      {
        type: "h",
        text: "Définition"
      },
      {
        type: "rule",
        text: "Un écosystème (ou milieu écologique) est l’ensemble formé par un milieu de vie, les êtres vivants qui y habitent et les relations qui les unissent."
      },
      {
        type: "p",
        text: "Un écosystème peut être immense, comme une forêt ou une mer, ou très petit, comme une mare ou un vieux tronc d’arbre."
      },
      {
        type: "h",
        text: "Les deux sortes de composantes"
      },
      {
        type: "rule",
        text: "Les composantes non vivantes sont l’eau, l’air, le sol, les roches, la lumière et la température. Les composantes vivantes sont les végétaux, les animaux, les champignons et les micro-organismes."
      },
      {
        type: "p",
        text: "L’ensemble des composantes non vivantes s’appelle le biotope. L’ensemble des êtres vivants s’appelle la biocénose. Écosystème = biotope + biocénose."
      },
      {
        type: "h",
        text: "La méthode pour étudier un milieu"
      },
      {
        type: "list",
        items: [
          "1. Je délimite un petit espace à observer.",
          "2. Je note ce qui n’est pas vivant : sol, eau, lumière, température.",
          "3. Je note les êtres vivants et leurs traces : empreintes, plumes, feuilles mangées.",
          "4. Pour chaque élément, je me demande : naît-il, se nourrit-il, grandit-il, se reproduit-il ? Si oui, il est vivant.",
          "5. Je range tout dans un tableau à deux colonnes."
        ]
      },
      {
        type: "example",
        text: "Une oasis près d’Errachidia. Non vivant : l’eau des canaux, le sol, la forte chaleur, la lumière. Vivant : les palmiers dattiers, les oliviers, la luzerne, les oiseaux, les insectes, les lézards."
      },
      {
        type: "example",
        text: "Une plage rocheuse près d’Essaouira. Non vivant : les rochers, l’eau salée, le vent, les vagues. Vivant : les algues, les moules, les crabes, les mouettes."
      },
      {
        type: "h",
        text: "Le milieu influence les êtres vivants"
      },
      {
        type: "p",
        text: "Les êtres vivants ont des caractères qui leur permettent de vivre dans leur milieu : on dit qu’ils sont adaptés. Si une composante change, tout l’écosystème peut changer."
      },
      {
        type: "example",
        text: "Le dromadaire vit dans des régions sèches et chaudes. La graisse de sa bosse est une réserve d’énergie, et ses pieds larges ne s’enfoncent pas dans le sable. Au contraire, une grenouille a besoin d’un milieu humide : elle ne pourrait pas vivre au même endroit."
      },
      {
        type: "example",
        text: "Si une mare s’assèche, l’eau manque. Les poissons et les têtards meurent, puis les oiseaux qui les mangeaient partent ailleurs."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Oublier les végétaux parmi les êtres vivants : une plante naît, se nourrit, grandit, se reproduit et meurt.",
          "Croire que ce qui bouge est vivant : le vent et l’eau bougent, mais ne sont pas vivants.",
          "Oublier la lumière et la température : on ne les touche pas, mais elles font partie du milieu."
        ]
      },
      {
        type: "p",
        text: "En résumé : un écosystème réunit un milieu non vivant (biotope), des êtres vivants (biocénose) et leurs relations."
      },
      {
        type: "tip",
        text: "Lors d’une sortie, observe sans cueillir ni déranger, et rapporte tes déchets à la maison. Un bon naturaliste laisse le milieu intact !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Lequel est une composante non vivante d’un écosystème ?",
        choices: [
          "un chêne",
          "le sol",
          "un lapin"
        ],
        answer: 1,
        explanation: "Le sol ne naît pas et ne se reproduit pas. Le chêne et le lapin sont des êtres vivants. (Le sol abrite pourtant beaucoup de petits êtres vivants.)"
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Lequel est une composante vivante ?",
        choices: [
          "un champignon",
          "une roche",
          "l’eau",
          "la lumière"
        ],
        answer: 0,
        explanation: "Le champignon naît, se nourrit, grandit et se reproduit : il est vivant. La roche, l’eau et la lumière ne le sont pas."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Vrai ou faux : la lumière fait partie des composantes d’un écosystème.",
        answer: true,
        explanation: "Vrai. C’est une composante non vivante très importante : les plantes vertes en ont besoin pour fabriquer leur nourriture."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Vrai ou faux : un écosystème ne contient que des animaux.",
        answer: false,
        explanation: "Faux. Il contient aussi des végétaux, des champignons, des micro-organismes et un milieu non vivant."
      },
      {
        id: "q5",
        type: "text",
        prompt: "Comment appelle-t-on l’ensemble formé par un milieu, les êtres vivants qui y vivent et leurs relations ?",
        accept: [
          "écosystème",
          "un écosystème",
          "l’écosystème",
          "l’écosystème",
          "milieu écologique",
          "un milieu écologique",
          "le milieu écologique"
        ],
        explanation: "C’est la définition de l’écosystème, appelé aussi milieu écologique."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Le biotope est formé :",
        choices: [
          "des animaux seulement",
          "des êtres vivants",
          "des composantes non vivantes"
        ],
        answer: 2,
        explanation: "Le biotope est le milieu non vivant : eau, air, sol, lumière, température. Les êtres vivants forment la biocénose."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Dans une liste, on lit : algue, sable, crabe, vent, mouette, eau salée, moule. Combien d’êtres vivants y a-t-il ?",
        answer: 4,
        unit: "êtres vivants",
        explanation: "Les êtres vivants sont l’algue, le crabe, la mouette et la moule : il y en a 4. Le sable, le vent et l’eau salée sont non vivants."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Pourquoi le dromadaire ne s’enfonce-t-il pas facilement dans le sable ?",
        choices: [
          "Il est très léger",
          "Il ne marche que la nuit",
          "Il a deux bosses",
          "Il a des pieds larges"
        ],
        answer: 3,
        explanation: "Ses pieds larges répartissent son poids sur une plus grande surface. C’est une adaptation à son milieu. Le dromadaire n’a d’ailleurs qu’une seule bosse."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Choisis un milieu que tu connais (jardin, oued, plage, forêt). Cite trois composantes non vivantes et trois composantes vivantes. Explique ensuite ce qui arriverait si l’eau manquait.",
        modelAnswer: "Exemple avec un jardin. Composantes non vivantes : le sol, l’eau d’arrosage, la lumière. Composantes vivantes : un olivier, des fourmis, un merle. Si l’eau manquait, les plantes se dessécheraient. Les insectes qui s’en nourrissent seraient moins nombreux, et le merle, qui mange des insectes et des fruits, partirait chercher sa nourriture ailleurs.",
        points: 2,
        explanation: "La réponse doit bien séparer vivant et non vivant. La dernière partie montre que les composantes dépendent les unes des autres."
      }
    ]
  },
  {
    id: "6AP-eveil-o9",
    levelId: "6AP",
    subjectId: "eveil",
    title: "Les relations dans un écosystème",
    lang: "fr",
    objectives: [
      "Construire une chaîne alimentaire et un réseau alimentaire",
      "Distinguer producteurs, consommateurs et décomposeurs",
      "Prévoir l’effet de la disparition d’une espèce"
    ],
    lesson: [
      {
        type: "p",
        text: "Dans un champ de la région de Settat, les criquets mangent l’herbe, les lézards mangent les criquets et un faucon surveille les lézards. Que se passerait-il si tous les lézards disparaissaient ? Pour répondre, il faut comprendre les liens entre les êtres vivants."
      },
      {
        type: "h",
        text: "La chaîne alimentaire"
      },
      {
        type: "rule",
        text: "Une chaîne alimentaire est une suite d’êtres vivants dans laquelle chacun est mangé par le suivant. La flèche signifie « est mangé par ». Elle commence en général par un végétal."
      },
      {
        type: "example",
        text: "Herbe → criquet → lézard → faucon. On lit : l’herbe est mangée par le criquet, le criquet est mangé par le lézard, le lézard est mangé par le faucon."
      },
      {
        type: "h",
        text: "Le rôle de chacun"
      },
      {
        type: "list",
        items: [
          "Producteurs : les plantes vertes et les algues. Elles fabriquent leur matière avec la lumière, l’eau, les sels minéraux et le dioxyde de carbone.",
          "Consommateurs primaires : ils mangent les végétaux (criquet, mouton, lapin).",
          "Consommateurs secondaires : ils mangent les consommateurs primaires (lézard, renard).",
          "Décomposeurs : des champignons et des bactéries transforment les restes et les êtres morts en sels minéraux."
        ]
      },
      {
        type: "rule",
        text: "Les décomposeurs rendent au sol des sels minéraux, que les plantes utilisent de nouveau. La matière circule donc en cycle."
      },
      {
        type: "h",
        text: "Le réseau alimentaire"
      },
      {
        type: "p",
        text: "Un animal mange souvent plusieurs sortes d’aliments, et il peut avoir plusieurs prédateurs. Plusieurs chaînes alimentaires reliées forment un réseau alimentaire."
      },
      {
        type: "example",
        text: "Chaîne 1 : blé → souris → chouette. Chaîne 2 : blé → moineau → chouette. Le blé et la chouette sont dans les deux chaînes : elles forment un petit réseau."
      },
      {
        type: "h",
        text: "D’autres relations"
      },
      {
        type: "list",
        items: [
          "La prédation : un animal, le prédateur, tue et mange un autre animal, la proie. Exemple : le faucon et le lézard.",
          "L’entraide avec bénéfice pour les deux : l’abeille prend le nectar de la fleur et transporte son pollen.",
          "Le parasitisme : la tique vit aux dépens du mouton et lui fait du tort.",
          "La compétition : deux plantes voisines se disputent l’eau et la lumière."
        ]
      },
      {
        type: "h",
        text: "L’équilibre : la méthode pour prévoir"
      },
      {
        type: "list",
        items: [
          "1. J’écris la chaîne ou le réseau.",
          "2. J’enlève l’être vivant qui disparaît.",
          "3. Celui qu’il mangeait devient plus nombreux. Celui qui le mangeait manque de nourriture."
        ]
      },
      {
        type: "example",
        text: "Si les lézards disparaissent, les criquets ne sont plus mangés : ils se multiplient et dévorent l’herbe et les cultures. Le faucon, lui, a moins de nourriture : il doit changer de proies ou partir."
      },
      {
        type: "p",
        text: "Les êtres humains peuvent rompre cet équilibre par la chasse excessive, la pollution ou la destruction des forêts. Ils peuvent aussi le protéger, par exemple en créant des parcs nationaux comme celui de Souss-Massa."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Mettre la flèche à l’envers : elle va de celui qui est mangé vers celui qui mange.",
          "Commencer la chaîne par un animal : on commence par le producteur.",
          "Oublier les décomposeurs : sans eux, les restes s’accumuleraient et le sol s’appauvrirait."
        ]
      },
      {
        type: "p",
        text: "En résumé : les producteurs nourrissent les consommateurs, les décomposeurs rendent des sels minéraux au sol, et la disparition d’une espèce touche toutes les autres."
      },
      {
        type: "tip",
        text: "Lis chaque flèche à voix haute : « est mangé par ». Si la phrase est logique, ta chaîne est dans le bon sens !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Par quoi commence en général une chaîne alimentaire ?",
        choices: [
          "un carnivore",
          "un herbivore",
          "un végétal"
        ],
        answer: 2,
        explanation: "Les végétaux sont les producteurs : ils fabriquent leur matière grâce à la lumière, et tous les autres en dépendent."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Dans la chaîne « herbe → mouton → loup », le mouton est :",
        choices: [
          "un consommateur primaire",
          "un producteur",
          "un décomposeur"
        ],
        answer: 0,
        explanation: "Le mouton mange l’herbe, qui est un végétal : il est consommateur primaire. Le loup est consommateur secondaire."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Vrai ou faux : les champignons et les bactéries peuvent décomposer les restes des êtres vivants.",
        answer: true,
        explanation: "Vrai. Ce sont les décomposeurs. Ils transforment feuilles mortes et cadavres en sels minéraux utiles aux plantes."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Combien de consommateurs y a-t-il dans la chaîne « herbe → criquet → lézard → faucon » ?",
        answer: 3,
        unit: "consommateurs",
        explanation: "L’herbe est le producteur. Le criquet, le lézard et le faucon mangent d’autres êtres vivants : il y a 3 consommateurs."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Quelle chaîne est écrite dans le bon sens ?",
        choices: [
          "renard → lapin → carotte",
          "lapin → carotte → renard",
          "carotte → renard → lapin",
          "carotte → lapin → renard"
        ],
        answer: 3,
        explanation: "La carotte est mangée par le lapin, et le lapin est mangé par le renard. La flèche signifie « est mangé par »."
      },
      {
        id: "q6",
        type: "text",
        prompt: "Comment appelle-t-on plusieurs chaînes alimentaires reliées entre elles ? Un réseau…",
        accept: [
          "alimentaire",
          "réseau alimentaire",
          "un réseau alimentaire",
          "le réseau alimentaire"
        ],
        explanation: "Quand des chaînes ont des êtres vivants en commun, elles se croisent et forment un réseau alimentaire."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Quelle relation unit l’abeille et la fleur ?",
        choices: [
          "une relation de prédation",
          "une relation utile aux deux",
          "une relation de parasitisme"
        ],
        answer: 1,
        explanation: "L’abeille se nourrit du nectar, et la fleur profite du transport de son pollen. Les deux y gagnent."
      },
      {
        id: "q8",
        type: "tf",
        prompt: "Vrai ou faux : dans la chaîne « blé → souris → chouette », si les chouettes disparaissent, les souris deviennent plus nombreuses.",
        answer: true,
        explanation: "Vrai. Les souris ont perdu leur prédateur : elles se multiplient, au moins tant qu’il reste du blé à manger."
      },
      {
        id: "q9",
        type: "open",
        prompt: "Avec les êtres vivants suivants, écris une chaîne alimentaire et donne le rôle de chacun : serpent, feuilles d’orge, aigle, souris. Que se passe-t-il si on utilise un poison qui tue toutes les souris ?",
        modelAnswer: "Chaîne : feuilles d’orge → souris → serpent → aigle. L’orge est le producteur. La souris est un consommateur primaire, le serpent un consommateur secondaire et l’aigle un consommateur tertiaire, c’est-à-dire du troisième niveau. Si les souris disparaissent, l’orge est moins mangée, mais le serpent perd sa nourriture et devient plus rare. L’aigle a alors moins de serpents à manger. Le poison peut aussi atteindre les animaux qui mangent des souris empoisonnées.",
        points: 2,
        explanation: "On commence par le végétal, puis on cherche qui mange qui. Pour la disparition, on étudie d’abord ceux qui étaient mangés par la souris, puis ceux qui la mangeaient."
      }
    ]
  }
];
