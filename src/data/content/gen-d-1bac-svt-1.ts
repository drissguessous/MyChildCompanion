import type { Chapter } from '../types';

export const GEN_D_1BAC_SVT_1: Chapter[] = [
  {
    "id": "1BAC-svt-o2",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Étude granulométrique des sédiments : tamisage et courbes de fréquence",
    "lang": "fr",
    "objectives": [
      "Décrire le protocole du tamisage et classer les grains selon leur taille",
      "Calculer des pourcentages simples et cumulés, puis tracer l’histogramme, la courbe de fréquence et la courbe cumulative",
      "Déterminer les quartiles et l’indice de classement de Trask",
      "Déduire du classement des informations sur l’agent de transport et sur le milieu de dépôt"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Prends une poignée de sable sur une dune de Merzouga : tous les grains se ressemblent. Prends maintenant une poignée d’alluvions dans le lit d’un oued de l’Atlas : tu y trouves des galets, des graviers, du sable et de la boue. Ces deux sédiments n’ont pas la même histoire. Mesurer la taille de leurs grains permet de retrouver cette histoire : c’est le but de l’étude granulométrique."
      },
      {
        "type": "h",
        "text": "1. Classer les grains selon leur taille"
      },
      {
        "type": "p",
        "text": "Un sédiment détritique est formé de débris arrachés à des roches plus anciennes, puis transportés et déposés. On le classe d’abord d’après le diamètre de ses éléments."
      },
      {
        "type": "list",
        "items": [
          "Diamètre supérieur à 2 mm : rudites (graviers, galets, blocs). Une fois cimentées, elles donnent des conglomérats : poudingue si les éléments sont arrondis, brèche s’ils sont anguleux.",
          "Diamètre compris entre 2 mm et 1/16 mm (environ 0,063 mm) : arénites, c’est-à-dire les sables. Cimentés, ils donnent des grès.",
          "Diamètre inférieur à 1/16 mm : lutites (silts puis argiles). Consolidées, elles donnent des siltites et des argilites."
        ]
      },
      {
        "type": "rule",
        "text": "La granulométrie est l’étude de la taille des grains d’un sédiment et de leur répartition en pourcentage de masse dans des classes de diamètres."
      },
      {
        "type": "h",
        "text": "2. Le protocole du tamisage"
      },
      {
        "type": "list",
        "items": [
          "Laver l’échantillon pour éliminer les sels et les particules très fines ; détruire le calcaire avec de l’acide chlorhydrique dilué et la matière organique avec de l’eau oxygénée si l’on veut garder seulement les grains de quartz.",
          "Sécher à l’étuve, puis peser une masse précise, par exemple 200 g.",
          "Verser le sable en haut d’une colonne de tamis dont les mailles diminuent du haut vers le bas, avec un récipient de fond.",
          "Agiter la colonne pendant une dizaine de minutes.",
          "Peser le refus de chaque tamis, c’est-à-dire les grains qu’il a retenus, et vérifier que la somme des refus est proche de la masse de départ."
        ]
      },
      {
        "type": "rule",
        "text": "Pourcentage d’un refus = (masse du refus ÷ masse totale) × 100. Pourcentage cumulé d’un tamis = somme des pourcentages de ce tamis et de tous les tamis de mailles plus grandes."
      },
      {
        "type": "h",
        "text": "3. Les représentations graphiques"
      },
      {
        "type": "p",
        "text": "L’histogramme porte en abscisse les classes de diamètres et en ordonnée le pourcentage de chaque refus. En joignant les milieux des sommets des rectangles, on obtient la courbe de fréquence. Son sommet, le mode, indique la classe de grains la plus abondante. La courbe cumulative se trace avec les pourcentages cumulés ; elle a souvent la forme d’un S. L’axe des diamètres est en général logarithmique, car les tailles varient beaucoup."
      },
      {
        "type": "list",
        "items": [
          "Courbe de fréquence à un seul pic (unimodale) : sédiment homogène, en général un seul agent de transport ou une seule source.",
          "Courbe à deux pics (bimodale) : mélange de deux stocks de grains, par exemple du sable de dune et du sable de plage.",
          "Pic étroit et courbe cumulative très redressée : grains bien classés.",
          "Courbe large et courbe cumulative étalée : grains mal classés."
        ]
      },
      {
        "type": "h",
        "text": "4. L’indice de classement de Trask"
      },
      {
        "type": "p",
        "text": "Sur la courbe cumulative, on lit deux diamètres : celui qui correspond à 25 % cumulés et celui qui correspond à 75 % cumulés. Ce sont les quartiles. Le diamètre lu à 50 % est la médiane. Plus les deux quartiles sont proches, plus les grains ont des tailles voisines."
      },
      {
        "type": "rule",
        "text": "Indice de Trask : So = √(Q3 ÷ Q1), où Q3 est le plus grand des deux diamètres quartiles et Q1 le plus petit. So est toujours supérieur ou égal à 1 et n’a pas d’unité. Plus So est proche de 1, meilleur est le classement."
      },
      {
        "type": "p",
        "text": "Dans ce cours, nous utilisons l’échelle suivante : So inférieur à 1,23, très bien classé ; de 1,23 à 1,41, bien classé ; de 1,41 à 1,74, moyennement classé ; de 1,74 à 2, mal classé ; au-delà de 2, très mal classé. D’autres échelles existent : dans un examen, utilise toujours celle qui est donnée avec l’exercice."
      },
      {
        "type": "h",
        "text": "5. Interpréter le classement"
      },
      {
        "type": "list",
        "items": [
          "Le vent trie très bien : il laisse les grains trop lourds sur place et emporte au loin les poussières. Le sable de dune est très bien classé.",
          "Les vagues remanient sans cesse le sable : une plage est en général bien classée.",
          "Un cours d’eau a une vitesse variable : ses dépôts sont moyennement à mal classés.",
          "Le glacier transporte tout sans trier, des blocs à la farine de roche : une moraine est très mal classée."
        ]
      },
      {
        "type": "h",
        "text": "6. Méthode pas à pas"
      },
      {
        "type": "list",
        "items": [
          "Calculer le pourcentage de chaque refus et vérifier que le total fait 100 %.",
          "Calculer les pourcentages cumulés en partant du tamis le plus grossier.",
          "Tracer l’histogramme et la courbe de fréquence, puis repérer le nombre de pics et le mode.",
          "Tracer la courbe cumulative, lire les diamètres à 25 %, 50 % et 75 %.",
          "Calculer So, le comparer à l’échelle, puis conclure sur l’agent de transport avec prudence."
        ]
      },
      {
        "type": "h",
        "text": "7. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1, pourcentages. On tamise 200 g de sable. Refus : 2 mm, 4 g ; 1 mm, 16 g ; 0,5 mm, 60 g ; 0,25 mm, 80 g ; 0,125 mm, 30 g ; fond, 10 g. Vérification : 4 + 16 + 60 + 80 + 30 + 10 = 200 g. Pourcentages : 2 ; 8 ; 30 ; 40 ; 15 ; 5. Pourcentages cumulés : 2 ; 10 ; 40 ; 80 ; 95 ; 100. Le mode est le refus du tamis 0,25 mm (40 %), c’est-à-dire les grains compris entre 0,25 et 0,5 mm."
      },
      {
        "type": "example",
        "text": "Exemple 2, indice de Trask. Pour ce même sable, 25 % cumulés se trouvent entre le tamis 1 mm (10 %) et le tamis 0,5 mm (40 %) : on lit environ 0,75 mm. De même, 75 % cumulés se lisent vers 0,28 mm. So = √(0,75 ÷ 0,28) = √2,68 ≈ 1,64. Le sable est moyennement classé : un transport par un cours d’eau est possible."
      },
      {
        "type": "example",
        "text": "Exemple 3, comparaison. Un sable A donne des quartiles de 0,30 mm et 0,22 mm : So = √(0,30 ÷ 0,22) ≈ 1,17, très bien classé, ce qui s’accorde avec une dune. Un dépôt B donne 8 mm et 0,08 mm : So = √100 = 10, très mal classé, ce qui s’accorde avec une moraine glaciaire ou une coulée de boue."
      },
      {
        "type": "h",
        "text": "8. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Placer le refus d’un tamis sur un diamètre plus petit que ses mailles : un grain retenu est au contraire plus gros que la maille.",
          "Oublier la racine carrée dans le calcul de So.",
          "Diviser le petit quartile par le grand : si tu trouves So inférieur à 1, inverse le rapport.",
          "Confondre « bien classé » et « fin » : des galets peuvent être bien classés s’ils ont tous la même taille.",
          "Conclure sur l’agent de transport avec la granulométrie seule : il faut la compléter par la morphoscopie et l’étude du terrain."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : tamiser, peser, calculer les pourcentages, tracer, calculer So, interpréter. Courbe redressée et So proche de 1 : sédiment bien classé, transport sélectif (vent, vagues). Courbe étalée et So élevé : sédiment mal classé, transport peu sélectif (glacier, crue brutale)."
      },
      {
        "type": "tip",
        "text": "Fais toujours la somme de tes pourcentages avant de tracer la courbe : si tu trouves 100 %, tu peux continuer en confiance."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "On tamise 200 g de sable. Le refus d’un tamis pèse 50 g. Quel pourcentage de l’échantillon ce refus représente-t-il ?",
        "answer": 25,
        "unit": "%",
        "explanation": "On divise la masse du refus par la masse totale, puis on multiplie par 100 : 50 ÷ 200 × 100 = 25 %."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Dans une colonne de tamis, les mailles…",
        "choices": [
          "augmentent du haut vers le bas",
          "sont toutes identiques",
          "diminuent du haut vers le bas",
          "sont placées au hasard"
        ],
        "answer": 2,
        "explanation": "Les gros grains sont arrêtés en haut et les plus fins descendent jusqu’au fond. Si les petites mailles étaient en haut, tous les grains resteraient sur le premier tamis."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Une courbe cumulative très redressée correspond à un sédiment bien classé.",
        "answer": true,
        "explanation": "Presque tous les grains ont des diamètres voisins : le pourcentage cumulé passe de 0 à 100 % sur un petit intervalle de diamètres, donc la courbe est presque verticale."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "Un grain de diamètre 0,7 mm appartient à la classe des…",
        "choices": [
          "arénites (sables)",
          "rudites",
          "lutites"
        ],
        "answer": 0,
        "explanation": "0,7 mm est compris entre 1/16 mm (0,063 mm) et 2 mm : c’est un grain de sable, donc une arénite."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Les pourcentages des refus successifs, du plus grossier au plus fin, sont : 5 ; 15 ; 35 ; 30 ; 10 ; 5. Quel est le pourcentage cumulé au quatrième tamis ?",
        "answer": 85,
        "unit": "%",
        "explanation": "On additionne les quatre premiers pourcentages : 5 + 15 + 35 + 30 = 85 %."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Un sable a pour quartiles 0,90 mm et 0,10 mm. Calcule l’indice de Trask So.",
        "answer": 3,
        "tolerance": 0.01,
        "explanation": "So = √(0,90 ÷ 0,10) = √9 = 3. Cette valeur dépasse 2 : avec l’échelle du cours, le sédiment est très mal classé."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Un sable a pour quartiles 0,50 mm et 0,32 mm. Calcule So (deux décimales).",
        "answer": 1.25,
        "tolerance": 0.01,
        "explanation": "So = √(0,50 ÷ 0,32) = √1,5625 = 1,25. Cette valeur est comprise entre 1,23 et 1,41 : le sable est bien classé."
      },
      {
        "id": "q8",
        "type": "text",
        "prompt": "Comment appelle-t-on le sommet de la courbe de fréquence, c’est-à-dire la classe de grains la plus abondante ?",
        "accept": [
          "mode",
          "le mode",
          "classe modale",
          "la classe modale"
        ],
        "explanation": "Le mode est la classe qui a le plus fort pourcentage. Une courbe à un seul mode est unimodale, une courbe à deux modes est bimodale."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Une courbe de fréquence présente deux pics nets, à 0,2 mm et à 0,8 mm. L’interprétation la plus probable est…",
        "choices": [
          "un tamisage trop long",
          "un mélange de deux stocks de grains",
          "un sédiment formé d’argile pure",
          "un sable parfaitement homogène"
        ],
        "answer": 1,
        "explanation": "Chaque pic correspond à une population de grains. Une courbe bimodale traduit donc un mélange, par exemple deux sources ou deux agents de transport."
      },
      {
        "id": "q10",
        "type": "qcm",
        "prompt": "Quel dépôt a l’indice de Trask le plus élevé ?",
        "choices": [
          "le sable d’une dune",
          "le sable d’une plage",
          "une moraine glaciaire"
        ],
        "answer": 2,
        "explanation": "La glace transporte ensemble des blocs, des graviers et des poussières sans les séparer : les quartiles sont très éloignés et So est élevé."
      },
      {
        "id": "q11",
        "type": "tf",
        "prompt": "Un sédiment bien classé est forcément formé de grains fins.",
        "answer": false,
        "explanation": "Le classement décrit la ressemblance des tailles, pas leur valeur. Une plage de galets tous voisins de 5 cm est bien classée, bien que grossière."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Type examen. On tamise 100 g d’un sable. Refus : 1 mm, 2 g ; 0,5 mm, 8 g ; 0,25 mm, 75 g ; 0,125 mm, 13 g ; fond, 2 g. 1) Calcule les pourcentages cumulés. 2) Indique le mode. 3) Les quartiles lus sont 0,45 mm et 0,28 mm : calcule So et conclus avec l’échelle du cours.",
        "modelAnswer": "1) La masse totale est 100 g, donc les masses sont aussi les pourcentages. Cumulés : 2 ; 10 ; 85 ; 98 ; 100. 2) Le mode est la classe 0,25 à 0,5 mm, avec 75 % des grains. 3) So = √(0,45 ÷ 0,28) = √1,607 ≈ 1,27. So est compris entre 1,23 et 1,41 : le sable est bien classé. Le transport a été sélectif : plage ou dune sont possibles, et il faut une étude morphoscopique pour choisir.",
        "explanation": "On attend les trois étapes : cumul en partant du plus grossier, lecture de la classe dominante, puis calcul du rapport du grand quartile sur le petit, suivi de la racine. La conclusion doit rester prudente, car plusieurs agents donnent un bon classement."
      }
    ]
  },
  {
    "id": "1BAC-svt-g1",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Étude morphoscopique des grains de quartz",
    "lang": "fr",
    "objectives": [
      "Définir la morphoscopie et justifier le choix du quartz",
      "Reconnaître les trois types de grains : non usés, émoussés luisants, ronds mats",
      "Calculer les pourcentages de chaque type et en déduire l’agent de transport et l’histoire du sable"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Deux sables ont la même couleur et la même taille de grains. Le premier vient d’une dune de la région de Tarfaya, le second d’une plage près d’Essaouira. À l’œil nu, rien ne les distingue. Sous la loupe binoculaire, pourtant, les grains portent les traces de leur voyage : chocs, polissage, arêtes vives. La morphoscopie consiste à lire ces traces."
      },
      {
        "type": "h",
        "text": "1. Définition et choix du quartz"
      },
      {
        "type": "rule",
        "text": "La morphoscopie (ou étude morphoscopique) est l’étude de la forme et de l’aspect de la surface des grains d’un sédiment, à la loupe binoculaire."
      },
      {
        "type": "p",
        "text": "On étudie les grains de quartz (en arabe : المرو) pour trois raisons. Le quartz est très abondant dans les sables. Il est dur : il raye le verre, et garde bien les traces d’usure. Il est très résistant à l’altération chimique, alors que les feldspaths et les micas se transforment peu à peu en argiles. Ses grains peuvent donc conserver la mémoire de plusieurs transports."
      },
      {
        "type": "h",
        "text": "2. Le protocole"
      },
      {
        "type": "list",
        "items": [
          "Laver le sable, puis éliminer les carbonates par l’acide chlorhydrique dilué et la matière organique par l’eau oxygénée, sous le contrôle du professeur.",
          "Rincer, sécher et tamiser pour garder des grains de taille voisine, autour de 0,5 mm : des grains très petits s’usent peu, car ils restent en suspension et se heurtent moins.",
          "Étaler les grains sur un fond noir et les observer à la loupe binoculaire.",
          "Classer au hasard une centaine de grains dans les trois catégories, puis calculer les pourcentages."
        ]
      },
      {
        "type": "h",
        "text": "3. Les trois types de grains"
      },
      {
        "type": "list",
        "items": [
          "Grains non usés (NU) : contours anguleux, arêtes vives, aspect souvent brillant. Le transport a été très court, ou bien les grains ont été portés par la glace sans se frotter entre eux.",
          "Grains émoussés luisants (EL) : arêtes arrondies, surface polie et brillante. Ils ont subi un long transport dans l’eau : cours d’eau et surtout mouvement répété des vagues sur une plage.",
          "Grains ronds mats (RM) : forme presque sphérique, surface dépolie, comme du verre dépoli. Ils ont été transportés par le vent."
        ]
      },
      {
        "type": "rule",
        "text": "NU : transport court, ou glaciaire. EL : transport long par l’eau. RM : transport long par le vent."
      },
      {
        "type": "p",
        "text": "Pourquoi cette différence entre mat et luisant ? Dans l’eau, le liquide amortit les chocs : les grains frottent doucement et se polissent. Dans l’air, rien n’amortit les chocs : les grains qui bondissent se heurtent avec force et de minuscules marques rendent la surface mate."
      },
      {
        "type": "h",
        "text": "4. Interpréter des pourcentages"
      },
      {
        "type": "p",
        "text": "Un sable naturel contient presque toujours les trois types. On cherche le type dominant, puis on explique la présence des autres. Un sable formé surtout de NU, avec quelques EL, évoque une rivière près de sa source. Un sable riche en EL évoque une plage. Un sable riche en RM évoque une dune ou un désert. Deux types bien représentés traduisent une histoire en plusieurs étapes : par exemple des grains arrondis par le vent, puis repris par la mer, qui commence à les polir."
      },
      {
        "type": "h",
        "text": "5. Méthode pas à pas"
      },
      {
        "type": "list",
        "items": [
          "Compter les grains de chaque type et faire le total.",
          "Calculer chaque pourcentage : nombre de grains du type ÷ nombre total × 100.",
          "Repérer le type dominant et nommer l’agent correspondant.",
          "Expliquer les types secondaires : source proche, mélange ou remaniement.",
          "Confronter le résultat à la granulométrie et aux figures sédimentaires avant de conclure."
        ]
      },
      {
        "type": "h",
        "text": "6. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Sur 80 grains, on compte 12 NU, 56 EL et 12 RM. Pourcentages : NU = 12 ÷ 80 × 100 = 15 % ; EL = 56 ÷ 80 × 100 = 70 % ; RM = 15 %. Total : 100 %. Les EL dominent : l’agent principal est l’eau. Les 15 % de RM peuvent venir de dunes voisines."
      },
      {
        "type": "example",
        "text": "Exemple 2. Le long d’un cours d’eau, la part des NU est de 95 % près de la source, 70 % au milieu et 45 % près de l’embouchure, tandis que celle des EL passe de 5 % à 30 %, puis à 55 %. Conclusion : plus la distance parcourue augmente, plus les arêtes s’émoussent. L’usure mesure donc la durée et la longueur du transport."
      },
      {
        "type": "example",
        "text": "Exemple 3. Un grès ancien contient 82 % de RM, 10 % de EL et 8 % de NU ; son indice de Trask vaut 1,15. Les grains sont ronds mats et très bien classés : les deux études concordent. On propose un ancien dépôt de dunes, donc un climat sec à cette époque. Si l’on observe aussi de grandes stratifications entrecroisées, l’hypothèse est renforcée."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Confondre les adjectifs : « luisant » va avec l’eau, « mat » va avec le vent.",
          "Croire que des grains non usés prouvent toujours un glacier : le plus souvent, ils indiquent seulement une roche mère proche.",
          "Conclure à partir de cinq ou six grains : il faut en observer une centaine.",
          "Oublier l’héritage : un grès ancien à grains RM, une fois érodé par un oued, fournit des grains RM à la rivière, alors que le dernier transport est aquatique."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : la granulométrie renseigne sur la taille et le tri, la morphoscopie sur la forme et la surface. Ensemble, elles permettent de reconstituer l’agent de transport, la distance parcourue et parfois plusieurs étapes de l’histoire d’un sable."
      },
      {
        "type": "tip",
        "text": "Un moyen simple de retenir : un galet mouillé brille, comme les grains luisants de la plage ; un verre frotté par le sable devient mat, comme les grains de la dune."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Des grains de quartz ronds et mats indiquent surtout un transport par…",
        "choices": [
          "l’eau d’un fleuve",
          "le vent",
          "un glacier",
          "les vagues"
        ],
        "answer": 1,
        "explanation": "Dans l’air, les chocs entre grains ne sont pas amortis : ils arrondissent les grains et dépolissent leur surface. C’est la signature du transport éolien."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Des grains émoussés luisants sont caractéristiques d’un transport…",
        "choices": [
          "long par l’eau",
          "très court",
          "par la glace"
        ],
        "answer": 0,
        "explanation": "L’eau amortit les chocs. Les grains frottent longtemps les uns contre les autres : leurs arêtes s’arrondissent et leur surface se polit."
      },
      {
        "id": "q3",
        "type": "text",
        "prompt": "Comment appelle-t-on l’étude de la forme et de l’aspect de surface des grains d’un sédiment ?",
        "accept": [
          "morphoscopie",
          "la morphoscopie",
          "étude morphoscopique",
          "l’étude morphoscopique",
          "l'étude morphoscopique"
        ],
        "explanation": "Morpho signifie forme et scopie signifie observation : la morphoscopie se pratique à la loupe binoculaire sur les grains de quartz."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "On choisit le quartz parce qu’il s’altère très vite en argile.",
        "answer": false,
        "explanation": "C’est l’inverse : le quartz résiste très bien à l’altération chimique et il est dur. Ce sont les feldspaths et les micas qui se transforment en argiles."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Sur 120 grains observés, 90 sont ronds mats. Quel est leur pourcentage ?",
        "answer": 75,
        "unit": "%",
        "explanation": "90 ÷ 120 × 100 = 75 %. Le type rond mat domine : le transport principal est éolien."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "On observe 150 grains : 24 NU, 96 EL et le reste RM. Combien de grains sont ronds mats ?",
        "answer": 30,
        "unit": "grains",
        "explanation": "24 + 96 = 120 grains sont NU ou EL. Il reste 150 − 120 = 30 grains RM, soit 20 % du total."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Un sable contient 88 % de grains anguleux aux arêtes vives. L’hypothèse la plus simple est…",
        "choices": [
          "un long séjour sur une plage",
          "un transport par le vent sur des centaines de kilomètres",
          "une roche mère proche du lieu de dépôt"
        ],
        "answer": 2,
        "explanation": "Les arêtes vives n’ont pas eu le temps de s’user. Le transport a donc été court, sauf si d’autres indices, comme des galets striés, orientent vers un glacier."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "Quand on descend une rivière, le pourcentage de grains non usés a tendance à diminuer.",
        "answer": true,
        "explanation": "La distance parcourue augmente, les grains se heurtent et frottent davantage : une partie des grains NU devient émoussée."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Pourquoi élimine-t-on les carbonates avec de l’acide chlorhydrique dilué avant l’observation ?",
        "choices": [
          "Pour colorer le quartz",
          "Pour arrondir les grains",
          "Pour dissoudre le quartz",
          "Pour ne garder que des grains non calcaires, surtout le quartz"
        ],
        "answer": 3,
        "explanation": "L’acide réagit avec le calcaire, avec une effervescence, mais n’attaque pas le quartz. Il enlève les débris de coquilles et le ciment calcaire qui masquent la surface des grains."
      },
      {
        "id": "q10",
        "type": "text",
        "prompt": "Quel instrument utilise-t-on pour observer la surface des grains de quartz en classe ?",
        "accept": [
          "loupe binoculaire",
          "la loupe binoculaire",
          "une loupe binoculaire",
          "loupe",
          "binoculaire"
        ],
        "explanation": "La loupe binoculaire donne une image agrandie et en relief, suffisante pour juger des arêtes et de l’éclat."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Un sable de plage contient 55 % de grains EL, 38 % de RM et 7 % de NU. Des dunes bordent la plage. Propose une histoire pour ce sable.",
        "modelAnswer": "Les EL dominent : le sable a été longuement travaillé par l’eau, ici par les vagues. La part élevée de RM montre qu’une partie des grains a été transportée par le vent : ils viennent probablement des dunes voisines, dont le sable est repris par la mer. Les NU, peu nombreux, peuvent provenir de l’érosion récente de roches proches. Le sable résulte donc d’un mélange entre apport marin et apport éolien.",
        "explanation": "On part du type dominant, puis on explique chaque type secondaire à l’aide des données de l’énoncé, ici les dunes. Une réponse qui cite un seul agent oublierait les 38 % de grains ronds mats."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Type examen. Un grès X contient 80 % de RM avec So = 1,18. Un dépôt Y contient 85 % de NU avec So = 4. Compare les deux dépôts et propose pour chacun un agent de transport ou un contexte.",
        "modelAnswer": "Grès X : les grains sont ronds mats et très bien classés (So inférieur à 1,23). Le transport est long et sélectif : c’est le vent, dans un milieu de dunes. Dépôt Y : les grains sont anguleux et très mal classés (So supérieur à 2). Le transport est peu sélectif et n’a pas usé les grains : dépôt de pied de montagne après un trajet court et brutal, ou dépôt glaciaire. Il faudrait d’autres indices, comme des galets striés, pour choisir.",
        "explanation": "On croise les deux critères : la forme (RM ou NU) et le tri (So). L’agent proposé doit expliquer les deux à la fois, et l’on garde deux hypothèses si les données ne permettent pas de trancher."
      }
    ]
  },
  {
    "id": "1BAC-svt-g2",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Les figures sédimentaires, témoins de la dynamique de dépôt",
    "lang": "fr",
    "objectives": [
      "Définir une figure sédimentaire et distinguer les principaux types",
      "Retrouver le sens et la nature d’un courant à partir des rides et des stratifications",
      "Utiliser les figures pour déterminer la polarité d’une couche et le milieu de dépôt"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Après le passage de la mer descendante, le sable d’une plage d’Agadir ou d’Asilah montre des rides régulières. Après l’été, la boue d’une daya asséchée se découpe en polygones. Les mêmes dessins existent sur des roches vieilles de millions d’années. En les comparant aux dessins actuels, on peut savoir si une roche s’est déposée sous un courant, sous des vagues ou dans une mare qui s’asséchait."
      },
      {
        "type": "h",
        "text": "1. Définition et principe"
      },
      {
        "type": "rule",
        "text": "Une figure sédimentaire est une structure visible à la surface ou à l’intérieur d’une couche, formée pendant le dépôt ou peu après par un courant, des vagues, le vent, la dessiccation ou des êtres vivants."
      },
      {
        "type": "p",
        "text": "On l’interprète grâce au principe d’actualisme : les phénomènes géologiques du passé obéissaient aux mêmes lois que ceux d’aujourd’hui. Une ride fossile se lit donc comme une ride actuelle."
      },
      {
        "type": "h",
        "text": "2. Les rides"
      },
      {
        "type": "p",
        "text": "Un courant à sens unique pousse les grains : ils remontent une pente douce, puis tombent sur une pente raide. La ride de courant est donc asymétrique. Le vent forme de la même façon des rides et des dunes asymétriques. Les vagues, elles, déplacent l’eau dans un sens puis dans l’autre : la ride de vague, ou ride d’oscillation, est symétrique, souvent avec une crête pointue."
      },
      {
        "type": "rule",
        "text": "Ride asymétrique : courant à sens unique, eau ou vent. La pente douce est du côté amont, d’où vient le courant ; la pente raide est du côté aval, vers où il va. Ride symétrique : oscillation des vagues, en eau peu profonde."
      },
      {
        "type": "h",
        "text": "3. Les stratifications"
      },
      {
        "type": "list",
        "items": [
          "Stratification horizontale : lits parallèles, dépôt calme par décantation, ou courant rapide sur un fond plat.",
          "Stratification oblique : lits inclinés à l’intérieur d’une couche ; ils sont inclinés vers l’aval et donnent le sens du courant.",
          "Stratification entrecroisée : groupes de lits obliques qui se recoupent ; le courant a changé de direction ou de force. Elle est fréquente dans les chenaux, les deltas et les dunes.",
          "Granoclassement : dans une même couche, la taille des grains diminue du bas vers le haut. Le courant a perdu peu à peu sa vitesse, comme à la fin d’une crue ou dans un courant de turbidité."
        ]
      },
      {
        "type": "h",
        "text": "4. Les autres figures"
      },
      {
        "type": "list",
        "items": [
          "Fentes de dessiccation : fissures en polygones, en forme de V dans l’épaisseur, pointe vers le bas. Une boue humide a séché à l’air libre : bord de lac, lagune, zone découverte à marée basse.",
          "Empreintes de gouttes de pluie : petits cratères, qui prouvent une émersion.",
          "Figures de base de banc (en anglais flute casts) : creux taillés dans la boue par un courant, puis remplis de sable. Leur partie profonde et étroite est vers l’amont ; elles s’élargissent vers l’aval.",
          "Figures de charge : bosses de sable enfoncées dans une boue encore molle.",
          "Traces d’activité biologique : pistes, terriers, empreintes de pas. Les empreintes de dinosaures de la région de Demnat, dans le Haut Atlas, en sont un bel exemple."
        ]
      },
      {
        "type": "h",
        "text": "5. Trouver la polarité d’une couche"
      },
      {
        "type": "p",
        "text": "Quand les couches ont été fortement plissées, elles peuvent être renversées. Les figures sédimentaires permettent de retrouver le haut d’origine, c’est-à-dire la polarité."
      },
      {
        "type": "rule",
        "text": "Dans une couche à l’endroit : les grains les plus gros sont à la base, les fentes de dessiccation pointent vers le bas, les crêtes des rides de vagues pointent vers le haut. Si l’on observe l’inverse, la couche est renversée."
      },
      {
        "type": "h",
        "text": "6. Méthode pas à pas"
      },
      {
        "type": "list",
        "items": [
          "Décrire : forme, symétrie, inclinaison, variation de la taille des grains.",
          "Nommer la figure.",
          "Donner le mécanisme : courant, vagues, vent, dessiccation, décantation.",
          "En déduire, si possible, le sens du courant ou la polarité.",
          "Proposer un milieu, puis le vérifier avec les fossiles et la nature de la roche."
        ]
      },
      {
        "type": "h",
        "text": "7. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Une dalle de grès porte des rides dont la pente douce est à l’ouest et la pente raide à l’est. Les rides sont asymétriques : courant à sens unique. Il vient du côté de la pente douce, donc de l’ouest, et va vers l’est."
      },
      {
        "type": "example",
        "text": "Exemple 2. Sur une même coupe, on trouve de bas en haut : des argilites à fentes de dessiccation, puis un grès à rides symétriques et à coquilles marines. Étape 1 : la boue a séché à l’air libre, donc il y a eu émersion. Étape 2 : les rides symétriques indiquent des vagues, en mer peu profonde. Conclusion : la mer a recouvert la région, c’est une transgression."
      },
      {
        "type": "example",
        "text": "Exemple 3. Dans une série plissée, un banc montre des grains fins en bas et des grains grossiers en haut ; les fentes de la couche voisine pointent vers le haut. Les deux indices sont contraires à la disposition normale. La série est donc renversée : la couche placée aujourd’hui au-dessus est en réalité la plus ancienne."
      },
      {
        "type": "h",
        "text": "8. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Inverser amont et aval : le courant va toujours de la pente douce vers la pente raide.",
          "Attribuer toute stratification oblique à un plissement : si les couches qui l’encadrent sont horizontales, l’inclinaison date du dépôt.",
          "Confondre fentes de dessiccation et fractures tectoniques : les premières dessinent des polygones et restent dans la couche de boue.",
          "Conclure sur un milieu avec une seule figure : des rides asymétriques existent en rivière, en mer et dans le désert."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : symétrique = vagues ; asymétrique = courant ; entrecroisé = courant variable ; granoclassé = courant qui ralentit ; fentes et gouttes de pluie = émersion."
      },
      {
        "type": "tip",
        "text": "La prochaine fois que tu marches sur une plage ou au bord d’un oued, cherche les rides et devine le sens du courant : tu feras déjà de la géologie."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Des rides symétriques à crête pointue se forment sous l’action…",
        "choices": [
          "d’un courant à sens unique",
          "du vent",
          "des vagues",
          "d’un glacier"
        ],
        "answer": 2,
        "explanation": "Les vagues font osciller l’eau dans un sens puis dans l’autre. Les deux côtés de la ride reçoivent donc une action semblable et gardent la même pente."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Les fentes de dessiccation prouvent que la boue…",
        "choices": [
          "a séché à l’air libre",
          "s’est déposée à 4 000 m de profondeur",
          "a été transportée par le vent"
        ],
        "answer": 0,
        "explanation": "En séchant, la boue perd de l’eau, se rétracte et se fissure en polygones. Cela suppose une émersion au moins temporaire."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Dans une ride de courant, la pente raide se trouve du côté amont.",
        "answer": false,
        "explanation": "Les grains remontent la pente douce, côté amont, puis s’écroulent sur la pente raide, côté aval."
      },
      {
        "id": "q4",
        "type": "text",
        "prompt": "Une ride a sa pente douce au nord et sa pente raide au sud. Vers quel point cardinal allait le courant ?",
        "accept": [
          "sud",
          "le sud",
          "vers le sud",
          "au sud"
        ],
        "explanation": "Le courant va de la pente douce vers la pente raide, donc du nord vers le sud."
      },
      {
        "id": "q5",
        "type": "text",
        "prompt": "Comment appelle-t-on la diminution progressive de la taille des grains, du bas vers le haut d’une même couche ?",
        "accept": [
          "granoclassement",
          "le granoclassement",
          "granoclassement normal",
          "stratification granoclassée"
        ],
        "explanation": "Quand le courant ralentit, les gros grains se déposent en premier et les fins à la fin : c’est le granoclassement."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "Une stratification entrecroisée indique surtout…",
        "choices": [
          "une eau parfaitement immobile",
          "un métamorphisme",
          "une émersion suivie de gel",
          "un courant dont la direction ou la force a varié"
        ],
        "answer": 3,
        "explanation": "Chaque groupe de lits obliques correspond à un épisode de courant. Leur recoupement montre que ces épisodes n’avaient pas la même direction ou la même force."
      },
      {
        "id": "q7",
        "type": "tf",
        "prompt": "Dans une couche à l’endroit, la pointe des fentes de dessiccation est dirigée vers le bas.",
        "answer": true,
        "explanation": "La fissure s’ouvre à la surface et se rétrécit en profondeur. Sa pointe indique donc le bas d’origine de la couche."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Dans un grès, trois lits obliques sont inclinés vers les directions 80°, 90° et 100°, comptées depuis le nord dans le sens des aiguilles d’une montre. Quelle est la direction moyenne du courant, en degrés ?",
        "answer": 90,
        "unit": "°",
        "explanation": "(80 + 90 + 100) ÷ 3 = 270 ÷ 3 = 90°. Les lits obliques étant inclinés vers l’aval, le courant allait vers 90°, c’est-à-dire vers l’est."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Un banc présente des grains grossiers en haut et fins en bas, et les fentes voisines pointent vers le haut. On en déduit que la série est…",
        "choices": [
          "plus jeune que les autres",
          "d’origine volcanique",
          "renversée",
          "en position normale"
        ],
        "answer": 2,
        "explanation": "Les deux critères de polarité sont inversés par rapport à une couche à l’endroit. La série a été retournée par un plissement."
      },
      {
        "id": "q10",
        "type": "tf",
        "prompt": "Des rides asymétriques suffisent à prouver qu’un grès s’est déposé dans une rivière.",
        "answer": false,
        "explanation": "Elles prouvent un courant à sens unique, mais ce courant peut être fluvial, marin ou éolien. Il faut d’autres indices : fossiles, forme des grains, autres figures."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Explique comment une même crue peut former une couche granoclassée.",
        "modelAnswer": "Au début de la crue, le courant est rapide et transporte des graviers, du sable et de la boue. Quand la vitesse diminue, les éléments les plus gros, qui demandent le plus d’énergie, se déposent en premier. Puis viennent les sables, et enfin les silts et les argiles lorsque l’eau est presque calme. La couche est donc grossière à la base et fine au sommet.",
        "explanation": "La clé est le lien entre vitesse du courant et taille maximale des grains transportés : la baisse de vitesse entraîne un dépôt dans l’ordre des tailles décroissantes."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Type examen. Une coupe non renversée montre, de bas en haut : (1) grès à grandes stratifications entrecroisées et grains ronds mats ; (2) argilites à fentes de dessiccation et gouttes de pluie ; (3) calcaire à oursins avec rides symétriques. Retrouve le milieu de chaque couche et l’évolution de la région.",
        "modelAnswer": "(1) Les grains ronds mats indiquent le vent ; avec les grandes stratifications entrecroisées, on propose des dunes, milieu continental. (2) La boue a séché et reçu la pluie : milieu émergé par moments, comme le bord d’un lac ou une lagune. (3) Les oursins sont marins et les rides symétriques indiquent des vagues : mer peu profonde. L’évolution va du continent vers la mer : c’est une transgression.",
        "explanation": "On traite chaque couche dans l’ordre du dépôt, en citant un indice pour chaque conclusion, puis on résume l’évolution. Citer le milieu sans l’indice ne suffirait pas."
      }
    ]
  },
  {
    "id": "1BAC-svt-g3",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Transport et dépôt des sédiments : le diagramme de Hjulström",
    "lang": "fr",
    "objectives": [
      "Identifier les facteurs qui commandent l’érosion, le transport et le dépôt",
      "Lire le diagramme de Hjulström et y repérer les trois domaines",
      "Expliquer le comportement particulier des argiles",
      "Prévoir le devenir d’une particule quand la vitesse du courant change"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Après un violent orage, un oued du Haut Atlas devient brun et roule des blocs. Deux jours plus tard, l’eau est claire, et des galets, du sable puis de la boue sont restés sur place. L’eau est pourtant la même : c’est sa vitesse qui a changé. Comment prévoir si un grain sera arraché, transporté ou déposé ? C’est la question à laquelle répond le diagramme de Hjulström."
      },
      {
        "type": "h",
        "text": "1. Les agents et les modes de transport"
      },
      {
        "type": "p",
        "text": "Les principaux agents de transport sont l’eau, le vent et la glace, aidés par la gravité. Dans un cours d’eau, les éléments voyagent de plusieurs façons selon leur taille et la vitesse du courant."
      },
      {
        "type": "list",
        "items": [
          "En solution : les ions dissous, invisibles (calcium, sodium, chlorure, hydrogénocarbonate).",
          "En suspension : argiles et silts, portés par l’eau qui devient trouble.",
          "Par saltation : les sables avancent par bonds successifs.",
          "Par roulement et glissement sur le fond, ou charriage : graviers, galets et blocs."
        ]
      },
      {
        "type": "rule",
        "text": "Deux facteurs principaux commandent le devenir d’un grain dans un courant d’eau : la vitesse du courant et la taille du grain. La densité, la forme des grains et leur cohésion jouent aussi un rôle."
      },
      {
        "type": "h",
        "text": "2. Construire et lire le diagramme"
      },
      {
        "type": "p",
        "text": "Le chercheur suédois Filip Hjulström a publié ce diagramme dans les années 1930, à partir d’expériences et de mesures. L’axe horizontal porte le diamètre des grains en mm. L’axe vertical porte la vitesse du courant en cm/s. Les deux axes sont logarithmiques : chaque graduation principale est dix fois plus grande que la précédente."
      },
      {
        "type": "p",
        "text": "Deux courbes partagent le graphique en trois domaines. La courbe du haut donne la vitesse minimale d’érosion : au-dessus, les grains sont arrachés du fond, puis transportés. La courbe du bas donne la vitesse de dépôt : au-dessous, les grains se déposent. Entre les deux, un grain déjà en mouvement continue d’être transporté, mais un grain immobile n’est pas arraché."
      },
      {
        "type": "rule",
        "text": "Au-dessus de la courbe supérieure : érosion et transport. Entre les deux courbes : transport seul des grains déjà mis en mouvement. Au-dessous de la courbe inférieure : dépôt, ou sédimentation."
      },
      {
        "type": "h",
        "text": "3. Des valeurs pour s’entraîner"
      },
      {
        "type": "p",
        "text": "Voici des valeurs arrondies, à utiliser dans les exemples et les exercices de ce cours. Selon les versions du diagramme, les nombres lus changent un peu : seul l’ordre de grandeur compte."
      },
      {
        "type": "list",
        "items": [
          "Silt de 0,01 mm : érosion au-delà d’environ 60 cm/s ; dépôt au-dessous d’environ 0,1 cm/s.",
          "Sable de 0,5 mm : érosion au-delà d’environ 20 cm/s ; dépôt au-dessous d’environ 4 cm/s.",
          "Gravier de 10 mm : érosion au-delà d’environ 130 cm/s ; dépôt au-dessous d’environ 70 cm/s.",
          "Galet de 100 mm : érosion au-delà d’environ 350 cm/s ; dépôt au-dessous d’environ 250 cm/s."
        ]
      },
      {
        "type": "h",
        "text": "4. Le cas surprenant des argiles"
      },
      {
        "type": "p",
        "text": "On s’attend à ce que les grains les plus petits soient les plus faciles à arracher. C’est vrai du galet au sable, mais pas pour les particules fines. Les argiles sont de minuscules feuillets qui collent entre eux : c’est la cohésion. De plus, elles forment un fond lisse qui offre peu de prise au courant. Il faut donc une vitesse élevée pour les arracher. Une fois en suspension, en revanche, elles restent dans l’eau même si le courant est presque nul."
      },
      {
        "type": "rule",
        "text": "Ce sont les sables, autour de 0,2 à 0,5 mm, qui sont arrachés le plus facilement. Les particules plus grosses résistent par leur poids, les particules plus fines par leur cohésion."
      },
      {
        "type": "h",
        "text": "5. Conséquences dans la nature"
      },
      {
        "type": "p",
        "text": "De la montagne à la mer, la pente et la vitesse de l’eau diminuent en général. Les blocs et les galets restent au pied des reliefs, les sables se déposent plus loin, et les argiles gagnent les lacs, les lagunes et le large. Ce tri porte le nom de classement horizontal. Au cours du temps, quand une crue se termine, le même tri se fait de bas en haut : c’est le granoclassement. Derrière un barrage, la vitesse devient proche de zéro : les sédiments s’accumulent et réduisent le volume d’eau stocké. C’est l’envasement, un vrai problème pour les barrages marocains."
      },
      {
        "type": "h",
        "text": "6. Méthode pas à pas"
      },
      {
        "type": "list",
        "items": [
          "Repérer le diamètre du grain sur l’axe horizontal, en vérifiant l’unité.",
          "Monter verticalement jusqu’à la vitesse donnée.",
          "Situer le point par rapport aux deux courbes.",
          "Dans la zone intermédiaire, se demander si le grain était déjà en mouvement.",
          "Conclure par une phrase : le grain est arraché, transporté ou déposé."
        ]
      },
      {
        "type": "h",
        "text": "7. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Un courant de 100 cm/s passe sur un fond de sable de 0,5 mm. 100 est supérieur à 20 : le sable est arraché et transporté. Le même courant passe sur des galets de 100 mm : 100 est inférieur à 250, donc ces galets restent déposés."
      },
      {
        "type": "example",
        "text": "Exemple 2. La vitesse d’un courant qui transporte du sable de 0,5 mm passe de 50 à 10 cm/s. 10 est compris entre 4 et 20 : le sable déjà en mouvement continue d’être transporté. En revanche, à 10 cm/s, un grain de sable posé sur le fond ne serait pas arraché. Si la vitesse tombe à 2 cm/s, inférieure à 4, le sable se dépose."
      },
      {
        "type": "example",
        "text": "Exemple 3. Une crue de 300 cm/s transporte des graviers de 10 mm, du sable de 0,5 mm et des silts de 0,01 mm. La vitesse baisse régulièrement jusqu’à 1 cm/s. Les graviers se déposent sous 70 cm/s, puis le sable sous 4 cm/s. Les silts ne se déposent que sous 0,1 cm/s : ils restent en suspension et sont emportés plus loin. L’ordre de dépôt est donc gravier, puis sable."
      },
      {
        "type": "example",
        "text": "Exemple 4. Une argile très fine tombe d’environ 0,3 m par jour dans une eau calme. Pour descendre de 30 m, il lui faut 30 ÷ 0,3 = 100 jours. Si un courant marin de 10 cm/s, soit 0,1 m/s, l’emporte pendant ce temps, elle parcourt 0,1 × 86 400 × 100 = 864 000 m, soit 864 km. On comprend pourquoi les argiles peuvent se déposer très loin des côtes."
      },
      {
        "type": "h",
        "text": "8. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Lire l’échelle logarithmique comme une échelle ordinaire : entre 1 et 10, le milieu de l’intervalle vaut environ 3, et non 5.",
          "Dire que l’argile est facile à éroder parce qu’elle est fine : sa cohésion la protège.",
          "Écrire que, entre les deux courbes, rien ne bouge : les grains déjà en mouvement y sont transportés.",
          "Mélanger les unités : 1 m/s = 100 cm/s."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : plus le courant ralentit, plus les grains qui se déposent sont petits. Un dépôt grossier indique un courant rapide, un dépôt fin indique une eau calme."
      },
      {
        "type": "tip",
        "text": "Commence toujours par écrire les deux vitesses limites du grain, érosion et dépôt : il te suffit ensuite de comparer, et la réponse vient d’elle-même."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Sur le diagramme de Hjulström, l’axe vertical représente…",
        "choices": [
          "le diamètre des grains",
          "la vitesse du courant",
          "la profondeur de l’eau",
          "la masse du sédiment"
        ],
        "answer": 1,
        "explanation": "On porte la vitesse du courant (cm/s) en ordonnée et le diamètre des grains (mm) en abscisse. Le diagramme relie ainsi les deux facteurs principaux."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Au-dessous de la courbe inférieure, les grains…",
        "choices": [
          "sont arrachés",
          "se dissolvent",
          "se déposent"
        ],
        "answer": 2,
        "explanation": "La vitesse y est trop basse pour maintenir les grains en mouvement : ils sédimentent."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Les argiles sont les particules les plus faciles à arracher du fond, car elles sont les plus petites.",
        "answer": false,
        "explanation": "Leur cohésion les lie entre elles et le fond argileux est lisse. Il faut une vitesse élevée pour les arracher. Les sables moyens sont les plus faciles à éroder."
      },
      {
        "id": "q4",
        "type": "text",
        "prompt": "Comment appelle-t-on le déplacement des grains de sable par bonds successifs ?",
        "accept": [
          "saltation",
          "la saltation",
          "par saltation",
          "en saltation"
        ],
        "explanation": "Le grain est soulevé, retombe, puis rebondit : c’est la saltation, observée dans l’eau comme dans le vent."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Un courant a une vitesse de 1,3 m/s. Exprime cette vitesse en cm/s.",
        "answer": 130,
        "unit": "cm/s",
        "explanation": "1 m = 100 cm, donc 1,3 × 100 = 130 cm/s. C’est environ la vitesse nécessaire pour arracher un gravier de 10 mm."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "Avec les valeurs du cours, un sable de 0,5 mm déjà en mouvement dans un courant de 10 cm/s est…",
        "choices": [
          "transporté",
          "déposé",
          "transformé en argile"
        ],
        "answer": 0,
        "explanation": "Le dépôt n’a lieu qu’au-dessous de 4 cm/s et l’érosion au-dessus de 20 cm/s. À 10 cm/s, le grain déjà en mouvement continue donc son trajet."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Un courant de 100 cm/s transporte du gravier de 10 mm, du sable de 0,5 mm et du silt de 0,01 mm. Il ralentit à 30 cm/s. Que se passe-t-il ?",
        "choices": [
          "Tout se dépose",
          "Seul le silt se dépose",
          "Rien ne se dépose",
          "Seul le gravier se dépose"
        ],
        "answer": 3,
        "explanation": "Les seuils de dépôt sont 70 cm/s pour le gravier, 4 cm/s pour le sable et 0,1 cm/s pour le silt. 30 est inférieur à 70, mais supérieur à 4 et à 0,1 : seul le gravier se dépose."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "Un dépôt d’argile indique en général une eau calme.",
        "answer": true,
        "explanation": "Les argiles ne se déposent que si la vitesse est proche de zéro : lac, lagune, fond marin éloigné des courants."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Une argile descend de 0,3 m par jour dans une eau calme. Combien de jours lui faut-il pour atteindre un fond situé à 60 m ?",
        "answer": 200,
        "unit": "jours",
        "explanation": "Durée = profondeur ÷ vitesse de chute = 60 ÷ 0,3 = 200 jours. Une particule aussi fine peut donc être emportée très loin avant de se déposer."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Un grain reste en suspension pendant 2 heures dans un courant de 0,5 m/s. Quelle distance parcourt-il, en km ?",
        "answer": 3.6,
        "tolerance": 0.01,
        "unit": "km",
        "explanation": "2 heures = 7 200 s. Distance = vitesse × durée = 0,5 × 7 200 = 3 600 m = 3,6 km."
      },
      {
        "id": "q11",
        "type": "qcm",
        "prompt": "Lequel de ces grains le courant arrache-t-il le plus facilement du fond ?",
        "choices": [
          "un galet de 100 mm",
          "un grain de sable de 0,3 mm",
          "une particule d’argile compacte",
          "un gravier de 10 mm"
        ],
        "answer": 1,
        "explanation": "Le minimum de la courbe d’érosion se situe vers 0,2 à 0,5 mm. Les grains plus gros sont plus lourds, les argiles sont retenues par leur cohésion."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Explique pourquoi la retenue d’un barrage se remplit peu à peu de sédiments et propose une mesure pour ralentir ce phénomène.",
        "modelAnswer": "L’oued arrive dans la retenue avec une vitesse suffisante pour transporter des graviers, des sables et des boues. Dans le lac, la section devient très large et la vitesse proche de zéro : on passe sous la courbe de dépôt, d’abord pour les grains grossiers à l’entrée, puis pour les fins près du barrage. Le volume utile diminue : c’est l’envasement. On peut le ralentir en reboisant les versants du bassin, car les racines retiennent le sol, ou en construisant de petits seuils qui arrêtent les sédiments en amont.",
        "explanation": "Il faut relier la baisse de vitesse au passage dans le domaine du dépôt, puis proposer une action qui réduit l’érosion en amont ou l’arrivée des sédiments."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Type examen. Le long d’un oued, on mesure : station A, 300 cm/s ; station B, 50 cm/s ; station C, 2 cm/s. L’oued transporte depuis l’amont des graviers de 10 mm, du sable de 0,5 mm et des silts de 0,01 mm. Avec les valeurs du cours, indique où chaque élément se dépose et justifie.",
        "modelAnswer": "À la station A, 300 cm/s dépasse tous les seuils de dépôt : rien ne se dépose. À la station B, 50 cm/s est inférieur à 70 : les graviers se déposent ; le sable (seuil 4) et le silt (seuil 0,1) continuent. À la station C, 2 cm/s est inférieur à 4 : le sable se dépose ; le silt reste en suspension, car 2 est supérieur à 0,1. Il se déposera dans une eau presque immobile, lac, lagune ou mer. On obtient un classement horizontal, du plus grossier au plus fin vers l’aval.",
        "explanation": "On compare à chaque station la vitesse du courant au seuil de dépôt de chaque grain, en suivant seulement les grains encore en mouvement. La phrase finale doit nommer le classement horizontal."
      }
    ]
  },
  {
    "id": "1BAC-svt-g4",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Les milieux de sédimentation continentaux, intermédiaires et marins",
    "lang": "fr",
    "objectives": [
      "Distinguer les trois grands domaines de sédimentation et leurs principaux milieux",
      "Associer à chaque milieu des sédiments, des fossiles et des figures caractéristiques",
      "Expliquer la formation des évaporites et le rôle de la profondeur en mer",
      "Retrouver un milieu ancien à partir d’un ensemble d’indices"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Imagine un voyage au Maroc : les dunes de l’erg Chebbi, les alluvions de la plaine du Gharb, l’embouchure de la Moulouya, la lagune de Nador, une plage de l’Atlantique, puis le grand large. Dans chacun de ces lieux, des sédiments se déposent en ce moment, mais ils ne se ressemblent pas. Si l’on sait reconnaître la signature de chaque milieu actuel, on pourra retrouver les milieux anciens dans les roches."
      },
      {
        "type": "h",
        "text": "1. Milieu et faciès"
      },
      {
        "type": "rule",
        "text": "Un milieu de sédimentation est une zone de la surface de la Terre définie par des conditions physiques, chimiques et biologiques qui commandent la nature des dépôts. Le faciès est l’ensemble des caractères d’une roche, minéraux, grains, figures et fossiles, qui renseignent sur son milieu de dépôt."
      },
      {
        "type": "p",
        "text": "On distingue trois grands domaines : continental, intermédiaire (ou de transition) et marin."
      },
      {
        "type": "h",
        "text": "2. Le domaine continental"
      },
      {
        "type": "list",
        "items": [
          "Milieu glaciaire : moraines formées d’éléments de toutes tailles, anguleux, avec parfois des galets striés.",
          "Pied de montagne : cônes de déjection, avec blocs et graviers mal classés, déposés quand la pente diminue brusquement.",
          "Milieu fluvial : galets et sables à stratifications obliques dans le chenal, limons fins dans la plaine d’inondation.",
          "Milieu lacustre (lac) : argiles et calcaires fins, en lits horizontaux, avec mollusques d’eau douce.",
          "Milieu désertique : sable éolien à grains ronds mats, très bien classé, en dunes à grandes stratifications entrecroisées."
        ]
      },
      {
        "type": "p",
        "text": "Les fossiles y sont surtout des végétaux, des pollens, des vertébrés terrestres et des organismes d’eau douce. L’oxydation du fer donne souvent des couleurs rouges."
      },
      {
        "type": "h",
        "text": "3. Le domaine intermédiaire"
      },
      {
        "type": "list",
        "items": [
          "Delta : le fleuve apporte plus de sédiments que la mer ne peut en disperser. Le dépôt avance vers le large, avec des sables près du fleuve, puis des argiles.",
          "Estuaire : embouchure évasée où les marées remontent et où l’eau douce se mélange à l’eau salée ; il s’y dépose surtout des vases.",
          "Lagune : étendue d’eau peu profonde séparée de la mer par un cordon de sable. Vases fines en temps normal, évaporites si le climat est chaud et sec.",
          "Plage et zone de balancement des marées : sables bien classés, débris de coquilles, rides, fentes de dessiccation."
        ]
      },
      {
        "type": "p",
        "text": "Dans une lagune qui reçoit peu d’eau, l’évaporation concentre les sels. Le moins soluble précipite en premier : d’abord le calcaire (carbonate de calcium), puis le gypse (sulfate de calcium hydraté), puis la halite, ou sel gemme (chlorure de sodium), et enfin les sels de potassium et de magnésium."
      },
      {
        "type": "rule",
        "text": "Les évaporites sont des roches formées par précipitation de sels lors de l’évaporation d’une eau salée. Ordre de dépôt : calcaire, gypse, halite, sels de potassium. Elles indiquent un milieu peu profond, confiné et un climat chaud et sec."
      },
      {
        "type": "h",
        "text": "4. Le domaine marin"
      },
      {
        "type": "list",
        "items": [
          "Plateau continental, de 0 à environ 200 m, zone néritique : eau éclairée, vie abondante. Sables et débris coquilliers près de la côte, calcaires à coraux, oursins et bivalves, puis argiles et marnes plus loin.",
          "Talus continental, zone bathyale, d’environ 200 m à quelques milliers de mètres : pente plus forte, vases. Des avalanches sous-marines, les courants de turbidité, déposent au pied du talus des couches granoclassées, les turbidites.",
          "Plaine abyssale, zone abyssale, au-delà de quelques milliers de mètres : dépôt très lent de boues formées de coquilles microscopiques du plancton et d’argiles."
        ]
      },
      {
        "type": "p",
        "text": "Le calcaire se dissout de plus en plus en profondeur, car l’eau froide et sous pression est riche en dioxyde de carbone. Au-dessous d’une limite voisine de 4 000 à 5 000 m selon les océans, appelée profondeur de compensation des carbonates, les coquilles calcaires ne se conservent plus. On ne trouve alors que des argiles rouges et des boues siliceuses à radiolaires ou à diatomées."
      },
      {
        "type": "rule",
        "text": "Du rivage vers le large, en général : la profondeur augmente, l’énergie diminue, la taille des grains diminue et la part des organismes planctoniques augmente."
      },
      {
        "type": "h",
        "text": "5. Méthode pas à pas pour retrouver un milieu"
      },
      {
        "type": "list",
        "items": [
          "Relever la nature de la roche et la taille des grains.",
          "Chercher les fossiles : marins, d’eau douce ou terrestres.",
          "Observer les figures sédimentaires et la forme des grains.",
          "Éliminer les milieux incompatibles avec un seul des indices.",
          "Conclure en citant tous les indices qui se confirment."
        ]
      },
      {
        "type": "h",
        "text": "6. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Une roche est un grès très bien classé à grains ronds mats, avec de grandes stratifications entrecroisées, sans fossile marin. Grains ronds mats : vent. Grandes stratifications entrecroisées : dunes. Milieu proposé : désert, domaine continental."
      },
      {
        "type": "example",
        "text": "Exemple 2. Une coupe montre des marnes, puis du gypse, puis de la halite. L’eau s’est concentrée peu à peu, car la halite, plus soluble, précipite après le gypse. Milieu proposé : lagune ou bassin confiné, sous un climat chaud et sec, domaine intermédiaire."
      },
      {
        "type": "example",
        "text": "Exemple 3. Une eau de mer contient environ 35 g de sels par litre, dont 78 % de chlorure de sodium. L’évaporation complète de 1 000 L laisse 35 × 1 000 = 35 000 g, soit 35 kg de sels, dont 35 × 0,78 = 27,3 kg de sel gemme. Une couche épaisse de sel exige donc l’évaporation d’un énorme volume d’eau, souvent renouvelée par la mer."
      },
      {
        "type": "example",
        "text": "Exemple 4. Dans une plaine abyssale, les boues s’accumulent à raison de 2 cm par millénaire. Une couche de 10 m, soit 1 000 cm, demande 1 000 ÷ 2 = 500 millénaires, c’est-à-dire 500 000 ans. Une turbidite, au contraire, se dépose en quelques heures ou quelques jours."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Croire que toute eau calme est profonde : une lagune est calme et très peu profonde.",
          "Confondre delta et estuaire : le delta avance dans la mer, l’estuaire est une embouchure envahie par la marée.",
          "Classer la lagune dans le domaine marin : c’est un milieu intermédiaire.",
          "Inverser l’ordre des évaporites : le sel le plus soluble se dépose en dernier."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : continental (glacier, pied de montagne, fleuve, lac, désert) ; intermédiaire (delta, estuaire, lagune, plage) ; marin (plateau, talus, plaine abyssale). Un milieu se démontre par plusieurs indices concordants."
      },
      {
        "type": "tip",
        "text": "Associe chaque milieu à un lieu que tu connais ou que tu as vu en photo : la mémoire garde mieux un paysage qu’une liste."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Lequel de ces milieux est intermédiaire ?",
        "choices": [
          "un lac de montagne",
          "une plaine abyssale",
          "une lagune",
          "un erg"
        ],
        "answer": 2,
        "explanation": "La lagune se trouve entre le continent et la mer, dont la sépare un cordon de sable. Le lac et l’erg sont continentaux, la plaine abyssale est marine."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Dans quel ordre se déposent ces sels quand l’eau de mer s’évapore ?",
        "choices": [
          "calcaire, gypse, halite",
          "halite, gypse, calcaire",
          "gypse, halite, calcaire"
        ],
        "answer": 0,
        "explanation": "Le sel le moins soluble précipite en premier : le calcaire, puis le gypse, puis la halite, beaucoup plus soluble."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Le plateau continental s’étend du rivage jusqu’à environ 200 m de profondeur.",
        "answer": true,
        "explanation": "C’est la zone néritique, en pente très douce, bien éclairée dans sa partie supérieure et riche en êtres vivants."
      },
      {
        "id": "q4",
        "type": "text",
        "prompt": "Comment appelle-t-on les roches formées par évaporation d’une eau salée, comme le gypse et la halite ?",
        "accept": [
          "évaporites",
          "les évaporites",
          "évaporite",
          "roches évaporitiques",
          "roches salines"
        ],
        "explanation": "Le mot vient d’évaporation : les ions dissous se concentrent, puis les sels précipitent."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Un dépôt contient des blocs anguleux, des graviers et une farine de roche sans aucun tri, avec des galets striés. Il s’agit d’un dépôt…",
        "choices": [
          "de plage",
          "lacustre",
          "de delta",
          "glaciaire"
        ],
        "answer": 3,
        "explanation": "L’absence de tri et les galets striés sont caractéristiques de la moraine : la glace porte tous les éléments ensemble, et les cailloux pris dans la glace se rayent."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "L’eau d’une lagune contient 40 g de sels par litre. Quelle masse de sels, en kg, laisse l’évaporation complète de 500 L ?",
        "answer": 20,
        "unit": "kg",
        "explanation": "40 × 500 = 20 000 g = 20 kg."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Des boues marines se déposent à la vitesse de 2 cm par millénaire. Combien de millénaires faut-il pour former 3 m de boue ?",
        "answer": 150,
        "unit": "millénaires",
        "explanation": "3 m = 300 cm. 300 ÷ 2 = 150 millénaires, soit 150 000 ans."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "À 6 000 m de profondeur, on trouve en général des boues riches en coquilles calcaires bien conservées.",
        "answer": false,
        "explanation": "À cette profondeur, on est sous la profondeur de compensation des carbonates : le calcaire est dissous. Il reste des argiles et des boues siliceuses."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Une couche granoclassée, intercalée dans des vases marines profondes au pied du talus, a été déposée par…",
        "choices": [
          "un courant de turbidité",
          "le vent",
          "un glacier de montagne"
        ],
        "answer": 0,
        "explanation": "Un courant de turbidité est une avalanche sous-marine d’eau chargée de sédiments. En ralentissant, elle dépose les gros grains, puis les fins : c’est une turbidite."
      },
      {
        "id": "q10",
        "type": "text",
        "prompt": "Quel milieu se forme quand un fleuve apporte plus de sédiments que la mer ne peut en disperser, et que le dépôt avance vers le large ?",
        "accept": [
          "delta",
          "un delta",
          "le delta",
          "delta fluvial"
        ],
        "explanation": "Les apports du fleuve s’accumulent à l’embouchure et construisent une avancée de terre : un delta."
      },
      {
        "id": "q11",
        "type": "qcm",
        "prompt": "Une roche contient des coraux et des oursins. Son milieu de dépôt était…",
        "choices": [
          "un lac",
          "une mer peu profonde",
          "un désert",
          "une rivière"
        ],
        "answer": 1,
        "explanation": "Les coraux constructeurs et les oursins vivent en mer. Les récifs de coraux demandent une eau chaude, claire et éclairée, donc peu profonde."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Explique comment distinguer, dans une série ancienne, un dépôt de lac d’un dépôt marin, alors que les deux sont des argiles fines.",
        "modelAnswer": "La taille des grains ne suffit pas : les deux milieux sont calmes. On cherche les fossiles : mollusques d’eau douce, pollens et feuilles pour le lac ; oursins, ammonites, foraminifères marins pour la mer. On regarde aussi les couches voisines : des dépôts fluviaux autour du lac, des calcaires marins ou des turbidites pour la mer. Enfin, l’étendue peut aider : une couche marine s’étend souvent sur une plus grande surface.",
        "explanation": "La réponse attendue montre que plusieurs indices sont nécessaires, et que le fossile est ici le plus décisif."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Type examen. Une coupe non renversée montre de bas en haut : A, conglomérat mal classé à galets ; B, argiles rouges avec gypse et halite ; C, calcaire à coraux ; D, marnes à organismes planctoniques. Donne le milieu de chaque couche et décris l’évolution.",
        "modelAnswer": "A : milieu continental, rivière rapide ou pied de montagne. B : lagune ou bassin confiné sous climat chaud et sec, milieu intermédiaire. C : mer chaude et peu profonde. D : mer plus ouverte et plus profonde, loin du rivage. La région passe du continent à la lagune, puis à une mer de plus en plus profonde : c’est une transgression.",
        "explanation": "On justifie chaque milieu par un indice : galets mal classés, évaporites, coraux, plancton. Puis on lit la série du bas vers le haut, dans l’ordre du temps."
      }
    ]
  },
  {
    "id": "1BAC-svt-o1",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Réalisation de la carte paléogéographique d’une région",
    "lang": "fr",
    "objectives": [
      "Définir une carte paléogéographique et les données nécessaires à sa réalisation",
      "Utiliser les faciès et les fossiles pour reconstituer d’anciens milieux",
      "Tracer une ancienne ligne de rivage et repérer une transgression ou une régression"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Khouribga est aujourd’hui à une centaine de kilomètres de l’océan. Pourtant, ses couches de phosphates contiennent des dents de requins et des restes de reptiles marins. Il y a environ 70 à 45 millions d’années, la mer recouvrait donc cette région. Jusqu’où allait-elle ? Où se trouvait le rivage ? Pour répondre, les géologues dessinent une carte paléogéographique."
      },
      {
        "type": "h",
        "text": "1. Qu’est-ce qu’une carte paléogéographique ?"
      },
      {
        "type": "rule",
        "text": "Une carte paléogéographique représente la répartition des terres émergées, des mers et des milieux de dépôt d’une région à une époque géologique donnée."
      },
      {
        "type": "p",
        "text": "Elle ne montre pas le relief actuel, ni les roches visibles en surface, rôle de la carte géologique. C’est une reconstitution : plus les données sont nombreuses, plus elle est précise, et elle peut être corrigée par de nouvelles découvertes."
      },
      {
        "type": "h",
        "text": "2. Les données nécessaires"
      },
      {
        "type": "list",
        "items": [
          "Des affleurements ou des forages répartis dans la région, avec leurs colonnes stratigraphiques.",
          "L’âge de chaque couche, établi par des fossiles stratigraphiques.",
          "Le faciès de chaque couche : nature de la roche, taille des grains, figures sédimentaires.",
          "Les fossiles de faciès, qui précisent le milieu : coraux, mollusques d’eau douce, végétaux.",
          "Le sens des anciens courants, donné par les rides et les stratifications obliques."
        ]
      },
      {
        "type": "rule",
        "text": "Principe d’actualisme : les phénomènes géologiques du passé obéissaient aux mêmes lois que ceux d’aujourd’hui. Un sédiment ou un fossile ancien indique donc un milieu semblable à celui de ses équivalents actuels."
      },
      {
        "type": "h",
        "text": "3. Traduire chaque faciès en milieu"
      },
      {
        "type": "list",
        "items": [
          "Conglomérats et grès à végétaux, argiles rouges à vertébrés terrestres : continent, plaine fluviale.",
          "Gypse et sel : lagune ou bassin confiné.",
          "Sables bien classés à débris de coquilles : plage, rivage.",
          "Calcaire à coraux, oursins : mer peu profonde.",
          "Marnes et argiles à plancton : mer plus ouverte et plus profonde.",
          "Absence de dépôt de cet âge : région émergée à cette époque, ou dépôt enlevé plus tard par l’érosion."
        ]
      },
      {
        "type": "h",
        "text": "4. Transgression et régression"
      },
      {
        "type": "p",
        "text": "La ligne de rivage se déplace au cours du temps. Si la mer avance sur le continent, les couches marines recouvrent des couches continentales : en un même lieu, les dépôts deviennent plus marins, et souvent plus fins, du bas vers le haut. Si la mer se retire, on observe l’inverse. Ces mouvements viennent d’un changement du niveau de la mer, ou d’un soulèvement ou d’un affaissement du sol."
      },
      {
        "type": "rule",
        "text": "Transgression : avancée de la mer sur le continent. Régression : retrait de la mer. En comparant les cartes de deux époques successives, on voit la ligne de rivage se déplacer."
      },
      {
        "type": "h",
        "text": "5. Méthode pas à pas"
      },
      {
        "type": "list",
        "items": [
          "Choisir une époque précise.",
          "Sélectionner dans chaque affleurement la couche de cet âge, et elle seule.",
          "Déterminer le milieu de cette couche à partir de son faciès.",
          "Reporter ce milieu sur le fond de carte, à l’emplacement de l’affleurement, avec une couleur ou un symbole.",
          "Tracer la ligne de rivage entre les points marins et les points continentaux, puis les limites des autres milieux.",
          "Ajouter le titre avec l’époque, la légende, l’échelle et l’orientation, et marquer en pointillés les limites incertaines.",
          "Recommencer pour une autre époque et comparer."
        ]
      },
      {
        "type": "h",
        "text": "6. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Trois affleurements de même âge montrent, d’ouest en est : calcaire à coraux, sable de plage à coquilles marines, argiles à végétaux terrestres. Milieux : mer peu profonde, rivage, continent. La mer était à l’ouest et le continent à l’est. La ligne de rivage passe par le deuxième point, et elle est orientée à peu près nord-sud si les autres données le confirment."
      },
      {
        "type": "example",
        "text": "Exemple 2. Sur une carte à l’échelle 1/500 000, deux affleurements sont séparés de 4 cm. 1 cm représente 500 000 cm = 5 km, donc 4 cm représentent 20 km. Le premier est marin et le second continental : l’ancien rivage passait quelque part dans cet intervalle de 20 km. Un affleurement de plage trouvé entre les deux préciserait sa position."
      },
      {
        "type": "example",
        "text": "Exemple 3. Au temps T1, le rivage est au point A. Au temps T2, 3 millions d’années plus tard, il est 60 km plus à l’est, du côté du continent. La mer a avancé : c’est une transgression. Vitesse moyenne : 60 km = 6 000 000 cm ; 6 000 000 ÷ 3 000 000 = 2 cm par an."
      },
      {
        "type": "example",
        "text": "Exemple 4, le bassin des phosphates. Dans la région de Khouribga, les couches phosphatées d’âge Crétacé supérieur à Éocène contiennent des dents de requins et des débris de poissons : milieu marin. Leur étendue et leurs faciès conduisent les géologues à dessiner une mer peu profonde, en communication avec l’Atlantique vers l’ouest, qui avançait à l’intérieur du Maroc actuel."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Utiliser des couches d’âges différents sur une même carte : on mélange alors plusieurs géographies.",
          "Conclure trop vite que l’absence de couche signifie émersion : l’érosion a pu enlever le dépôt.",
          "Tracer le rivage au milieu de la mer : il passe entre un point marin et un point continental, ou sur un point de plage.",
          "Oublier la légende ou l’époque dans le titre.",
          "Croire que le rivage ancien suit la côte actuelle."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : dater, identifier les milieux, reporter, tracer, comparer. Une carte paléogéographique correspond à une seule époque ; la comparaison de plusieurs cartes raconte l’histoire de la région."
      },
      {
        "type": "tip",
        "text": "Travaille au crayon et avance point par point : chaque affleurement placé rend la suite plus facile à deviner."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Une carte paléogéographique représente…",
        "choices": [
          "le relief actuel d’une région",
          "la répartition des terres et des mers à une époque passée",
          "les roches qui affleurent aujourd’hui"
        ],
        "answer": 1,
        "explanation": "Le préfixe paléo signifie ancien. La carte reconstitue la géographie d’une époque choisie. Les roches qui affleurent aujourd’hui sont montrées par la carte géologique."
      },
      {
        "id": "q2",
        "type": "tf",
        "prompt": "La présence de coraux fossiles dans un calcaire indique un ancien milieu marin.",
        "answer": true,
        "explanation": "Les coraux actuels vivent en mer et les récifs se construisent en eau chaude, claire et peu profonde. Par actualisme, les récifs fossiles indiquent un milieu semblable."
      },
      {
        "id": "q3",
        "type": "text",
        "prompt": "Comment s’appelle le principe selon lequel les phénomènes géologiques passés obéissaient aux mêmes lois que les phénomènes actuels ?",
        "accept": [
          "actualisme",
          "l’actualisme",
          "l'actualisme",
          "principe d’actualisme",
          "principe d'actualisme",
          "le principe d’actualisme",
          "le principe d'actualisme",
          "principe de l’actualisme",
          "principe de l'actualisme",
          "uniformitarisme"
        ],
        "explanation": "C’est le principe d’actualisme. Il justifie que l’on compare les sédiments anciens à ceux qui se forment sous nos yeux."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "En allant du rivage vers le large, la taille des grains des sédiments a tendance à…",
        "choices": [
          "augmenter",
          "rester identique",
          "diminuer"
        ],
        "answer": 2,
        "explanation": "L’énergie des vagues et des courants diminue vers le large : les éléments grossiers restent près de la côte et les particules fines sont emportées plus loin."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Sur une carte à l’échelle 1/250 000, deux affleurements sont distants de 6 cm. Quelle est la distance réelle, en km ?",
        "answer": 15,
        "unit": "km",
        "explanation": "1 cm représente 250 000 cm = 2,5 km. 6 × 2,5 = 15 km."
      },
      {
        "id": "q6",
        "type": "text",
        "prompt": "Comment appelle-t-on l’avancée de la mer sur le continent ?",
        "accept": [
          "transgression",
          "une transgression",
          "la transgression",
          "transgression marine"
        ],
        "explanation": "Lors d’une transgression, des dépôts marins recouvrent des dépôts continentaux. Le retrait de la mer est une régression."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "De bas en haut, une coupe montre : marnes marines, sables de plage, argiles à végétaux terrestres. On observe…",
        "choices": [
          "une transgression",
          "un métamorphisme",
          "une éruption",
          "une régression"
        ],
        "answer": 3,
        "explanation": "On passe de la mer au rivage, puis au continent : la mer s’est retirée au cours du temps."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "On peut placer sur une même carte paléogéographique un calcaire du Jurassique et un grès du Crétacé.",
        "answer": false,
        "explanation": "Ces deux couches ont des âges différents. Or la carte représente une seule époque : il faut des dépôts contemporains."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Dans un affleurement, aucune couche de l’époque étudiée n’est présente. On peut dire que…",
        "choices": [
          "la mer y était très profonde",
          "la région était émergée, ou le dépôt a été érodé ensuite",
          "les fossiles y étaient trop nombreux"
        ],
        "answer": 1,
        "explanation": "L’absence de dépôt, ou lacune, a deux explications possibles : pas de sédimentation, ou érosion ultérieure. Il faut d’autres données pour choisir."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "En 5 millions d’années, un rivage s’est déplacé de 50 km. Quelle est sa vitesse moyenne de déplacement, en cm par an ?",
        "answer": 1,
        "tolerance": 0.001,
        "unit": "cm/an",
        "explanation": "50 km = 5 000 000 cm. 5 000 000 ÷ 5 000 000 = 1 cm par an."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Pourquoi faut-il utiliser uniquement des couches de même âge pour réaliser une carte paléogéographique ?",
        "modelAnswer": "La carte représente la géographie d’une seule époque. Des couches d’âges différents correspondent à des époques où la répartition des terres et des mers a pu changer. En les mélangeant, on tracerait un rivage qui n’a jamais existé. On vérifie donc l’âge des couches, par exemple avec des fossiles stratigraphiques.",
        "explanation": "La réponse relie la définition de la carte (une époque donnée) au déplacement des rivages dans le temps, puis cite le moyen de dater."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Type examen. Cinq affleurements alignés d’ouest en est donnent, pour l’époque E1 : marnes à plancton ; calcaire à coraux ; sable de plage ; argiles à végétaux ; conglomérat fluvial. Pour l’époque E2, plus récente : marnes ; marnes ; calcaire à coraux ; calcaire à coraux ; sable de plage. Décris la paléogéographie à chaque époque et l’évolution.",
        "modelAnswer": "À E1, la mer ouverte est à l’ouest (point 1), la mer peu profonde au point 2, le rivage au point 3 et le continent aux points 4 et 5. À E2, la mer ouverte occupe les points 1 et 2, la mer peu profonde les points 3 et 4, et le rivage se trouve au point 5. Le rivage s’est déplacé du point 3 au point 5, donc vers l’est, du côté du continent : c’est une transgression.",
        "explanation": "On traduit d’abord chaque faciès en milieu, époque par époque. On compare ensuite la position du rivage, repérée par le sable de plage : son déplacement vers le continent définit la transgression."
      }
    ]
  },
  {
    "id": "1BAC-svt-g5",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Les principes stratigraphiques et la datation relative",
    "lang": "fr",
    "objectives": [
      "Énoncer et appliquer les principes de la stratigraphie",
      "Reconnaître les limites de ces principes",
      "Reconstituer la chronologie des événements d’une coupe géologique"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Dans une pile de journaux posés chaque jour sur une table, le plus ancien est en bas. Une falaise de couches sédimentaires se lit de la même façon. Mais que dire si une faille coupe la pile, si du granite la traverse ou si les couches ont été plissées ? La stratigraphie donne des règles simples pour remettre les événements dans l’ordre, même sans connaître leur âge en années."
      },
      {
        "type": "h",
        "text": "1. Datation relative et datation absolue"
      },
      {
        "type": "rule",
        "text": "La datation relative classe les couches et les événements géologiques les uns par rapport aux autres : plus ancien, plus récent, de même âge. Elle ne donne pas d’âge en années. La datation absolue, fondée surtout sur la radioactivité de certains éléments, donne un âge chiffré."
      },
      {
        "type": "p",
        "text": "La stratigraphie est l’étude des strates, ou couches, et de leur succession dans le temps. Une strate est limitée en bas par son mur et en haut par son toit."
      },
      {
        "type": "h",
        "text": "2. Superposition, horizontalité et continuité"
      },
      {
        "type": "rule",
        "text": "Principe de superposition : dans une série sédimentaire non déformée, une couche est plus récente que celle qu’elle recouvre et plus ancienne que celle qui la recouvre."
      },
      {
        "type": "p",
        "text": "Principe d’horizontalité : les sédiments se déposent en couches à peu près horizontales. Si les couches sont inclinées ou plissées, la déformation est donc postérieure à leur dépôt."
      },
      {
        "type": "rule",
        "text": "Principe de continuité : une même couche, limitée par le même mur et le même toit, a le même âge en tous ses points, même si elle est interrompue par une vallée."
      },
      {
        "type": "p",
        "text": "Ce principe permet de relier deux affleurements éloignés : c’est une corrélation stratigraphique. Il a une limite : lors d’une transgression lente, une couche de même nature peut se déposer plus tôt d’un côté du bassin que de l’autre."
      },
      {
        "type": "h",
        "text": "3. Recoupement et inclusion"
      },
      {
        "type": "rule",
        "text": "Principe de recoupement : tout événement géologique qui en recoupe un autre lui est postérieur. Cela s’applique aux failles, aux filons, aux intrusions magmatiques et aux surfaces d’érosion."
      },
      {
        "type": "rule",
        "text": "Principe d’inclusion : un élément inclus dans une roche est plus ancien que la roche qui le contient. Un galet est plus ancien que le conglomérat qui le renferme."
      },
      {
        "type": "h",
        "text": "4. L’identité paléontologique"
      },
      {
        "type": "rule",
        "text": "Principe d’identité paléontologique : des couches qui contiennent les mêmes fossiles stratigraphiques ont le même âge, même si elles sont éloignées et de nature différente."
      },
      {
        "type": "p",
        "text": "Ce principe complète la continuité : il permet de relier des couches d’un bassin à l’autre, et même d’un continent à l’autre."
      },
      {
        "type": "h",
        "text": "5. Discordances et lacunes"
      },
      {
        "type": "p",
        "text": "Une discordance angulaire apparaît quand des couches horizontales reposent sur des couches plissées ou inclinées, puis érodées. Elle résume une longue histoire : dépôt de la première série, plissement, émersion et érosion, puis retour de la sédimentation. Au Maroc, des terrains du Trias reposent ainsi par endroits en discordance sur des terrains plus anciens du Paléozoïque, plissés auparavant. Une lacune est l’absence d’une ou de plusieurs couches dans une série, par manque de dépôt ou par érosion."
      },
      {
        "type": "h",
        "text": "6. Les limites du principe de superposition"
      },
      {
        "type": "list",
        "items": [
          "Série renversée par un pli couché : les couches anciennes peuvent se trouver au-dessus. On le vérifie avec les critères de polarité.",
          "Chevauchement : une faille amène des terrains anciens sur des terrains plus récents.",
          "Terrasses fluviales étagées : quand une rivière creuse sa vallée par étapes, la terrasse la plus haute est la plus ancienne.",
          "Filon-couche : une lame de magma s’est glissée entre deux couches ; elle est plus récente que celle qui la recouvre.",
          "Remplissage de grotte : les dépôts sont plus récents que la roche située au-dessus."
        ]
      },
      {
        "type": "h",
        "text": "7. Méthode pas à pas"
      },
      {
        "type": "list",
        "items": [
          "Repérer toutes les couches sédimentaires et les classer de bas en haut.",
          "Repérer les événements : plis, failles, intrusions, surfaces d’érosion.",
          "Pour chaque événement, noter ce qu’il recoupe (il est plus récent) et ce qui le recoupe ou le recouvre (il est plus ancien).",
          "Écrire la liste, de l’événement le plus ancien au plus récent.",
          "Justifier chaque étape par le nom d’un principe."
        ]
      },
      {
        "type": "h",
        "text": "8. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Une série horizontale comprend, de bas en haut, les couches A, B, C. Une faille F décale A et B, mais s’arrête sous C, qui n’est pas décalée. Superposition : A, puis B, puis C. Recoupement : F est postérieure à A et B. C recouvre F sans être coupée : F est antérieure à C. Ordre : A, B, F, C."
      },
      {
        "type": "example",
        "text": "Exemple 2. Un granite G traverse les couches D et E. La couche H, posée sur E et sur G érodé, contient des galets de granite. Recoupement : G est postérieur à D et E. Inclusion : les galets sont plus anciens que H, donc G est antérieur à H. Ordre : D, E, G, érosion, H."
      },
      {
        "type": "example",
        "text": "Exemple 3. Les couches 1, 2, 3 sont plissées. Une surface d’érosion S coupe les plis. Les couches 4 et 5, horizontales, reposent sur S. Un filon V traverse toutes les couches, 5 comprise. Ordre : dépôt de 1, 2, 3 ; plissement ; érosion S ; dépôt de 4, puis de 5 ; mise en place de V. Le contact entre 3 et 4 est une discordance angulaire."
      },
      {
        "type": "example",
        "text": "Exemple 4. Une rivière a laissé trois terrasses, à 40 m, 20 m et 5 m au-dessus de son lit. Elle s’est enfoncée peu à peu : la terrasse de 40 m est la plus ancienne et celle de 5 m la plus récente. Appliquer la superposition sans réfléchir donnerait le résultat inverse."
      },
      {
        "type": "h",
        "text": "9. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Appliquer la superposition à une série renversée sans vérifier la polarité.",
          "Dire qu’une faille a l’âge des couches qu’elle coupe : elle est plus récente.",
          "Confondre galet et ciment : le galet est ancien, le dépôt qui le contient est plus jeune.",
          "Oublier l’érosion dans une discordance."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : superposition, horizontalité, continuité, recoupement, inclusion, identité paléontologique. Chaque étape d’une chronologie doit être justifiée par l’un de ces principes."
      },
      {
        "type": "tip",
        "text": "Devant une coupe compliquée, pose-toi toujours la même question : qui coupe qui, et qui recouvre qui ? L’histoire se reconstruit morceau par morceau."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Dans une série sédimentaire non déformée, la couche la plus récente est…",
        "choices": [
          "la plus épaisse",
          "celle du bas",
          "la plus dure",
          "celle du haut"
        ],
        "answer": 3,
        "explanation": "C’est le principe de superposition : chaque couche se dépose sur les précédentes."
      },
      {
        "id": "q2",
        "type": "tf",
        "prompt": "La datation relative donne l’âge d’une couche en millions d’années.",
        "answer": false,
        "explanation": "Elle donne seulement un ordre : plus ancien, plus récent ou de même âge. L’âge en années est donné par la datation absolue."
      },
      {
        "id": "q3",
        "type": "text",
        "prompt": "Une faille coupe une couche de calcaire. Quel principe permet de dire que la faille est plus récente ?",
        "accept": [
          "recoupement",
          "principe de recoupement",
          "le principe de recoupement",
          "le recoupement"
        ],
        "explanation": "Un événement qui en recoupe un autre lui est postérieur : pour être coupée, la couche devait déjà exister."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "Des galets de granite se trouvent dans un conglomérat. Le granite est…",
        "choices": [
          "plus ancien que le conglomérat",
          "plus récent que le conglomérat",
          "forcément de même âge"
        ],
        "answer": 0,
        "explanation": "C’est le principe d’inclusion : il a fallu que le granite existe et soit érodé avant que ses galets soient pris dans le dépôt."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Deux couches éloignées, l’une calcaire, l’autre argileuse, contiennent la même espèce de fossile stratigraphique. Elles sont…",
        "choices": [
          "de même milieu",
          "de même épaisseur",
          "de même âge"
        ],
        "answer": 2,
        "explanation": "Selon le principe d’identité paléontologique, les mêmes fossiles stratigraphiques indiquent le même âge, même si la nature des roches, donc le milieu, diffère."
      },
      {
        "id": "q6",
        "type": "tf",
        "prompt": "Des couches plissées ont été plissées avant leur dépôt.",
        "answer": false,
        "explanation": "D’après le principe d’horizontalité, les couches se sont déposées à peu près à plat. Le plissement est donc postérieur au dépôt."
      },
      {
        "id": "q7",
        "type": "text",
        "prompt": "Comment appelle-t-on le contact entre des couches horizontales et des couches plissées puis érodées situées au-dessous ?",
        "accept": [
          "discordance",
          "une discordance",
          "discordance angulaire",
          "la discordance angulaire",
          "une discordance angulaire",
          "la discordance"
        ],
        "explanation": "La discordance angulaire enregistre un plissement et une érosion entre les deux périodes de sédimentation."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Des terrasses fluviales étagées se trouvent à 60 m, 35 m, 18 m et 4 m au-dessus d’une rivière. À quelle hauteur, en m, se trouve la plus ancienne ?",
        "answer": 60,
        "unit": "m",
        "explanation": "La rivière s’est enfoncée par étapes. La terrasse la plus haute a été déposée en premier, quand le lit était encore à ce niveau."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Une faille F coupe les couches A et B, mais pas la couche C qui les recouvre. L’ordre des événements est…",
        "choices": [
          "F, A, B, C",
          "A, B, F, C",
          "A, B, C, F",
          "C, B, A, F"
        ],
        "answer": 1,
        "explanation": "F coupe A et B : elle est plus récente qu’elles. C n’est pas coupée et recouvre la faille : elle est plus récente que F."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Une coupe non renversée comporte, de bas en haut, 7 couches numérotées de 1 à 7. Une intrusion recoupe les couches 1 à 4, et la couche 5 contient des galets de cette intrusion. Combien de couches sont plus récentes que l’intrusion ?",
        "answer": 3,
        "unit": "couches",
        "explanation": "L’intrusion est postérieure à la couche 4 (recoupement) et antérieure à la couche 5 (inclusion). Les couches 5, 6 et 7 sont donc plus récentes : cela fait 3 couches."
      },
      {
        "id": "q11",
        "type": "tf",
        "prompt": "Dans un chevauchement, des terrains anciens peuvent se trouver au-dessus de terrains plus récents.",
        "answer": true,
        "explanation": "La faille transporte un bloc de terrains anciens par-dessus des terrains plus jeunes. La superposition ne s’applique donc pas à travers ce contact."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Cite deux situations où le principe de superposition ne s’applique pas et explique pourquoi.",
        "modelAnswer": "Première situation : un pli couché peut renverser une série, et les couches anciennes se retrouvent alors au-dessus des récentes. Deuxième situation : des terrasses fluviales étagées, car la rivière creuse sa vallée et dépose chaque nouvelle terrasse plus bas que la précédente ; la plus haute est la plus ancienne. On peut aussi citer le chevauchement ou le filon-couche.",
        "explanation": "Il faut nommer la situation et donner le mécanisme qui modifie l’ordre habituel. Citer un nom seul ne suffit pas."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Type examen. Une coupe montre des couches A, B, C (de bas en haut) plissées, recoupées par un granite G. Une surface d’érosion coupe les plis et G. Au-dessus, les couches horizontales D et E sont traversées par une faille F, qui coupe aussi les terrains inférieurs. Établis la chronologie et justifie.",
        "modelAnswer": "1) Dépôt de A, puis B, puis C : superposition. 2) Plissement de A, B, C : horizontalité, la déformation est postérieure au dépôt. 3) Mise en place de G, qui recoupe les couches plissées : recoupement. 4) Érosion, car la surface coupe les plis et G. 5) Dépôt de D, puis de E : superposition, en discordance sur les terrains inférieurs. 6) Faille F, qui recoupe l’ensemble : recoupement. Ordre : A, B, C, plissement, G, érosion, D, E, F.",
        "explanation": "On classe d’abord les couches, puis on place chaque événement entre ce qu’il recoupe et ce qui le recouvre. Le nom du principe utilisé est attendu à chaque étape."
      }
    ]
  },
  {
    "id": "1BAC-svt-g6",
    "levelId": "1BAC",
    "subjectId": "svt",
    "title": "Fossiles stratigraphiques et fossiles de faciès",
    "lang": "fr",
    "objectives": [
      "Définir un fossile et expliquer les conditions de la fossilisation",
      "Distinguer un fossile stratigraphique d’un fossile de faciès par ses caractères",
      "Dater une couche à partir d’une association de fossiles",
      "Reconstituer un milieu ancien à l’aide de fossiles de faciès"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Dans la région d’Erfoud et d’Alnif, au sud-est du Maroc, les roches livrent des trilobites et d’autres animaux marins très anciens. Les uns aident surtout le géologue à dire quand la couche s’est formée. D’autres fossiles, comme les coraux, lui disent surtout où et dans quelles conditions elle s’est déposée. Apprenons à distinguer ces deux types de témoins."
      },
      {
        "type": "h",
        "text": "1. Qu’est-ce qu’un fossile ?"
      },
      {
        "type": "rule",
        "text": "Un fossile est un reste ou une trace d’activité d’un être vivant du passé, conservé dans une roche : coquille, os, dent, moule, empreinte de feuille, piste ou terrier."
      },
      {
        "type": "p",
        "text": "La fossilisation est rare. Elle demande en général un enfouissement rapide sous des sédiments fins, à l’abri de l’oxygène et des charognards, et la présence de parties dures. Les minéraux dissous dans l’eau peuvent ensuite remplacer la matière d’origine. Les roches sédimentaires contiennent donc l’essentiel des fossiles ; une roche magmatique comme le granite n’en contient pas."
      },
      {
        "type": "h",
        "text": "2. Le fossile stratigraphique"
      },
      {
        "type": "rule",
        "text": "Un bon fossile stratigraphique a trois caractères : une courte durée d’existence à l’échelle géologique (évolution rapide), une vaste répartition géographique et une grande abondance. Il permet de dater les couches."
      },
      {
        "type": "p",
        "text": "Pourquoi ces trois caractères ? Une durée courte donne un âge précis. Une vaste répartition permet de comparer des régions éloignées. Une grande abondance donne de bonnes chances de trouver le fossile. Les organismes qui nageaient ou flottaient dans les océans remplissent souvent ces conditions, car ils se dispersaient loin et vivaient dans des milieux variés."
      },
      {
        "type": "list",
        "items": [
          "Ère primaire, ou Paléozoïque : les trilobites ; les graptolites ; les goniatites à la fin de l’ère.",
          "Ère secondaire, ou Mésozoïque : les ammonites.",
          "Début de l’ère tertiaire, au Paléogène : les nummulites, grands foraminifères en forme de pièce de monnaie."
        ]
      },
      {
        "type": "p",
        "text": "Attention : c’est le groupe qui caractérise une ère, mais ce sont les espèces et les genres, bien plus brefs, qui donnent un âge précis. Un intervalle défini par la présence d’un fossile ou d’une association de fossiles s’appelle une biozone."
      },
      {
        "type": "h",
        "text": "3. Le fossile de faciès"
      },
      {
        "type": "rule",
        "text": "Un fossile de faciès provient d’un organisme lié à un milieu bien précis. Sa répartition est limitée à ce milieu, mais le groupe a souvent une longue durée d’existence. Il renseigne sur les conditions de dépôt : profondeur, température, salinité, agitation de l’eau."
      },
      {
        "type": "list",
        "items": [
          "Coraux constructeurs de récifs : mer chaude, claire, peu profonde, de salinité normale.",
          "Oursins : milieu marin.",
          "Huîtres fixées : eau peu profonde, près du littoral, parfois saumâtre.",
          "Mollusques d’eau douce comme les planorbes : lac ou mare.",
          "Feuilles et racines en place : milieu continental ou marécage."
        ]
      },
      {
        "type": "h",
        "text": "4. Comparer les deux types"
      },
      {
        "type": "list",
        "items": [
          "Durée d’existence : courte pour le fossile stratigraphique, longue pour le fossile de faciès.",
          "Répartition géographique : vaste pour le premier, limitée à un milieu pour le second.",
          "Information : l’âge pour le premier, le milieu pour le second.",
          "Principe utilisé : identité paléontologique pour le premier, actualisme pour le second."
        ]
      },
      {
        "type": "p",
        "text": "Un même fossile peut apporter les deux informations. Une ammonite indique l’ère secondaire, et aussi un milieu marin. Mais comme elle vivait dans des mers variées, elle précise peu la profondeur : on l’utilise surtout pour dater."
      },
      {
        "type": "h",
        "text": "5. Dater avec une association de fossiles"
      },
      {
        "type": "p",
        "text": "Quand une couche contient plusieurs fossiles, tous ont vécu à l’époque du dépôt, sauf s’ils ont été remaniés. L’âge de la couche se trouve donc dans la période où toutes les espèces existaient en même temps."
      },
      {
        "type": "list",
        "items": [
          "Écrire l’intervalle d’existence de chaque espèce.",
          "Chercher la partie commune à tous les intervalles.",
          "Cette partie commune donne l’âge de la couche, plus précis que celui donné par un seul fossile.",
          "Si aucun intervalle commun n’existe, chercher un fossile remanié, arraché à une couche plus ancienne."
        ]
      },
      {
        "type": "h",
        "text": "6. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. L’espèce P a vécu 2 millions d’années et se trouve en Europe, en Afrique et en Amérique. L’espèce Q existe depuis 200 millions d’années, seulement dans les récifs. P a une courte durée et une vaste répartition : c’est un fossile stratigraphique. Q a une longue durée et un milieu étroit : c’est un fossile de faciès."
      },
      {
        "type": "example",
        "text": "Exemple 2. Une couche contient l’espèce A, connue de 170 à 160 millions d’années, et l’espèce B, connue de 165 à 150 millions d’années. A et B coexistent seulement de 165 à 160 millions d’années. La couche a donc entre 165 et 160 millions d’années, soit une incertitude de 5 millions d’années au lieu de 10 ou 15 avec un seul fossile."
      },
      {
        "type": "example",
        "text": "Exemple 3. Au site 1, un calcaire contient une ammonite X et des coraux. Au site 2, à 300 km, une marne contient la même ammonite X et du plancton, sans coraux. Les deux couches ont le même âge, car X est un fossile stratigraphique. Mais les milieux sont différents : mer chaude peu profonde au site 1, mer plus ouverte au site 2. On dit qu’il y a variation latérale de faciès."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Dire qu’un fossile stratigraphique a une longue durée d’existence : c’est le contraire.",
          "Croire qu’un fossile rare est un bon repère : sans abondance, on ne le trouve presque jamais.",
          "Conclure que deux couches à coraux ont le même âge : elles ont seulement un milieu semblable.",
          "Oublier les fossiles remaniés, souvent usés ou cassés, plus anciens que la couche.",
          "Placer les ammonites à l’ère primaire et les trilobites à l’ère secondaire."
        ]
      },
      {
        "type": "rule",
        "text": "À retenir : stratigraphique = quand ? Durée courte, vaste répartition, abondance. De faciès = où et comment ? Milieu précis, souvent longue durée. Trilobites : Paléozoïque ; ammonites : Mésozoïque ; nummulites : Paléogène."
      },
      {
        "type": "tip",
        "text": "Pour chaque fossile d’un exercice, écris à côté « quand ? » ou « où ? » : tu sauras tout de suite comment l’utiliser."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Un bon fossile stratigraphique a…",
        "choices": [
          "une longue durée d’existence et un milieu étroit",
          "une courte durée d’existence et une répartition très limitée",
          "une courte durée d’existence et une vaste répartition"
        ],
        "answer": 2,
        "explanation": "La courte durée donne un âge précis et la vaste répartition permet de comparer des régions éloignées. Il faut aussi que le fossile soit abondant."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Les ammonites sont caractéristiques de l’ère…",
        "choices": [
          "secondaire (Mésozoïque)",
          "primaire (Paléozoïque)",
          "quaternaire"
        ],
        "answer": 0,
        "explanation": "Les ammonites sont très abondantes et variées au Mésozoïque et disparaissent à la fin du Crétacé."
      },
      {
        "id": "q3",
        "type": "text",
        "prompt": "Quel groupe d’arthropodes marins fossiles, abondant dans la région d’Alnif, caractérise l’ère primaire ?",
        "accept": [
          "trilobites",
          "les trilobites",
          "trilobite",
          "le trilobite"
        ],
        "explanation": "Les trilobites apparaissent au Cambrien et disparaissent à la fin du Permien : ils caractérisent le Paléozoïque."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Les coraux constructeurs de récifs renseignent surtout sur le milieu de dépôt.",
        "answer": true,
        "explanation": "Ils demandent une mer chaude, claire et peu profonde, et le groupe existe depuis très longtemps : ce sont des fossiles de faciès."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Une couche contient l’espèce M, connue de 120 à 105 millions d’années, et l’espèce N, connue de 110 à 95 millions d’années. Quel est l’âge maximal de la couche, en millions d’années ?",
        "answer": 110,
        "unit": "Ma",
        "explanation": "M et N coexistent de 110 à 105 millions d’années. L’âge maximal est donc 110 et l’âge minimal 105 millions d’années."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Avec ces mêmes espèces M (de 120 à 105 millions d’années) et N (de 110 à 95 millions d’années), quelle est la durée de l’intervalle commun, en millions d’années ?",
        "answer": 5,
        "unit": "Ma",
        "explanation": "110 − 105 = 5 millions d’années. L’association est trois fois plus précise qu’une seule de ces espèces, dont la durée est de 15 millions d’années."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Deux couches éloignées contiennent toutes les deux des coraux, mais aucun fossile stratigraphique. On peut affirmer que…",
        "choices": [
          "elles ont le même âge",
          "elles se sont déposées dans des milieux semblables",
          "elles ont la même épaisseur",
          "elles sont continentales"
        ],
        "answer": 1,
        "explanation": "Les coraux sont des fossiles de faciès : ils renseignent sur le milieu. Comme le groupe a une très longue durée d’existence, ils ne suffisent pas à dater."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "Le granite contient souvent des fossiles bien conservés.",
        "answer": false,
        "explanation": "Le granite provient du refroidissement d’un magma en profondeur. Les fossiles se trouvent surtout dans les roches sédimentaires."
      },
      {
        "id": "q9",
        "type": "text",
        "prompt": "Quels grands foraminifères en forme de pièce de monnaie caractérisent le Paléogène ?",
        "accept": [
          "nummulites",
          "les nummulites",
          "nummulite",
          "numulites"
        ],
        "explanation": "Leur nom vient d’un mot latin qui signifie petite pièce de monnaie. On les trouve dans des calcaires marins du début du Tertiaire."
      },
      {
        "id": "q10",
        "type": "qcm",
        "prompt": "Quel ensemble favorise le mieux la fossilisation ?",
        "choices": [
          "un long séjour à l’air libre",
          "un corps mou dans une eau agitée",
          "un transport violent sur des galets",
          "un enfouissement rapide dans une boue fine et des parties dures"
        ],
        "answer": 3,
        "explanation": "L’enfouissement protège de l’oxygène, des charognards et des chocs. Les parties dures, comme les coquilles et les os, se conservent mieux que les tissus mous."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Explique pourquoi un fossile à très longue durée d’existence ne permet pas de dater une couche avec précision.",
        "modelAnswer": "Si une espèce ou un groupe a vécu, par exemple, pendant 200 millions d’années, sa présence montre seulement que la couche s’est déposée à un moment de cette immense période. L’incertitude est de 200 millions d’années. Une espèce qui a vécu 2 millions d’années donne au contraire un intervalle étroit, donc un âge précis.",
        "explanation": "On attend le lien entre la durée d’existence du fossile et la largeur de l’intervalle d’âge possible. Un exemple chiffré rend la réponse plus claire."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Type examen. Une couche contient trois espèces : R (de 100 à 80 millions d’années), S (de 92 à 70 millions d’années) et un corail connu de 150 millions d’années à aujourd’hui. Donne l’âge et le milieu de dépôt, en justifiant le rôle de chaque fossile.",
        "modelAnswer": "Âge : R et S coexistent de 92 à 80 millions d’années, et le corail existait aussi pendant cet intervalle. La couche a donc entre 92 et 80 millions d’années. Le corail n’apporte pas de précision sur l’âge, car sa durée est trop longue. Milieu : par actualisme, le corail constructeur de récifs indique une mer chaude, claire et peu profonde. R et S servent de fossiles stratigraphiques, le corail de fossile de faciès.",
        "explanation": "On cherche d’abord la partie commune des intervalles (le plus petit des débuts, 92, et la plus grande des fins, 80), puis on interprète le milieu avec le fossile lié à des conditions précises."
      }
    ]
  }
];
