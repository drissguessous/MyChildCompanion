import type { Chapter } from '../types';

export const GEN_D_6AP_MATH_4: Chapter[] = [
  {
    id: "6AP-math-p1",
    levelId: "6AP",
    subjectId: "math",
    title: "La priorité des opérations",
    lang: "fr",
    objectives: [
      "Connaître l’ordre dans lequel on effectue les opérations",
      "Calculer une expression avec ou sans parenthèses",
      "Écrire un problème sous la forme d’une seule expression"
    ],
    lesson: [
      {
        type: "h",
        text: "Une question au souk"
      },
      {
        type: "p",
        text: "Au souk de Khémisset, Rabia achète 1 kg de dattes à 30 DH et 4 kg d’oranges à 5 DH le kilo. Elle écrit : 30 + 4 × 5. Son frère Idder calcule 30 + 4 = 34, puis 34 × 5 = 170 DH. Rabia trouve 50 DH. Qui a raison ? Les oranges coûtent 4 × 5 = 20 DH, et 30 + 20 = 50 DH. Rabia a raison : il faut commencer par la multiplication."
      },
      {
        type: "h",
        text: "Les règles de priorité"
      },
      {
        type: "p",
        text: "Quand une expression contient plusieurs opérations, on ne calcule pas toujours de gauche à droite. Tout le monde suit le même ordre, pour trouver le même résultat."
      },
      {
        type: "rule",
        text: "1) On calcule d’abord ce qui est entre parenthèses. 2) Ensuite les multiplications et les divisions. 3) Enfin les additions et les soustractions."
      },
      {
        type: "rule",
        text: "S’il ne reste que des additions et des soustractions, ou que des multiplications et des divisions, on calcule de gauche à droite."
      },
      {
        type: "p",
        text: "Le mot arabe est أولويات العمليات : certaines opérations passent avant les autres, comme une ambulance sur la route."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je cherche les parenthèses et je les calcule.",
          "2. Je souligne les × et les ÷, et je les calcule de gauche à droite.",
          "3. Je recopie les autres nombres et signes sans les changer.",
          "4. Je termine par les + et les −, de gauche à droite."
        ]
      },
      {
        type: "h",
        text: "Des exemples résolus"
      },
      {
        type: "example",
        text: "Calculer 25 − 3 × 6. Il n’y a pas de parenthèses. La multiplication d’abord : 3 × 6 = 18. Puis 25 − 18 = 7. Donc 25 − 3 × 6 = 7."
      },
      {
        type: "example",
        text: "Calculer (25 − 3) × 6. Les parenthèses d’abord : 25 − 3 = 22. Puis 22 × 6 = 132. Les mêmes nombres donnent un autre résultat : les parenthèses changent tout !"
      },
      {
        type: "example",
        text: "Calculer 20 − 8 + 5. Il n’y a que − et + : je vais de gauche à droite. 20 − 8 = 12, puis 12 + 5 = 17."
      },
      {
        type: "example",
        text: "Calculer 40 − (6 + 9) ÷ 3 × 2. Parenthèses : 6 + 9 = 15. Il reste 40 − 15 ÷ 3 × 2. Puis 15 ÷ 3 = 5 et 5 × 2 = 10. Enfin 40 − 10 = 30."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Calculer toujours de gauche à droite : dans 30 + 4 × 5, on ne commence pas par 30 + 4.",
          "Croire que l’addition passe avant la soustraction : dans 20 − 8 + 5, calculer 8 + 5 d’abord donnerait 7, ce qui est faux.",
          "Oublier de recopier un nombre : j’écris une ligne complète à chaque étape."
        ]
      },
      {
        type: "rule",
        text: "En résumé : parenthèses, puis × et ÷, puis + et −. À égalité de priorité, de gauche à droite."
      },
      {
        type: "tip",
        text: "Souligne en couleur l’opération que tu fais à chaque ligne. Tu verras ton calcul avancer tranquillement jusqu’au résultat !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Dans 12 + 5 × 2, quelle opération fait-on en premier ?",
        choices: [
          "12 + 5",
          "5 × 2",
          "12 × 2"
        ],
        answer: 1,
        explanation: "Sans parenthèses, la multiplication est prioritaire sur l’addition : 5 × 2 = 10, puis 12 + 10 = 22."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule : 7 + 3 × 4",
        answer: 19,
        explanation: "La multiplication d’abord : 3 × 4 = 12. Puis 7 + 12 = 19."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Calcule : (7 + 3) × 4",
        answer: 40,
        explanation: "Les parenthèses d’abord : 7 + 3 = 10. Puis 10 × 4 = 40."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Calcule : 50 − 24 ÷ 6",
        answer: 46,
        explanation: "La division d’abord : 24 ÷ 6 = 4. Puis 50 − 4 = 46."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "18 − 5 + 3 = 10",
        answer: false,
        explanation: "On calcule de gauche à droite : 18 − 5 = 13, puis 13 + 3 = 16. On trouverait 10 en calculant 5 + 3 en premier, ce qui n’est pas permis ici."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Calcule : 6 × 5 − 4 × 3",
        answer: 18,
        explanation: "Les deux multiplications d’abord : 6 × 5 = 30 et 4 × 3 = 12. Puis 30 − 12 = 18."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Quelle expression est égale à 30 ?",
        choices: [
          "(2 + 4) × 5",
          "2 + 4 × 5",
          "2 × 4 + 5"
        ],
        answer: 0,
        explanation: "(2 + 4) × 5 = 6 × 5 = 30. Les autres donnent 2 + 20 = 22 et 8 + 5 = 13."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Calcule : 60 − (8 + 7) × 2 + 1",
        answer: 31,
        explanation: "Parenthèses : 8 + 7 = 15. Multiplication : 15 × 2 = 30. Puis de gauche à droite : 60 − 30 = 30 et 30 + 1 = 31."
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Belaïd paie avec un billet de 100 DH trois cahiers à 12 DH et un livre à 40 DH. Quelle expression donne la monnaie rendue ?",
        choices: [
          "100 − 3 × 12 + 40",
          "(100 − 3) × 12 + 40",
          "100 − (3 × 12 + 40)"
        ],
        answer: 2,
        explanation: "On retire toute la dépense, donc on la met entre parenthèses : 3 × 12 + 40 = 76, puis 100 − 76 = 24 DH."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Un car transporte 48 élèves. 15 descendent à Azrou, puis 3 groupes de 4 élèves montent. Écris une seule expression pour le nombre d’élèves dans le car, puis calcule-la.",
        modelAnswer: "48 − 15 + 3 × 4. Multiplication : 3 × 4 = 12. Puis 48 − 15 = 33 et 33 + 12 = 45. Il y a 45 élèves dans le car.",
        explanation: "On enlève 15, puis on ajoute 3 groupes de 4, soit 3 × 4. La multiplication est prioritaire, donc les parenthèses ne sont pas nécessaires."
      }
    ]
  },
  {
    id: "6AP-math-p2",
    levelId: "6AP",
    subjectId: "math",
    title: "Décomposer les nombres entiers avec les puissances de 10",
    lang: "fr",
    objectives: [
      "Lire et écrire les puissances de 10",
      "Décomposer un nombre entier avec les puissances de 10",
      "Retrouver un nombre à partir de sa décomposition"
    ],
    lesson: [
      {
        type: "h",
        text: "De très grands nombres"
      },
      {
        type: "p",
        text: "Un camion livre 1 000 cartons à Berkane. Chaque carton contient 100 clémentines. Cela fait 1 000 × 100 = 100 000 clémentines. Écrire tous ces zéros est long, et on peut en oublier un. Les mathématiciens ont trouvé une écriture courte : 10⁵."
      },
      {
        type: "h",
        text: "Qu’est-ce qu’une puissance de 10 ?"
      },
      {
        type: "p",
        text: "10² veut dire 10 × 10 = 100. On lit « dix au carré » ou « dix puissance deux ». 10³ veut dire 10 × 10 × 10 = 1 000. On lit « dix au cube » ou « dix puissance trois ». Le petit nombre écrit en haut s’appelle l’exposant (الأس)."
      },
      {
        type: "rule",
        text: "L’exposant indique combien de fois on écrit le facteur 10. Il est aussi égal au nombre de zéros après le 1 : 10⁴ = 10 × 10 × 10 × 10 = 10 000."
      },
      {
        type: "rule",
        text: "Par convention, 10¹ = 10 et 10⁰ = 1."
      },
      {
        type: "list",
        items: [
          "10⁰ = 1 : les unités",
          "10¹ = 10 : les dizaines",
          "10² = 100 : les centaines",
          "10³ = 1 000 : les unités de mille",
          "10⁴ = 10 000 : les dizaines de mille",
          "10⁵ = 100 000 : les centaines de mille",
          "10⁶ = 1 000 000 : les millions"
        ]
      },
      {
        type: "h",
        text: "Décomposer un nombre"
      },
      {
        type: "rule",
        text: "Décomposer un nombre, c’est l’écrire comme une somme : chaque chiffre est multiplié par la puissance de 10 de son rang."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je pars de la droite et j’écris les rangs : 10⁰, 10¹, 10², 10³…",
          "2. Je multiplie chaque chiffre par la puissance de son rang.",
          "3. J’écris la somme, en commençant par le plus grand rang.",
          "4. Je peux laisser de côté les termes égaux à zéro.",
          "5. Je vérifie en calculant la somme."
        ]
      },
      {
        type: "example",
        text: "Décomposer 352. Le 2 est au rang des unités, le 5 au rang des dizaines, le 3 au rang des centaines. Donc 352 = 3 × 10² + 5 × 10¹ + 2 × 10⁰. Vérification : 300 + 50 + 2 = 352."
      },
      {
        type: "example",
        text: "Décomposer 40 706. Le 4 est au rang 10⁴, le 7 au rang 10² et le 6 au rang 10⁰. Les chiffres 0 ne donnent rien. Donc 40 706 = 4 × 10⁴ + 7 × 10² + 6 × 10⁰. Vérification : 40 000 + 700 + 6 = 40 706."
      },
      {
        type: "example",
        text: "Retrouver le nombre 5 × 10⁶ + 2 × 10³ + 9 × 10¹. On calcule : 5 000 000 + 2 000 + 90 = 5 002 090. Attention aux rangs absents : on y place des zéros."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Écrire 10³ = 30 : non, 10³ n’est pas 10 × 3, c’est 10 × 10 × 10 = 1 000.",
          "Se tromper d’un rang : les unités sont au rang 10⁰, pas 10¹.",
          "Oublier les zéros des rangs vides : 6 × 10³ + 4 = 6 004, et pas 64."
        ]
      },
      {
        type: "rule",
        text: "En résumé : 10 puissance n s’écrit 1 suivi de n zéros. Un nombre entier est la somme de ses chiffres multipliés chacun par la puissance de 10 de son rang."
      },
      {
        type: "tip",
        text: "Compte les zéros avec ton doigt : 10 000 a quatre zéros, donc c’est 10⁴. C’est simple et ça marche à tous les coups !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Écris 10³ sans exposant.",
        answer: 1000,
        explanation: "10³ = 10 × 10 × 10 = 1 000 : un 1 suivi de trois zéros."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Comment écrit-on 100 000 avec une puissance de 10 ?",
        choices: [
          "10⁴",
          "10⁶",
          "10⁵"
        ],
        answer: 2,
        explanation: "100 000 est un 1 suivi de cinq zéros, donc c’est 10⁵."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "10² = 20",
        answer: false,
        explanation: "10² signifie 10 × 10 = 100. Ce n’est pas 10 × 2."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Quel est l’exposant de 10 dans l’écriture d’un million ?",
        answer: 6,
        explanation: "Un million s’écrit 1 000 000 : il y a six zéros, donc un million = 10⁶."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Quelle est la décomposition de 4 083 ?",
        choices: [
          "4 × 10³ + 8 × 10² + 3 × 10⁰",
          "4 × 10³ + 8 × 10¹ + 3 × 10⁰",
          "4 × 10⁴ + 8 × 10¹ + 3 × 10⁰"
        ],
        answer: 1,
        explanation: "Le 4 est au rang des milliers (10³), le 8 au rang des dizaines (10¹) et le 3 au rang des unités (10⁰)."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel nombre est égal à 7 × 10² + 5 × 10¹ + 9 × 10⁰ ?",
        answer: 759,
        explanation: "700 + 50 + 9 = 759."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Quel nombre est égal à 3 × 10⁵ + 6 × 10² + 1 × 10⁰ ?",
        answer: 300601,
        explanation: "300 000 + 600 + 1 = 300 601. Les rangs 10⁴, 10³ et 10¹ sont vides : on y met des zéros."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Dans 62 540, par quelle puissance de 10 multiplie-t-on le chiffre 6 ? Donne seulement l’exposant.",
        answer: 4,
        explanation: "Le 6 est le chiffre des dizaines de mille : 6 × 10 000 = 6 × 10⁴."
      },
      {
        id: "q9",
        type: "tf",
        prompt: "10⁰ = 1",
        answer: true,
        explanation: "C’est une convention : 10⁰ = 1, et c’est le rang des unités."
      },
      {
        id: "q10",
        type: "open",
        prompt: "La distance de la Terre à la Lune est d’environ 384 000 km. Décompose ce nombre avec les puissances de 10 et vérifie.",
        modelAnswer: "384 000 = 3 × 10⁵ + 8 × 10⁴ + 4 × 10³. Vérification : 300 000 + 80 000 + 4 000 = 384 000.",
        explanation: "Le 3 est au rang des centaines de mille, le 8 au rang des dizaines de mille et le 4 au rang des unités de mille. Les autres rangs valent zéro."
      }
    ]
  },
  {
    id: "6AP-math-p3",
    levelId: "6AP",
    subjectId: "math",
    title: "Nombres premiers et décomposition en facteurs premiers",
    lang: "fr",
    objectives: [
      "Reconnaître un nombre premier",
      "Connaître les nombres premiers plus petits que 30",
      "Décomposer un nombre en produit de facteurs premiers"
    ],
    lesson: [
      {
        type: "h",
        text: "Ranger des carreaux de zellige"
      },
      {
        type: "p",
        text: "Achour a 12 carreaux de zellige. Il peut former des rectangles de 1 × 12, 2 × 6 ou 3 × 4. Avec 7 carreaux, il ne peut faire qu’une seule ligne : 1 × 7. Le nombre 7 est spécial : c’est un nombre premier."
      },
      {
        type: "h",
        text: "Qu’est-ce qu’un nombre premier ?"
      },
      {
        type: "p",
        text: "Un diviseur d’un nombre le partage exactement, avec un reste égal à 0. Les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12. Les diviseurs de 7 sont seulement 1 et 7."
      },
      {
        type: "rule",
        text: "Un nombre premier (عدد أولي) est un nombre entier qui a exactement deux diviseurs : 1 et lui-même."
      },
      {
        type: "rule",
        text: "Les nombres premiers plus petits que 30 sont : 2, 3, 5, 7, 11, 13, 17, 19, 23 et 29."
      },
      {
        type: "list",
        items: [
          "1 n’est pas premier : il a un seul diviseur.",
          "2 est le seul nombre premier pair.",
          "Un nombre plus grand que 1 qui n’est pas premier est un nombre composé, comme 12 ou 15."
        ]
      },
      {
        type: "h",
        text: "Décomposer en facteurs premiers"
      },
      {
        type: "rule",
        text: "Tout nombre entier plus grand que 1 est premier, ou bien s’écrit comme un produit de nombres premiers. Cette écriture est unique, à l’ordre des facteurs près."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. J’essaie de diviser par 2. Si c’est possible, je note 2 et je garde le quotient.",
          "2. Je recommence avec 2 tant que c’est possible.",
          "3. Je passe à 3, puis à 5, puis à 7, et ainsi de suite.",
          "4. Je m’arrête quand le quotient est 1.",
          "5. J’écris le produit de tous les diviseurs notés et je vérifie."
        ]
      },
      {
        type: "example",
        text: "21 est-il premier ? Il n’est pas divisible par 2, car il est impair. La somme 2 + 1 = 3 est divisible par 3, donc 21 est divisible par 3 : 21 = 3 × 7. Donc 21 n’est pas premier."
      },
      {
        type: "example",
        text: "Décomposer 60. 60 ÷ 2 = 30 ; 30 ÷ 2 = 15 ; 15 n’est plus divisible par 2, mais 15 ÷ 3 = 5 ; 5 ÷ 5 = 1. Donc 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5."
      },
      {
        type: "example",
        text: "Décomposer 126. 126 ÷ 2 = 63 ; 63 ÷ 3 = 21 ; 21 ÷ 3 = 7 ; 7 ÷ 7 = 1. Donc 126 = 2 × 3² × 7. Vérification : 2 × 9 = 18 et 18 × 7 = 126."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Croire que tout nombre impair est premier : 9 = 3 × 3, 15 = 3 × 5 et 27 = 3 × 9 ne sont pas premiers.",
          "S’arrêter trop tôt : 60 = 4 × 15 n’est pas une décomposition en facteurs premiers, car 4 et 15 ne sont pas premiers.",
          "Confondre 3² avec 3 × 2 : 3² = 3 × 3 = 9, alors que 3 × 2 = 6."
        ]
      },
      {
        type: "rule",
        text: "En résumé : un nombre premier a exactement deux diviseurs. Pour décomposer un nombre, on le divise par 2, 3, 5, 7… jusqu’à obtenir 1."
      },
      {
        type: "tip",
        text: "Les nombres premiers sont comme les briques des autres nombres. Apprends d’abord 2, 3, 5, 7 et 11 : ils suffisent pour la plupart de tes exercices !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Lequel de ces nombres est premier ?",
        choices: [
          "9",
          "15",
          "13"
        ],
        answer: 2,
        explanation: "9 = 3 × 3 et 15 = 3 × 5. Le nombre 13 n’a que deux diviseurs : 1 et 13."
      },
      {
        id: "q2",
        type: "tf",
        prompt: "1 est un nombre premier.",
        answer: false,
        explanation: "Un nombre premier a exactement deux diviseurs. Le nombre 1 n’en a qu’un seul : lui-même."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Quel est le seul nombre premier pair ?",
        answer: 2,
        explanation: "Tous les autres nombres pairs sont divisibles par 2, en plus de 1 et d’eux-mêmes."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Quelle est la décomposition de 18 en facteurs premiers ?",
        choices: [
          "2 × 9",
          "2 × 3 × 3",
          "3 × 6"
        ],
        answer: 1,
        explanation: "2 × 3 × 3 = 18 et tous les facteurs sont premiers. Dans les autres produits, 9 et 6 ne sont pas premiers."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "27 n’est pas un nombre premier.",
        answer: true,
        explanation: "C’est vrai : 27 = 3 × 9, donc 3 est aussi un diviseur de 27."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel nombre a pour décomposition 2² × 5 × 7 ?",
        answer: 140,
        explanation: "2² = 4, puis 4 × 5 = 20 et 20 × 7 = 140."
      },
      {
        id: "q7",
        type: "text",
        prompt: "Décompose 30 en produit de facteurs premiers (du plus petit au plus grand, avec le signe ×).",
        accept: [
          "2 × 3 × 5",
          "2×3×5",
          "2 x 3 x 5",
          "2x3x5",
          "2*3*5"
        ],
        explanation: "30 ÷ 2 = 15 ; 15 ÷ 3 = 5 ; 5 ÷ 5 = 1. Donc 30 = 2 × 3 × 5."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Combien y a-t-il de nombres premiers entre 20 et 30 ?",
        answer: 2,
        explanation: "Ce sont 23 et 29. Les autres se divisent : 21 = 3 × 7, 25 = 5 × 5, 27 = 3 × 9, et les nombres pairs par 2."
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "84 = 2 × 2 × 3 × … Quel facteur manque ?",
        choices: [
          "7",
          "6",
          "14"
        ],
        answer: 0,
        explanation: "2 × 2 × 3 = 12 et 84 ÷ 12 = 7. Le nombre 7 est bien premier."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Décompose 90 en facteurs premiers en montrant chaque division.",
        modelAnswer: "90 ÷ 2 = 45 ; 45 ÷ 3 = 15 ; 15 ÷ 3 = 5 ; 5 ÷ 5 = 1. Donc 90 = 2 × 3 × 3 × 5 = 2 × 3² × 5.",
        explanation: "On essaie 2, puis 3 deux fois, puis 5. Vérification : 2 × 9 = 18 et 18 × 5 = 90."
      }
    ]
  },
  {
    id: "6AP-math-p4",
    levelId: "6AP",
    subjectId: "math",
    title: "Le PPCM et le PGCD",
    lang: "fr",
    objectives: [
      "Trouver les multiples et les diviseurs communs de deux nombres",
      "Calculer le PPCM et le PGCD de deux nombres",
      "Choisir entre PPCM et PGCD pour résoudre un problème"
    ],
    lesson: [
      {
        type: "h",
        text: "Deux bus à la gare"
      },
      {
        type: "p",
        text: "À la gare routière de Guelmim, un bus part toutes les 12 minutes et un autre toutes les 18 minutes. Ils partent ensemble à 8 h. Quand partiront-ils de nouveau ensemble ? Pour répondre, on cherche un multiple commun de 12 et de 18."
      },
      {
        type: "h",
        text: "Le PPCM"
      },
      {
        type: "p",
        text: "Les multiples de 12 sont 12, 24, 36, 48… Les multiples de 18 sont 18, 36, 54… Le premier multiple commun (sans compter 0) est 36. Les deux bus partent ensemble après 36 minutes, à 8 h 36."
      },
      {
        type: "rule",
        text: "Le PPCM (المضاعف المشترك الأصغر) de deux nombres est leur plus petit multiple commun différent de 0. PPCM(12, 18) = 36."
      },
      {
        type: "h",
        text: "Le PGCD"
      },
      {
        type: "p",
        text: "Les diviseurs de 12 sont 1, 2, 3, 4, 6, 12. Les diviseurs de 18 sont 1, 2, 3, 6, 9, 18. Les diviseurs communs sont 1, 2, 3 et 6. Le plus grand est 6."
      },
      {
        type: "rule",
        text: "Le PGCD (القاسم المشترك الأكبر) de deux nombres est leur plus grand diviseur commun. PGCD(12, 18) = 6."
      },
      {
        type: "h",
        text: "La méthode avec les facteurs premiers"
      },
      {
        type: "list",
        items: [
          "1. Je décompose les deux nombres en facteurs premiers.",
          "2. Pour le PGCD, je multiplie les facteurs communs, avec le plus petit exposant.",
          "3. Pour le PPCM, je multiplie tous les facteurs, avec le plus grand exposant.",
          "4. Je vérifie : le PGCD divise les deux nombres, et les deux nombres divisent le PPCM."
        ]
      },
      {
        type: "example",
        text: "Avec les listes : PGCD et PPCM de 8 et 20. Diviseurs de 8 : 1, 2, 4, 8. Diviseurs de 20 : 1, 2, 4, 5, 10, 20. PGCD = 4. Multiples de 20 : 20, 40… Le nombre 40 est un multiple de 8, car 8 × 5 = 40. Donc PPCM = 40."
      },
      {
        type: "example",
        text: "Avec les facteurs premiers : 24 = 2³ × 3 et 90 = 2 × 3² × 5. Facteurs communs : 2 et 3, donc PGCD = 2 × 3 = 6. Tous les facteurs avec le plus grand exposant : PPCM = 2³ × 3² × 5 = 8 × 9 × 5 = 360."
      },
      {
        type: "example",
        text: "Problème : Zahra a 30 stylos et 42 gommes. Elle prépare le plus grand nombre possible de sachets identiques, sans reste. Elle cherche le PGCD : 30 = 2 × 3 × 5 et 42 = 2 × 3 × 7, donc PGCD = 6. Elle prépare 6 sachets, avec 30 ÷ 6 = 5 stylos et 42 ÷ 6 = 7 gommes dans chacun."
      },
      {
        type: "h",
        text: "PPCM ou PGCD ?"
      },
      {
        type: "list",
        items: [
          "On partage en parts égales les plus nombreuses ou les plus grandes possibles : PGCD.",
          "Des événements se répètent et on cherche la prochaine rencontre : PPCM.",
          "On cherche le dénominateur commun le plus petit : PPCM."
        ]
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Se laisser tromper par les mots : le plus grand diviseur est un petit nombre, et le plus petit multiple est un grand nombre.",
          "Multiplier toujours les deux nombres : 12 × 18 = 216 est un multiple commun, mais ce n’est pas le plus petit."
        ]
      },
      {
        type: "rule",
        text: "En résumé : le PGCD est inférieur ou égal au plus petit des deux nombres. Le PPCM est supérieur ou égal au plus grand."
      },
      {
        type: "tip",
        text: "Avant de calculer, demande-toi : « Est-ce que je partage, ou est-ce que j’attends une rencontre ? » Cette question te montre le chemin."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Quel est le PGCD de 10 et 15 ?",
        answer: 5,
        explanation: "Diviseurs de 10 : 1, 2, 5, 10. Diviseurs de 15 : 1, 3, 5, 15. Le plus grand diviseur commun est 5."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Quel est le PPCM de 4 et 6 ?",
        answer: 12,
        explanation: "Multiples de 6 : 6, 12… Le nombre 12 est aussi un multiple de 4, car 4 × 3 = 12."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Quels sont les diviseurs communs de 8 et 12 ?",
        choices: [
          "1, 2 et 4",
          "1, 2, 4 et 8",
          "2, 4 et 6"
        ],
        answer: 0,
        explanation: "8 ne divise pas 12, et 6 ne divise pas 8. Il reste 1, 2 et 4."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Si un nombre est un multiple d’un autre, leur PPCM est le plus grand des deux.",
        answer: true,
        explanation: "C’est vrai : par exemple PPCM(5, 20) = 20, car 20 est déjà un multiple de 5."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "20 = 2² × 5 et 50 = 2 × 5². Quel est leur PGCD ?",
        choices: [
          "100",
          "5",
          "10"
        ],
        answer: 2,
        explanation: "On prend les facteurs communs avec le plus petit exposant : 2 × 5 = 10. Le nombre 100 est leur PPCM."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel est le PPCM de 9 et 12 ?",
        answer: 36,
        explanation: "9 = 3² et 12 = 2² × 3. PPCM = 2² × 3² = 4 × 9 = 36."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Le PGCD de 7 et 11 est 77.",
        answer: false,
        explanation: "7 et 11 sont premiers et différents : leur seul diviseur commun est 1, donc leur PGCD est 1. Le nombre 77 est leur PPCM."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Deux phares s’allument ensemble. L’un s’allume toutes les 10 secondes, l’autre toutes les 15 secondes. Après combien de secondes s’allumeront-ils de nouveau ensemble ?",
        answer: 30,
        explanation: "On cherche la prochaine rencontre, donc le PPCM de 10 et 15. Multiples de 15 : 15, 30… et 30 est un multiple de 10.",
        unit: "s"
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Un menuisier coupe une planche de 60 cm et une planche de 48 cm en morceaux égaux, les plus longs possibles, sans reste. Quelle longueur choisit-il ?",
        choices: [
          "6 cm",
          "12 cm",
          "240 cm"
        ],
        answer: 1,
        explanation: "On partage, donc on cherche le PGCD : 60 = 2² × 3 × 5 et 48 = 2⁴ × 3. PGCD = 2² × 3 = 12."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Un pâtissier d’Errachidia a 36 cornes de gazelle et 54 ghribas. Il fait le plus grand nombre possible de boîtes identiques, sans reste. Combien de boîtes, et que contient chacune ?",
        modelAnswer: "36 = 2² × 3² et 54 = 2 × 3³. PGCD = 2 × 3² = 18. Il fait 18 boîtes. Chacune contient 36 ÷ 18 = 2 cornes de gazelle et 54 ÷ 18 = 3 ghribas.",
        explanation: "« Le plus grand nombre de parts identiques » indique un PGCD. On vérifie : 18 × 2 = 36 et 18 × 3 = 54."
      }
    ]
  },
  {
    id: "6AP-math-p5",
    levelId: "6AP",
    subjectId: "math",
    title: "Les nombres mixtes",
    lang: "fr",
    objectives: [
      "Comprendre ce qu’est un nombre mixte",
      "Transformer une fraction en nombre mixte, et inversement",
      "Comparer et additionner des nombres mixtes simples"
    ],
    lesson: [
      {
        type: "h",
        text: "Des pains à partager"
      },
      {
        type: "p",
        text: "Pour le goûter, Tamou pose sur la table 2 pains entiers et un demi-pain. Elle dit : « J’ai deux pains et demi. » On écrit 2 + 1/2, ou plus court 2 1/2. Si elle coupe tout en moitiés, elle obtient 5 moitiés, c’est-à-dire 5/2. Donc 2 1/2 = 5/2."
      },
      {
        type: "h",
        text: "Qu’est-ce qu’un nombre mixte ?"
      },
      {
        type: "rule",
        text: "Un nombre mixte (عدد كسري مختلط) est formé d’un nombre entier et d’une fraction plus petite que 1. Il représente leur somme : 2 1/2 = 2 + 1/2."
      },
      {
        type: "p",
        text: "Une fraction plus grande que 1 a un numérateur plus grand que son dénominateur, comme 7/3 ou 11/4. On peut l’écrire sous la forme d’un nombre mixte. On voit alors tout de suite combien il y a d’unités entières."
      },
      {
        type: "h",
        text: "D’une fraction à un nombre mixte"
      },
      {
        type: "rule",
        text: "On divise le numérateur par le dénominateur. Le quotient est la partie entière, le reste est le nouveau numérateur, et le dénominateur ne change pas."
      },
      {
        type: "example",
        text: "Écrire 17/5 sous la forme d’un nombre mixte. 17 ÷ 5 donne 3 et il reste 2, car 5 × 3 = 15 et 17 − 15 = 2. Donc 17/5 = 3 2/5."
      },
      {
        type: "h",
        text: "D’un nombre mixte à une fraction"
      },
      {
        type: "rule",
        text: "On multiplie la partie entière par le dénominateur, puis on ajoute le numérateur. Le dénominateur ne change pas."
      },
      {
        type: "example",
        text: "Écrire 4 2/3 sous la forme d’une fraction. 4 × 3 = 12 tiers, puis 12 + 2 = 14. Donc 4 2/3 = 14/3."
      },
      {
        type: "h",
        text: "Comparer et additionner"
      },
      {
        type: "list",
        items: [
          "Pour comparer, je regarde d’abord les parties entières : 3 1/4 est plus grand que 2 3/4.",
          "Si elles sont égales, je compare les fractions : 5 3/7 est plus grand que 5 2/7.",
          "Pour additionner, j’ajoute les entiers entre eux et les fractions entre elles.",
          "Si la somme des fractions dépasse 1, je transforme encore."
        ]
      },
      {
        type: "example",
        text: "Calculer 1 3/4 + 2 2/4. Entiers : 1 + 2 = 3. Fractions : 3/4 + 2/4 = 5/4 = 1 1/4. Total : 3 + 1 1/4 = 4 1/4. Vérification avec des fractions : 7/4 + 10/4 = 17/4, et 17/4 = 4 1/4."
      },
      {
        type: "example",
        text: "Problème : Brik marche 1 1/2 heure le matin et 2 1/2 heures l’après-midi. Entiers : 1 + 2 = 3. Fractions : 1/2 + 1/2 = 1. Total : 3 + 1 = 4 heures."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Lire 2 1/2 comme 2 × 1/2 : ici, il n’y a pas de signe, mais il s’agit d’une addition.",
          "Changer le dénominateur pendant la transformation : il reste le même.",
          "Laisser une fraction plus grande que 1 : 3 5/4 doit devenir 4 1/4."
        ]
      },
      {
        type: "rule",
        text: "En résumé : nombre mixte = partie entière + fraction plus petite que 1. On divise pour l’obtenir ; on multiplie puis on ajoute pour revenir à la fraction."
      },
      {
        type: "tip",
        text: "Pense aux pizzas ou aux pains : combien d’entiers, et combien de morceaux en plus ? Un petit dessin t’aidera toujours."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Que signifie 3 1/4 ?",
        choices: [
          "3 × 1/4",
          "3 + 1/4",
          "3 − 1/4"
        ],
        answer: 1,
        explanation: "Un nombre mixte est la somme d’un entier et d’une fraction : 3 unités et un quart."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Dans le nombre mixte égal à 11/4, quelle est la partie entière ?",
        answer: 2,
        explanation: "11 ÷ 4 donne 2, car 4 × 2 = 8, et il reste 3. Donc 11/4 = 2 3/4."
      },
      {
        id: "q3",
        type: "text",
        prompt: "Écris 5 1/2 sous la forme d’une fraction.",
        accept: [
          "11/2",
          "11 / 2"
        ],
        explanation: "5 × 2 = 10, puis 10 + 1 = 11. Donc 5 1/2 = 11/2."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Quel nombre mixte est égal à 19/6 ?",
        choices: [
          "3 6/1",
          "2 7/6",
          "3 1/6"
        ],
        answer: 2,
        explanation: "19 ÷ 6 donne 3 et il reste 1, car 6 × 3 = 18. Dans 2 7/6, la fraction est plus grande que 1, ce n’est pas la forme demandée."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "4 2/5 = 8/5",
        answer: false,
        explanation: "On calcule 4 × 5 + 2 = 22. Donc 4 2/5 = 22/5. Il ne faut pas multiplier 4 par 2."
      },
      {
        id: "q6",
        type: "text",
        prompt: "Écris 23/7 sous la forme d’un nombre mixte (exemple d’écriture : 4 1/2).",
        accept: [
          "3 2/7",
          "3 + 2/7",
          "3+2/7"
        ],
        explanation: "23 ÷ 7 donne 3 et il reste 2, car 7 × 3 = 21. Donc 23/7 = 3 2/7."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Quel est le plus grand nombre ?",
        choices: [
          "4 1/8",
          "3 7/8",
          "3 5/8"
        ],
        answer: 0,
        explanation: "On compare d’abord les parties entières : 4 est plus grand que 3, donc 4 1/8 est le plus grand."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Calcule : 2 1/2 + 3 1/2",
        answer: 6,
        explanation: "Entiers : 2 + 3 = 5. Fractions : 1/2 + 1/2 = 1. Total : 5 + 1 = 6."
      },
      {
        id: "q9",
        type: "tf",
        prompt: "2 3/4 heures, c’est 2 heures et 45 minutes.",
        answer: true,
        explanation: "Un quart d’heure dure 15 minutes, donc trois quarts d’heure durent 3 × 15 = 45 minutes."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Une couturière a besoin de 1 3/5 mètre de tissu pour un caftan et de 2 4/5 mètres pour un autre. Combien de mètres lui faut-il ? Donne un nombre mixte.",
        modelAnswer: "Entiers : 1 + 2 = 3. Fractions : 3/5 + 4/5 = 7/5 = 1 2/5. Total : 3 + 1 2/5 = 4 2/5. Il lui faut 4 2/5 mètres de tissu.",
        explanation: "On vérifie avec des fractions : 8/5 + 14/5 = 22/5, et 22/5 = 4 2/5."
      }
    ]
  },
  {
    id: "6AP-math-p6",
    levelId: "6AP",
    subjectId: "math",
    title: "Multiplier des fractions",
    lang: "fr",
    objectives: [
      "Multiplier une fraction par un entier et par une autre fraction",
      "Prendre une fraction d’une quantité",
      "Simplifier avant ou après le calcul"
    ],
    lesson: [
      {
        type: "h",
        text: "Un champ de menthe"
      },
      {
        type: "p",
        text: "Près de Berkane, Lahcen possède un champ rectangulaire. Il cultive les 3/4 du champ. Sur cette partie, 2/5 sont plantés de menthe. Quelle fraction du champ entier est en menthe ? On cherche les 2/5 de 3/4, c’est-à-dire 2/5 × 3/4."
      },
      {
        type: "p",
        text: "Coupons le champ en 4 bandes verticales et 5 bandes horizontales : cela fait 4 × 5 = 20 petites parts égales. La menthe occupe 3 bandes sur 4 et 2 bandes sur 5, donc 3 × 2 = 6 parts. La menthe couvre 6/20 du champ."
      },
      {
        type: "h",
        text: "La règle"
      },
      {
        type: "rule",
        text: "Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux : a/b × c/d = (a × c)/(b × d)."
      },
      {
        type: "rule",
        text: "Un nombre entier s’écrit avec le dénominateur 1 : 5 = 5/1. Donc 5 × 2/7 = 10/7."
      },
      {
        type: "rule",
        text: "Prendre une fraction d’une quantité, c’est multiplier : les 2/3 de 18, c’est 2/3 × 18 = 12."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. J’écris les entiers et les nombres mixtes sous la forme de fractions.",
          "2. Je cherche si je peux simplifier un numérateur avec un dénominateur.",
          "3. Je multiplie les numérateurs, puis les dénominateurs.",
          "4. Je simplifie le résultat si c’est encore possible."
        ]
      },
      {
        type: "h",
        text: "Des exemples résolus"
      },
      {
        type: "example",
        text: "Calculer 3/5 × 2/7. Numérateurs : 3 × 2 = 6. Dénominateurs : 5 × 7 = 35. Donc 3/5 × 2/7 = 6/35. Cette fraction ne se simplifie pas."
      },
      {
        type: "example",
        text: "Calculer 2/5 × 3/4. On trouve 6/20. On divise par 2 en haut et en bas : 6/20 = 3/10. La menthe de Lahcen couvre 3/10 du champ."
      },
      {
        type: "example",
        text: "Simplifier avant de multiplier : 8/9 × 3/4. Le 8 et le 4 se divisent par 4 : il reste 2 et 1. Le 3 et le 9 se divisent par 3 : il reste 1 et 3. On obtient 2/3 × 1/1 = 2/3."
      },
      {
        type: "example",
        text: "Avec un nombre mixte : 2 1/2 × 3/10. On écrit 2 1/2 = 5/2. Puis 5/2 × 3/10 = 15/20 = 3/4."
      },
      {
        type: "h",
        text: "Le résultat peut être plus petit"
      },
      {
        type: "p",
        text: "1/2 × 1/3 = 1/6 : la moitié d’un tiers est plus petite qu’un tiers. Quand on multiplie un nombre par une fraction plus petite que 1, le résultat est plus petit que ce nombre. C’est normal !"
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Chercher un dénominateur commun : c’est utile pour additionner, pas pour multiplier.",
          "Multiplier l’entier en haut et en bas : 3 × 2/7 = 6/7, et pas 6/21.",
          "Oublier de transformer les nombres mixtes en fractions."
        ]
      },
      {
        type: "rule",
        text: "En résumé : haut × haut, bas × bas, puis je simplifie. Le mot « de » dans « les 2/3 de 18 » se traduit par une multiplication."
      },
      {
        type: "tip",
        text: "Simplifie avant de multiplier : tu travailles avec de petits nombres et tu gagnes du temps."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "text",
        prompt: "Calcule 1/2 × 3/5.",
        accept: [
          "3/10",
          "3 / 10",
          "0,3"
        ],
        explanation: "1 × 3 = 3 et 2 × 5 = 10. Donc 1/2 × 3/5 = 3/10."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Combien font 4 × 2/9 ?",
        choices: [
          "8/36",
          "6/9",
          "8/9"
        ],
        answer: 2,
        explanation: "4 = 4/1, donc 4/1 × 2/9 = 8/9. Le dénominateur reste 9."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Calcule les 3/4 de 20.",
        answer: 15,
        explanation: "3/4 × 20 = 60/4 = 15. Autre façon : 20 ÷ 4 = 5, puis 5 × 3 = 15."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Pour multiplier deux fractions, il faut le même dénominateur.",
        answer: false,
        explanation: "Le dénominateur commun sert pour l’addition et la soustraction. Pour la multiplication, on multiplie directement."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Quelle est la forme simplifiée de 5/6 × 3/10 ?",
        choices: [
          "15/16",
          "1/4",
          "8/16"
        ],
        answer: 1,
        explanation: "5 × 3 = 15 et 6 × 10 = 60. Puis 15/60 = 1/4, en divisant par 15."
      },
      {
        id: "q6",
        type: "text",
        prompt: "Calcule 7/8 × 4/7 et simplifie.",
        accept: [
          "1/2",
          "1 / 2",
          "0,5"
        ],
        explanation: "7 × 4 = 28 et 8 × 7 = 56. Puis 28/56 = 1/2. On peut aussi simplifier par 7 et par 4 avant de multiplier."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "1/2 × 1/4 est plus petit que 1/4.",
        answer: true,
        explanation: "1/2 × 1/4 = 1/8. La moitié d’un quart est plus petite qu’un quart."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Une classe compte 32 élèves. Les 5/8 viennent à pied. Combien d’élèves viennent à pied ?",
        answer: 20,
        explanation: "32 ÷ 8 = 4, puis 4 × 5 = 20. Donc 20 élèves viennent à pied.",
        unit: "élèves"
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Calcule 1 1/3 × 3/8.",
        choices: [
          "1/2",
          "1 3/24",
          "3/11"
        ],
        answer: 0,
        explanation: "1 1/3 = 4/3. Puis 4/3 × 3/8 = 12/24 = 1/2."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Une citerne contient 600 litres d’eau. On utilise les 2/3 pour le jardin, et 1/4 de cette eau sert aux tomates. Quelle fraction de la citerne sert aux tomates ? Combien de litres ?",
        modelAnswer: "1/4 × 2/3 = 2/12 = 1/6. Les tomates reçoivent 1/6 de la citerne. 600 × 1/6 = 100 litres.",
        explanation: "On prend un quart des deux tiers, donc on multiplie. Vérification : les 2/3 de 600 font 400 litres, et le quart de 400 fait 100 litres."
      }
    ]
  },
  {
    id: "6AP-math-p7",
    levelId: "6AP",
    subjectId: "math",
    title: "Diviser des fractions",
    lang: "fr",
    objectives: [
      "Trouver l’inverse d’une fraction",
      "Diviser une fraction par un entier, un entier par une fraction, et deux fractions entre elles",
      "Résoudre des problèmes de partage avec des fractions"
    ],
    lesson: [
      {
        type: "h",
        text: "Remplir des verres"
      },
      {
        type: "p",
        text: "Une théière contient 3/4 de litre de thé à la menthe. Un petit verre contient 1/8 de litre. Combien de verres Khira peut-elle remplir ? On cherche combien de fois il y a 1/8 dans 3/4 : c’est 3/4 ÷ 1/8."
      },
      {
        type: "p",
        text: "Comme 3/4 = 6/8, et que 1/8 entre 6 fois dans 6/8, elle remplit 6 verres. On trouve le même résultat avec 3/4 × 8 = 24/4 = 6. Diviser par 1/8, c’est multiplier par 8."
      },
      {
        type: "h",
        text: "L’inverse d’une fraction"
      },
      {
        type: "rule",
        text: "L’inverse (مقلوب) d’une fraction s’obtient en échangeant le numérateur et le dénominateur. L’inverse de 2/5 est 5/2. Un nombre multiplié par son inverse donne 1 : 2/5 × 5/2 = 10/10 = 1."
      },
      {
        type: "list",
        items: [
          "L’inverse de 7, qui s’écrit 7/1, est 1/7.",
          "L’inverse de 1/3 est 3.",
          "Le nombre 0 n’a pas d’inverse."
        ]
      },
      {
        type: "h",
        text: "La règle de la division"
      },
      {
        type: "rule",
        text: "Diviser par une fraction, c’est multiplier par son inverse : a/b ÷ c/d = a/b × d/c."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. J’écris les entiers et les nombres mixtes sous la forme de fractions.",
          "2. Je recopie la première fraction sans la changer.",
          "3. Je remplace ÷ par ×.",
          "4. J’écris l’inverse de la deuxième fraction.",
          "5. Je multiplie et je simplifie."
        ]
      },
      {
        type: "h",
        text: "Des exemples résolus"
      },
      {
        type: "example",
        text: "Fraction divisée par une fraction : 2/3 ÷ 5/7 = 2/3 × 7/5 = 14/15."
      },
      {
        type: "example",
        text: "Fraction divisée par un entier : 4/5 ÷ 2 = 4/5 × 1/2 = 4/10 = 2/5. C’est logique : la moitié de 4 cinquièmes est 2 cinquièmes."
      },
      {
        type: "example",
        text: "Entier divisé par une fraction : 6 ÷ 3/4 = 6 × 4/3 = 24/3 = 8. Dans 6, il y a 8 fois trois quarts."
      },
      {
        type: "example",
        text: "Problème avec un nombre mixte : on coupe un ruban de 4 1/2 m en morceaux de 3/4 m. On écrit 4 1/2 = 9/2. Puis 9/2 ÷ 3/4 = 9/2 × 4/3 = 36/6 = 6. On obtient 6 morceaux. Vérification : 6 × 3/4 = 18/4 = 4 1/2."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Inverser la première fraction : on inverse seulement la deuxième, celle par laquelle on divise.",
          "Garder le signe ÷ après avoir inversé : il devient ×.",
          "Croire que le résultat est toujours plus petit : 6 ÷ 3/4 = 8, car on divise par un nombre plus petit que 1."
        ]
      },
      {
        type: "rule",
        text: "En résumé : je garde la première, je change ÷ en ×, j’inverse la deuxième. Puis je multiplie et je simplifie."
      },
      {
        type: "tip",
        text: "Retiens la petite phrase « je garde, je change, j’inverse ». Et vérifie en multipliant ton résultat par le diviseur : tu dois retrouver le départ."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "text",
        prompt: "Quel est l’inverse de 3/8 ?",
        accept: [
          "8/3",
          "8 / 3"
        ],
        explanation: "On échange le numérateur et le dénominateur : 8/3. Vérification : 3/8 × 8/3 = 24/24 = 1."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Comment calcule-t-on 2/5 ÷ 3/4 ?",
        choices: [
          "5/2 × 3/4",
          "2/5 × 3/4",
          "2/5 × 4/3"
        ],
        answer: 2,
        explanation: "On garde 2/5, on change ÷ en ×, et on inverse 3/4, qui devient 4/3. Le résultat est 8/15."
      },
      {
        id: "q3",
        type: "text",
        prompt: "Calcule 1/2 ÷ 3/5.",
        accept: [
          "5/6",
          "5 / 6"
        ],
        explanation: "1/2 ÷ 3/5 = 1/2 × 5/3 = 5/6."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Calcule : 5 ÷ 1/2",
        answer: 10,
        explanation: "5 ÷ 1/2 = 5 × 2 = 10. Dans 5 unités, il y a 10 moitiés."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "6/7 ÷ 3 = 18/7",
        answer: false,
        explanation: "Diviser par 3, c’est multiplier par 1/3 : 6/7 × 1/3 = 6/21 = 2/7. On trouve 18/7 si on multiplie par 3."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Combien font 3/4 ÷ 3/8 ?",
        choices: [
          "2",
          "9/32",
          "1/2"
        ],
        answer: 0,
        explanation: "3/4 × 8/3 = 24/12 = 2. Il y a deux fois trois huitièmes dans trois quarts."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Diviser par 1/10, c’est multiplier par 10.",
        answer: true,
        explanation: "L’inverse de 1/10 est 10. Par exemple, 4 ÷ 1/10 = 4 × 10 = 40."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Un berger de l’Atlas verse 9 litres de lait dans des bouteilles de 3/4 de litre. Combien de bouteilles remplit-il ?",
        answer: 12,
        explanation: "9 ÷ 3/4 = 9 × 4/3 = 36/3 = 12. Vérification : 12 × 3/4 = 36/4 = 9.",
        unit: "bouteilles"
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Quatre enfants se partagent également 2/3 d’un gâteau. Quelle fraction du gâteau reçoit chacun ?",
        choices: [
          "8/3",
          "1/6",
          "2/7"
        ],
        answer: 1,
        explanation: "2/3 ÷ 4 = 2/3 × 1/4 = 2/12 = 1/6."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Un tailleur a 7 1/2 m de tissu. Il lui faut 5/4 m pour une chemise. Combien de chemises peut-il coudre ? Vérifie ton résultat.",
        modelAnswer: "7 1/2 = 15/2. Puis 15/2 ÷ 5/4 = 15/2 × 4/5 = 60/10 = 6. Il peut coudre 6 chemises. Vérification : 6 × 5/4 = 30/4 = 7 1/2.",
        explanation: "On cherche combien de fois 5/4 m entre dans 7 1/2 m : c’est une division. On transforme d’abord le nombre mixte en fraction."
      }
    ]
  },
  {
    id: "6AP-math-p8",
    levelId: "6AP",
    subjectId: "math",
    title: "Multiplier et diviser par 10, 100, 1 000, 0,1, 0,01 et 0,001",
    lang: "fr",
    objectives: [
      "Multiplier et diviser rapidement par 10, 100 et 1 000",
      "Multiplier et diviser par 0,1, 0,01 et 0,001",
      "Utiliser ces calculs dans des conversions et des problèmes"
    ],
    lesson: [
      {
        type: "h",
        text: "Une commande de sachets"
      },
      {
        type: "p",
        text: "Une coopérative de Taliouine prépare des sachets de 0,5 g de safran. Combien pèsent 100 sachets ? 0,5 × 100 = 50 g. Mokhtar trouve la réponse de tête, en une seconde. Quel est son secret ? Il connaît la règle des rangs."
      },
      {
        type: "h",
        text: "Multiplier par 10, 100, 1 000"
      },
      {
        type: "p",
        text: "Quand on multiplie par 10, chaque chiffre prend une valeur dix fois plus grande. Dans l’écriture, la virgule se retrouve un rang plus à droite."
      },
      {
        type: "rule",
        text: "Multiplier par 10, 100 ou 1 000 : la virgule se déplace de 1, 2 ou 3 rangs vers la droite. On complète avec des zéros si nécessaire."
      },
      {
        type: "h",
        text: "Diviser par 10, 100, 1 000"
      },
      {
        type: "rule",
        text: "Diviser par 10, 100 ou 1 000 : la virgule se déplace de 1, 2 ou 3 rangs vers la gauche. On complète avec des zéros si nécessaire."
      },
      {
        type: "h",
        text: "Et avec 0,1, 0,01 et 0,001 ?"
      },
      {
        type: "p",
        text: "0,1 est un dixième : 0,1 = 1/10. Multiplier par 1/10, c’est prendre un dixième, donc diviser par 10. Et diviser par 1/10, c’est multiplier par son inverse, 10."
      },
      {
        type: "rule",
        text: "Multiplier par 0,1, 0,01 ou 0,001, c’est diviser par 10, 100 ou 1 000. Diviser par 0,1, 0,01 ou 0,001, c’est multiplier par 10, 100 ou 1 000."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je regarde l’opération et le nombre.",
          "2. Avec 0,1, 0,01 ou 0,001, je remplace par l’opération contraire avec 10, 100 ou 1 000.",
          "3. Je compte les rangs : 1, 2 ou 3.",
          "4. Je déplace la virgule : à droite pour × 10, 100, 1 000, à gauche pour ÷ 10, 100, 1 000.",
          "5. Je vérifie que le résultat est bien plus grand ou plus petit."
        ]
      },
      {
        type: "h",
        text: "Des exemples résolus"
      },
      {
        type: "example",
        text: "3,47 × 100. Deux rangs vers la droite : 347. Et 3,4 × 1 000 : trois rangs vers la droite, je complète avec des zéros : 3 400."
      },
      {
        type: "example",
        text: "25,6 ÷ 100. Deux rangs vers la gauche, je complète avec un zéro : 0,256. Et 72 ÷ 1 000 = 0,072, car la virgule de 72 est cachée après le 2."
      },
      {
        type: "example",
        text: "48 × 0,01. Je remplace : 48 ÷ 100 = 0,48. Le résultat est plus petit que 48, c’est normal."
      },
      {
        type: "example",
        text: "6,2 ÷ 0,001. Je remplace : 6,2 × 1 000 = 6 200. Le résultat est plus grand, car 0,001 entre 6 200 fois dans 6,2."
      },
      {
        type: "example",
        text: "Conversion : 2,35 km en mètres. 1 km = 1 000 m, donc 2,35 × 1 000 = 2 350 m."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Ajouter un zéro à un nombre décimal : 2,5 × 10 = 25, et pas 2,50.",
          "Se tromper de sens : je me demande toujours si le résultat doit être plus grand ou plus petit.",
          "Croire que diviser donne toujours un nombre plus petit : 5 ÷ 0,1 = 50."
        ]
      },
      {
        type: "rule",
        text: "En résumé : × 0,1 équivaut à ÷ 10, et ÷ 0,1 équivaut à × 10. De même avec 0,01 et 100, et avec 0,001 et 1 000."
      },
      {
        type: "tip",
        text: "Le nombre de zéros, ou de chiffres après la virgule dans 0,1, 0,01 et 0,001, te donne le nombre de rangs. Un seul regard suffit !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule : 4,83 × 10",
        answer: 48.3,
        explanation: "Un rang vers la droite : 48,3."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule : 56 ÷ 100",
        answer: 0.56,
        explanation: "Deux rangs vers la gauche : 0,56."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Combien font 7,2 × 1 000 ?",
        choices: [
          "72",
          "720",
          "7 200"
        ],
        answer: 2,
        explanation: "Trois rangs vers la droite. Il n’y a qu’un chiffre après la virgule, donc on complète avec deux zéros : 7 200."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Multiplier par 0,1 revient à :",
        choices: [
          "multiplier par 10",
          "diviser par 10",
          "ajouter un zéro"
        ],
        answer: 1,
        explanation: "0,1 = 1/10. Prendre un dixième d’un nombre, c’est le diviser par 10."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Calcule : 35 × 0,01",
        answer: 0.35,
        explanation: "C’est 35 ÷ 100 = 0,35."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Calcule : 8,4 ÷ 0,1",
        answer: 84,
        explanation: "Diviser par 0,1, c’est multiplier par 10 : 8,4 × 10 = 84."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "9 ÷ 0,01 = 0,09",
        answer: false,
        explanation: "Diviser par 0,01, c’est multiplier par 100 : 9 × 100 = 900. Le nombre 0,09 est le résultat de 9 × 0,01."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Par quel nombre a-t-on multiplié 0,6 pour obtenir 600 ?",
        choices: [
          "1 000",
          "100",
          "0,001"
        ],
        answer: 0,
        explanation: "La virgule s’est déplacée de trois rangs vers la droite, donc on a multiplié par 1 000."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Une pièce a une épaisseur de 0,002 m. Quelle est l’épaisseur en millimètres ?",
        answer: 2,
        explanation: "1 m = 1 000 mm, donc 0,002 × 1 000 = 2 mm.",
        unit: "mm"
      },
      {
        id: "q10",
        type: "open",
        prompt: "Une rame de 500 feuilles a une hauteur de 50 mm. Calcule l’épaisseur d’une feuille, puis la hauteur d’une pile de 1 000 feuilles en centimètres.",
        modelAnswer: "Une feuille : 50 ÷ 500 = 0,1 mm. 1 000 feuilles : 0,1 × 1 000 = 100 mm. Et 100 ÷ 10 = 10 cm.",
        explanation: "On simplifie d’abord : 50 ÷ 500 = 5 ÷ 50 = 0,1. Puis on utilise la règle × 1 000, et 1 cm = 10 mm."
      }
    ]
  },
  {
    id: "6AP-math-p9",
    levelId: "6AP",
    subjectId: "math",
    title: "La division des nombres décimaux",
    lang: "fr",
    objectives: [
      "Diviser un nombre décimal par un nombre entier",
      "Diviser par un nombre décimal",
      "Donner une valeur approchée d’un quotient"
    ],
    lesson: [
      {
        type: "h",
        text: "Partager la facture"
      },
      {
        type: "p",
        text: "Quatre amis mangent un tajine à Azilal. La facture est de 142 DH. Combien paie chacun ? 142 ÷ 4 donne 35, et il reste 2 DH. On peut continuer le partage : 2 DH font 20 dixièmes, et 20 ÷ 4 = 5 dixièmes. Chacun paie 35,5 DH, c’est-à-dire 35 DH et 50 centimes."
      },
      {
        type: "h",
        text: "Diviser un décimal par un entier"
      },
      {
        type: "rule",
        text: "On divise d’abord la partie entière. Quand on abaisse le premier chiffre après la virgule du dividende, on place la virgule au quotient. Puis on continue."
      },
      {
        type: "example",
        text: "17,4 ÷ 3. Je divise 17 par 3 : je trouve 5, et il reste 2. J’abaisse le 4 et je place la virgule au quotient. 24 ÷ 3 = 8. Donc 17,4 ÷ 3 = 5,8. Vérification : 5,8 × 3 = 17,4."
      },
      {
        type: "example",
        text: "5,1 ÷ 6. 5 est plus petit que 6 : j’écris 0 et la virgule. 51 ÷ 6 donne 8, et il reste 3. J’ajoute un zéro : 30 ÷ 6 = 5. Donc 5,1 ÷ 6 = 0,85."
      },
      {
        type: "h",
        text: "Diviser par un nombre décimal"
      },
      {
        type: "p",
        text: "On ne sait pas poser directement une division par 0,6. On utilise une propriété : si on multiplie le dividende et le diviseur par le même nombre (différent de 0), le quotient ne change pas. Par exemple, 8 ÷ 2 = 4 et 80 ÷ 20 = 4."
      },
      {
        type: "rule",
        text: "Pour diviser par un nombre décimal, on multiplie le dividende et le diviseur par 10, 100 ou 1 000, pour que le diviseur devienne un nombre entier."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je compte les chiffres après la virgule du diviseur.",
          "2. Je multiplie les deux nombres par 10, 100 ou 1 000.",
          "3. Je pose la division par le diviseur entier.",
          "4. Je place la virgule au quotient au bon moment.",
          "5. Je vérifie : quotient × diviseur = dividende."
        ]
      },
      {
        type: "example",
        text: "4,38 ÷ 0,6. Le diviseur a un chiffre après la virgule : je multiplie les deux nombres par 10. 43,8 ÷ 6 = 7,3. Vérification : 7,3 × 0,6 = 4,38."
      },
      {
        type: "example",
        text: "9 ÷ 0,25. Je multiplie les deux nombres par 100 : 900 ÷ 25 = 36. Il y a 36 fois un quart dans 9."
      },
      {
        type: "h",
        text: "Quand la division ne s’arrête pas"
      },
      {
        type: "p",
        text: "10 ÷ 3 = 3,333… Il reste toujours 1. On donne alors une valeur approchée."
      },
      {
        type: "rule",
        text: "Pour arrondir au centième, je regarde le chiffre des millièmes : s’il vaut 0, 1, 2, 3 ou 4, je garde le centième ; s’il vaut 5 ou plus, j’ajoute 1 au centième. Ainsi 10 ÷ 3 ≈ 3,33 et 20 ÷ 3 ≈ 6,67."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Multiplier seulement le diviseur par 10 : il faut multiplier les deux nombres.",
          "Oublier la virgule au quotient.",
          "Oublier le 0 au quotient : 6,12 ÷ 3 = 2,04, et pas 2,4."
        ]
      },
      {
        type: "rule",
        text: "En résumé : je rends le diviseur entier, je divise, je place la virgule, je vérifie par une multiplication."
      },
      {
        type: "tip",
        text: "Avant de poser l’opération, estime le résultat : 43,8 ÷ 6 est proche de 42 ÷ 6 = 7. Si tu trouves 73, tu sauras que la virgule est à revoir."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule : 9,6 ÷ 4",
        answer: 2.4,
        explanation: "9 ÷ 4 donne 2 et il reste 1. J’abaisse le 6 : 16 ÷ 4 = 4. Donc 2,4."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule : 7 ÷ 2",
        answer: 3.5,
        explanation: "7 ÷ 2 donne 3 et il reste 1, soit 10 dixièmes. 10 ÷ 2 = 5. Donc 3,5."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Pour calculer 5,4 ÷ 0,9, on peut calculer :",
        choices: [
          "5,4 ÷ 9",
          "54 ÷ 9",
          "54 ÷ 0,9"
        ],
        answer: 1,
        explanation: "On multiplie les deux nombres par 10 : 54 ÷ 9 = 6. Si on en multiplie un seul, le quotient change."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Calcule : 3,6 ÷ 0,12",
        answer: 30,
        explanation: "On multiplie les deux nombres par 100 : 360 ÷ 12 = 30. Vérification : 30 × 0,12 = 3,6."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "8,04 ÷ 4 = 2,1",
        answer: false,
        explanation: "8 ÷ 4 = 2, puis 0 ÷ 4 = 0, puis 4 ÷ 4 = 1. Le quotient est 2,01. Il ne faut pas oublier le 0."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "12 ÷ 0,5 = 24",
        answer: true,
        explanation: "On multiplie par 10 : 120 ÷ 5 = 24. Dans 12, il y a 24 moitiés."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Donne la valeur de 25 ÷ 7 arrondie au dixième.",
        answer: 3.6,
        explanation: "25 ÷ 7 = 3,57… Le chiffre des centièmes est 7, donc on ajoute 1 au dixième : 3,6."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Mina achète 1,5 kg de raisin et paie 27 DH. Quel est le prix d’un kilogramme ?",
        answer: 18,
        explanation: "27 ÷ 1,5 = 270 ÷ 15 = 18. Vérification : 18 × 1,5 = 27.",
        unit: "DH"
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Un seau contient 7,5 L d’eau. Combien de bouteilles de 0,75 L peut-on remplir ?",
        choices: [
          "1",
          "100",
          "10"
        ],
        answer: 2,
        explanation: "7,5 ÷ 0,75 = 750 ÷ 75 = 10 bouteilles."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Une voiture consomme 31,2 L de carburant pour 480 km. Calcule sa consommation pour 100 km et vérifie.",
        modelAnswer: "480 km, c’est 4,8 fois 100 km. 31,2 ÷ 4,8 = 312 ÷ 48 = 6,5. La voiture consomme 6,5 L pour 100 km. Vérification : 6,5 × 4,8 = 31,2.",
        explanation: "On cherche d’abord combien de fois il y a 100 km dans le trajet, puis on rend le diviseur entier en multipliant par 10."
      }
    ]
  },
  {
    id: "6AP-math-p10",
    levelId: "6AP",
    subjectId: "math",
    title: "Angles complémentaires et supplémentaires",
    lang: "fr",
    objectives: [
      "Reconnaître deux angles adjacents",
      "Reconnaître deux angles complémentaires ou supplémentaires",
      "Calculer la mesure d’un angle inconnu"
    ],
    lesson: [
      {
        type: "h",
        text: "L’échelle contre le mur"
      },
      {
        type: "p",
        text: "Hamou appuie une échelle contre un mur vertical, sur un sol horizontal. L’échelle fait un angle de 65° avec le sol. Quel angle fait-elle avec le mur ? Pas besoin de rapporteur : le mur, le sol et l’échelle forment un triangle rectangle, et les deux angles pointus font ensemble 90°. Donc l’angle cherché mesure 90 − 65 = 25°."
      },
      {
        type: "h",
        text: "Rappel sur les angles"
      },
      {
        type: "list",
        items: [
          "Angle aigu : entre 0° et 90°",
          "Angle droit : 90°",
          "Angle obtus : entre 90° et 180°",
          "Angle plat : 180°, ses deux côtés forment une ligne droite"
        ]
      },
      {
        type: "h",
        text: "Angles adjacents"
      },
      {
        type: "rule",
        text: "Deux angles sont adjacents (متجاورتان) s’ils ont le même sommet, un côté commun, et s’ils sont situés de part et d’autre de ce côté."
      },
      {
        type: "h",
        text: "Angles complémentaires et angles supplémentaires"
      },
      {
        type: "rule",
        text: "Deux angles sont complémentaires (متتامتان) si la somme de leurs mesures est égale à 90°."
      },
      {
        type: "rule",
        text: "Deux angles sont supplémentaires (متكاملتان) si la somme de leurs mesures est égale à 180°."
      },
      {
        type: "p",
        text: "Deux angles complémentaires et adjacents forment un angle droit. Deux angles supplémentaires et adjacents forment un angle plat. Mais deux angles éloignés l’un de l’autre peuvent aussi être complémentaires ou supplémentaires : seule la somme compte."
      },
      {
        type: "h",
        text: "La méthode pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je lis l’énoncé : angle droit ou angle plat ?",
          "2. Je choisis la somme : 90° ou 180°.",
          "3. Je soustrais la mesure connue.",
          "4. Je vérifie en additionnant."
        ]
      },
      {
        type: "h",
        text: "Des exemples résolus"
      },
      {
        type: "example",
        text: "Quel est le complémentaire de 37° ? 90 − 37 = 53. Il mesure 53°. Vérification : 37 + 53 = 90."
      },
      {
        type: "example",
        text: "Quel est le supplémentaire de 124° ? 180 − 124 = 56. Il mesure 56°. Vérification : 124 + 56 = 180."
      },
      {
        type: "example",
        text: "Les points A, O et B sont alignés, avec O entre A et B. Une demi-droite [OC) forme l’angle AOC = 48°. Combien mesure l’angle COB ? L’angle AOB est plat, donc les deux angles sont supplémentaires. COB = 180 − 48 = 132°."
      },
      {
        type: "example",
        text: "Deux angles sont complémentaires, et l’un est le double de l’autre. Le petit compte pour 1 part et le grand pour 2 parts : 3 parts en tout. 90 ÷ 3 = 30. Le petit mesure 30° et le grand 2 × 30 = 60°. Vérification : 30 + 60 = 90."
      },
      {
        type: "h",
        text: "Les erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Confondre les deux mots : complémentaires pour 90°, supplémentaires pour 180°.",
          "Croire que deux angles complémentaires doivent se toucher : non, seule la somme compte.",
          "Chercher le complémentaire d’un angle obtus : il n’existe pas, car l’angle dépasse déjà 90°."
        ]
      },
      {
        type: "rule",
        text: "En résumé : complémentaires → somme 90° (angle droit) ; supplémentaires → somme 180° (angle plat). Pour trouver l’angle inconnu, je soustrais."
      },
      {
        type: "tip",
        text: "Une astuce : C vient avant S dans l’alphabet, comme 90 vient avant 180. C pour complémentaires, S pour supplémentaires !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Quel est le complémentaire d’un angle de 20° ?",
        answer: 70,
        explanation: "La somme doit être 90° : 90 − 20 = 70.",
        unit: "°"
      },
      {
        id: "q2",
        type: "number",
        prompt: "Quel est le supplémentaire d’un angle de 75° ?",
        answer: 105,
        explanation: "La somme doit être 180° : 180 − 75 = 105.",
        unit: "°"
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Des angles de 110° et 70° sont :",
        choices: [
          "complémentaires",
          "supplémentaires",
          "ni l’un ni l’autre"
        ],
        answer: 1,
        explanation: "110 + 70 = 180, donc ils sont supplémentaires."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Quel couple d’angles est complémentaire ?",
        choices: [
          "42° et 48°",
          "50° et 50°",
          "120° et 60°"
        ],
        answer: 0,
        explanation: "42 + 48 = 90. Les autres sommes sont 100 et 180."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "Deux angles complémentaires sont toujours adjacents.",
        answer: false,
        explanation: "Seule la somme de 90° compte. Un angle de 30° sur une feuille et un angle de 60° sur une autre sont complémentaires."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "Le supplémentaire d’un angle droit est un angle droit.",
        answer: true,
        explanation: "180 − 90 = 90 : c’est bien un angle droit."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Un angle mesure 100°. Que peut-on dire de son complémentaire ?",
        choices: [
          "Il mesure 80°",
          "Il mesure 10°",
          "Il n’existe pas"
        ],
        answer: 2,
        explanation: "100° dépasse déjà 90°, donc on ne peut pas compléter jusqu’à 90°. L’angle de 80° est son supplémentaire."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Deux angles supplémentaires ont la même mesure. Combien mesure chacun ?",
        answer: 90,
        explanation: "180 ÷ 2 = 90. Ce sont deux angles droits.",
        unit: "°"
      },
      {
        id: "q9",
        type: "number",
        prompt: "A, O et B sont alignés, avec O entre A et B. L’angle AOC mesure 35° et l’angle DOB mesure 55°. Les demi-droites [OC) et [OD) sont du même côté de (AB). Combien mesure l’angle COD ?",
        answer: 90,
        explanation: "L’angle plat AOB mesure 180° et il est partagé en trois angles : 180 − 35 − 55 = 90.",
        unit: "°"
      },
      {
        id: "q10",
        type: "open",
        prompt: "Deux angles sont supplémentaires, et l’un est le triple de l’autre. Calcule les deux mesures et vérifie.",
        modelAnswer: "Le petit angle compte pour 1 part et le grand pour 3 parts, donc 4 parts en tout. 180 ÷ 4 = 45. Le petit mesure 45° et le grand 3 × 45 = 135°. Vérification : 45 + 135 = 180.",
        explanation: "On partage 180° en 4 parts égales. Un petit schéma avec des segments égaux aide à voir les parts."
      }
    ]
  }
];
