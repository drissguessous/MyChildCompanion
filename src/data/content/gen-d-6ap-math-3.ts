import type { Chapter } from '../types';

export const GEN_D_6AP_MATH_3: Chapter[] = [
  {
    id: "6AP-math-o19",
    levelId: "6AP",
    subjectId: "math",
    title: "Les angles des figures usuelles",
    lang: "fr",
    objectives: [
      "Connaître la somme des angles d’un triangle et d’un quadrilatère",
      "Utiliser les égalités d’angles du triangle isocèle, du parallélogramme et du losange",
      "Calculer un angle manquant sans rapporteur, en justifiant"
    ],
    lesson: [
      { type: "h", text: "Une question pour commencer" },
      { type: "p", text: "Amnay aide son oncle menuisier à Azilal. Il doit découper une planche en forme de triangle. Il connaît deux angles : 50° et 70°. Le rapporteur est resté à la maison. Peut-il trouver le troisième angle sans le mesurer ? Oui, car les angles d’une figure sont liés entre eux." },
      { type: "h", text: "1. Les angles du triangle" },
      { type: "p", text: "Fais l’expérience : découpe un triangle en papier, déchire ses trois coins, puis pose-les côte à côte, les pointes au même endroit. Les trois coins forment toujours un angle plat, c’est-à-dire 180°." },
      { type: "rule", text: "La somme des trois angles d’un triangle est toujours égale à 180°, que le triangle soit petit ou grand." },
      { type: "list", items: [
        "Triangle équilatéral : ses 3 angles sont égaux, donc chacun mesure 180 ÷ 3 = 60°.",
        "Triangle isocèle : les 2 angles à la base sont égaux.",
        "Triangle rectangle : un angle mesure 90°, donc les deux autres font ensemble 90°.",
        "Triangle rectangle isocèle : ses angles mesurent 90°, 45° et 45°."
      ] },
      { type: "h", text: "2. Les angles du quadrilatère" },
      { type: "p", text: "Trace une diagonale dans un quadrilatère : elle le partage en deux triangles. Chaque triangle a des angles dont la somme est 180°. Pour le quadrilatère, on obtient donc 180 + 180 = 360°." },
      { type: "rule", text: "La somme des quatre angles d’un quadrilatère est égale à 360°." },
      { type: "list", items: [
        "Carré et rectangle : 4 angles droits (4 × 90 = 360°).",
        "Parallélogramme et losange : les angles opposés sont égaux, et deux angles qui se suivent ont pour somme 180°.",
        "Trapèze rectangle : il a deux angles droits, donc les deux autres angles ont pour somme 180°."
      ] },
      { type: "h", text: "3. Méthode pour trouver un angle manquant" },
      { type: "list", items: [
        "Je nomme la figure : triangle (180°) ou quadrilatère (360°).",
        "Je cherche les angles cachés dans l’énoncé : un angle droit, des angles égaux.",
        "J’additionne les angles connus.",
        "Je soustrais cette somme de 180 ou de 360.",
        "Je vérifie en additionnant tous les angles."
      ] },
      { type: "h", text: "4. Exemples résolus" },
      { type: "example", text: "La planche d’Amnay. Angles connus : 50 + 70 = 120°. Troisième angle : 180 − 120 = 60°. Vérification : 50 + 70 + 60 = 180°." },
      { type: "example", text: "Triangle isocèle dont l’angle au sommet mesure 40°. Il reste 180 − 40 = 140° pour les deux angles à la base. Ils sont égaux, donc chacun mesure 140 ÷ 2 = 70°. Vérification : 40 + 70 + 70 = 180°." },
      { type: "example", text: "Triangle isocèle dont un angle à la base mesure 35°. L’autre angle à la base mesure aussi 35°. Angle au sommet : 180 − 35 − 35 = 110°." },
      { type: "example", text: "Parallélogramme ABCD avec un angle A de 65°. L’angle C est opposé à A : il mesure 65°. L’angle B suit l’angle A : 180 − 65 = 115°. L’angle D est opposé à B : 115°. Vérification : 65 + 115 + 65 + 115 = 360°." },
      { type: "h", text: "5. Les erreurs fréquentes" },
      { type: "list", items: [
        "Utiliser 180° pour un quadrilatère : compte d’abord les côtés de la figure.",
        "Oublier de diviser par 2 dans un triangle isocèle quand on connaît l’angle au sommet.",
        "Croire qu’un grand triangle a une somme d’angles plus grande : les côtés changent, la somme reste 180°."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "Triangle : 180°. Quadrilatère : 360°. Triangle isocèle : angles à la base égaux. Parallélogramme et losange : angles opposés égaux, angles consécutifs de somme 180°." },
      { type: "tip", text: "Après ton calcul, additionne tous les angles : si tu retrouves 180° ou 360°, bravo, c’est vérifié !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Un triangle a deux angles de 45° et 65°. Combien mesure le troisième angle ?", answer: 70, unit: "°", explanation: "J’additionne les angles connus : 45 + 65 = 110°. La somme des angles d’un triangle est 180°, donc le troisième mesure 180 − 110 = 70°." },
      { id: "q2", type: "qcm", prompt: "La somme des angles d’un losange est :", choices: ["180°", "90°", "360°", "400°"], answer: 2, explanation: "Le losange a 4 côtés : c’est un quadrilatère. Une diagonale le partage en deux triangles, donc la somme de ses angles est 2 × 180 = 360°." },
      { id: "q3", type: "number", prompt: "Dans un triangle rectangle, un angle aigu mesure 32°. Combien mesure l’autre angle aigu ?", answer: 58, unit: "°", explanation: "L’angle droit mesure 90°. Les deux angles aigus font donc ensemble 180 − 90 = 90°. L’autre angle aigu mesure 90 − 32 = 58°." },
      { id: "q4", type: "tf", prompt: "Vrai ou faux : si on double tous les côtés d’un triangle équilatéral, ses angles passent de 60° à 120°.", answer: false, explanation: "Faux. Le triangle agrandi est encore équilatéral : ses trois angles sont égaux et leur somme reste 180°. Chaque angle mesure toujours 180 ÷ 3 = 60°." },
      { id: "q5", type: "number", prompt: "Un triangle isocèle a un angle au sommet de 100°. Combien mesure chaque angle à la base ?", answer: 40, unit: "°", explanation: "Il reste 180 − 100 = 80° pour les deux angles à la base. Ils sont égaux : 80 ÷ 2 = 40°. Vérification : 100 + 40 + 40 = 180°." },
      { id: "q6", type: "number", prompt: "Un quadrilatère a trois angles de 85°, 110° et 75°. Combien mesure le quatrième ?", answer: 90, unit: "°", explanation: "Somme des angles connus : 85 + 110 + 75 = 270°. Dans un quadrilatère la somme est 360°, donc le quatrième mesure 360 − 270 = 90° : c’est un angle droit." },
      { id: "q7", type: "qcm", prompt: "Dans un parallélogramme, un angle mesure 72°. Les trois autres angles mesurent :", choices: ["72°, 108° et 108°", "72°, 72° et 72°", "72°, 18° et 18°", "108°, 108° et 108°"], answer: 0, explanation: "L’angle opposé est égal : 72°. Les deux autres suivent l’angle de 72°, donc ils mesurent 180 − 72 = 108°. Vérification : 72 + 72 + 108 + 108 = 360°." },
      { id: "q8", type: "qcm", prompt: "Deux angles d’un triangle mesurent 45° et 45°. Ce triangle est :", choices: ["équilatéral", "rectangle isocèle", "isocèle sans angle droit"], answer: 1, explanation: "Troisième angle : 180 − 45 − 45 = 90°, donc le triangle est rectangle. Il a deux angles égaux, donc il est aussi isocèle." },
      { id: "q9", type: "open", prompt: "Tiziri dessine une maison : un rectangle surmonté d’un toit en triangle isocèle. Chaque angle à la base du toit mesure 38°. Calcule l’angle au sommet du toit, puis l’angle total entre un mur et le bord du toit, à l’intérieur du dessin.", modelAnswer: "Le toit est un triangle isocèle, ses deux angles à la base mesurent 38°. Angle au sommet : 180 − 38 − 38 = 104°. À l’endroit où le mur touche le toit, on ajoute l’angle droit du rectangle et l’angle du toit : 90 + 38 = 128°.", explanation: "On attend la somme des angles du triangle (104°), puis l’addition des deux angles placés l’un à côté de l’autre : 90° pour le rectangle et 38° pour le toit, soit 128°." }
    ]
  },
  {
    id: "6AP-math-o20",
    levelId: "6AP",
    subjectId: "math",
    title: "Constructions géométriques (2) : médiatrice, losange, parallélogramme",
    lang: "fr",
    objectives: [
      "Construire la médiatrice d’un segment au compas",
      "Construire un triangle, un losange et un parallélogramme à partir de mesures données",
      "Justifier une construction avec les propriétés de la figure"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "Deux douars près de Taounate veulent creuser un puits commun. Pour que ce soit juste, le puits doit être à la même distance des deux douars. Où peut-on le placer ? Il y a beaucoup d’endroits possibles, et ils sont tous sur une même droite : la médiatrice." },
      { type: "h", text: "1. La médiatrice d’un segment" },
      { type: "rule", text: "La médiatrice d’un segment est la droite perpendiculaire à ce segment qui passe par son milieu. Tout point de la médiatrice est à égale distance des deux extrémités du segment." },
      { type: "list", items: [
        "Je trace le segment [AB].",
        "J’ouvre le compas un peu plus que la moitié de [AB].",
        "Je pique en A et je trace un arc au-dessus et un arc au-dessous du segment.",
        "Sans changer l’ouverture, je pique en B et je trace deux arcs qui coupent les premiers.",
        "Je relie les deux points d’intersection à la règle : c’est la médiatrice."
      ] },
      { type: "example", text: "Pour [AB] = 8 cm, la moitié est 4 cm. J’ouvre le compas à 5 cm, par exemple. La médiatrice coupe [AB] à 8 ÷ 2 = 4 cm de A et de B. Je vérifie l’angle droit avec l’équerre." },
      { type: "h", text: "2. Construire un triangle avec ses trois côtés" },
      { type: "example", text: "Triangle ABC avec AB = 6 cm, AC = 5 cm et BC = 4 cm. Je trace [AB] = 6 cm. Je trace un arc de centre A et de rayon 5 cm, puis un arc de centre B et de rayon 4 cm. Ils se coupent en C. Je trace [AC] et [BC]." },
      { type: "h", text: "3. Le losange" },
      { type: "rule", text: "Le losange a 4 côtés égaux. Ses diagonales se coupent en leur milieu et sont perpendiculaires : chaque diagonale est la médiatrice de l’autre." },
      { type: "example", text: "Losange ABCD de côté 5 cm avec la diagonale AC = 6 cm. Je trace [AC] = 6 cm. Avec une ouverture de 5 cm, je trace des arcs de centre A puis de centre C, des deux côtés de [AC]. Les arcs se coupent en B et en D. Je relie A, B, C et D. Les 4 côtés mesurent 5 cm, car j’ai gardé la même ouverture." },
      { type: "h", text: "4. Le parallélogramme" },
      { type: "rule", text: "Dans un parallélogramme, les côtés opposés sont parallèles et de même longueur. Les diagonales se coupent en leur milieu." },
      { type: "example", text: "Parallélogramme ABCD avec AB = 6 cm, AD = 4 cm et un angle A de 60°. Je trace [AB] = 6 cm. Au rapporteur, je construis l’angle de 60° en A et je place D à 4 cm. Il faut DC = AB = 6 cm et BC = AD = 4 cm : je trace un arc de centre D et de rayon 6 cm, puis un arc de centre B et de rayon 4 cm. Je choisis le point d’intersection situé en face de A : c’est C." },
      { type: "h", text: "5. Méthode pour toute construction" },
      { type: "list", items: [
        "Je fais un dessin rapide à main levée avec les mesures et les lettres.",
        "Je pense aux propriétés de la figure : côtés égaux, parallèles, diagonales.",
        "Je construis avec les instruments, au crayon bien taillé.",
        "Je vérifie les longueurs et les angles."
      ] },
      { type: "h", text: "6. Les erreurs fréquentes" },
      { type: "list", items: [
        "Ouvrir le compas à moins de la moitié du segment : les arcs ne se coupent pas.",
        "Changer l’ouverture entre A et B : la droite obtenue n’est plus la médiatrice.",
        "Écrire les lettres dans le désordre : pour ABCD, on fait le tour de la figure, et A est en face de C."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "La médiatrice passe par le milieu et fait un angle droit avec le segment. Le compas sert à reporter des longueurs égales : il suffit pour placer les sommets d’un losange ou terminer un parallélogramme." },
      { type: "tip", text: "Laisse tes traits de construction visibles et légers : ils montrent ton travail et ton raisonnement !" }
    ],
    exercises: [
      { id: "q1", type: "qcm", prompt: "La médiatrice d’un segment est :", choices: ["une droite parallèle au segment", "une droite perpendiculaire au segment, en son milieu", "une droite qui passe par une extrémité du segment"], answer: 1, explanation: "Il faut deux conditions en même temps : passer par le milieu et former un angle droit avec le segment." },
      { id: "q2", type: "number", prompt: "Le segment [AB] mesure 9 cm. À quelle distance de A (en cm) sa médiatrice coupe-t-elle [AB] ?", answer: 4.5, unit: "cm", explanation: "La médiatrice passe par le milieu du segment. Le milieu est à 9 ÷ 2 = 4,5 cm de chaque extrémité." },
      { id: "q3", type: "qcm", prompt: "Le segment [EF] mesure 10 cm. Quelle ouverture de compas permet de construire sa médiatrice ?", choices: ["3 cm", "4 cm", "4,5 cm", "7 cm"], answer: 3, explanation: "L’ouverture doit dépasser la moitié du segment : 10 ÷ 2 = 5 cm. Seule l’ouverture de 7 cm est plus grande que 5 cm ; avec les autres, les arcs ne se coupent pas." },
      { id: "q4", type: "number", prompt: "M est un point de la médiatrice de [AB] et MA = 7 cm. Combien mesure MB ?", answer: 7, unit: "cm", explanation: "Tout point de la médiatrice est à égale distance de A et de B. Donc MB = MA = 7 cm." },
      { id: "q5", type: "tf", prompt: "Vrai ou faux : les diagonales d’un losange sont perpendiculaires et se coupent en leur milieu.", answer: true, explanation: "Vrai. Les 4 côtés sont égaux, donc B et D sont chacun à égale distance de A et de C : la droite (BD) est la médiatrice de [AC]." },
      { id: "q6", type: "number", prompt: "Un parallélogramme ABCD a pour côtés AB = 7 cm et BC = 4 cm. Quel est son périmètre ?", answer: 22, unit: "cm", explanation: "Les côtés opposés sont égaux : CD = 7 cm et DA = 4 cm. Périmètre : (7 + 4) × 2 = 11 × 2 = 22 cm." },
      { id: "q7", type: "qcm", prompt: "Pour terminer le parallélogramme ABCD avec AB = 6 cm et AD = 4 cm, on place C avec :", choices: ["un arc de centre B et de rayon 4 cm, et un arc de centre D et de rayon 6 cm", "un arc de centre B et de rayon 6 cm, et un arc de centre D et de rayon 4 cm", "un arc de centre A et de rayon 10 cm"], answer: 0, explanation: "Les côtés opposés sont égaux : BC = AD = 4 cm et DC = AB = 6 cm. C est donc à 4 cm de B et à 6 cm de D." },
      { id: "q8", type: "number", prompt: "Les diagonales d’un parallélogramme ABCD se coupent en O. AC = 11 cm. Combien mesure AO ?", answer: 5.5, unit: "cm", explanation: "Les diagonales d’un parallélogramme se coupent en leur milieu. O est le milieu de [AC], donc AO = 11 ÷ 2 = 5,5 cm." },
      { id: "q9", type: "open", prompt: "Les diagonales d’un losange mesurent 8 cm et 6 cm. Écris, étape par étape, comment construire ce losange avec la règle graduée et l’équerre (ou le compas). Mesure ensuite un côté.", modelAnswer: "1) Je trace la diagonale [AC] de 8 cm. 2) Je place son milieu O à 4 cm de A. 3) En O, je trace la perpendiculaire à [AC] (à l’équerre, ou en construisant la médiatrice au compas). 4) Sur cette droite, je place B et D de chaque côté de O, à 6 ÷ 2 = 3 cm. 5) Je relie A, B, C et D. En mesurant, chaque côté a une longueur de 5 cm.", explanation: "La construction utilise la propriété du losange : diagonales perpendiculaires qui se coupent en leur milieu. Il faut donc reporter les moitiés (4 cm et 3 cm) depuis O. Les 4 côtés égaux à 5 cm permettent de contrôler la figure." }
    ]
  },
  {
    id: "6AP-math-4",
    levelId: "6AP",
    subjectId: "math",
    title: "La circonférence et l’aire du disque",
    lang: "fr",
    objectives: [
      "Distinguer le cercle et le disque, le rayon et le diamètre",
      "Calculer la longueur d’un cercle (circonférence)",
      "Calculer l’aire d’un disque et résoudre des problèmes"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "À Sefrou, Rachel veut coudre un ruban tout autour d’une nappe ronde, puis la recouvrir de tissu brodé. Pour le ruban, elle a besoin d’une longueur : le tour de la nappe. Pour le tissu, elle a besoin d’une surface. Ce sont deux calculs différents." },
      { type: "h", text: "1. Le vocabulaire" },
      { type: "list", items: [
        "Le cercle est la ligne ronde. Le disque est toute la surface à l’intérieur, avec son bord.",
        "Le rayon (r) va du centre au cercle.",
        "Le diamètre (d) traverse le disque en passant par le centre : d = 2 × r, donc r = d ÷ 2."
      ] },
      { type: "h", text: "2. La circonférence" },
      { type: "p", text: "Prends une boîte ronde, entoure-la d’un fil, puis mesure le fil et le diamètre. Quelle que soit la boîte, le tour vaut un peu plus de 3 fois le diamètre. Ce nombre s’appelle pi (π). On prend π ≈ 3,14." },
      { type: "rule", text: "Circonférence du cercle = diamètre × 3,14, ou bien 2 × rayon × 3,14. Le résultat est une longueur : cm, m…" },
      { type: "h", text: "3. L’aire du disque" },
      { type: "p", text: "Découpe un disque en nombreuses parts fines et range-les tête-bêche : on obtient presque un rectangle. Sa largeur est le rayon, et sa longueur est la moitié du tour, soit rayon × 3,14." },
      { type: "rule", text: "Aire du disque = rayon × rayon × 3,14. Le résultat est une aire : cm², m²…" },
      { type: "h", text: "4. Méthode" },
      { type: "list", items: [
        "Je lis si l’on donne le rayon ou le diamètre.",
        "Je décide : le tour (circonférence) ou la surface (aire) ?",
        "Je choisis la formule et je calcule avec π ≈ 3,14.",
        "J’écris l’unité : cm ou m pour le tour, cm² ou m² pour l’aire."
      ] },
      { type: "h", text: "5. Exemples résolus" },
      { type: "example", text: "Une roue de vélo a un diamètre de 60 cm. Circonférence : 60 × 3,14 = 188,4 cm. À chaque tour de roue, le vélo avance de 188,4 cm." },
      { type: "example", text: "La nappe de Rachel a un diamètre de 2 m. Ruban : 2 × 3,14 = 6,28 m. Pour le tissu, je cherche d’abord le rayon : 2 ÷ 2 = 1 m. Aire : 1 × 1 × 3,14 = 3,14 m²." },
      { type: "example", text: "Retrouver le diamètre : un cercle a une circonférence de 62,8 cm. Je fais l’opération inverse : 62,8 ÷ 3,14 = 20 cm. Le diamètre est 20 cm et le rayon 10 cm." },
      { type: "example", text: "Un jardin rond de rayon 10 m entoure un bassin rond de rayon 4 m. Aire totale : 10 × 10 × 3,14 = 314 m². Aire du bassin : 4 × 4 × 3,14 = 50,24 m². Aire plantée : 314 − 50,24 = 263,76 m²." },
      { type: "h", text: "6. Les erreurs fréquentes" },
      { type: "list", items: [
        "Prendre le diamètre à la place du rayon dans l’aire : divise-le d’abord par 2.",
        "Confondre r × r et r × 2 : pour r = 5, r × r = 25, mais 5 × 2 = 10.",
        "Oublier le diamètre dans le tour d’un demi-disque : il faut ajouter le côté droit à la moitié du cercle."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "Le tour : d × 3,14, en cm ou en m. La surface : r × r × 3,14, en cm² ou en m². Entre les deux, toujours se demander : rayon ou diamètre ?" },
      { type: "tip", text: "Entoure le mot « rayon » ou « diamètre » dans l’énoncé avant de calculer : ce petit geste te fera gagner des points !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Calcule la circonférence d’un cercle de diamètre 10 cm (π ≈ 3,14).", answer: 31.4, unit: "cm", explanation: "On donne le diamètre : circonférence = d × 3,14 = 10 × 3,14 = 31,4 cm." },
      { id: "q2", type: "number", prompt: "Calcule l’aire d’un disque de rayon 3 cm (π ≈ 3,14).", answer: 28.26, unit: "cm²", explanation: "Aire = r × r × 3,14 = 3 × 3 × 3,14 = 9 × 3,14 = 28,26 cm²." },
      { id: "q3", type: "qcm", prompt: "Un disque a un diamètre de 12 cm. Pour calculer son aire, on écrit :", choices: ["12 × 12 × 3,14", "12 × 3,14", "6 × 6 × 3,14", "6 × 2 × 3,14"], answer: 2, explanation: "L’aire utilise le rayon : 12 ÷ 2 = 6 cm. On calcule donc 6 × 6 × 3,14. L’écriture 12 × 3,14 donne la circonférence." },
      { id: "q4", type: "tf", prompt: "Vrai ou faux : si le rayon d’un cercle est 7 cm, sa circonférence est 7 × 3,14.", answer: false, explanation: "Faux. Il faut multiplier le diamètre par 3,14. Ici d = 2 × 7 = 14 cm, donc la circonférence est 14 × 3,14 = 43,96 cm." },
      { id: "q5", type: "number", prompt: "Un bassin rond a un rayon de 5 m. Quelle est son aire (π ≈ 3,14) ?", answer: 78.5, unit: "m²", explanation: "5 × 5 = 25, puis 25 × 3,14 = 78,5 m²." },
      { id: "q6", type: "number", prompt: "La circonférence d’un plat de Safi est 94,2 cm. Quel est son diamètre (π ≈ 3,14) ?", answer: 30, unit: "cm", explanation: "Circonférence = d × 3,14, donc d = 94,2 ÷ 3,14 = 30 cm. Vérification : 30 × 3,14 = 94,2." },
      { id: "q7", type: "qcm", prompt: "On double le rayon d’un disque : de 2 cm à 4 cm. Son aire est alors multipliée par :", choices: ["4", "2", "3,14"], answer: 0, explanation: "Aire pour r = 2 : 2 × 2 × 3,14 = 12,56 cm². Aire pour r = 4 : 4 × 4 × 3,14 = 50,24 cm². Et 50,24 ÷ 12,56 = 4." },
      { id: "q8", type: "number", prompt: "Mbarek fait 5 tours d’une piste ronde de diamètre 40 m. Quelle distance parcourt-il (π ≈ 3,14) ?", answer: 628, unit: "m", explanation: "Un tour : 40 × 3,14 = 125,6 m. Cinq tours : 125,6 × 5 = 628 m." },
      { id: "q9", type: "open", prompt: "Une fenêtre a la forme d’un demi-disque de diamètre 8 dm. Calcule son aire, puis son périmètre (π ≈ 3,14).", modelAnswer: "Rayon : 8 ÷ 2 = 4 dm. Aire du disque entier : 4 × 4 × 3,14 = 50,24 dm². Aire du demi-disque : 50,24 ÷ 2 = 25,12 dm². Tour du cercle entier : 8 × 3,14 = 25,12 dm ; moitié : 12,56 dm. Il faut ajouter le côté droit, qui est le diamètre : 12,56 + 8 = 20,56 dm. L’aire est 25,12 dm² et le périmètre 20,56 dm.", explanation: "Points importants : diviser le diamètre par 2 pour l’aire, prendre la moitié du disque et la moitié du cercle, ne pas oublier d’ajouter le côté droit de 8 dm. Le même nombre 25,12 apparaît deux fois, mais avec des unités et des sens différents." }
    ]
  },
  {
    id: "6AP-math-o21",
    levelId: "6AP",
    subjectId: "math",
    title: "La division euclidienne",
    lang: "fr",
    objectives: [
      "Poser et effectuer une division euclidienne",
      "Écrire et utiliser l’égalité : dividende = diviseur × quotient + reste",
      "Interpréter le quotient et le reste dans un problème"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "Dans une coopérative de Sidi Bennour, Khira range 47 pots de miel dans des cartons de 5 pots. Combien de cartons peut-elle remplir ? Restera-t-il des pots ? On ne coupe pas un pot en morceaux : on cherche un nombre entier de cartons et un reste. C’est une division euclidienne." },
      { type: "h", text: "1. Quotient et reste" },
      { type: "p", text: "Cherchons 47 dans la table de 5 : 5 × 9 = 45 et 5 × 10 = 50, qui dépasse 47. Khira remplit 9 cartons et il reste 47 − 45 = 2 pots. On écrit : 47 = 5 × 9 + 2. Le dividende est 47, le diviseur est 5, le quotient est 9 et le reste est 2." },
      { type: "rule", text: "Dividende = diviseur × quotient + reste, et le reste est toujours plus petit que le diviseur." },
      { type: "p", text: "Avec un diviseur de 5, les seuls restes possibles sont 0, 1, 2, 3 et 4. Si l’on trouvait 5 ou plus, on pourrait encore remplir un carton." },
      { type: "rule", text: "Si le reste est égal à 0, le dividende est un multiple du diviseur. Exemple : 156 = 12 × 13, donc 156 est un multiple de 12." },
      { type: "h", text: "2. Méthode pour poser la division" },
      { type: "list", items: [
        "J’estime le nombre de chiffres du quotient.",
        "Je prends, à gauche du dividende, assez de chiffres pour former un nombre au moins égal au diviseur.",
        "Je cherche combien de fois le diviseur y est contenu, je multiplie, puis je soustrais.",
        "J’abaisse le chiffre suivant et je recommence jusqu’au dernier chiffre.",
        "Je vérifie : reste plus petit que le diviseur, et égalité juste."
      ] },
      { type: "h", text: "3. Exemples résolus" },
      { type: "example", text: "1 359 ÷ 25. Dans 135, il y a 5 fois 25 (125), reste 10. J’abaisse 9 : 109. Dans 109, il y a 4 fois 25 (100), reste 9. Quotient 54, reste 9. Vérification : 25 × 54 + 9 = 1 350 + 9 = 1 359." },
      { type: "example", text: "3 645 ÷ 18 (un zéro au quotient). Dans 36, il y a 2 fois 18, reste 0. J’abaisse 4 : dans 4, il y a 0 fois 18, donc j’écris 0 au quotient. J’abaisse 5 : 45. Dans 45, il y a 2 fois 18 (36), reste 9. Quotient 202, reste 9. Vérification : 18 × 202 + 9 = 3 636 + 9 = 3 645." },
      { type: "example", text: "Retrouver le dividende : le diviseur est 12, le quotient 15 et le reste 7. Dividende = 12 × 15 + 7 = 180 + 7 = 187." },
      { type: "example", text: "Une école transporte 130 élèves dans des cars de 48 places. 130 = 48 × 2 + 34. Deux cars pleins ne suffisent pas : il reste 34 élèves. Il faut donc 2 + 1 = 3 cars." },
      { type: "h", text: "4. Les erreurs fréquentes" },
      { type: "list", items: [
        "Oublier le zéro au quotient : chaque chiffre abaissé donne un chiffre au quotient, même si c’est 0.",
        "Laisser un reste plus grand que le diviseur : augmente alors le quotient de 1.",
        "Donner le quotient sans relire la question : parfois il faut ajouter 1 (cars, boîtes pour tout ranger), parfois non (cartons pleins)."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "La division euclidienne donne un quotient entier et un reste. L’égalité « dividende = diviseur × quotient + reste » sert à vérifier et à retrouver un nombre manquant." },
      { type: "tip", text: "Écris la petite table du diviseur au brouillon avant de commencer (25, 50, 75, 100…) : la division devient bien plus facile !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Quel est le quotient de la division euclidienne de 85 par 6 ?", answer: 14, explanation: "6 × 14 = 84 et 6 × 15 = 90, qui dépasse 85. Le quotient est donc 14 et 85 = 6 × 14 + 1." },
      { id: "q2", type: "number", prompt: "Quel est le reste de la division euclidienne de 200 par 7 ?", answer: 4, explanation: "7 × 28 = 196 et 200 − 196 = 4. Le reste 4 est bien plus petit que 7." },
      { id: "q3", type: "qcm", prompt: "Quelle égalité correspond à la division euclidienne de 100 par 9 ?", choices: ["100 = 9 × 10 + 10", "100 = 9 × 12 − 8", "100 = 9 × 11 + 1"], answer: 2, explanation: "9 × 11 = 99 et il reste 1, plus petit que 9. Dans la première égalité, le reste 10 est plus grand que 9 ; dans la deuxième, on soustrait : ce n’est pas la forme attendue." },
      { id: "q4", type: "tf", prompt: "Vrai ou faux : dans une division euclidienne par 7, le reste peut être 7.", answer: false, explanation: "Faux. Le reste est toujours plus petit que le diviseur : ici 0, 1, 2, 3, 4, 5 ou 6. S’il restait 7, on augmenterait le quotient de 1." },
      { id: "q5", type: "number", prompt: "Pose la division euclidienne de 4 832 par 16. Quel est le quotient ?", answer: 302, explanation: "Dans 48, il y a 3 fois 16, reste 0. J’abaisse 3 : 0 fois 16, j’écris 0. J’abaisse 2 : dans 32, il y a 2 fois 16, reste 0. Quotient 302. Vérification : 16 × 302 = 4 832." },
      { id: "q6", type: "number", prompt: "Dans une division euclidienne, le diviseur est 23, le quotient 14 et le reste 9. Quel est le dividende ?", answer: 331, explanation: "Dividende = diviseur × quotient + reste = 23 × 14 + 9 = 322 + 9 = 331." },
      { id: "q7", type: "number", prompt: "Houssine doit ranger 250 œufs dans des plateaux de 30. Combien de plateaux lui faut-il pour ranger tous les œufs ?", answer: 9, explanation: "250 = 30 × 8 + 10. Il remplit 8 plateaux et il reste 10 œufs, qui demandent un plateau de plus : 8 + 1 = 9 plateaux." },
      { id: "q8", type: "qcm", prompt: "Nous sommes un lundi. Quel jour serons-nous dans 100 jours ?", choices: ["lundi", "mercredi", "jeudi", "dimanche"], answer: 1, explanation: "Une semaine dure 7 jours. 100 = 7 × 14 + 2 : après 14 semaines, on est encore lundi, puis on avance de 2 jours : mardi, mercredi." },
      { id: "q9", type: "open", prompt: "Une coopérative a 1 250 savons à l’huile d’argan. Elle les met dans des coffrets de 24. Chaque coffret plein est vendu 180 DH. Combien reste-t-il de savons ? Quelle somme reçoit-elle si elle vend tous les coffrets pleins ?", modelAnswer: "Je divise 1 250 par 24 : 24 × 52 = 1 248 et 1 250 − 1 248 = 2. Donc 1 250 = 24 × 52 + 2. La coopérative remplit 52 coffrets et il reste 2 savons. Somme reçue : 52 × 180 = 9 360 DH.", explanation: "On attend la division avec son égalité, le reste plus petit que 24, puis la multiplication du nombre de coffrets pleins par le prix. Ici on ne compte pas de coffret en plus, car seuls les coffrets pleins sont vendus." }
    ]
  },
  {
    id: "6AP-math-o22",
    levelId: "6AP",
    subjectId: "math",
    title: "Les unités de volume : multiples et sous-multiples du m³",
    lang: "fr",
    objectives: [
      "Connaître les unités de volume, du km³ au mm³",
      "Convertir des volumes avec le facteur 1 000",
      "Relier les unités de volume et les unités de capacité"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "Près de Guelmim, la famille de Salek fait remplir une citerne de 3 m³. Le camion affiche 3 000 litres. Est-ce la même quantité d’eau ? Pour répondre, il faut connaître les unités de volume et leur lien avec le litre." },
      { type: "h", text: "1. Le mètre cube et les autres unités" },
      { type: "p", text: "Le volume d’un objet est la place qu’il occupe dans l’espace. Un mètre cube (m³) est la place occupée par un cube de 1 m d’arête. Un dm³ est un cube de 10 cm d’arête, et un cm³ est un cube de 1 cm d’arête, à peu près comme un petit dé." },
      { type: "list", items: [
        "Multiples du m³, plus grands : dam³, hm³, km³.",
        "Sous-multiples du m³, plus petits : dm³, cm³, mm³.",
        "Dans l’ordre : km³, hm³, dam³, m³, dm³, cm³, mm³."
      ] },
      { type: "h", text: "2. Pourquoi 1 000 ?" },
      { type: "p", text: "Dans un cube de 1 m d’arête, on range 10 petits cubes de 1 dm sur la longueur, 10 sur la largeur et 10 sur la hauteur : 10 × 10 × 10 = 1 000 petits cubes. Donc 1 m³ = 1 000 dm³." },
      { type: "rule", text: "Chaque unité de volume vaut 1 000 fois l’unité juste plus petite : 1 m³ = 1 000 dm³ ; 1 dm³ = 1 000 cm³ ; 1 cm³ = 1 000 mm³. Donc 1 m³ = 1 000 000 cm³." },
      { type: "h", text: "3. Le lien avec les capacités" },
      { type: "rule", text: "1 dm³ = 1 L ; 1 m³ = 1 000 L ; 1 cm³ = 1 mL ; 1 hL = 100 L = 100 dm³." },
      { type: "h", text: "4. Méthode pour convertir" },
      { type: "list", items: [
        "Je me demande si je vais vers une unité plus petite ou plus grande.",
        "Vers une unité plus petite, je multiplie par 1 000 à chaque rang.",
        "Vers une unité plus grande, je divise par 1 000 à chaque rang.",
        "Dans un tableau, je réserve 3 colonnes à chaque unité de volume."
      ] },
      { type: "h", text: "5. Exemples résolus" },
      { type: "example", text: "Convertir 3 m³ en litres. 3 m³ = 3 × 1 000 = 3 000 dm³, et 1 dm³ = 1 L. Donc 3 m³ = 3 000 L : le camion et la citerne annoncent la même quantité." },
      { type: "example", text: "Convertir 2 450 cm³ en dm³. Je vais vers une unité plus grande, d’un seul rang : 2 450 ÷ 1 000 = 2,45 dm³. C’est aussi 2,45 L." },
      { type: "example", text: "Convertir 0,006 m³ en cm³. Il y a deux rangs : 0,006 × 1 000 = 6 dm³, puis 6 × 1 000 = 6 000 cm³." },
      { type: "example", text: "Un aquarium mesure 50 cm de long, 30 cm de large et 40 cm de haut. Volume : 50 × 30 × 40 = 60 000 cm³. En dm³ : 60 000 ÷ 1 000 = 60 dm³. Il contient donc 60 L quand il est plein." },
      { type: "h", text: "6. Les erreurs fréquentes" },
      { type: "list", items: [
        "Multiplier par 10, comme pour les longueurs, ou par 100, comme pour les aires : pour les volumes, c’est 1 000.",
        "Confondre 1 m³ et 1 L : un mètre cube contient 1 000 litres.",
        "Additionner des volumes dans des unités différentes : convertis d’abord tout dans la même unité."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "D’une unité de volume à la suivante, le facteur est 1 000. Les deux égalités à garder en tête sont 1 dm³ = 1 L et 1 m³ = 1 000 L." },
      { type: "tip", text: "Regarde le petit 3 dans m³ : il te rappelle les 3 zéros de 1 000 et les 3 colonnes du tableau !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Convertis 4 m³ en dm³.", answer: 4000, unit: "dm³", explanation: "Le dm³ est l’unité juste plus petite que le m³ : 4 × 1 000 = 4 000 dm³." },
      { id: "q2", type: "number", prompt: "Convertis 3 750 cm³ en dm³.", answer: 3.75, unit: "dm³", explanation: "On va vers une unité plus grande, d’un seul rang : 3 750 ÷ 1 000 = 3,75 dm³." },
      { id: "q3", type: "qcm", prompt: "1 dm³ correspond à :", choices: ["10 L", "1 mL", "100 L", "1 L"], answer: 3, explanation: "Un cube de 10 cm d’arête contient exactement 1 litre : 1 dm³ = 1 L. Le millilitre correspond au cm³." },
      { id: "q4", type: "tf", prompt: "Vrai ou faux : 1 m³ = 100 dm³.", answer: false, explanation: "Faux. Il y a 10 dm sur chaque arête : 10 × 10 × 10 = 1 000. Donc 1 m³ = 1 000 dm³. Le facteur 100 est celui des aires." },
      { id: "q5", type: "number", prompt: "Un réservoir a un volume de 2,5 m³. Combien de litres peut-il contenir ?", answer: 2500, unit: "L", explanation: "1 m³ = 1 000 L, donc 2,5 × 1 000 = 2 500 L." },
      { id: "q6", type: "qcm", prompt: "Quel est le plus grand volume ?", choices: ["0,5 m³", "450 dm³", "40 000 cm³"], answer: 0, explanation: "Je convertis tout en dm³ : 0,5 m³ = 500 dm³ ; 450 dm³ ; 40 000 cm³ = 40 dm³. Le plus grand est 500 dm³, donc 0,5 m³." },
      { id: "q7", type: "number", prompt: "Calcule en dm³ : 1,2 m³ + 300 dm³.", answer: 1500, unit: "dm³", explanation: "Je convertis d’abord : 1,2 m³ = 1 200 dm³. Puis j’additionne : 1 200 + 300 = 1 500 dm³." },
      { id: "q8", type: "number", prompt: "Combien de flacons de 50 cm³ peut-on remplir avec 2 L d’eau de rose de Kelâat M’Gouna ?", answer: 40, unit: "flacons", explanation: "2 L = 2 dm³ = 2 000 cm³. Nombre de flacons : 2 000 ÷ 50 = 40." },
      { id: "q9", type: "open", prompt: "Une citerne en forme de pavé droit mesure 2 m de long, 1,5 m de large et 1 m de haut. Elle est pleine. La famille utilise 250 L par jour. Combien de jours l’eau va-t-elle durer ?", modelAnswer: "Volume : 2 × 1,5 × 1 = 3 m³. En litres : 3 × 1 000 = 3 000 L. Nombre de jours : 3 000 ÷ 250 = 12. L’eau va durer 12 jours.", explanation: "Trois étapes : calculer le volume en m³, le convertir en litres (1 m³ = 1 000 L), puis diviser par la consommation d’un jour. On ne peut diviser qu’avec la même unité, ici le litre." }
    ]
  },
  {
    id: "6AP-math-o23",
    levelId: "6AP",
    subjectId: "math",
    title: "Organiser et traiter des données (2) et (3)",
    lang: "fr",
    objectives: [
      "Ranger des données dans un tableau d’effectifs",
      "Calculer une moyenne et un pourcentage",
      "Lire et préparer un graphique en ligne ou un diagramme circulaire"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "Hanae demande à 40 élèves de son école, à Berkane, comment ils viennent en classe. Elle obtient une longue liste de réponses, difficile à lire. Elle va donc compter, ranger dans un tableau, puis dessiner un diagramme. C’est cela, traiter des données." },
      { type: "h", text: "1. Le tableau d’effectifs" },
      { type: "p", text: "L’effectif d’une réponse est le nombre de fois où elle apparaît. Résultats de Hanae : à pied 20, en car 10, à vélo 4, en voiture 6. L’effectif total est 20 + 10 + 4 + 6 = 40. On vérifie toujours que le total est égal au nombre de personnes interrogées." },
      { type: "h", text: "2. Les pourcentages" },
      { type: "rule", text: "Pourcentage = effectif ÷ effectif total × 100. La somme de tous les pourcentages est 100 %." },
      { type: "example", text: "À pied : 20 ÷ 40 × 100 = 50 %. En car : 10 ÷ 40 × 100 = 25 %. À vélo : 4 ÷ 40 × 100 = 10 %. En voiture : 6 ÷ 40 × 100 = 15 %. Vérification : 50 + 25 + 10 + 15 = 100 %." },
      { type: "h", text: "3. Le diagramme circulaire" },
      { type: "p", text: "Le disque entier représente toutes les réponses : 100 %, soit un tour complet de 360°. Chaque réponse reçoit un secteur, comme une part de tarte." },
      { type: "rule", text: "Angle d’un secteur = effectif ÷ effectif total × 360. Pour 1 %, l’angle est 3,6°." },
      { type: "example", text: "Angles pour l’enquête de Hanae. À pied : 20 ÷ 40 × 360 = 180°. En car : 90°. À vélo : 4 ÷ 40 × 360 = 36°. En voiture : 6 ÷ 40 × 360 = 54°. Vérification : 180 + 90 + 36 + 54 = 360°." },
      { type: "h", text: "4. Le graphique en ligne" },
      { type: "p", text: "Pour montrer un changement dans le temps, on place des points et on les relie. Le temps se lit sur l’axe horizontal et la quantité sur l’axe vertical. Si la ligne monte, la quantité augmente ; si elle descend, la quantité diminue ; si elle est horizontale, rien ne change." },
      { type: "h", text: "5. La moyenne" },
      { type: "rule", text: "Moyenne = somme de toutes les valeurs ÷ nombre de valeurs." },
      { type: "example", text: "Températures relevées à midi à Ifrane pendant 4 jours : 10 °C, 14 °C, 12 °C et 16 °C. Somme : 10 + 14 + 12 + 16 = 52. Moyenne : 52 ÷ 4 = 13 °C." },
      { type: "example", text: "Avec des effectifs : dans une classe de 20 élèves, 4 ont eu 5, 10 ont eu 7 et 6 ont eu 9. Somme des notes : 4 × 5 + 10 × 7 + 6 × 9 = 20 + 70 + 54 = 144. Moyenne : 144 ÷ 20 = 7,2." },
      { type: "h", text: "6. Méthode et erreurs fréquentes" },
      { type: "list", items: [
        "Je lis le titre, les axes, la légende et la graduation avant de répondre.",
        "Je calcule l’effectif total, puis les pourcentages, les angles ou la moyenne.",
        "Je vérifie les totaux : 100 % ou 360°.",
        "Attention : une valeur égale à 0 compte dans la moyenne. Pour 0, 6 et 9, on divise par 3.",
        "Attention : dans un tableau d’effectifs, on multiplie chaque note par son effectif avant d’additionner."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "Le tableau range les données, le diagramme circulaire montre une répartition, le graphique en ligne montre une évolution et la moyenne donne une valeur qui résume l’ensemble. La moyenne est toujours comprise entre la plus petite et la plus grande valeur." },
      { type: "tip", text: "Avant de répondre, prends dix secondes pour lire le titre et la graduation du graphique : ils te disent presque tout !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Calcule la moyenne de 12, 15 et 18.", answer: 15, explanation: "Somme : 12 + 15 + 18 = 45. Il y a 3 valeurs : 45 ÷ 3 = 15." },
      { id: "q2", type: "qcm", prompt: "Pour montrer l’évolution de la température pendant une semaine, le plus adapté est :", choices: ["un diagramme circulaire", "un graphique en ligne", "une liste en désordre"], answer: 1, explanation: "Une évolution dans le temps se voit bien avec un graphique en ligne : la ligne monte ou descend. Le diagramme circulaire montre la répartition d’un total." },
      { id: "q3", type: "number", prompt: "Dans une classe de 40 élèves, 14 pratiquent un sport. Quel pourcentage cela représente-t-il ?", answer: 35, unit: "%", explanation: "14 ÷ 40 = 0,35, puis 0,35 × 100 = 35 %." },
      { id: "q4", type: "tf", prompt: "Vrai ou faux : la moyenne de 6, 8 et 10 peut être égale à 11.", answer: false, explanation: "Faux. La moyenne est toujours entre la plus petite et la plus grande valeur, ici entre 6 et 10. Le calcul donne (6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8." },
      { id: "q5", type: "number", prompt: "Dans un diagramme circulaire, quel angle (en degrés) représente 20 % ?", answer: 72, unit: "°", explanation: "Le disque entier mesure 360°. 20 % de 360 : 360 × 20 ÷ 100 = 72°." },
      { id: "q6", type: "qcm", prompt: "Un secteur de 90° dans un diagramme circulaire représente :", choices: ["90 %", "50 %", "25 %", "9 %"], answer: 2, explanation: "90 ÷ 360 = 1/4. Le quart du disque représente 100 ÷ 4 = 25 %." },
      { id: "q7", type: "number", prompt: "Jilali note les visiteurs d’un musée : lundi 30, mardi 45, mercredi 45, jeudi 60. De combien le nombre de visiteurs a-t-il augmenté entre lundi et jeudi ?", answer: 30, unit: "visiteurs", explanation: "On compare le jeudi et le lundi : 60 − 30 = 30 visiteurs de plus. Entre mardi et mercredi, la ligne du graphique serait horizontale." },
      { id: "q8", type: "number", prompt: "La moyenne de quatre notes est 8. Trois des notes sont 7, 6 et 10. Quelle est la quatrième ?", answer: 9, explanation: "Somme des quatre notes : 8 × 4 = 32. Somme des trois notes connues : 7 + 6 + 10 = 23. Quatrième note : 32 − 23 = 9." },
      { id: "q9", type: "open", prompt: "Dans une coopérative, 60 clients ont choisi un produit : 30 l’huile d’olive, 18 le miel et 12 les amandes. Calcule le pourcentage et l’angle du secteur de chaque produit dans un diagramme circulaire.", modelAnswer: "Total : 30 + 18 + 12 = 60. Huile d’olive : 30 ÷ 60 = 50 %, angle 180°. Miel : 18 ÷ 60 = 30 %, angle 30 × 3,6 = 108°. Amandes : 12 ÷ 60 = 20 %, angle 20 × 3,6 = 72°. Vérification : 50 + 30 + 20 = 100 % et 180 + 108 + 72 = 360°.", explanation: "On divise chaque effectif par le total 60, puis on multiplie par 100 pour le pourcentage et par 360 pour l’angle. Les deux vérifications (100 % et 360°) font partie d’un travail complet." }
    ]
  },
  {
    id: "6AP-math-o24",
    levelId: "6AP",
    subjectId: "math",
    title: "La division : quotient décimal exact et quotient approché",
    lang: "fr",
    objectives: [
      "Continuer une division après la virgule pour trouver un quotient décimal exact",
      "Donner un quotient approché par défaut ou par excès, à l’unité, au dixième ou au centième",
      "Diviser par un nombre décimal"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "Quatre amis de Tinghir achètent ensemble un ballon à 70 DH. Chacun doit payer la même somme. 70 = 4 × 17 + 2 : avec 17 DH chacun, il manque encore 2 DH. On peut partager aussi ces 2 DH en continuant la division après la virgule." },
      { type: "h", text: "1. Le quotient décimal exact" },
      { type: "p", text: "Après le dernier chiffre de la partie entière, on met une virgule au quotient et on abaisse un zéro. 2 unités deviennent 20 dixièmes : 20 ÷ 4 = 5 dixièmes, reste 0. Donc 70 ÷ 4 = 17,5. Chaque ami paie 17,50 DH." },
      { type: "rule", text: "Quand la division se termine avec un reste égal à 0, le quotient est exact. On vérifie : diviseur × quotient = dividende." },
      { type: "example", text: "17 ÷ 8. Dans 17, il y a 2 fois 8, reste 1. Virgule. 10 ÷ 8 : 1, reste 2. 20 ÷ 8 : 2, reste 4. 40 ÷ 8 : 5, reste 0. Donc 17 ÷ 8 = 2,125 exactement. Vérification : 8 × 2,125 = 17." },
      { type: "h", text: "2. Le quotient approché" },
      { type: "p", text: "Pour 10 ÷ 3, le reste est toujours 1 et on écrit toujours 3 : 3,333… La division ne s’arrête jamais. On choisit alors une précision." },
      { type: "rule", text: "Quotient approché par défaut : on coupe au rang demandé. Quotient approché par excès : on ajoute 1 au dernier chiffre gardé. Le vrai quotient est entre les deux." },
      { type: "example", text: "22 ÷ 7 = 3,142… À l’unité près : 3 par défaut, 4 par excès. Au dixième près : 3,1 par défaut, 3,2 par excès. Au centième près : 3,14 par défaut, 3,15 par excès." },
      { type: "p", text: "Pour arrondir, on prend la valeur la plus proche : on regarde le chiffre suivant. S’il vaut 0, 1, 2, 3 ou 4, on garde la valeur par défaut ; s’il vaut 5, 6, 7, 8 ou 9, on prend la valeur par excès. Ainsi, 3,142… arrondi au centième donne 3,14." },
      { type: "h", text: "3. Diviser par un nombre décimal" },
      { type: "rule", text: "On multiplie le dividende et le diviseur par 10, 100 ou 1 000 pour que le diviseur devienne entier. Le quotient ne change pas." },
      { type: "example", text: "4,5 ÷ 1,2. Je multiplie les deux nombres par 10 : 45 ÷ 12. Dans 45, il y a 3 fois 12, reste 9. Virgule. 90 ÷ 12 : 7, reste 6. 60 ÷ 12 : 5, reste 0. Donc 4,5 ÷ 1,2 = 3,75." },
      { type: "h", text: "4. Méthode" },
      { type: "list", items: [
        "Je rends le diviseur entier si besoin.",
        "Je divise la partie entière, puis je place la virgule au quotient avant d’abaisser le premier chiffre décimal ou le premier zéro.",
        "Je continue jusqu’au reste 0 ou jusqu’au rang demandé.",
        "J’écris si le quotient est exact, par défaut ou par excès, puis je vérifie par une multiplication."
      ] },
      { type: "h", text: "5. Un problème" },
      { type: "example", text: "On partage 100 DH entre 7 enfants. 100 ÷ 7 = 14,285… On ne peut pas donner plus que 100 DH, donc on prend la valeur par défaut au centime : 14,28 DH chacun. On distribue 14,28 × 7 = 99,96 DH et il reste 0,04 DH." },
      { type: "h", text: "6. Les erreurs fréquentes" },
      { type: "list", items: [
        "Écrire 10 ÷ 3 = 3,33 avec le signe = : 3,33 est une valeur approchée, on écrit 10 ÷ 3 ≈ 3,33.",
        "Oublier le zéro du quotient : 3 ÷ 8 commence par 0, puis 0,375.",
        "Multiplier seulement le diviseur par 10 : il faut multiplier les deux nombres."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "Reste 0 : quotient exact. Division sans fin : quotient approché, par défaut en coupant, par excès en ajoutant 1 au dernier rang gardé." },
      { type: "tip", text: "Une petite multiplication suffit pour vérifier ton quotient : tu peux être fier de ta précision !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Calcule le quotient exact de 9 ÷ 4.", answer: 2.25, explanation: "Dans 9, il y a 2 fois 4, reste 1. Virgule : 10 ÷ 4 : 2, reste 2 ; 20 ÷ 4 : 5, reste 0. Le quotient est 2,25. Vérification : 2,25 × 4 = 9." },
      { id: "q2", type: "number", prompt: "Calcule le quotient exact de 3 ÷ 8.", answer: 0.375, explanation: "3 est plus petit que 8 : on écrit 0 puis la virgule. 30 ÷ 8 : 3, reste 6 ; 60 ÷ 8 : 7, reste 4 ; 40 ÷ 8 : 5, reste 0. Le quotient est 0,375." },
      { id: "q3", type: "qcm", prompt: "Quel est le quotient de 2 ÷ 3 au centième près par défaut ?", choices: ["0,67", "0,6", "0,66", "0,70"], answer: 2, explanation: "2 ÷ 3 = 0,666… Par défaut, on coupe après le deuxième chiffre décimal : 0,66. La valeur 0,67 est la valeur par excès." },
      { id: "q4", type: "number", prompt: "Quel est le quotient de 25 ÷ 6 au dixième près par excès ?", answer: 4.2, explanation: "25 ÷ 6 = 4,16… Au dixième par défaut : 4,1. Par excès, on ajoute 1 dixième : 4,2." },
      { id: "q5", type: "tf", prompt: "Vrai ou faux : le quotient de 1 ÷ 3 est un nombre décimal exact.", answer: false, explanation: "Faux. Le reste est toujours 1, donc on écrit 0,333… sans fin. On ne peut donner qu’une valeur approchée, par exemple 0,33." },
      { id: "q6", type: "number", prompt: "Calcule 7,2 ÷ 0,6.", answer: 12, explanation: "On multiplie les deux nombres par 10 : 72 ÷ 6 = 12. Vérification : 0,6 × 12 = 7,2." },
      { id: "q7", type: "number", prompt: "Badra coupe un ruban de 15,6 m en 8 morceaux égaux. Quelle est la longueur d’un morceau, en mètres ?", answer: 1.95, unit: "m", explanation: "15 ÷ 8 : 1, reste 7. Virgule, j’abaisse 6 : 76 ÷ 8 : 9, reste 4. J’abaisse un zéro : 40 ÷ 8 = 5, reste 0. Un morceau mesure 1,95 m. Vérification : 8 × 1,95 = 15,6." },
      { id: "q8", type: "qcm", prompt: "50 ÷ 7 = 7,142… Quel encadrement est juste ?", choices: ["7,14 < 50 ÷ 7 < 7,15", "7,15 < 50 ÷ 7 < 7,16", "7,2 < 50 ÷ 7 < 7,3"], answer: 0, explanation: "Au centième, la valeur par défaut est 7,14 et la valeur par excès est 7,15. Le quotient exact se trouve entre les deux." },
      { id: "q9", type: "open", prompt: "Un sac de 2,5 kg d’amandes de Tafraout coûte 212,50 DH. Calcule le prix d’un kilo. Combien de kilos entiers peut-on acheter avec 300 DH ?", modelAnswer: "Prix d’un kilo : 212,50 ÷ 2,5 = 2 125 ÷ 25 = 85 DH. Avec 300 DH : 300 ÷ 85 = 3,52… On prend la valeur par défaut à l’unité : 3 kg. Vérification : 3 × 85 = 255 DH, et 4 × 85 = 340 DH dépasse 300 DH.", explanation: "Il faut diviser le prix par la masse en rendant le diviseur entier (on multiplie les deux nombres par 10). Pour la deuxième question, on choisit la valeur par défaut, car on ne peut pas dépenser plus que 300 DH." }
    ]
  },
  {
    id: "6AP-math-o25",
    levelId: "6AP",
    subjectId: "math",
    title: "Les fractions : les quatre opérations",
    lang: "fr",
    objectives: [
      "Additionner et soustraire des fractions en les mettant au même dénominateur",
      "Multiplier et diviser des fractions",
      "Choisir la bonne opération dans un problème"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "Dans la Chaouia, Maati sème du blé sur 2/5 de son champ et de l’orge sur 1/3. Il garde le reste pour les légumes. Quelle fraction du champ reste-t-il ? On ne peut pas additionner directement des cinquièmes et des tiers : il faut des parts de même taille." },
      { type: "h", text: "1. L’addition et la soustraction" },
      { type: "rule", text: "Pour additionner ou soustraire des fractions, on les met au même dénominateur. Ensuite, on additionne ou on soustrait les numérateurs et on garde le dénominateur." },
      { type: "example", text: "1/2 + 1/3. Un dénominateur commun est 6. 1/2 = 3/6 et 1/3 = 2/6. Donc 1/2 + 1/3 = 3/6 + 2/6 = 5/6." },
      { type: "example", text: "5/6 − 3/8. Un multiple commun de 6 et 8 est 24. 5/6 = 20/24 et 3/8 = 9/24. Donc 5/6 − 3/8 = 11/24." },
      { type: "p", text: "Avec un nombre entier, on écrit l’entier sous forme de fraction : 1 = 4/4, 2 = 8/4. Ainsi, 2 − 3/4 = 8/4 − 3/4 = 5/4." },
      { type: "h", text: "2. La multiplication" },
      { type: "p", text: "Prendre la moitié d’un tiers, c’est partager chaque tiers en deux : on obtient un sixième. On écrit 1/2 × 1/3 = 1/6. Le petit mot « de » annonce souvent une multiplication." },
      { type: "rule", text: "Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux. Pas besoin du même dénominateur." },
      { type: "example", text: "2/3 × 3/5 = (2 × 3)/(3 × 5) = 6/15. On simplifie par 3 : 2/5." },
      { type: "h", text: "3. La division" },
      { type: "p", text: "L’inverse de 2/3 est 3/2 : on échange le numérateur et le dénominateur. L’inverse de 4 est 1/4." },
      { type: "rule", text: "Pour diviser par une fraction, on multiplie par son inverse. Exemple : 3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2." },
      { type: "example", text: "Combien de verres de 1/8 L remplit-on avec 3/4 L de lait ? 3/4 ÷ 1/8 = 3/4 × 8/1 = 24/4 = 6. On remplit 6 verres." },
      { type: "h", text: "4. Le problème de Maati" },
      { type: "example", text: "Blé et orge : 2/5 + 1/3 = 6/15 + 5/15 = 11/15. Reste : 15/15 − 11/15 = 4/15. Si le champ mesure 3 000 m², les légumes occupent 3 000 × 4/15 = 12 000 ÷ 15 = 800 m²." },
      { type: "h", text: "5. Méthode et erreurs fréquentes" },
      { type: "list", items: [
        "Je repère l’opération. Pour + et −, je cherche un dénominateur commun ; pour ×, je multiplie directement ; pour ÷, j’utilise l’inverse de la deuxième fraction.",
        "Je calcule, puis je simplifie.",
        "À éviter : 1/2 + 1/3 = 2/5. C’est impossible, car 2/5 est plus petit que 1/2 !",
        "À éviter : retourner la première fraction dans une division. On retourne seulement la deuxième.",
        "Dans un calcul avec + et ×, la multiplication se fait d’abord : 1/2 + 2/3 × 3/4 = 1/2 + 6/12 = 1/2 + 1/2 = 1."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "Addition et soustraction : même dénominateur. Multiplication : numérateurs ensemble, dénominateurs ensemble. Division : multiplier par l’inverse. À la fin, on simplifie." },
      { type: "tip", text: "Compare ton résultat avec 1/2 ou avec 1 : en un coup d’œil, tu sauras s’il est possible. Tu avances très bien !" }
    ],
    exercises: [
      { id: "q1", type: "qcm", prompt: "2/5 + 1/5 = ?", choices: ["3/10", "3/5", "2/25"], answer: 1, explanation: "Les dénominateurs sont égaux : on additionne les numérateurs, 2 + 1 = 3, et on garde 5. Résultat : 3/5." },
      { id: "q2", type: "text", prompt: "Calcule 3/4 − 1/8 (écris le résultat sous la forme a/b).", accept: ["5/8", "5 / 8", "10/16", "0,625", "cinq huitièmes"], explanation: "Dénominateur commun : 8. 3/4 = 6/8. Donc 6/8 − 1/8 = 5/8." },
      { id: "q3", type: "text", prompt: "Calcule 2/3 × 4/5 (écris le résultat sous la forme a/b).", accept: ["8/15", "8 / 15", "huit quinzièmes"], explanation: "On multiplie les numérateurs et les dénominateurs : (2 × 4)/(3 × 5) = 8/15. Cette fraction ne se simplifie pas." },
      { id: "q4", type: "number", prompt: "Calcule 3/4 ÷ 3/8 (le résultat est un nombre entier).", answer: 2, explanation: "On multiplie par l’inverse de 3/8 : 3/4 × 8/3 = 24/12 = 2. Il y a bien 2 fois 3/8 dans 6/8." },
      { id: "q5", type: "qcm", prompt: "L’inverse de 5/7 est :", choices: ["5/7", "2/7", "1/5", "7/5"], answer: 3, explanation: "On échange le numérateur et le dénominateur : 7/5. Vérification : 5/7 × 7/5 = 35/35 = 1." },
      { id: "q6", type: "tf", prompt: "Vrai ou faux : 1/4 + 1/6 = 2/10.", answer: false, explanation: "Faux. On n’additionne pas les dénominateurs. 1/4 = 3/12 et 1/6 = 2/12, donc la somme est 5/12." },
      { id: "q7", type: "text", prompt: "Fadma lit 1/4 d’un livre samedi et 3/8 dimanche. Quelle fraction du livre lui reste-t-il à lire ?", accept: ["3/8", "3 / 8", "6/16", "0,375", "trois huitièmes"], explanation: "Partie lue : 1/4 + 3/8 = 2/8 + 3/8 = 5/8. Reste : 8/8 − 5/8 = 3/8." },
      { id: "q8", type: "number", prompt: "Combien de bouteilles de 3/4 L peut-on remplir avec 12 L d’huile d’olive ?", answer: 16, unit: "bouteilles", explanation: "12 ÷ 3/4 = 12 × 4/3 = 48/3 = 16 bouteilles. Vérification : 16 × 3/4 = 48/4 = 12 L." },
      { id: "q9", type: "open", prompt: "Jouda a 240 DH. Elle dépense 1/3 de cette somme pour un livre, puis 1/4 de ce qui reste pour un cadeau. Combien lui reste-t-il à la fin ?", modelAnswer: "Livre : 240 × 1/3 = 80 DH. Il reste 240 − 80 = 160 DH. Cadeau : 160 × 1/4 = 40 DH. Il reste à la fin 160 − 40 = 120 DH.", explanation: "Le deuxième calcul se fait sur le reste (160 DH) et non sur 240 DH. On peut vérifier avec les fractions : 2/3 × 3/4 = 6/12 = 1/2, et la moitié de 240 est bien 120." }
    ]
  },
  {
    id: "6AP-math-5",
    levelId: "6AP",
    subjectId: "math",
    title: "La vitesse moyenne",
    lang: "fr",
    objectives: [
      "Comprendre ce qu’est une vitesse moyenne",
      "Calculer une vitesse, une distance ou une durée",
      "Convertir les durées avant de calculer"
    ],
    lesson: [
      { type: "h", text: "Une situation" },
      { type: "p", text: "Un autocar part d’Errachidia à 8 h 15 min et arrive à 10 h 45 min après 200 km de route. Pendant le voyage, il a ralenti dans les virages et accéléré sur les lignes droites. Comment décrire tout le trajet avec un seul nombre ? On calcule sa vitesse moyenne." },
      { type: "h", text: "1. Ce que veut dire la vitesse moyenne" },
      { type: "p", text: "Une vitesse moyenne de 80 km/h signifie : si le véhicule roulait toujours à la même allure, il ferait 80 km en chaque heure. En 2 heures, il ferait 160 km ; en une demi-heure, 40 km. La distance est proportionnelle à la durée." },
      { type: "h", text: "2. Les trois formules" },
      { type: "rule", text: "Vitesse = distance ÷ durée." },
      { type: "rule", text: "Distance = vitesse × durée. Durée = distance ÷ vitesse." },
      { type: "p", text: "Les unités doivent aller ensemble : des kilomètres et des heures donnent des km/h ; des mètres et des minutes donnent des m/min." },
      { type: "h", text: "3. Convertir les durées" },
      { type: "list", items: [
        "1 h = 60 min, donc pour passer des minutes aux heures, on divise par 60.",
        "15 min = 0,25 h ; 30 min = 0,5 h ; 45 min = 0,75 h.",
        "6 min = 0,1 h, donc 12 min = 0,2 h.",
        "Exemple : 2 h 15 min = 2,25 h."
      ] },
      { type: "h", text: "4. Méthode" },
      { type: "list", items: [
        "J’écris ce que je connais : distance, durée, vitesse.",
        "Je calcule la durée si l’énoncé donne deux heures (départ et arrivée).",
        "Je convertis la durée en heures décimales.",
        "J’applique la formule et j’écris l’unité."
      ] },
      { type: "h", text: "5. Exemples résolus" },
      { type: "example", text: "L’autocar. Durée : de 8 h 15 min à 10 h 45 min, il y a 2 h 30 min, soit 2,5 h. Vitesse moyenne : 200 ÷ 2,5 = 80 km/h." },
      { type: "example", text: "Anir roule à vélo à 18 km/h pendant 1 h 30 min. Durée : 1,5 h. Distance : 18 × 1,5 = 27 km." },
      { type: "example", text: "Une camionnette doit parcourir 150 km à 60 km/h. Durée : 150 ÷ 60 = 2,5 h, soit 2 h 30 min, car 0,5 h = 30 min." },
      { type: "example", text: "Aller et retour : un taxi fait 60 km à 60 km/h, puis revient par la même route à 30 km/h. Aller : 60 ÷ 60 = 1 h. Retour : 60 ÷ 30 = 2 h. En tout : 120 km en 3 h, donc 120 ÷ 3 = 40 km/h. Ce n’est pas 45 : on ne fait pas la moyenne des deux vitesses." },
      { type: "h", text: "6. Les erreurs fréquentes" },
      { type: "list", items: [
        "Écrire 1 h 30 min = 1,30 h : la bonne écriture est 1,5 h, car 30 min est la moitié de 60.",
        "Lire 2,25 h comme 2 h 25 min : 0,25 h est un quart d’heure, donc 2 h 15 min.",
        "Mélanger les unités : convertis avant de calculer."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "La vitesse moyenne est la distance totale divisée par la durée totale. Avec deux des trois grandeurs, on retrouve toujours la troisième." },
      { type: "tip", text: "Lis « km/h » comme « kilomètres par heure » : le mot « par » te souffle la formule, distance divisée par durée !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Une voiture parcourt 270 km en 3 h. Quelle est sa vitesse moyenne ?", answer: 90, unit: "km/h", explanation: "Vitesse = distance ÷ durée = 270 ÷ 3 = 90 km/h." },
      { id: "q2", type: "number", prompt: "Une moto roule à 60 km/h pendant 4 h. Quelle distance parcourt-elle ?", answer: 240, unit: "km", explanation: "Distance = vitesse × durée = 60 × 4 = 240 km." },
      { id: "q3", type: "number", prompt: "Un car roule à 80 km/h. Combien d’heures lui faut-il pour parcourir 400 km ?", answer: 5, unit: "h", explanation: "Durée = distance ÷ vitesse = 400 ÷ 80 = 5 h." },
      { id: "q4", type: "qcm", prompt: "2 h 45 min est égal à :", choices: ["2,45 h", "2,75 h", "2,5 h", "245 h"], answer: 1, explanation: "45 min = 45 ÷ 60 = 0,75 h. Donc 2 h 45 min = 2,75 h. Il ne faut pas écrire 2,45 h, car une heure compte 60 minutes et non 100." },
      { id: "q5", type: "qcm", prompt: "Ourida marche 6 km en 1 h 30 min. Sa vitesse moyenne est :", choices: ["9 km/h", "6 km/h", "4 km/h"], answer: 2, explanation: "1 h 30 min = 1,5 h. Vitesse : 6 ÷ 1,5 = 60 ÷ 15 = 4 km/h." },
      { id: "q6", type: "tf", prompt: "Vrai ou faux : à 100 km/h, on parcourt 25 km en un quart d’heure.", answer: true, explanation: "Vrai. Un quart d’heure = 0,25 h et 100 × 0,25 = 25 km." },
      { id: "q7", type: "number", prompt: "Un train part à 9 h 20 min et arrive à 11 h 50 min. Il a parcouru 300 km. Quelle est sa vitesse moyenne ?", answer: 120, unit: "km/h", explanation: "Durée : de 9 h 20 min à 11 h 50 min, il y a 2 h 30 min = 2,5 h. Vitesse : 300 ÷ 2,5 = 120 km/h." },
      { id: "q8", type: "number", prompt: "Brahim court 1 800 m en 10 min. Quelle est sa vitesse moyenne en km/h ?", answer: 10.8, unit: "km/h", explanation: "En une heure, il y a 6 fois 10 min. À la même allure, il courrait 1 800 × 6 = 10 800 m = 10,8 km en une heure : 10,8 km/h." },
      { id: "q9", type: "open", prompt: "Un camion part à 7 h 30 min pour livrer des dattes à 210 km. Il roule à 70 km/h et s’arrête 20 min en route. À quelle heure arrive-t-il ?", modelAnswer: "Durée de conduite : 210 ÷ 70 = 3 h. Avec l’arrêt : 3 h 20 min. Heure d’arrivée : 7 h 30 min + 3 h 20 min = 10 h 50 min. Le camion arrive à 10 h 50 min.", explanation: "On calcule la durée avec distance ÷ vitesse, on ajoute l’arrêt, puis on ajoute la durée totale à l’heure de départ. Ici, 70 km/h est la vitesse pendant la conduite, l’arrêt compte à part." }
    ]
  },
  {
    id: "6AP-math-6",
    levelId: "6AP",
    subjectId: "math",
    title: "Préparer l’examen provincial de mathématiques",
    lang: "fr",
    objectives: [
      "Réviser les notions clés : calcul, géométrie, mesures, proportionnalité",
      "Suivre une méthode sûre pour résoudre un problème",
      "Organiser son temps et vérifier ses réponses"
    ],
    lesson: [
      { type: "h", text: "Avant de commencer" },
      { type: "p", text: "Sultana et Moha préparent l’examen de fin de primaire à Smara. Sultana relit tout son cahier en une soirée. Moha fait chaque jour deux exercices et corrige ce qu’il doit revoir. La méthode de Moha est plus efficace : on apprend les maths en cherchant, un peu chaque jour." },
      { type: "h", text: "1. Ce qu’il faut revoir" },
      { type: "list", items: [
        "Calcul : les quatre opérations sur les entiers, les décimaux et les fractions.",
        "Proportionnalité : pourcentages, échelles, vitesse moyenne.",
        "Géométrie : angles, triangles, quadrilatères, cercle, symétrie.",
        "Mesures : longueurs, masses, aires, volumes, capacités, durées.",
        "Données : lire un tableau ou un graphique, calculer une moyenne."
      ] },
      { type: "h", text: "2. Le calcul" },
      { type: "rule", text: "Ordre des opérations : d’abord les parenthèses, puis les multiplications et les divisions, enfin les additions et les soustractions." },
      { type: "example", text: "45 − 5 × (3 + 4). Parenthèses : 3 + 4 = 7. Multiplication : 5 × 7 = 35. Soustraction : 45 − 35 = 10." },
      { type: "h", text: "3. Les formules à connaître" },
      { type: "rule", text: "Aire du rectangle = longueur × largeur. Aire du triangle = base × hauteur ÷ 2. Aire du disque = r × r × 3,14. Circonférence = d × 3,14. Volume du pavé droit = longueur × largeur × hauteur." },
      { type: "rule", text: "Prendre t % d’un nombre, c’est le multiplier par t puis diviser par 100. Vitesse = distance ÷ durée. Échelle 1/1 000 : 1 cm sur le plan représente 1 000 cm en réalité, soit 10 m." },
      { type: "h", text: "4. Méthode pour un problème" },
      { type: "list", items: [
        "Je lis l’énoncé deux fois et je souligne les données utiles.",
        "Je dis avec mes mots ce qu’on cherche.",
        "Je cherche les étapes : ai-je besoin d’un résultat intermédiaire ?",
        "Je mets tout dans la même unité, puis je calcule.",
        "J’écris une phrase avec l’unité et je me demande si le résultat est possible."
      ] },
      { type: "h", text: "5. Exemples résolus" },
      { type: "example", text: "Pourcentage. Un cartable à 150 DH est soldé à −20 %. Remise : 150 × 20 ÷ 100 = 30 DH. Prix à payer : 150 − 30 = 120 DH." },
      { type: "example", text: "Échelle. Sur une carte au 1/200 000, deux villages sont séparés de 7 cm. Distance réelle : 7 × 200 000 = 1 400 000 cm = 14 000 m = 14 km." },
      { type: "example", text: "Problème à étapes. Un terrain rectangulaire de 40 m sur 25 m contient un bassin carré de 10 m de côté. Le reste est semé de gazon à 12 DH le m². Aire du terrain : 40 × 25 = 1 000 m². Aire du bassin : 10 × 10 = 100 m². Gazon : 1 000 − 100 = 900 m². Prix : 900 × 12 = 10 800 DH." },
      { type: "h", text: "6. Le jour de l’examen" },
      { type: "list", items: [
        "Lis tout le sujet, puis commence par ce que tu sais faire.",
        "Si tu bloques, laisse une place et reviens plus tard.",
        "Écris tes étapes : un raisonnement clair montre ce que tu as compris.",
        "Garde quelques minutes pour vérifier les unités, les virgules et les réponses oubliées."
      ] },
      { type: "h", text: "7. Les erreurs fréquentes" },
      { type: "list", items: [
        "Donner la remise à la place du prix à payer : relis la question.",
        "Confondre périmètre (le tour, en m) et aire (la surface, en m²).",
        "Écrire 1 h 20 min = 1,20 h : 20 min est un tiers d’heure, pas 0,20 h."
      ] },
      { type: "h", text: "Je résume" },
      { type: "p", text: "Révise un thème par jour, connais tes formules, suis la même méthode à chaque problème et relis-toi. C’est la régularité qui compte." },
      { type: "tip", text: "La veille, prépare tes instruments et dors bien. Tu as travaillé toute l’année : fais-toi confiance !" }
    ],
    exercises: [
      { id: "q1", type: "number", prompt: "Calcule 60 − 4 × (5 + 6).", answer: 16, explanation: "Parenthèses : 5 + 6 = 11. Multiplication : 4 × 11 = 44. Soustraction : 60 − 44 = 16." },
      { id: "q2", type: "number", prompt: "Calcule 4,5 × 1,2.", answer: 5.4, explanation: "45 × 12 = 540. Il y a deux chiffres après la virgule en tout (un dans chaque facteur) : 5,40 = 5,4." },
      { id: "q3", type: "qcm", prompt: "Le périmètre d’un rectangle de 9 m sur 6 m est :", choices: ["54 m", "15 m", "30 m", "54 m²"], answer: 2, explanation: "Périmètre : (9 + 6) × 2 = 15 × 2 = 30 m. Le produit 9 × 6 = 54 donne l’aire, en m²." },
      { id: "q4", type: "tf", prompt: "Vrai ou faux : 3/5 est plus grand que 0,58.", answer: true, explanation: "Vrai. 3 ÷ 5 = 0,6 = 0,60, et 0,60 est plus grand que 0,58." },
      { id: "q5", type: "number", prompt: "Dans une école de 320 élèves, 45 % sont des garçons. Combien y a-t-il de filles ?", answer: 176, unit: "filles", explanation: "Garçons : 320 × 45 ÷ 100 = 144. Filles : 320 − 144 = 176. Autre méthode : 100 − 45 = 55 %, et 320 × 55 ÷ 100 = 176." },
      { id: "q6", type: "qcm", prompt: "Sur un plan à l’échelle 1/500, un mur mesure 4 cm. Sa longueur réelle est :", choices: ["20 m", "200 m", "2 m"], answer: 0, explanation: "1 cm représente 500 cm. 4 × 500 = 2 000 cm = 20 m." },
      { id: "q7", type: "number", prompt: "Un triangle a une base de 12 cm et une hauteur de 7 cm. Quelle est son aire ?", answer: 42, unit: "cm²", explanation: "Aire = base × hauteur ÷ 2 = 12 × 7 ÷ 2 = 84 ÷ 2 = 42 cm²." },
      { id: "q8", type: "number", prompt: "Une citerne en pavé droit mesure 2 m sur 1,2 m, et 1,5 m de haut. Combien de litres contient-elle quand elle est pleine ?", answer: 3600, unit: "L", explanation: "Volume : 2 × 1,2 × 1,5 = 3,6 m³. Comme 1 m³ = 1 000 L, la citerne contient 3,6 × 1 000 = 3 600 L." },
      { id: "q9", type: "number", prompt: "Trois cahiers coûtent 25,50 DH. Combien coûtent sept cahiers du même modèle ?", answer: 59.5, unit: "DH", explanation: "Un cahier : 25,50 ÷ 3 = 8,50 DH. Sept cahiers : 8,50 × 7 = 59,50 DH." },
      { id: "q10", type: "open", prompt: "Un commerçant achète 50 kg d’oranges à 4 DH le kilo. Il paie aussi 30 DH de transport. Il jette 4 kg abîmés et vend le reste à 6 DH le kilo. Calcule son bénéfice.", modelAnswer: "Achat : 50 × 4 = 200 DH. Dépense totale : 200 + 30 = 230 DH. Masse vendue : 50 − 4 = 46 kg. Recette : 46 × 6 = 276 DH. Bénéfice : 276 − 230 = 46 DH. Le commerçant gagne 46 DH.", explanation: "Bénéfice = recette − dépenses. Il faut compter le transport dans les dépenses et enlever les 4 kg jetés avant de calculer la recette. Chaque étape doit être écrite avec son unité." }
    ]
  }
];
