import type { Chapter } from '../types';

export const GEN_D_TC_MATH_5: Chapter[] = [
  {
    id: "TC-math-k17",
    levelId: "TC",
    subjectId: "math",
    title: "Paramètres de position : mode, médiane et moyenne",
    lang: "fr",
    objectives: [
      "Calculer et interpréter le mode, la médiane et la moyenne d’une série statistique.",
      "Traiter le cas d’un tableau d’effectifs et celui d’un regroupement en classes.",
      "Choisir le paramètre le plus adapté à une situation."
    ],
    lesson: [
      {
        type: "h",
        text: "Pour commencer"
      },
      {
        type: "p",
        text: "Dans une petite entreprise de Nador, les cinq salaires mensuels sont, en dirhams : 3000, 3200, 3400, 3600 et 16800. Le patron annonce : « Ici, le salaire moyen est de 6000 DH. » C’est exact. Pourtant, quatre employés sur cinq gagnent beaucoup moins. La moyenne suffit-elle à résumer une série ? Il faut connaître d’autres paramètres de position."
      },
      {
        type: "h",
        text: "1. Vocabulaire et notations"
      },
      {
        type: "p",
        text: "Une série statistique donne les valeurs x₁, x₂, …, xₚ d’un caractère avec leurs effectifs n₁, n₂, …, nₚ. L’effectif total est N = n₁ + n₂ + … + nₚ. La fréquence de xᵢ est fᵢ = nᵢ/N. L’effectif cumulé croissant d’une valeur est le nombre d’individus dont la valeur est inférieure ou égale à celle-ci."
      },
      {
        type: "h",
        text: "2. Le mode"
      },
      {
        type: "rule",
        text: "Le mode est la valeur du caractère qui a le plus grand effectif. Pour une série en classes de même amplitude, la classe modale est celle qui a le plus grand effectif. Une série peut avoir plusieurs modes."
      },
      {
        type: "h",
        text: "3. La médiane"
      },
      {
        type: "rule",
        text: "La médiane est la plus petite valeur du caractère dont l’effectif cumulé croissant est supérieur ou égal à N/2. Au moins la moitié des individus ont une valeur inférieure ou égale à la médiane, et au moins la moitié ont une valeur supérieure ou égale."
      },
      {
        type: "p",
        text: "Dans une liste rangée dans l’ordre croissant, si N est impair, la médiane est la valeur de rang (N + 1)/2. Si N est pair et si les deux valeurs centrales sont différentes, certains manuels prennent leur demi-somme : suis la convention de ton professeur."
      },
      {
        type: "h",
        text: "4. La moyenne"
      },
      {
        type: "rule",
        text: "Moyenne : m = (n₁x₁ + n₂x₂ + … + nₚxₚ)/N. Pour une série en classes, on remplace chaque classe [a ; b[ par son centre c = (a + b)/2."
      },
      {
        type: "rule",
        text: "Propriétés : si l’on ajoute b à toutes les valeurs, la moyenne augmente de b. Si l’on multiplie toutes les valeurs par a, la moyenne est multipliée par a. Pour deux groupes d’effectifs N₁ et N₂ et de moyennes m₁ et m₂, la moyenne de l’ensemble est (N₁m₁ + N₂m₂)/(N₁ + N₂)."
      },
      {
        type: "h",
        text: "5. Méthode"
      },
      {
        type: "list",
        items: [
          "1. Ranger les valeurs dans l’ordre croissant et calculer N.",
          "2. Mode : chercher le plus grand effectif, puis lire la valeur correspondante.",
          "3. Médiane : calculer les effectifs cumulés et N/2, puis s’arrêter à la première valeur dont le cumul atteint N/2.",
          "4. Moyenne : ajouter une ligne nᵢxᵢ, faire la somme, diviser par N.",
          "5. Contrôler : la moyenne et la médiane sont comprises entre la plus petite et la plus grande valeur."
        ]
      },
      {
        type: "h",
        text: "6. Exemples résolus"
      },
      {
        type: "example",
        text: "Liste : 3 ; 7 ; 5 ; 3 ; 9 ; 3 ; 5. On range : 3 ; 3 ; 3 ; 5 ; 5 ; 7 ; 9, donc N = 7. Mode : 3 (il apparaît 3 fois). Médiane : rang (7 + 1)/2 = 4, c’est 5. Moyenne : (3 + 3 + 3 + 5 + 5 + 7 + 9)/7 = 35/7 = 5."
      },
      {
        type: "example",
        text: "Tableau de notes : 8 (effectif 3), 10 (6), 12 (5), 14 (4), 16 (2). N = 20. Mode : 10. Effectifs cumulés : 3 ; 9 ; 14 ; 18 ; 20. N/2 = 10 : le cumul passe de 9 à 14, donc la médiane est 12. Moyenne : (3×8 + 6×10 + 5×12 + 4×14 + 2×16)/20 = (24 + 60 + 60 + 56 + 32)/20 = 232/20 = 11,6."
      },
      {
        type: "example",
        text: "Durée du trajet vers le lycée, en minutes : [0 ; 10[ (6 élèves), [10 ; 20[ (10), [20 ; 30[ (16), [30 ; 40[ (8). N = 40. Classe modale : [20 ; 30[. Centres : 5 ; 15 ; 25 ; 35. Moyenne : (6×5 + 10×15 + 16×25 + 8×35)/40 = (30 + 150 + 400 + 280)/40 = 860/40 = 21,5 min. Cumuls : 6 ; 16 ; 32 ; 40 et N/2 = 20, donc la classe médiane est [20 ; 30[."
      },
      {
        type: "example",
        text: "Estimer la médiane dans la classe [20 ; 30[ par interpolation : il manque 20 − 16 = 4 élèves sur les 16 de la classe, dont l’amplitude est 10. Médiane ≈ 20 + 10 × 4/16 = 22,5 min. On suppose ici que les élèves sont répartis régulièrement dans la classe."
      },
      {
        type: "example",
        text: "Retour aux salaires : moyenne = (3000 + 3200 + 3400 + 3600 + 16800)/5 = 30000/5 = 6000 DH ; médiane = 3400 DH. La valeur extrême 16800 tire la moyenne vers le haut, mais ne change pas la médiane. Ici, la médiane décrit mieux la situation des employés."
      },
      {
        type: "h",
        text: "7. Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Donner l’effectif au lieu de la valeur : dans le tableau des notes, le mode est 10, pas 6.",
          "Chercher la médiane sans ranger les valeurs.",
          "Diviser par le nombre de valeurs différentes (5) au lieu de l’effectif total (20).",
          "Faire la moyenne de deux moyennes sans tenir compte des effectifs des groupes."
        ]
      },
      {
        type: "rule",
        text: "À retenir : le mode est la valeur la plus fréquente, la médiane partage la population en deux, la moyenne répartit également le total. La moyenne est sensible aux valeurs extrêmes, la médiane l’est peu."
      },
      {
        type: "tip",
        text: "Prends l’habitude de calculer les trois paramètres puis d’écrire une phrase d’interprétation. C’est elle qui montre que tu as compris."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule la moyenne de la série : 4 ; 8 ; 6 ; 4 ; 13.",
        answer: 7,
        explanation: "Somme : 4 + 8 + 6 + 4 + 13 = 35. On divise par N = 5 : 35/5 = 7."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule la médiane de la série : 4 ; 8 ; 6 ; 4 ; 13.",
        answer: 6,
        explanation: "On range : 4 ; 4 ; 6 ; 8 ; 13. N = 5 est impair, la médiane est la valeur de rang (5 + 1)/2 = 3, soit 6."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Nombre d’enfants par famille : 0 (2 familles), 1 (8), 2 (9), 3 (7), 4 (4). Quel est le mode ?",
        choices: [
          "9",
          "4",
          "2",
          "30"
        ],
        answer: 2,
        explanation: "Le plus grand effectif est 9 ; il correspond à la valeur 2. Le mode est donc 2 enfants, et non 9."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Avec la même série (0 : 2 ; 1 : 8 ; 2 : 9 ; 3 : 7 ; 4 : 4), calcule le nombre moyen d’enfants.",
        answer: 2.1,
        tolerance: 0.01,
        unit: "enfants",
        explanation: "N = 2 + 8 + 9 + 7 + 4 = 30. Total : 0×2 + 1×8 + 2×9 + 3×7 + 4×4 = 0 + 8 + 18 + 21 + 16 = 63. Moyenne : 63/30 = 2,1."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Toujours pour cette série, quelle est la médiane ?",
        answer: 2,
        explanation: "Cumuls : 2 ; 10 ; 19 ; 26 ; 30. N/2 = 15. Le premier cumul supérieur ou égal à 15 est 19, obtenu pour la valeur 2."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "Si l’on remplace la plus grande valeur d’une série de 9 valeurs distinctes par une valeur encore plus grande, la médiane change.",
        answer: false,
        explanation: "La médiane est la 5e valeur de la liste rangée. Augmenter la 9e valeur ne modifie pas la 5e. En revanche, la moyenne augmente."
      },
      {
        id: "q7",
        type: "number",
        prompt: "La classe A (20 élèves) a 11 de moyenne, la classe B (30 élèves) a 13. Quelle est la moyenne des 50 élèves ?",
        answer: 12.2,
        tolerance: 0.01,
        explanation: "Total des points : 20×11 + 30×13 = 220 + 390 = 610. Moyenne : 610/50 = 12,2. Ce n’est pas 12, car la classe B est plus nombreuse."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Ourida a obtenu 10, 14 et 11. Quelle note doit-elle avoir au quatrième contrôle pour atteindre exactement 12 de moyenne (coefficients égaux) ?",
        answer: 13,
        explanation: "Il faut un total de 4 × 12 = 48. Elle a déjà 10 + 14 + 11 = 35. Il manque 48 − 35 = 13."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Un professeur ajoute 1,5 point à toutes les copies. La moyenne était 11,6. Quelle est la nouvelle moyenne ?",
        answer: 13.1,
        tolerance: 0.01,
        explanation: "Ajouter la même valeur à toutes les données augmente la moyenne de cette valeur : 11,6 + 1,5 = 13,1."
      },
      {
        id: "q10",
        type: "qcm",
        prompt: "Dans une série en classes, l’effectif de la classe [40 ; 60[ est 12. Quelle contribution ajoute-t-elle au total servant à calculer la moyenne ?",
        choices: [
          "12 × 40",
          "12 × 50",
          "12 × 60",
          "12 × 20"
        ],
        answer: 1,
        explanation: "On utilise le centre de la classe : (40 + 60)/2 = 50. La contribution est donc 12 × 50 = 600."
      },
      {
        id: "q11",
        type: "open",
        prompt: "Masse (en kg) de 50 caisses de tomates : [10 ; 12[ : 8 ; [12 ; 14[ : 14 ; [14 ; 16[ : 20 ; [16 ; 18[ : 8. Détermine la classe modale, la moyenne, la classe médiane, puis interprète.",
        modelAnswer: "Classe modale : [14 ; 16[, d’effectif 20. Centres : 11 ; 13 ; 15 ; 17. Moyenne : (8×11 + 14×13 + 20×15 + 8×17)/50 = (88 + 182 + 300 + 136)/50 = 706/50 = 14,12 kg. Cumuls : 8 ; 22 ; 42 ; 50 et N/2 = 25, donc la classe médiane est [14 ; 16[. Une caisse pèse en moyenne environ 14,1 kg, et au moins la moitié des caisses pèsent moins de 16 kg.",
        explanation: "Les étapes attendues sont : lecture du plus grand effectif, calcul des centres, ligne des produits, division par 50, puis cumuls comparés à 25. L’interprétation doit mentionner l’unité."
      }
    ]
  },
  {
    id: "TC-math-k18",
    levelId: "TC",
    subjectId: "math",
    title: "Paramètres de dispersion : écart moyen, variance et écart-type",
    lang: "fr",
    objectives: [
      "Calculer l’écart moyen, la variance et l’écart-type d’une série.",
      "Utiliser la formule simplifiée de la variance.",
      "Comparer la régularité de deux séries."
    ],
    lesson: [
      {
        type: "h",
        text: "Pour commencer"
      },
      {
        type: "p",
        text: "Massine et Hanae ont tous les deux 10 de moyenne après cinq contrôles. Massine a eu 8 ; 9 ; 10 ; 11 ; 12. Hanae a eu 2 ; 6 ; 10 ; 14 ; 18. Même moyenne, même médiane, et pourtant deux profils très différents. Pour mesurer cette différence, il faut des paramètres de dispersion."
      },
      {
        type: "h",
        text: "1. L’idée : mesurer la distance à la moyenne"
      },
      {
        type: "p",
        text: "Un paramètre de position indique autour de quoi les valeurs se placent. Un paramètre de dispersion indique si elles sont serrées ou éloignées. Le plus simple est l’étendue : plus grande valeur − plus petite valeur. Mais elle n’utilise que deux données. On préfère donc tenir compte de tous les écarts xᵢ − m."
      },
      {
        type: "p",
        text: "La somme des écarts nᵢ(xᵢ − m) est toujours nulle : les écarts positifs compensent les négatifs. Pour éviter cette compensation, on prend la valeur absolue (écart moyen) ou le carré (variance)."
      },
      {
        type: "h",
        text: "2. L’écart moyen"
      },
      {
        type: "rule",
        text: "Écart moyen : e = (n₁|x₁ − m| + n₂|x₂ − m| + … + nₚ|xₚ − m|)/N, où m est la moyenne et N l’effectif total."
      },
      {
        type: "h",
        text: "3. La variance et l’écart-type"
      },
      {
        type: "rule",
        text: "Variance : V = (n₁(x₁ − m)² + n₂(x₂ − m)² + … + nₚ(xₚ − m)²)/N. Écart-type : σ = √V."
      },
      {
        type: "rule",
        text: "Formule simplifiée : V = (n₁x₁² + n₂x₂² + … + nₚxₚ²)/N − m², c’est-à-dire « moyenne des carrés moins carré de la moyenne »."
      },
      {
        type: "p",
        text: "La variance s’exprime dans l’unité au carré (par exemple des kg²). L’écart-type a la même unité que les données : c’est lui qu’on interprète. Plus σ est petit, plus la série est homogène, ou régulière. On a toujours V ≥ 0, et V = 0 seulement si toutes les valeurs sont égales."
      },
      {
        type: "p",
        text: "Effet d’une transformation : si l’on ajoute b à toutes les valeurs, V et σ ne changent pas. Si l’on multiplie toutes les valeurs par a, V est multipliée par a² et σ par |a|."
      },
      {
        type: "h",
        text: "4. Méthode"
      },
      {
        type: "list",
        items: [
          "1. Calculer N et la moyenne m.",
          "2. Pour l’écart moyen : ajouter une ligne nᵢ|xᵢ − m|, faire la somme, diviser par N.",
          "3. Pour la variance : ajouter une ligne nᵢxᵢ², faire la somme, diviser par N, puis soustraire m².",
          "4. Prendre la racine carrée pour obtenir σ.",
          "5. Interpréter avec l’unité, ou comparer deux séries de moyennes proches."
        ]
      },
      {
        type: "h",
        text: "5. Exemples résolus"
      },
      {
        type: "example",
        text: "Massine : m = 10. Écarts absolus : 2 ; 1 ; 0 ; 1 ; 2, donc e = 6/5 = 1,2. Carrés : 4 ; 1 ; 0 ; 1 ; 4, donc V = 10/5 = 2 et σ = √2 ≈ 1,41."
      },
      {
        type: "example",
        text: "Hanae : m = 10. Écarts absolus : 8 ; 4 ; 0 ; 4 ; 8, donc e = 24/5 = 4,8. Carrés : 64 ; 16 ; 0 ; 16 ; 64, donc V = 160/5 = 32 et σ = √32 ≈ 5,66. L’écart-type de Hanae est quatre fois celui de Massine : ses résultats sont bien plus dispersés."
      },
      {
        type: "example",
        text: "Tableau : valeurs 2 (effectif 1), 4 (3), 6 (4), 8 (2). N = 10, m = (2 + 12 + 24 + 16)/10 = 5,4. Somme des nᵢxᵢ² : 1×4 + 3×16 + 4×36 + 2×64 = 4 + 48 + 144 + 128 = 324. V = 324/10 − 5,4² = 32,4 − 29,16 = 3,24. σ = √3,24 = 1,8."
      },
      {
        type: "example",
        text: "Écart moyen du même tableau : 1×|2 − 5,4| + 3×|4 − 5,4| + 4×|6 − 5,4| + 2×|8 − 5,4| = 3,4 + 4,2 + 2,4 + 5,2 = 15,2. Donc e = 15,2/10 = 1,52. On remarque que e ≤ σ, ce qui est toujours vrai."
      },
      {
        type: "example",
        text: "Série en classes : [0 ; 10[ (6), [10 ; 20[ (10), [20 ; 30[ (16), [30 ; 40[ (8). Centres 5 ; 15 ; 25 ; 35, N = 40, m = 21,5. Somme des nᵢcᵢ² : 6×25 + 10×225 + 16×625 + 8×1225 = 150 + 2250 + 10000 + 9800 = 22200. V = 22200/40 − 21,5² = 555 − 462,25 = 92,75. σ ≈ 9,63."
      },
      {
        type: "h",
        text: "6. Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Oublier les effectifs dans la somme des carrés.",
          "Écrire (nᵢxᵢ)² au lieu de nᵢxᵢ² : seul xᵢ est au carré.",
          "Arrondir m trop tôt : garde la valeur exacte ou une fraction.",
          "Trouver une variance négative : c’est impossible, il faut reprendre le calcul.",
          "Donner V comme réponse alors qu’on demande σ."
        ]
      },
      {
        type: "rule",
        text: "À retenir : e = moyenne des |xᵢ − m| ; V = moyenne des carrés − carré de la moyenne ; σ = √V. À moyennes proches, la série la plus régulière est celle qui a le plus petit écart-type."
      },
      {
        type: "tip",
        text: "Dispose toujours tes calculs en tableau avec les colonnes xᵢ, nᵢ, nᵢxᵢ, nᵢxᵢ². Tu gagnes du temps et tu repères vite une erreur."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Calcule l’écart moyen de la série : 3 ; 5 ; 7 ; 9 ; 11.",
        answer: 2.4,
        tolerance: 0.01,
        explanation: "m = 35/5 = 7. Écarts absolus : 4 ; 2 ; 0 ; 2 ; 4, de somme 12. e = 12/5 = 2,4."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Calcule la variance de la série : 3 ; 5 ; 7 ; 9 ; 11.",
        answer: 8,
        explanation: "m = 7. Carrés des écarts : 16 ; 4 ; 0 ; 4 ; 16, de somme 40. V = 40/5 = 8."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Donne l’écart-type de la série 3 ; 5 ; 7 ; 9 ; 11, arrondi au centième.",
        answer: 2.83,
        tolerance: 0.01,
        explanation: "σ = √V = √8 = 2√2 ≈ 2,83."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "La variance d’une série est 49. Quel est son écart-type ?",
        choices: [
          "24,5",
          "7",
          "2401"
        ],
        answer: 1,
        explanation: "σ = √V = √49 = 7. L’écart-type est toujours positif."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Une série a pour moyenne 12 et la moyenne des carrés de ses valeurs est 153. Calcule sa variance.",
        answer: 9,
        explanation: "V = moyenne des carrés − carré de la moyenne = 153 − 12² = 153 − 144 = 9. On en déduit σ = 3."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "La variance d’une série peut être négative.",
        answer: false,
        explanation: "C’est une moyenne de carrés, donc un nombre positif ou nul. Un résultat négatif signale une erreur de calcul."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "On ajoute 2 points à toutes les notes d’une classe. L’écart-type…",
        choices: [
          "augmente de 2",
          "est multiplié par 2",
          "ne change pas",
          "est multiplié par 4"
        ],
        answer: 2,
        explanation: "Toutes les notes et la moyenne augmentent de 2, donc les écarts xᵢ − m restent identiques, ainsi que V et σ."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Les longueurs d’une série sont exprimées en mètres, avec σ = 0,35 m. Quel est l’écart-type, en centimètres ?",
        answer: 35,
        unit: "cm",
        explanation: "Passer des mètres aux centimètres revient à multiplier par 100. L’écart-type est multiplié par |100| : 0,35 × 100 = 35 cm."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Valeurs : 1 (effectif 2), 3 (effectif 5), 5 (effectif 3). Calcule la variance.",
        answer: 1.96,
        tolerance: 0.001,
        explanation: "N = 10 ; m = (2 + 15 + 15)/10 = 3,2. Somme des nᵢxᵢ² : 2×1 + 5×9 + 3×25 = 2 + 45 + 75 = 122. V = 12,2 − 3,2² = 12,2 − 10,24 = 1,96."
      },
      {
        id: "q10",
        type: "tf",
        prompt: "Deux séries qui ont la même moyenne ont forcément le même écart-type.",
        answer: false,
        explanation: "Massine et Hanae ont tous deux 10 de moyenne, mais σ ≈ 1,41 pour l’un et σ ≈ 5,66 pour l’autre."
      },
      {
        id: "q11",
        type: "open",
        prompt: "Deux machines remplissent des bouteilles d’huile d’olive (en mL). Sur 10 bouteilles, machine A : 498 (2), 500 (6), 502 (2) ; machine B : 495 (3), 500 (4), 505 (3). Calcule la moyenne et l’écart-type de chaque machine, puis dis laquelle choisir.",
        modelAnswer: "Machine A : m = (2×498 + 6×500 + 2×502)/10 = 5000/10 = 500 mL. V = (2×4 + 6×0 + 2×4)/10 = 16/10 = 1,6, donc σ ≈ 1,26 mL. Machine B : m = (3×495 + 4×500 + 3×505)/10 = 5000/10 = 500 mL. V = (3×25 + 4×0 + 3×25)/10 = 150/10 = 15, donc σ ≈ 3,87 mL. Les moyennes sont égales, mais la machine A est plus régulière, car son écart-type est plus petit : on la choisit.",
        explanation: "On compare d’abord les moyennes (égales), puis les écarts-types. Ici, le calcul direct avec les écarts est plus simple que la formule simplifiée, car les écarts à 500 sont de petits entiers."
      }
    ]
  },
  {
    id: "TC-math-k19",
    levelId: "TC",
    subjectId: "math",
    title: "Représentation graphique des fonctions sinus et cosinus",
    lang: "fr",
    objectives: [
      "Connaître la périodicité, la parité et les variations de sin et cos.",
      "Tracer les deux courbes sur [−π ; π], puis sur ℝ.",
      "Lire graphiquement des valeurs, des signes et des nombres de solutions."
    ],
    lesson: [
      {
        type: "h",
        text: "Pour commencer"
      },
      {
        type: "p",
        text: "À Essaouira, le niveau de la mer monte et descend, puis recommence, de façon presque régulière. Si l’on note sa hauteur heure par heure, les points dessinent une vague. Les courbes des fonctions sinus et cosinus sont le modèle mathématique de ces phénomènes qui se répètent."
      },
      {
        type: "h",
        text: "1. Du cercle à la courbe"
      },
      {
        type: "p",
        text: "À tout réel x, on associe un point M du cercle trigonométrique. Son abscisse est cos x et son ordonnée est sin x. Quand x augmente, M tourne dans le sens direct. Si l’on reporte x en abscisse et sin x en ordonnée dans un autre repère, on obtient la courbe de la fonction sinus."
      },
      {
        type: "rule",
        text: "Les fonctions sin et cos sont définies sur ℝ et, pour tout réel x : −1 ≤ sin x ≤ 1 et −1 ≤ cos x ≤ 1. Leurs courbes restent entre les droites d’équations y = −1 et y = 1."
      },
      {
        type: "h",
        text: "2. Périodicité et parité"
      },
      {
        type: "rule",
        text: "Pour tout réel x : sin(x + 2π) = sin x et cos(x + 2π) = cos x. Les deux fonctions sont périodiques de période 2π : on trace la courbe sur un intervalle de longueur 2π, puis on la reproduit par des translations de vecteur 2kπ i (k ∈ ℤ), où i est le vecteur unitaire de l’axe des abscisses."
      },
      {
        type: "rule",
        text: "sin(−x) = −sin x : la fonction sinus est impaire, sa courbe est symétrique par rapport à l’origine. cos(−x) = cos x : la fonction cosinus est paire, sa courbe est symétrique par rapport à l’axe des ordonnées."
      },
      {
        type: "h",
        text: "3. Variations sur [−π ; π]"
      },
      {
        type: "list",
        items: [
          "sin : décroissante sur [−π ; −π/2] (de 0 à −1), croissante sur [−π/2 ; π/2] (de −1 à 1), décroissante sur [π/2 ; π] (de 1 à 0).",
          "cos : croissante sur [−π ; 0] (de −1 à 1), décroissante sur [0 ; π] (de 1 à −1)."
        ]
      },
      {
        type: "h",
        text: "4. Tableau de valeurs à connaître"
      },
      {
        type: "list",
        items: [
          "x = 0 : sin x = 0 ; cos x = 1.",
          "x = π/6 : sin x = 1/2 ; cos x = √3/2 ≈ 0,87.",
          "x = π/4 : sin x = cos x = √2/2 ≈ 0,71.",
          "x = π/3 : sin x = √3/2 ≈ 0,87 ; cos x = 1/2.",
          "x = π/2 : sin x = 1 ; cos x = 0.",
          "x = π : sin x = 0 ; cos x = −1."
        ]
      },
      {
        type: "h",
        text: "5. Méthode de tracé"
      },
      {
        type: "list",
        items: [
          "1. Graduer l’axe des abscisses en π/6 ou en π/4 (π ≈ 3,14) et l’axe des ordonnées de −1 à 1.",
          "2. Placer les points du tableau sur [0 ; π].",
          "3. Compléter sur [−π ; 0] grâce à la parité.",
          "4. Relier par une courbe lisse, arrondie aux sommets, sans pointes.",
          "5. Reproduire tous les 2π."
        ]
      },
      {
        type: "rule",
        text: "Lien entre les courbes : cos x = sin(x + π/2). La courbe de cos s’obtient en translatant celle de sin de π/2 vers la gauche, c’est-à-dire selon le vecteur −(π/2) i."
      },
      {
        type: "h",
        text: "6. Exemples résolus"
      },
      {
        type: "example",
        text: "Calculer cos(25π/3). On retire un multiple de 2π : 25π/3 = 24π/3 + π/3 = 8π + π/3 = 4 × 2π + π/3. Par périodicité, cos(25π/3) = cos(π/3) = 1/2."
      },
      {
        type: "example",
        text: "Calculer sin(−13π/6). La fonction sinus est impaire : sin(−13π/6) = −sin(13π/6). Or 13π/6 = 2π + π/6, donc sin(13π/6) = sin(π/6) = 1/2. Conclusion : sin(−13π/6) = −1/2."
      },
      {
        type: "example",
        text: "Combien de solutions l’équation sin x = 0,5 a-t-elle sur [0 ; 4π] ? On trace la droite y = 0,5. Elle coupe la courbe deux fois sur [0 ; 2π] (en π/6 et 5π/6), puis deux fois sur [2π ; 4π] (en 13π/6 et 17π/6). Il y a donc 4 solutions."
      },
      {
        type: "example",
        text: "Encadrer f(x) = 2 sin x + 1. Comme −1 ≤ sin x ≤ 1, on a −2 ≤ 2 sin x ≤ 2, puis −1 ≤ f(x) ≤ 3. Le maximum 3 est atteint en x = π/2 + 2kπ, le minimum −1 en x = −π/2 + 2kπ."
      },
      {
        type: "example",
        text: "Comparer cos 1 et cos 2 sans calculatrice (radians). On a 0 < 1 < 2 < π et cos est décroissante sur [0 ; π]. L’ordre est donc inversé : cos 1 > cos 2. De plus, 2 > π/2, donc cos 2 est négatif alors que cos 1 est positif."
      },
      {
        type: "h",
        text: "7. Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Laisser la calculatrice en degrés : sur ces courbes, x est en radians.",
          "Relier les points par des segments : la courbe est arrondie.",
          "Écrire que sin est croissante sur [0 ; π] : elle ne l’est que sur [0 ; π/2].",
          "Confondre les points de départ : en 0, sin vaut 0 et cos vaut 1."
        ]
      },
      {
        type: "rule",
        text: "À retenir : domaine ℝ, valeurs dans [−1 ; 1], période 2π ; sin impaire, cos paire ; cos x = sin(x + π/2)."
      },
      {
        type: "tip",
        text: "Trace une fois les deux courbes à la main, avec deux couleurs. Après ce tracé soigné, tu les retrouveras de mémoire pour résoudre équations et inéquations."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "La période de la fonction sinus est…",
        choices: [
          "π",
          "2π",
          "π/2",
          "1"
        ],
        answer: 1,
        explanation: "Un tour complet du cercle mesure 2π : sin(x + 2π) = sin x, et 2π est la plus petite période positive."
      },
      {
        id: "q2",
        type: "tf",
        prompt: "La courbe de la fonction cosinus est symétrique par rapport à l’axe des ordonnées.",
        answer: true,
        explanation: "cos(−x) = cos x : la fonction est paire, d’où cette symétrie."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Calcule cos(25π/3).",
        answer: 0.5,
        tolerance: 0.001,
        explanation: "25π/3 = 8π + π/3 et 8π = 4 × 2π. Donc cos(25π/3) = cos(π/3) = 1/2 = 0,5."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Calcule sin(7π/2).",
        answer: -1,
        explanation: "7π/2 = 2π + 3π/2, donc sin(7π/2) = sin(3π/2) = −1."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Sur quel intervalle la fonction sinus est-elle croissante ?",
        choices: [
          "[0 ; π]",
          "[π/2 ; π]",
          "[−π/2 ; π/2]"
        ],
        answer: 2,
        explanation: "Sur [−π/2 ; π/2], l’ordonnée du point du cercle passe de −1 à 1. Sur [0 ; π], elle monte puis redescend."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel est le maximum de f(x) = 3 cos x − 1 sur ℝ ?",
        answer: 2,
        explanation: "Le maximum de cos x est 1, donc celui de f est 3 × 1 − 1 = 2, atteint en x = 2kπ."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Combien de fois la courbe de sin coupe-t-elle l’axe des abscisses sur [0 ; 3π], bornes comprises ?",
        answer: 4,
        unit: "points",
        explanation: "sin x = 0 pour x = kπ. Sur [0 ; 3π], on trouve 0, π, 2π et 3π : 4 points."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Pour tracer la courbe de cos à partir de celle de sin, on effectue une translation de…",
        choices: [
          "π/2 vers la gauche",
          "π/2 vers la droite",
          "π vers la gauche"
        ],
        answer: 0,
        explanation: "cos x = sin(x + π/2) : la valeur prise par sin en x + π/2 est prise par cos en x, plus tôt de π/2. La courbe glisse donc vers la gauche."
      },
      {
        id: "q9",
        type: "tf",
        prompt: "sin 1 < sin 1,5 (en radians).",
        answer: true,
        explanation: "1 et 1,5 appartiennent à [0 ; π/2], car π/2 ≈ 1,57. Sur cet intervalle, sin est croissante : l’ordre est conservé."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Combien de solutions l’équation cos x = 1 a-t-elle sur [0 ; 4π] ?",
        answer: 3,
        unit: "solutions",
        explanation: "cos x = 1 pour x = 2kπ. Sur [0 ; 4π], on trouve 0, 2π et 4π."
      },
      {
        id: "q11",
        type: "open",
        prompt: "Soit g(x) = 1 − 2 cos x sur [0 ; 2π]. a) Encadre g(x). b) Donne ses variations. c) Pour quelles valeurs de x a-t-on g(x) = 3 ?",
        modelAnswer: "a) −1 ≤ cos x ≤ 1, donc −2 ≤ −2 cos x ≤ 2, puis −1 ≤ g(x) ≤ 3. b) cos est décroissante sur [0 ; π] et croissante sur [π ; 2π]. En multipliant par −2, qui est négatif, le sens s’inverse : g est croissante sur [0 ; π], de −1 à 3, puis décroissante sur [π ; 2π], de 3 à −1. c) g(x) = 3 ⇔ cos x = −1 ⇔ x = π sur [0 ; 2π].",
        explanation: "Le point délicat est l’inversion du sens des inégalités et des variations quand on multiplie par un nombre négatif."
      }
    ]
  },
  {
    id: "TC-math-o5",
    levelId: "TC",
    subjectId: "math",
    title: "Équations trigonométriques fondamentales",
    lang: "fr",
    objectives: [
      "Résoudre dans ℝ les équations cos x = a, sin x = a et tan x = a.",
      "Sélectionner les solutions appartenant à un intervalle.",
      "Ramener une équation plus complexe à une équation fondamentale."
    ],
    lesson: [
      {
        type: "h",
        text: "Pour commencer"
      },
      {
        type: "p",
        text: "Une grande roue de foire tourne à Meknès. La hauteur d’une nacelle dépend du sinus de l’angle parcouru. À quels moments la nacelle se trouve-t-elle à mi-hauteur entre le centre et le sommet ? Une fois en montant, une fois en descendant, et cela recommence à chaque tour. Voilà pourquoi une équation trigonométrique a souvent une infinité de solutions."
      },
      {
        type: "h",
        text: "1. L’équation cos x = a"
      },
      {
        type: "p",
        text: "On cherche les points du cercle trigonométrique d’abscisse a. Si a < −1 ou a > 1, il n’y en a pas. Si −1 < a < 1, il y en a deux, symétriques par rapport à l’axe des abscisses."
      },
      {
        type: "rule",
        text: "cos x = cos α ⇔ x = α + 2kπ ou x = −α + 2kπ, avec k ∈ ℤ."
      },
      {
        type: "p",
        text: "Cas particuliers : cos x = 1 ⇔ x = 2kπ ; cos x = −1 ⇔ x = π + 2kπ ; cos x = 0 ⇔ x = π/2 + kπ."
      },
      {
        type: "h",
        text: "2. L’équation sin x = a"
      },
      {
        type: "p",
        text: "On cherche les points d’ordonnée a. Si −1 < a < 1, il y en a deux, symétriques par rapport à l’axe des ordonnées."
      },
      {
        type: "rule",
        text: "sin x = sin α ⇔ x = α + 2kπ ou x = π − α + 2kπ, avec k ∈ ℤ."
      },
      {
        type: "p",
        text: "Cas particuliers : sin x = 1 ⇔ x = π/2 + 2kπ ; sin x = −1 ⇔ x = −π/2 + 2kπ ; sin x = 0 ⇔ x = kπ."
      },
      {
        type: "h",
        text: "3. L’équation tan x = a"
      },
      {
        type: "rule",
        text: "La tangente existe si x ≠ π/2 + kπ. Alors tan x = tan α ⇔ x = α + kπ, avec k ∈ ℤ. Cette équation a des solutions pour tout réel a."
      },
      {
        type: "h",
        text: "4. Méthode"
      },
      {
        type: "list",
        items: [
          "1. Isoler cos x, sin x ou tan x.",
          "2. Vérifier que a ∈ [−1 ; 1] pour cos et sin.",
          "3. Trouver un angle α connu. Pour une valeur négative : −cos α = cos(π − α), −sin α = sin(−α), −tan α = tan(−α).",
          "4. Écrire toutes les solutions dans ℝ.",
          "5. Si un intervalle est imposé, essayer k = 0, 1, −1, … et garder les valeurs qui conviennent."
        ]
      },
      {
        type: "h",
        text: "5. Exemples résolus"
      },
      {
        type: "example",
        text: "Résoudre cos x = 1/2 dans ℝ. Comme 1/2 = cos(π/3) : x = π/3 + 2kπ ou x = −π/3 + 2kπ. Dans [0 ; 2π[, la première famille donne π/3 (k = 0) ; la seconde donne 5π/3 (k = 1). S = {π/3 ; 5π/3}."
      },
      {
        type: "example",
        text: "Résoudre sin x = −√2/2 dans ]−π ; π]. On a −√2/2 = sin(−π/4). Donc x = −π/4 + 2kπ ou x = π − (−π/4) + 2kπ = 5π/4 + 2kπ. Dans ]−π ; π] : −π/4 (k = 0) et 5π/4 − 2π = −3π/4 (k = −1). S = {−3π/4 ; −π/4}."
      },
      {
        type: "example",
        text: "Résoudre tan x = √3 dans [0 ; 2π[. Comme √3 = tan(π/3) : x = π/3 + kπ. On garde π/3 (k = 0) et 4π/3 (k = 1). S = {π/3 ; 4π/3}."
      },
      {
        type: "example",
        text: "Résoudre cos 2x = √3/2 dans [0 ; 2π[. On pose l’égalité cos 2x = cos(π/6) : 2x = π/6 + 2kπ ou 2x = −π/6 + 2kπ. On divise tout par 2 : x = π/12 + kπ ou x = −π/12 + kπ. On obtient S = {π/12 ; 11π/12 ; 13π/12 ; 23π/12}."
      },
      {
        type: "example",
        text: "Résoudre 2cos²x − cos x − 1 = 0 dans [0 ; 2π[. On pose X = cos x : 2X² − X − 1 = 0. Δ = 1 + 8 = 9, X₁ = (1 + 3)/4 = 1 et X₂ = (1 − 3)/4 = −1/2. cos x = 1 donne x = 0. cos x = −1/2 = cos(2π/3) donne x = 2π/3 ou x = 4π/3. S = {0 ; 2π/3 ; 4π/3}."
      },
      {
        type: "h",
        text: "6. Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Écrire seulement x = α : on oublie la seconde famille et les tours 2kπ.",
          "Utiliser −α pour le sinus : c’est π − α.",
          "Diviser 2x par 2, mais oublier de diviser 2kπ : cela fait perdre des solutions.",
          "Ajouter 2kπ pour la tangente : c’est kπ.",
          "Mélanger degrés et radians dans la même réponse."
        ]
      },
      {
        type: "rule",
        text: "À retenir : cos → ±α + 2kπ ; sin → α + 2kπ ou π − α + 2kπ ; tan → α + kπ. Pas de solution à cos x = a ou sin x = a si a n’est pas dans [−1 ; 1]."
      },
      {
        type: "tip",
        text: "Dessine un petit cercle à chaque exercice : deux points pour cos ou sin, et ta réponse se contrôle d’un seul regard."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Les solutions dans ℝ de cos x = √2/2 sont…",
        choices: [
          "x = π/4 + kπ",
          "x = π/4 + 2kπ ou x = 3π/4 + 2kπ",
          "x = π/4 + 2kπ ou x = −π/4 + 2kπ"
        ],
        answer: 2,
        explanation: "√2/2 = cos(π/4). Pour le cosinus, les solutions sont α et −α, à 2kπ près. La deuxième proposition correspond à sin x = √2/2."
      },
      {
        id: "q2",
        type: "tf",
        prompt: "L’équation cos x = 1,2 n’a aucune solution réelle.",
        answer: true,
        explanation: "Un cosinus est toujours compris entre −1 et 1, et 1,2 > 1."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Combien l’équation sin x = −1/2 a-t-elle de solutions dans [0 ; 2π[ ?",
        answer: 2,
        unit: "solutions",
        explanation: "Deux points du cercle ont pour ordonnée −1/2 : ils correspondent à 7π/6 et 11π/6."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Les solutions dans ℝ de tan x = 1 sont…",
        choices: [
          "x = π/4 + kπ",
          "x = π/4 + 2kπ seulement",
          "x = ±π/4 + 2kπ"
        ],
        answer: 0,
        explanation: "tan(π/4) = 1 et la tangente est périodique de période π : x = π/4 + kπ."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Dans [0 ; π], la solution de 2cos x + √3 = 0 est…",
        choices: [
          "π/6",
          "2π/3",
          "5π/6",
          "π/3"
        ],
        answer: 2,
        explanation: "On isole : cos x = −√3/2 = −cos(π/6) = cos(π − π/6) = cos(5π/6). Dans [0 ; π], c’est la seule solution."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Combien l’équation tan x = 1 a-t-elle de solutions dans [0 ; 4π[ ?",
        answer: 4,
        unit: "solutions",
        explanation: "x = π/4 + kπ donne π/4, 5π/4, 9π/4 et 13π/4, soit 4 valeurs inférieures à 4π = 16π/4."
      },
      {
        id: "q7",
        type: "number",
        prompt: "L’unique solution de sin(x + π/6) = 1 dans [0 ; 2π[ s’écrit π/n. Donne n.",
        answer: 3,
        explanation: "sin u = 1 ⇔ u = π/2 + 2kπ. Donc x + π/6 = π/2 + 2kπ, soit x = π/2 − π/6 + 2kπ = π/3 + 2kπ. Ainsi n = 3."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Combien l’équation sin 2x = 0 a-t-elle de solutions dans [0 ; 2π[ ?",
        answer: 4,
        unit: "solutions",
        explanation: "2x = kπ, donc x = kπ/2. On trouve 0, π/2, π et 3π/2 : 4 solutions."
      },
      {
        id: "q9",
        type: "tf",
        prompt: "Les équations sin x = sin α et cos x = cos α ont toujours les mêmes solutions.",
        answer: false,
        explanation: "Pour sin, la seconde famille est π − α + 2kπ ; pour cos, c’est −α + 2kπ. Par exemple, 2π/3 vérifie sin x = sin(π/3), mais pas cos x = cos(π/3)."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Dans [0 ; 2π[, la somme des deux solutions de sin x = 1/2 est égale à aπ. Donne a.",
        answer: 1,
        explanation: "Les solutions sont π/6 et 5π/6. Leur somme est 6π/6 = π, donc a = 1. Cela vient de la symétrie α et π − α."
      },
      {
        id: "q11",
        type: "open",
        prompt: "Résous dans ℝ l’équation sin 3x = sin x, puis donne les solutions appartenant à [0 ; 2π[.",
        modelAnswer: "sin 3x = sin x ⇔ 3x = x + 2kπ ou 3x = π − x + 2kπ. Premier cas : 2x = 2kπ, donc x = kπ. Second cas : 4x = π + 2kπ, donc x = π/4 + kπ/2. Dans [0 ; 2π[ : la première famille donne 0 et π ; la seconde donne π/4, 3π/4, 5π/4 et 7π/4. S = {0 ; π/4 ; 3π/4 ; π ; 5π/4 ; 7π/4}.",
        explanation: "On applique la règle du sinus avec l’angle 3x à gauche et α = x. Il faut regrouper les x, puis diviser aussi 2kπ par 2 ou par 4. Contrôle : pour x = π/4, sin(3π/4) = sin(π/4), c’est exact."
      },
      {
        id: "q12",
        type: "open",
        prompt: "Résous dans [0 ; 2π[ l’équation 2sin²x + sin x − 1 = 0.",
        modelAnswer: "On pose X = sin x : 2X² + X − 1 = 0. Δ = 1 + 8 = 9. X₁ = (−1 + 3)/4 = 1/2 et X₂ = (−1 − 3)/4 = −1. sin x = 1/2 donne x = π/6 ou x = 5π/6. sin x = −1 donne x = 3π/2. S = {π/6 ; 5π/6 ; 3π/2}.",
        explanation: "Après le changement d’inconnue, on vérifie que chaque valeur de X est bien dans [−1 ; 1], puis on résout une équation fondamentale pour chacune."
      }
    ]
  },
  {
    id: "TC-math-k20",
    levelId: "TC",
    subjectId: "math",
    title: "Inéquations trigonométriques sur un intervalle",
    lang: "fr",
    objectives: [
      "Lire sur le cercle trigonométrique l’ensemble des solutions d’une inéquation.",
      "Résoudre cos x ≥ a, sin x < a et tan x ≥ a sur un intervalle donné.",
      "Étudier le signe d’un produit trigonométrique."
    ],
    lesson: [
      {
        type: "h",
        text: "Pour commencer"
      },
      {
        type: "p",
        text: "À Ifrane, une station modélise la température d’une journée par une fonction sinus. La question utile n’est pas seulement « quand fait-il exactement 0 °C ? », mais « pendant combien de temps gèle-t-il ? ». Il faut alors résoudre une inéquation : la réponse n’est plus quelques valeurs, mais un ou plusieurs intervalles."
      },
      {
        type: "h",
        text: "1. Le principe"
      },
      {
        type: "p",
        text: "Sur le cercle trigonométrique, cos x se lit en abscisse et sin x en ordonnée. Résoudre cos x ≥ a, c’est chercher les points du cercle situés à droite de la droite verticale d’équation X = a. Résoudre sin x ≥ a, c’est chercher ceux qui sont au-dessus de la droite horizontale d’équation Y = a."
      },
      {
        type: "rule",
        text: "Pour −1 < a < 1, l’inéquation cos x ≥ a correspond à l’arc de droite, cos x ≤ a à l’arc de gauche. L’inéquation sin x ≥ a correspond à l’arc du haut, sin x ≤ a à l’arc du bas."
      },
      {
        type: "rule",
        text: "Bornes : avec ≥ ou ≤, elles sont comprises (crochets fermés) ; avec > ou <, elles sont exclues (crochets ouverts)."
      },
      {
        type: "h",
        text: "2. L’importance de l’intervalle"
      },
      {
        type: "p",
        text: "Le même arc s’écrit différemment selon l’intervalle de résolution. L’arc de droite qui va de −π/3 à π/3 s’écrit [−π/3 ; π/3] dans ]−π ; π]. Dans [0 ; 2π[, il est coupé en deux par le point origine : [0 ; π/3] ∪ [5π/3 ; 2π[."
      },
      {
        type: "h",
        text: "3. Méthode"
      },
      {
        type: "list",
        items: [
          "1. Isoler cos x, sin x ou tan x, en faisant attention au signe quand on divise.",
          "2. Résoudre l’équation associée dans l’intervalle imposé.",
          "3. Placer les points sur le cercle et colorier l’arc qui convient.",
          "4. Parcourir l’intervalle dans le sens direct et écrire les solutions avec les bonnes bornes.",
          "5. Tester une valeur simple, comme x = 0 ou x = π/2."
        ]
      },
      {
        type: "h",
        text: "4. Cas de la tangente"
      },
      {
        type: "rule",
        text: "Sur ]−π/2 ; π/2[, la fonction tangente est croissante et prend toutes les valeurs réelles. Si a = tan α avec α ∈ ]−π/2 ; π/2[, alors tan x ≥ a ⇔ x ∈ [α ; π/2[. La borne π/2 est toujours exclue."
      },
      {
        type: "h",
        text: "5. Exemples résolus"
      },
      {
        type: "example",
        text: "Résoudre cos x ≥ 1/2 dans ]−π ; π]. Équation associée : cos x = 1/2 donne x = −π/3 et x = π/3. On prend l’arc de droite. S = [−π/3 ; π/3]. Test : x = 0 donne cos 0 = 1 ≥ 1/2, c’est cohérent."
      },
      {
        type: "example",
        text: "Résoudre sin x < √2/2 dans [0 ; 2π[. Équation associée : x = π/4 et x = 3π/4. On prend l’arc du bas. En partant de 0, on garde d’abord les points avant π/4, puis ceux après 3π/4. S = [0 ; π/4[ ∪ ]3π/4 ; 2π[."
      },
      {
        type: "example",
        text: "Résoudre 2cos x + √3 < 0 dans [0 ; 2π]. On isole : cos x < −√3/2. Équation associée : x = 5π/6 et x = 7π/6. On prend l’arc de gauche, bornes exclues. S = ]5π/6 ; 7π/6[. Test : x = π donne cos π = −1 < −√3/2."
      },
      {
        type: "example",
        text: "Résoudre −1/2 ≤ sin x ≤ √3/2 dans [−π/2 ; π/2]. Sur cet intervalle, sin est croissante. Or −1/2 = sin(−π/6) et √3/2 = sin(π/3). S = [−π/6 ; π/3]."
      },
      {
        type: "example",
        text: "Résoudre (2sin x − 1)cos x ≥ 0 dans [0 ; 2π[. Signe de 2sin x − 1 : positif sur [π/6 ; 5π/6], négatif ailleurs. Signe de cos x : positif sur [0 ; π/2] et sur [3π/2 ; 2π[, négatif sur [π/2 ; 3π/2]. On dresse un tableau de signes avec les bornes 0, π/6, π/2, 5π/6, 3π/2, 2π. Le produit est successivement −, +, −, +, −. S = [π/6 ; π/2] ∪ [5π/6 ; 3π/2]."
      },
      {
        type: "h",
        text: "6. Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Oublier de changer le sens en divisant par un nombre négatif : −2cos x ≥ 1 donne cos x ≤ −1/2.",
          "Écrire [5π/3 ; π/3] : un intervalle va de la plus petite à la plus grande borne, il faut une réunion.",
          "Confondre la droite verticale (cosinus) et la droite horizontale (sinus).",
          "Répondre avec 2kπ alors que l’intervalle est imposé.",
          "Inclure π/2 dans une solution avec la tangente."
        ]
      },
      {
        type: "rule",
        text: "À retenir : équation associée, cercle, arc colorié, intervalle écrit dans le sens direct, test d’une valeur."
      },
      {
        type: "tip",
        text: "Garde un cercle modèle avec les angles remarquables dans ton cahier. Colorier l’arc prend dix secondes et sécurise toute la réponse."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Dans ]−π ; π], l’ensemble des solutions de cos x ≥ √2/2 est…",
        choices: [
          "[π/4 ; 3π/4]",
          "[−π/4 ; π/4]",
          "[−3π/4 ; 3π/4]"
        ],
        answer: 1,
        explanation: "Équation associée : x = ±π/4. On prend l’arc de droite, qui contient x = 0 : S = [−π/4 ; π/4]."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Dans [0 ; 2π[, l’ensemble des solutions de sin x > 1/2 est…",
        choices: [
          "[0 ; π/6[",
          "[π/6 ; 5π/6]",
          "[0 ; π/6[ ∪ ]5π/6 ; 2π[",
          "]π/6 ; 5π/6["
        ],
        answer: 3,
        explanation: "On prend l’arc du haut entre π/6 et 5π/6. L’inégalité est stricte, donc les bornes sont exclues."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Pour tout réel x, sin x ≤ 1. L’inéquation sin x > 1 n’a donc pas de solution.",
        answer: true,
        explanation: "Le sinus ne dépasse jamais 1 : l’ensemble des solutions de sin x > 1 est vide."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Dans [0 ; 2π[, l’ensemble des solutions de cos x ≥ 1/2 est…",
        choices: [
          "[0 ; π/3] ∪ [5π/3 ; 2π[",
          "[π/3 ; 5π/3]",
          "[−π/3 ; π/3]"
        ],
        answer: 0,
        explanation: "L’arc de droite est coupé par le point origine. [−π/3 ; π/3] n’est pas inclus dans [0 ; 2π[ et [π/3 ; 5π/3] est l’arc de gauche."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Dans ]−π/2 ; π/2[, tan x ≥ 1 équivaut à…",
        choices: [
          "x ∈ [π/4 ; π/2]",
          "x ∈ ]−π/2 ; π/4]",
          "x ∈ [π/4 ; π/2["
        ],
        answer: 2,
        explanation: "tan(π/4) = 1 et tan est croissante sur cet intervalle. La borne π/2 est exclue, car tan(π/2) n’existe pas."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "−2cos x ≥ 1 équivaut à cos x ≥ −1/2.",
        answer: false,
        explanation: "On divise par −2, qui est négatif : le sens change. On obtient cos x ≤ −1/2."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Dans [0 ; 2π[, les solutions de 2cos x − 1 < 0 forment l’intervalle ]π/3 ; bπ/3[. Donne b.",
        answer: 5,
        explanation: "cos x < 1/2 : arc de gauche entre π/3 et 2π − π/3 = 5π/3. Donc b = 5."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Dans [0 ; 2π[, l’intervalle des solutions de sin x ≥ 1/2 a pour longueur aπ. Donne a sous forme décimale arrondie au centième.",
        answer: 0.67,
        tolerance: 0.01,
        explanation: "S = [π/6 ; 5π/6], de longueur 5π/6 − π/6 = 4π/6 = 2π/3. Donc a = 2/3 ≈ 0,67."
      },
      {
        id: "q9",
        type: "tf",
        prompt: "x = π est une solution de l’inéquation cos x < −√3/2.",
        answer: true,
        explanation: "cos π = −1 et −√3/2 ≈ −0,87. Or −1 < −0,87 : l’inégalité est vérifiée."
      },
      {
        id: "q10",
        type: "qcm",
        prompt: "Dans [0 ; π], l’ensemble des solutions de sin x ≤ √3/2 est…",
        choices: [
          "[π/3 ; 2π/3]",
          "[0 ; π/3] ∪ [2π/3 ; π]",
          "[0 ; 2π/3]"
        ],
        answer: 1,
        explanation: "sin x = √3/2 pour x = π/3 et x = 2π/3. Entre les deux, le sinus est plus grand ; on garde donc les deux morceaux extérieurs."
      },
      {
        id: "q11",
        type: "open",
        prompt: "Une température (en °C) est modélisée par T(t) = 4 + 8 sin(πt/12), où t est le temps en heures, t ∈ [0 ; 24[. Pendant combien de temps la température est-elle strictement négative ?",
        modelAnswer: "T(t) < 0 ⇔ 8 sin(πt/12) < −4 ⇔ sin(πt/12) < −1/2. On pose x = πt/12 ; quand t parcourt [0 ; 24[, x parcourt [0 ; 2π[. Équation associée : sin x = −1/2 donne x = 7π/6 et x = 11π/6. On prend l’arc du bas : x ∈ ]7π/6 ; 11π/6[. Comme t = 12x/π, on obtient t ∈ ]14 ; 22[. Il gèle donc pendant 22 − 14 = 8 heures.",
        explanation: "Les étapes sont : isoler le sinus, changer de variable, résoudre sur [0 ; 2π[, revenir à t. Contrôle : à t = 18, sin(3π/2) = −1 et T = 4 − 8 = −4 °C, bien négatif."
      },
      {
        id: "q12",
        type: "open",
        prompt: "Résous dans [0 ; 2π[ l’inéquation (2cos x − 1)sin x > 0.",
        modelAnswer: "2cos x − 1 est positif si cos x > 1/2, soit x ∈ [0 ; π/3[ ∪ ]5π/3 ; 2π[, et négatif sur ]π/3 ; 5π/3[. sin x est positif sur ]0 ; π[ et négatif sur ]π ; 2π[. Le produit est strictement positif quand les deux facteurs ont le même signe : tous deux positifs sur ]0 ; π/3[, tous deux négatifs sur ]π ; 5π/3[. S = ]0 ; π/3[ ∪ ]π ; 5π/3[.",
        explanation: "Un tableau de signes avec les bornes 0, π/3, π, 5π/3 et 2π évite les oublis. Les bornes sont exclues, car le produit y est nul."
      }
    ]
  },
  {
    id: "TC-math-k21",
    levelId: "TC",
    subjectId: "math",
    title: "Angles inscrits, quadrilatères inscriptibles et loi des sinus",
    lang: "fr",
    objectives: [
      "Utiliser la relation entre angle inscrit et angle au centre.",
      "Reconnaître un quadrilatère inscriptible.",
      "Appliquer la loi des sinus et les formules d’aire pour calculer dans un triangle."
    ],
    lesson: [
      {
        type: "h",
        text: "Pour commencer"
      },
      {
        type: "p",
        text: "Des géomètres veulent connaître la distance entre un point A et un rocher C situé de l’autre côté de l’oued Ziz. Ils ne peuvent pas traverser. Ils marquent un point B sur leur rive, à 100 m de A, puis mesurent deux angles. Ces trois mesures suffisent : tu sauras faire ce calcul à la fin du cours."
      },
      {
        type: "h",
        text: "1. Angle inscrit et angle au centre"
      },
      {
        type: "p",
        text: "Soit un cercle de centre O et trois points A, B et M du cercle. L’angle AMB est un angle inscrit : son sommet est sur le cercle. L’angle AOB est un angle au centre : son sommet est O. Ils interceptent le même arc AB si M n’est pas sur cet arc."
      },
      {
        type: "rule",
        text: "Un angle inscrit mesure la moitié de l’angle au centre qui intercepte le même arc : angle AMB = ½ × angle AOB. Conséquence : deux angles inscrits qui interceptent le même arc sont égaux."
      },
      {
        type: "p",
        text: "Cas particulier : si [AB] est un diamètre, l’angle au centre est plat (180°), donc l’angle AMB est droit. Si N est placé sur l’autre arc AB, alors les angles AMB et ANB sont supplémentaires : leur somme est 180°."
      },
      {
        type: "h",
        text: "2. Quadrilatères inscriptibles"
      },
      {
        type: "rule",
        text: "Un quadrilatère est inscriptible si ses quatre sommets appartiennent à un même cercle. Un quadrilatère convexe ABCD est inscriptible si, et seulement si, deux angles opposés sont supplémentaires : angle A + angle C = 180°."
      },
      {
        type: "p",
        text: "Autre critère : ABCD convexe est inscriptible si, et seulement si, deux sommets consécutifs « voient » le côté opposé sous le même angle, par exemple angle ACB = angle ADB. Ainsi, un rectangle est inscriptible, mais un parallélogramme non rectangle ne l’est pas."
      },
      {
        type: "h",
        text: "3. La loi des sinus"
      },
      {
        type: "rule",
        text: "Dans un triangle ABC, on note a = BC, b = CA, c = AB et R le rayon du cercle circonscrit. Alors a/sin A = b/sin B = c/sin C = 2R."
      },
      {
        type: "p",
        text: "Idée de la preuve, quand l’angle A est aigu : on trace le diamètre [BD]. Le triangle BCD est rectangle en C et les angles BAC et BDC interceptent le même arc, donc ils sont égaux. Alors sin A = sin D = BC/BD = a/(2R), d’où a/sin A = 2R."
      },
      {
        type: "h",
        text: "4. Aire d’un triangle"
      },
      {
        type: "rule",
        text: "Aire : S = ½ bc sin A = ½ ca sin B = ½ ab sin C. On en déduit S = abc/(4R). Si r est le rayon du cercle inscrit et p le demi-périmètre, alors S = p × r."
      },
      {
        type: "h",
        text: "5. Méthode pour la loi des sinus"
      },
      {
        type: "list",
        items: [
          "1. Faire une figure et noter les données : il faut un côté et l’angle opposé, plus une autre donnée.",
          "2. Calculer le troisième angle avec la somme 180°.",
          "3. Écrire l’égalité des deux rapports utiles.",
          "4. Isoler l’inconnue, puis calculer.",
          "5. Vérifier : au plus grand angle s’oppose le plus grand côté."
        ]
      },
      {
        type: "h",
        text: "6. Exemples résolus"
      },
      {
        type: "example",
        text: "Angle au centre AOB = 130°, avec M sur le grand arc AB. Angle AMB = 130°/2 = 65°. Si N est sur le petit arc AB, angle ANB = 180° − 65° = 115°."
      },
      {
        type: "example",
        text: "ABCD convexe a pour angles A = 80°, B = 95°, C = 100°. Est-il inscriptible ? A + C = 80° + 100° = 180° : oui. On en déduit D = 180° − 95° = 85°. Vérification : 80 + 95 + 100 + 85 = 360."
      },
      {
        type: "example",
        text: "Dans un triangle, BC = 6 cm et A = 30°. Rayon du cercle circonscrit : 2R = a/sin A = 6/0,5 = 12, donc R = 6 cm. On n’a pas besoin des autres côtés."
      },
      {
        type: "example",
        text: "L’oued : AB = 100 m, angle A = 70°, angle B = 50°. Angle C = 180° − 70° − 50° = 60°. On cherche AC = b, opposé à B : b/sin B = c/sin C, donc AC = 100 × sin 50°/sin 60° ≈ 100 × 0,766/0,866 ≈ 88,5 m."
      },
      {
        type: "example",
        text: "Triangle avec A = 45°, B = 60° et a = 10 cm. b = a × sin B/sin A = 10 × (√3/2)/(√2/2) = 10√3/√2 = 5√6 ≈ 12,2 cm. Contrôle : B > A, et l’on trouve bien b > a."
      },
      {
        type: "h",
        text: "7. Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Doubler au lieu de prendre la moitié : l’angle inscrit est le plus petit des deux.",
          "Associer un côté à un angle adjacent : dans a/sin A, le côté a = BC est opposé à A.",
          "Utiliser la calculatrice en radians avec des degrés.",
          "Oublier le second angle possible : si sin B = 0,5, alors B = 30° ou B = 150°. On élimine une valeur seulement si la somme des angles dépasse 180° ou si une donnée l’exclut."
        ]
      },
      {
        type: "rule",
        text: "À retenir : inscrit = moitié du centre ; inscriptible ⇔ angles opposés supplémentaires ; a/sin A = b/sin B = c/sin C = 2R ; S = ½ bc sin A."
      },
      {
        type: "tip",
        text: "Code ta figure avec des couleurs : chaque côté de la même couleur que l’angle opposé. La loi des sinus devient alors presque évidente."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Dans un cercle de centre O, l’angle au centre AOB mesure 84°. M est sur le grand arc AB. Combien mesure l’angle AMB ?",
        answer: 42,
        unit: "°",
        explanation: "L’angle inscrit est la moitié de l’angle au centre qui intercepte le même arc : 84/2 = 42°."
      },
      {
        id: "q2",
        type: "number",
        prompt: "[AB] est un diamètre et M un point du cercle distinct de A et B. L’angle MAB mesure 37°. Combien mesure l’angle MBA ?",
        answer: 53,
        unit: "°",
        explanation: "Le triangle AMB est rectangle en M. Les angles aigus sont complémentaires : 90 − 37 = 53°."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Deux angles inscrits qui interceptent le même arc sont égaux.",
        answer: true,
        explanation: "Chacun est égal à la moitié du même angle au centre."
      },
      {
        id: "q4",
        type: "number",
        prompt: "ABCD est un quadrilatère convexe inscriptible et l’angle A mesure 72°. Combien mesure l’angle C ?",
        answer: 108,
        unit: "°",
        explanation: "Les angles opposés sont supplémentaires : 180 − 72 = 108°."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Lequel de ces quadrilatères est toujours inscriptible dans un cercle ?",
        choices: [
          "le losange",
          "le parallélogramme",
          "le trapèze",
          "le rectangle"
        ],
        answer: 3,
        explanation: "Dans un rectangle, la somme de deux angles opposés est 90 + 90 = 180°. Le centre du cercle est l’intersection des diagonales. Les autres ne le sont que dans des cas particuliers."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Dans un triangle ABC, avec a = BC, quelle égalité est correcte ?",
        choices: [
          "a/sin B = b/sin A",
          "a/sin A = b/sin B",
          "a × sin A = b × sin B"
        ],
        answer: 1,
        explanation: "Chaque côté est associé au sinus de l’angle opposé, et le quotient est constant, égal à 2R."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Dans un triangle, a = 9 cm et A = 30°. Calcule le rayon R du cercle circonscrit, en cm.",
        answer: 9,
        unit: "cm",
        explanation: "2R = a/sin A = 9/0,5 = 18, donc R = 9 cm."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Calcule l’aire d’un triangle avec b = 8 cm, c = 5 cm et A = 30° (en cm²).",
        answer: 10,
        unit: "cm²",
        explanation: "S = ½ bc sin A = ½ × 8 × 5 × 0,5 = 10 cm²."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Dans un triangle, A = 45°, C = 30° et a = 8√2 cm. Calcule c, en cm.",
        answer: 8,
        unit: "cm",
        explanation: "c = a × sin C/sin A = 8√2 × (1/2)/(√2/2) = 8√2 × 1/√2 = 8 cm."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Un triangle a pour aire 24 cm² et pour côtés 6, 8 et 10 cm. Calcule le rayon r de son cercle inscrit, en cm.",
        answer: 2,
        unit: "cm",
        explanation: "Demi-périmètre : p = (6 + 8 + 10)/2 = 12. S = p × r, donc r = 24/12 = 2 cm."
      },
      {
        id: "q11",
        type: "open",
        prompt: "ABC est un triangle dont les trois angles sont aigus. H est le pied de la hauteur issue de B et K celui de la hauteur issue de C. Montre que B, C, H et K sont sur un même cercle, puis que les angles ABC et AHK sont égaux.",
        modelAnswer: "H ∈ (AC) et (BH) ⊥ (AC), donc l’angle BHC est droit : H est sur le cercle de diamètre [BC]. De même, l’angle BKC est droit, donc K est sur ce cercle. Les quatre points sont cocycliques et le quadrilatère convexe BCHK est inscriptible. Ses angles opposés en B et H sont supplémentaires : angle KBC + angle KHC = 180°. Or A, H, C sont alignés, avec H entre A et C, donc angle AHK + angle KHC = 180°. On en déduit angle AHK = angle KBC = angle ABC.",
        explanation: "La clé est de reconnaître deux triangles rectangles de même hypoténuse [BC]. Ensuite, on combine la propriété des angles opposés avec l’angle plat en H."
      },
      {
        id: "q12",
        type: "open",
        prompt: "Depuis deux points A et B distants de 200 m sur une plage d’Al Hoceïma, on observe une île C. On mesure A = 65° et B = 70°. Calcule BC, puis la distance de C à la droite (AB), arrondies au mètre.",
        modelAnswer: "Angle C = 180° − 65° − 70° = 45°. Loi des sinus : BC/sin A = AB/sin C, donc BC = 200 × sin 65°/sin 45° ≈ 200 × 0,9063/0,7071 ≈ 256 m. Soit D le pied de la perpendiculaire à (AB) passant par C : dans le triangle rectangle BCD, CD = BC × sin 70° ≈ 256,3 × 0,9397 ≈ 241 m.",
        explanation: "BC est opposé à A, et AB = 200 m est opposé à C. Garde une décimale dans le calcul intermédiaire pour ne pas fausser l’arrondi final."
      }
    ]
  },
  {
    id: "TC-math-7",
    levelId: "TC",
    subjectId: "math",
    title: "Généralités sur les fonctions : ensemble de définition, parité et courbe",
    lang: "fr",
    objectives: [
      "Déterminer l’ensemble de définition d’une fonction numérique.",
      "Étudier la parité et l’interpréter graphiquement.",
      "Lire et utiliser la courbe représentative d’une fonction."
    ],
    lesson: [
      {
        type: "h",
        text: "Pour commencer"
      },
      {
        type: "p",
        text: "Un taxi de Settat facture 7 DH de prise en charge, puis 2 DH par kilomètre (tarif imaginé pour l’exemple). Pour x kilomètres, le prix est f(x) = 2x + 7. À chaque distance correspond un seul prix : c’est une fonction. Mais x = −3 a-t-il un sens ici ? Avant tout calcul, il faut se demander pour quelles valeurs la fonction existe."
      },
      {
        type: "h",
        text: "1. Vocabulaire"
      },
      {
        type: "rule",
        text: "Une fonction numérique f associe à chaque réel x au plus un réel, noté f(x). f(x) est l’image de x ; x est un antécédent de f(x). L’ensemble de définition D est l’ensemble des réels x qui ont une image."
      },
      {
        type: "p",
        text: "Un réel x de D a une seule image, mais un réel y peut avoir zéro, un ou plusieurs antécédents. Par exemple, pour f(x) = x², le nombre 9 a deux antécédents : 3 et −3."
      },
      {
        type: "h",
        text: "2. Ensemble de définition"
      },
      {
        type: "rule",
        text: "Deux conditions à surveiller : un dénominateur doit être différent de 0 ; l’expression sous une racine carrée doit être positive ou nulle. Une fonction polynôme est définie sur ℝ."
      },
      {
        type: "list",
        items: [
          "f(x) = P(x)/Q(x) : on résout Q(x) = 0 et on exclut les solutions.",
          "f(x) = √(P(x)) : on résout P(x) ≥ 0.",
          "f(x) = P(x)/√(Q(x)) : on résout Q(x) > 0, car les deux conditions s’ajoutent."
        ]
      },
      {
        type: "h",
        text: "3. Parité"
      },
      {
        type: "rule",
        text: "f est paire si, pour tout x de D, −x ∈ D et f(−x) = f(x). Dans un repère orthogonal, sa courbe est symétrique par rapport à l’axe des ordonnées."
      },
      {
        type: "rule",
        text: "f est impaire si, pour tout x de D, −x ∈ D et f(−x) = −f(x). Sa courbe est symétrique par rapport à l’origine du repère."
      },
      {
        type: "p",
        text: "L’intérêt est pratique : si f est paire ou impaire, il suffit de l’étudier sur les x positifs de D, puis de compléter la courbe par symétrie. Beaucoup de fonctions ne sont ni paires ni impaires."
      },
      {
        type: "h",
        text: "4. Courbe représentative"
      },
      {
        type: "rule",
        text: "La courbe de f est l’ensemble des points M(x ; y) tels que x ∈ D et y = f(x). Un point A(a ; b) est sur la courbe si, et seulement si, a ∈ D et f(a) = b."
      },
      {
        type: "list",
        items: [
          "Lire l’image de a : partir de a sur l’axe des abscisses, rejoindre la courbe, lire l’ordonnée.",
          "Lire les antécédents de b : tracer la droite y = b et lire les abscisses des points communs.",
          "Résoudre f(x) = g(x) : lire les abscisses des points communs aux deux courbes.",
          "Résoudre f(x) > g(x) : lire les x pour lesquels la courbe de f est au-dessus de celle de g."
        ]
      },
      {
        type: "h",
        text: "5. Méthode pour la parité"
      },
      {
        type: "list",
        items: [
          "1. Déterminer D et vérifier qu’il est symétrique par rapport à 0.",
          "2. Calculer f(−x) en remplaçant chaque x par (−x), avec des parenthèses.",
          "3. Comparer avec f(x) et avec −f(x).",
          "4. Conclure, puis citer la symétrie. Pour montrer qu’une fonction n’est ni paire ni impaire, un contre-exemple numérique suffit."
        ]
      },
      {
        type: "h",
        text: "6. Exemples résolus"
      },
      {
        type: "example",
        text: "f(x) = 1/(x − 2). Condition : x − 2 ≠ 0, donc x ≠ 2. D = ℝ \\ {2} = ]−∞ ; 2[ ∪ ]2 ; +∞[. D n’est pas symétrique par rapport à 0, car −2 ∈ D mais 2 ∉ D : f n’est ni paire ni impaire."
      },
      {
        type: "example",
        text: "g(x) = √(x + 3)/(x − 1). Deux conditions : x + 3 ≥ 0, soit x ≥ −3, et x − 1 ≠ 0, soit x ≠ 1. D = [−3 ; 1[ ∪ ]1 ; +∞[."
      },
      {
        type: "example",
        text: "h(x) = √(x² − 5x + 6). On étudie le signe de x² − 5x + 6 = (x − 2)(x − 3). Ce trinôme est positif ou nul à l’extérieur des racines. D = ]−∞ ; 2] ∪ [3 ; +∞[."
      },
      {
        type: "example",
        text: "k(x) = 2x/(x² − 4). D = ℝ \\ {−2 ; 2}, symétrique par rapport à 0. k(−x) = 2(−x)/((−x)² − 4) = −2x/(x² − 4) = −k(x). La fonction k est impaire et sa courbe est symétrique par rapport à l’origine."
      },
      {
        type: "example",
        text: "p(x) = x² + x sur ℝ. p(1) = 2 et p(−1) = 1 − 1 = 0. Comme p(−1) ≠ p(1) et p(−1) ≠ −p(1), la fonction n’est ni paire ni impaire. Courbe : le point A(2 ; 6) y appartient, car p(2) = 4 + 2 = 6. Le point B(−3 ; 5) n’y appartient pas, car p(−3) = 9 − 3 = 6."
      },
      {
        type: "h",
        text: "7. Erreurs fréquentes"
      },
      {
        type: "list",
        items: [
          "Écrire −x² au lieu de (−x)² : (−x)² = x².",
          "Oublier de vérifier que D est symétrique.",
          "Simplifier avant de chercher D : (x² − x)/x n’est pas définie en 0, même si elle est égale à x − 1 ailleurs.",
          "Dire « f n’est pas paire, donc elle est impaire » : ce n’est pas le contraire.",
          "Confondre image et antécédent : l’image se lit en ordonnée."
        ]
      },
      {
        type: "rule",
        text: "À retenir : D d’abord ; dénominateur ≠ 0 ; sous la racine ≥ 0 ; paire ⇒ axe des ordonnées ; impaire ⇒ origine ; M(x ; y) sur la courbe ⇔ y = f(x)."
      },
      {
        type: "tip",
        text: "Écris « D = … » en première ligne de chaque exercice sur les fonctions. Ce petit réflexe te fera gagner des points toute l’année."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "L’ensemble de définition de f(x) = 3/(x + 5) est…",
        choices: [
          "ℝ \\ {5}",
          "ℝ \\ {−5}",
          "]−5 ; +∞[",
          "ℝ"
        ],
        answer: 1,
        explanation: "Le dénominateur s’annule pour x + 5 = 0, soit x = −5 : on exclut cette seule valeur."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "L’ensemble de définition de g(x) = √(4 − x) est…",
        choices: [
          "[4 ; +∞[",
          "]−∞ ; 4[",
          "]−∞ ; 4]"
        ],
        answer: 2,
        explanation: "Condition : 4 − x ≥ 0, donc x ≤ 4. La valeur 4 est comprise, car √0 = 0 existe."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Soit f(x) = x² − 2x. Calcule l’image de 3.",
        answer: 3,
        explanation: "f(3) = 3² − 2×3 = 9 − 6 = 3."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Combien le nombre 0 a-t-il d’antécédents par f(x) = x² − 2x ?",
        answer: 2,
        unit: "antécédents",
        explanation: "f(x) = 0 ⇔ x(x − 2) = 0 ⇔ x = 0 ou x = 2 : il y a 2 antécédents."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "La fonction f(x) = x² + 1 est…",
        choices: [
          "paire",
          "impaire",
          "ni paire ni impaire"
        ],
        answer: 0,
        explanation: "D = ℝ est symétrique et f(−x) = (−x)² + 1 = x² + 1 = f(x)."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "La fonction f(x) = x³ − x est impaire.",
        answer: true,
        explanation: "f(−x) = (−x)³ − (−x) = −x³ + x = −(x³ − x) = −f(x), et D = ℝ est symétrique par rapport à 0."
      },
      {
        id: "q7",
        type: "number",
        prompt: "f est une fonction impaire et f(3) = −7. Calcule f(−3).",
        answer: 7,
        explanation: "f(−3) = −f(3) = −(−7) = 7."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Le point A(2 ; m) appartient à la courbe de f(x) = x³ − 3x. Calcule m.",
        answer: 2,
        explanation: "A est sur la courbe si m = f(2) = 8 − 6 = 2."
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "L’ensemble de définition de f(x) = 1/√(x − 1) est…",
        choices: [
          "[1 ; +∞[",
          "ℝ \\ {1}",
          "]1 ; +∞["
        ],
        answer: 2,
        explanation: "Il faut x − 1 ≥ 0 pour la racine et √(x − 1) ≠ 0 pour le dénominateur, donc x − 1 > 0, soit x > 1."
      },
      {
        id: "q10",
        type: "tf",
        prompt: "La fonction f(x) = x/(x − 1) est impaire.",
        answer: false,
        explanation: "D = ℝ \\ {1} n’est pas symétrique par rapport à 0 : −1 ∈ D, mais 1 ∉ D. La fonction n’est donc ni paire ni impaire."
      },
      {
        id: "q11",
        type: "tf",
        prompt: "Si une fonction impaire est définie en 0, alors f(0) = 0.",
        answer: true,
        explanation: "f(−0) = −f(0) donne f(0) = −f(0), donc 2f(0) = 0 et f(0) = 0. La courbe passe par l’origine."
      },
      {
        id: "q12",
        type: "open",
        prompt: "Soit f(x) = (x³ − x)/(x² + 1). a) Détermine D. b) Étudie la parité de f. c) Trouve les points communs de la courbe avec l’axe des abscisses. d) Que peut-on dire de la courbe ?",
        modelAnswer: "a) x² + 1 ≥ 1 > 0, donc le dénominateur ne s’annule jamais : D = ℝ. b) D est symétrique par rapport à 0 et f(−x) = (−x³ + x)/(x² + 1) = −(x³ − x)/(x² + 1) = −f(x) : f est impaire. c) f(x) = 0 ⇔ x³ − x = 0 ⇔ x(x − 1)(x + 1) = 0 ⇔ x = −1, x = 0 ou x = 1. Les points sont (−1 ; 0), (0 ; 0) et (1 ; 0). d) La courbe est symétrique par rapport à l’origine : il suffit de l’étudier sur [0 ; +∞[, puis de compléter.",
        explanation: "Chaque question prépare la suivante : D symétrique permet de parler de parité, et la parité explique pourquoi les solutions −1 et 1 sont opposées."
      },
      {
        id: "q13",
        type: "open",
        prompt: "Soit f(x) = √(x + 4) et g(x) = |x| − 2. a) Donne l’ensemble de définition de chaque fonction. b) Étudie la parité de g. c) Le point E(5 ; 3) est-il sur les deux courbes ?",
        modelAnswer: "a) f : x + 4 ≥ 0, donc x ≥ −4 et D = [−4 ; +∞[. g est définie sur ℝ. b) ℝ est symétrique par rapport à 0 et g(−x) = |−x| − 2 = |x| − 2 = g(x) : g est paire, sa courbe est symétrique par rapport à l’axe des ordonnées. c) f(5) = √9 = 3 et g(5) = 5 − 2 = 3 : E est sur les deux courbes, donc x = 5 est une solution de l’équation f(x) = g(x).",
        explanation: "Pour savoir si un point est sur une courbe, on calcule l’image de son abscisse et on compare avec son ordonnée."
      }
    ]
  }
];
