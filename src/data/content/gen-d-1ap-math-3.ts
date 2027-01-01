import type { Chapter } from '../types';

export const GEN_D_1AP_MATH_3: Chapter[] = [
  {
    id: "1AP-math-2",
    levelId: "1AP",
    subjectId: "math",
    title: "Les nombres de 51 à 100",
    lang: "fr",
    objectives: [
      "Lire et écrire les nombres de 51 à 100",
      "Trouver les dizaines et les unités d’un nombre",
      "Compter de 1 en 1 et de 10 en 10 jusqu’à 100"
    ],
    lesson: [
      {
        type: "p",
        text: "Au village, Tamou range des noix. Elle fait des sacs de 10 noix. Elle a 6 sacs pleins et 3 noix toutes seules. Combien de noix a-t-elle ?"
      },
      {
        type: "h",
        text: "Les dizaines et les unités"
      },
      {
        type: "p",
        text: "Un sac de 10 noix, c’est une dizaine. Une noix toute seule, c’est une unité. Tamou a 6 dizaines et 3 unités. Elle a 63 noix."
      },
      {
        type: "rule",
        text: "10 unités font 1 dizaine. Dans 63, le chiffre 6 dit les dizaines et le chiffre 3 dit les unités. 63 = 60 + 3."
      },
      {
        type: "h",
        text: "Je lis les dizaines"
      },
      {
        type: "list",
        items: [
          "50 : cinquante (5 dizaines)",
          "60 : soixante (6 dizaines)",
          "70 : soixante-dix (7 dizaines)",
          "80 : quatre-vingts (8 dizaines)",
          "90 : quatre-vingt-dix (9 dizaines)",
          "100 : cent (10 dizaines)"
        ]
      },
      {
        type: "h",
        text: "Les noms un peu spéciaux"
      },
      {
        type: "p",
        text: "Après soixante-neuf, on dit soixante-dix, soixante et onze, soixante-douze, soixante-treize… Après quatre-vingt-neuf, on dit quatre-vingt-dix, quatre-vingt-onze, quatre-vingt-douze… jusqu’à quatre-vingt-dix-neuf. Puis vient cent !"
      },
      {
        type: "rule",
        text: "100, c’est 10 dizaines. 100 vient juste après 99."
      },
      {
        type: "h",
        text: "Comment faire pour écrire un nombre ?"
      },
      {
        type: "list",
        items: [
          "1. Je compte les paquets de 10 : ce sont les dizaines.",
          "2. Je compte ce qui reste : ce sont les unités.",
          "3. J’écris d’abord les dizaines, à gauche, puis les unités, à droite."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 5 paquets de 10 crayons et 4 crayons seuls. 5 dizaines et 4 unités : j’écris 54."
      },
      {
        type: "example",
        text: "Exemple 2 : 8 dizaines et 0 unité. J’écris 80. Le 0 dit qu’il n’y a pas d’unité seule."
      },
      {
        type: "example",
        text: "Exemple 3 : je continue la suite 76, 77, 78, 79… Après 79, j’ai une dizaine de plus : 80."
      },
      {
        type: "p",
        text: "Attention : 67 et 76 ne sont pas pareils. Dans 67, il y a 6 dizaines. Dans 76, il y a 7 dizaines. Je regarde bien la place des chiffres."
      },
      {
        type: "rule",
        text: "Je retiens : à gauche les dizaines, à droite les unités."
      },
      {
        type: "tip",
        text: "Fais des paquets de 10 avec des bâtonnets ou des haricots : compter devient facile !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Combien y a-t-il de dizaines dans 74 ?",
        answer: 7,
        explanation: "Dans 74, le chiffre de gauche est 7. Il y a 7 dizaines et 4 unités."
      },
      {
        id: "q2",
        type: "number",
        prompt: "6 dizaines et 2 unités, c’est quel nombre ?",
        answer: 62,
        explanation: "J’écris les dizaines à gauche et les unités à droite : 62."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Quel nombre vient juste après 59 ?",
        answer: 60,
        explanation: "59 et encore 1, cela fait 6 dizaines : 60."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Comment écrit-on « soixante-dix » ?",
        choices: [
          "60",
          "17",
          "70"
        ],
        answer: 2,
        explanation: "Soixante-dix, c’est 7 dizaines : 70."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Complète la suite : 70, 80, … Quel est le nombre suivant ?",
        answer: 90,
        explanation: "On compte de 10 en 10. Après 80, on dit 90."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "100, c’est 10 dizaines.",
        answer: true,
        explanation: "10 paquets de 10 font 100."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Dans 85, que dit le chiffre 5 ?",
        choices: [
          "les dizaines",
          "les unités",
          "les centaines"
        ],
        answer: 1,
        explanation: "Le chiffre de droite dit les unités : 85, c’est 8 dizaines et 5 unités."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Écris en chiffres : quatre-vingt-douze.",
        answer: 92,
        explanation: "Quatre-vingt-douze, c’est 80 + 12 = 92."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Idder a 9 boîtes de 10 perles et 6 perles seules. Combien a-t-il de perles ?",
        answer: 96,
        unit: "perles",
        explanation: "9 dizaines et 6 unités : 90 + 6 = 96 perles."
      }
    ]
  },
  {
    id: "1AP-math-o16",
    levelId: "1AP",
    subjectId: "math",
    title: "Comparer les nombres de 0 à 100",
    lang: "fr",
    objectives: [
      "Dire quel nombre est le plus grand ou le plus petit",
      "Utiliser les signes <, > et =",
      "Ranger des nombres dans l’ordre"
    ],
    lesson: [
      {
        type: "p",
        text: "À la cueillette des olives, Brahim a rempli 47 pots et Ourida 52 pots. Qui a rempli le plus de pots ? Pour le savoir, on compare 47 et 52."
      },
      {
        type: "h",
        text: "Les signes"
      },
      {
        type: "list",
        items: [
          "< se lit « est plus petit que » : 3 < 8",
          "> se lit « est plus grand que » : 8 > 3",
          "= se lit « est égal à » : 5 = 5"
        ]
      },
      {
        type: "p",
        text: "Le signe ouvre sa grande bouche du côté du plus grand nombre."
      },
      {
        type: "h",
        text: "Je regarde d’abord les dizaines"
      },
      {
        type: "rule",
        text: "Pour comparer deux nombres à deux chiffres, je compare d’abord les dizaines. Le nombre qui a le plus de dizaines est le plus grand."
      },
      {
        type: "rule",
        text: "Si les dizaines sont égales, je compare les unités."
      },
      {
        type: "h",
        text: "Comment faire ?"
      },
      {
        type: "list",
        items: [
          "1. Je regarde le chiffre des dizaines de chaque nombre.",
          "2. S’ils sont différents, j’ai trouvé !",
          "3. S’ils sont égaux, je regarde les unités.",
          "4. J’écris le bon signe."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 47 et 52. 4 dizaines, c’est moins que 5 dizaines. Donc 47 < 52. Ourida a rempli le plus de pots."
      },
      {
        type: "example",
        text: "Exemple 2 : 63 et 68. Les dizaines sont égales : 6 et 6. Je regarde les unités : 3 est plus petit que 8. Donc 63 < 68."
      },
      {
        type: "example",
        text: "Exemple 3 : je range 71, 17 et 77 du plus petit au plus grand. 17 a 1 dizaine : c’est le plus petit. 71 et 77 ont 7 dizaines. 1 < 7, donc 71 < 77. Je range : 17, 71, 77."
      },
      {
        type: "p",
        text: "Attention : dans 39 et 41, le 9 est un grand chiffre, mais il dit seulement les unités. 3 dizaines, c’est moins que 4 dizaines. Donc 39 < 41. Un nombre à un chiffre, comme 9, est plus petit qu’un nombre à deux chiffres, comme 10."
      },
      {
        type: "rule",
        text: "Je retiens : les dizaines d’abord, les unités après. Et 100 est plus grand que tous les nombres à deux chiffres."
      },
      {
        type: "tip",
        text: "Lis bien le chiffre de gauche en premier : il te donne souvent la réponse."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Quel signe faut-il mettre ? 72 … 27",
        choices: [
          "<",
          "=",
          ">"
        ],
        answer: 2,
        explanation: "7 dizaines, c’est plus que 2 dizaines : 72 > 27."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Quel signe faut-il mettre ? 54 … 59",
        choices: [
          "<",
          ">",
          "="
        ],
        answer: 0,
        explanation: "Les dizaines sont égales. 4 est plus petit que 9 : 54 < 59."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Quel est le plus grand nombre : 89, 98 ou 80 ?",
        answer: 98,
        explanation: "98 a 9 dizaines. 89 et 80 ont 8 dizaines. Le plus grand est 98."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "100 est plus grand que 99.",
        answer: true,
        explanation: "100 vient juste après 99 : il est plus grand."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "39 est plus grand que 41.",
        answer: false,
        explanation: "3 dizaines, c’est moins que 4 dizaines : 39 < 41."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel nombre vient juste avant 70 ?",
        answer: 69,
        explanation: "Avant 70, il y a 69 : 6 dizaines et 9 unités."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Quelle liste va du plus petit au plus grand ?",
        choices: [
          "64, 46, 60",
          "46, 60, 64",
          "60, 64, 46"
        ],
        answer: 1,
        explanation: "46 a 4 dizaines : il est le premier. Puis 60 et 64, car 0 < 4."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Quel est le plus petit nombre : 35, 53 ou 33 ?",
        answer: 33,
        explanation: "35 et 33 ont 3 dizaines. 3 unités, c’est moins que 5 unités. Le plus petit est 33."
      },
      {
        id: "q9",
        type: "text",
        prompt: "Aïssa a 65 billes et Batoul a 56 billes. Qui a le plus de billes ?",
        accept: [
          "Aïssa",
          "Aissa"
        ],
        explanation: "65 a 6 dizaines et 56 a 5 dizaines : 65 > 56. C’est Aïssa."
      }
    ]
  },
  {
    id: "1AP-math-o17",
    levelId: "1AP",
    subjectId: "math",
    title: "Utiliser la règle",
    lang: "fr",
    objectives: [
      "Bien tenir la règle",
      "Tracer un trait droit",
      "Relier des points avec la règle"
    ],
    lesson: [
      {
        type: "p",
        text: "Houssine veut dessiner une maison avec un toit bien droit. À main levée, son trait fait des vagues. Quel outil peut l’aider ? La règle !"
      },
      {
        type: "h",
        text: "À quoi sert la règle ?"
      },
      {
        type: "rule",
        text: "La règle sert à tracer des traits droits. Elle sert aussi à relier des points."
      },
      {
        type: "p",
        text: "Avec l’œil, je peux dire si un trait est droit ou courbe. Pour vérifier, je pose la règle contre le trait : s’il suit bien le bord de la règle, il est droit."
      },
      {
        type: "h",
        text: "Comment tracer un trait droit ?"
      },
      {
        type: "list",
        items: [
          "1. Je pose la règle bien à plat sur la feuille.",
          "2. J’appuie sur la règle avec une main, les doigts écartés, loin du bord.",
          "3. Je prends un crayon bien taillé dans l’autre main.",
          "4. Je glisse le crayon le long du bord, sans appuyer trop fort.",
          "5. Je soulève la règle doucement."
        ]
      },
      {
        type: "h",
        text: "Comment relier deux points ?"
      },
      {
        type: "rule",
        text: "Pour relier deux points, je place le bord de la règle tout contre les deux points. Puis je trace d’un point à l’autre."
      },
      {
        type: "example",
        text: "Exemple 1 : je relie le point A et le point B. Je place la règle contre A et contre B. Je pars de A et je m’arrête à B. J’obtiens 1 trait droit."
      },
      {
        type: "example",
        text: "Exemple 2 : j’ai 3 points qui ne sont pas sur la même ligne. Je relie A et B, puis B et C, puis C et A. J’ai tracé 3 traits. C’est un triangle !"
      },
      {
        type: "example",
        text: "Exemple 3 : pour la maison de Houssine, je trace un carré avec 4 traits, puis le toit avec 2 traits. En tout : 4 + 2 = 6 traits."
      },
      {
        type: "p",
        text: "Attention : si la règle bouge, le trait se casse. Si un doigt dépasse du bord, le trait fait une bosse. Si la règle touche un seul point, le trait passe à côté de l’autre. Ce n’est pas grave : je gomme et je recommence."
      },
      {
        type: "rule",
        text: "Je retiens : je pose, je tiens bien, je trace le long du bord."
      },
      {
        type: "tip",
        text: "Prends ton temps et tiens bien ta règle : tes traits seront de plus en plus beaux !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "À quoi sert la règle ?",
        choices: [
          "à colorier",
          "à tracer des traits droits",
          "à effacer"
        ],
        answer: 1,
        explanation: "Le crayon suit le bord de la règle : le trait est bien droit."
      },
      {
        id: "q2",
        type: "tf",
        prompt: "Pendant que je trace, la règle peut bouger.",
        answer: false,
        explanation: "Si la règle bouge, le trait n’est plus droit. Je la tiens bien."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Pour relier deux points, où est-ce que je place la règle ?",
        choices: [
          "contre les deux points",
          "contre un seul point",
          "à côté de la feuille"
        ],
        answer: 0,
        explanation: "Le bord de la règle doit toucher les deux points : le trait passe alors par les deux."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Combien de traits faut-il pour tracer un triangle ?",
        answer: 3,
        unit: "traits",
        explanation: "Un triangle a 3 côtés. Il faut donc 3 traits."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Avec quoi est-ce que je trace le long de la règle ?",
        choices: [
          "une gomme",
          "des ciseaux",
          "un crayon"
        ],
        answer: 2,
        explanation: "Le crayon bien taillé laisse un trait fin."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Combien de traits faut-il pour tracer un carré ?",
        answer: 4,
        unit: "traits",
        explanation: "Un carré a 4 côtés. Il faut donc 4 traits."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Le bord d’une règle est droit.",
        answer: true,
        explanation: "C’est pour cela que la règle nous aide à tracer des traits droits."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Où est-ce que je mets mes doigts sur la règle ?",
        choices: [
          "sur le bord où je trace",
          "sous la feuille",
          "sur la règle, loin du bord"
        ],
        answer: 2,
        explanation: "Si un doigt dépasse du bord, le crayon tourne autour et le trait fait une bosse."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Je trace un carré et un triangle, séparés. Combien de traits en tout ?",
        answer: 7,
        unit: "traits",
        explanation: "4 traits pour le carré et 3 traits pour le triangle : 4 + 3 = 7."
      }
    ]
  },
  {
    id: "1AP-math-o18",
    levelId: "1AP",
    subjectId: "math",
    title: "Estimer et comparer des masses",
    lang: "fr",
    objectives: [
      "Utiliser les mots lourd, léger, plus lourd que, plus léger que",
      "Estimer avec ses mains quel objet est le plus lourd",
      "Lire le résultat d’une balance à plateaux"
    ],
    lesson: [
      {
        type: "p",
        text: "Au souk, Safia porte une pastèque et son petit frère Habib porte une orange. Qui porte le fruit le plus lourd ? Comment en être sûr ?"
      },
      {
        type: "h",
        text: "Lourd ou léger ?"
      },
      {
        type: "p",
        text: "Un objet lourd est difficile à soulever, comme un sac de farine. Un objet léger est facile à soulever, comme une plume. La masse dit si un objet est lourd ou léger."
      },
      {
        type: "h",
        text: "J’estime avec mes mains"
      },
      {
        type: "p",
        text: "Je prends un objet dans chaque main. Je sens lequel tire le plus vers le bas. C’est le plus lourd. Estimer, c’est donner une réponse avant de vérifier."
      },
      {
        type: "h",
        text: "Je vérifie avec la balance"
      },
      {
        type: "rule",
        text: "Sur une balance à plateaux, le plateau qui descend porte l’objet le plus lourd. Le plateau qui monte porte l’objet le plus léger."
      },
      {
        type: "rule",
        text: "Si les deux plateaux sont à la même hauteur, les deux objets ont la même masse."
      },
      {
        type: "h",
        text: "Comment faire ?"
      },
      {
        type: "list",
        items: [
          "1. Je regarde les deux objets et j’estime.",
          "2. Je pose un objet sur chaque plateau.",
          "3. J’attends que la balance ne bouge plus.",
          "4. Je regarde quel plateau descend."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : la pastèque et l’orange. Le plateau de la pastèque descend. La pastèque est plus lourde que l’orange. Safia porte le fruit le plus lourd."
      },
      {
        type: "example",
        text: "Exemple 2 : un cahier sur un plateau, un autre cahier pareil sur l’autre. Les plateaux sont à la même hauteur. Les cahiers ont la même masse."
      },
      {
        type: "example",
        text: "Exemple 3 : le livre est plus lourd que la trousse. La trousse est plus lourde que la gomme. Je range du plus léger au plus lourd : la gomme, la trousse, le livre."
      },
      {
        type: "p",
        text: "Attention : un gros objet n’est pas toujours le plus lourd. Un grand ballon de baudruche est gros, mais il est léger. Une petite pierre peut être plus lourde que lui !"
      },
      {
        type: "rule",
        text: "Je retiens : ça descend, c’est plus lourd. Ça monte, c’est plus léger. À la même hauteur, c’est la même masse."
      },
      {
        type: "tip",
        text: "À la maison, prends une pomme de terre et une cuillère dans tes mains et devine : laquelle est la plus lourde ?"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Qu’est-ce qui est le plus lourd ?",
        choices: [
          "une plume",
          "une feuille de papier",
          "un sac de farine"
        ],
        answer: 2,
        explanation: "Le sac de farine est difficile à soulever. La plume et la feuille sont très légères."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Sur la balance, le plateau du livre descend et celui de la gomme monte. Quel objet est le plus léger ?",
        choices: [
          "la gomme",
          "le livre",
          "ils ont la même masse"
        ],
        answer: 0,
        explanation: "Le plateau qui monte porte l’objet le plus léger : c’est la gomme."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Le plus gros objet est toujours le plus lourd.",
        answer: false,
        explanation: "Un ballon de baudruche est gros mais léger. Une petite pierre peut être plus lourde."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Si les deux plateaux sont à la même hauteur, les objets ont la même masse.",
        answer: true,
        explanation: "Aucun plateau ne descend : aucun objet n’est plus lourd que l’autre."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Quel objet est le plus léger ?",
        choices: [
          "une chaise",
          "une plume",
          "un cartable plein"
        ],
        answer: 1,
        explanation: "On soulève une plume sans effort, et même un souffle la fait voler."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Quel outil sert à comparer des masses ?",
        choices: [
          "la règle",
          "l’horloge",
          "la balance"
        ],
        answer: 2,
        explanation: "La balance compare les masses. La règle sert à tracer et l’horloge donne l’heure."
      },
      {
        id: "q7",
        type: "text",
        prompt: "Le melon est plus lourd que la poire. La poire est plus lourde que la fraise. Quel fruit est le plus lourd ?",
        accept: [
          "le melon",
          "melon",
          "un melon"
        ],
        explanation: "Le melon est plus lourd que la poire, et la poire est plus lourde que la fraise. Le melon est donc le plus lourd."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Une poire a la même masse que 3 petits cubes pareils. Combien de cubes ont la même masse que 2 poires pareilles ?",
        answer: 6,
        unit: "cubes",
        explanation: "3 cubes pour la première poire et 3 cubes pour la deuxième : 3 + 3 = 6."
      }
    ]
  },
  {
    id: "1AP-math-o19",
    levelId: "1AP",
    subjectId: "math",
    title: "Classer des objets selon un critère",
    lang: "fr",
    objectives: [
      "Comprendre ce qu’est un critère",
      "Classer des objets par couleur, par forme ou par taille",
      "Trouver le critère d’un classement"
    ],
    lesson: [
      {
        type: "p",
        text: "Jouda vide sa boîte de boutons sur la table. Il y en a partout : des rouges, des bleus, des ronds, des carrés, des petits, des grands ! Comment les ranger ?"
      },
      {
        type: "h",
        text: "Un critère, c’est quoi ?"
      },
      {
        type: "rule",
        text: "Un critère, c’est l’idée qu’on choisit pour ranger : la couleur, la forme, la taille ou l’usage."
      },
      {
        type: "list",
        items: [
          "La couleur : rouge, bleu, vert, jaune…",
          "La forme : rond, carré, triangle…",
          "La taille : petit, grand…",
          "L’usage : à quoi ça sert ? Pour écrire, pour manger…"
        ]
      },
      {
        type: "h",
        text: "Je classe"
      },
      {
        type: "p",
        text: "Classer, c’est mettre ensemble les objets qui se ressemblent pour le critère choisi. On obtient des groupes."
      },
      {
        type: "rule",
        text: "Avec un seul critère, chaque objet va dans un seul groupe, et aucun objet n’est oublié."
      },
      {
        type: "h",
        text: "Comment faire ?"
      },
      {
        type: "list",
        items: [
          "1. Je choisis un seul critère.",
          "2. Je prends un objet et je me demande : dans quel groupe va-t-il ?",
          "3. Je fais pareil pour tous les objets.",
          "4. Je vérifie chaque groupe."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : citron jaune, tomate rouge, banane jaune, cerise rouge. Critère : la couleur. Groupe des jaunes : citron et banane. Groupe des rouges : tomate et cerise."
      },
      {
        type: "example",
        text: "Exemple 2 : un grand carré bleu, un petit carré rouge, un grand rond rouge. Critère : la forme. Carrés : le grand bleu et le petit rouge. Ronds : le grand rouge."
      },
      {
        type: "example",
        text: "Exemple 3 : avec les mêmes figures, je change de critère. Critère : la taille. Grands : le carré bleu et le rond rouge. Petits : le carré rouge. Les groupes ne sont plus les mêmes !"
      },
      {
        type: "p",
        text: "Attention : je ne change pas de critère au milieu du rangement. Si je fais un groupe « rouge » et un groupe « carré », où mettre le carré rouge ? Je ne sais plus ! Je garde un seul critère."
      },
      {
        type: "rule",
        text: "Je retiens : un critère, des groupes, et chaque objet à sa place."
      },
      {
        type: "tip",
        text: "Aide à ranger les chaussettes ou les cuillères à la maison : tu classes déjà comme un grand mathématicien !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Groupe 1 : citron et banane. Groupe 2 : tomate et cerise. Quel est le critère ?",
        choices: [
          "l’usage",
          "la couleur",
          "la taille"
        ],
        answer: 1,
        explanation: "Le citron et la banane sont jaunes. La tomate et la cerise sont rouges. Le critère est la couleur."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Je classe selon la forme. Avec quoi va une balle ?",
        choices: [
          "une orange",
          "un livre",
          "une règle"
        ],
        answer: 0,
        explanation: "La balle et l’orange sont rondes."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Avec un seul critère, un objet va dans deux groupes.",
        answer: false,
        explanation: "Chaque objet va dans un seul groupe."
      },
      {
        id: "q4",
        type: "number",
        prompt: "J’ai 3 crayons rouges et 2 crayons verts. Je les classe par couleur. Combien de groupes ?",
        answer: 2,
        unit: "groupes",
        explanation: "Il y a deux couleurs : le rouge et le vert. Cela fait 2 groupes."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Je classe les animaux selon la taille : petits ou grands. Avec qui va l’éléphant ?",
        choices: [
          "la souris",
          "la fourmi",
          "la girafe"
        ],
        answer: 2,
        explanation: "L’éléphant et la girafe sont de grands animaux."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Je classe selon l’usage. Quel objet va avec le stylo ?",
        choices: [
          "la fourchette",
          "le crayon",
          "le ballon"
        ],
        answer: 1,
        explanation: "Le stylo et le crayon servent à écrire."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "On peut classer les mêmes objets par couleur, puis par forme.",
        answer: true,
        explanation: "Quand on change de critère, on obtient d’autres groupes avec les mêmes objets."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Quel objet n’est pas dans le bon groupe ? Groupe des ronds : assiette, pièce, livre.",
        choices: [
          "l’assiette",
          "la pièce",
          "le livre"
        ],
        answer: 2,
        explanation: "L’assiette et la pièce sont rondes. Le livre a quatre coins : il n’est pas rond."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Il y a 4 boutons rouges, 3 boutons bleus et 1 bouton vert. Combien de boutons sont classés en tout ?",
        answer: 8,
        unit: "boutons",
        explanation: "Aucun bouton n’est oublié : 4 + 3 + 1 = 8."
      }
    ]
  },
  {
    id: "1AP-math-3",
    levelId: "1AP",
    subjectId: "math",
    title: "Additionner sans retenue jusqu’à 99",
    lang: "fr",
    objectives: [
      "Comprendre que l’addition met ensemble",
      "Ajouter les unités avec les unités et les dizaines avec les dizaines",
      "Poser une addition sans retenue"
    ],
    lesson: [
      {
        type: "p",
        text: "Lahcen a 23 autocollants. Sa cousine Hanae lui en donne 15. Combien en a-t-il maintenant ? Pour le savoir, on additionne."
      },
      {
        type: "h",
        text: "Additionner, c’est mettre ensemble"
      },
      {
        type: "p",
        text: "Le signe de l’addition est +. On le lit « plus ». Le résultat s’appelle la somme. On écrit 23 + 15."
      },
      {
        type: "h",
        text: "Les unités et les dizaines"
      },
      {
        type: "p",
        text: "23, c’est 2 dizaines et 3 unités. 15, c’est 1 dizaine et 5 unités. Je mets les unités ensemble : 3 + 5 = 8. Je mets les dizaines ensemble : 2 + 1 = 3. J’ai 3 dizaines et 8 unités : 38."
      },
      {
        type: "rule",
        text: "J’ajoute les unités avec les unités, et les dizaines avec les dizaines."
      },
      {
        type: "h",
        text: "Comment poser l’addition ?"
      },
      {
        type: "list",
        items: [
          "1. J’écris le premier nombre.",
          "2. J’écris le deuxième dessous : unités sous unités, dizaines sous dizaines.",
          "3. Je trace un trait avec la règle.",
          "4. Je calcule les unités, à droite.",
          "5. Je calcule les dizaines, à gauche."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 30 + 40. 3 dizaines et 4 dizaines font 7 dizaines. 30 + 40 = 70."
      },
      {
        type: "example",
        text: "Exemple 2 : 41 + 25. Unités : 1 + 5 = 6. Dizaines : 4 + 2 = 6. Donc 41 + 25 = 66."
      },
      {
        type: "example",
        text: "Exemple 3 : 52 + 7. Le nombre 7 a seulement des unités. Unités : 2 + 7 = 9. Il y a toujours 5 dizaines. Donc 52 + 7 = 59."
      },
      {
        type: "p",
        text: "Attention : dans 52 + 7, je place le 7 sous le 2, pas sous le 5. Si je le place sous le 5, je trouve un nombre beaucoup trop grand."
      },
      {
        type: "rule",
        text: "Je retiens : je commence par les unités, à droite, puis je fais les dizaines. Je peux changer l’ordre : 23 + 15 et 15 + 23 donnent 38."
      },
      {
        type: "tip",
        text: "Aligne bien tes chiffres dans les carreaux de ton cahier. Tu vas y arriver !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "5 + 3 = ?",
        answer: 8,
        explanation: "Je pars de 5 et j’avance de 3 : 6, 7, 8."
      },
      {
        id: "q2",
        type: "number",
        prompt: "20 + 30 = ?",
        answer: 50,
        explanation: "2 dizaines et 3 dizaines font 5 dizaines : 50."
      },
      {
        id: "q3",
        type: "number",
        prompt: "34 + 12 = ?",
        answer: 46,
        explanation: "Unités : 4 + 2 = 6. Dizaines : 3 + 1 = 4. La somme est 46."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "52 + 6 = ?",
        choices: [
          "57",
          "112",
          "58"
        ],
        answer: 2,
        explanation: "Unités : 2 + 6 = 8. Il y a toujours 5 dizaines : 58."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "40 + 6 = 46",
        answer: true,
        explanation: "4 dizaines et 6 unités s’écrivent 46."
      },
      {
        id: "q6",
        type: "number",
        prompt: "63 + 24 = ?",
        answer: 87,
        explanation: "Unités : 3 + 4 = 7. Dizaines : 6 + 2 = 8. La somme est 87."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Je pose 45 + 3. Où est-ce que je place le 3 ?",
        choices: [
          "sous le 4",
          "sous le 5",
          "à gauche du 4"
        ],
        answer: 1,
        explanation: "3 est un nombre d’unités. Je le place sous le 5, qui est le chiffre des unités."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Zahra a 11 dattes. Sa mère lui en donne 6. Combien en a-t-elle ?",
        answer: 17,
        unit: "dattes",
        explanation: "On met ensemble : 11 + 6 = 17 dattes."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Dans un car, il y a 21 filles et 18 garçons. Combien d’enfants en tout ?",
        answer: 39,
        unit: "enfants",
        explanation: "Unités : 1 + 8 = 9. Dizaines : 2 + 1 = 3. Il y a 39 enfants."
      }
    ]
  },
  {
    id: "1AP-math-o20",
    levelId: "1AP",
    subjectId: "math",
    title: "Additionner avec retenue jusqu’à 99",
    lang: "fr",
    objectives: [
      "Échanger 10 unités contre 1 dizaine",
      "Poser une addition avec retenue",
      "Résoudre un petit problème"
    ],
    lesson: [
      {
        type: "p",
        text: "Ikram a 27 perles. Farid lui en donne 15. Elle veut savoir combien elle en a. Elle compte les unités : 7 + 5 = 12. Oh ! C’est plus que 9. Que faire ?"
      },
      {
        type: "h",
        text: "10 unités font une dizaine"
      },
      {
        type: "p",
        text: "Avec 12 perles seules, Ikram fait 1 paquet de 10. Il reste 2 perles seules. Le nouveau paquet va avec les autres dizaines. Ce paquet en plus s’appelle la retenue."
      },
      {
        type: "rule",
        text: "Quand la somme des unités est 10 ou plus, j’écris les unités et je retiens 1 dizaine."
      },
      {
        type: "h",
        text: "Comment faire ?"
      },
      {
        type: "list",
        items: [
          "1. Je pose l’addition : unités sous unités, dizaines sous dizaines.",
          "2. Je calcule les unités.",
          "3. Si je trouve 10 ou plus, j’écris le chiffre des unités et je note 1 en haut des dizaines.",
          "4. Je calcule les dizaines, avec la retenue."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 27 + 15. Unités : 7 + 5 = 12. J’écris 2 et je retiens 1. Dizaines : 1 + 2 + 1 = 4. Donc 27 + 15 = 42. Ikram a 42 perles."
      },
      {
        type: "example",
        text: "Exemple 2 : 36 + 24. Unités : 6 + 4 = 10. J’écris 0 et je retiens 1. Dizaines : 1 + 3 + 2 = 6. Donc 36 + 24 = 60."
      },
      {
        type: "example",
        text: "Exemple 3 : 58 + 7. Unités : 8 + 7 = 15. J’écris 5 et je retiens 1. Dizaines : 1 + 5 = 6. Donc 58 + 7 = 65."
      },
      {
        type: "p",
        text: "Attention : je n’oublie pas la retenue ! Pour 27 + 15, sans la retenue, je trouverais 32. Ce n’est pas assez. Et je n’écris pas 12 dans la colonne des unités : une seule place, un seul chiffre."
      },
      {
        type: "h",
        text: "Une astuce pour calculer de tête"
      },
      {
        type: "p",
        text: "Pour 8 + 5, je complète d’abord 10 : 8 + 2 = 10. Il reste 3 à ajouter : 10 + 3 = 13."
      },
      {
        type: "rule",
        text: "Je retiens : les unités d’abord, la retenue en haut des dizaines, puis les dizaines avec la retenue."
      },
      {
        type: "tip",
        text: "Écris ta petite retenue en couleur : tu la verras bien et tu ne l’oublieras pas !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "8 + 6 = ?",
        answer: 14,
        explanation: "Je complète 10 : 8 + 2 = 10. Il reste 4 : 10 + 4 = 14."
      },
      {
        id: "q2",
        type: "number",
        prompt: "36 + 25 = ?",
        answer: 61,
        explanation: "Unités : 6 + 5 = 11, j’écris 1 et je retiens 1. Dizaines : 1 + 3 + 2 = 6. La somme est 61."
      },
      {
        id: "q3",
        type: "number",
        prompt: "48 + 37 = ?",
        answer: 85,
        explanation: "Unités : 8 + 7 = 15, j’écris 5 et je retiens 1. Dizaines : 1 + 4 + 3 = 8. La somme est 85."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Dans 19 + 14, les unités font 13. Que fait-on ?",
        choices: [
          "on écrit 13",
          "on écrit 3 et on retient 1",
          "on écrit 1 et on retient 3"
        ],
        answer: 1,
        explanation: "13, c’est 1 dizaine et 3 unités. J’écris les 3 unités et je retiens la dizaine."
      },
      {
        id: "q5",
        type: "number",
        prompt: "59 + 9 = ?",
        answer: 68,
        explanation: "Unités : 9 + 9 = 18, j’écris 8 et je retiens 1. Dizaines : 1 + 5 = 6. La somme est 68."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "25 + 35 = 50",
        answer: false,
        explanation: "5 + 5 = 10, je retiens 1. Dizaines : 1 + 2 + 3 = 6. La somme est 60."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Quelle addition a une retenue ?",
        choices: [
          "42 + 35",
          "51 + 18",
          "46 + 29"
        ],
        answer: 2,
        explanation: "6 + 9 = 15, c’est plus que 9 : il y a une retenue. Pour les autres, 2 + 5 = 7 et 1 + 8 = 9."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Maati a 45 dirhams. Sa grand-mère lui donne 28 dirhams. Combien a-t-il ?",
        answer: 73,
        unit: "dirhams",
        explanation: "Unités : 5 + 8 = 13, j’écris 3 et je retiens 1. Dizaines : 1 + 4 + 2 = 7. Il a 73 dirhams."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Il y a 38 moutons et 16 chèvres dans la montagne. Combien d’animaux en tout ?",
        answer: 54,
        unit: "animaux",
        explanation: "Unités : 8 + 6 = 14, j’écris 4 et je retiens 1. Dizaines : 1 + 3 + 1 = 5. Il y a 54 animaux."
      }
    ]
  },
  {
    id: "1AP-math-o21",
    levelId: "1AP",
    subjectId: "math",
    title: "Le jour, la semaine, le mois et l’année",
    lang: "fr",
    objectives: [
      "Dire les 7 jours de la semaine dans l’ordre",
      "Connaître les 12 mois de l’année",
      "Utiliser hier, aujourd’hui et demain"
    ],
    lesson: [
      {
        type: "p",
        text: "« Maman, c’est quand mon anniversaire ? » demande Soraya. « Dans une semaine ! » Combien de fois Soraya va-t-elle dormir avant la fête ? Le calendrier nous aide à répondre."
      },
      {
        type: "h",
        text: "Le jour et la semaine"
      },
      {
        type: "p",
        text: "Un jour, c’est le matin, l’après-midi, le soir et la nuit. Après un jour vient un autre jour."
      },
      {
        type: "rule",
        text: "Une semaine a 7 jours : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche. Puis on recommence !"
      },
      {
        type: "h",
        text: "Hier, aujourd’hui, demain"
      },
      {
        type: "list",
        items: [
          "Hier : le jour juste avant.",
          "Aujourd’hui : le jour où nous sommes.",
          "Demain : le jour juste après."
        ]
      },
      {
        type: "h",
        text: "Les mois et l’année"
      },
      {
        type: "rule",
        text: "Une année a 12 mois : janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre."
      },
      {
        type: "p",
        text: "Un mois a 30 ou 31 jours. Février est le plus court : il a 28 jours, et parfois 29. L’année commence le 1er janvier. Il y a aussi d’autres calendriers : le mois de ramadan est dans le calendrier de l’Hégire, et l’année amazighe commence en janvier avec la fête de Yennayer."
      },
      {
        type: "h",
        text: "Comment lire une date ?"
      },
      {
        type: "list",
        items: [
          "1. Je lis le nom du jour : mardi.",
          "2. Je lis le nombre : 5.",
          "3. Je lis le mois : mai.",
          "4. Je dis : mardi 5 mai."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : aujourd’hui, c’est mardi. Hier, c’était lundi. Demain, ce sera mercredi."
      },
      {
        type: "example",
        text: "Exemple 2 : l’anniversaire de Soraya est dans une semaine. Une semaine, c’est 7 jours. Elle va dormir 7 fois. Si nous sommes jeudi, la fête sera aussi un jeudi."
      },
      {
        type: "example",
        text: "Exemple 3 : nous sommes le 10 mars. Dans 3 jours, ce sera le 13 mars, car 10 + 3 = 13."
      },
      {
        type: "p",
        text: "Attention : après dimanche, la semaine ne s’arrête pas, on revient à lundi. Après décembre, on revient à janvier, et une nouvelle année commence."
      },
      {
        type: "rule",
        text: "Je retiens : 1 semaine = 7 jours. 1 année = 12 mois."
      },
      {
        type: "tip",
        text: "Chaque matin, dis la date à voix haute : tu connaîtras bientôt tous les jours et tous les mois !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Combien y a-t-il de jours dans une semaine ?",
        answer: 7,
        unit: "jours",
        explanation: "Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche : 7 jours."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Combien y a-t-il de mois dans une année ?",
        answer: 12,
        unit: "mois",
        explanation: "De janvier à décembre, on compte 12 mois."
      },
      {
        id: "q3",
        type: "text",
        prompt: "Quel jour vient juste après jeudi ?",
        accept: [
          "vendredi",
          "le vendredi"
        ],
        explanation: "L’ordre est : mercredi, jeudi, vendredi."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Aujourd’hui, c’est samedi. Demain, ce sera…",
        choices: [
          "vendredi",
          "lundi",
          "dimanche"
        ],
        answer: 2,
        explanation: "Demain est le jour juste après. Après samedi vient dimanche."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Quel est le premier mois de l’année ?",
        choices: [
          "janvier",
          "mars",
          "décembre"
        ],
        answer: 0,
        explanation: "L’année commence le 1er janvier."
      },
      {
        id: "q6",
        type: "text",
        prompt: "Aujourd’hui, c’est mercredi. Quel jour était-ce hier ?",
        accept: [
          "mardi",
          "le mardi"
        ],
        explanation: "Hier est le jour juste avant. Avant mercredi, il y a mardi."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Après dimanche, on revient à lundi.",
        answer: true,
        explanation: "Une nouvelle semaine commence."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Quel mois vient entre avril et juin ?",
        choices: [
          "mars",
          "mai",
          "juillet"
        ],
        answer: 1,
        explanation: "L’ordre est : avril, mai, juin."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Nous sommes le 12 octobre. Dans 5 jours, ce sera le combien ?",
        answer: 17,
        unit: "octobre",
        explanation: "On avance de 5 jours : 12 + 5 = 17. Ce sera le 17 octobre."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Combien de jours y a-t-il dans 2 semaines ?",
        answer: 14,
        unit: "jours",
        explanation: "7 jours et encore 7 jours : 7 + 7 = 14."
      }
    ]
  }
];
