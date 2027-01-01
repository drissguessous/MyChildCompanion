import type { Chapter } from '../types';

export const GEN_D_3AP_MATH_4: Chapter[] = [
  {
    "id": "3AP-math-o21",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Mesurer des capacités",
    "lang": "fr",
    "objectives": [
      "Connaître le litre, le décilitre, le centilitre et le millilitre",
      "Choisir l’unité qui convient",
      "Convertir et comparer des capacités simples"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Combien d’eau dans la carafe ?"
      },
      {
        "type": "p",
        "text": "Tiziri prépare du jus d’orange pour sa famille, à Azilal. Elle a une grande carafe et des petits verres. Elle se demande : combien de verres puis-je remplir ? Pour répondre, il faut savoir mesurer des capacités."
      },
      {
        "type": "h",
        "text": "1. La capacité et le litre"
      },
      {
        "type": "rule",
        "text": "La capacité d’un récipient, c’est la quantité de liquide qu’il peut contenir quand il est plein. L’unité principale est le litre. On écrit L."
      },
      {
        "type": "p",
        "text": "Une grande bouteille d’huile contient souvent 1 L ou 2 L. Pour les petits récipients, on utilise des unités plus petites que le litre : le décilitre (dL), le centilitre (cL) et le millilitre (mL)."
      },
      {
        "type": "rule",
        "text": "1 L = 10 dL = 100 cL = 1 000 mL. On a aussi : 1 dL = 10 cL et 1 cL = 10 mL."
      },
      {
        "type": "list",
        "items": [
          "Une cuillère à café : environ 5 mL.",
          "Un verre : environ 20 cL.",
          "Une petite bouteille d’eau : 50 cL, c’est un demi-litre.",
          "Un seau : environ 10 L."
        ]
      },
      {
        "type": "h",
        "text": "2. La méthode pour convertir ou comparer"
      },
      {
        "type": "list",
        "items": [
          "Je regarde l’unité de départ et l’unité demandée.",
          "Je me rappelle l’égalité utile, par exemple 1 L = 100 cL.",
          "Je multiplie pour aller vers une unité plus petite.",
          "Pour comparer deux capacités, je les écris d’abord dans la même unité."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 1 : convertir 3 L en cL.\nJe sais que 1 L = 100 cL.\nDonc 3 L = 3 × 100 cL = 300 cL."
      },
      {
        "type": "example",
        "text": "Exemple 2 : convertir 2 L et 5 dL en dL.\n2 L = 2 × 10 dL = 20 dL.\nJ’ajoute les 5 dL : 20 + 5 = 25.\nDonc 2 L et 5 dL = 25 dL."
      },
      {
        "type": "example",
        "text": "Exemple 3 : la carafe de Tiziri contient 1 L. Un verre contient 20 cL. Combien de verres peut-elle remplir ?\nMême unité : 1 L = 100 cL.\nJe compte de 20 en 20 : 20, 40, 60, 80, 100. Cela fait 5 fois 20.\nElle peut remplir 5 verres."
      },
      {
        "type": "h",
        "text": "3. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne compare pas seulement les nombres : 50 cL est plus petit que 1 L, même si 50 est plus grand que 1.",
          "Un récipient haut et mince ne contient pas toujours plus qu’un récipient bas et large.",
          "N’oublie pas d’écrire l’unité après le nombre."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "La capacité se mesure en litres. 1 L = 10 dL = 100 cL = 1 000 mL. Avant de comparer ou d’additionner, je mets tout dans la même unité."
      },
      {
        "type": "tip",
        "text": "Lis les étiquettes des bouteilles à la maison : tu y trouveras L, cL ou mL. C’est un vrai jeu de détective !"
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Complète : 1 L = … cL",
        "answer": 100,
        "unit": "cL",
        "explanation": "Dans 1 litre, il y a 100 centilitres. C’est une égalité à connaître par cœur."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Complète : 4 L = … dL",
        "answer": 40,
        "unit": "dL",
        "explanation": "1 L = 10 dL, donc 4 L = 4 × 10 dL = 40 dL."
      },
      {
        "id": "q3",
        "type": "qcm",
        "prompt": "Quelle unité convient pour mesurer l’eau d’une baignoire ?",
        "choices": [
          "le millilitre",
          "le centilitre",
          "le litre"
        ],
        "answer": 2,
        "explanation": "Une baignoire contient beaucoup d’eau. On choisit la plus grande de ces unités : le litre."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : 1 L = 1 000 mL.",
        "answer": true,
        "explanation": "C’est vrai. 1 L = 100 cL et 1 cL = 10 mL, donc 1 L = 100 × 10 mL = 1 000 mL."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Quelle capacité est la plus grande ?",
        "choices": [
          "1 L",
          "80 cL",
          "500 mL"
        ],
        "answer": 0,
        "explanation": "Je mets tout en centilitres : 1 L = 100 cL ; 80 cL ; 500 mL = 50 cL. Le plus grand nombre est 100, donc c’est 1 L."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Complète : 1 L et 30 cL = … cL",
        "answer": 130,
        "unit": "cL",
        "explanation": "1 L = 100 cL. J’ajoute 30 cL : 100 + 30 = 130 cL."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Combien de verres de 25 cL peut-on remplir avec 1 L de lait ?",
        "answer": 4,
        "unit": "verres",
        "explanation": "1 L = 100 cL. Je compte de 25 en 25 : 25, 50, 75, 100. Cela fait 4 fois 25, donc 4 verres."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Larbi achète 6 petites bouteilles de 50 cL. Combien de litres d’eau a-t-il en tout ?",
        "answer": 3,
        "unit": "L",
        "explanation": "Deux bouteilles de 50 cL font 100 cL, c’est-à-dire 1 L. Avec 6 bouteilles, il a 3 fois 2 bouteilles, donc 3 L."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Un seau contient 10 L. Mamie verse 3 L puis 4 L pour arroser la menthe. Combien de litres reste-t-il ?",
        "answer": 3,
        "unit": "L",
        "explanation": "Elle a versé 3 + 4 = 7 L. Il reste 10 − 7 = 3 L."
      }
    ]
  },
  {
    "id": "3AP-math-o22",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Vers la proportionnalité : relations numériques",
    "lang": "fr",
    "objectives": [
      "Trouver la règle qui relie deux suites de nombres",
      "Distinguer « multiplier par » et « ajouter »",
      "Utiliser la règle pour calculer un nombre manquant"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Au marché de Sidi Bennour"
      },
      {
        "type": "p",
        "text": "Badra achète des œufs. Ils sont rangés dans des boîtes de 6. Avec 1 boîte, elle a 6 œufs. Avec 2 boîtes, elle a 12 œufs. Avec 3 boîtes, elle a 18 œufs. Le nombre de boîtes et le nombre d’œufs sont liés par une règle."
      },
      {
        "type": "h",
        "text": "1. Chercher la règle"
      },
      {
        "type": "p",
        "text": "Regarde : 1 → 6, 2 → 12, 3 → 18. Pour passer du nombre de boîtes au nombre d’œufs, on fait toujours la même chose : on multiplie par 6. La flèche → se lit « donne »."
      },
      {
        "type": "rule",
        "text": "Une règle relie deux suites de nombres si elle marche pour tous les couples de nombres, et pas seulement pour le premier."
      },
      {
        "type": "h",
        "text": "2. Multiplier ou ajouter ?"
      },
      {
        "type": "rule",
        "text": "Si l’on multiplie toujours par le même nombre, la situation est proportionnelle : quand le premier nombre double, le deuxième double aussi."
      },
      {
        "type": "p",
        "text": "Parfois, la règle est une addition. Hamou a 2 ans de plus que sa sœur. Quand elle a 4 ans, il a 6 ans. Quand elle a 8 ans, il a 10 ans. L’âge de la sœur a doublé, mais l’âge de Hamou n’a pas doublé. Ce n’est pas proportionnel."
      },
      {
        "type": "h",
        "text": "3. La méthode"
      },
      {
        "type": "list",
        "items": [
          "Je regarde le premier couple et je cherche une règle avec × ou avec +.",
          "J’essaie cette règle sur le deuxième couple, puis sur le troisième.",
          "Si elle marche partout, je la garde. Sinon, j’en cherche une autre.",
          "J’utilise la règle pour trouver le nombre qui manque."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 1 : 2 → 10, 3 → 15, 4 → 20. Quelle est la règle ?\nAvec 2 → 10, je peux penser à « ajouter 8 » ou à « multiplier par 5 ».\nJ’essaie sur 3 : 3 + 8 = 11, non. 3 × 5 = 15, oui.\nJe vérifie sur 4 : 4 × 5 = 20, oui.\nLa règle est « multiplier par 5 »."
      },
      {
        "type": "example",
        "text": "Exemple 2 : un cahier coûte 7 DH. Combien coûtent 4 cahiers ?\nLa règle est « multiplier par 7 ».\n4 × 7 = 28. Les 4 cahiers coûtent 28 DH."
      },
      {
        "type": "example",
        "text": "Exemple 3 : 3 kg d’oranges coûtent 15 DH. Combien coûtent 6 kg ?\n6 kg, c’est 2 fois 3 kg.\nLe prix est donc 2 fois 15 DH : 2 × 15 = 30.\nLes 6 kg coûtent 30 DH."
      },
      {
        "type": "h",
        "text": "4. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne t’arrête pas au premier couple : 2 → 4 peut venir de « ajouter 2 » ou de « multiplier par 2 ».",
          "Les âges ne sont pas proportionnels : l’écart entre deux personnes reste le même.",
          "Si 1 ticket coûte 5 DH, 3 tickets ne coûtent pas 5 + 3, mais 3 × 5."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Je cherche une règle, je la vérifie sur tous les couples, puis je l’utilise. « Toujours fois le même nombre » veut dire que la situation est proportionnelle."
      },
      {
        "type": "tip",
        "text": "Tu rencontres ces règles partout : les roues des voitures, les pattes des chats, les pièces de 5 DH. Invente une règle et fais-la deviner à quelqu’un de ta famille !"
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Un stylo coûte 4 DH. Combien coûtent 5 stylos ?",
        "answer": 20,
        "unit": "DH",
        "explanation": "On multiplie le nombre de stylos par 4 : 5 × 4 = 20 DH."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Une voiture a 4 roues. Combien de roues ont 7 voitures ?",
        "answer": 28,
        "unit": "roues",
        "explanation": "On multiplie le nombre de voitures par 4 : 7 × 4 = 28 roues."
      },
      {
        "id": "q3",
        "type": "qcm",
        "prompt": "Quelle règle relie 3 → 9, 4 → 12, 5 → 15 ?",
        "choices": [
          "ajouter 6",
          "multiplier par 3",
          "multiplier par 4"
        ],
        "answer": 1,
        "explanation": "3 × 3 = 9, 4 × 3 = 12 et 5 × 3 = 15. « Ajouter 6 » marche pour 3 → 9, mais pas pour 4, car 4 + 6 = 10."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "Quelle règle relie 1 → 6, 2 → 7, 5 → 10 ?",
        "choices": [
          "ajouter 5",
          "multiplier par 6",
          "multiplier par 2"
        ],
        "answer": 0,
        "explanation": "1 + 5 = 6, 2 + 5 = 7 et 5 + 5 = 10. « Multiplier par 6 » marche pour 1, mais 2 × 6 = 12 et non 7."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "La règle est « multiplier par 8 ». Complète : 6 → …",
        "answer": 48,
        "explanation": "J’applique la règle : 6 × 8 = 48."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "2 kg de tomates coûtent 12 DH. Combien coûtent 4 kg ?",
        "answer": 24,
        "unit": "DH",
        "explanation": "4 kg, c’est le double de 2 kg. Le prix double aussi : 2 × 12 = 24 DH."
      },
      {
        "id": "q7",
        "type": "tf",
        "prompt": "Vrai ou faux : si ma sœur a 3 ans et moi 9 ans, j’aurai 18 ans quand elle aura 6 ans.",
        "answer": false,
        "explanation": "C’est faux. J’ai 6 ans de plus que ma sœur et cet écart ne change pas. Quand elle aura 6 ans, j’aurai 6 + 6 = 12 ans."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Dans une salle, chaque table a 5 chaises. Il y a 40 chaises. Combien y a-t-il de tables ?",
        "answer": 8,
        "unit": "tables",
        "explanation": "La règle est « nombre de tables × 5 = nombre de chaises ». Je cherche … × 5 = 40. Comme 8 × 5 = 40, il y a 8 tables."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Fadma met 3 dattes dans chaque assiette. Elle prépare 6 assiettes, puis encore 2 assiettes. Combien de dattes utilise-t-elle ?",
        "answer": 24,
        "unit": "dattes",
        "explanation": "Il y a 6 + 2 = 8 assiettes. Avec 3 dattes par assiette : 8 × 3 = 24 dattes."
      }
    ]
  },
  {
    "id": "3AP-math-o23",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Le tableau de proportionnalité",
    "lang": "fr",
    "objectives": [
      "Lire un tableau à deux lignes",
      "Reconnaître un tableau de proportionnalité",
      "Compléter un tableau de proportionnalité"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Le tableau du marchand"
      },
      {
        "type": "p",
        "text": "Habib vend des cahiers à Khouribga. Un cahier coûte 7 DH. Pour aller plus vite, il prépare un tableau des prix. Ainsi, il n’a pas besoin de refaire le calcul pour chaque client."
      },
      {
        "type": "example",
        "text": "Exemple 1 : le tableau de Habib.\nNombre de cahiers : 1 | 2 | 5 | 10\nPrix en DH : 7 | 14 | 35 | 70\nJe vérifie : 1 × 7 = 7 ; 2 × 7 = 14 ; 5 × 7 = 35 ; 10 × 7 = 70.\nOn multiplie toujours par 7."
      },
      {
        "type": "h",
        "text": "1. Reconnaître un tableau de proportionnalité"
      },
      {
        "type": "rule",
        "text": "Un tableau est un tableau de proportionnalité si l’on passe de la première ligne à la deuxième en multipliant toujours par le même nombre."
      },
      {
        "type": "p",
        "text": "Ce nombre s’appelle le coefficient. Dans le tableau de Habib, le coefficient est 7 : c’est le prix d’un seul cahier."
      },
      {
        "type": "example",
        "text": "Exemple 2 : ce tableau est-il proportionnel ?\nPremière ligne : 1 | 2 | 3\nDeuxième ligne : 5 | 7 | 9\n1 × 5 = 5. J’essaie avec 2 : 2 × 5 = 10, mais le tableau montre 7.\nLe nombre qui multiplie change. Ce tableau n’est pas proportionnel."
      },
      {
        "type": "h",
        "text": "2. Compléter le tableau : deux chemins"
      },
      {
        "type": "rule",
        "text": "Chemin 1 : je multiplie par le coefficient. Chemin 2 : j’utilise les colonnes. Si je double le nombre du haut, je double le nombre du bas."
      },
      {
        "type": "list",
        "items": [
          "Je cherche une colonne complète.",
          "Je trouve le coefficient : par quel nombre a-t-on multiplié ?",
          "Je calcule la case vide.",
          "Je vérifie que toutes les colonnes suivent la même règle."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 3 : complète.\nNombre de pains : 2 | 4 | 6\nPrix en DH : 6 | ? | ?\nColonne complète : 2 → 6. Comme 2 × 3 = 6, le coefficient est 3.\n4 × 3 = 12 et 6 × 3 = 18.\nAvec l’autre chemin : 4 est le double de 2, donc 2 × 6 = 12. C’est le même résultat !"
      },
      {
        "type": "h",
        "text": "3. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne mélange pas les lignes : en haut les cahiers, en bas les prix.",
          "Ne remplis pas le tableau en ajoutant toujours 1 ou 2 sans réfléchir.",
          "Vérifie toutes les colonnes avant de dire « c’est proportionnel »."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Même nombre qui multiplie dans toutes les colonnes : c’est un tableau de proportionnalité. Je trouve le coefficient avec une colonne complète, puis je remplis les cases vides."
      },
      {
        "type": "tip",
        "text": "Cherche d’abord la valeur pour 1 : ensuite, tout le tableau se remplit facilement. Prends ton temps, une colonne après l’autre."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Tableau de proportionnalité : 1 → 3 ; 2 → 6 ; 4 → ?",
        "answer": 12,
        "explanation": "Le coefficient est 3, car 1 × 3 = 3 et 2 × 3 = 6. Donc 4 × 3 = 12."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Tableau de proportionnalité : 2 → 10 ; 6 → ?",
        "answer": 30,
        "explanation": "2 × 5 = 10, donc le coefficient est 5. Alors 6 × 5 = 30."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Vrai ou faux : 1 → 4 ; 2 → 8 ; 3 → 12 est un tableau de proportionnalité.",
        "answer": true,
        "explanation": "1 × 4 = 4, 2 × 4 = 8 et 3 × 4 = 12. On multiplie toujours par 4, donc c’est vrai."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : 1 → 3 ; 2 → 5 ; 3 → 7 est un tableau de proportionnalité.",
        "answer": false,
        "explanation": "1 × 3 = 3, mais 2 × 3 = 6 et non 5. Le nombre qui multiplie n’est pas toujours le même, donc c’est faux."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Quel est le coefficient du tableau 2 → 18 ; 3 → 27 ; 5 → 45 ?",
        "choices": [
          "16",
          "6",
          "9"
        ],
        "answer": 2,
        "explanation": "2 × 9 = 18, 3 × 9 = 27 et 5 × 9 = 45. Le coefficient est 9."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "1 kg de pommes de terre coûte 6 DH. Quel nombre écrit-on sous 8 kg ?",
        "answer": 48,
        "unit": "DH",
        "explanation": "Le coefficient est 6, le prix de 1 kg. 8 × 6 = 48 DH."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "3 tickets coûtent 15 DH. Combien coûtent 9 tickets ?",
        "answer": 45,
        "unit": "DH",
        "explanation": "9 tickets, c’est 3 fois 3 tickets. Le prix est 3 × 15 = 45 DH. Autre chemin : un ticket coûte 5 DH et 9 × 5 = 45."
      },
      {
        "id": "q8",
        "type": "qcm",
        "prompt": "Dans un tableau de proportionnalité, 5 → 20. Quel nombre va avec 10 ?",
        "choices": [
          "25",
          "40",
          "30"
        ],
        "answer": 1,
        "explanation": "10 est le double de 5. Je double donc 20 : 2 × 20 = 40. Le piège est d’ajouter 5 et d’écrire 25."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Une recette pour 2 personnes demande 4 œufs. Combien faut-il d’œufs pour 7 personnes ?",
        "answer": 14,
        "unit": "œufs",
        "explanation": "2 × 2 = 4, donc il faut 2 œufs par personne. Pour 7 personnes : 7 × 2 = 14 œufs."
      }
    ]
  },
  {
    "id": "3AP-math-p3",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Tracer des segments et des droites à la règle",
    "lang": "fr",
    "objectives": [
      "Distinguer une droite et un segment",
      "Tracer avec soin à la règle",
      "Tracer un segment de longueur donnée"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Le plan du jardin"
      },
      {
        "type": "p",
        "text": "Salek dessine le plan de son jardin, à Smara. Il veut montrer une allée entre la porte et le palmier. À main levée, son trait tremble. Avec une règle et un crayon bien taillé, l’allée devient bien droite."
      },
      {
        "type": "h",
        "text": "1. Le point, le segment, la droite"
      },
      {
        "type": "p",
        "text": "Un point se marque avec une petite croix. On lui donne un nom avec une lettre majuscule : A, B, C."
      },
      {
        "type": "rule",
        "text": "Un segment est un trait droit qui a deux extrémités. Le segment qui relie A et B se note [AB]. On peut mesurer sa longueur."
      },
      {
        "type": "rule",
        "text": "Une droite ne s’arrête jamais : elle continue des deux côtés. La droite qui passe par A et B se note (AB). On ne peut pas mesurer sa longueur."
      },
      {
        "type": "p",
        "text": "Sur la feuille, on ne dessine qu’un morceau de la droite. C’est pourquoi le trait dépasse les points A et B. Pour le segment, le trait commence en A et s’arrête en B. Par deux points différents, il passe une seule droite."
      },
      {
        "type": "h",
        "text": "2. Bien utiliser la règle"
      },
      {
        "type": "list",
        "items": [
          "Je marque les deux points avec de petites croix.",
          "Je pose la règle juste à côté des deux points.",
          "Je tiens la règle bien fort avec une main, les doigts loin du bord.",
          "Je trace le long de la règle avec un crayon bien taillé, d’un seul geste.",
          "J’écris les noms des points."
        ]
      },
      {
        "type": "h",
        "text": "3. Des exemples pas à pas"
      },
      {
        "type": "example",
        "text": "Exemple 1 : tracer le segment [AB].\nJe marque A et B. Je pose la règle sur les deux points.\nJe commence exactement en A et je m’arrête exactement en B."
      },
      {
        "type": "example",
        "text": "Exemple 2 : tracer la droite (CD).\nJe marque C et D. Je pose la règle sur les deux points.\nJe commence un peu avant C et je finis un peu après D. Le trait dépasse des deux côtés."
      },
      {
        "type": "example",
        "text": "Exemple 3 : tracer un segment [EF] de 6 cm.\nJe marque le point E. Je place le 0 de la règle sur E.\nJe fais une petite marque en face de 6 : c’est le point F.\nJe trace de E à F. Je mesure encore pour vérifier : 6 cm."
      },
      {
        "type": "h",
        "text": "4. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Le départ se fait au 0 de la règle, pas au 1 ni au bord en plastique.",
          "Si la règle bouge, j’efface doucement et je recommence.",
          "Les crochets [ ] sont pour le segment, les parenthèses ( ) pour la droite."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Segment [AB] : deux extrémités, on peut le mesurer. Droite (AB) : elle ne s’arrête pas, le trait dépasse les points. Une règle bien tenue et un crayon bien taillé donnent un beau tracé."
      },
      {
        "type": "tip",
        "text": "Un tracé soigné demande un peu de calme. Respire, tiens bien ta règle : ta main devient plus sûre à chaque essai."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Combien d’extrémités a un segment ?",
        "choices": [
          "aucune",
          "une",
          "deux"
        ],
        "answer": 2,
        "explanation": "Un segment commence à un point et s’arrête à un autre point. Il a donc deux extrémités."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Comment note-t-on le segment qui relie M et N ?",
        "choices": [
          "[MN]",
          "(MN)",
          "MN"
        ],
        "answer": 0,
        "explanation": "On écrit un segment avec des crochets : [MN]. Les parenthèses (MN) désignent la droite."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Vrai ou faux : on peut mesurer la longueur d’une droite.",
        "answer": false,
        "explanation": "Une droite continue toujours des deux côtés, sans s’arrêter. On ne peut donc pas la mesurer. On mesure un segment."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : quand je trace la droite (AB), le trait peut dépasser les points A et B.",
        "answer": true,
        "explanation": "La droite ne s’arrête pas en A ni en B. On fait donc dépasser le trait des deux côtés."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Je veux tracer un segment de 7 cm. Où dois-je placer le point de départ ?",
        "choices": [
          "en face du 1",
          "en face du 0",
          "au bord de la règle"
        ],
        "answer": 1,
        "explanation": "On mesure toujours à partir du 0. Si l’on part du 1 et que l’on s’arrête au 7, le segment ne mesure que 6 cm."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Ma règle est un peu effacée près du 0. Je pars du 2 et je m’arrête au 9. Combien de centimètres mesure mon segment ?",
        "answer": 7,
        "unit": "cm",
        "explanation": "La longueur est l’écart entre les deux nombres : 9 − 2 = 7 cm."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Combien de droites peut-on tracer par deux points différents A et B ?",
        "answer": 1,
        "explanation": "Par deux points différents, il passe une seule droite. Si l’on trace encore à la règle, on repasse sur le même trait."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Ikram marque trois points A, B et C qui ne sont pas alignés. Elle relie chaque point aux deux autres. Combien de segments trace-t-elle ?",
        "answer": 3,
        "unit": "segments",
        "explanation": "Elle trace [AB], [BC] et [AC]. Cela fait 3 segments, qui forment un triangle."
      },
      {
        "id": "q9",
        "type": "open",
        "prompt": "Sur une feuille, trace un segment [AB] de 5 cm, puis une droite (CD). Explique ce qui est différent entre les deux tracés.",
        "modelAnswer": "Le segment [AB] commence en A et s’arrête en B ; il mesure 5 cm. La droite (CD) passe par C et D et le trait dépasse des deux côtés, car une droite ne s’arrête pas.",
        "explanation": "Pour vérifier, place le 0 de la règle sur A : le point B doit être en face du 5. Regarde ensuite si le trait de la droite dépasse bien C et D."
      }
    ]
  },
  {
    "id": "3AP-math-p4",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Mesurer des longueurs en mm et en cm",
    "lang": "fr",
    "objectives": [
      "Mesurer un segment avec une règle graduée",
      "Connaître la relation entre le centimètre et le millimètre",
      "Convertir, comparer et additionner de petites longueurs"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "La coccinelle et le crayon"
      },
      {
        "type": "p",
        "text": "Jouda observe une coccinelle dans un champ près de Berkane. Elle est plus petite qu’un centimètre ! Pour la mesurer, il faut une unité plus petite : le millimètre."
      },
      {
        "type": "h",
        "text": "1. Le centimètre et le millimètre"
      },
      {
        "type": "p",
        "text": "Regarde ta règle. Les grands traits avec des nombres montrent les centimètres (cm). Entre deux nombres, il y a 10 petits espaces. Chaque petit espace mesure 1 millimètre (mm)."
      },
      {
        "type": "rule",
        "text": "1 cm = 10 mm."
      },
      {
        "type": "list",
        "items": [
          "La largeur d’un petit doigt : environ 1 cm.",
          "L’épaisseur d’une pièce de monnaie : environ 2 mm.",
          "La longueur d’un crayon neuf : environ 17 cm."
        ]
      },
      {
        "type": "h",
        "text": "2. Mesurer avec la règle"
      },
      {
        "type": "list",
        "items": [
          "Je place le 0 de la règle sur une extrémité du segment.",
          "Je garde la règle bien le long du segment.",
          "Je lis le dernier nombre de centimètres avant l’autre extrémité.",
          "Je compte ensuite les petits espaces : ce sont les millimètres.",
          "J’écris la mesure avec son unité."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 1 : le segment va de 0 jusqu’à 4 petits traits après le 6.\nJe lis 6 cm, puis je compte 4 mm.\nLa longueur est 6 cm et 4 mm."
      },
      {
        "type": "h",
        "text": "3. Convertir"
      },
      {
        "type": "rule",
        "text": "Pour passer des cm aux mm, je multiplie par 10. Exemple : 7 cm = 7 × 10 mm = 70 mm."
      },
      {
        "type": "example",
        "text": "Exemple 2 : convertir 6 cm et 4 mm en mm.\n6 cm = 6 × 10 mm = 60 mm.\n60 + 4 = 64. Donc 6 cm et 4 mm = 64 mm."
      },
      {
        "type": "example",
        "text": "Exemple 3 : convertir 85 mm en cm et mm.\nDans 85, il y a 8 dizaines et 5 unités.\n8 dizaines de mm = 8 cm. Il reste 5 mm.\nDonc 85 mm = 8 cm et 5 mm."
      },
      {
        "type": "example",
        "text": "Exemple 4 : quel est le plus long, un ruban de 9 cm ou un ruban de 78 mm ?\nJe mets la même unité : 9 cm = 90 mm.\n90 > 78, donc le ruban de 9 cm est le plus long."
      },
      {
        "type": "h",
        "text": "4. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne commence pas à mesurer au 1 : commence au 0.",
          "Ne compare pas 9 et 78 sans regarder les unités.",
          "N’additionne pas des cm avec des mm : convertis d’abord."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "1 cm = 10 mm. Je mesure à partir du 0, je lis les centimètres, puis les millimètres. Pour comparer ou calculer, j’utilise la même unité."
      },
      {
        "type": "tip",
        "text": "Mesure trois petits objets de ta trousse et écris leur longueur en cm et mm. Plus tu mesures, plus ton œil devient précis !"
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Complète : 1 cm = … mm",
        "answer": 10,
        "unit": "mm",
        "explanation": "Entre deux nombres de la règle, il y a 10 petits espaces d’un millimètre. Donc 1 cm = 10 mm."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Complète : 8 cm = … mm",
        "answer": 80,
        "unit": "mm",
        "explanation": "Je multiplie par 10 : 8 × 10 = 80 mm."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Complète : 5 cm et 3 mm = … mm",
        "answer": 53,
        "unit": "mm",
        "explanation": "5 cm = 50 mm. J’ajoute 3 mm : 50 + 3 = 53 mm."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "47 mm, c’est…",
        "choices": [
          "7 cm et 4 mm",
          "4 cm et 7 mm",
          "47 cm"
        ],
        "answer": 1,
        "explanation": "Dans 47, il y a 4 dizaines et 7 unités. 40 mm = 4 cm et il reste 7 mm."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Quelle unité convient pour mesurer une fourmi ?",
        "choices": [
          "le millimètre",
          "le mètre",
          "le kilomètre"
        ],
        "answer": 0,
        "explanation": "Une fourmi est très petite. On choisit la plus petite unité : le millimètre."
      },
      {
        "id": "q6",
        "type": "tf",
        "prompt": "Vrai ou faux : 6 cm est plus long que 65 mm.",
        "answer": false,
        "explanation": "6 cm = 60 mm. Comme 60 < 65, c’est 65 mm qui est plus long."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Un segment commence au 0 de la règle et finit 2 petits traits après le 9. Quelle est sa longueur en mm ?",
        "answer": 92,
        "unit": "mm",
        "explanation": "Il mesure 9 cm et 2 mm. 9 cm = 90 mm, et 90 + 2 = 92 mm."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Une bougie mesurait 12 cm. Après la fête, elle mesure 7 cm. De combien de millimètres a-t-elle diminué ?",
        "answer": 50,
        "unit": "mm",
        "explanation": "12 − 7 = 5 cm. Puis je convertis : 5 cm = 50 mm."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Allal colle bout à bout deux bandes de papier : une de 4 cm et une de 35 mm. Quelle est la longueur totale en mm ?",
        "answer": 75,
        "unit": "mm",
        "explanation": "4 cm = 40 mm. J’additionne dans la même unité : 40 + 35 = 75 mm."
      }
    ]
  },
  {
    "id": "3AP-math-p6",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Diviser par 2, 3, 4 et 5",
    "lang": "fr",
    "objectives": [
      "Comprendre la division comme un partage en parts égales",
      "Utiliser les tables de 2, 3, 4 et 5 pour diviser",
      "Trouver le quotient et le reste"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Partager des dattes"
      },
      {
        "type": "p",
        "text": "Rachel a 12 dattes. Elle veut les partager entre 3 amis, et chacun doit recevoir la même chose. Combien de dattes aura chaque ami ? Partager en parts égales, c’est diviser."
      },
      {
        "type": "h",
        "text": "1. Le sens de la division"
      },
      {
        "type": "p",
        "text": "Rachel donne une datte à chacun, puis encore une, jusqu’à la fin. Chaque ami reçoit 4 dattes. On écrit : 12 ÷ 3 = 4. On lit : « 12 divisé par 3 égale 4 »."
      },
      {
        "type": "rule",
        "text": "Diviser, c’est partager en parts égales, ou chercher combien de fois un nombre est contenu dans un autre. Le résultat s’appelle le quotient."
      },
      {
        "type": "rule",
        "text": "La division et la multiplication sont liées : 12 ÷ 3 = 4, car 3 × 4 = 12."
      },
      {
        "type": "h",
        "text": "2. La méthode avec les tables"
      },
      {
        "type": "list",
        "items": [
          "Je lis la division : 20 ÷ 5.",
          "Je pense à la table de 5 et je cherche : 5 fois combien font 20 ?",
          "Je trouve : 5 × 4 = 20.",
          "J’écris le quotient : 20 ÷ 5 = 4."
        ]
      },
      {
        "type": "p",
        "text": "Des astuces : diviser par 2, c’est prendre la moitié. Diviser par 4, c’est prendre la moitié, puis encore la moitié. Un nombre qui se termine par 0 ou 5 se divise exactement par 5."
      },
      {
        "type": "example",
        "text": "Exemple 1 : 18 ÷ 2.\nJe cherche la moitié de 18. 2 × 9 = 18.\nDonc 18 ÷ 2 = 9."
      },
      {
        "type": "example",
        "text": "Exemple 2 : 24 ÷ 4.\nLa moitié de 24 est 12. La moitié de 12 est 6.\nDonc 24 ÷ 4 = 6. Je vérifie : 4 × 6 = 24."
      },
      {
        "type": "h",
        "text": "3. Quand il y a un reste"
      },
      {
        "type": "p",
        "text": "Parfois, le partage ne tombe pas juste. Les objets qu’on ne peut plus partager forment le reste."
      },
      {
        "type": "rule",
        "text": "Le reste est toujours plus petit que le nombre par lequel on divise."
      },
      {
        "type": "example",
        "text": "Exemple 3 : partager 17 billes entre 5 enfants.\n5 × 3 = 15 : on peut le faire. 5 × 4 = 20 : c’est trop.\nChaque enfant reçoit 3 billes. Il reste 17 − 15 = 2 billes.\nJe vérifie : 5 × 3 + 2 = 17."
      },
      {
        "type": "h",
        "text": "4. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne confonds pas 15 ÷ 3 et 15 − 3.",
          "Si le reste est plus grand que le diviseur, ou égal, on peut encore partager.",
          "On ne divise pas dans n’importe quel ordre : 12 ÷ 3 n’est pas 3 ÷ 12."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Pour diviser, je cherche dans la table de multiplication. S’il y a un reste, il est plus petit que le diviseur. Je vérifie toujours : diviseur × quotient + reste."
      },
      {
        "type": "tip",
        "text": "Récite les tables de 2, 3, 4 et 5 comme une petite chanson. Si tu connais 4 × 7 = 28, tu connais déjà 28 ÷ 4 et 28 ÷ 7 !"
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Calcule : 14 ÷ 2",
        "answer": 7,
        "explanation": "Je cherche la moitié de 14. 2 × 7 = 14, donc 14 ÷ 2 = 7."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Calcule : 27 ÷ 3",
        "answer": 9,
        "explanation": "Je cherche dans la table de 3 : 3 × 9 = 27, donc 27 ÷ 3 = 9."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Calcule : 32 ÷ 4",
        "answer": 8,
        "explanation": "Dans la table de 4 : 4 × 8 = 32. Avec les moitiés : 32, 16, 8. Le quotient est 8."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Calcule : 35 ÷ 5",
        "answer": 7,
        "explanation": "Dans la table de 5 : 5 × 7 = 35, donc 35 ÷ 5 = 7."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Quelle multiplication aide à calculer 20 ÷ 4 ?",
        "choices": [
          "4 × 4 = 16",
          "4 × 6 = 24",
          "4 × 5 = 20"
        ],
        "answer": 2,
        "explanation": "On cherche « 4 fois combien font 20 ». C’est 4 × 5 = 20, donc 20 ÷ 4 = 5."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "On partage 19 crayons entre 3 enfants. Quel est le reste ?",
        "answer": 1,
        "unit": "crayon",
        "explanation": "3 × 6 = 18 et 3 × 7 = 21, qui est trop grand. Chaque enfant reçoit 6 crayons. Il reste 19 − 18 = 1 crayon."
      },
      {
        "id": "q7",
        "type": "tf",
        "prompt": "Vrai ou faux : quand je divise par 4, le reste peut être 5.",
        "answer": false,
        "explanation": "Le reste doit être plus petit que 4. S’il restait 5 objets, on pourrait encore en donner un à chacun."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Miloud range 40 oranges dans des filets de 5. Combien de filets remplit-il ?",
        "answer": 8,
        "unit": "filets",
        "explanation": "Je cherche combien de fois 5 est contenu dans 40. 5 × 8 = 40, donc il remplit 8 filets."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "23 élèves vont en voiture, 4 élèves par voiture au plus. Combien de voitures faut-il ?",
        "answer": 6,
        "unit": "voitures",
        "explanation": "4 × 5 = 20 : avec 5 voitures, 20 élèves sont assis et il en reste 3. Il faut une voiture de plus : 5 + 1 = 6 voitures."
      }
    ]
  },
  {
    "id": "3AP-math-p7",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Diviser par 6, 7, 8 et 9",
    "lang": "fr",
    "objectives": [
      "Utiliser les tables de 6, 7, 8 et 9 pour diviser",
      "Trouver le quotient et le reste",
      "Résoudre un problème de partage ou de groupement"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Les boîtes de gâteaux"
      },
      {
        "type": "p",
        "text": "Pour la fête, tante Khira a préparé 42 cornes de gazelle à Ouezzane. Elle les range dans des boîtes de 6. Combien de boîtes va-t-elle remplir ? Il faut calculer 42 ÷ 6."
      },
      {
        "type": "h",
        "text": "1. Les tables sont la clé"
      },
      {
        "type": "rule",
        "text": "Pour calculer 42 ÷ 6, je cherche : 6 fois combien font 42 ? 6 × 7 = 42, donc 42 ÷ 6 = 7."
      },
      {
        "type": "p",
        "text": "Tu connais déjà une grande partie de ces tables. Par exemple, 7 × 3, c’est comme 3 × 7. Il reste surtout quelques résultats à bien apprendre."
      },
      {
        "type": "list",
        "items": [
          "6 × 6 = 36 ; 6 × 7 = 42 ; 6 × 8 = 48 ; 6 × 9 = 54",
          "7 × 7 = 49 ; 7 × 8 = 56 ; 7 × 9 = 63",
          "8 × 8 = 64 ; 8 × 9 = 72",
          "9 × 9 = 81"
        ]
      },
      {
        "type": "p",
        "text": "Une multiplication donne deux divisions. Avec 7 × 8 = 56, je sais que 56 ÷ 7 = 8 et que 56 ÷ 8 = 7."
      },
      {
        "type": "h",
        "text": "2. La méthode"
      },
      {
        "type": "list",
        "items": [
          "Je récite la table du diviseur.",
          "Je m’arrête au résultat égal au nombre, ou juste avant de le dépasser.",
          "J’écris le quotient.",
          "Je calcule le reste avec une soustraction.",
          "Je vérifie : diviseur × quotient + reste."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 1 : 72 ÷ 8.\nTable de 8 : 8 × 8 = 64, puis 8 × 9 = 72.\nDonc 72 ÷ 8 = 9. Le reste est 0."
      },
      {
        "type": "example",
        "text": "Exemple 2 : 50 ÷ 7.\n7 × 7 = 49 : juste avant 50. 7 × 8 = 56 : c’est trop.\nLe quotient est 7. Le reste est 50 − 49 = 1.\nJe vérifie : 7 × 7 + 1 = 50."
      },
      {
        "type": "example",
        "text": "Exemple 3 : Moha a 60 œufs. Il les range dans des boîtes de 9. Combien de boîtes pleines ? Combien d’œufs restent ?\n9 × 6 = 54 et 9 × 7 = 63, qui est trop grand.\nIl remplit 6 boîtes. Il reste 60 − 54 = 6 œufs."
      },
      {
        "type": "rule",
        "text": "Le reste est toujours plus petit que le diviseur. Quand on divise par 9, le reste peut être 0, 1, 2, 3, 4, 5, 6, 7 ou 8."
      },
      {
        "type": "h",
        "text": "3. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne confonds pas 54 (6 × 9) et 56 (7 × 8).",
          "Ne dépasse pas le nombre à partager : pour 50 ÷ 7, on ne prend pas 8.",
          "Dans un problème, relis la question : veut-on le quotient ou le reste ?"
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Je divise avec les tables. Si le résultat exact n’est pas dans la table, je prends le résultat juste avant et je calcule le reste."
      },
      {
        "type": "tip",
        "text": "Apprends une seule petite ligne par jour, par exemple 7 × 8 = 56. En quelques semaines, tu sauras tout ! Et si tu oublies, repars d’un résultat que tu connais."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Calcule : 48 ÷ 6",
        "answer": 8,
        "explanation": "Dans la table de 6 : 6 × 8 = 48, donc 48 ÷ 6 = 8."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Calcule : 63 ÷ 7",
        "answer": 9,
        "explanation": "Dans la table de 7 : 7 × 9 = 63, donc 63 ÷ 7 = 9."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Calcule : 64 ÷ 8",
        "answer": 8,
        "explanation": "Dans la table de 8 : 8 × 8 = 64, donc 64 ÷ 8 = 8."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Calcule : 45 ÷ 9",
        "answer": 5,
        "explanation": "Dans la table de 9 : 9 × 5 = 45, donc 45 ÷ 9 = 5."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Je sais que 7 × 8 = 56. Quelle division est juste ?",
        "choices": [
          "56 ÷ 8 = 7",
          "56 ÷ 7 = 9",
          "56 ÷ 6 = 8"
        ],
        "answer": 0,
        "explanation": "Une multiplication donne deux divisions : 56 ÷ 8 = 7 et 56 ÷ 7 = 8. Ici, seule la première réponse est juste."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Quel est le reste de 40 ÷ 6 ?",
        "answer": 4,
        "explanation": "6 × 6 = 36 et 6 × 7 = 42, qui est trop grand. Le quotient est 6 et le reste est 40 − 36 = 4."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "On divise un nombre par 8. Quel reste est impossible ?",
        "choices": [
          "0",
          "7",
          "3",
          "9"
        ],
        "answer": 3,
        "explanation": "Le reste doit être plus petit que 8. 9 est plus grand que 8, donc ce reste est impossible."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Une semaine a 7 jours. Combien de semaines y a-t-il dans 28 jours ?",
        "answer": 4,
        "unit": "semaines",
        "explanation": "Je cherche combien de fois 7 est contenu dans 28. 7 × 4 = 28, donc 4 semaines."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Un agriculteur a 75 plants de menthe. Il les plante en rangées de 9. Combien de rangées complètes fait-il ?",
        "answer": 8,
        "unit": "rangées",
        "explanation": "9 × 8 = 72 et 9 × 9 = 81, qui est trop grand. Il fait 8 rangées complètes et il reste 75 − 72 = 3 plants."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "54 élèves forment 6 équipes égales. Chaque équipe se partage ensuite en 3 petits groupes égaux. Combien d’élèves y a-t-il dans un petit groupe ?",
        "answer": 3,
        "unit": "élèves",
        "explanation": "D’abord 54 ÷ 6 = 9 élèves par équipe. Ensuite 9 ÷ 3 = 3 élèves par petit groupe."
      }
    ]
  },
  {
    "id": "3AP-math-p8",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Construire un triangle rectangle",
    "lang": "fr",
    "objectives": [
      "Reconnaître un triangle rectangle",
      "Utiliser l’équerre pour tracer un angle droit",
      "Construire un triangle rectangle avec des mesures données"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "L’échelle contre le mur"
      },
      {
        "type": "p",
        "text": "Ghali pose une échelle contre le mur de la maison. Le mur, le sol et l’échelle forment un triangle. Entre le mur et le sol, il y a un coin bien droit. Ce triangle est un triangle rectangle."
      },
      {
        "type": "h",
        "text": "1. Qu’est-ce qu’un triangle rectangle ?"
      },
      {
        "type": "p",
        "text": "Un triangle a 3 côtés, 3 sommets et 3 angles. L’angle droit est le coin que l’on trouve sur une feuille, sur un livre ou sur l’équerre. On le marque avec un petit carré."
      },
      {
        "type": "rule",
        "text": "Un triangle rectangle est un triangle qui a un angle droit. Le plus long côté est toujours en face de l’angle droit."
      },
      {
        "type": "p",
        "text": "Si l’angle droit est au sommet A du triangle ABC, on dit : « le triangle ABC est rectangle en A ». Les côtés [AB] et [AC] forment alors l’angle droit."
      },
      {
        "type": "h",
        "text": "2. Vérifier avec l’équerre"
      },
      {
        "type": "rule",
        "text": "Pour vérifier un angle droit, je place le coin droit de l’équerre sur le sommet et un bord sur un côté. Si l’autre côté suit l’autre bord de l’équerre, l’angle est droit."
      },
      {
        "type": "h",
        "text": "3. Construire : la méthode"
      },
      {
        "type": "p",
        "text": "Je prépare une règle, une équerre et un crayon bien taillé. Je veux construire le triangle ABC rectangle en A, avec AB = 4 cm et AC = 3 cm."
      },
      {
        "type": "list",
        "items": [
          "Je trace le segment [AB] de 4 cm avec la règle.",
          "Je place le coin droit de l’équerre sur le point A, un bord le long de [AB].",
          "Je trace un trait le long de l’autre bord, à partir de A.",
          "Sur ce trait, je mesure 3 cm à partir de A : c’est le point C.",
          "Je relie B et C avec la règle.",
          "Je marque l’angle droit en A avec un petit carré."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 1 : je vérifie ma construction.\nL’angle en A est droit : je contrôle avec l’équerre.\nAB = 4 cm et AC = 3 cm : je contrôle avec la règle.\nJe mesure [BC] : je trouve 5 cm. C’est bien le plus long côté."
      },
      {
        "type": "example",
        "text": "Exemple 2 : le triangle MNP est rectangle en N. Quels côtés forment l’angle droit ?\nL’angle droit est au sommet N. Les deux côtés qui partent de N sont [NM] et [NP].\nLe plus long côté est en face de N : c’est [MP]."
      },
      {
        "type": "example",
        "text": "Exemple 3 : avec un rectangle.\nJe dessine un rectangle et je trace un trait d’un coin au coin opposé.\nJ’obtiens 2 triangles. Chacun garde un angle droit du rectangle.\nCe sont donc 2 triangles rectangles."
      },
      {
        "type": "h",
        "text": "4. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Un triangle rectangle peut être tourné : l’angle droit n’est pas toujours en bas.",
          "Mesure à partir du sommet de l’angle droit, et à partir du 0 de la règle.",
          "Un triangle n’a jamais deux angles droits."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Triangle rectangle = triangle avec un angle droit. Je trace un côté, je place l’équerre, je trace l’autre côté de l’angle droit, puis je ferme le triangle."
      },
      {
        "type": "tip",
        "text": "Cherche des angles droits autour de toi avec le coin d’une feuille : une porte, une table, un zellige. Ton œil de géomètre va se régaler !"
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Combien d’angles droits a un triangle rectangle ?",
        "answer": 1,
        "explanation": "Un triangle rectangle a un seul angle droit. Un triangle ne peut pas en avoir deux, car il ne se fermerait pas."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Quel instrument sert à tracer un angle droit ?",
        "choices": [
          "le compas",
          "l’équerre",
          "la gomme"
        ],
        "answer": 1,
        "explanation": "L’équerre a un coin droit. On suit ses deux bords pour tracer un angle droit."
      },
      {
        "id": "q3",
        "type": "qcm",
        "prompt": "Le triangle EFG est rectangle en F. Où est l’angle droit ?",
        "choices": [
          "au sommet E",
          "au sommet G",
          "au sommet F"
        ],
        "answer": 2,
        "explanation": "« Rectangle en F » veut dire que l’angle droit se trouve au sommet F."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : dans un triangle rectangle, le plus long côté est en face de l’angle droit.",
        "answer": true,
        "explanation": "C’est vrai pour tous les triangles rectangles. Dans l’exemple du cours, [BC] mesure 5 cm, plus que 4 cm et 3 cm."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Le triangle RST est rectangle en R. Quel est le plus long côté ?",
        "choices": [
          "[ST]",
          "[RS]",
          "[RT]"
        ],
        "answer": 0,
        "explanation": "[RS] et [RT] partent de R et forment l’angle droit. Le côté en face de R est [ST] : c’est le plus long."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "On coupe un rectangle d’un coin au coin opposé. Combien de triangles rectangles obtient-on ?",
        "answer": 2,
        "unit": "triangles",
        "explanation": "On obtient 2 triangles, et chacun garde un coin droit du rectangle."
      },
      {
        "id": "q7",
        "type": "tf",
        "prompt": "Vrai ou faux : si je tourne ma feuille, mon triangle rectangle n’est plus rectangle.",
        "answer": false,
        "explanation": "Tourner la feuille ne change pas les angles. L’angle droit reste droit, même s’il est en haut ou sur le côté."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Les côtés d’un triangle rectangle mesurent 3 cm, 4 cm et 5 cm. Hiba colle un fil tout autour. Quelle longueur de fil faut-il ?",
        "answer": 12,
        "unit": "cm",
        "explanation": "Le tour du triangle est la somme des trois côtés : 3 + 4 + 5 = 12 cm."
      },
      {
        "id": "q9",
        "type": "open",
        "prompt": "Construis sur une feuille le triangle ABC rectangle en A, avec AB = 8 cm et AC = 6 cm. Mesure ensuite [BC].",
        "modelAnswer": "Je trace [AB] de 8 cm. Avec l’équerre, je trace un angle droit en A. Je place C à 6 cm de A. Je relie B et C. Je mesure [BC] : environ 10 cm.",
        "explanation": "Contrôle l’angle en A avec l’équerre. La mesure de [BC] doit être très proche de 10 cm. Une petite différence de 1 ou 2 mm est normale avec un crayon."
      }
    ]
  },
  {
    "id": "3AP-math-p10",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Lire et interpréter un pictogramme",
    "lang": "fr",
    "objectives": [
      "Comprendre la légende d’un pictogramme",
      "Lire une quantité, même avec un demi-dessin",
      "Comparer les données et répondre à des questions"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Les livres de la bibliothèque"
      },
      {
        "type": "p",
        "text": "À la bibliothèque de l’école, à Guelmim, Doha veut montrer combien de livres ont été lus chaque jour. Au lieu d’écrire une longue liste, elle dessine de petits livres. Son dessin s’appelle un pictogramme."
      },
      {
        "type": "h",
        "text": "1. Qu’est-ce qu’un pictogramme ?"
      },
      {
        "type": "rule",
        "text": "Un pictogramme, ou diagramme en images, montre des quantités avec des dessins. Chaque dessin vaut toujours la même quantité."
      },
      {
        "type": "p",
        "text": "La légende dit combien vaut un dessin. C’est la première chose à lire ! Sans elle, on ne peut pas connaître les vraies quantités."
      },
      {
        "type": "example",
        "text": "Exemple 1 : le pictogramme de Doha. Légende : ■ = 2 livres.\nLundi : ■ ■ ■\nMardi : ■ ■ ■ ■ ■\nMercredi : ■\nLundi, il y a 3 dessins. 3 × 2 = 6, donc 6 livres ont été lus.\nMardi : 5 × 2 = 10 livres. Mercredi : 1 × 2 = 2 livres."
      },
      {
        "type": "h",
        "text": "2. La méthode de lecture"
      },
      {
        "type": "list",
        "items": [
          "Je lis le titre : de quoi parle le pictogramme ?",
          "Je lis la légende : combien vaut un dessin ?",
          "Je compte les dessins de la ligne.",
          "Je multiplie le nombre de dessins par la valeur d’un dessin."
        ]
      },
      {
        "type": "rule",
        "text": "Quantité = nombre de dessins × valeur d’un dessin. Un demi-dessin vaut la moitié."
      },
      {
        "type": "example",
        "text": "Exemple 2 : avec un demi-dessin. Légende : une pomme dessinée = 10 pommes vendues.\nSur la ligne « samedi », on voit 4 pommes et une demi-pomme.\n4 × 10 = 40. La moitié de 10 est 5.\n40 + 5 = 45. Samedi, on a vendu 45 pommes."
      },
      {
        "type": "h",
        "text": "3. Comparer et calculer"
      },
      {
        "type": "p",
        "text": "Une fois les quantités trouvées, on peut répondre à des questions : quel jour a la plus grande quantité ? Combien de plus ? Combien en tout ?"
      },
      {
        "type": "example",
        "text": "Exemple 3 : avec le pictogramme de Doha.\nCombien de livres de plus mardi que lundi ? 10 − 6 = 4 livres de plus.\nCombien de livres en tout ? 6 + 10 + 2 = 18 livres."
      },
      {
        "type": "h",
        "text": "4. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne réponds pas avec le nombre de dessins : 3 dessins ne veulent pas dire 3 livres.",
          "Regarde bien s’il y a un dessin coupé en deux.",
          "« Combien de plus » demande une soustraction, « en tout » demande une addition."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Je lis le titre et la légende, je compte les dessins, je multiplie. Ensuite, je compare ou je calcule."
      },
      {
        "type": "tip",
        "text": "Fais ton propre pictogramme : combien de verres d’eau as-tu bus chaque jour de la semaine ? Choisis un joli dessin et n’oublie pas la légende !"
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Que faut-il lire pour savoir combien vaut un dessin ?",
        "choices": [
          "la légende",
          "la couleur de la feuille",
          "le nom de l’auteur"
        ],
        "answer": 0,
        "explanation": "La légende donne la valeur d’un dessin, par exemple « un ballon = 5 buts »."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Légende : un poisson dessiné = 5 poissons pêchés. Sidati a 4 dessins sur sa ligne. Combien de poissons a-t-il pêchés ?",
        "answer": 20,
        "unit": "poissons",
        "explanation": "Je multiplie le nombre de dessins par la valeur : 4 × 5 = 20 poissons."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Légende : une étoile = 10 points. Combien de points valent 6 étoiles ?",
        "answer": 60,
        "unit": "points",
        "explanation": "6 × 10 = 60 points."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Légende : un arbre dessiné = 4 arbres plantés. Combien d’arbres valent 3 dessins et un demi-dessin ?",
        "answer": 14,
        "unit": "arbres",
        "explanation": "3 × 4 = 12. La moitié de 4 est 2. 12 + 2 = 14 arbres."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Légende : un vélo dessiné = 3 vélos. On veut montrer 15 vélos. Combien de dessins faut-il ?",
        "answer": 5,
        "unit": "dessins",
        "explanation": "Je cherche combien de fois 3 est contenu dans 15 : 15 ÷ 3 = 5 dessins."
      },
      {
        "id": "q6",
        "type": "tf",
        "prompt": "Vrai ou faux : sur un pictogramme, 7 dessins veulent toujours dire 7 objets.",
        "answer": false,
        "explanation": "Cela dépend de la légende. Si un dessin vaut 2 objets, 7 dessins veulent dire 14 objets."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Légende : ● = 2 glaces. Lundi : ● ● ● ; mardi : ● ● ● ● ● ● ; mercredi : ● ●. Quel jour a-t-on vendu le plus de glaces ?",
        "choices": [
          "lundi",
          "mercredi",
          "mardi"
        ],
        "answer": 2,
        "explanation": "Mardi a le plus de dessins : 6 dessins, donc 6 × 2 = 12 glaces. Lundi : 6 glaces. Mercredi : 4 glaces."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Avec le même pictogramme (● = 2 glaces ; lundi 3 dessins, mardi 6, mercredi 2), combien de glaces a-t-on vendues en tout ?",
        "answer": 22,
        "unit": "glaces",
        "explanation": "Lundi 6, mardi 12, mercredi 4. 6 + 12 + 4 = 22 glaces. On peut aussi compter 11 dessins : 11 × 2 = 22."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Légende : un sac dessiné = 10 kg. La ferme A a 5 sacs dessinés, la ferme B a 3 sacs et un demi-sac. Combien de kilos de plus a la ferme A ?",
        "answer": 15,
        "unit": "kg",
        "explanation": "Ferme A : 5 × 10 = 50 kg. Ferme B : 3 × 10 + 5 = 35 kg. 50 − 35 = 15 kg de plus."
      }
    ]
  },
  {
    "id": "3AP-math-p11",
    "levelId": "3AP",
    "subjectId": "math",
    "title": "Lire et interpréter un diagramme en barres",
    "lang": "fr",
    "objectives": [
      "Reconnaître les deux axes d’un diagramme en barres",
      "Lire la valeur d’une barre avec la graduation",
      "Comparer les barres et calculer avec les données"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Le sport préféré de la classe"
      },
      {
        "type": "p",
        "text": "Le maître demande à chaque élève d’une classe de Taounate : « Quel est ton sport préféré ? » Aissa note les réponses : football 12, natation 6, course 8, judo 4. Pour tout voir d’un seul coup d’œil, la classe dessine un diagramme en barres."
      },
      {
        "type": "h",
        "text": "1. Les parties du diagramme"
      },
      {
        "type": "rule",
        "text": "Un diagramme en barres montre des quantités avec des barres. Plus la barre est haute, plus la quantité est grande."
      },
      {
        "type": "list",
        "items": [
          "Le titre dit de quoi on parle : « Nos sports préférés ».",
          "La ligne du bas porte les noms : football, natation, course, judo.",
          "La ligne debout, à gauche, porte les nombres : 0, 2, 4, 6, 8, 10, 12.",
          "Toutes les barres ont la même largeur."
        ]
      },
      {
        "type": "p",
        "text": "Les nombres de la ligne debout forment la graduation. Ici, ils vont de 2 en 2. Dans un autre diagramme, ils peuvent aller de 5 en 5 ou de 10 en 10. Il faut donc toujours bien regarder."
      },
      {
        "type": "h",
        "text": "2. Lire une barre : la méthode"
      },
      {
        "type": "list",
        "items": [
          "Je lis le titre.",
          "Je trouve la barre qui m’intéresse grâce à son nom, en bas.",
          "Je vais jusqu’en haut de la barre.",
          "Je glisse mon doigt, bien à plat, jusqu’à la ligne des nombres.",
          "Je lis le nombre."
        ]
      },
      {
        "type": "rule",
        "text": "Si le haut de la barre tombe juste au milieu, entre deux nombres, je prends le nombre du milieu. Entre 4 et 6, c’est 5."
      },
      {
        "type": "example",
        "text": "Exemple 1 : combien d’élèves préfèrent la course ?\nJe cherche « course » en bas. Le haut de la barre arrive en face de 8.\nRéponse : 8 élèves."
      },
      {
        "type": "example",
        "text": "Exemple 2 : quel sport est le plus choisi ? Lequel est le moins choisi ?\nLa barre la plus haute est celle du football (12).\nLa barre la plus basse est celle du judo (4)."
      },
      {
        "type": "example",
        "text": "Exemple 3 : combien d’élèves ont répondu en tout ? Combien d’élèves de plus ont choisi le football que la natation ?\nEn tout : 12 + 6 + 8 + 4 = 30 élèves.\nDifférence : 12 − 6 = 6 élèves de plus pour le football."
      },
      {
        "type": "h",
        "text": "3. Attention aux pièges"
      },
      {
        "type": "list",
        "items": [
          "Ne compte pas les traits un par un sans lire les nombres : un trait peut valoir 2, 5 ou 10.",
          "Regarde le haut de la barre, pas le milieu.",
          "« Combien de plus » : je soustrais. « En tout » : j’additionne."
        ]
      },
      {
        "type": "h",
        "text": "Je retiens"
      },
      {
        "type": "p",
        "text": "Je lis le titre, les noms en bas et les nombres à gauche. La hauteur de la barre donne la quantité. Ensuite, je peux comparer, additionner ou soustraire."
      },
      {
        "type": "tip",
        "text": "Demande à ta famille son fruit préféré et dessine le diagramme sur une feuille à carreaux : un carreau pour une réponse. Tu deviens un vrai petit enquêteur !"
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Dans un diagramme en barres, que montre la barre la plus haute ?",
        "choices": [
          "la plus petite quantité",
          "la plus grande quantité",
          "le titre"
        ],
        "answer": 1,
        "explanation": "La hauteur de la barre représente la quantité. La plus haute montre donc la plus grande quantité."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Le diagramme des livres empruntés montre : lundi 15, mardi 20, mercredi 10. Combien de livres ont été empruntés le mardi ?",
        "answer": 20,
        "unit": "livres",
        "explanation": "Je cherche la barre « mardi ». Elle arrive en face de 20."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Avec les mêmes barres (lundi 15, mardi 20, mercredi 10), combien de livres ont été empruntés en tout ?",
        "answer": 45,
        "unit": "livres",
        "explanation": "« En tout » demande une addition : 15 + 20 + 10 = 45 livres."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Avec les mêmes barres (lundi 15, mardi 20, mercredi 10), combien de livres de plus le mardi que le mercredi ?",
        "answer": 10,
        "unit": "livres",
        "explanation": "« De plus » demande une soustraction : 20 − 10 = 10 livres de plus."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "La graduation est 0, 10, 20, 30, 40. Le haut de la barre est juste au milieu entre 20 et 30. Quelle est la valeur ?",
        "answer": 25,
        "explanation": "Le nombre juste au milieu entre 20 et 30 est 25."
      },
      {
        "id": "q6",
        "type": "tf",
        "prompt": "Vrai ou faux : sur tous les diagrammes, la graduation va de 1 en 1.",
        "answer": false,
        "explanation": "La graduation peut aller de 2 en 2, de 5 en 5, de 10 en 10… Il faut lire les nombres écrits à gauche."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Animaux d’une ferme : moutons 30, chèvres 25, vaches 5, poules 40. Dans quel ordre vont les barres, de la plus basse à la plus haute ?",
        "choices": [
          "poules, moutons, chèvres, vaches",
          "vaches, moutons, chèvres, poules",
          "vaches, chèvres, moutons, poules"
        ],
        "answer": 2,
        "explanation": "Je range les nombres du plus petit au plus grand : 5 < 25 < 30 < 40. Cela donne vaches, chèvres, moutons, poules."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "La graduation va de 5 en 5 à partir de 0. Une barre monte jusqu’au 7e trait après le 0. Quelle est sa valeur ?",
        "answer": 35,
        "explanation": "Chaque trait vaut 5. Au 7e trait : 7 × 5 = 35."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Bouteilles ramassées : équipe rouge 24, équipe verte 18, équipe bleue ?. En tout, il y a 60 bouteilles. Quelle doit être la hauteur de la barre bleue ?",
        "answer": 18,
        "unit": "bouteilles",
        "explanation": "Rouge et verte : 24 + 18 = 42. Il manque 60 − 42 = 18 bouteilles. La barre bleue doit monter jusqu’à 18, comme la verte."
      }
    ]
  }
];
