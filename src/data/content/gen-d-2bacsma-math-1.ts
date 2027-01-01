import type { Chapter } from '../types';

export const GEN_D_2BACSMA_MATH_1: Chapter[] = [
  {
    "id": "2BACSMA-math-k1",
    "levelId": "2BACSMA",
    "subjectId": "math",
    "title": "Continuité en un point et sur un intervalle",
    "lang": "fr",
    "objectives": [
      "Démontrer qu’une fonction est continue en un point, à droite ou à gauche",
      "Justifier la continuité sur un intervalle par les opérations et la composée",
      "Calculer la limite d’une composée v∘u",
      "Prolonger une fonction par continuité"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Un taxi facture 10 DH jusqu’à 5 km, puis 14 DH dès que l’on dépasse 5 km. Le prix saute brusquement : une minuscule variation de distance autour de 5 km provoque un écart de 4 DH. Au contraire, la température relevée à Ifrane pendant une journée varie sans saut. La continuité traduit exactement cette absence de saut."
      },
      {
        "type": "h",
        "text": "1. Continuité en un point"
      },
      {
        "type": "p",
        "text": "Soit f une fonction définie sur un intervalle ouvert contenant a. On compare deux nombres : la valeur f(a) et la limite de f en a."
      },
      {
        "type": "rule",
        "text": "f est continue en a si et seulement si lim (x→a) f(x) = f(a). Avec les quantificateurs : ∀ε > 0, ∃α > 0, ∀x ∈ D, |x − a| < α ⇒ |f(x) − f(a)| < ε."
      },
      {
        "type": "rule",
        "text": "f est continue à droite en a si lim (x→a⁺) f(x) = f(a), et continue à gauche en a si lim (x→a⁻) f(x) = f(a). f est continue en a si et seulement si elle y est continue à droite et à gauche."
      },
      {
        "type": "p",
        "text": "Exemple de référence : la fonction partie entière E. En un entier n, E(x) vaut n − 1 juste avant n et n juste après. Comme E(n) = n, elle est continue à droite en n, mais pas à gauche."
      },
      {
        "type": "h",
        "text": "2. Prolongement par continuité"
      },
      {
        "type": "rule",
        "text": "Si f n’est pas définie en a mais admet en a une limite finie L, la fonction g définie par g(x) = f(x) pour x ≠ a et g(a) = L est continue en a. On l’appelle le prolongement par continuité de f en a."
      },
      {
        "type": "h",
        "text": "3. Continuité sur un intervalle et opérations"
      },
      {
        "type": "p",
        "text": "f est continue sur ]a, b[ si elle est continue en chaque point de ]a, b[. Elle est continue sur [a, b] si, de plus, elle est continue à droite en a et à gauche en b."
      },
      {
        "type": "list",
        "items": [
          "Les fonctions polynômes, sin et cos sont continues sur ℝ.",
          "Les fonctions rationnelles et la fonction tan sont continues sur tout intervalle inclus dans leur ensemble de définition.",
          "La fonction x ↦ √x est continue sur [0, +∞[.",
          "Si f et g sont continues sur I, alors f + g, k·f (k réel) et f × g le sont aussi ; f/g l’est si g ne s’annule pas sur I."
        ]
      },
      {
        "type": "h",
        "text": "4. Composée de deux fonctions"
      },
      {
        "type": "rule",
        "text": "Si f est continue sur I, si g est continue sur J et si f(I) ⊂ J, alors g∘f est continue sur I. De plus, si lim (x→a) u(x) = L et si v est continue en L, alors lim (x→a) v(u(x)) = v(L). Ce dernier résultat reste vrai lorsque x tend vers +∞ ou −∞."
      },
      {
        "type": "h",
        "text": "5. Méthode : étudier la continuité en a"
      },
      {
        "type": "list",
        "items": [
          "Étape 1 : calculer f(a) avec l’expression valable en a.",
          "Étape 2 : calculer la limite en a ; si l’expression change en a, calculer séparément les limites à gauche et à droite.",
          "Étape 3 : lever une forme indéterminée par factorisation, expression conjuguée, limite trigonométrique usuelle ou encadrement.",
          "Étape 4 : comparer avec f(a), puis conclure par une phrase."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 1 (factorisation). f(x) = (x² − 3x + 2)/(x − 2) si x ≠ 2, et f(2) = 1. Pour x ≠ 2 : x² − 3x + 2 = (x − 1)(x − 2), donc f(x) = x − 1. Ainsi lim (x→2) f(x) = 1 = f(2) : f est continue en 2."
      },
      {
        "type": "example",
        "text": "Exemple 2 (conjugué et paramètre). f(x) = (√(x + 3) − 2)/(x − 1) si x ≥ −3 et x ≠ 1, et f(1) = a. On multiplie par √(x + 3) + 2 : f(x) = (x + 3 − 4)/((x − 1)(√(x + 3) + 2)) = 1/(√(x + 3) + 2). La limite en 1 vaut 1/(2 + 2) = 1/4. Donc f est continue en 1 si et seulement si a = 1/4."
      },
      {
        "type": "example",
        "text": "Exemple 3 (encadrement). f(x) = x·sin(1/x) si x ≠ 0, et f(0) = 0. Comme |sin(1/x)| ≤ 1, on a |f(x)| ≤ |x|. Or |x| tend vers 0 en 0, donc f(x) tend vers 0 = f(0). Ainsi f est continue en 0, bien que sin(1/x) n’ait pas de limite en 0."
      },
      {
        "type": "example",
        "text": "Exemple 4 (composée). Calculons la limite en +∞ de cos(πx²/(x² + 1)). On pose u(x) = πx²/(x² + 1) : u(x) tend vers π. La fonction cos est continue en π, donc la limite cherchée est cos π = −1."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Calculer seulement la limite sans la comparer à f(a) : la continuité exige l’égalité des deux.",
          "Oublier une des deux limites latérales quand f est définie par morceaux.",
          "Écrire que la somme de deux fonctions non continues est non continue : c’est faux en général, car les sauts peuvent se compenser.",
          "Affirmer que g∘f est continue sans vérifier que f(I) ⊂ J."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Continuité en a : limite égale à la valeur. Sur un intervalle, on justifie par les fonctions usuelles, les opérations et la composée ; on ne revient à la définition qu’aux points de raccord."
      },
      {
        "type": "tip",
        "text": "Repère d’abord les points où l’expression change : tout le reste se règle en une phrase. Tu gagnes ainsi du temps pour les questions plus riches."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "La fonction f est définie sur un intervalle ouvert contenant a. Elle est continue en a si et seulement si :",
        "choices": [
          "f(a) existe",
          "f admet une limite finie en a",
          "lim (x→a) f(x) = f(a)",
          "f est dérivable en a"
        ],
        "answer": 2,
        "explanation": "La définition demande l’égalité entre la limite et la valeur. L’existence seule de l’une ou de l’autre ne suffit pas. La dérivabilité entraîne la continuité, mais elle n’est pas nécessaire."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "f(x) = (x² − 9)/(x − 3) si x ≠ 3. Quelle valeur faut-il donner à f(3) pour que f soit continue en 3 ?",
        "answer": 6,
        "explanation": "Pour x ≠ 3, x² − 9 = (x − 3)(x + 3), donc f(x) = x + 3, qui tend vers 6. Il faut f(3) = 6."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "f(x) = (x − 1)/(√(x + 8) − 3) si x ≠ 1 (x ≥ −8). Par quelle valeur prolonge-t-on f par continuité en 1 ?",
        "answer": 6,
        "explanation": "On multiplie par l’expression conjuguée : (x − 1)(√(x + 8) + 3)/(x + 8 − 9) = √(x + 8) + 3. La limite en 1 est √9 + 3 = 6."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : toute fonction continue en a est dérivable en a.",
        "answer": false,
        "explanation": "Faux. La fonction x ↦ |x| est continue en 0, mais ses nombres dérivés à gauche (−1) et à droite (1) sont différents. C’est la réciproque qui est vraie."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "La fonction partie entière E est, au point 2 :",
        "choices": [
          "continue",
          "continue à droite seulement",
          "continue à gauche seulement",
          "ni continue à droite, ni continue à gauche"
        ],
        "answer": 1,
        "explanation": "E(2) = 2. Pour x proche de 2 avec x > 2, E(x) = 2 : continuité à droite. Pour x < 2 proche de 2, E(x) = 1 ≠ 2 : pas de continuité à gauche."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "f(x) = sin(5x)/x si x < 0 et f(x) = 3x + b si x ≥ 0. Trouve b pour que f soit continue en 0.",
        "answer": 5,
        "explanation": "sin(5x)/x = 5 × sin(5x)/(5x), qui tend vers 5 à gauche de 0. De plus f(0) = b, et la limite à droite vaut b. Il faut donc b = 5."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Calcule la limite en +∞ de sin(πx/(2x + 3)).",
        "answer": 1,
        "explanation": "πx/(2x + 3) tend vers π/2 en +∞. La fonction sin est continue en π/2, donc la limite est sin(π/2) = 1."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "Vrai ou faux : la somme de deux fonctions non continues en a est toujours non continue en a.",
        "answer": false,
        "explanation": "Faux. Prends f = E et g = −E en un entier : aucune des deux n’est continue, mais f + g est la fonction nulle, qui est continue."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "La fonction x ↦ √(4 − x²) est continue sur :",
        "choices": [
          "[−2, 2]",
          "ℝ",
          "]−∞, −2] ∪ [2, +∞[",
          "[0, +∞["
        ],
        "answer": 0,
        "explanation": "x ↦ 4 − x² est continue et positive ou nulle exactement sur [−2, 2] ; elle envoie [−2, 2] dans [0, +∞[, où la racine carrée est continue. La composée est donc continue sur [−2, 2]."
      },
      {
        "id": "q10",
        "type": "qcm",
        "prompt": "f(x) = x²·cos(1/x) si x ≠ 0. Que peut-on dire en 0 ?",
        "choices": [
          "f n’a pas de limite en 0",
          "f se prolonge par continuité en posant f(0) = 1",
          "f tend vers +∞",
          "f se prolonge par continuité en posant f(0) = 0"
        ],
        "answer": 3,
        "explanation": "|cos(1/x)| ≤ 1, donc |f(x)| ≤ x². Comme x² tend vers 0, f(x) tend vers 0 par encadrement."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Étudie la continuité en 0 de f définie par : f(x) = (1 − cos x)/x² si x < 0, f(0) = 1/2, et f(x) = (√(1 + x) − 1)/x si x > 0.",
        "modelAnswer": "À gauche : lim (x→0) (1 − cos x)/x² = 1/2 (limite usuelle), donc lim (x→0⁻) f(x) = 1/2 = f(0). À droite : f(x) = (1 + x − 1)/(x(√(1 + x) + 1)) = 1/(√(1 + x) + 1), qui tend vers 1/2 = f(0). f est continue à gauche et à droite en 0, donc elle est continue en 0.",
        "explanation": "On traite les deux côtés séparément, car l’expression change en 0. Chaque limite doit être comparée à f(0) = 1/2."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Soit f : ℝ → ℝ telle que f(x + y) = f(x) + f(y) pour tous réels x et y. On suppose f continue en 0. Montre que f(0) = 0, puis que f est continue en tout réel a.",
        "modelAnswer": "Avec x = y = 0 : f(0) = 2f(0), donc f(0) = 0. Soit a un réel. Pour tout h, f(a + h) = f(a) + f(h). Quand h tend vers 0, f(h) tend vers f(0) = 0, car f est continue en 0. Donc f(a + h) tend vers f(a) : f est continue en a. Comme a est quelconque, f est continue sur ℝ.",
        "explanation": "L’idée est de poser x = a + h pour ramener l’étude en a à l’étude en 0. L’égalité fonctionnelle fait apparaître f(h), dont la limite est connue."
      }
    ]
  },
  {
    "id": "2BACSMA-math-k2",
    "levelId": "2BACSMA",
    "subjectId": "math",
    "title": "Image d’un intervalle, valeurs intermédiaires et dichotomie",
    "lang": "fr",
    "objectives": [
      "Déterminer l’image d’un intervalle par une fonction continue",
      "Prouver l’existence et l’unicité d’une solution d’équation",
      "Encadrer une solution par dichotomie"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Le matin à Midelt, il fait −2 °C ; à midi, il fait 9 °C. Il y a forcément eu un instant où la température valait exactement 0 °C : elle varie de façon continue, elle ne peut pas passer de −2 à 9 sans prendre toutes les valeurs intermédiaires. On ne connaît pas cet instant, mais on est sûr qu’il existe."
      },
      {
        "type": "h",
        "text": "1. Image d’un intervalle"
      },
      {
        "type": "rule",
        "text": "L’image d’un intervalle par une fonction continue est un intervalle. L’image d’un segment [a, b] par une fonction continue est le segment [m, M], où m est le minimum et M le maximum de f sur [a, b]."
      },
      {
        "type": "p",
        "text": "Si f est en plus strictement monotone, l’image se lit aux bornes :"
      },
      {
        "type": "list",
        "items": [
          "f strictement croissante : f([a, b]) = [f(a), f(b)] ; f([a, b[) = [f(a), lim (x→b⁻) f(x)[ ; f(]a, b[) = ]lim (x→a⁺) f(x), lim (x→b⁻) f(x)[.",
          "f strictement décroissante : f([a, b]) = [f(b), f(a)] ; f([a, +∞[) = ]lim (x→+∞) f(x), f(a)]."
        ]
      },
      {
        "type": "h",
        "text": "2. Théorème des valeurs intermédiaires (TVI)"
      },
      {
        "type": "rule",
        "text": "Si f est continue sur [a, b], alors pour tout réel k compris entre f(a) et f(b), il existe au moins un c dans [a, b] tel que f(c) = k."
      },
      {
        "type": "rule",
        "text": "Cas particulier : si f est continue sur [a, b] et si f(a) × f(b) < 0, l’équation f(x) = 0 admet au moins une solution dans ]a, b[. Si, de plus, f est strictement monotone sur [a, b], cette solution est unique."
      },
      {
        "type": "p",
        "text": "Le théorème donne l’existence ; c’est la stricte monotonie qui donne l’unicité. Ce sont deux arguments différents à écrire séparément."
      },
      {
        "type": "h",
        "text": "3. Méthode de rédaction"
      },
      {
        "type": "list",
        "items": [
          "Ramener l’équation à la forme f(x) = 0.",
          "Écrire que f est continue sur [a, b], en le justifiant.",
          "Calculer f(a) et f(b), et constater que f(a) × f(b) < 0 : existence.",
          "Montrer que f est strictement monotone : unicité."
        ]
      },
      {
        "type": "h",
        "text": "4. Dichotomie"
      },
      {
        "type": "rule",
        "text": "On coupe l’intervalle en deux au milieu m = (a + b)/2. Si f(a) × f(m) < 0, la solution est dans ]a, m[ ; si f(m) = 0, c’est m ; sinon elle est dans ]m, b[. Après n étapes, l’amplitude de l’encadrement est (b − a)/2ⁿ."
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1 (image, fonction non monotone). f(x) = x² − 2x sur [0, 3]. f′(x) = 2x − 2 : f décroît sur [0, 1] et croît sur [1, 3]. f(0) = 0, f(1) = −1, f(3) = 3. Le minimum est −1, le maximum est 3, donc f([0, 3]) = [−1, 3]. Répondre [f(0), f(3)] = [0, 3] serait faux."
      },
      {
        "type": "example",
        "text": "Exemple 2 (existence, unicité, dichotomie). Équation x³ + x − 1 = 0. f(x) = x³ + x − 1 est un polynôme, donc continue ; f(0) = −1 et f(1) = 1, de signes contraires : il existe une solution α dans ]0, 1[. f′(x) = 3x² + 1 > 0 : f est strictement croissante sur ℝ, donc α est l’unique solution réelle. Dichotomie : f(0,5) = −0,375 < 0, donc α ∈ ]0,5 ; 1[ ; f(0,75) ≈ 0,172 > 0, donc α ∈ ]0,5 ; 0,75[ ; f(0,625) ≈ −0,131 < 0, donc α ∈ ]0,625 ; 0,75[. Après 3 étapes, l’amplitude est 1/2³ = 0,125."
      },
      {
        "type": "example",
        "text": "Exemple 3 (point fixe, type examen). Soit f continue sur [0, 1] à valeurs dans [0, 1]. Montrons qu’il existe c tel que f(c) = c. On pose g(x) = f(x) − x, continue sur [0, 1]. g(0) = f(0) ≥ 0 et g(1) = f(1) − 1 ≤ 0. Donc 0 est compris entre g(1) et g(0), et le TVI donne c ∈ [0, 1] tel que g(c) = 0, c’est-à-dire f(c) = c."
      },
      {
        "type": "example",
        "text": "Exemple 4. Montrons que cos x = x admet une unique solution dans ]0, π/2[. g(x) = cos x − x est continue sur [0, π/2], g(0) = 1 > 0 et g(π/2) = −π/2 < 0 : existence. g′(x) = −sin x − 1 < 0 sur ]0, π/2[ : g est strictement décroissante, d’où l’unicité."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Oublier d’écrire que f est continue : sans cette hypothèse, le théorème ne s’applique pas.",
          "Croire que f(a) × f(b) > 0 signifie qu’il n’y a pas de solution : x² − 1 s’annule deux fois sur [−2, 2], alors que f(−2) = f(2) = 3.",
          "Appliquer le théorème sur un ensemble qui n’est pas un intervalle : 1/x change de signe entre −1 et 1, mais ne s’annule jamais, car elle n’est pas définie en 0."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Continuité et changement de signe : il existe une solution. Stricte monotonie : elle est unique. Dichotomie : on l’encadre aussi finement que l’on veut, en divisant l’amplitude par 2 à chaque étape."
      },
      {
        "type": "tip",
        "text": "Apprends la phrase type : « f est continue et strictement monotone sur I, et 0 ∈ f(I), donc l’équation f(x) = 0 admet une unique solution dans I ». Elle te servira très souvent au bac."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "f(x) = (2x + 1)/(x + 1) sur [0, +∞[. Quelle est l’image f([0, +∞[) ?",
        "choices": [
          "[1, 2]",
          "[1, 2[",
          "]1, 2[",
          "[1, +∞["
        ],
        "answer": 1,
        "explanation": "f′(x) = 1/(x + 1)² > 0 : f est continue et strictement croissante. f(0) = 1 est atteinte ; la limite en +∞ est 2, jamais atteinte. L’image est [1, 2[."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "f(x) = x² − 4x + 5 sur [0, 3]. Quel est le maximum de f sur cet intervalle ?",
        "answer": 5,
        "explanation": "f(x) = (x − 2)² + 1. f(0) = 5, f(2) = 1 (minimum), f(3) = 2. Le maximum est 5 et f([0, 3]) = [1, 5]."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Vrai ou faux : si f est continue sur [a, b] et f(a) × f(b) < 0, alors f(x) = 0 a une unique solution dans ]a, b[.",
        "answer": false,
        "explanation": "Faux : on a au moins une solution, peut-être plusieurs. L’unicité demande un argument de plus, par exemple la stricte monotonie."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Combien de solutions réelles l’équation x³ − 3x + 1 = 0 admet-elle ?",
        "answer": 3,
        "explanation": "f(x) = x³ − 3x + 1, f′(x) = 3(x − 1)(x + 1). f croît sur ]−∞, −1], décroît sur [−1, 1], croît sur [1, +∞[. f(−2) = −1, f(−1) = 3, f(1) = −1, f(2) = 3 : sur chacun des trois intervalles de monotonie, il y a exactement un changement de signe. Donc 3 solutions."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "On applique la dichotomie sur [0, 1]. Quel est le plus petit nombre d’étapes qui garantit une amplitude inférieure ou égale à 0,01 ?",
        "answer": 7,
        "explanation": "On veut 1/2ⁿ ≤ 0,01, soit 2ⁿ ≥ 100. Or 2⁶ = 64 et 2⁷ = 128. Il faut n = 7 étapes."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "L’équation x³ + 2x − 5 = 0 a une unique solution α. Donne la valeur approchée de α à 0,1 près par défaut.",
        "answer": 1.3,
        "explanation": "f(x) = x³ + 2x − 5 est strictement croissante. f(1,3) = 2,197 + 2,6 − 5 = −0,203 < 0 et f(1,4) = 2,744 + 2,8 − 5 = 0,544 > 0. Donc 1,3 < α < 1,4."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Avec f(x) = x³ + 2x − 5 et l’intervalle de départ [1, 2], quel encadrement obtient-on après deux étapes de dichotomie ?",
        "choices": [
          "]1 ; 1,25[",
          "]1,5 ; 1,75[",
          "]1,75 ; 2[",
          "]1,25 ; 1,5["
        ],
        "answer": 3,
        "explanation": "f(1) = −2 et f(1,5) = 1,375 > 0 : α ∈ ]1 ; 1,5[. Puis f(1,25) ≈ −0,547 < 0 : α ∈ ]1,25 ; 1,5[."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "Vrai ou faux : si f(a) et f(b) sont de même signe, l’équation f(x) = 0 n’a pas de solution dans [a, b].",
        "answer": false,
        "explanation": "Faux. Avec f(x) = x² − 1 sur [−2, 2], f(−2) = f(2) = 3 > 0, et pourtant f s’annule en −1 et en 1."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "f est continue et strictement décroissante sur [2, +∞[, f(2) = 7 et lim (x→+∞) f(x) = −∞. Alors f([2, +∞[) est :",
        "choices": [
          "]−∞, 7]",
          "[7, +∞[",
          "]−∞, 7[",
          "[2, 7]"
        ],
        "answer": 0,
        "explanation": "La valeur 7 est atteinte en 2 et c’est la plus grande ; f descend ensuite vers −∞. L’image est ]−∞, 7]. Elle contient 0, donc f(x) = 0 a une unique solution."
      },
      {
        "id": "q10",
        "type": "open",
        "prompt": "Montre que l’équation x³ + x − 3 = 0 admet une unique solution réelle α, puis que 1,2 < α < 1,25.",
        "modelAnswer": "Soit f(x) = x³ + x − 3, continue sur ℝ comme fonction polynôme. f′(x) = 3x² + 1 > 0, donc f est strictement croissante sur ℝ. lim (x→−∞) f(x) = −∞ et lim (x→+∞) f(x) = +∞, donc f(ℝ) = ℝ, qui contient 0 : il existe une unique solution α. De plus f(1,2) = 1,728 + 1,2 − 3 = −0,072 < 0 et f(1,25) = 1,953125 + 1,25 − 3 = 0,203125 > 0. Donc 1,2 < α < 1,25.",
        "explanation": "L’existence et l’unicité viennent de la continuité et de la stricte monotonie. L’encadrement se vérifie en calculant les signes de f aux deux bornes."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Soit f continue sur [0, 1] telle que f(0) = f(1). Montre qu’il existe c ∈ [0, 1/2] tel que f(c) = f(c + 1/2).",
        "modelAnswer": "On pose g(x) = f(x + 1/2) − f(x) pour x ∈ [0, 1/2]. g est continue, comme composée et différence de fonctions continues. g(0) = f(1/2) − f(0) et g(1/2) = f(1) − f(1/2) = f(0) − f(1/2) = −g(0). Donc g(0) × g(1/2) = −(g(0))² ≤ 0. D’après le TVI, il existe c ∈ [0, 1/2] tel que g(c) = 0, c’est-à-dire f(c + 1/2) = f(c).",
        "explanation": "La clé est d’introduire la différence des deux membres, puis d’utiliser l’hypothèse f(0) = f(1) pour comparer les signes aux bornes."
      }
    ]
  },
  {
    "id": "2BACSMA-math-k3",
    "levelId": "2BACSMA",
    "subjectId": "math",
    "title": "Fonction réciproque d’une fonction continue strictement monotone",
    "lang": "fr",
    "objectives": [
      "Justifier qu’une fonction est une bijection d’un intervalle sur un autre",
      "Déterminer l’expression de f⁻¹ quand c’est possible",
      "Utiliser les propriétés de f⁻¹ : continuité, monotonie, symétrie des courbes"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Une coopérative d’huile d’argan près d’Essaouira connaît son coût de production C = f(q) en fonction de la quantité q. Le directeur pose la question inverse : avec un budget C, quelle quantité q peut-on produire ? Si f est continue et strictement croissante, chaque coût possible correspond à une seule quantité : on peut « remonter » de C à q. C’est le rôle de la fonction réciproque."
      },
      {
        "type": "h",
        "text": "1. Le théorème"
      },
      {
        "type": "rule",
        "text": "Soit f une fonction continue et strictement monotone sur un intervalle I, et J = f(I). Alors f réalise une bijection de I sur J : pour tout y ∈ J, l’équation f(x) = y a une unique solution x dans I. Cette solution est notée f⁻¹(y)."
      },
      {
        "type": "rule",
        "text": "Pour x ∈ I et y ∈ J : y = f(x) ⇔ x = f⁻¹(y). Donc f⁻¹(f(x)) = x pour tout x ∈ I, et f(f⁻¹(y)) = y pour tout y ∈ J."
      },
      {
        "type": "p",
        "text": "Pourquoi ? La continuité garantit que J est un intervalle dont toutes les valeurs sont atteintes (existence) ; la stricte monotonie empêche une valeur d’être atteinte deux fois (unicité)."
      },
      {
        "type": "h",
        "text": "2. Propriétés de f⁻¹"
      },
      {
        "type": "rule",
        "text": "f⁻¹ est définie et continue sur J, et elle a le même sens de variation que f. Dans un repère orthonormé, les courbes de f et de f⁻¹ sont symétriques par rapport à la droite d’équation y = x."
      },
      {
        "type": "p",
        "text": "Conséquence graphique : si le point (2, 5) est sur la courbe de f, alors (5, 2) est sur celle de f⁻¹. Une asymptote horizontale y = L de f devient une asymptote verticale x = L de f⁻¹."
      },
      {
        "type": "h",
        "text": "3. Méthode"
      },
      {
        "type": "list",
        "items": [
          "Étape 1 : montrer que f est continue sur I.",
          "Étape 2 : montrer que f est strictement monotone sur I (signe de f′, le plus souvent).",
          "Étape 3 : calculer J = f(I) à l’aide des valeurs et des limites aux bornes.",
          "Étape 4 : pour x ∈ J et y ∈ I, résoudre f(y) = x d’inconnue y, en gardant seulement la solution qui appartient à I."
        ]
      },
      {
        "type": "h",
        "text": "4. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. f(x) = x² − 4x + 5 sur I = [2, +∞[. f est un polynôme, donc continue ; f′(x) = 2(x − 2) > 0 sur ]2, +∞[ : f est strictement croissante. f(2) = 1 et f tend vers +∞, donc J = [1, +∞[. Pour x ∈ J et y ∈ I : f(y) = x ⇔ (y − 2)² = x − 1. Comme y − 2 ≥ 0, on a y = 2 + √(x − 1). Donc f⁻¹(x) = 2 + √(x − 1) pour x ∈ [1, +∞[."
      },
      {
        "type": "example",
        "text": "Exemple 2. f(x) = (2x − 1)/(x + 1) sur I = ]−1, +∞[. f′(x) = 3/(x + 1)² > 0. La limite à droite en −1 est −∞ et la limite en +∞ est 2, donc J = ]−∞, 2[. Pour x ∈ J : (2y − 1)/(y + 1) = x ⇔ 2y − 1 = xy + x ⇔ y(2 − x) = x + 1 ⇔ y = (x + 1)/(2 − x). Vérification : f(0) = −1 et f⁻¹(−1) = 0."
      },
      {
        "type": "example",
        "text": "Exemple 3. f(x) = x − 2√x sur I = [1, +∞[. On écrit f(x) = (√x − 1)² − 1. Sur I, √x − 1 est positif et croît strictement, donc f est strictement croissante ; f(1) = −1 et la limite en +∞ est +∞, donc J = [−1, +∞[. Pour x ∈ J : (√y − 1)² = x + 1 et √y − 1 ≥ 0, donc √y = 1 + √(x + 1), puis f⁻¹(x) = (1 + √(x + 1))²."
      },
      {
        "type": "example",
        "text": "Exemple 4 (sans formule explicite). f(x) = x³ + x est une bijection strictement croissante de ℝ sur ℝ. On ne cherche pas de formule pour f⁻¹, mais on sait calculer des valeurs : f(2) = 10, donc f⁻¹(10) = 2. De même, l’inéquation f⁻¹(x) < 2 équivaut à x < f(2), donc à x < 10, car f est strictement croissante."
      },
      {
        "type": "h",
        "text": "5. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Confondre f⁻¹ et 1/f : la réciproque n’est pas l’inverse.",
          "Garder les deux solutions ± d’un carré : on choisit celle qui appartient à I.",
          "Oublier de préciser l’ensemble de définition J de f⁻¹.",
          "Chercher une réciproque de x² sur ℝ entier : f(−3) = f(3), donc f n’est pas une bijection de ℝ. Il faut se restreindre à [0, +∞[ ou à ]−∞, 0]."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Continue et strictement monotone sur I : f est une bijection de I sur J = f(I). On obtient f⁻¹ en résolvant f(y) = x avec y ∈ I ; f⁻¹ est continue, de même sens de variation, et sa courbe est le symétrique de celle de f par rapport à y = x."
      },
      {
        "type": "tip",
        "text": "Vérifie toujours ta formule avec une valeur simple : si f(0) = −1, tu dois trouver f⁻¹(−1) = 0. Dix secondes suffisent pour être serein."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Quelles hypothèses assurent que f est une bijection de l’intervalle I sur f(I), avec f⁻¹ continue ?",
        "choices": [
          "f est continue et strictement monotone sur I",
          "f est continue sur I",
          "f est positive sur I",
          "f est bornée sur I"
        ],
        "answer": 0,
        "explanation": "La continuité donne un intervalle image dont toutes les valeurs sont atteintes, la stricte monotonie donne l’unicité de l’antécédent."
      },
      {
        "id": "q2",
        "type": "tf",
        "prompt": "Vrai ou faux : pour tout x où ces nombres existent, f⁻¹(x) = 1/f(x).",
        "answer": false,
        "explanation": "Faux. Par exemple, pour f(x) = x³, f⁻¹(8) = 2, alors que 1/f(8) = 1/512."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "f(x) = x³ + x + 1 est une bijection de ℝ sur ℝ. Calcule f⁻¹(11).",
        "answer": 2,
        "explanation": "On cherche x tel que x³ + x + 1 = 11. x = 2 convient : 8 + 2 + 1 = 11. Il est unique car f est strictement croissante."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "f(x) = √(2x − 3) sur [3/2, +∞[. Calcule f⁻¹(3).",
        "answer": 6,
        "explanation": "√(2y − 3) = 3 ⇔ 2y − 3 = 9 ⇔ y = 6. Plus généralement, f⁻¹(x) = (x² + 3)/2 pour x ≥ 0."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "f(x) = 1/(x² + 1) sur I = [0, +∞[. L’intervalle J = f(I) est :",
        "choices": [
          "[0, 1]",
          "[1, +∞[",
          "]0, 1]",
          "]0, 1["
        ],
        "answer": 2,
        "explanation": "f est continue et strictement décroissante sur I ; f(0) = 1 est atteinte, et la limite 0 en +∞ n’est pas atteinte. Donc J = ]0, 1]."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "Avec la même fonction f(x) = 1/(x² + 1) sur [0, +∞[, l’expression de f⁻¹(x) est :",
        "choices": [
          "x² + 1",
          "√((1 − x)/x)",
          "−√((1 − x)/x)",
          "√(1 − x)"
        ],
        "answer": 1,
        "explanation": "1/(y² + 1) = x ⇔ y² = 1/x − 1 = (1 − x)/x. Comme y ≥ 0, on garde la racine positive : y = √((1 − x)/x), pour x ∈ ]0, 1]."
      },
      {
        "id": "q7",
        "type": "tf",
        "prompt": "Vrai ou faux : si f est strictement décroissante et continue sur I, alors f⁻¹ est strictement décroissante sur f(I).",
        "answer": true,
        "explanation": "Vrai : f et f⁻¹ ont toujours le même sens de variation."
      },
      {
        "id": "q8",
        "type": "tf",
        "prompt": "Vrai ou faux : la fonction x ↦ x² est une bijection de ℝ sur [0, +∞[.",
        "answer": false,
        "explanation": "Faux : 9 a deux antécédents, −3 et 3. En revanche, sa restriction à [0, +∞[ est une bijection de [0, +∞[ sur [0, +∞[, de réciproque √x."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "f(x) = x³ + x − 8 est strictement croissante sur ℝ. Les courbes de f et de f⁻¹ se coupent en un unique point. Quelle est son abscisse ?",
        "answer": 2,
        "explanation": "Comme f est strictement croissante, f(x) = f⁻¹(x) équivaut à f(x) = x. En effet, si f(x) > x, alors x > f⁻¹(x), donc f(x) > f⁻¹(x) ; de même dans l’autre sens. Ici f(x) = x ⇔ x³ = 8 ⇔ x = 2."
      },
      {
        "id": "q10",
        "type": "qcm",
        "prompt": "La droite y = 2 est asymptote horizontale à la courbe de f en +∞. Pour la courbe de f⁻¹, on obtient :",
        "choices": [
          "une asymptote d’équation y = −2",
          "une asymptote d’équation y = 1/2",
          "aucune asymptote",
          "une asymptote d’équation x = 2"
        ],
        "answer": 3,
        "explanation": "La symétrie par rapport à la droite y = x échange les coordonnées : y = 2 devient x = 2."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Soit f(x) = x/(1 + |x|), définie sur ℝ. Montre que f est une bijection de ℝ sur ]−1, 1[ et détermine f⁻¹.",
        "modelAnswer": "f est continue sur ℝ : quotient de fonctions continues, avec 1 + |x| ≠ 0. Pour x ≥ 0, f(x) = x/(1 + x) = 1 − 1/(1 + x), strictement croissante ; pour x ≤ 0, f(x) = x/(1 − x) = −1 + 1/(1 − x), strictement croissante. Donc f est strictement croissante sur ℝ. Ses limites sont −1 en −∞ et 1 en +∞ : f(ℝ) = ]−1, 1[. Soit x ∈ ]−1, 1[ et y tel que f(y) = x ; y a le signe de x. Si x ≥ 0 : y = x(1 + y), donc y = x/(1 − x). Si x < 0 : y = x(1 − y), donc y = x/(1 + x). En une seule formule : f⁻¹(x) = x/(1 − |x|).",
        "explanation": "On enlève la valeur absolue en distinguant deux cas. Le signe de y est celui de x, ce qui permet de choisir le bon cas au moment de résoudre."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Soit f une fonction impaire, continue et strictement monotone sur ℝ, et J = f(ℝ). Montre que f⁻¹ est impaire.",
        "modelAnswer": "Soit x ∈ J et y = f⁻¹(x), donc x = f(y). Comme f est impaire, f(−y) = −f(y) = −x. Ainsi −x ∈ J : J est symétrique par rapport à 0. De plus, f(−y) = −x signifie f⁻¹(−x) = −y = −f⁻¹(x). Donc f⁻¹ est impaire.",
        "explanation": "On traduit tout avec l’équivalence x = f(y) ⇔ y = f⁻¹(x). Il ne faut pas oublier de vérifier que J est symétrique par rapport à 0."
      }
    ]
  },
  {
    "id": "2BACSMA-math-k4",
    "levelId": "2BACSMA",
    "subjectId": "math",
    "title": "Fonction racine n-ième et puissances rationnelles",
    "lang": "fr",
    "objectives": [
      "Définir et manipuler ⁿ√x pour x ≥ 0",
      "Calculer avec des exposants rationnels",
      "Résoudre des équations et lever des formes indéterminées contenant des racines n-ièmes"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Un artisan de Safi fabrique un récipient cubique de contenance 27 litres, soit 27 dm³. Quelle est la longueur de l’arête ? On cherche le réel positif x tel que x³ = 27 : c’est 3 dm. Pour 30 litres, la réponse n’est plus un entier ; on l’écrit ³√30. Ce nombre existe grâce au théorème de la fonction réciproque."
      },
      {
        "type": "h",
        "text": "1. Définition"
      },
      {
        "type": "p",
        "text": "Soit n un entier naturel non nul. La fonction x ↦ xⁿ est continue et strictement croissante sur [0, +∞[, et son image est [0, +∞[. Elle admet donc une fonction réciproque."
      },
      {
        "type": "rule",
        "text": "La fonction racine n-ième est la réciproque de x ↦ xⁿ sur [0, +∞[. Pour x ≥ 0 et y ≥ 0 : y = ⁿ√x ⇔ yⁿ = x. Elle est continue et strictement croissante sur [0, +∞[, et sa limite en +∞ est +∞."
      },
      {
        "type": "p",
        "text": "Cas connus : ²√x = √x, et ³√x est la racine cubique. Dans le programme, ⁿ√x n’est définie que pour x ≥ 0. Ainsi, x ↦ ⁿ√(u(x)) est définie et continue là où u est continue et positive ou nulle."
      },
      {
        "type": "h",
        "text": "2. Règles de calcul"
      },
      {
        "type": "rule",
        "text": "Pour a ≥ 0, b ≥ 0 et n, p entiers naturels non nuls : (ⁿ√a)ⁿ = a ; ⁿ√(aⁿ) = a ; ⁿ√a × ⁿ√b = ⁿ√(ab) ; ⁿ√a / ⁿ√b = ⁿ√(a/b) si b > 0 ; (ⁿ√a)ᵖ = ⁿ√(aᵖ) ; la racine n-ième de ᵖ√a est la racine d’ordre n × p de a."
      },
      {
        "type": "h",
        "text": "3. Puissances rationnelles"
      },
      {
        "type": "rule",
        "text": "Pour a > 0 et r = p/q, avec p entier relatif et q entier naturel non nul : a^(p/q) = racine q-ième de aᵖ. En particulier ⁿ√a = a^(1/n). Pour r et s rationnels : a^r × a^s = a^(r + s) ; (a^r)^s = a^(rs) ; a^r / a^s = a^(r − s) ; (ab)^r = a^r × b^r."
      },
      {
        "type": "p",
        "text": "Cette écriture ramène presque tous les calculs de racines à des calculs de fractions dans les exposants."
      },
      {
        "type": "h",
        "text": "4. Équation xⁿ = a dans ℝ"
      },
      {
        "type": "list",
        "items": [
          "n pair et a > 0 : deux solutions, ⁿ√a et −ⁿ√a.",
          "n pair et a = 0 : une seule solution, 0.",
          "n pair et a < 0 : aucune solution.",
          "n impair et a ≥ 0 : une solution, ⁿ√a.",
          "n impair et a < 0 : une solution, −ⁿ√(−a). Par exemple, x³ = −8 donne x = −³√8 = −2."
        ]
      },
      {
        "type": "h",
        "text": "5. Expressions conjuguées d’ordre 3"
      },
      {
        "type": "rule",
        "text": "De A³ − B³ = (A − B)(A² + AB + B²), on tire, pour a et b positifs distincts : ³√a − ³√b = (a − b)/((³√a)² + ³√(ab) + (³√b)²)."
      },
      {
        "type": "h",
        "text": "6. Méthode et exemples résolus"
      },
      {
        "type": "list",
        "items": [
          "Simplifier : tout écrire en puissances d’un même nombre.",
          "Comparer : élever à une puissance commune, multiple des deux indices.",
          "Limite indéterminée : utiliser l’expression conjuguée.",
          "Équation : poser t = ⁿ√x, avec t ≥ 0."
        ]
      },
      {
        "type": "example",
        "text": "Exemple 1 (simplifier). A = ³√16 × ⁶√16. On écrit 16 = 2⁴ : A = 2^(4/3) × 2^(4/6) = 2^(4/3 + 2/3) = 2² = 4."
      },
      {
        "type": "example",
        "text": "Exemple 2 (comparer). Comparons √2 et ³√3. On élève à la puissance 6 : (√2)⁶ = 2³ = 8 et (³√3)⁶ = 3² = 9. Comme 8 < 9 et que x ↦ x⁶ est strictement croissante sur [0, +∞[, on a √2 < ³√3."
      },
      {
        "type": "example",
        "text": "Exemple 3 (limite en un point). L = lim (x→1) (³√(x + 7) − 2)/(x − 1). Avec A = ³√(x + 7) et B = 2, A³ − B³ = x + 7 − 8 = x − 1. Le quotient vaut donc 1/(A² + 2A + 4). En 1, A tend vers 2, d’où L = 1/(4 + 4 + 4) = 1/12."
      },
      {
        "type": "example",
        "text": "Exemple 4 (limite en +∞). Étudions ³√(x³ + x²) − x. Avec A = ³√(x³ + x²) et B = x : A − B = x²/(A² + Ax + x²). Or A = x·³√(1 + 1/x). En divisant par x², on obtient 1/((³√(1 + 1/x))² + ³√(1 + 1/x) + 1), qui tend vers 1/3."
      },
      {
        "type": "example",
        "text": "Exemple 5 (équation). Résolvons (³√x)² − 5·³√x + 6 = 0 pour x ≥ 0. On pose t = ³√x ≥ 0 : t² − 5t + 6 = 0, donc t = 2 ou t = 3. Alors x = 8 ou x = 27."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Écrire ⁿ√(a + b) = ⁿ√a + ⁿ√b : faux, car √(9 + 16) = 5 et non 7.",
          "Écrire ³√(−8) : on n’utilise pas cette notation ; on résout x³ = −8 et on écrit x = −³√8.",
          "Oublier la solution négative de x⁴ = a quand a > 0."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "y = ⁿ√x signifie yⁿ = x avec x et y positifs. Les exposants rationnels obéissent aux règles habituelles des puissances, et l’identité A³ − B³ lève les indéterminations avec des racines cubiques."
      },
      {
        "type": "tip",
        "text": "Quand un calcul avec des racines te paraît long, passe aux exposants fractionnaires : il devient souvent une simple addition de fractions."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Calcule ⁴√81.",
        "answer": 3,
        "explanation": "3⁴ = 81 et 3 ≥ 0, donc ⁴√81 = 3."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Calcule 8^(2/3).",
        "answer": 4,
        "explanation": "8 = 2³, donc 8^(2/3) = 2^(3 × 2/3) = 2² = 4."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Calcule ³√2 × ³√4.",
        "answer": 2,
        "explanation": "³√2 × ³√4 = ³√(2 × 4) = ³√8 = 2."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : pour tous a, b > 0, ³√(a + b) = ³√a + ³√b.",
        "answer": false,
        "explanation": "Faux. Avec a = b = 4 : ³√8 = 2, alors que 2 × ³√4 ≈ 3,17."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "Résous dans ℝ : x⁵ = −32.",
        "answer": -2,
        "explanation": "n = 5 est impair et −32 < 0 : l’unique solution est x = −⁵√32 = −2. Vérification : (−2)⁵ = −32."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "Combien l’équation x⁴ = 5 a-t-elle de solutions réelles ?",
        "choices": [
          "aucune",
          "deux",
          "une",
          "quatre"
        ],
        "answer": 1,
        "explanation": "n = 4 est pair et 5 > 0 : les solutions sont ⁴√5 et −⁴√5."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Compare √3 et ³√5.",
        "choices": [
          "√3 > ³√5",
          "√3 < ³√5",
          "√3 = ³√5"
        ],
        "answer": 0,
        "explanation": "(√3)⁶ = 27 et (³√5)⁶ = 25. Comme 27 > 25, √3 > ³√5."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Calcule lim (x→8) (x − 8)/(³√x − 2).",
        "answer": 12,
        "explanation": "x − 8 = (³√x)³ − 2³ = (³√x − 2)((³√x)² + 2·³√x + 4). Le quotient vaut (³√x)² + 2·³√x + 4, qui tend vers 4 + 4 + 4 = 12."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Calcule la limite en +∞ de ³√(x³ + 6x²) − x.",
        "answer": 2,
        "explanation": "Avec A = ³√(x³ + 6x²), A − x = 6x²/(A² + Ax + x²). En divisant par x² : 6/((³√(1 + 6/x))² + ³√(1 + 6/x) + 1), qui tend vers 6/3 = 2."
      },
      {
        "id": "q10",
        "type": "qcm",
        "prompt": "L’ensemble de définition de x ↦ ³√(x² − 4) est, avec la convention du programme :",
        "choices": [
          "ℝ",
          "[−2, 2]",
          "]−∞, −2] ∪ [2, +∞[",
          "[2, +∞["
        ],
        "answer": 2,
        "explanation": "Il faut x² − 4 ≥ 0, c’est-à-dire x ≤ −2 ou x ≥ 2."
      },
      {
        "id": "q11",
        "type": "number",
        "prompt": "Résous pour x ≥ 0 : (³√x)² − ³√x − 2 = 0.",
        "answer": 8,
        "explanation": "On pose t = ³√x ≥ 0 : t² − t − 2 = (t − 2)(t + 1) = 0. t = −1 est exclu, donc t = 2 et x = 8."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Écris 1/(³√3 − ³√2) sans racine au dénominateur.",
        "modelAnswer": "On multiplie le numérateur et le dénominateur par (³√3)² + ³√3 × ³√2 + (³√2)² = ³√9 + ³√6 + ³√4. Le dénominateur devient (³√3)³ − (³√2)³ = 3 − 2 = 1. Donc 1/(³√3 − ³√2) = ³√9 + ³√6 + ³√4.",
        "explanation": "On applique A³ − B³ = (A − B)(A² + AB + B²) avec A = ³√3 et B = ³√2. Contrôle approché : 1/(1,4422 − 1,2599) ≈ 5,48 et 2,080 + 1,817 + 1,587 ≈ 5,48."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Calcule lim (x→0) (³√(1 + x) − √(1 + x))/x.",
        "modelAnswer": "On introduit 1 : le quotient vaut (³√(1 + x) − 1)/x − (√(1 + x) − 1)/x. Premier terme : 1/((³√(1 + x))² + ³√(1 + x) + 1), qui tend vers 1/3. Second terme : 1/(√(1 + x) + 1), qui tend vers 1/2. La limite est 1/3 − 1/2 = −1/6.",
        "explanation": "Les deux racines sont d’indices différents : on ne peut pas utiliser directement une seule expression conjuguée. On sépare en passant par leur limite commune, qui est 1."
      }
    ]
  },
  {
    "id": "2BACSMA-math-k5",
    "levelId": "2BACSMA",
    "subjectId": "math",
    "title": "La fonction Arctangente",
    "lang": "fr",
    "objectives": [
      "Définir Arctan comme réciproque de tan sur ]−π/2, π/2[",
      "Calculer avec les valeurs, les limites et la parité d’Arctan",
      "Démontrer des égalités et résoudre des équations contenant Arctan"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Une rampe d’accès à la gare de Tanger monte de 1 m pour 12 m à l’horizontale. Quel angle fait-elle avec le sol ? On connaît tan θ = 1/12 et on cherche θ. Il faut une fonction qui « remonte » de la tangente à l’angle : c’est Arctan. Ici θ = Arctan(1/12) ≈ 0,083 rad, soit environ 4,8°."
      },
      {
        "type": "h",
        "text": "1. Définition"
      },
      {
        "type": "p",
        "text": "Sur ]−π/2, π/2[, la fonction tan est continue et strictement croissante. Ses limites aux bornes sont −∞ et +∞, donc son image est ℝ. Elle admet une fonction réciproque."
      },
      {
        "type": "rule",
        "text": "Arctan est la réciproque de la restriction de tan à ]−π/2, π/2[. Pour x ∈ ℝ et y ∈ ]−π/2, π/2[ : y = Arctan x ⇔ tan y = x. Arctan x est donc l’unique angle de ]−π/2, π/2[ dont la tangente est x."
      },
      {
        "type": "h",
        "text": "2. Propriétés"
      },
      {
        "type": "rule",
        "text": "Arctan est définie, continue et strictement croissante sur ℝ. Elle est impaire : Arctan(−x) = −Arctan x. Ses limites sont −π/2 en −∞ et π/2 en +∞ : sa courbe a deux asymptotes horizontales, y = −π/2 et y = π/2."
      },
      {
        "type": "list",
        "items": [
          "Arctan 0 = 0",
          "Arctan(1/√3) = π/6",
          "Arctan 1 = π/4",
          "Arctan √3 = π/3",
          "lim (x→0) (Arctan x)/x = 1"
        ]
      },
      {
        "type": "rule",
        "text": "tan(Arctan x) = x pour tout réel x. En revanche, Arctan(tan x) = x seulement si x ∈ ]−π/2, π/2[."
      },
      {
        "type": "rule",
        "text": "Arctan x + Arctan(1/x) = π/2 si x > 0, et −π/2 si x < 0."
      },
      {
        "type": "p",
        "text": "Preuve pour x > 0 : on pose y = Arctan x ∈ ]0, π/2[. Alors π/2 − y ∈ ]0, π/2[ et tan(π/2 − y) = 1/tan y = 1/x. Donc π/2 − y = Arctan(1/x). Le cas x < 0 s’en déduit par imparité."
      },
      {
        "type": "h",
        "text": "3. Méthode pour prouver une égalité d’angles"
      },
      {
        "type": "list",
        "items": [
          "Étape 1 : poser a = Arctan(…) et b = Arctan(…).",
          "Étape 2 : calculer tan(a + b) = (tan a + tan b)/(1 − tan a × tan b), si cette expression a un sens.",
          "Étape 3 : encadrer a + b pour savoir dans quel intervalle se trouve cet angle.",
          "Étape 4 : conclure. Deux angles de même tangente ne sont égaux que s’ils sont dans un même intervalle où tan est strictement monotone."
        ]
      },
      {
        "type": "h",
        "text": "4. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. Calculons Arctan(tan(5π/6)). L’angle 5π/6 n’est pas dans ]−π/2, π/2[. Or tan a pour période π : tan(5π/6) = tan(5π/6 − π) = tan(−π/6). Comme −π/6 est dans le bon intervalle, le résultat est −π/6, et non 5π/6."
      },
      {
        "type": "example",
        "text": "Exemple 2. Montrons que Arctan(1/2) + Arctan(1/3) = π/4. On note a et b ces deux angles. tan(a + b) = (1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1. De plus 0 < 1/3 < 1/2 < 1, donc a et b sont dans ]0, π/4[ et a + b ∈ ]0, π/2[. Le seul angle de cet intervalle dont la tangente est 1 est π/4."
      },
      {
        "type": "example",
        "text": "Exemple 3 (attention à l’intervalle). Calculons Arctan 2 + Arctan 3. tan(a + b) = 5/(1 − 6) = −1. Comme 2 > 1 et 3 > 1, a et b sont dans ]π/4, π/2[, donc a + b ∈ ]π/2, π[. Dans cet intervalle, l’angle de tangente −1 est 3π/4. Répondre −π/4 serait faux : la somme est positive."
      },
      {
        "type": "example",
        "text": "Exemple 4 (équation). Résolvons Arctan(2x) + Arctan x = π/4. Le membre de gauche a le signe de x, donc x > 0. En prenant la tangente : 3x/(1 − 2x²) = 1, soit 2x² + 3x − 1 = 0, de racines (−3 − √17)/4 et (−3 + √17)/4. Seule α = (−3 + √17)/4 ≈ 0,28 est positive. Réciproquement, 2α ≈ 0,56 < 1 : la somme est dans ]0, π/2[ et sa tangente vaut 1, donc elle est égale à π/4. L’unique solution est α."
      },
      {
        "type": "example",
        "text": "Exemple 5 (limite). Étudions x(π/2 − Arctan x) en +∞. Pour x > 0, π/2 − Arctan x = Arctan(1/x). L’expression vaut donc Arctan(1/x)/(1/x). Avec t = 1/x → 0⁺, la limite est 1."
      },
      {
        "type": "h",
        "text": "5. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Simplifier Arctan(tan x) en x sans vérifier que x ∈ ]−π/2, π/2[.",
          "Conclure à partir de la seule tangente, sans encadrer l’angle.",
          "Confondre Arctan x avec 1/tan x.",
          "Dans une équation, oublier la réciproque après avoir pris la tangente des deux membres."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Arctan : ℝ → ]−π/2, π/2[, impaire, continue, strictement croissante. Pour toute égalité d’angles : calcul de la tangente, puis localisation de l’angle. Tu démontreras plus loin que sa dérivée est 1/(1 + x²)."
      },
      {
        "type": "tip",
        "text": "Écris toujours l’encadrement de l’angle avant de conclure : c’est souvent la ligne qui rapporte les derniers points."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Arctan √3 = π/n. Quelle est la valeur de n ?",
        "answer": 3,
        "explanation": "tan(π/3) = √3 et π/3 ∈ ]−π/2, π/2[, donc Arctan √3 = π/3."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Calcule tan(Arctan 7).",
        "answer": 7,
        "explanation": "Pour tout réel x, tan(Arctan x) = x. Ici on obtient 7."
      },
      {
        "id": "q3",
        "type": "qcm",
        "prompt": "Arctan(tan(3π/4)) est égal à :",
        "choices": [
          "3π/4",
          "π/4",
          "−π/4",
          "−3π/4"
        ],
        "answer": 2,
        "explanation": "tan(3π/4) = −1 et Arctan(−1) = −π/4. L’angle 3π/4 n’est pas dans ]−π/2, π/2[, donc on ne peut pas simplifier directement."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : Arctan n’est définie que sur ]−π/2, π/2[.",
        "answer": false,
        "explanation": "Faux : Arctan est définie sur ℝ. C’est son ensemble image qui est ]−π/2, π/2[."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "La limite d’Arctan x en −∞ est :",
        "choices": [
          "−∞",
          "−π/2",
          "0",
          "π/2"
        ],
        "answer": 1,
        "explanation": "tan x tend vers −∞ quand x tend vers −π/2 par valeurs supérieures ; par réciproque, Arctan x tend vers −π/2 en −∞."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "Calcule lim (x→0) Arctan(3x)/x.",
        "answer": 3,
        "explanation": "Arctan(3x)/x = 3 × Arctan(3x)/(3x), et Arctan(t)/t tend vers 1 en 0. La limite est 3."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Calcule la limite en +∞ de x·Arctan(2/x).",
        "answer": 2,
        "explanation": "On pose t = 2/x → 0⁺ : x·Arctan(2/x) = 2 × Arctan(t)/t, qui tend vers 2."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Résous l’équation Arctan(x − 1) = π/4.",
        "answer": 2,
        "explanation": "π/4 ∈ ]−π/2, π/2[, donc l’équation équivaut à x − 1 = tan(π/4) = 1, soit x = 2."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Pour x < 0, Arctan x + Arctan(1/x) vaut :",
        "choices": [
          "−π/2",
          "π/2",
          "0",
          "π"
        ],
        "answer": 0,
        "explanation": "Pour x < 0, on applique la formule à −x > 0 : Arctan(−x) + Arctan(−1/x) = π/2. Par imparité, la somme cherchée est −π/2. Vérification avec x = −1 : −π/4 − π/4 = −π/2."
      },
      {
        "id": "q10",
        "type": "tf",
        "prompt": "Vrai ou faux : l’équation Arctan x = 2 admet une solution réelle.",
        "answer": false,
        "explanation": "Faux : Arctan x < π/2 ≈ 1,57 pour tout x. La valeur 2 n’est jamais atteinte."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Montre que Arctan(1/4) + Arctan(3/5) = π/4.",
        "modelAnswer": "On pose a = Arctan(1/4) et b = Arctan(3/5). tan(a + b) = (1/4 + 3/5)/(1 − 3/20) = (17/20)/(17/20) = 1. Comme 0 < 1/4 < 1 et 0 < 3/5 < 1, a et b sont dans ]0, π/4[, donc a + b ∈ ]0, π/2[. Dans cet intervalle, tan(a + b) = 1 donne a + b = π/4.",
        "explanation": "La méthode comporte deux moments : le calcul de la tangente de la somme, puis l’encadrement de la somme. Sans le second, on saurait seulement que a + b = π/4 + kπ, avec k ∈ ℤ."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Résous dans ℝ l’équation Arctan x + Arctan(2x) = π/2.",
        "modelAnswer": "Si x ≤ 0, le membre de gauche est négatif ou nul : pas de solution. Si x > 0, π/2 − Arctan x = Arctan(1/x), donc l’équation équivaut à Arctan(2x) = Arctan(1/x). Arctan est strictement croissante, donc injective : 2x = 1/x, soit x² = 1/2 et x = √2/2, car x > 0. L’unique solution est √2/2.",
        "explanation": "On ne peut pas prendre la tangente des deux membres, car tan(π/2) n’existe pas. La relation entre Arctan x et Arctan(1/x) contourne la difficulté et permet de raisonner par équivalences."
      }
    ]
  },
  {
    "id": "2BACSMA-math-k6",
    "levelId": "2BACSMA",
    "subjectId": "math",
    "title": "Dérivabilité, dérivée d’une composée et d’une réciproque",
    "lang": "fr",
    "objectives": [
      "Étudier la dérivabilité en un point et l’interpréter graphiquement",
      "Dériver une fonction composée",
      "Dériver une fonction réciproque, une racine n-ième et Arctan(u)"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Entre Marrakech et Ouarzazate, une voiture a parcouru f(t) kilomètres après t heures. Le compteur affiche la vitesse à un instant précis, et non une moyenne : c’est la limite des vitesses moyennes (f(t) − f(a))/(t − a) quand t se rapproche de a. Cette limite est le nombre dérivé."
      },
      {
        "type": "h",
        "text": "1. Dérivabilité en un point"
      },
      {
        "type": "rule",
        "text": "f est dérivable en a si le quotient (f(x) − f(a))/(x − a) admet une limite finie quand x tend vers a. Cette limite est notée f′(a). La tangente à la courbe au point d’abscisse a a pour équation y = f′(a)(x − a) + f(a)."
      },
      {
        "type": "rule",
        "text": "f est dérivable en a si et seulement si elle est dérivable à gauche et à droite en a, avec f′g(a) = f′d(a). Toute fonction dérivable en a est continue en a ; la réciproque est fausse."
      },
      {
        "type": "list",
        "items": [
          "Nombres dérivés à gauche et à droite finis et différents : point anguleux, avec deux demi-tangentes.",
          "Limite infinie du quotient d’un côté, f étant continue en a : demi-tangente verticale."
        ]
      },
      {
        "type": "p",
        "text": "Près de a, une fonction dérivable est bien approchée par sa tangente : f(a + h) ≈ f(a) + h·f′(a) pour h proche de 0."
      },
      {
        "type": "h",
        "text": "2. Dérivée d’une composée"
      },
      {
        "type": "rule",
        "text": "Si f est dérivable sur I, si g est dérivable sur J et si f(I) ⊂ J, alors g∘f est dérivable sur I et (g∘f)′(x) = f′(x) × g′(f(x))."
      },
      {
        "type": "list",
        "items": [
          "(uⁿ)′ = n·u′·uⁿ⁻¹",
          "(√u)′ = u′/(2√u), là où u > 0",
          "(sin u)′ = u′·cos u et (cos u)′ = −u′·sin u",
          "(tan u)′ = u′·(1 + tan² u)"
        ]
      },
      {
        "type": "h",
        "text": "3. Dérivée d’une fonction réciproque"
      },
      {
        "type": "rule",
        "text": "Soit f continue et strictement monotone sur I, et b = f(a). Si f est dérivable en a et si f′(a) ≠ 0, alors f⁻¹ est dérivable en b et (f⁻¹)′(b) = 1/f′(a) = 1/f′(f⁻¹(b))."
      },
      {
        "type": "p",
        "text": "Interprétation : les tangentes aux points symétriques par rapport à y = x ont des coefficients directeurs inverses. Si f′(a) = 0, la courbe de f⁻¹ a une tangente verticale en b : f⁻¹ n’y est pas dérivable."
      },
      {
        "type": "rule",
        "text": "Conséquences : Arctan est dérivable sur ℝ et (Arctan x)′ = 1/(1 + x²), donc (Arctan u)′ = u′/(1 + u²). Pour x > 0, (ⁿ√x)′ = 1/(n·(ⁿ√x)ⁿ⁻¹), et plus généralement (u^r)′ = r·u′·u^(r − 1) pour r rationnel et u > 0."
      },
      {
        "type": "p",
        "text": "Preuve pour Arctan : on pose y = Arctan x, donc x = tan y et (tan)′(y) = 1 + tan² y = 1 + x², qui n’est jamais nul. L’inverse donne 1/(1 + x²)."
      },
      {
        "type": "h",
        "text": "4. Méthode"
      },
      {
        "type": "list",
        "items": [
          "Identifier la fonction intérieure u et la fonction extérieure.",
          "Calculer u′.",
          "Appliquer la formule, puis simplifier et factoriser pour étudier le signe.",
          "En un point où la formule ne s’applique pas (racine nulle, raccord, valeur absolue), revenir au taux d’accroissement."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1 (en un point). f(x) = x·|x| en 0 : (f(x) − f(0))/x = |x|, qui tend vers 0. f est dérivable en 0 et f′(0) = 0. En revanche, g(x) = |x| donne un quotient égal à −1 à gauche et à 1 à droite : point anguleux."
      },
      {
        "type": "example",
        "text": "Exemple 2 (composée). f(x) = √(1 + cos² x). u = 1 + cos² x > 0 et u′ = 2 × (−sin x) × cos x = −sin 2x. Donc f′(x) = −sin 2x/(2√(1 + cos² x))."
      },
      {
        "type": "example",
        "text": "Exemple 3 (réciproque). f(x) = x³ + x est une bijection de ℝ sur ℝ, avec f′(x) = 3x² + 1 ≠ 0. Calculons (f⁻¹)′(2). D’abord, f(1) = 2, donc f⁻¹(2) = 1. Ensuite, (f⁻¹)′(2) = 1/f′(1) = 1/4."
      },
      {
        "type": "example",
        "text": "Exemple 4 (Arctan). f(x) = Arctan((x − 1)/(x + 1)) pour x > −1. u′ = 2/(x + 1)². f′(x) = [2/(x + 1)²]/[1 + (x − 1)²/(x + 1)²] = 2/((x + 1)² + (x − 1)²) = 2/(2x² + 2) = 1/(1 + x²). Donc f et Arctan diffèrent d’une constante sur ]−1, +∞[. En x = 0 : f(0) = Arctan(−1) = −π/4. Ainsi f(x) = Arctan x − π/4."
      },
      {
        "type": "example",
        "text": "Exemple 5 (racine cubique). f(x) = ³√(x² + 1) = (x² + 1)^(1/3). f′(x) = (1/3) × 2x × (x² + 1)^(−2/3) = 2x/(3·(³√(x² + 1))²)."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Oublier le facteur u′ : la dérivée de sin(3x) est 3·cos(3x).",
          "Écrire (f⁻¹)′(b) = 1/f′(b) : il faut évaluer f′ en a = f⁻¹(b), pas en b.",
          "Dire que √x est dérivable en 0 : le quotient √x/x = 1/√x tend vers +∞."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Dérivable en a : limite finie du taux d’accroissement. Composée : f′ × (g′∘f). Réciproque : inverse de f′ prise en l’antécédent. Retiens surtout (Arctan u)′ = u′/(1 + u²)."
      },
      {
        "type": "tip",
        "text": "Pour une dérivée compliquée, entoure la fonction intérieure u au crayon et écris u′ à côté avant toute chose. Le calcul se déroule ensuite tranquillement."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "f(x) = (2x − 1)⁴. Calcule f′(1).",
        "answer": 8,
        "explanation": "f′(x) = 4 × 2 × (2x − 1)³ = 8(2x − 1)³. En 1 : 8 × 1 = 8."
      },
      {
        "id": "q2",
        "type": "tf",
        "prompt": "Vrai ou faux : toute fonction continue en a est dérivable en a.",
        "answer": false,
        "explanation": "Faux : x ↦ |x − a| est continue en a, mais ses nombres dérivés à gauche (−1) et à droite (1) y sont différents."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "f(x) = Arctan(3x). Calcule f′(0).",
        "answer": 3,
        "explanation": "f′(x) = 3/(1 + 9x²), donc f′(0) = 3."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "La courbe de x ↦ √x admet au point d’abscisse 0 :",
        "choices": [
          "une demi-tangente horizontale",
          "un point anguleux",
          "aucune demi-tangente",
          "une demi-tangente verticale"
        ],
        "answer": 3,
        "explanation": "√x/x = 1/√x tend vers +∞ quand x tend vers 0⁺, et la fonction est continue à droite en 0 : demi-tangente verticale."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "f(x) = x³ + 2x + 1 est une bijection de ℝ sur ℝ. Calcule (f⁻¹)′(4) (écriture décimale).",
        "answer": 0.2,
        "explanation": "f(1) = 1 + 2 + 1 = 4, donc f⁻¹(4) = 1. f′(x) = 3x² + 2, donc f′(1) = 5. Ainsi (f⁻¹)′(4) = 1/5 = 0,2."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "La dérivée de x ↦ cos(x²) est :",
        "choices": [
          "−sin(x²)",
          "−2x·sin(x²)",
          "2x·cos(x)",
          "−sin(2x)"
        ],
        "answer": 1,
        "explanation": "u = x² et u′ = 2x. (cos u)′ = −u′·sin u = −2x·sin(x²)."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Calcule lim (x→0) ((1 + x)¹⁰ − 1)/x en reconnaissant un nombre dérivé.",
        "answer": 10,
        "explanation": "C’est le nombre dérivé en 0 de f(x) = (1 + x)¹⁰, car f(0) = 1. f′(x) = 10(1 + x)⁹, donc f′(0) = 10."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "f(x) = x² + 1 si x ≤ 1 et f(x) = ax + b si x > 1. Trouve a pour que f soit dérivable en 1.",
        "answer": 2,
        "explanation": "Continuité en 1 : a + b = 2. Dérivabilité : le nombre dérivé à gauche est 2 × 1 = 2, celui à droite est a. Donc a = 2, puis b = 0."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Pour x > 0, la dérivée de ³√x est :",
        "choices": [
          "1/(3·(³√x)²)",
          "3·(³√x)²",
          "1/(3·³√x)",
          "(1/3)·³√x"
        ],
        "answer": 0,
        "explanation": "(x^(1/3))′ = (1/3)·x^(−2/3) = 1/(3·(³√x)²)."
      },
      {
        "id": "q10",
        "type": "tf",
        "prompt": "Vrai ou faux : si f est une bijection dérivable avec f′(a) = 0, alors f⁻¹ est dérivable en f(a).",
        "answer": false,
        "explanation": "Faux. Par exemple, f(x) = x² sur [0, +∞[ a f′(0) = 0, et sa réciproque √x n’est pas dérivable en 0. La tangente à la courbe de f⁻¹ est verticale."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Soit f(x) = Arctan x + Arctan(1/x) sur ]0, +∞[. Calcule f′(x) et retrouve la valeur de f(x).",
        "modelAnswer": "f est dérivable sur ]0, +∞[. f′(x) = 1/(1 + x²) + (−1/x²)/(1 + 1/x²) = 1/(1 + x²) − 1/(x² + 1) = 0. f est donc constante sur l’intervalle ]0, +∞[. En x = 1 : f(1) = π/4 + π/4 = π/2. Donc f(x) = π/2 pour tout x > 0.",
        "explanation": "Une fonction de dérivée nulle sur un intervalle y est constante ; il suffit d’une valeur pour trouver la constante. Il est essentiel de préciser que ]0, +∞[ est un intervalle."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Soit f la restriction de cos à [0, π]. Montre que f admet une réciproque g définie sur [−1, 1], dérivable sur ]−1, 1[, et que g′(x) = −1/√(1 − x²).",
        "modelAnswer": "f est continue sur [0, π] et f′(x) = −sin x < 0 sur ]0, π[ : f est strictement décroissante, avec f(0) = 1 et f(π) = −1. Elle est donc une bijection de [0, π] sur [−1, 1], de réciproque g. Soit x ∈ ]−1, 1[ et y = g(x) ∈ ]0, π[. f′(y) = −sin y ≠ 0, donc g est dérivable en x et g′(x) = −1/sin y. Or sin y > 0 et cos y = x, donc sin y = √(1 − cos² y) = √(1 − x²). Finalement g′(x) = −1/√(1 − x²).",
        "explanation": "On applique la formule de dérivation d’une réciproque, puis on exprime sin y en fonction de x. Le signe de sin y, positif sur ]0, π[, permet de choisir la bonne racine."
      }
    ]
  },
  {
    "id": "2BACSMA-math-k7",
    "levelId": "2BACSMA",
    "subjectId": "math",
    "title": "Théorème de Rolle et théorème des accroissements finis",
    "lang": "fr",
    "objectives": [
      "Énoncer et appliquer le théorème de Rolle",
      "Utiliser le théorème et l’inégalité des accroissements finis pour encadrer",
      "Étudier la convergence d’une suite u(n+1) = f(u(n)) avec ces outils"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Sur l’autoroute Casablanca–Rabat, une voiture passe au premier péage à 10 h 00 et au second, 60 km plus loin, à 10 h 30. Sa vitesse moyenne est de 120 km/h. Peut-on affirmer que son compteur a indiqué exactement 120 km/h à un certain instant ? Oui : c’est le théorème des accroissements finis appliqué à la distance parcourue."
      },
      {
        "type": "h",
        "text": "1. Théorème de Rolle"
      },
      {
        "type": "rule",
        "text": "Si f est continue sur [a, b], dérivable sur ]a, b[ et si f(a) = f(b), alors il existe au moins un c ∈ ]a, b[ tel que f′(c) = 0."
      },
      {
        "type": "p",
        "text": "Interprétation : la courbe admet au moins une tangente horizontale entre a et b. Idée de la preuve : f atteint un minimum et un maximum sur [a, b]. Si f n’est pas constante, l’un des deux est atteint en un point c de ]a, b[, et en un extremum intérieur la dérivée est nulle."
      },
      {
        "type": "p",
        "text": "Conséquence utile : entre deux solutions de f(x) = 0, il y a au moins une solution de f′(x) = 0. Si f′ s’annule exactement k fois sur un intervalle, f s’y annule donc au plus k + 1 fois."
      },
      {
        "type": "h",
        "text": "2. Théorème des accroissements finis (TAF)"
      },
      {
        "type": "rule",
        "text": "Si f est continue sur [a, b] et dérivable sur ]a, b[, alors il existe au moins un c ∈ ]a, b[ tel que f(b) − f(a) = f′(c)·(b − a)."
      },
      {
        "type": "p",
        "text": "Interprétation : en un point c, la tangente est parallèle à la droite (AB), où A(a, f(a)) et B(b, f(b)). Preuve : on applique Rolle à g(x) = f(x) − f(a) − [(f(b) − f(a))/(b − a)]·(x − a), car g(a) = g(b) = 0."
      },
      {
        "type": "h",
        "text": "3. Inégalité des accroissements finis"
      },
      {
        "type": "rule",
        "text": "Si m ≤ f′(x) ≤ M sur ]a, b[, alors m(b − a) ≤ f(b) − f(a) ≤ M(b − a). Si |f′(x)| ≤ k sur un intervalle I, alors |f(x) − f(y)| ≤ k·|x − y| pour tous x, y de I."
      },
      {
        "type": "p",
        "text": "On en déduit le lien entre signe de f′ et variations : f′ > 0 sur I entraîne f strictement croissante sur I ; f′ = 0 sur I entraîne f constante sur I."
      },
      {
        "type": "h",
        "text": "4. Méthode pour un encadrement"
      },
      {
        "type": "list",
        "items": [
          "Choisir la fonction f et l’intervalle [a, b] qui font apparaître f(b) − f(a).",
          "Vérifier les deux hypothèses : continuité sur [a, b], dérivabilité sur ]a, b[.",
          "Écrire le TAF avec c ∈ ]a, b[.",
          "Encadrer f′(c) à partir de a < c < b, puis multiplier par b − a > 0."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1 (trouver c). f(x) = x² − 4x + 3 sur [1, 3]. f(1) = 0 = f(3), f est un polynôme : Rolle s’applique. f′(c) = 2c − 4 = 0 donne c = 2, bien situé dans ]1, 3[."
      },
      {
        "type": "example",
        "text": "Exemple 2 (encadrement d’Arctan). Soit 0 < a < b. Le TAF appliqué à Arctan sur [a, b] donne c ∈ ]a, b[ tel que Arctan b − Arctan a = (b − a)/(1 + c²). Comme 1 + a² < 1 + c² < 1 + b², on obtient (b − a)/(1 + b²) < Arctan b − Arctan a < (b − a)/(1 + a²). Avec a = 1 et b = 4/3 : (1/3)/(25/9) = 3/25 et (1/3)/2 = 1/6, donc π/4 + 3/25 < Arctan(4/3) < π/4 + 1/6."
      },
      {
        "type": "example",
        "text": "Exemple 3 (valeur approchée). Encadrons √101. Avec f(x) = √x sur [100, 101], √101 − 10 = 1/(2√c), où 100 < c < 101. Comme 10 < √c < 11, on a 1/22 < √101 − 10 < 1/20, donc 10,045 < √101 < 10,05."
      },
      {
        "type": "example",
        "text": "Exemple 4 (suite, type examen). u(0) = 0 et u(n+1) = √(u(n) + 2). On pose f(x) = √(x + 2) sur I = [0, +∞[. On a f(I) ⊂ I, donc u(n) ∈ I pour tout n, et f(2) = 2. De plus f′(x) = 1/(2√(x + 2)) ≤ 1/(2√2) ≤ 1/2 sur I. L’inégalité des accroissements finis donne |u(n+1) − 2| = |f(u(n)) − f(2)| ≤ (1/2)·|u(n) − 2|. Par récurrence, |u(n) − 2| ≤ (1/2)ⁿ·|u(0) − 2| = 2·(1/2)ⁿ. Comme (1/2)ⁿ tend vers 0, la suite converge vers 2."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Appliquer Rolle sans vérifier f(a) = f(b), ou sans la dérivabilité : |x| sur [−1, 1] prend la même valeur aux bornes, mais sa dérivée ne s’annule jamais.",
          "Croire que c est unique ou qu’il est au milieu de [a, b] : le théorème affirme seulement son existence.",
          "Oublier les valeurs absolues dans l’inégalité quand on ne sait pas lequel des deux nombres est le plus grand."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Rolle : mêmes valeurs aux bornes, tangente horizontale entre les deux. TAF : tangente parallèle à la corde. Inégalité : une borne sur f′ donne une borne sur l’accroissement de f, d’où des encadrements et des convergences de suites."
      },
      {
        "type": "tip",
        "text": "Écris les hypothèses avant la conclusion, même quand elles semblent évidentes : continuité sur le fermé, dérivabilité sur l’ouvert. Cette habitude te fera gagner des points à chaque devoir."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "f(x) = x² − 6x + 1 sur [1, 5]. Trouve le réel c du théorème de Rolle.",
        "answer": 3,
        "explanation": "f(1) = −4 et f(5) = 25 − 30 + 1 = −4. f′(c) = 2c − 6 = 0 donne c = 3 ∈ ]1, 5[."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "f(x) = x² sur [2, 6]. Trouve le réel c du théorème des accroissements finis.",
        "answer": 4,
        "explanation": "(f(6) − f(2))/(6 − 2) = (36 − 4)/4 = 8. f′(c) = 2c = 8, donc c = 4."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "f(x) = √x sur [1, 9]. Trouve le réel c du théorème des accroissements finis.",
        "answer": 4,
        "explanation": "(3 − 1)/(9 − 1) = 1/4. f′(c) = 1/(2√c) = 1/4 donne √c = 2, donc c = 4. Ce n’est pas le milieu de l’intervalle."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "f(x) = x³ sur [0, 3]. Le réel c du théorème des accroissements finis est :",
        "choices": [
          "1,5",
          "3",
          "√3",
          "9"
        ],
        "answer": 2,
        "explanation": "(27 − 0)/3 = 9 = 3c², donc c² = 3 et c = √3, car c ∈ ]0, 3[."
      },
      {
        "id": "q5",
        "type": "tf",
        "prompt": "Vrai ou faux : le théorème de Rolle s’applique à f(x) = |x| sur [−1, 1].",
        "answer": false,
        "explanation": "Faux : f(−1) = f(1) et f est continue, mais elle n’est pas dérivable en 0. D’ailleurs, f′ vaut −1 ou 1 et ne s’annule jamais."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "Graphiquement, le théorème des accroissements finis affirme qu’en un point de ]a, b[ la tangente est :",
        "choices": [
          "horizontale",
          "parallèle à la droite (AB)",
          "perpendiculaire à la droite (AB)",
          "verticale"
        ],
        "answer": 1,
        "explanation": "f′(c) est égal à (f(b) − f(a))/(b − a), qui est le coefficient directeur de la droite (AB). Les deux droites sont donc parallèles."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "f est continue sur [0, 4], dérivable sur ]0, 4[, f(0) = 2 et f′(x) ≤ 3 sur ]0, 4[. Quelle est la plus grande valeur possible de f(4) ?",
        "answer": 14,
        "explanation": "f(4) − f(0) ≤ 3 × (4 − 0) = 12, donc f(4) ≤ 14. Cette valeur est atteinte par f(x) = 3x + 2."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "f est dérivable sur ℝ et f′ s’annule exactement 2 fois. Combien de solutions l’équation f(x) = 0 peut-elle avoir au maximum ?",
        "answer": 3,
        "explanation": "Entre deux solutions consécutives de f(x) = 0, Rolle donne un zéro de f′. Avec 4 solutions, f′ aurait au moins 3 zéros : impossible. Le maximum est 3, atteint par exemple avec x³ − 3x."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "Pour tous réels a et b, l’inégalité des accroissements finis appliquée à sin donne :",
        "choices": [
          "|sin a − sin b| ≤ |a − b|",
          "|sin a − sin b| ≥ |a − b|",
          "|sin a − sin b| = |a − b|",
          "sin a − sin b ≤ 0"
        ],
        "answer": 0,
        "explanation": "|sin′ x| = |cos x| ≤ 1 pour tout x, donc k = 1 convient : |sin a − sin b| ≤ |a − b|."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Une suite vérifie |u(n) − 2| ≤ 2·(1/2)ⁿ. Quel est le plus petit n pour lequel cette majoration garantit |u(n) − 2| ≤ 0,001 ?",
        "answer": 11,
        "explanation": "On veut 2/2ⁿ ≤ 1/1000, soit 2ⁿ ≥ 2000. Or 2¹⁰ = 1024 et 2¹¹ = 2048. Donc n = 11."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Montre que, pour tout entier n ≥ 1, 1/(2√(n + 1)) < √(n + 1) − √n < 1/(2√n).",
        "modelAnswer": "La fonction f(x) = √x est continue sur [n, n + 1] et dérivable sur ]n, n + 1[, avec f′(x) = 1/(2√x). D’après le TAF, il existe c ∈ ]n, n + 1[ tel que √(n + 1) − √n = f′(c) × 1 = 1/(2√c). Comme n < c < n + 1, on a √n < √c < √(n + 1), donc 1/(2√(n + 1)) < 1/(2√c) < 1/(2√n). C’est l’encadrement demandé.",
        "explanation": "La différence √(n + 1) − √n suggère la fonction racine sur [n, n + 1]. On encadre ensuite f′(c), en faisant attention au passage à l’inverse, qui change le sens des inégalités."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Soit a, b, c trois réels. Montre que l’équation 4ax³ + 3bx² + 2cx = a + b + c admet au moins une solution dans ]0, 1[.",
        "modelAnswer": "On pose F(x) = ax⁴ + bx³ + cx² − (a + b + c)x. F est un polynôme, donc continue sur [0, 1] et dérivable sur ]0, 1[. F(0) = 0 et F(1) = a + b + c − (a + b + c) = 0. D’après le théorème de Rolle, il existe t ∈ ]0, 1[ tel que F′(t) = 0, soit 4at³ + 3bt² + 2ct − (a + b + c) = 0. Ce réel t est solution de l’équation.",
        "explanation": "L’équation est de la forme F′(x) = 0. On cherche donc une primitive F du membre de gauche moins celui de droite, puis on vérifie F(0) = F(1)."
      }
    ]
  }
];
