import type { Chapter } from '../types';

export const GEN_D_6AP_MATH_1: Chapter[] = [
  {
    id: "6AP-math-o1",
    levelId: "6AP",
    subjectId: "math",
    title: "Les millions et les milliards",
    lang: "fr",
    objectives: [
      "Lire et écrire les nombres jusqu’aux milliards",
      "Décomposer un grand nombre en classes",
      "Comparer, ranger et encadrer de grands nombres"
    ],
    lesson: [
      {
        type: "p",
        text: "Le Maroc compte plus de 36 millions d’habitants, et certains grands chantiers coûtent des milliards de dirhams. Comment lire et écrire des nombres aussi grands sans se tromper ?"
      },
      {
        type: "h",
        text: "Les classes"
      },
      {
        type: "p",
        text: "On découpe un grand nombre en tranches de 3 chiffres, en partant de la droite. Chaque tranche s’appelle une classe : la classe des unités simples, puis celle des mille, puis celle des millions, puis celle des milliards. Dans chaque classe, il y a des unités, des dizaines et des centaines."
      },
      {
        type: "rule",
        text: "1 million = 1 000 000 (6 zéros) = 1 000 × 1 000. 1 milliard = 1 000 000 000 (9 zéros) = 1 000 millions."
      },
      {
        type: "h",
        text: "Lire et écrire un grand nombre"
      },
      {
        type: "list",
        items: [
          "Étape 1 : je sépare les classes par un espace, en partant de la droite.",
          "Étape 2 : je lis chaque classe de gauche à droite, puis je dis son nom : milliards, millions, mille.",
          "Étape 3 : pour écrire en chiffres, je mets toujours 3 chiffres dans chaque classe après la première. Je complète avec des zéros."
        ]
      },
      {
        type: "example",
        text: "Lire 4205360000. Je sépare : 4 205 360 000. Il y a 4 milliards, 205 millions, 360 mille et 0 unité. On lit : quatre milliards deux cent cinq millions trois cent soixante mille."
      },
      {
        type: "example",
        text: "Écrire en chiffres « sept millions quarante mille six ». Classe des millions : 7. Classe des mille : 040. Classe des unités : 006. Le nombre est 7 040 006."
      },
      {
        type: "h",
        text: "Décomposer"
      },
      {
        type: "example",
        text: "52 300 000 = 52 × 1 000 000 + 300 × 1 000. Le chiffre des millions est 2, mais le nombre de millions est 52."
      },
      {
        type: "h",
        text: "Comparer et encadrer"
      },
      {
        type: "rule",
        text: "Le nombre entier qui a le plus de chiffres est le plus grand. Si les deux nombres ont autant de chiffres, on les compare chiffre par chiffre en partant de la gauche, jusqu’à la première différence."
      },
      {
        type: "example",
        text: "Comparer 348 720 000 et 348 270 000. Les deux ont 9 chiffres. Les classes des millions sont égales (348). Dans la classe des mille, 720 > 270. Donc 348 720 000 > 348 270 000. Encadrement au million : 348 000 000 < 348 720 000 < 349 000 000."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Oublier des zéros : trois millions cinq mille s’écrit 3 005 000, et non 3 5000.",
          "Confondre chiffre et nombre : dans 52 300 000, le chiffre des millions est 2, le nombre de millions est 52.",
          "Oublier les accords : « mille » ne prend jamais de s ; « million » et « milliard » en prennent un au pluriel."
        ]
      },
      {
        type: "p",
        text: "En résumé : je sépare les classes de 3 chiffres, je lis de gauche à droite en nommant les classes, et je compare d’abord le nombre de chiffres."
      },
      {
        type: "tip",
        text: "Dessine un petit tableau avec 4 colonnes : milliards, millions, mille, unités. Avec lui, les très grands nombres deviennent tes amis !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Combien de zéros faut-il pour écrire un milliard en chiffres ?",
        answer: 9,
        explanation: "Un milliard, c’est 1 000 millions. On l’écrit 1 suivi de 3 classes de zéros : 1 000 000 000, soit 3 × 3 = 9 zéros."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Dans 37 482 150, quel est le chiffre des millions ?",
        choices: [
          "3",
          "4",
          "7",
          "8"
        ],
        answer: 2,
        explanation: "La classe des millions contient 37. Le chiffre de droite de cette classe est celui des unités de millions : c’est 7. Le 3 est le chiffre des dizaines de millions."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Écris en chiffres : deux milliards cinquante millions.",
        answer: 2050000000,
        explanation: "Milliards : 2. Millions : 050. Mille : 000. Unités : 000. On obtient 2 050 000 000."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Vrai ou faux : 98 765 432 est plus grand que 102 345 678.",
        answer: false,
        explanation: "Faux. 98 765 432 a 8 chiffres et 102 345 678 en a 9. Le nombre qui a le plus de chiffres est le plus grand, même s’il commence par 1."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Combien de millions y a-t-il dans 3 milliards ?",
        answer: 3000,
        unit: "millions",
        explanation: "1 milliard = 1 000 millions, donc 3 milliards = 3 × 1 000 = 3 000 millions."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Comment s’écrit en chiffres « huit millions trois mille vingt » ?",
        choices: [
          "8 003 020",
          "8 300 020",
          "8 030 020",
          "83 020"
        ],
        answer: 0,
        explanation: "Millions : 8. Mille : 003. Unités : 020. En mettant 3 chiffres dans chaque classe, on obtient 8 003 020."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Quel nombre est égal à 6 × 1 000 000 + 45 × 1 000 + 9 ?",
        answer: 6045009,
        explanation: "6 millions, 45 mille et 9 unités. On complète avec des zéros : 6 | 045 | 009, donc 6 045 009."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Quel encadrement au million de 74 630 000 est correct ?",
        choices: [
          "70 000 000 < 74 630 000 < 80 000 000",
          "74 000 000 < 74 630 000 < 75 000 000",
          "73 000 000 < 74 630 000 < 74 000 000"
        ],
        answer: 1,
        explanation: "Le nombre de millions est 74. Le nombre est donc compris entre 74 millions et 75 millions. La première proposition est un encadrement à la dizaine de millions."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Une région fictive a 2 450 000 habitants et sa voisine 1 875 000. Combien d’habitants ont-elles ensemble ?",
        answer: 4325000,
        unit: "habitants",
        explanation: "On additionne classe par classe : 2 450 000 + 1 875 000 = 4 325 000 habitants."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Une coopérative d’huile d’argan de la région de Tiznit veut investir 1 milliard de centimes. Sachant que 1 DH = 100 centimes, combien cela fait-il de dirhams ?",
        answer: 10000000,
        unit: "DH",
        explanation: "Il y a 100 centimes dans 1 DH. On divise donc par 100 : 1 000 000 000 ÷ 100 = 10 000 000. Cela fait 10 millions de dirhams."
      }
    ]
  },
  {
    id: "6AP-math-o2",
    levelId: "6AP",
    subjectId: "math",
    title: "Mesures : stockage numérique, longueurs, masses, aires",
    lang: "fr",
    objectives: [
      "Convertir des unités de longueur et de masse",
      "Convertir des unités d’aire, y compris les unités agraires",
      "Connaître les unités de stockage numérique",
      "Choisir l’unité adaptée dans un problème"
    ],
    lesson: [
      {
        type: "p",
        text: "Une clé USB de 16 Go, une route de 85 km, un sac de farine de 25 kg, un champ de 3 ha : chaque grandeur a ses unités. Apprenons à passer de l’une à l’autre."
      },
      {
        type: "h",
        text: "Les longueurs et les masses"
      },
      {
        type: "list",
        items: [
          "Longueurs : km, hm, dam, m, dm, cm, mm.",
          "Masses : kg, hg, dag, g, dg, cg, mg. Pour les grandes masses : le quintal (q) et la tonne (t)."
        ]
      },
      {
        type: "rule",
        text: "Pour les longueurs et les masses, on passe d’une unité à la suivante en multipliant ou en divisant par 10. À retenir : 1 km = 1 000 m ; 1 m = 100 cm ; 1 kg = 1 000 g ; 1 q = 100 kg ; 1 t = 1 000 kg."
      },
      {
        type: "example",
        text: "Convertir 3,5 km en m. Le mètre est plus petit que le kilomètre, donc il en faut plus : je multiplie. 3,5 × 1 000 = 3 500, donc 3,5 km = 3 500 m."
      },
      {
        type: "h",
        text: "Les aires"
      },
      {
        type: "p",
        text: "Un carré de 1 m de côté contient 10 rangées de 10 petits carrés de 1 dm de côté, soit 100 petits carrés. Voilà pourquoi, pour les aires, on avance de 100 en 100."
      },
      {
        type: "rule",
        text: "Pour les aires, on passe d’une unité à la suivante en multipliant ou en divisant par 100 : 1 m² = 100 dm² ; 1 m² = 10 000 cm² ; 1 km² = 1 000 000 m². Pour les terrains : 1 ha = 10 000 m² et 1 a = 100 m²."
      },
      {
        type: "example",
        text: "Convertir 25 000 m² en hectares. L’hectare est plus grand que le mètre carré, donc je divise : 25 000 ÷ 10 000 = 2,5. Le champ mesure 2,5 ha."
      },
      {
        type: "h",
        text: "Le stockage numérique"
      },
      {
        type: "p",
        text: "La place occupée par une photo, une chanson ou une vidéo se mesure en octets (o). Plus le fichier est gros, plus on utilise une grande unité : kilooctet (Ko), mégaoctet (Mo), gigaoctet (Go), téraoctet (To)."
      },
      {
        type: "rule",
        text: "1 Ko = 1 000 o ; 1 Mo = 1 000 Ko ; 1 Go = 1 000 Mo ; 1 To = 1 000 Go."
      },
      {
        type: "example",
        text: "Tamou a une clé de 16 Go. Une photo pèse 4 Mo. Combien de photos peut-elle garder ? Je mets tout dans la même unité : 16 × 1 000 = 16 000 Mo. Puis 16 000 ÷ 4 = 4 000. Elle peut garder au plus 4 000 photos."
      },
      {
        type: "h",
        text: "La méthode"
      },
      {
        type: "list",
        items: [
          "1. Je repère la grandeur : longueur, masse, aire ou stockage.",
          "2. Je me demande si l’unité d’arrivée est plus petite (je multiplie) ou plus grande (je divise).",
          "3. Je calcule, puis je vérifie que le résultat est raisonnable."
        ]
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Écrire 1 m² = 10 dm² : pour les aires, c’est 100, pas 10.",
          "Additionner des mesures qui n’ont pas la même unité : convertis d’abord.",
          "Utiliser 10 pour le stockage : on avance de 1 000 en 1 000."
        ]
      },
      {
        type: "p",
        text: "En résumé : 10 pour passer à l’unité voisine en longueur et en masse, 100 en aire, 1 000 en stockage numérique."
      },
      {
        type: "tip",
        text: "Certains livres d’informatique utilisent 1 Ko = 1 024 o. À l’école, suis la valeur donnée dans l’énoncé. Et garde ton tableau de conversion à portée de main !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Convertis 3,2 km en mètres.",
        answer: 3200,
        unit: "m",
        explanation: "1 km = 1 000 m. On va vers une unité plus petite, donc on multiplie : 3,2 × 1 000 = 3 200 m."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Convertis 2 500 g en kg.",
        answer: 2.5,
        unit: "kg",
        explanation: "1 kg = 1 000 g. On va vers une unité plus grande, donc on divise : 2 500 ÷ 1 000 = 2,5 kg."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Convertis 2 m² en dm².",
        answer: 200,
        unit: "dm²",
        explanation: "Pour les aires, 1 m² = 100 dm². Donc 2 × 100 = 200 dm²."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Un champ près de Taroudant mesure 3 ha. Cela fait :",
        choices: [
          "300 m²",
          "3 000 m²",
          "30 000 m²",
          "300 000 m²"
        ],
        answer: 2,
        explanation: "1 ha = 10 000 m², donc 3 × 10 000 = 30 000 m²."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Combien de Mo y a-t-il dans 8 Go (avec 1 Go = 1 000 Mo) ?",
        answer: 8000,
        unit: "Mo",
        explanation: "Le mégaoctet est plus petit que le gigaoctet, donc on multiplie : 8 × 1 000 = 8 000 Mo."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Quelle unité choisir pour la masse d’un camion chargé d’oranges ?",
        choices: [
          "la tonne",
          "le gramme",
          "l’hectare",
          "le kilomètre"
        ],
        answer: 0,
        explanation: "Un camion chargé est très lourd : on utilise la tonne. Le gramme est trop petit. L’hectare mesure une aire et le kilomètre une longueur."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Vrai ou faux : 1 m² = 100 cm².",
        answer: false,
        explanation: "Faux. 1 m = 100 cm, donc un carré de 1 m de côté contient 100 × 100 = 10 000 carrés de 1 cm². On a 1 m² = 10 000 cm²."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Une récolte de dattes à Errachidia pèse 1,8 t. Combien cela fait-il de kilogrammes ?",
        answer: 1800,
        unit: "kg",
        explanation: "1 t = 1 000 kg, donc 1,8 × 1 000 = 1 800 kg."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Bachir marche 1,2 km puis 850 m. Quelle distance a-t-il parcourue en mètres ?",
        answer: 2050,
        unit: "m",
        explanation: "On met tout en mètres : 1,2 km = 1 200 m. Puis 1 200 + 850 = 2 050 m."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Un téléphone a 12 Go libres. Une vidéo pèse 300 Mo. Combien de vidéos de cette taille peut-on enregistrer au maximum (1 Go = 1 000 Mo) ?",
        answer: 40,
        unit: "vidéos",
        explanation: "On convertit : 12 × 1 000 = 12 000 Mo. On cherche combien de fois 300 est contenu dans 12 000 : 12 000 ÷ 300 = 40 vidéos."
      }
    ]
  },
  {
    id: "6AP-math-o3",
    levelId: "6AP",
    subjectId: "math",
    title: "Décimaux : addition, soustraction, multiplication",
    lang: "fr",
    objectives: [
      "Poser une addition ou une soustraction de nombres décimaux",
      "Multiplier deux nombres décimaux",
      "Contrôler un résultat avec un ordre de grandeur"
    ],
    lesson: [
      {
        type: "p",
        text: "Au souk de Khénifra, Itto achète des olives à 12,50 DH et du fromage à 18,75 DH. Elle paie avec un billet de 50 DH. Combien doit-elle, et combien lui rend-on ? Il faut calculer avec des nombres à virgule."
      },
      {
        type: "h",
        text: "Rappel : la partie décimale"
      },
      {
        type: "p",
        text: "Dans 18,75, la partie entière est 18. Après la virgule, 7 est le chiffre des dixièmes et 5 celui des centièmes. On peut ajouter des zéros à droite de la partie décimale sans changer le nombre : 4,3 = 4,30."
      },
      {
        type: "h",
        text: "Additionner et soustraire"
      },
      {
        type: "rule",
        text: "Pour additionner ou soustraire des décimaux, on aligne les virgules : unités sous unités, dixièmes sous dixièmes, centièmes sous centièmes. On complète avec des zéros si besoin."
      },
      {
        type: "example",
        text: "12,50 + 18,75. Centièmes : 0 + 5 = 5. Dixièmes : 5 + 7 = 12, j’écris 2 et je retiens 1. Unités : 2 + 8 + 1 = 11, j’écris 1 et je retiens 1. Dizaines : 1 + 1 + 1 = 3. Donc 12,50 + 18,75 = 31,25. Itto doit 31,25 DH."
      },
      {
        type: "example",
        text: "On lui rend 50 − 31,25. J’écris 50 sous la forme 50,00, puis j’aligne les virgules : 50,00 − 31,25 = 18,75. Vérification : 31,25 + 18,75 = 50. On lui rend 18,75 DH."
      },
      {
        type: "h",
        text: "Multiplier"
      },
      {
        type: "rule",
        text: "Pour multiplier deux décimaux : 1. on calcule sans regarder les virgules ; 2. on compte les chiffres après la virgule dans les deux facteurs réunis ; 3. on place la virgule pour avoir ce même nombre de chiffres dans le produit."
      },
      {
        type: "example",
        text: "2,4 × 1,35. Sans virgules : 24 × 135 = 3 240. Il y a 1 + 2 = 3 chiffres après la virgule. Donc 2,4 × 1,35 = 3,240, c’est-à-dire 3,24."
      },
      {
        type: "example",
        text: "0,6 × 0,04. Sans virgules : 6 × 4 = 24. Il faut 1 + 2 = 3 chiffres après la virgule : j’ajoute des zéros devant. 0,6 × 0,04 = 0,024."
      },
      {
        type: "p",
        text: "Multiplier par 10, 100 ou 1 000 revient à décaler la virgule de 1, 2 ou 3 rangs vers la droite : 3,45 × 100 = 345. Multiplier par 0,1 la décale d’un rang vers la gauche : 52 × 0,1 = 5,2."
      },
      {
        type: "h",
        text: "Contrôler avec un ordre de grandeur"
      },
      {
        type: "p",
        text: "Avant de calculer 4,9 × 3,1, je pense à 5 × 3 = 15. Le résultat exact, 15,19, est proche de 15 : il est raisonnable. Si j’avais trouvé 151,9, je saurais que la virgule est mal placée."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Aligner les chiffres à droite au lieu des virgules : 7,25 + 2,8 se calcule 7,25 + 2,80.",
          "Croire qu’une multiplication agrandit toujours : 8 × 0,5 = 4, qui est plus petit que 8.",
          "Supprimer les zéros avant de placer la virgule : on place la virgule d’abord, on simplifie ensuite."
        ]
      },
      {
        type: "p",
        text: "En résumé : j’aligne les virgules pour + et −, je compte les chiffres après la virgule pour ×, et je vérifie avec un ordre de grandeur."
      },
      {
        type: "tip",
        text: "Écris un chiffre par carreau dans ton cahier : les colonnes restent droites et le calcul devient plus sûr."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule 7,25 + 2,8.",
        answer: 10.05,
        explanation: "On complète avec un zéro et on aligne les virgules : 7,25 + 2,80 = 10,05."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule 15 − 6,4.",
        answer: 8.6,
        explanation: "On écrit 15 sous la forme 15,0. Puis 15,0 − 6,4 = 8,6. Vérification : 8,6 + 6,4 = 15."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Calcule 3,5 × 1,2.",
        answer: 4.2,
        explanation: "Sans virgules : 35 × 12 = 420. Il y a 1 + 1 = 2 chiffres après la virgule : 4,20, c’est-à-dire 4,2."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Combien fait 0,6 × 0,4 ?",
        choices: [
          "2,4",
          "0,24",
          "0,024",
          "1"
        ],
        answer: 1,
        explanation: "6 × 4 = 24. Il y a 1 + 1 = 2 chiffres après la virgule, donc 0,24."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "Vrai ou faux : 9,3 = 9,30.",
        answer: true,
        explanation: "Vrai. 3 dixièmes valent 30 centièmes. Ajouter un zéro à droite de la partie décimale ne change pas le nombre."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Calcule 0,725 × 100.",
        answer: 72.5,
        explanation: "Multiplier par 100 décale la virgule de 2 rangs vers la droite : 0,725 × 100 = 72,5."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Sans poser l’opération, quel est le résultat de 9,8 × 5,1 ?",
        choices: [
          "4,998",
          "499,8",
          "49,98"
        ],
        answer: 2,
        explanation: "Ordre de grandeur : 10 × 5 = 50. Le seul résultat proche de 50 est 49,98."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Fadma achète 3 kg de tomates à 6,50 DH le kilogramme. Combien paie-t-elle ?",
        answer: 19.5,
        unit: "DH",
        explanation: "Prix = quantité × prix d’un kilogramme : 3 × 6,50 = 19,50 DH."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Une corde mesure 12 m. On coupe un morceau de 4,75 m, puis un autre de 3,6 m. Quelle longueur reste-t-il ?",
        answer: 3.65,
        unit: "m",
        explanation: "Longueur coupée : 4,75 + 3,60 = 8,35 m. Longueur restante : 12,00 − 8,35 = 3,65 m."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Un tissu coûte 48 DH le mètre. Une couturière de Sefrou en achète 2,5 m et paie avec un billet de 200 DH. Combien lui rend-on ?",
        answer: 80,
        unit: "DH",
        explanation: "Prix du tissu : 48 × 2,5 = 120 DH. Monnaie rendue : 200 − 120 = 80 DH."
      }
    ]
  },
  {
    id: "6AP-math-o4",
    levelId: "6AP",
    subjectId: "math",
    title: "Multiples et diviseurs",
    lang: "fr",
    objectives: [
      "Reconnaître les multiples et les diviseurs d’un nombre",
      "Utiliser les critères de divisibilité par 2, 3, 5, 9 et 10",
      "Résoudre des problèmes de partage et de rencontre"
    ],
    lesson: [
      {
        type: "p",
        text: "Un apiculteur d’Azilal a 24 pots de miel. Il veut les ranger dans des boîtes identiques, sans reste. Combien de pots peut-il mettre dans chaque boîte ? Pour répondre, il faut chercher les diviseurs de 24."
      },
      {
        type: "h",
        text: "Multiple et diviseur"
      },
      {
        type: "rule",
        text: "Si a = b × c (avec des nombres entiers non égaux à zéro), alors a est un multiple de b et de c, et b et c sont des diviseurs de a. Dire que b divise a, c’est dire que le reste de a ÷ b est 0."
      },
      {
        type: "example",
        text: "24 = 6 × 4. Donc 24 est un multiple de 6 et un multiple de 4 ; 6 et 4 sont des diviseurs de 24. Mais 24 = 5 × 4 + 4 : il y a un reste, donc 5 n’est pas un diviseur de 24."
      },
      {
        type: "p",
        text: "Pour trouver les multiples de 7, on récite sa table : 0, 7, 14, 21, 28, 35… Un nombre entier autre que 0 a une infinité de multiples, mais un nombre limité de diviseurs."
      },
      {
        type: "h",
        text: "Trouver tous les diviseurs"
      },
      {
        type: "list",
        items: [
          "1. Je commence par 1 × le nombre.",
          "2. J’essaie 2, puis 3, puis 4… et j’écris les produits exacts par paires.",
          "3. Je m’arrête quand les paires se répètent."
        ]
      },
      {
        type: "example",
        text: "Diviseurs de 24 : 1 × 24, 2 × 12, 3 × 8, 4 × 6. Ensuite, 5 ne convient pas et 6 est déjà trouvé. Les diviseurs sont 1, 2, 3, 4, 6, 8, 12 et 24. L’apiculteur a donc 8 façons de ranger ses pots."
      },
      {
        type: "h",
        text: "Les critères de divisibilité"
      },
      {
        type: "rule",
        text: "Un nombre est divisible par 2 s’il se termine par 0, 2, 4, 6 ou 8 ; par 5 s’il se termine par 0 ou 5 ; par 10 s’il se termine par 0."
      },
      {
        type: "rule",
        text: "Un nombre est divisible par 3 si la somme de ses chiffres est divisible par 3 ; par 9 si la somme de ses chiffres est divisible par 9."
      },
      {
        type: "example",
        text: "135 est-il divisible par 2, 3, 5, 9 ? Il se termine par 5 : divisible par 5, mais pas par 2. Somme des chiffres : 1 + 3 + 5 = 9. Comme 9 est divisible par 3 et par 9, 135 l’est aussi. En effet, 135 = 9 × 15."
      },
      {
        type: "h",
        text: "Les multiples communs"
      },
      {
        type: "example",
        text: "Un bus passe toutes les 6 minutes, un autre toutes les 8 minutes. Ils partent ensemble. Quand repartiront-ils ensemble ? Multiples de 6 : 6, 12, 18, 24… Multiples de 8 : 8, 16, 24… Le premier multiple commun est 24 : ils repartiront ensemble après 24 minutes."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Inverser les mots : 24 est un multiple de 6, et 6 est un diviseur de 24. Un multiple (autre que 0) est toujours au moins aussi grand que le diviseur.",
          "Regarder le dernier chiffre pour 3 : 13 se termine par 3, mais 1 + 3 = 4, donc 13 n’est pas divisible par 3.",
          "Oublier 1 et le nombre lui-même dans la liste des diviseurs."
        ]
      },
      {
        type: "p",
        text: "En résumé : pour les critères de 2, 5 et 10, je regarde le dernier chiffre ; pour 3 et 9, j’additionne les chiffres."
      },
      {
        type: "tip",
        text: "Cherche les diviseurs par paires : tu en trouves deux à la fois et tu n’en oublies aucun !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "tf",
        prompt: "Vrai ou faux : 7 est un diviseur de 56.",
        answer: true,
        explanation: "Vrai. 56 = 7 × 8 : la division de 56 par 7 tombe juste."
      },
      {
        id: "q2",
        type: "tf",
        prompt: "Vrai ou faux : 342 est divisible par 3.",
        answer: true,
        explanation: "Vrai. Somme des chiffres : 3 + 4 + 2 = 9, et 9 est divisible par 3."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Quel nombre est un multiple de 9 ?",
        choices: [
          "243",
          "415",
          "362",
          "199"
        ],
        answer: 0,
        explanation: "2 + 4 + 3 = 9 : 243 est divisible par 9 (243 = 9 × 27). Pour les autres, les sommes sont 10, 11 et 19 : elles ne sont pas divisibles par 9."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Quel nombre est divisible à la fois par 2 et par 5 ?",
        choices: [
          "125",
          "412",
          "230"
        ],
        answer: 2,
        explanation: "Il doit se terminer par 0, 2, 4, 6 ou 8 et aussi par 0 ou 5. Il se termine donc par 0 : c’est 230."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Combien le nombre 18 a-t-il de diviseurs ?",
        answer: 6,
        unit: "diviseurs",
        explanation: "On cherche les paires : 1 × 18, 2 × 9, 3 × 6. Les diviseurs sont 1, 2, 3, 6, 9 et 18, soit 6 diviseurs."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel est le plus petit chiffre que l’on peut mettre à la place de ? dans 4?1 pour que le nombre soit divisible par 9 ?",
        answer: 4,
        explanation: "La somme 4 + ? + 1 doit être divisible par 9. Comme 4 + 1 = 5, il manque 4 pour arriver à 9. Le nombre est 441, et 441 = 9 × 49."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Lequel de ces nombres n’est pas un diviseur de 36 ?",
        choices: [
          "4",
          "8",
          "9",
          "12"
        ],
        answer: 1,
        explanation: "36 = 4 × 9 et 36 = 3 × 12, donc 4, 9 et 12 sont des diviseurs. 8 × 4 = 32 et 8 × 5 = 40 : 8 ne divise pas 36."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Quel est le plus petit multiple commun, autre que 0, de 4 et de 10 ?",
        answer: 20,
        explanation: "Multiples de 10 : 10, 20, 30… Le premier qui est aussi un multiple de 4 est 20, car 20 = 4 × 5."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Amnay arrose son basilic tous les 3 jours et son olivier tous les 5 jours. Il arrose les deux aujourd’hui. Dans combien de jours les arrosera-t-il de nouveau le même jour ?",
        answer: 15,
        unit: "jours",
        explanation: "Multiples de 3 : 3, 6, 9, 12, 15… Multiples de 5 : 5, 10, 15… Le premier multiple commun est 15, donc dans 15 jours."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Une maîtresse a 30 élèves. Elle veut former des équipes égales de plus de 3 élèves et de moins de 12 élèves, sans laisser personne seul. Trouve toutes les possibilités et explique ta méthode.",
        modelAnswer: "Je cherche les diviseurs de 30 par paires : 1 × 30, 2 × 15, 3 × 10, 5 × 6. Les diviseurs sont 1, 2, 3, 5, 6, 10, 15 et 30. Je garde ceux qui sont entre 3 et 12 sans compter 3 : 5, 6 et 10. Elle peut former 6 équipes de 5 élèves, 5 équipes de 6 élèves ou 3 équipes de 10 élèves.",
        points: 2,
        explanation: "Le nombre d’élèves par équipe doit diviser 30 pour qu’il n’y ait pas de reste. On liste donc tous les diviseurs, puis on garde ceux qui respectent la condition de l’énoncé."
      }
    ]
  },
  {
    id: "6AP-math-o5",
    levelId: "6AP",
    subjectId: "math",
    title: "Puissances : carré et cube d’un nombre",
    lang: "fr",
    objectives: [
      "Calculer le carré et le cube d’un nombre",
      "Lire et utiliser les écritures a² et a³",
      "Relier le carré à l’aire et le cube au volume"
    ],
    lesson: [
      {
        type: "p",
        text: "Un artisan de Salé pose des carreaux de zellige : 5 rangées de 5 carreaux. Combien de carreaux a-t-il posés ? Il calcule 5 × 5. Ce type de produit, où l’on multiplie un nombre par lui-même, a une écriture plus courte."
      },
      {
        type: "h",
        text: "Le carré d’un nombre"
      },
      {
        type: "rule",
        text: "Le carré d’un nombre a s’écrit a² et se lit « a au carré ». Il vaut a × a : on multiplie le nombre par lui-même."
      },
      {
        type: "example",
        text: "5² = 5 × 5 = 25 : l’artisan a posé 25 carreaux. De même, 12² = 12 × 12 = 144. Avec un décimal : 0,3² = 0,3 × 0,3 = 0,09."
      },
      {
        type: "p",
        text: "On dit « carré » parce que l’aire d’un carré de côté c est c × c, donc c². Un carré de 6 cm de côté a une aire de 36 cm²."
      },
      {
        type: "h",
        text: "Le cube d’un nombre"
      },
      {
        type: "rule",
        text: "Le cube d’un nombre a s’écrit a³ et se lit « a au cube ». Il vaut a × a × a : le nombre est écrit trois fois dans le produit."
      },
      {
        type: "example",
        text: "Calculer 4³. Étape 1 : 4 × 4 = 16. Étape 2 : 16 × 4 = 64. Donc 4³ = 64. De même, 10³ = 10 × 10 × 10 = 1 000."
      },
      {
        type: "p",
        text: "On dit « cube » parce que le volume d’un cube d’arête a est a × a × a. Une boîte cubique de 3 cm d’arête a un volume de 27 cm³."
      },
      {
        type: "h",
        text: "Les valeurs à connaître"
      },
      {
        type: "list",
        items: [
          "Carrés de 1 à 10 : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.",
          "Cubes de 1 à 5 : 1, 8, 27, 64, 125. Et 10³ = 1 000."
        ]
      },
      {
        type: "h",
        text: "Dans un calcul"
      },
      {
        type: "p",
        text: "Le petit chiffre écrit en haut à droite s’appelle l’exposant. Il indique combien de fois le nombre apparaît dans le produit. Dans un calcul, on calcule d’abord les carrés et les cubes, puis les multiplications, puis les additions et les soustractions."
      },
      {
        type: "example",
        text: "Calculer 3² + 2³ × 5. Étape 1 : 3² = 9 et 2³ = 8. Étape 2 : 8 × 5 = 40. Étape 3 : 9 + 40 = 49. Le résultat est 49."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Multiplier par l’exposant : 3² ne vaut pas 3 × 2 = 6, mais 3 × 3 = 9.",
          "Confondre (3 + 4)² et 3² + 4² : (3 + 4)² = 7² = 49, alors que 3² + 4² = 9 + 16 = 25.",
          "Se tromper d’unité : une aire se donne en cm², un volume en cm³."
        ]
      },
      {
        type: "p",
        text: "En résumé : a² = a × a, pour l’aire d’un carré ; a³ = a × a × a, pour le volume d’un cube."
      },
      {
        type: "tip",
        text: "Apprends les carrés de 1 à 10 comme une petite comptine : ils te serviront pendant toute ta scolarité !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule 7².",
        answer: 49,
        explanation: "Le carré de 7 est 7 multiplié par lui-même : 7 × 7 = 49."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule 3³.",
        answer: 27,
        explanation: "3³ = 3 × 3 × 3. D’abord 3 × 3 = 9, puis 9 × 3 = 27."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Que vaut 4² ?",
        choices: [
          "8",
          "16",
          "64",
          "42"
        ],
        answer: 1,
        explanation: "4² = 4 × 4 = 16. Attention : 8 est le résultat de 4 × 2, et 64 est le cube de 4."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Vrai ou faux : 5³ = 15.",
        answer: false,
        explanation: "Faux. 5³ = 5 × 5 × 5 = 125. On ne multiplie pas le nombre par l’exposant."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Quelle écriture est égale à 6 × 6 × 6 ?",
        choices: [
          "6 × 3",
          "3⁶",
          "6²",
          "6³"
        ],
        answer: 3,
        explanation: "Le nombre 6 apparaît trois fois dans le produit, donc l’exposant est 3 : on écrit 6³."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Un carré a un côté de 9 cm. Quelle est son aire ?",
        answer: 81,
        unit: "cm²",
        explanation: "Aire du carré = côté × côté, soit 9² = 81. L’aire est 81 cm²."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Calcule 0,5².",
        answer: 0.25,
        explanation: "0,5 × 0,5 : 5 × 5 = 25 et il faut 2 chiffres après la virgule, donc 0,25."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Calcule 10² − 2³.",
        answer: 92,
        explanation: "On calcule d’abord les puissances : 10² = 100 et 2³ = 8. Puis 100 − 8 = 92."
      },
      {
        id: "q9",
        type: "number",
        prompt: "L’aire d’une cour carrée est 64 m². Combien mesure son côté ?",
        answer: 8,
        unit: "m",
        explanation: "On cherche le nombre dont le carré est 64. Comme 8 × 8 = 64, le côté mesure 8 m."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Massine empile des petits cubes de 1 cm d’arête pour fabriquer un grand cube plein de 5 cm d’arête. Combien de petits cubes lui faut-il ?",
        answer: 125,
        unit: "cubes",
        explanation: "Il y a 5 couches de 5 rangées de 5 petits cubes : 5³ = 5 × 5 × 5 = 125 petits cubes."
      }
    ]
  },
  {
    id: "6AP-math-2",
    levelId: "6AP",
    subjectId: "math",
    title: "Division des entiers et des décimaux",
    lang: "fr",
    objectives: [
      "Poser une division d’entiers et continuer après la virgule",
      "Diviser un décimal par un entier, puis par un décimal",
      "Donner une valeur approchée d’un quotient"
    ],
    lesson: [
      {
        type: "p",
        text: "Cinq amis partagent une note de 87,50 DH dans un café de Berkane. Chacun paie la même somme. Combien ? Partager en parts égales, c’est diviser."
      },
      {
        type: "h",
        text: "La division de deux entiers"
      },
      {
        type: "rule",
        text: "Dans une division : dividende = diviseur × quotient + reste, et le reste est toujours plus petit que le diviseur."
      },
      {
        type: "example",
        text: "137 ÷ 5. En 13, il y a 2 fois 5, reste 3. J’abaisse 7 : en 37, il y a 7 fois 5, reste 2. Quotient entier 27, reste 2. Vérification : 5 × 27 + 2 = 137."
      },
      {
        type: "p",
        text: "On peut continuer après la virgule : 137 = 137,0. J’écris la virgule au quotient, j’abaisse 0 : en 20, il y a 4 fois 5, reste 0. Donc 137 ÷ 5 = 27,4."
      },
      {
        type: "h",
        text: "Diviser un décimal par un entier"
      },
      {
        type: "rule",
        text: "On divise d’abord la partie entière. Au moment d’abaisser le premier chiffre après la virgule, on place la virgule au quotient, puis on continue."
      },
      {
        type: "example",
        text: "87,50 ÷ 5. En 8, 1 fois 5, reste 3. En 37, 7 fois 5, reste 2. Je place la virgule et j’abaisse 5 : en 25, 5 fois 5, reste 0. Donc 87,50 ÷ 5 = 17,5. Chacun paie 17,50 DH."
      },
      {
        type: "h",
        text: "Diviser par un nombre décimal"
      },
      {
        type: "rule",
        text: "On ne change pas un quotient en multipliant le dividende et le diviseur par le même nombre. On multiplie donc les deux par 10, 100 ou 1 000 pour obtenir un diviseur entier."
      },
      {
        type: "example",
        text: "7,2 ÷ 0,3. Je multiplie les deux nombres par 10 : 72 ÷ 3 = 24. Donc 7,2 ÷ 0,3 = 24. Vérification : 24 × 0,3 = 7,2."
      },
      {
        type: "h",
        text: "Diviser par 10, 100, 1 000"
      },
      {
        type: "p",
        text: "La virgule se décale de 1, 2 ou 3 rangs vers la gauche : 52,7 ÷ 10 = 5,27 et 52,7 ÷ 100 = 0,527."
      },
      {
        type: "h",
        text: "Quand la division ne s’arrête pas"
      },
      {
        type: "example",
        text: "10 ÷ 3 donne 3,333… Le reste est toujours 1. On donne une valeur approchée au centième : 3,33 par défaut (un peu en dessous) ou 3,34 par excès (un peu au-dessus)."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Oublier un zéro au quotient : 612 ÷ 6 = 102, et non 12. En 1, il y a 0 fois 6 : on écrit ce 0.",
          "Oublier la virgule au quotient quand on passe aux dixièmes.",
          "Décaler la virgule d’un seul des deux nombres : il faut toujours multiplier les deux."
        ]
      },
      {
        type: "p",
        text: "En résumé : je divise la partie entière, je place la virgule, je continue, puis je vérifie avec diviseur × quotient + reste."
      },
      {
        type: "tip",
        text: "Écris la petite table du diviseur au brouillon avant de commencer : la division avance alors tranquillement, étape par étape."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule 9,6 ÷ 4.",
        answer: 2.4,
        explanation: "En 9, il y a 2 fois 4, reste 1. On place la virgule et on abaisse 6 : en 16, 4 fois 4. Résultat : 2,4. Vérification : 4 × 2,4 = 9,6."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Quel est le reste de la division entière de 50 par 8 ?",
        answer: 2,
        explanation: "8 × 6 = 48 et 8 × 7 = 56, qui dépasse 50. Le quotient est 6 et le reste est 50 − 48 = 2."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "0,725 ÷ 10 est égal à :",
        choices: [
          "7,25",
          "0,0725",
          "0,725",
          "0,00725"
        ],
        answer: 1,
        explanation: "Diviser par 10 décale la virgule d’un rang vers la gauche. On ajoute un zéro : 0,0725."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Calcule 27 ÷ 4 (résultat décimal exact).",
        answer: 6.75,
        explanation: "En 27, 6 fois 4, reste 3. En 30 dixièmes, 7 fois 4, reste 2. En 20 centièmes, 5 fois 4, reste 0. Donc 27 ÷ 4 = 6,75."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "Vrai ou faux : 4,5 ÷ 0,5 = 45 ÷ 5.",
        answer: true,
        explanation: "Vrai. On a multiplié le dividende et le diviseur par 10, donc le quotient ne change pas. Les deux valent 9."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Calcule 8,4 ÷ 0,7.",
        answer: 12,
        explanation: "On multiplie les deux nombres par 10 : 84 ÷ 7 = 12. Vérification : 12 × 0,7 = 8,4."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Combien fait 816 ÷ 8 ?",
        choices: [
          "12",
          "120",
          "102"
        ],
        answer: 2,
        explanation: "En 8, 1 fois 8. En 1, 0 fois 8 : on écrit 0. En 16, 2 fois 8. Le quotient est 102. Vérification : 8 × 102 = 816."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Donne la valeur approchée par défaut au dixième de 20 ÷ 6.",
        answer: 3.3,
        explanation: "20 ÷ 6 donne 3,33… Au dixième, on garde un seul chiffre après la virgule : 3,3 par défaut (par excès, ce serait 3,4)."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Rkia verse 4,5 L d’huile d’olive dans 6 bouteilles identiques, à parts égales. Quelle quantité y a-t-il dans chaque bouteille ?",
        answer: 0.75,
        unit: "L",
        explanation: "On partage en 6 parts égales : 4,5 ÷ 6 = 0,75. Chaque bouteille contient 0,75 L. Vérification : 6 × 0,75 = 4,5."
      },
      {
        id: "q10",
        type: "number",
        prompt: "137 élèves d’une école d’Ouezzane partent en sortie. Chaque minibus peut transporter 15 élèves. Combien de minibus faut-il au minimum ?",
        answer: 10,
        unit: "minibus",
        explanation: "15 × 9 = 135, donc le quotient est 9 et le reste est 2. Il reste 2 élèves à transporter : il faut un minibus de plus, soit 9 + 1 = 10 minibus."
      }
    ]
  },
  {
    id: "6AP-math-o6",
    levelId: "6AP",
    subjectId: "math",
    title: "Calcul de périmètres et d’aires",
    lang: "fr",
    objectives: [
      "Calculer le périmètre des figures usuelles et du cercle",
      "Calculer l’aire des figures usuelles et du disque",
      "Calculer l’aire d’une figure composée"
    ],
    lesson: [
      {
        type: "p",
        text: "Le grand-père de Belaid a un jardin près de Sidi Bennour. Il veut l’entourer d’une clôture, puis semer du gazon partout. Pour la clôture, il lui faut le périmètre ; pour le gazon, il lui faut l’aire."
      },
      {
        type: "h",
        text: "Périmètre et aire : deux idées différentes"
      },
      {
        type: "p",
        text: "Le périmètre est la longueur du tour de la figure. Il se mesure en mètres ou en centimètres. L’aire est la mesure de la surface à l’intérieur. Elle se mesure en m² ou en cm²."
      },
      {
        type: "h",
        text: "Les périmètres"
      },
      {
        type: "rule",
        text: "Carré : côté × 4. Rectangle : (longueur + largeur) × 2. Cercle : diamètre × 3,14, avec diamètre = 2 × rayon. Pour un autre polygone, on additionne tous les côtés."
      },
      {
        type: "example",
        text: "Le jardin est un rectangle de 12 m sur 8 m. Périmètre : (12 + 8) × 2 = 20 × 2 = 40. Il faut 40 m de clôture. Aire : 12 × 8 = 96. Il faut semer 96 m² de gazon."
      },
      {
        type: "h",
        text: "Les aires"
      },
      {
        type: "rule",
        text: "Carré : côté × côté. Rectangle : longueur × largeur. Triangle : base × hauteur ÷ 2. Parallélogramme : base × hauteur. Losange : grande diagonale × petite diagonale ÷ 2. Trapèze : (grande base + petite base) × hauteur ÷ 2. Disque : rayon × rayon × 3,14."
      },
      {
        type: "p",
        text: "La hauteur est toujours perpendiculaire à la base. Un triangle est la moitié d’un parallélogramme de même base et de même hauteur : voilà pourquoi on divise par 2."
      },
      {
        type: "example",
        text: "Un triangle a une base de 10 cm et une hauteur de 7 cm. Aire : 10 × 7 ÷ 2 = 70 ÷ 2 = 35, donc 35 cm²."
      },
      {
        type: "example",
        text: "Un bassin rond a un rayon de 3 m. Diamètre : 2 × 3 = 6 m. Périmètre : 6 × 3,14 = 18,84 m. Aire : 3 × 3 × 3,14 = 9 × 3,14 = 28,26 m²."
      },
      {
        type: "h",
        text: "Une figure composée : la méthode"
      },
      {
        type: "list",
        items: [
          "1. Je découpe la figure en figures simples.",
          "2. Je calcule l’aire de chaque morceau, avec la même unité.",
          "3. J’additionne les morceaux, ou je soustrais la partie enlevée."
        ]
      },
      {
        type: "example",
        text: "Une cour rectangulaire de 20 m sur 15 m contient un carré de fleurs de 4 m de côté. Aire de la cour : 20 × 15 = 300 m². Aire des fleurs : 4 × 4 = 16 m². Aire libre : 300 − 16 = 284 m²."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Oublier de diviser par 2 pour le triangle, le losange et le trapèze.",
          "Prendre le diamètre à la place du rayon dans l’aire du disque.",
          "Mélanger les unités : 2 m et 50 cm se convertissent avant le calcul."
        ]
      },
      {
        type: "p",
        text: "En résumé : le périmètre est le tour (m), l’aire est la surface (m²). Je choisis la formule, je remplace par les nombres, je calcule, puis j’écris l’unité."
      },
      {
        type: "tip",
        text: "Fais toujours un petit dessin et note les mesures dessus : la bonne formule te sautera aux yeux."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Quel est le périmètre d’un rectangle de 15 m sur 6 m ?",
        answer: 42,
        unit: "m",
        explanation: "Périmètre = (longueur + largeur) × 2 : (15 + 6) × 2 = 21 × 2 = 42 m."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Quelle est l’aire d’un triangle de base 12 cm et de hauteur 9 cm ?",
        answer: 54,
        unit: "cm²",
        explanation: "Aire = base × hauteur ÷ 2 : 12 × 9 ÷ 2 = 108 ÷ 2 = 54 cm²."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Quel est le périmètre d’un cercle de diamètre 10 cm ? (utilise 3,14)",
        answer: 31.4,
        unit: "cm",
        explanation: "Périmètre = diamètre × 3,14 : 10 × 3,14 = 31,4 cm."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Quelle est l’aire d’un disque de rayon 2 m ? (utilise 3,14)",
        choices: [
          "12,56 m²",
          "6,28 m²",
          "25,12 m²",
          "50,24 m²"
        ],
        answer: 0,
        explanation: "Aire = rayon × rayon × 3,14 : 2 × 2 × 3,14 = 12,56 m². On trouve 50,24 si on prend le diamètre à la place du rayon."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Quelle est l’aire d’un trapèze de bases 8 cm et 4 cm et de hauteur 5 cm ?",
        answer: 30,
        unit: "cm²",
        explanation: "Aire = (grande base + petite base) × hauteur ÷ 2 : (8 + 4) × 5 ÷ 2 = 60 ÷ 2 = 30 cm²."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "Vrai ou faux : pour savoir combien de peinture il faut pour un mur, on calcule son périmètre.",
        answer: false,
        explanation: "Faux. La peinture couvre la surface du mur : on a besoin de son aire. Le périmètre servirait, par exemple, à poser une bordure tout autour."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Un losange a des diagonales de 14 cm et 6 cm. Quelle est son aire ?",
        answer: 42,
        unit: "cm²",
        explanation: "Aire = grande diagonale × petite diagonale ÷ 2 : 14 × 6 ÷ 2 = 84 ÷ 2 = 42 cm²."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Un carré a un périmètre de 36 cm. Quelle est son aire ?",
        choices: [
          "36 cm²",
          "72 cm²",
          "81 cm²",
          "144 cm²"
        ],
        answer: 2,
        explanation: "Le côté mesure 36 ÷ 4 = 9 cm. L’aire est donc 9 × 9 = 81 cm²."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Un rectangle a une aire de 60 m² et une longueur de 12 m. Quelle est sa largeur ?",
        answer: 5,
        unit: "m",
        explanation: "Longueur × largeur = 60, donc largeur = 60 ÷ 12 = 5 m."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Un tapis rectangulaire tissé à Taznakht mesure 3 m sur 2 m. On le pose dans une pièce carrée de 5 m de côté. Quelle aire du sol reste visible ?",
        answer: 19,
        unit: "m²",
        explanation: "Aire de la pièce : 5 × 5 = 25 m². Aire du tapis : 3 × 2 = 6 m². Aire visible : 25 − 6 = 19 m²."
      }
    ]
  },
  {
    id: "6AP-math-o7",
    levelId: "6AP",
    subjectId: "math",
    title: "La symétrie axiale",
    lang: "fr",
    objectives: [
      "Reconnaître une figure qui a un axe de symétrie",
      "Construire le symétrique d’un point, d’un segment et d’une figure",
      "Utiliser les propriétés de la symétrie axiale"
    ],
    lesson: [
      {
        type: "p",
        text: "Regarde une porte ancienne de Meknès ou les deux ailes d’un papillon : le côté gauche et le côté droit se répondent comme dans un miroir. Ce miroir, en géométrie, s’appelle un axe de symétrie."
      },
      {
        type: "h",
        text: "L’idée du pliage"
      },
      {
        type: "p",
        text: "Deux figures sont symétriques par rapport à une droite (d) si elles se superposent exactement quand on plie la feuille le long de (d). La droite (d) est l’axe de la symétrie."
      },
      {
        type: "h",
        text: "Le symétrique d’un point"
      },
      {
        type: "rule",
        text: "A’ est le symétrique de A par rapport à la droite (d) quand : la droite (AA’) est perpendiculaire à (d), et l’axe (d) coupe le segment [AA’] en son milieu. Si A est sur l’axe, son symétrique est A lui-même."
      },
      {
        type: "h",
        text: "Construire avec l’équerre et la règle"
      },
      {
        type: "list",
        items: [
          "1. Je place l’équerre sur l’axe et je trace la perpendiculaire qui passe par A.",
          "2. Je mesure la distance de A à l’axe.",
          "3. Je reporte cette distance de l’autre côté de l’axe, sur la perpendiculaire : j’obtiens A’.",
          "4. Pour un segment ou un polygone, je construis le symétrique de chaque sommet, puis je relie les points dans le même ordre."
        ]
      },
      {
        type: "example",
        text: "Le point A est à 3 cm de l’axe. Son symétrique A’ est à 3 cm de l’axe, de l’autre côté. La distance AA’ est donc 3 + 3 = 6 cm."
      },
      {
        type: "example",
        text: "Sur un quadrillage, l’axe est vertical. Le point B est 4 carreaux à gauche de l’axe, sur la ligne 2. Son symétrique B’ est 4 carreaux à droite de l’axe, toujours sur la ligne 2."
      },
      {
        type: "h",
        text: "Les propriétés"
      },
      {
        type: "rule",
        text: "La symétrie axiale conserve les longueurs, les angles, les aires et l’alignement des points. Une figure et son symétrique ont la même forme et la même taille, mais elles sont retournées."
      },
      {
        type: "example",
        text: "Un triangle a des côtés de 3 cm, 4 cm et 5 cm. Son symétrique a les mêmes longueurs de côtés. Son périmètre est donc aussi 3 + 4 + 5 = 12 cm."
      },
      {
        type: "h",
        text: "Les axes de symétrie d’une figure"
      },
      {
        type: "list",
        items: [
          "Triangle isocèle (non équilatéral) : 1 axe. Triangle équilatéral : 3 axes.",
          "Rectangle (non carré) : 2 axes. Losange (non carré) : 2 axes, ses diagonales. Carré : 4 axes.",
          "Cercle : une infinité d’axes, toutes les droites qui passent par le centre."
        ]
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Faire glisser la figure au lieu de la retourner : vérifie en imaginant le pliage.",
          "Oublier la perpendiculaire quand l’axe est penché : utilise toujours l’équerre.",
          "Croire que la diagonale d’un rectangle est un axe de symétrie : si on plie, les coins ne se superposent pas."
        ]
      },
      {
        type: "p",
        text: "En résumé : même distance, de l’autre côté, sur la perpendiculaire à l’axe."
      },
      {
        type: "tip",
        text: "Plie une feuille, perce-la avec la pointe du compas, puis déplie : tu verras deux points symétriques. Essaie, c’est magique !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Combien d’axes de symétrie a un rectangle qui n’est pas un carré ?",
        answer: 2,
        explanation: "Ce sont les deux droites qui passent par les milieux des côtés opposés. Les diagonales ne conviennent pas : le pliage ne superpose pas les deux moitiés."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Combien d’axes de symétrie a un carré ?",
        answer: 4,
        explanation: "Il y a les 2 diagonales et les 2 droites qui passent par les milieux des côtés opposés : 2 + 2 = 4."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Vrai ou faux : la symétrie axiale conserve les longueurs.",
        answer: true,
        explanation: "Vrai. Quand on plie, la figure et son symétrique se superposent : leurs longueurs sont donc égales."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Le point B est à 4 cm de l’axe. Quelle est la distance entre B et son symétrique ?",
        answer: 8,
        unit: "cm",
        explanation: "Le symétrique est aussi à 4 cm de l’axe, de l’autre côté : 4 + 4 = 8 cm."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "La droite qui joint un point et son symétrique est, par rapport à l’axe :",
        choices: [
          "parallèle",
          "perpendiculaire",
          "confondue avec l’axe"
        ],
        answer: 1,
        explanation: "Par définition, la droite (AA’) est perpendiculaire à l’axe, et l’axe passe par le milieu de [AA’]."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Un point C est situé sur l’axe de symétrie. Où est son symétrique ?",
        choices: [
          "Très loin de l’axe",
          "À 1 cm de l’axe",
          "Il n’existe pas",
          "Au même endroit que C"
        ],
        answer: 3,
        explanation: "La distance de C à l’axe est 0. Son symétrique est donc aussi à la distance 0 : c’est le point C lui-même."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Laquelle de ces lettres majuscules simples a un axe de symétrie vertical ?",
        choices: [
          "A",
          "F",
          "P"
        ],
        answer: 0,
        explanation: "En pliant la lettre A le long de la droite verticale qui passe par son sommet, les deux moitiés se superposent. Ce n’est pas le cas de F ni de P."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Un rectangle de 7 cm sur 5 cm a pour symétrique une autre figure. Quelle est l’aire de cette figure ?",
        answer: 35,
        unit: "cm²",
        explanation: "La symétrie conserve les aires. L’aire du rectangle est 7 × 5 = 35 cm², donc celle de son symétrique est aussi 35 cm²."
      },
      {
        id: "q9",
        type: "number",
        prompt: "La distance entre un point M et son symétrique M’ est 13 cm. À quelle distance de l’axe se trouve M ?",
        answer: 6.5,
        unit: "cm",
        explanation: "L’axe passe par le milieu de [MM’], donc la distance est la moitié de 13 : 13 ÷ 2 = 6,5 cm."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Ourida doit construire le symétrique d’un triangle ABC par rapport à une droite (d), avec une règle et une équerre. Écris les étapes qu’elle doit suivre.",
        modelAnswer: "Étape 1 : avec l’équerre, elle trace la perpendiculaire à (d) qui passe par A. Étape 2 : elle mesure la distance de A à (d) et la reporte de l’autre côté, sur cette perpendiculaire ; elle obtient A’. Étape 3 : elle fait de même pour B et pour C et obtient B’ et C’. Étape 4 : elle relie A’, B’ et C’. Étape 5 : elle vérifie que les côtés de A’B’C’ ont les mêmes longueurs que ceux de ABC.",
        points: 2,
        explanation: "On construit une figure symétrique sommet par sommet. Les deux idées indispensables sont la perpendiculaire à l’axe et l’égalité des distances de chaque côté."
      }
    ]
  },
  {
    id: "6AP-math-o8",
    levelId: "6AP",
    subjectId: "math",
    title: "Entiers et décimaux : les quatre opérations",
    lang: "fr",
    objectives: [
      "Choisir et effectuer la bonne opération",
      "Respecter les priorités de calcul",
      "Résoudre un problème à plusieurs étapes"
    ],
    lesson: [
      {
        type: "p",
        text: "Abdeslam prépare une fête à Chefchaouen. Il achète 3 gâteaux à 45,50 DH et 12 jus à 4,25 DH, puis il partage la dépense avec un ami. Un seul problème, et plusieurs opérations à enchaîner !"
      },
      {
        type: "h",
        text: "Quelle opération choisir ?"
      },
      {
        type: "list",
        items: [
          "Réunir ou ajouter : addition.",
          "Enlever, comparer ou chercher ce qui manque : soustraction.",
          "Répéter plusieurs fois la même quantité : multiplication.",
          "Partager en parts égales ou chercher combien de fois : division."
        ]
      },
      {
        type: "h",
        text: "Rappel des techniques"
      },
      {
        type: "list",
        items: [
          "Addition et soustraction : j’aligne les virgules.",
          "Multiplication : je calcule sans les virgules, puis je place la virgule en comptant les chiffres décimaux des deux facteurs.",
          "Division : je place la virgule au quotient quand j’abaisse le chiffre des dixièmes."
        ]
      },
      {
        type: "h",
        text: "Les priorités de calcul"
      },
      {
        type: "rule",
        text: "On calcule d’abord ce qui est entre parenthèses. Ensuite, on fait les multiplications et les divisions. Enfin, on fait les additions et les soustractions."
      },
      {
        type: "rule",
        text: "Quand il ne reste que des additions et des soustractions, ou que des multiplications et des divisions, on calcule de gauche à droite."
      },
      {
        type: "example",
        text: "5 + 3 × 2 : la multiplication d’abord, 3 × 2 = 6, puis 5 + 6 = 11. Mais (5 + 3) × 2 : la parenthèse d’abord, 5 + 3 = 8, puis 8 × 2 = 16. Les parenthèses changent le résultat."
      },
      {
        type: "example",
        text: "20 − 8 + 5 : on va de gauche à droite. 20 − 8 = 12, puis 12 + 5 = 17."
      },
      {
        type: "example",
        text: "(7,5 + 2,1) ÷ 4 − 0,9. Parenthèse : 7,5 + 2,1 = 9,6. Division : 9,6 ÷ 4 = 2,4. Soustraction : 2,4 − 0,9 = 1,5."
      },
      {
        type: "h",
        text: "Résoudre un problème à étapes"
      },
      {
        type: "example",
        text: "Revenons à la fête. Gâteaux : 3 × 45,50 = 136,50 DH. Jus : 12 × 4,25 = 51 DH. Total : 136,50 + 51 = 187,50 DH. Chacun paie la moitié : 187,50 ÷ 2 = 93,75 DH. En une seule expression : (3 × 45,50 + 12 × 4,25) ÷ 2 = 93,75."
      },
      {
        type: "h",
        text: "Calculer malin"
      },
      {
        type: "p",
        text: "On peut changer l’ordre dans une addition ou dans une multiplication : 2,5 × 7 × 4 = 2,5 × 4 × 7 = 10 × 7 = 70. On ne peut pas faire cela avec une soustraction ou une division."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Calculer toujours de gauche à droite sans regarder les signes : 20 − 4 × 3 = 20 − 12 = 8, et non 48.",
          "Oublier une étape du problème : relis la question avant d’écrire la phrase réponse.",
          "Ne pas contrôler : fais toujours un ordre de grandeur."
        ]
      },
      {
        type: "p",
        text: "En résumé : parenthèses, puis × et ÷, puis + et −, et de gauche à droite quand les opérations ont la même priorité."
      },
      {
        type: "tip",
        text: "Souligne en couleur l’opération à faire en premier, récris la ligne, puis recommence. Une ligne par étape : c’est clair et rassurant."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule 20 − 4 × 3.",
        answer: 8,
        explanation: "La multiplication est prioritaire : 4 × 3 = 12. Puis 20 − 12 = 8."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule 12,6 ÷ 3.",
        answer: 4.2,
        explanation: "En 12, 4 fois 3. On place la virgule : en 6, 2 fois 3. Résultat : 4,2. Vérification : 4,2 × 3 = 12,6."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Que vaut (7 + 5) × 0,5 ?",
        choices: [
          "9,5",
          "6",
          "12,5",
          "60"
        ],
        answer: 1,
        explanation: "La parenthèse d’abord : 7 + 5 = 12. Puis 12 × 0,5 = 6, car multiplier par 0,5 revient à prendre la moitié."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Dans 18 + 6 ÷ 3 − 2, quelle opération fait-on en premier ?",
        choices: [
          "18 + 6",
          "3 − 2",
          "6 ÷ 3"
        ],
        answer: 2,
        explanation: "Il n’y a pas de parenthèses. La division passe avant l’addition et la soustraction : on commence par 6 ÷ 3."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Calcule 18 + 6 ÷ 3 − 2.",
        answer: 18,
        explanation: "Division : 6 ÷ 3 = 2. Il reste 18 + 2 − 2, et de gauche à droite : 20 − 2 = 18."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "Vrai ou faux : 15 − 5 + 3 = 7.",
        answer: false,
        explanation: "Faux. On calcule de gauche à droite : 15 − 5 = 10, puis 10 + 3 = 13. On trouve 7 si on fait l’addition en premier, ce qui n’est pas permis ici."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Mokhtar partage 45 DH entre ses 4 neveux à parts égales. Combien reçoit chacun ?",
        answer: 11.25,
        unit: "DH",
        explanation: "On partage en parts égales, donc on divise : 45 ÷ 4 = 11,25 DH."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Calcule astucieusement 0,25 × 13 × 4.",
        answer: 13,
        explanation: "On change l’ordre des facteurs : 0,25 × 4 = 1, puis 1 × 13 = 13."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Un cahier coûte 7,50 DH et un stylo 2,25 DH. Souad achète 4 cahiers et 6 stylos. Combien paie-t-elle ?",
        answer: 43.5,
        unit: "DH",
        explanation: "Cahiers : 4 × 7,50 = 30 DH. Stylos : 6 × 2,25 = 13,50 DH. Total : 30 + 13,50 = 43,50 DH."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Un producteur de Zagora a 86 kg de dattes. Il garde 14 kg pour sa famille et met le reste dans des cartons de 4,5 kg. Combien de cartons remplit-il ?",
        answer: 16,
        unit: "cartons",
        explanation: "Masse à emballer : 86 − 14 = 72 kg. Nombre de cartons : 72 ÷ 4,5 = 720 ÷ 45 = 16 cartons."
      }
    ]
  },
  {
    id: "6AP-math-o9",
    levelId: "6AP",
    subjectId: "math",
    title: "Organiser et traiter des données (1)",
    lang: "fr",
    objectives: [
      "Ranger des données dans un tableau d’effectifs",
      "Lire et construire un diagramme en bâtons",
      "Calculer un effectif total et répondre à des questions sur les données"
    ],
    lesson: [
      {
        type: "p",
        text: "Dans une classe de Guelmim, la maîtresse demande à chaque élève son sport préféré. Elle reçoit 30 réponses en désordre. Comment les présenter pour que tout le monde comprenne d’un seul coup d’œil ?"
      },
      {
        type: "h",
        text: "Collecter et ranger les données"
      },
      {
        type: "p",
        text: "On compte combien de fois chaque réponse apparaît. Pour ne rien oublier, on trace un petit bâton à chaque réponse, et on groupe les bâtons par 5."
      },
      {
        type: "rule",
        text: "L’effectif d’une réponse est le nombre de fois où elle apparaît. L’effectif total est la somme de tous les effectifs : c’est le nombre de réponses recueillies."
      },
      {
        type: "example",
        text: "Résultats de l’enquête : football 12, basket 6, natation 5, athlétisme 7. Effectif total : 12 + 6 + 5 + 7 = 30. Il y a bien 30 élèves : aucune réponse n’a été oubliée."
      },
      {
        type: "h",
        text: "Lire un tableau"
      },
      {
        type: "p",
        text: "Une ligne du tableau donne les sports, l’autre ligne donne les effectifs. On lit dans la même colonne : sous « natation », on lit 5, donc 5 élèves préfèrent la natation."
      },
      {
        type: "example",
        text: "Combien d’élèves de plus préfèrent le football au basket ? On compare avec une soustraction : 12 − 6 = 6 élèves de plus. Quelle part de la classe préfère le football ? 12 élèves sur 30, soit 12/30 = 2/5."
      },
      {
        type: "h",
        text: "Le diagramme en bâtons"
      },
      {
        type: "rule",
        text: "Dans un diagramme en bâtons, chaque réponse a un bâton. La hauteur du bâton est proportionnelle à l’effectif. Le bâton le plus haut montre la réponse la plus fréquente."
      },
      {
        type: "list",
        items: [
          "1. Je trace deux axes perpendiculaires : les réponses en bas, les effectifs sur le côté.",
          "2. Je choisis une échelle, par exemple 1 cm pour 2 élèves.",
          "3. Je calcule la hauteur de chaque bâton, puis je le trace à la règle, avec des écarts réguliers.",
          "4. J’écris un titre et le nom de chaque axe."
        ]
      },
      {
        type: "example",
        text: "Avec l’échelle de 1 cm pour 2 élèves : football 12 ÷ 2 = 6 cm ; basket 6 ÷ 2 = 3 cm ; natation 5 ÷ 2 = 2,5 cm ; athlétisme 7 ÷ 2 = 3,5 cm."
      },
      {
        type: "h",
        text: "Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Ne pas lire l’échelle : un bâton de 4 cm peut représenter 4, 8 ou 40 élèves.",
          "Confondre la réponse la plus fréquente (football) et son effectif (12).",
          "Ne pas contrôler l’effectif total : la somme doit être égale au nombre de personnes interrogées."
        ]
      },
      {
        type: "p",
        text: "En résumé : je compte, je range dans un tableau, je vérifie le total, puis je dessine les bâtons en respectant l’échelle."
      },
      {
        type: "tip",
        text: "Fais ta propre enquête à la maison ou en classe : le fruit préféré, le nombre de frères et sœurs… C’est en la faisant que tu comprendras le mieux."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Dans un club, 8 enfants choisissent le dessin, 5 la lecture et 9 le sport. Quel est l’effectif total ?",
        answer: 22,
        unit: "enfants",
        explanation: "L’effectif total est la somme des effectifs : 8 + 5 + 9 = 22 enfants."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Fruits préférés d’un groupe : orange 9, pomme 4, grenade 11, banane 6. Quel fruit est le plus choisi ?",
        choices: [
          "l’orange",
          "la pomme",
          "la grenade",
          "la banane"
        ],
        answer: 2,
        explanation: "On cherche le plus grand effectif : 11. Il correspond à la grenade."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Avec les mêmes données (orange 9, pomme 4, grenade 11, banane 6), combien de personnes ont répondu ?",
        answer: 30,
        unit: "personnes",
        explanation: "On additionne tous les effectifs : 9 + 4 + 11 + 6 = 30 personnes."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Vrai ou faux : dans un diagramme en bâtons, le bâton le plus haut indique l’effectif le plus petit.",
        answer: false,
        explanation: "Faux. La hauteur est proportionnelle à l’effectif : le bâton le plus haut indique l’effectif le plus grand."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Échelle : 1 cm pour 2 élèves. Quelle est la hauteur du bâton qui représente 14 élèves ?",
        answer: 7,
        unit: "cm",
        explanation: "Chaque centimètre représente 2 élèves : 14 ÷ 2 = 7 cm."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Échelle : 1 cm pour 5 livres. Un bâton mesure 6 cm. Combien de livres représente-t-il ?",
        answer: 30,
        unit: "livres",
        explanation: "Chaque centimètre vaut 5 livres : 6 × 5 = 30 livres."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Les notes d’un petit groupe sont : 7, 8, 6, 8, 9, 8, 7. Quel est l’effectif de la note 8 ?",
        choices: [
          "3",
          "8",
          "2",
          "7"
        ],
        answer: 0,
        explanation: "On compte combien de fois 8 apparaît dans la liste : 3 fois. L’effectif de la note 8 est donc 3."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Une classe a 30 élèves : 12 viennent à pied, 10 en bus et les autres en voiture. Combien viennent en voiture ?",
        answer: 8,
        unit: "élèves",
        explanation: "L’effectif total est 30. On enlève les effectifs connus : 30 − 12 − 10 = 8 élèves."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Une bibliothèque de Smara a prêté 24 livres lundi, 18 mardi, 30 mercredi et 15 jeudi. Combien de livres de plus a-t-elle prêtés mercredi que jeudi ?",
        answer: 15,
        unit: "livres",
        explanation: "On compare les deux effectifs avec une soustraction : 30 − 15 = 15 livres de plus."
      },
      {
        id: "q10",
        type: "open",
        prompt: "Chakib a noté le temps qu’il a fait pendant 20 jours : soleil 11 jours, nuages 5 jours, pluie 4 jours. Explique comment construire le diagramme en bâtons avec l’échelle 1 cm pour 2 jours, et donne la hauteur de chaque bâton.",
        modelAnswer: "Je vérifie le total : 11 + 5 + 4 = 20 jours. Je trace deux axes perpendiculaires : le temps qu’il fait en bas, le nombre de jours sur le côté. Je gradue l’axe vertical : 1 cm pour 2 jours. Je calcule les hauteurs : soleil 11 ÷ 2 = 5,5 cm ; nuages 5 ÷ 2 = 2,5 cm ; pluie 4 ÷ 2 = 2 cm. Je trace les bâtons à la règle, puis j’écris un titre et le nom des axes.",
        points: 2,
        explanation: "Pour passer d’un effectif à une hauteur, on divise par 2, car chaque centimètre représente 2 jours. Le titre et le nom des axes sont nécessaires pour que le lecteur comprenne."
      }
    ]
  }
];
