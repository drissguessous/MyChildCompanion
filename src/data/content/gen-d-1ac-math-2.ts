import type { Chapter } from '../types';

export const GEN_D_1AC_MATH_2: Chapter[] = [
  {
    "id": "1AC-math-o6",
    "levelId": "1AC",
    "subjectId": "math",
    "title": "Nombres relatifs : multiplication et division",
    "lang": "fr",
    "objectives": [
      "Multiplier deux nombres relatifs",
      "Déterminer le signe d’un produit de plusieurs facteurs",
      "Diviser deux nombres relatifs",
      "Enchaîner des calculs en respectant les priorités"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "À Ifrane, un soir d’hiver, la température baisse de 2 °C chaque heure. On note cette variation −2. Au bout de 4 heures, la variation totale est (−2) + (−2) + (−2) + (−2) = −8. On peut l’écrire plus vite : 4 × (−2) = −8. Nous savons donc déjà multiplier un positif par un négatif. Mais que vaut (−4) × (−2) ?"
      },
      {
        "type": "h",
        "text": "1. Le produit de deux nombres relatifs"
      },
      {
        "type": "p",
        "text": "Observe cette suite de calculs. Le premier facteur diminue de 1 à chaque ligne et le résultat augmente de 2 : 3 × (−2) = −6 ; 2 × (−2) = −4 ; 1 × (−2) = −2 ; 0 × (−2) = 0. Pour continuer la régularité, il faut que (−1) × (−2) = 2 et (−2) × (−2) = 4. Le produit de deux négatifs est donc positif."
      },
      {
        "type": "rule",
        "text": "Règle des signes : le produit de deux nombres de même signe est positif ; le produit de deux nombres de signes contraires est négatif. On multiplie ensuite les distances à zéro."
      },
      {
        "type": "list",
        "items": [
          "(+) × (+) donne +",
          "(−) × (−) donne +",
          "(+) × (−) donne −",
          "(−) × (+) donne −"
        ]
      },
      {
        "type": "p",
        "text": "Cas particuliers : le produit d’un nombre par 0 est 0. Multiplier un nombre par 1 ne le change pas. Multiplier un nombre par −1 donne son opposé : (−1) × 7 = −7 et (−1) × (−7) = 7."
      },
      {
        "type": "h",
        "text": "2. Le produit de plusieurs facteurs"
      },
      {
        "type": "rule",
        "text": "Quand aucun facteur n’est égal à zéro, on compte les facteurs négatifs. Si leur nombre est pair, le produit est positif. Si leur nombre est impair, le produit est négatif."
      },
      {
        "type": "p",
        "text": "On peut changer l’ordre des facteurs et les regrouper pour calculer plus facilement : (−25) × 7 × (−4) = (−25) × (−4) × 7 = 100 × 7 = 700."
      },
      {
        "type": "h",
        "text": "3. Le quotient de deux nombres relatifs"
      },
      {
        "type": "p",
        "text": "Diviser, c’est chercher le facteur manquant. (−20) ÷ 4 est le nombre qui, multiplié par 4, donne −20 : c’est −5. La règle des signes est donc la même que pour la multiplication."
      },
      {
        "type": "rule",
        "text": "Le quotient de deux nombres de même signe est positif ; le quotient de deux nombres de signes contraires est négatif. On divise les distances à zéro. On ne divise jamais par 0."
      },
      {
        "type": "p",
        "text": "Conséquence pour les écritures fractionnaires : (−3)/4 = 3/(−4) = −3/4, et (−3)/(−4) = 3/4."
      },
      {
        "type": "h",
        "text": "4. Méthode pas à pas"
      },
      {
        "type": "list",
        "items": [
          "Étape 1 : je détermine le signe du résultat.",
          "Étape 2 : je calcule avec les distances à zéro, sans les signes.",
          "Étape 3 : j’écris le signe devant le nombre trouvé.",
          "Dans un enchaînement : d’abord les parenthèses, puis les multiplications et divisions de gauche à droite, enfin les additions et soustractions."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Calculer (−3) × (−4). Les deux nombres sont de même signe : résultat positif. 3 × 4 = 12. Donc (−3) × (−4) = 12."
      },
      {
        "type": "example",
        "text": "Exemple 2. Calculer (−4,5) × 2 et (−42) ÷ (−6). Premier calcul : signes contraires, résultat négatif ; 4,5 × 2 = 9 ; on obtient −9. Second calcul : même signe, résultat positif ; 42 ÷ 6 = 7 ; on obtient 7."
      },
      {
        "type": "example",
        "text": "Exemple 3. Calculer (−2) × 5 × (−3) × (−1). Il y a trois facteurs négatifs : nombre impair, donc produit négatif. 2 × 5 × 3 × 1 = 30. Résultat : −30."
      },
      {
        "type": "example",
        "text": "Exemple 4. Calculer A = 8 − 3 × (−5) + (−12) ÷ 4. On commence par × et ÷ : 3 × (−5) = −15 et (−12) ÷ 4 = −3. Alors A = 8 − (−15) + (−3) = 8 + 15 − 3 = 20."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Appliquer la règle des signes à l’addition : (−3) + (−4) = −7, et non 7. La règle « moins par moins donne plus » concerne seulement la multiplication et la division.",
          "Oublier les parenthèses : on n’écrit pas 5 × −2, mais 5 × (−2).",
          "Compter tous les facteurs au lieu de compter seulement les négatifs.",
          "Calculer 8 − 3 en premier dans 8 − 3 × (−5) : la multiplication est prioritaire."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Même signe : résultat positif. Signes contraires : résultat négatif. Pour un produit de plusieurs facteurs, on compte les facteurs négatifs : pair donne plus, impair donne moins. La division suit la même règle."
      },
      {
        "type": "tip",
        "text": "Écris d’abord le signe, puis calcule. En séparant ces deux petites étapes, tu gagnes en sûreté à chaque calcul."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Calcule (−7) × (−8).",
        "answer": 56,
        "explanation": "Les deux facteurs sont négatifs, donc de même signe : le produit est positif. 7 × 8 = 56."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Calcule 9 × (−6).",
        "answer": -54,
        "explanation": "Les facteurs sont de signes contraires : le produit est négatif. 9 × 6 = 54, donc le résultat est −54."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Calcule (−42) ÷ 6.",
        "answer": -7,
        "explanation": "Signes contraires : le quotient est négatif. 42 ÷ 6 = 7, donc −7. Vérification : (−7) × 6 = −42."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Calcule (−6,3) ÷ (−0,9).",
        "answer": 7,
        "explanation": "Même signe : le quotient est positif. 6,3 ÷ 0,9 = 63 ÷ 9 = 7."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Quel est le signe de (−2) × 3 × (−4) × (−1) ?",
        "choices": [
          "Positif",
          "Négatif",
          "On ne peut pas savoir"
        ],
        "answer": 1,
        "explanation": "Les facteurs négatifs sont −2, −4 et −1 : il y en a trois, nombre impair. Le produit est négatif (il vaut −24)."
      },
      {
        "id": "q6",
        "type": "tf",
        "prompt": "(−5) × (−5) = −25.",
        "answer": false,
        "explanation": "Faux : deux facteurs de même signe donnent un produit positif. (−5) × (−5) = 25."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Parmi ces calculs, lequel donne −12 ?",
        "choices": [
          "(−3) × (−4)",
          "(−24) ÷ (−2)",
          "(−8) + 4",
          "(−2) × 6"
        ],
        "answer": 3,
        "explanation": "(−2) × 6 = −12. Les autres valent 12, 12 et −4."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Calcule astucieusement (−25) × 17 × (−4).",
        "answer": 1700,
        "explanation": "On regroupe (−25) × (−4) = 100, puis 100 × 17 = 1 700. Il y a deux facteurs négatifs, le produit est bien positif."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Calcule 5 − 4 × (−3).",
        "answer": 17,
        "explanation": "La multiplication est prioritaire : 4 × (−3) = −12. Puis 5 − (−12) = 5 + 12 = 17."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Calcule (−18) ÷ 3 + (−2) × (−5).",
        "answer": 4,
        "explanation": "(−18) ÷ 3 = −6 et (−2) × (−5) = 10. On ajoute : −6 + 10 = 4."
      },
      {
        "id": "q11",
        "type": "qcm",
        "prompt": "Un produit de 7 facteurs non nuls contient 4 facteurs négatifs. Ce produit est…",
        "choices": [
          "positif",
          "négatif",
          "égal à 0"
        ],
        "answer": 0,
        "explanation": "On compte seulement les facteurs négatifs : 4 est pair, donc le produit est positif."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Le compte d’un jeu démarre à 0 point. Aissa perd 3 points à chacune des 5 premières manches, puis gagne 4 points à chacune des 2 suivantes. Écris un seul calcul avec des nombres relatifs, puis donne son score.",
        "points": 2,
        "modelAnswer": "Score = 5 × (−3) + 2 × 4 = −15 + 8 = −7. Aissa a donc −7 points.",
        "explanation": "Perdre 3 points s’écrit −3, répété 5 fois : 5 × (−3) = −15. Gagner 4 points 2 fois : 2 × 4 = 8. On additionne les deux résultats."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Un plongeur descend régulièrement. En 6 minutes, son altitude passe de 0 m à −24 m. Calcule la variation d’altitude par minute, puis son altitude au bout de 10 minutes s’il continue au même rythme.",
        "points": 2,
        "modelAnswer": "Variation par minute : (−24) ÷ 6 = −4, il descend de 4 m par minute. Au bout de 10 minutes : 10 × (−4) = −40. Son altitude est −40 m.",
        "explanation": "On utilise le quotient pour trouver la variation d’une minute, puis le produit pour 10 minutes. Le signe − indique la descente."
      }
    ]
  },
  {
    "id": "1AC-math-4",
    "levelId": "1AC",
    "subjectId": "math",
    "title": "Les puissances",
    "lang": "fr",
    "objectives": [
      "Utiliser la notation aⁿ",
      "Déterminer le signe d’une puissance d’un nombre négatif",
      "Calculer avec les puissances de même base ou de même exposant",
      "Utiliser les puissances de 10"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Un message arrive sur ton téléphone. Tu l’envoies à 3 amis ; chacun l’envoie à 3 autres, et ainsi de suite. À la première étape, 3 personnes le reçoivent ; à la deuxième, 3 × 3 = 9 ; à la cinquième, 3 × 3 × 3 × 3 × 3 = 243. Cette écriture est longue. Les mathématiciens ont inventé un raccourci : 3⁵."
      },
      {
        "type": "h",
        "text": "1. Définition"
      },
      {
        "type": "rule",
        "text": "Pour un nombre relatif a et un entier n supérieur ou égal à 2, aⁿ = a × a × … × a, avec n facteurs. On lit « a puissance n » ou « a exposant n ». Le nombre a est la base, n est l’exposant. De plus, a¹ = a et, si a est différent de 0, a⁰ = 1."
      },
      {
        "type": "list",
        "items": [
          "a² se lit « a au carré » : c’est l’aire d’un carré de côté a.",
          "a³ se lit « a au cube » : c’est le volume d’un cube d’arête a.",
          "1ⁿ = 1, et 0ⁿ = 0 pour n supérieur ou égal à 1."
        ]
      },
      {
        "type": "h",
        "text": "2. Le signe d’une puissance"
      },
      {
        "type": "p",
        "text": "(−2)³ = (−2) × (−2) × (−2) = −8 : trois facteurs négatifs, résultat négatif. (−2)⁴ = 16 : quatre facteurs négatifs, résultat positif."
      },
      {
        "type": "rule",
        "text": "Si la base est négative : exposant pair → puissance positive ; exposant impair → puissance négative. Si la base est positive, la puissance est toujours positive."
      },
      {
        "type": "p",
        "text": "Les parenthèses sont très importantes. Dans (−3)², la base est −3 : le résultat est 9. Dans −3², seul 3 est au carré : le résultat est −9."
      },
      {
        "type": "h",
        "text": "3. Les règles de calcul"
      },
      {
        "type": "p",
        "text": "Écrivons les facteurs : 5² × 5³ = (5 × 5) × (5 × 5 × 5) = 5⁵. On a ajouté les exposants. De même, 5⁶ ÷ 5² = 5⁴ : on a enlevé deux facteurs. Enfin (5²)³ = 5² × 5² × 5² = 5⁶ : on a multiplié les exposants."
      },
      {
        "type": "rule",
        "text": "Même base : aᵐ × aⁿ = aᵐ⁺ⁿ. Quotient, avec a différent de 0 et m supérieur ou égal à n : aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Puissance d’une puissance : (aᵐ)ⁿ = aᵐˣⁿ."
      },
      {
        "type": "rule",
        "text": "Même exposant : aⁿ × bⁿ = (a × b)ⁿ et, si b est différent de 0, aⁿ ÷ bⁿ = (a ÷ b)ⁿ."
      },
      {
        "type": "h",
        "text": "4. Les puissances de 10"
      },
      {
        "type": "p",
        "text": "10ⁿ s’écrit avec un 1 suivi de n zéros : 10² = 100, 10³ = 1 000, 10⁶ = 1 000 000. Elles servent à écrire les grands nombres : 45 000 000 = 45 × 10⁶."
      },
      {
        "type": "h",
        "text": "5. Méthode : ordre des calculs"
      },
      {
        "type": "list",
        "items": [
          "Calculer d’abord l’intérieur des parenthèses.",
          "Calculer ensuite les puissances.",
          "Puis les multiplications et les divisions, de gauche à droite.",
          "Terminer par les additions et les soustractions."
        ]
      },
      {
        "type": "h",
        "text": "6. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. 2⁵ = 2 × 2 × 2 × 2 × 2 = 32 ; 0,5² = 0,5 × 0,5 = 0,25 ; (2/3)² = 2/3 × 2/3 = 4/9."
      },
      {
        "type": "example",
        "text": "Exemple 2. Écrire sous forme d’une seule puissance : 7³ × 7⁴ = 7⁷ (même base, on ajoute 3 et 4) ; 2⁴ × 5⁴ = 10⁴ (même exposant, on multiplie 2 et 5) ; 3⁸ ÷ 3⁵ = 3³ = 27."
      },
      {
        "type": "example",
        "text": "Exemple 3. Calculer B = 20 − 3 × 2². D’abord la puissance : 2² = 4. Puis le produit : 3 × 4 = 12. Enfin : 20 − 12 = 8. On ne calcule pas (3 × 2)²."
      },
      {
        "type": "example",
        "text": "Exemple 4. Calculer C = (−1)⁷ + (−2)⁴ − 5⁰. On a (−1)⁷ = −1 (exposant impair), (−2)⁴ = 16 (exposant pair) et 5⁰ = 1. Donc C = −1 + 16 − 1 = 14."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Multiplier la base par l’exposant : 2³ = 8 et non 6.",
          "Ajouter les exposants dans une somme : 2² + 2³ = 4 + 8 = 12, ce n’est pas 2⁵ = 32.",
          "Multiplier les bases quand elles sont égales : 5² × 5³ = 5⁵ et non 25⁵.",
          "Confondre (−4)² = 16 et −4² = −16."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "aⁿ est un produit de n facteurs égaux à a. Une base négative donne un résultat positif si l’exposant est pair, négatif s’il est impair. Même base : on ajoute les exposants dans un produit, on les soustrait dans un quotient. Les puissances se calculent avant les multiplications."
      },
      {
        "type": "tip",
        "text": "Quand tu hésites sur une règle, écris les facteurs en entier avec de petits exposants : la règle réapparaît toute seule."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Calcule 3⁴.",
        "answer": 81,
        "explanation": "3⁴ = 3 × 3 × 3 × 3 = 9 × 9 = 81."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Quelle écriture correspond à 7 × 7 × 7 ?",
        "choices": [
          "7 × 3",
          "3⁷",
          "7³"
        ],
        "answer": 2,
        "explanation": "Le facteur 7 est écrit 3 fois : la base est 7 et l’exposant est 3, donc 7³."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Calcule (−2)⁵.",
        "answer": -32,
        "explanation": "Il y a 5 facteurs négatifs, nombre impair : résultat négatif. 2⁵ = 32, donc (−2)⁵ = −32."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "(−6)² = −36.",
        "answer": false,
        "explanation": "Faux : (−6)² = (−6) × (−6) = 36. C’est −6², sans parenthèses, qui vaut −36."
      },
      {
        "id": "q5",
        "type": "tf",
        "prompt": "2³ = 3².",
        "answer": false,
        "explanation": "Faux : 2³ = 2 × 2 × 2 = 8, alors que 3² = 3 × 3 = 9."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Complète l’exposant : 4³ × 4⁵ = 4 puissance …",
        "answer": 8,
        "explanation": "La base est la même, on ajoute les exposants : 3 + 5 = 8."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Complète l’exposant : 9⁷ ÷ 9² = 9 puissance …",
        "answer": 5,
        "explanation": "Quotient de puissances de même base : on soustrait les exposants, 7 − 2 = 5."
      },
      {
        "id": "q8",
        "type": "qcm",
        "prompt": "(10²)³ est égal à…",
        "choices": [
          "10⁶",
          "10⁵",
          "10⁸",
          "30²"
        ],
        "answer": 0,
        "explanation": "Puissance d’une puissance : on multiplie les exposants, 2 × 3 = 6. Vérification : 100 × 100 × 100 = 1 000 000 = 10⁶."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Calcule 5 + 2 × 3².",
        "answer": 23,
        "explanation": "D’abord la puissance : 3² = 9. Puis 2 × 9 = 18. Enfin 5 + 18 = 23."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Calcule astucieusement 2³ × 5³.",
        "answer": 1000,
        "explanation": "Les exposants sont égaux : 2³ × 5³ = (2 × 5)³ = 10³ = 1 000."
      },
      {
        "id": "q11",
        "type": "number",
        "prompt": "Un cube a une arête de 4 cm. Quel est son volume ?",
        "answer": 64,
        "unit": "cm³",
        "explanation": "Volume = arête³ = 4³ = 4 × 4 × 4 = 64 cm³."
      },
      {
        "id": "q12",
        "type": "qcm",
        "prompt": "45 × 10⁴ est égal à…",
        "choices": [
          "4 500",
          "450 000",
          "45 000"
        ],
        "answer": 1,
        "explanation": "10⁴ = 10 000, donc 45 × 10 000 = 450 000."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Une feuille de papier est pliée en deux, puis encore en deux, et ainsi de suite. Combien d’épaisseurs obtient-on après 1, 2, 3, puis 6 pliages ? Écris la réponse avec des puissances.",
        "points": 2,
        "modelAnswer": "Après 1 pliage : 2¹ = 2 épaisseurs ; après 2 pliages : 2² = 4 ; après 3 pliages : 2³ = 8 ; après 6 pliages : 2⁶ = 64 épaisseurs.",
        "explanation": "Chaque pliage multiplie le nombre d’épaisseurs par 2. Après n pliages, il y a n facteurs égaux à 2, soit 2ⁿ."
      },
      {
        "id": "q14",
        "type": "open",
        "prompt": "Calcule D = (−3)² − 2 × (−2)³ + 7⁰ en détaillant chaque étape.",
        "points": 2,
        "modelAnswer": "(−3)² = 9 ; (−2)³ = −8 ; 7⁰ = 1. D = 9 − 2 × (−8) + 1 = 9 − (−16) + 1 = 9 + 16 + 1 = 26.",
        "explanation": "On calcule d’abord les puissances en faisant attention aux signes, puis le produit, enfin les additions."
      }
    ]
  },
  {
    "id": "1AC-math-o7",
    "levelId": "1AC",
    "subjectId": "math",
    "title": "Les triangles",
    "lang": "fr",
    "objectives": [
      "Savoir si trois longueurs permettent de construire un triangle",
      "Utiliser la somme des angles d’un triangle",
      "Connaître les propriétés des triangles particuliers",
      "Construire un triangle avec les instruments"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Regarde la charpente d’un toit, un pylône électrique ou les motifs d’un zellige : tu y vois des triangles. Le triangle a une qualité rare : quand ses trois côtés sont fixés, sa forme ne peut plus changer. C’est pour cela que les constructeurs l’aiment tant. Mais peut-on toujours construire un triangle avec trois longueurs choisies au hasard ?"
      },
      {
        "type": "h",
        "text": "1. L’inégalité triangulaire"
      },
      {
        "type": "p",
        "text": "Prends trois baguettes de 3 cm, 4 cm et 10 cm. Impossible de fermer le triangle : les deux petites, mises bout à bout, ne mesurent que 7 cm. Pour aller d’un point à un autre, le chemin direct est le plus court."
      },
      {
        "type": "rule",
        "text": "Dans un triangle, la longueur de chaque côté est inférieure à la somme des deux autres : BC < AB + AC. Pour savoir si un triangle est constructible, il suffit de comparer le plus grand côté à la somme des deux autres."
      },
      {
        "type": "p",
        "text": "Si le plus grand côté est égal à cette somme, les trois points sont alignés : le triangle est aplati. S’il est plus grand, la construction est impossible."
      },
      {
        "type": "h",
        "text": "2. La somme des angles"
      },
      {
        "type": "p",
        "text": "Dessine un triangle sur du papier, découpe ses trois angles et place-les côte à côte : ils forment un angle plat."
      },
      {
        "type": "rule",
        "text": "Dans tout triangle, la somme des mesures des trois angles est égale à 180° : Â + B̂ + Ĉ = 180°."
      },
      {
        "type": "h",
        "text": "3. Les triangles particuliers"
      },
      {
        "type": "list",
        "items": [
          "Isocèle en A : AB = AC. A est le sommet principal, [BC] est la base. Les deux angles à la base sont égaux : B̂ = Ĉ.",
          "Équilatéral : les trois côtés sont égaux. Chaque angle mesure 180° ÷ 3 = 60°.",
          "Rectangle en A : Â = 90°. Le côté [BC], opposé à l’angle droit, est l’hypoténuse : c’est le plus grand côté.",
          "Rectangle isocèle en A : Â = 90° et AB = AC. Les deux autres angles mesurent 45°."
        ]
      },
      {
        "type": "rule",
        "text": "Triangle rectangle : les deux angles aigus sont complémentaires, leur somme vaut 90°. Réciproquement, si deux angles d’un triangle sont égaux, ce triangle est isocèle ; si deux angles ont pour somme 90°, il est rectangle."
      },
      {
        "type": "h",
        "text": "4. Construire un triangle"
      },
      {
        "type": "list",
        "items": [
          "On connaît les trois côtés : tracer un côté, puis deux arcs de cercle au compas ; ils se coupent au troisième sommet.",
          "On connaît deux côtés et l’angle entre eux : tracer un côté, l’angle au rapporteur, puis reporter la deuxième longueur.",
          "On connaît un côté et les deux angles à ses extrémités : tracer le côté, puis les deux angles ; les demi-droites se coupent au troisième sommet."
        ]
      },
      {
        "type": "h",
        "text": "5. Méthode : calculer un angle"
      },
      {
        "type": "list",
        "items": [
          "Faire une figure à main levée et y noter les données.",
          "Chercher si le triangle est particulier.",
          "Écrire la propriété utilisée.",
          "Calculer, puis vérifier que la somme est 180°."
        ]
      },
      {
        "type": "h",
        "text": "6. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Peut-on construire un triangle de côtés 5 cm, 7 cm et 11 cm ? Le plus grand côté est 11. 5 + 7 = 12 et 11 < 12 : oui. Avec 4 cm, 5 cm et 10 cm : 4 + 5 = 9 et 10 > 9 : non."
      },
      {
        "type": "example",
        "text": "Exemple 2. Dans ABC, Â = 50° et B̂ = 70°. Ĉ = 180° − (50° + 70°) = 180° − 120° = 60°."
      },
      {
        "type": "example",
        "text": "Exemple 3. DEF est isocèle en D et D̂ = 40°. Il reste 180° − 40° = 140° pour les deux angles à la base, qui sont égaux : Ê = F̂ = 140° ÷ 2 = 70°."
      },
      {
        "type": "example",
        "text": "Exemple 4. Dans RST, R̂ = 35° et Ŝ = 55°. T̂ = 180° − 35° − 55° = 90°. Le triangle est donc rectangle en T. Son hypoténuse est [RS]."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Comparer n’importe quel côté : il faut prendre le plus grand.",
          "Dans un triangle isocèle, confondre l’angle au sommet principal et un angle à la base.",
          "Mesurer l’angle sur la figure au lieu de le calculer : une figure à main levée n’est pas exacte."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Un triangle existe si son plus grand côté est inférieur à la somme des deux autres. La somme de ses angles est 180°. Isocèle : deux angles égaux. Équilatéral : trois angles de 60°. Rectangle : deux angles aigus de somme 90°."
      },
      {
        "type": "tip",
        "text": "Commence toujours par un petit dessin avec les mesures connues. Une bonne figure, même à main levée, fait la moitié du travail."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Dans un triangle, deux angles mesurent 45° et 85°. Combien mesure le troisième ?",
        "answer": 50,
        "unit": "°",
        "explanation": "La somme des trois angles est 180°. 180 − (45 + 85) = 180 − 130 = 50°."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Avec quelles longueurs peut-on construire un triangle ?",
        "choices": [
          "3 cm, 4 cm, 8 cm",
          "6 cm, 7 cm, 10 cm",
          "2 cm, 5 cm, 9 cm"
        ],
        "answer": 1,
        "explanation": "6 + 7 = 13 et 10 < 13 : c’est possible. Ailleurs, 3 + 4 = 7 < 8 et 2 + 5 = 7 < 9 : c’est impossible."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "ABC est isocèle en A et Â = 40°. Combien mesure B̂ ?",
        "answer": 70,
        "unit": "°",
        "explanation": "Les angles à la base sont égaux : (180 − 40) ÷ 2 = 140 ÷ 2 = 70°."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "EFG est isocèle en E et F̂ = 52°. Combien mesure Ê ?",
        "answer": 76,
        "unit": "°",
        "explanation": "Les angles à la base F̂ et Ĝ sont égaux, donc Ĝ = 52°. Ê = 180 − 52 − 52 = 76°."
      },
      {
        "id": "q5",
        "type": "tf",
        "prompt": "Un triangle peut avoir deux angles droits.",
        "answer": false,
        "explanation": "Faux : deux angles droits ont déjà pour somme 180°. Il ne resterait rien pour le troisième angle."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Dans un triangle rectangle, un angle aigu mesure 27°. Combien mesure l’autre angle aigu ?",
        "answer": 63,
        "unit": "°",
        "explanation": "Les angles aigus d’un triangle rectangle sont complémentaires : 90 − 27 = 63°."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Chaque angle d’un triangle équilatéral mesure…",
        "choices": [
          "90°",
          "45°",
          "60°"
        ],
        "answer": 2,
        "explanation": "Les trois angles sont égaux et leur somme est 180° : 180 ÷ 3 = 60°."
      },
      {
        "id": "q8",
        "type": "text",
        "prompt": "Comment s’appelle le côté opposé à l’angle droit dans un triangle rectangle ?",
        "accept": [
          "hypoténuse",
          "l’hypoténuse"
        ],
        "explanation": "C’est l’hypoténuse, le plus grand côté du triangle rectangle."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Un triangle a deux angles de 30° et 60°. Il est…",
        "choices": [
          "rectangle",
          "isocèle",
          "équilatéral"
        ],
        "answer": 0,
        "explanation": "Le troisième angle mesure 180 − 30 − 60 = 90° : le triangle est rectangle. Ses trois angles sont différents, il n’est donc pas isocèle."
      },
      {
        "id": "q10",
        "type": "tf",
        "prompt": "Si AB = 5 cm, BC = 3 cm et AC = 8 cm, les points A, B et C sont alignés.",
        "answer": true,
        "explanation": "Vrai : AB + BC = 5 + 3 = 8 = AC. L’égalité montre que B appartient au segment [AC]."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "MNP est un triangle avec M̂ = 65° et N̂ = 50°. Calcule P̂, puis montre que MNP est isocèle et précise son sommet principal.",
        "points": 2,
        "modelAnswer": "P̂ = 180° − 65° − 50° = 65°. Donc M̂ = P̂. Un triangle qui a deux angles égaux est isocèle. Les angles égaux sont à la base [MP], donc MNP est isocèle en N et NM = NP.",
        "explanation": "On calcule d’abord l’angle manquant, puis on compare. Le sommet principal est celui qui n’est pas sur la base."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Décris les étapes pour construire un triangle ABC avec BC = 7 cm, AB = 5 cm et AC = 4 cm. Vérifie d’abord que c’est possible.",
        "points": 2,
        "modelAnswer": "Le plus grand côté est 7 cm et 5 + 4 = 9 > 7 : la construction est possible. Étapes : 1. Tracer [BC] de 7 cm. 2. Tracer un arc de centre B et de rayon 5 cm. 3. Tracer un arc de centre C et de rayon 4 cm. 4. Leur point d’intersection est A. 5. Tracer [AB] et [AC].",
        "explanation": "L’arc de centre B contient les points situés à 5 cm de B ; l’arc de centre C, ceux situés à 4 cm de C. Le point commun vérifie les deux conditions."
      }
    ]
  },
  {
    "id": "1AC-math-7",
    "levelId": "1AC",
    "subjectId": "math",
    "title": "Bissectrices et hauteurs d’un triangle",
    "lang": "fr",
    "objectives": [
      "Définir et construire la bissectrice d’un angle",
      "Définir et construire une hauteur d’un triangle",
      "Connaître le centre du cercle inscrit et l’orthocentre",
      "Distinguer les quatre droites remarquables"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Daoud veut creuser un bassin rond, le plus grand possible, dans un jardin triangulaire de Berkane. Son voisin, lui, cherche le chemin le plus court entre un coin du jardin et la clôture d’en face. Le premier a besoin des bissectrices, le second d’une hauteur. Ce sont deux sortes de droites remarquables du triangle."
      },
      {
        "type": "h",
        "text": "1. La bissectrice d’un angle"
      },
      {
        "type": "rule",
        "text": "La bissectrice d’un angle est la demi-droite qui part de son sommet et qui le partage en deux angles de même mesure. Dans un triangle, on appelle souvent bissectrice la droite qui la porte."
      },
      {
        "type": "p",
        "text": "Par exemple, si un angle mesure 70°, sa bissectrice forme deux angles de 35°. Cette droite est aussi l’axe de symétrie de l’angle : en pliant la feuille le long d’elle, les deux côtés se superposent."
      },
      {
        "type": "p",
        "text": "Construction au compas de la bissectrice de l’angle de sommet A :"
      },
      {
        "type": "list",
        "items": [
          "Tracer un arc de centre A ; il coupe les deux côtés de l’angle en M et N.",
          "Avec la même ouverture, tracer un arc de centre M, puis un arc de centre N ; ils se coupent en P.",
          "Tracer la demi-droite [AP) : c’est la bissectrice."
        ]
      },
      {
        "type": "h",
        "text": "2. Les trois bissectrices et le cercle inscrit"
      },
      {
        "type": "rule",
        "text": "Les bissectrices des trois angles d’un triangle se coupent en un même point I. Ce point est à la même distance des trois côtés : c’est le centre du cercle inscrit, qui touche les trois côtés à l’intérieur du triangle."
      },
      {
        "type": "p",
        "text": "En pratique, il suffit de tracer deux bissectrices pour trouver I. Pour tracer le cercle, on construit la perpendiculaire à un côté passant par I ; elle coupe ce côté en H. Le rayon est IH."
      },
      {
        "type": "h",
        "text": "3. La hauteur"
      },
      {
        "type": "rule",
        "text": "Dans un triangle, la hauteur issue d’un sommet est la droite qui passe par ce sommet et qui est perpendiculaire au côté opposé. Le point où elle coupe ce côté, ou son prolongement, est le pied de la hauteur."
      },
      {
        "type": "p",
        "text": "Construction à l’équerre de la hauteur issue de A : placer un côté de l’angle droit de l’équerre le long de (BC), la faire glisser jusqu’à ce que l’autre côté passe par A, tracer la droite, coder l’angle droit."
      },
      {
        "type": "h",
        "text": "4. Les trois hauteurs et l’orthocentre"
      },
      {
        "type": "rule",
        "text": "Les trois hauteurs d’un triangle se coupent en un même point H, appelé orthocentre."
      },
      {
        "type": "list",
        "items": [
          "Si les trois angles sont aigus, l’orthocentre est à l’intérieur du triangle.",
          "Si le triangle est rectangle, l’orthocentre est le sommet de l’angle droit.",
          "Si un angle est obtus, l’orthocentre est à l’extérieur. Deux hauteurs coupent alors le prolongement des côtés."
        ]
      },
      {
        "type": "p",
        "text": "La hauteur sert à calculer l’aire : aire = base × hauteur ÷ 2, où la hauteur est la longueur entre le sommet et le pied."
      },
      {
        "type": "h",
        "text": "5. Ne pas confondre les quatre droites"
      },
      {
        "type": "list",
        "items": [
          "Bissectrice : elle partage un angle en deux. Point commun : centre du cercle inscrit.",
          "Hauteur : elle passe par un sommet et est perpendiculaire au côté opposé. Point commun : orthocentre.",
          "Médiatrice : elle est perpendiculaire à un côté en son milieu. Point commun : centre du cercle circonscrit, qui passe par les trois sommets.",
          "Médiane : elle passe par un sommet et le milieu du côté opposé. Point commun : centre de gravité."
        ]
      },
      {
        "type": "p",
        "text": "Dans un triangle isocèle en A, la bissectrice de Â, la hauteur issue de A, la médiane issue de A et la médiatrice de [BC] sont une seule et même droite. Dans un triangle équilatéral, c’est vrai pour les trois sommets."
      },
      {
        "type": "h",
        "text": "6. Méthode : identifier une droite"
      },
      {
        "type": "list",
        "items": [
          "Passe-t-elle par un sommet ?",
          "Est-elle perpendiculaire à un côté ?",
          "Passe-t-elle par le milieu d’un côté ?",
          "Partage-t-elle un angle en deux parties égales ?",
          "Comparer les réponses avec les définitions."
        ]
      },
      {
        "type": "h",
        "text": "7. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Dans ABC, Â = 84°. La bissectrice de Â coupe [BC] en D. Alors l’angle BAD mesure 84 ÷ 2 = 42°."
      },
      {
        "type": "example",
        "text": "Exemple 2. Dans ABC, B̂ = 58° et H est le pied de la hauteur issue de A, sur [BC]. Le triangle ABH est rectangle en H. L’angle BAH mesure donc 90 − 58 = 32°."
      },
      {
        "type": "example",
        "text": "Exemple 3. Un triangle a une base de 12 cm et la hauteur correspondante mesure 5 cm. Aire = 12 × 5 ÷ 2 = 60 ÷ 2 = 30 cm²."
      },
      {
        "type": "example",
        "text": "Exemple 4. Dans ABC, B̂ = 60° et Ĉ = 80°. Les bissectrices se coupent en I. Dans le triangle BIC, l’angle en B mesure 30° et l’angle en C mesure 40°. L’angle BIC mesure donc 180 − 30 − 40 = 110°."
      },
      {
        "type": "h",
        "text": "8. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Croire qu’une hauteur est toujours à l’intérieur du triangle : ce n’est pas le cas si un angle est obtus.",
          "Croire que la bissectrice passe toujours par le milieu du côté opposé : c’est vrai dans un triangle isocèle, pour la bissectrice de l’angle au sommet principal.",
          "Oublier de prolonger un côté pour tracer une hauteur."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "La bissectrice partage l’angle en deux ; les trois bissectrices se coupent au centre du cercle inscrit. La hauteur passe par un sommet, perpendiculairement au côté opposé ; les trois hauteurs se coupent à l’orthocentre."
      },
      {
        "type": "tip",
        "text": "Un repère pour la mémoire : « bissectrice » commence par bis, comme deux parts égales ; « hauteur » évoque une personne bien droite. Dessine-les une fois chacune, tu ne les confondras plus."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Un angle mesure 76°. Sa bissectrice le partage en deux angles. Combien mesure chacun d’eux ?",
        "answer": 38,
        "unit": "°",
        "explanation": "La bissectrice partage l’angle en deux parties égales : 76 ÷ 2 = 38°."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "La hauteur issue de A dans le triangle ABC est la droite qui passe par A et qui est…",
        "choices": [
          "perpendiculaire à (BC)",
          "parallèle à (BC)",
          "perpendiculaire à (AB)",
          "sécante à [BC] en son milieu"
        ],
        "answer": 0,
        "explanation": "La hauteur est perpendiculaire au côté opposé au sommet A, c’est-à-dire (BC). La droite qui passe par A et le milieu de [BC] est la médiane."
      },
      {
        "id": "q3",
        "type": "text",
        "prompt": "Comment s’appelle le point commun aux trois hauteurs d’un triangle ?",
        "accept": [
          "orthocentre",
          "l’orthocentre"
        ],
        "explanation": "Les trois hauteurs se coupent en un seul point, l’orthocentre."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "Le centre du cercle inscrit dans un triangle est le point commun…",
        "choices": [
          "aux trois hauteurs",
          "aux trois médiatrices",
          "aux trois bissectrices"
        ],
        "answer": 2,
        "explanation": "Tout point de la bissectrice est à égale distance des deux côtés de l’angle. Le point commun aux trois bissectrices est donc à égale distance des trois côtés."
      },
      {
        "id": "q5",
        "type": "tf",
        "prompt": "L’orthocentre d’un triangle est toujours à l’intérieur du triangle.",
        "answer": false,
        "explanation": "Faux : si un angle est obtus, l’orthocentre est à l’extérieur. Dans un triangle rectangle, c’est le sommet de l’angle droit."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Dans ABC, B̂ = 47°. H est le pied de la hauteur issue de A et appartient à [BC]. Combien mesure l’angle BAH ?",
        "answer": 43,
        "unit": "°",
        "explanation": "ABH est rectangle en H, donc ses angles aigus sont complémentaires : 90 − 47 = 43°."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Un triangle a une base de 9 cm et la hauteur correspondante mesure 6 cm. Quelle est son aire ?",
        "answer": 27,
        "unit": "cm²",
        "explanation": "Aire = base × hauteur ÷ 2 = 9 × 6 ÷ 2 = 54 ÷ 2 = 27 cm²."
      },
      {
        "id": "q8",
        "type": "qcm",
        "prompt": "Une droite passe par un sommet et par le milieu du côté opposé, sans être perpendiculaire à ce côté. C’est…",
        "choices": [
          "une hauteur",
          "une médiane",
          "une médiatrice"
        ],
        "answer": 1,
        "explanation": "C’est la définition de la médiane. La hauteur et la médiatrice sont perpendiculaires à un côté."
      },
      {
        "id": "q9",
        "type": "tf",
        "prompt": "Dans un triangle isocèle en A, la bissectrice de Â est aussi la hauteur issue de A.",
        "answer": true,
        "explanation": "Vrai : c’est l’axe de symétrie du triangle. Elle est aussi la médiane issue de A et la médiatrice de [BC]."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Dans ABC, B̂ = 50° et Ĉ = 70°. Les bissectrices de B̂ et de Ĉ se coupent en I. Combien mesure l’angle BIC ?",
        "answer": 120,
        "unit": "°",
        "explanation": "Dans BIC, l’angle en B mesure 50 ÷ 2 = 25° et l’angle en C mesure 70 ÷ 2 = 35°. Donc 180 − 25 − 35 = 120°."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Explique comment construire, au compas et à l’équerre, le cercle inscrit dans un triangle ABC.",
        "points": 2,
        "modelAnswer": "1. Construire au compas la bissectrice de Â, puis celle de B̂. 2. Noter I leur point d’intersection. 3. Avec l’équerre, tracer la perpendiculaire à (AB) passant par I ; elle coupe [AB] en H. 4. Tracer le cercle de centre I et de rayon IH. Il touche les trois côtés.",
        "explanation": "Deux bissectrices suffisent, car la troisième passe par le même point. Le rayon est la distance de I à un côté, mesurée sur une perpendiculaire."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Dans ABC, Â = 80° et B̂ = 60°. La bissectrice de Â coupe [BC] en D, et H est le pied de la hauteur issue de A, situé sur [BC]. Calcule les angles BAD et BAH, puis l’angle HAD.",
        "points": 2,
        "modelAnswer": "La bissectrice donne BAD = 80 ÷ 2 = 40°. Le triangle ABH est rectangle en H, donc BAH = 90 − 60 = 30°. H est entre B et D, donc HAD = BAD − BAH = 40 − 30 = 10°.",
        "explanation": "Les angles BAH et BAD ont en commun le côté [AB). Comme 30° est plus petit que 40°, la hauteur est entre [AB) et la bissectrice : on soustrait."
      }
    ]
  },
  {
    "id": "1AC-math-5",
    "levelId": "1AC",
    "subjectId": "math",
    "title": "Développement et factorisation",
    "lang": "fr",
    "objectives": [
      "Connaître la distributivité de la multiplication",
      "Développer et réduire une expression",
      "Factoriser en repérant un facteur commun",
      "Calculer astucieusement"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Au souk, Zahra achète 7 kg de tomates et 7 kg de pommes de terre. Les tomates coûtent 6 DH le kilo, les pommes de terre 4 DH. Elle peut calculer 7 × 6 + 7 × 4 = 42 + 28 = 70 DH. Elle peut aussi dire : un kilo de chaque coûte 10 DH, et 7 × 10 = 70 DH. Les deux calculs donnent le même résultat : 7 × (6 + 4) = 7 × 6 + 7 × 4."
      },
      {
        "type": "h",
        "text": "1. La distributivité"
      },
      {
        "type": "rule",
        "text": "Pour tous nombres relatifs k, a et b : k × (a + b) = k × a + k × b et k × (a − b) = k × a − k × b."
      },
      {
        "type": "p",
        "text": "On peut le voir avec une aire. Un rectangle de largeur k et de longueur a + b se découpe en deux rectangles de longueurs a et b. Son aire est k × (a + b), et c’est aussi la somme k × a + k × b."
      },
      {
        "type": "p",
        "text": "Rappel d’écriture : on n’écrit pas le signe × devant une lettre ou une parenthèse. 3 × x s’écrit 3x ; 5 × (x + 2) s’écrit 5(x + 2) ; 1 × x s’écrit x."
      },
      {
        "type": "h",
        "text": "2. Développer"
      },
      {
        "type": "rule",
        "text": "Développer, c’est transformer un produit en une somme ou une différence. On multiplie le facteur k par chaque terme de la parenthèse."
      },
      {
        "type": "p",
        "text": "3(x + 5) = 3 × x + 3 × 5 = 3x + 15. Les deux termes sont multipliés par 3. Après avoir développé, on peut souvent réduire, c’est-à-dire regrouper les termes de même nature : 3x + 15 + 2x = 5x + 15."
      },
      {
        "type": "p",
        "text": "Pour un produit de deux sommes, on applique la règle deux fois : (a + b) × (c + d) = ac + ad + bc + bd."
      },
      {
        "type": "h",
        "text": "3. Factoriser"
      },
      {
        "type": "rule",
        "text": "Factoriser, c’est transformer une somme ou une différence en un produit. On repère un facteur commun k : k × a + k × b = k × (a + b)."
      },
      {
        "type": "p",
        "text": "6x + 9 = 3 × 2x + 3 × 3 = 3(2x + 3). Le facteur commun 3 n’était pas écrit : il fallait le faire apparaître. Développer et factoriser sont deux chemins de sens contraires."
      },
      {
        "type": "h",
        "text": "4. Méthode pour factoriser"
      },
      {
        "type": "list",
        "items": [
          "Écrire chaque terme sous la forme d’un produit.",
          "Entourer le facteur commun, le plus grand possible.",
          "Écrire ce facteur devant une parenthèse.",
          "Placer dans la parenthèse ce qui reste de chaque terme, avec son signe.",
          "Vérifier en redéveloppant."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Développer A = 4(2a − 1). A = 4 × 2a − 4 × 1 = 8a − 4."
      },
      {
        "type": "example",
        "text": "Exemple 2. Développer et réduire B = 5(x + 2) + 3(x − 4). B = 5x + 10 + 3x − 12. On regroupe : 5x + 3x = 8x et 10 − 12 = −2. Donc B = 8x − 2."
      },
      {
        "type": "example",
        "text": "Exemple 3. Développer C = −2(x − 6). C = (−2) × x − (−2) × 6 = −2x + 12. Attention au signe : (−2) × (−6) = 12."
      },
      {
        "type": "example",
        "text": "Exemple 4. Factoriser D = 7x + 7 et E = 15y − 10. D = 7 × x + 7 × 1 = 7(x + 1). E = 5 × 3y − 5 × 2 = 5(3y − 2)."
      },
      {
        "type": "example",
        "text": "Exemple 5. Calcul astucieux. 17 × 99 = 17 × (100 − 1) = 1 700 − 17 = 1 683. Et 23 × 7 + 23 × 3 = 23 × (7 + 3) = 23 × 10 = 230."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Multiplier seulement le premier terme : 3(x + 5) n’est pas 3x + 5.",
          "Oublier le 1 dans la parenthèse : 7x + 7 = 7(x + 1), et non 7(x).",
          "Additionner des termes différents : 3x + 15 ne se réduit pas en 18x.",
          "Se tromper de signe quand le facteur est négatif."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Développer : du produit vers la somme. Factoriser : de la somme vers le produit. La clé est l’égalité k(a + b) = ka + kb, que l’on lit dans un sens ou dans l’autre."
      },
      {
        "type": "tip",
        "text": "Pour vérifier un résultat, remplace x par un nombre simple, comme 2, dans les deux expressions. Si tu trouves deux valeurs différentes, reprends ton calcul : tu as trouvé où progresser."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Le développement de 5(x + 4) est…",
        "choices": [
          "5x + 4",
          "5x + 20",
          "x + 20"
        ],
        "answer": 1,
        "explanation": "On multiplie chaque terme par 5 : 5 × x = 5x et 5 × 4 = 20."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "La factorisation de 7a + 14 est…",
        "choices": [
          "7(a + 2)",
          "7(a + 14)",
          "14(a + 7)"
        ],
        "answer": 0,
        "explanation": "7a + 14 = 7 × a + 7 × 2 = 7(a + 2). En redéveloppant, on retrouve bien 7a + 14."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Calcule astucieusement 25 × 102.",
        "answer": 2550,
        "explanation": "25 × 102 = 25 × (100 + 2) = 2 500 + 50 = 2 550."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Calcule astucieusement 46 × 8 + 46 × 2.",
        "answer": 460,
        "explanation": "Le facteur commun est 46 : 46 × (8 + 2) = 46 × 10 = 460."
      },
      {
        "id": "q5",
        "type": "tf",
        "prompt": "2(x − 3) = 2x − 3 pour tout nombre x.",
        "answer": false,
        "explanation": "Faux : il faut aussi multiplier 3 par 2. 2(x − 3) = 2x − 6."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "Quelle est la forme factorisée de 12x − 18 ?",
        "choices": [
          "12(x − 18)",
          "3(4x + 6)",
          "6(x − 3)",
          "6(2x − 3)"
        ],
        "answer": 3,
        "explanation": "12x = 6 × 2x et 18 = 6 × 3, donc 12x − 18 = 6(2x − 3)."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "On pose A = 4(x + 3). Calcule A pour x = −5.",
        "answer": -8,
        "explanation": "On remplace x par −5 : −5 + 3 = −2, puis 4 × (−2) = −8."
      },
      {
        "id": "q8",
        "type": "text",
        "prompt": "Développe 3(2x + 5). Écris le résultat sous la forme d’une somme.",
        "accept": [
          "6x + 15",
          "6x+15",
          "6x +15",
          "6x+ 15",
          "15 + 6x",
          "15+6x"
        ],
        "explanation": "3 × 2x = 6x et 3 × 5 = 15, donc 3(2x + 5) = 6x + 15."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Le développement de −3(x − 2) est…",
        "choices": [
          "−3x − 6",
          "−3x + 6",
          "3x + 6"
        ],
        "answer": 1,
        "explanation": "(−3) × x = −3x et (−3) × (−2) = 6. On obtient −3x + 6."
      },
      {
        "id": "q10",
        "type": "text",
        "prompt": "Développe et réduis 2(x + 4) + 3x.",
        "accept": [
          "5x + 8",
          "5x+8",
          "5x +8",
          "5x+ 8",
          "8 + 5x",
          "8+5x"
        ],
        "explanation": "2(x + 4) = 2x + 8. Puis 2x + 3x = 5x. On obtient 5x + 8."
      },
      {
        "id": "q11",
        "type": "number",
        "prompt": "Calcule astucieusement 38 × 99 + 38.",
        "answer": 3800,
        "explanation": "38 × 99 + 38 × 1 = 38 × (99 + 1) = 38 × 100 = 3 800."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Un rectangle a une largeur de 6 cm et une longueur de (x + 3) cm. Écris son aire sous forme factorisée puis développée. Calcule l’aire pour x = 5 avec les deux formes.",
        "points": 2,
        "modelAnswer": "Forme factorisée : 6(x + 3). Forme développée : 6x + 18. Pour x = 5 : 6 × (5 + 3) = 6 × 8 = 48 et 6 × 5 + 18 = 30 + 18 = 48. L’aire est 48 cm².",
        "explanation": "L’aire d’un rectangle est largeur × longueur. Les deux formes donnent la même valeur, ce qui confirme le développement."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Développe et réduis F = 4(x + 3) − 2(x − 1).",
        "points": 2,
        "modelAnswer": "F = 4x + 12 − 2x + 2 = 2x + 14.",
        "explanation": "4(x + 3) = 4x + 12. Puis −2(x − 1) = −2x + 2, car (−2) × (−1) = 2. On regroupe : 4x − 2x = 2x et 12 + 2 = 14."
      }
    ]
  },
  {
    "id": "1AC-math-6",
    "levelId": "1AC",
    "subjectId": "math",
    "title": "La symétrie centrale",
    "lang": "fr",
    "objectives": [
      "Construire le symétrique d’un point, d’un segment, d’une droite et d’une figure",
      "Connaître les propriétés de conservation",
      "Reconnaître le centre de symétrie d’une figure",
      "Distinguer symétrie centrale et symétrie axiale"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Prends une carte à jouer, par exemple la dame, et fais-lui faire un demi-tour : tu retrouves la même image. De nombreux zelliges et motifs de tapis marocains ont la même propriété. On dit que ces figures ont un centre de symétrie. La transformation qui correspond au demi-tour s’appelle la symétrie centrale."
      },
      {
        "type": "h",
        "text": "1. Le symétrique d’un point"
      },
      {
        "type": "rule",
        "text": "Le symétrique d’un point M par rapport à un point O est le point M’ tel que O soit le milieu du segment [MM’]. Le point O est le centre de la symétrie. Il est son propre symétrique."
      },
      {
        "type": "p",
        "text": "Autrement dit, M, O et M’ sont alignés, et OM = OM’. Si M’ est le symétrique de M, alors M est aussi le symétrique de M’ par rapport à O."
      },
      {
        "type": "p",
        "text": "Construction du symétrique de M par rapport à O :"
      },
      {
        "type": "list",
        "items": [
          "Tracer la demi-droite [MO) et la prolonger au-delà de O.",
          "Avec le compas pointé en O, prendre l’ouverture OM.",
          "Reporter cette longueur de l’autre côté de O, sur la demi-droite.",
          "Nommer M’ le point obtenu et coder les longueurs égales."
        ]
      },
      {
        "type": "h",
        "text": "2. Le symétrique des figures usuelles"
      },
      {
        "type": "list",
        "items": [
          "Segment : un segment parallèle et de même longueur. On construit les symétriques de ses deux extrémités. Si la droite qui porte le segment passe par O, son image est sur la même droite.",
          "Droite : une droite parallèle. Si la droite passe par O, elle est sa propre image.",
          "Cercle : un cercle de même rayon, dont le centre est le symétrique du centre.",
          "Angle : un angle de même mesure.",
          "Triangle ou polygone : on construit le symétrique de chaque sommet, puis on relie dans le même ordre."
        ]
      },
      {
        "type": "h",
        "text": "3. Les propriétés de conservation"
      },
      {
        "type": "rule",
        "text": "La symétrie centrale conserve les longueurs, les mesures d’angles, les aires, l’alignement et les milieux. Une figure et son symétrique sont superposables."
      },
      {
        "type": "rule",
        "text": "Le symétrique d’une droite par rapport à un point est une droite qui lui est parallèle."
      },
      {
        "type": "h",
        "text": "4. Le centre de symétrie d’une figure"
      },
      {
        "type": "p",
        "text": "Un point O est le centre de symétrie d’une figure si le symétrique de cette figure par rapport à O est la figure elle-même."
      },
      {
        "type": "list",
        "items": [
          "Segment : son milieu.",
          "Cercle : son centre.",
          "Parallélogramme, et donc rectangle, losange et carré : le point d’intersection des diagonales.",
          "Triangle : il n’a jamais de centre de symétrie, même s’il est équilatéral."
        ]
      },
      {
        "type": "h",
        "text": "5. Symétrie axiale ou centrale ?"
      },
      {
        "type": "p",
        "text": "La symétrie axiale se fait par rapport à une droite : c’est un pliage. La symétrie centrale se fait par rapport à un point : c’est un demi-tour. Les lettres aident à voir la différence. A et M ont un axe de symétrie, mais pas de centre. N, S et Z ont un centre, mais pas d’axe. H, I, O et X, écrites régulièrement, ont les deux."
      },
      {
        "type": "h",
        "text": "6. Méthode : utiliser la symétrie dans une démonstration"
      },
      {
        "type": "list",
        "items": [
          "Repérer le centre et les couples de points symétriques.",
          "Écrire quel objet est l’image de quel autre.",
          "Citer la propriété de conservation.",
          "Conclure sur la longueur, l’angle ou le parallélisme."
        ]
      },
      {
        "type": "h",
        "text": "7. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. O est un point et OM = 3,5 cm. M’ est le symétrique de M par rapport à O. O est le milieu de [MM’], donc OM’ = 3,5 cm et MM’ = 2 × 3,5 = 7 cm."
      },
      {
        "type": "example",
        "text": "Exemple 2. Le triangle A’B’C’ est le symétrique de ABC par rapport à O. On sait que AB = 5 cm et Â = 48°. La symétrie conserve les longueurs et les angles : A’B’ = 5 cm et Â’ = 48°. De plus, (A’B’) est parallèle à (AB)."
      },
      {
        "type": "example",
        "text": "Exemple 3. [AC] et [BD] ont le même milieu O. Par la symétrie de centre O, A a pour image C et B a pour image D. Le segment [AB] a donc pour image [CD]. On conclut : AB = CD et (AB) est parallèle à (CD). Le quadrilatère ABCD est un parallélogramme (si les points ne sont pas alignés)."
      },
      {
        "type": "h",
        "text": "8. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Placer M’ du même côté que M : il doit être de l’autre côté de O.",
          "Confondre OM et MM’ : la distance MM’ est le double de OM.",
          "Croire qu’une figure qui a des axes de symétrie a toujours un centre : un triangle équilatéral a trois axes, mais pas de centre.",
          "Retourner la figure comme dans un miroir : ici, on la fait tourner d’un demi-tour."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "M’ est le symétrique de M par rapport à O lorsque O est le milieu de [MM’]. La symétrie centrale conserve longueurs, angles, aires et alignement, et transforme une droite en une droite parallèle. Le parallélogramme a un centre de symétrie : le point où ses diagonales se coupent."
      },
      {
        "type": "tip",
        "text": "Pour vérifier ta construction, tourne ton cahier à l’envers : la figure entière, avec son image, doit garder le même aspect."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "M’ est le symétrique de M par rapport à O. Alors…",
        "choices": [
          "O est le milieu de [MM’]",
          "M est le milieu de [OM’]",
          "MO = 2 × MM’"
        ],
        "answer": 0,
        "explanation": "C’est la définition : O est le milieu de [MM’]. Donc MM’ = 2 × MO, et non l’inverse."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "A et A’ sont symétriques par rapport à O et OA = 4,5 cm. Calcule AA’.",
        "answer": 9,
        "unit": "cm",
        "explanation": "O est le milieu de [AA’] : AA’ = 2 × 4,5 = 9 cm."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "E et E’ sont symétriques par rapport à O et EE’ = 13 cm. Calcule OE.",
        "answer": 6.5,
        "unit": "cm",
        "explanation": "O est le milieu de [EE’] : OE = 13 ÷ 2 = 6,5 cm."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Le symétrique d’une droite par rapport à un point est une droite qui lui est parallèle.",
        "answer": true,
        "explanation": "Vrai : c’est une propriété de la symétrie centrale. Si la droite passe par le centre, elle est confondue avec son image."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Laquelle de ces figures possède un centre de symétrie ?",
        "choices": [
          "Un triangle équilatéral",
          "Un triangle isocèle",
          "Un parallélogramme"
        ],
        "answer": 2,
        "explanation": "Le centre de symétrie du parallélogramme est le point d’intersection de ses diagonales. Aucun triangle n’a de centre de symétrie."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Un triangle a une aire de 24 cm². Quelle est l’aire de son symétrique par rapport à un point ?",
        "answer": 24,
        "unit": "cm²",
        "explanation": "La symétrie centrale conserve les aires : l’aire reste 24 cm²."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Laquelle de ces lettres majuscules a un centre de symétrie ?",
        "choices": [
          "A",
          "Z",
          "M",
          "T"
        ],
        "answer": 1,
        "explanation": "Si l’on fait faire un demi-tour à la lettre Z, on retrouve Z. Les lettres A, M et T n’ont qu’un axe de symétrie."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Un cercle de centre I a un rayon de 3 cm. Quel est le diamètre de son symétrique par rapport à un point O ?",
        "answer": 6,
        "unit": "cm",
        "explanation": "L’image est un cercle de même rayon, 3 cm. Son diamètre est 2 × 3 = 6 cm."
      },
      {
        "id": "q9",
        "type": "tf",
        "prompt": "Si B est le symétrique de A par rapport à O, alors A est le symétrique de B par rapport à O.",
        "answer": true,
        "explanation": "Vrai : dans les deux cas, O est le milieu du segment [AB]."
      },
      {
        "id": "q10",
        "type": "text",
        "prompt": "Quel est le symétrique du centre O par rapport à O ? Donne le nom du point.",
        "accept": [
          "O",
          "le point O",
          "lui-même",
          "O lui-même"
        ],
        "explanation": "Le centre est son propre symétrique : on dit que c’est un point invariant."
      },
      {
        "id": "q11",
        "type": "number",
        "prompt": "A’B’C’ est le symétrique de ABC par rapport à O. AB = 4 cm, BC = 6 cm et AC = 7 cm. Calcule le périmètre de A’B’C’.",
        "answer": 17,
        "unit": "cm",
        "explanation": "Les longueurs sont conservées : 4 + 6 + 7 = 17 cm."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "ABC est un triangle et I est le milieu de [BC]. D est le symétrique de A par rapport à I. Montre que AB = CD et que (AB) est parallèle à (CD).",
        "points": 2,
        "modelAnswer": "I est le milieu de [BC], donc C est le symétrique de B par rapport à I. D est le symétrique de A par rapport à I. Le segment [AB] a donc pour image le segment [DC]. La symétrie centrale conserve les longueurs, donc AB = CD. L’image d’une droite est une droite parallèle, donc (AB) est parallèle à (CD).",
        "explanation": "On cherche d’abord l’image de chaque extrémité, puis on applique deux propriétés : conservation des longueurs et parallélisme."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Explique la différence entre la symétrie axiale et la symétrie centrale, avec une figure qui possède un axe mais pas de centre, et une autre qui possède un centre mais pas d’axe.",
        "points": 2,
        "modelAnswer": "La symétrie axiale se fait par rapport à une droite et correspond à un pliage. La symétrie centrale se fait par rapport à un point et correspond à un demi-tour. Le triangle isocèle (non équilatéral) a un axe mais pas de centre. Un parallélogramme qui n’est ni un rectangle ni un losange a un centre mais pas d’axe.",
        "explanation": "Il faut citer la droite et le point, puis donner un exemple correct pour chaque cas."
      }
    ]
  },
  {
    "id": "1AC-math-o8",
    "levelId": "1AC",
    "subjectId": "math",
    "title": "Les équations",
    "lang": "fr",
    "objectives": [
      "Comprendre ce qu’est une équation et une solution",
      "Résoudre des équations du type x + a = b, ax = b et ax + b = c",
      "Résoudre une équation avec l’inconnue dans les deux membres",
      "Mettre un problème en équation"
    ],
    "lesson": [
      {
        "type": "p",
        "text": "Mbarek pense à un nombre. Il le multiplie par 3, ajoute 5 et trouve 20. Quel est ce nombre ? On peut essayer au hasard, mais il existe une méthode sûre : appeler x le nombre cherché et écrire 3x + 5 = 20. Cette égalité est une équation."
      },
      {
        "type": "h",
        "text": "1. Le vocabulaire"
      },
      {
        "type": "rule",
        "text": "Une équation est une égalité qui contient un nombre inconnu, souvent noté x. Une solution est une valeur de x pour laquelle l’égalité est vraie. Résoudre une équation, c’est trouver toutes ses solutions."
      },
      {
        "type": "p",
        "text": "L’expression à gauche du signe = est le premier membre, celle de droite le second membre. Pour tester une valeur, on remplace x dans chaque membre, puis on compare. Le nombre 2 est-il solution de 5x + 1 = 11 ? On a 5 × 2 + 1 = 11 : oui."
      },
      {
        "type": "h",
        "text": "2. Les deux règles de résolution"
      },
      {
        "type": "p",
        "text": "Imagine une balance à deux plateaux en équilibre. Si l’on ajoute ou si l’on enlève la même masse des deux côtés, elle reste en équilibre. Une équation se comporte de la même façon."
      },
      {
        "type": "rule",
        "text": "Règle 1 : on obtient une équation ayant les mêmes solutions en ajoutant ou en soustrayant un même nombre aux deux membres. Règle 2 : on obtient une équation ayant les mêmes solutions en multipliant ou en divisant les deux membres par un même nombre différent de 0."
      },
      {
        "type": "h",
        "text": "3. Les équations de base"
      },
      {
        "type": "rule",
        "text": "x + a = b donne x = b − a. x − a = b donne x = b + a. Si a est différent de 0, ax = b donne x = b ÷ a."
      },
      {
        "type": "p",
        "text": "On passe d’une ligne à l’autre avec l’opération inverse : soustraire pour défaire une addition, diviser pour défaire une multiplication."
      },
      {
        "type": "h",
        "text": "4. Méthode pour résoudre ax + b = cx + d"
      },
      {
        "type": "list",
        "items": [
          "Développer et réduire chaque membre si nécessaire.",
          "Regrouper les termes en x dans un membre.",
          "Regrouper les nombres connus dans l’autre membre.",
          "Réduire, puis diviser par le nombre qui multiplie x.",
          "Vérifier en remplaçant x dans l’équation de départ, puis conclure."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Résoudre x + 7 = 3. On soustrait 7 aux deux membres : x = 3 − 7 = −4. Vérification : −4 + 7 = 3. La solution est −4."
      },
      {
        "type": "example",
        "text": "Exemple 2. Résoudre 3x + 5 = 20. On soustrait 5 : 3x = 15. On divise par 3 : x = 5. Vérification : 3 × 5 + 5 = 20. Mbarek avait pensé au nombre 5."
      },
      {
        "type": "example",
        "text": "Exemple 3. Résoudre 7x − 4 = 2x + 11. On soustrait 2x : 5x − 4 = 11. On ajoute 4 : 5x = 15. On divise par 5 : x = 3. Vérification : 7 × 3 − 4 = 17 et 2 × 3 + 11 = 17. La solution est 3."
      },
      {
        "type": "example",
        "text": "Exemple 4. Résoudre 2(x − 1) = 9. On développe : 2x − 2 = 9. Puis 2x = 11, donc x = 11 ÷ 2 = 5,5. Une solution n’est pas toujours un nombre entier."
      },
      {
        "type": "h",
        "text": "6. Mettre un problème en équation"
      },
      {
        "type": "list",
        "items": [
          "Choisir l’inconnue et l’écrire : « Soit x le prix d’un cahier ».",
          "Traduire l’énoncé par une équation.",
          "Résoudre l’équation.",
          "Vérifier que la réponse convient à la situation, puis répondre par une phrase."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 5. Un père a 41 ans et sa fille 11 ans. Dans combien d’années aura-t-il le double de l’âge de sa fille ? Soit x ce nombre d’années. Le père aura 41 + x et la fille 11 + x. Équation : 41 + x = 2(11 + x), soit 41 + x = 22 + 2x. On soustrait x, puis 22 : 19 = x. Vérification : 60 ans et 30 ans. Ce sera dans 19 ans."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Modifier un seul membre : ce que l’on fait à gauche, on le fait à droite.",
          "Transformer 4x = 12 en x = 12 − 4 : x est multiplié par 4, il faut diviser, donc x = 3.",
          "Oublier le signe : −2x = 10 donne x = 10 ÷ (−2) = −5.",
          "S’arrêter à la valeur de x sans répondre à la question du problème."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Une équation est une égalité avec une inconnue. On peut ajouter, soustraire, multiplier ou diviser les deux membres par un même nombre (différent de 0 pour multiplier ou diviser). On isole x, on vérifie, on conclut."
      },
      {
        "type": "tip",
        "text": "La vérification prend dix secondes et te donne une vraie certitude. Peu d’exercices permettent de savoir soi-même que l’on a juste : profites-en."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Résous l’équation x + 13 = 31. Donne x.",
        "answer": 18,
        "explanation": "On soustrait 13 aux deux membres : x = 31 − 13 = 18. Vérification : 18 + 13 = 31."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Résous l’équation x − 9 = −4. Donne x.",
        "answer": 5,
        "explanation": "On ajoute 9 aux deux membres : x = −4 + 9 = 5. Vérification : 5 − 9 = −4."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Résous l’équation 7x = 56. Donne x.",
        "answer": 8,
        "explanation": "On divise les deux membres par 7 : x = 56 ÷ 7 = 8."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Le nombre 2 est solution de l’équation 5x + 1 = 12.",
        "answer": false,
        "explanation": "Faux : 5 × 2 + 1 = 11, et 11 est différent de 12."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Résous l’équation 4x − 3 = 25. Donne x.",
        "answer": 7,
        "explanation": "On ajoute 3 : 4x = 28. On divise par 4 : x = 7. Vérification : 4 × 7 − 3 = 25."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Résous l’équation −3x = 18. Donne x.",
        "answer": -6,
        "explanation": "On divise par −3 : x = 18 ÷ (−3) = −6. Vérification : (−3) × (−6) = 18."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Pour résoudre 5x = 20, il faut…",
        "choices": [
          "soustraire 5 aux deux membres",
          "ajouter 5 aux deux membres",
          "diviser les deux membres par 5"
        ],
        "answer": 2,
        "explanation": "x est multiplié par 5. L’opération inverse est la division : x = 20 ÷ 5 = 4."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Résous l’équation 6x + 1 = 4x + 9. Donne x.",
        "answer": 4,
        "explanation": "On soustrait 4x : 2x + 1 = 9. On soustrait 1 : 2x = 8. Donc x = 4. Vérification : 6 × 4 + 1 = 25 et 4 × 4 + 9 = 25."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Résous l’équation 3(x + 2) = 21. Donne x.",
        "answer": 5,
        "explanation": "On développe : 3x + 6 = 21. Puis 3x = 15 et x = 5. Vérification : 3 × (5 + 2) = 21."
      },
      {
        "id": "q10",
        "type": "qcm",
        "prompt": "« Le double d’un nombre x, augmenté de 7, est égal à 19. » Quelle équation traduit cette phrase ?",
        "choices": [
          "2(x + 7) = 19",
          "2x + 7 = 19",
          "x + 2 + 7 = 19",
          "2x − 7 = 19"
        ],
        "answer": 1,
        "explanation": "Le double de x est 2x ; augmenté de 7 donne 2x + 7. La solution est x = 6."
      },
      {
        "id": "q11",
        "type": "number",
        "prompt": "Souad achète 3 cahiers identiques et paie 10 DH de livraison. Elle paie 46 DH en tout. Quel est le prix d’un cahier ?",
        "answer": 12,
        "unit": "DH",
        "explanation": "Soit x le prix d’un cahier : 3x + 10 = 46, donc 3x = 36 et x = 12. Un cahier coûte 12 DH."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Un rectangle a une longueur qui dépasse sa largeur de 4 cm. Son périmètre est 32 cm. Trouve ses dimensions à l’aide d’une équation.",
        "points": 2,
        "modelAnswer": "Soit x la largeur en cm. La longueur est x + 4. Périmètre : 2(x + x + 4) = 32, soit 4x + 8 = 32. Donc 4x = 24 et x = 6. La largeur est 6 cm et la longueur 10 cm. Vérification : 2 × (6 + 10) = 32.",
        "explanation": "On choisit la largeur comme inconnue, on exprime la longueur avec x, puis on utilise la formule du périmètre."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Trois nombres entiers consécutifs ont pour somme 72. Quels sont ces nombres ?",
        "points": 2,
        "modelAnswer": "Soit x le plus petit. Les suivants sont x + 1 et x + 2. Équation : x + (x + 1) + (x + 2) = 72, soit 3x + 3 = 72. Donc 3x = 69 et x = 23. Les nombres sont 23, 24 et 25. Vérification : 23 + 24 + 25 = 72.",
        "explanation": "Consécutifs signifie qui se suivent : chacun vaut un de plus que le précédent. On réduit la somme, puis on résout."
      }
    ]
  }
];
