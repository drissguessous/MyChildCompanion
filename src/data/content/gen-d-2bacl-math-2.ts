import type { Chapter } from '../types';

export const GEN_D_2BACL_MATH_2: Chapter[] = [
  {
    "id": "2BACL-math-l7",
    "levelId": "2BACL",
    "subjectId": "math",
    "title": "Étude des fonctions rationnelles",
    "lang": "fr",
    "objectives": [
      "Déterminer l’ensemble de définition et les limites d’une fonction rationnelle",
      "Reconnaître les asymptotes",
      "Calculer la dérivée, dresser le tableau de variations et tracer la courbe"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Ghada dirige une petite coopérative de tapis à Azilal. Pour x tapis fabriqués dans le mois, le coût moyen d’un tapis, en centaines de dirhams, est f(x) = x + 100/x. Avec très peu de tapis, chaque tapis coûte cher, car les frais fixes sont mal partagés ; avec trop de tapis, le coût remonte. Combien faut-il en fabriquer pour que le coût moyen soit le plus bas ? L’étude de la fonction f va répondre."
      },
      {
        "type": "h",
        "text": "1. Fonction rationnelle et ensemble de définition"
      },
      {
        "type": "rule",
        "text": "Une fonction rationnelle est un quotient de deux polynômes : f(x) = P(x)/Q(x). Elle est définie pour tout réel x tel que Q(x) ≠ 0."
      },
      {
        "type": "p",
        "text": "Exemple : f(x) = (2x + 1)/(x − 1) est définie si x ≠ 1. On écrit D = ]−∞, 1[ ∪ ]1, +∞[."
      },
      {
        "type": "h",
        "text": "2. Limites et asymptotes"
      },
      {
        "type": "rule",
        "text": "En +∞ et en −∞, une fonction rationnelle a la même limite que le quotient de ses termes de plus haut degré."
      },
      {
        "type": "p",
        "text": "En une valeur a qui annule le dénominateur mais pas le numérateur, la limite est +∞ ou −∞. On trouve le signe en étudiant le signe du dénominateur à droite et à gauche de a."
      },
      {
        "type": "rule",
        "text": "Si f tend vers +∞ ou −∞ en a, la droite x = a est une asymptote verticale. Si f tend vers un réel L en +∞ ou −∞, la droite y = L est une asymptote horizontale."
      },
      {
        "type": "p",
        "text": "Quand on peut écrire f(x) = ax + b + g(x), avec a ≠ 0 et g(x) qui tend vers 0 à l’infini, la droite y = ax + b est une asymptote oblique."
      },
      {
        "type": "h",
        "text": "3. Dérivée et variations"
      },
      {
        "type": "rule",
        "text": "(u/v)′ = (u′v − uv′)/v². Cas particulier : la dérivée de (ax + b)/(cx + d) est (ad − bc)/(cx + d)²."
      },
      {
        "type": "p",
        "text": "Le dénominateur v² est toujours positif : le signe de f′(x) est donc celui du numérateur. Si f′ > 0 sur un intervalle, f y est strictement croissante ; si f′ < 0, f y est strictement décroissante."
      },
      {
        "type": "h",
        "text": "4. Méthode : plan d’étude"
      },
      {
        "type": "list",
        "items": [
          "1. Ensemble de définition.",
          "2. Limites aux bornes, puis asymptotes.",
          "3. Dérivée et signe de la dérivée.",
          "4. Tableau de variations.",
          "5. Points utiles : intersections avec les axes, tangente demandée.",
          "6. Tracé : les asymptotes d’abord, les points ensuite, la courbe à la fin."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. f(x) = (2x + 1)/(x − 1). D = ℝ privé de 1. À l’infini : 2x/x = 2, donc y = 2 est asymptote horizontale. En 1 : le numérateur tend vers 3 > 0 ; à droite x − 1 > 0, limite +∞ ; à gauche x − 1 < 0, limite −∞. La droite x = 1 est asymptote verticale. f′(x) = (2 × (−1) − 1 × 1)/(x − 1)² = −3/(x − 1)² < 0 : f est strictement décroissante sur ]−∞, 1[ et sur ]1, +∞[. La courbe coupe les axes en (0, −1) et (−1/2, 0)."
      },
      {
        "type": "example",
        "text": "Exemple 2 (tangente). Pour la même fonction, au point d’abscisse 0 : f(0) = −1 et f′(0) = −3. La tangente a pour équation y = f′(0)(x − 0) + f(0), soit y = −3x − 1."
      },
      {
        "type": "example",
        "text": "Exemple 3 (coopérative). f(x) = x + 100/x sur ]0, +∞[. En 0⁺, 100/x tend vers +∞ : x = 0 est asymptote verticale. En +∞, 100/x tend vers 0 : y = x est asymptote oblique. f′(x) = 1 − 100/x² = (x² − 100)/x² = (x − 10)(x + 10)/x². Comme x > 0, f′(x) a le signe de x − 10 : f décroît sur ]0, 10] et croît sur [10, +∞[. Le minimum est f(10) = 10 + 10 = 20. Ghada doit fabriquer 10 tapis : le coût moyen est alors de 20 centaines, soit 2000 DH."
      },
      {
        "type": "example",
        "text": "Exemple 4. f(x) = (x² − 3x + 3)/(x − 1). On vérifie que f(x) = x − 2 + 1/(x − 1), donc y = x − 2 est asymptote oblique. f′(x) = 1 − 1/(x − 1)² = ((x − 1)² − 1)/(x − 1)² = x(x − 2)/(x − 1)². f croît sur ]−∞, 0], décroît sur [0, 1[, décroît sur ]1, 2] et croît sur [2, +∞[. Maximum local f(0) = −3, minimum local f(2) = 1."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Écrire « f est décroissante sur ℝ privé de 1 » : on donne les variations sur chaque intervalle séparément. Dans l’exemple 1, f(0) = −1 et f(2) = 5, alors que 0 < 2.",
          "Inverser u′v et uv′ dans la formule du quotient.",
          "Oublier les parenthèses devant un signe moins.",
          "Confondre asymptote verticale (x = …) et horizontale (y = …)."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Domaine, limites, asymptotes, dérivée, tableau, courbe : toujours dans cet ordre. Le signe de la dérivée se lit sur son numérateur."
      },
      {
        "type": "tip",
        "text": "Le plan d’étude ne change jamais d’un exercice à l’autre. Recopie-le sur une fiche : il te guidera le jour de l’examen."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Quelle valeur de x faut-il exclure de l’ensemble de définition de f(x) = (3x − 1)/(x − 4) ?",
        "answer": 4,
        "explanation": "Le dénominateur s’annule quand x − 4 = 0, c’est-à-dire x = 4."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "La droite y = L est asymptote horizontale à la courbe de f(x) = (6x + 1)/(2x − 5). Donne L.",
        "answer": 3,
        "explanation": "À l’infini, f(x) se comporte comme 6x/(2x) = 3. Donc L = 3."
      },
      {
        "id": "q3",
        "type": "qcm",
        "prompt": "L’asymptote verticale de la courbe de f(x) = (x + 1)/(x + 2) est :",
        "choices": [
          "y = 1",
          "x = −2",
          "x = 2",
          "x = −1"
        ],
        "answer": 1,
        "explanation": "Le dénominateur s’annule en −2 et le numérateur y vaut −1 ≠ 0. La limite en −2 est infinie, donc x = −2 est asymptote verticale."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "La dérivée de f(x) = (x + 3)/(x − 2) est :",
        "choices": [
          "5/(x − 2)²",
          "1/(x − 2)²",
          "−5/(x − 2)²",
          "−5/(x − 2)"
        ],
        "answer": 2,
        "explanation": "(1 × (x − 2) − (x + 3) × 1)/(x − 2)² = (x − 2 − x − 3)/(x − 2)² = −5/(x − 2)²."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "f(x) = (3x + 1)/(x + 1). Calcule f′(0).",
        "answer": 2,
        "explanation": "f′(x) = (3 × 1 − 1 × 1)/(x + 1)² = 2/(x + 1)². En 0 : 2/1 = 2."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "Quelle est la limite de f(x) = (x + 3)/(x − 2) quand x tend vers 2 par valeurs supérieures ?",
        "choices": [
          "+∞",
          "−∞",
          "1",
          "5"
        ],
        "answer": 0,
        "explanation": "Le numérateur tend vers 5 > 0 et, pour x > 2, le dénominateur est positif et tend vers 0. La limite est +∞."
      },
      {
        "id": "q7",
        "type": "tf",
        "prompt": "Vrai ou faux : si f′(x) < 0 sur ]−∞, 2[ et sur ]2, +∞[, alors f est décroissante sur la réunion de ces deux intervalles.",
        "answer": false,
        "explanation": "Faux. Avec f(x) = (x + 3)/(x − 2), f(1) = −4 et f(3) = 6 : on a 1 < 3 mais f(1) < f(3). On donne les variations intervalle par intervalle."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "f(x) = x + 9/x sur ]0, +∞[. Pour quelle valeur de x la fonction atteint-elle son minimum ?",
        "answer": 3,
        "explanation": "f′(x) = 1 − 9/x² = (x² − 9)/x². Sur ]0, +∞[, f′ est négative avant 3 et positive après 3. Le minimum est atteint en x = 3."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Avec la même fonction f(x) = x + 9/x sur ]0, +∞[, quelle est la valeur du minimum ?",
        "answer": 6,
        "explanation": "f(3) = 3 + 9/3 = 3 + 3 = 6."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "En quelle abscisse la courbe de f(x) = (2x − 8)/(x + 1) coupe-t-elle l’axe des abscisses ?",
        "answer": 4,
        "explanation": "f(x) = 0 quand le numérateur est nul : 2x − 8 = 0, donc x = 4, et le dénominateur vaut alors 5 ≠ 0."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Étudie la fonction f(x) = (x + 2)/(x − 1) : domaine, limites, asymptotes, dérivée, variations, intersections avec les axes.",
        "modelAnswer": "D = ]−∞, 1[ ∪ ]1, +∞[. À l’infini, f tend vers 1 : y = 1 est asymptote horizontale. En 1, le numérateur tend vers 3 > 0 : la limite est +∞ à droite et −∞ à gauche, donc x = 1 est asymptote verticale. f′(x) = ((x − 1) − (x + 2))/(x − 1)² = −3/(x − 1)² < 0 : f est strictement décroissante sur ]−∞, 1[ et sur ]1, +∞[. Axe des abscisses : x = −2. Axe des ordonnées : f(0) = −2.",
        "explanation": "On suit le plan d’étude dans l’ordre. Le signe de la dérivée est immédiat, car son numérateur est la constante −3."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Soit f(x) = x + 4/x sur ]0, +∞[. Dresse son tableau de variations, puis donne l’équation de la tangente au point d’abscisse 1.",
        "modelAnswer": "f′(x) = 1 − 4/x² = (x − 2)(x + 2)/x². Sur ]0, +∞[, f′(x) a le signe de x − 2. f tend vers +∞ en 0⁺, décroît sur ]0, 2] jusqu’au minimum f(2) = 4, puis croît sur [2, +∞[ vers +∞. En 1 : f(1) = 5 et f′(1) = −3. Tangente : y = −3(x − 1) + 5, soit y = −3x + 8.",
        "explanation": "On factorise la dérivée pour lire son signe. Pour la tangente, on applique y = f′(a)(x − a) + f(a) avec a = 1."
      }
    ]
  },
  {
    "id": "2BACL-math-l8",
    "levelId": "2BACL",
    "subjectId": "math",
    "title": "Fonctions primitives",
    "lang": "fr",
    "objectives": [
      "Vérifier qu’une fonction est une primitive d’une autre",
      "Calculer des primitives à l’aide du tableau usuel",
      "Trouver la primitive qui vérifie une condition donnée"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "À Tinghir, Belaid remplit un bassin d’irrigation. Le débit de la pompe augmente : au bout de t minutes, il est de 6t + 10 litres par minute. Quel volume d’eau y a-t-il dans le bassin après 5 minutes ? On connaît la vitesse de remplissage, c’est-à-dire la dérivée du volume. Il faut faire le chemin inverse de la dérivation : chercher une primitive."
      },
      {
        "type": "h",
        "text": "1. Définition"
      },
      {
        "type": "rule",
        "text": "F est une primitive de f sur un intervalle I si F est dérivable sur I et si F′(x) = f(x) pour tout x de I."
      },
      {
        "type": "p",
        "text": "Exemple : F(x) = x³ est une primitive de f(x) = 3x² sur ℝ, car F′(x) = 3x². La fonction x³ + 7 en est une autre, car la dérivée de 7 est 0."
      },
      {
        "type": "rule",
        "text": "Toute fonction continue sur un intervalle I admet des primitives sur I. Si F est l’une d’elles, toutes les autres sont les fonctions x ↦ F(x) + k, où k est un réel constant."
      },
      {
        "type": "rule",
        "text": "Il existe une seule primitive de f sur I qui prend une valeur donnée y₀ en un point donné x₀ de I. Cette condition permet de calculer k."
      },
      {
        "type": "h",
        "text": "2. Tableau des primitives usuelles"
      },
      {
        "type": "list",
        "items": [
          "f(x) = a (constante) : F(x) = ax + k",
          "f(x) = x : F(x) = x²/2 + k",
          "f(x) = xⁿ, n entier naturel : F(x) = xⁿ⁺¹/(n + 1) + k",
          "f(x) = 1/x², sur ]0, +∞[ ou ]−∞, 0[ : F(x) = −1/x + k",
          "f(x) = 1/√x, sur ]0, +∞[ : F(x) = 2√x + k"
        ]
      },
      {
        "type": "h",
        "text": "3. Opérations et formes composées"
      },
      {
        "type": "p",
        "text": "Si F et G sont des primitives de f et de g, alors F + G est une primitive de f + g, et a·F est une primitive de a·f (a réel). On peut donc traiter un polynôme terme par terme."
      },
      {
        "type": "list",
        "items": [
          "u′ × uⁿ a pour primitive uⁿ⁺¹/(n + 1)",
          "u′/u² a pour primitive −1/u (u ne s’annule pas)",
          "u′/√u a pour primitive 2√u (u > 0)"
        ]
      },
      {
        "type": "h",
        "text": "4. Méthode"
      },
      {
        "type": "list",
        "items": [
          "Étape 1 : reconnaître une ligne du tableau, ou une forme avec u et u′.",
          "Étape 2 : si besoin, ajuster avec un coefficient constant.",
          "Étape 3 : écrire F(x) + k.",
          "Étape 4 : utiliser la condition donnée pour trouver k.",
          "Étape 5 : vérifier en dérivant."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1 (bassin). Le volume V vérifie V′(t) = 6t + 10. Donc V(t) = 6 × t²/2 + 10t + k = 3t² + 10t + k. Le bassin est vide au départ : V(0) = 0, donc k = 0. Après 5 minutes : V(5) = 3 × 25 + 50 = 125 litres."
      },
      {
        "type": "example",
        "text": "Exemple 2 (polynôme et condition). f(x) = 3x² − 4x + 5, avec F(1) = 2. Terme par terme : F(x) = x³ − 2x² + 5x + k. F(1) = 1 − 2 + 5 + k = 4 + k = 2, donc k = −2. Ainsi F(x) = x³ − 2x² + 5x − 2. Vérification : F′(x) = 3x² − 4x + 5."
      },
      {
        "type": "example",
        "text": "Exemple 3 (forme u′uⁿ). f(x) = 2x(x² + 1)³. Avec u = x² + 1, u′ = 2x : f = u′ × u³. Une primitive est u⁴/4, donc F(x) = (x² + 1)⁴/4."
      },
      {
        "type": "example",
        "text": "Exemple 4 (coefficient à ajuster). f(x) = (3x + 2)⁴. Avec u = 3x + 2, u′ = 3. Il manque le facteur 3 : f = (1/3) × u′ × u⁴. Donc F(x) = (1/3) × (3x + 2)⁵/5 = (3x + 2)⁵/15."
      },
      {
        "type": "example",
        "text": "Exemple 5 (forme u′/u²). f(x) = (2x + 1)/(x² + x + 1)². Ici u = x² + x + 1, qui ne s’annule jamais (discriminant −3), et u′ = 2x + 1. Donc F(x) = −1/(x² + x + 1)."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Dériver au lieu de chercher une primitive : une primitive de x² est x³/3, et non 2x.",
          "Oublier la constante k.",
          "Multiplier les primitives : une primitive de f × g n’est pas F × G. On développe d’abord, ou on cherche une forme avec u et u′."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Chercher une primitive, c’est remonter de la dérivée à la fonction. Il y en a une infinité, qui diffèrent d’une constante ; une condition en désigne une seule. La dérivation fournit toujours une vérification."
      },
      {
        "type": "tip",
        "text": "Tu as un contrôle automatique à portée de main : dérive ta réponse. Si tu retrouves f, tu peux passer à la suite avec confiance."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "Une primitive de f(x) = 4x³ sur ℝ est :",
        "choices": [
          "12x²",
          "x⁴",
          "4x⁴",
          "x³"
        ],
        "answer": 1,
        "explanation": "La dérivée de x⁴ est 4x³. La réponse 12x² est la dérivée de f, pas une primitive."
      },
      {
        "id": "q2",
        "type": "tf",
        "prompt": "Vrai ou faux : la fonction F(x) = x³ + 7 est une primitive de f(x) = 3x² sur ℝ.",
        "answer": true,
        "explanation": "Vrai : F′(x) = 3x² + 0 = 3x²."
      },
      {
        "id": "q3",
        "type": "tf",
        "prompt": "Vrai ou faux : une fonction continue sur un intervalle a une seule primitive.",
        "answer": false,
        "explanation": "Faux : elle en a une infinité, F(x) + k. Une seule vérifie une condition donnée, comme F(0) = 1."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "F est la primitive de f(x) = 2x + 3 telle que F(0) = 1. Calcule F(2).",
        "answer": 11,
        "explanation": "F(x) = x² + 3x + k, et F(0) = k = 1. Donc F(2) = 4 + 6 + 1 = 11."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "Une primitive de f(x) = 1/x² sur ]0, +∞[ est :",
        "choices": [
          "1/x",
          "−2/x³",
          "2/x",
          "−1/x"
        ],
        "answer": 3,
        "explanation": "La dérivée de 1/x est −1/x², donc celle de −1/x est 1/x²."
      },
      {
        "id": "q6",
        "type": "number",
        "prompt": "F est la primitive de f(x) = 6x² telle que F(1) = 5. Calcule F(2).",
        "answer": 19,
        "explanation": "F(x) = 2x³ + k. F(1) = 2 + k = 5, donc k = 3. F(2) = 16 + 3 = 19."
      },
      {
        "id": "q7",
        "type": "qcm",
        "prompt": "Une primitive de f(x) = 3x²(x³ + 1)² est :",
        "choices": [
          "(x³ + 1)³/3",
          "(x³ + 1)³",
          "x³(x³ + 1)³",
          "2(x³ + 1)"
        ],
        "answer": 0,
        "explanation": "Avec u = x³ + 1 et u′ = 3x², f = u′u². Une primitive est u³/3."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "F(x) = x² − x + k vérifie F(3) = 10. Trouve k.",
        "answer": 4,
        "explanation": "F(3) = 9 − 3 + k = 6 + k = 10, donc k = 4."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Une voiture accélère : elle roule à la vitesse v(t) = 4t + 2 (en m/s). À t = 0, la distance parcourue est nulle. Quelle distance a-t-elle parcourue à t = 5 s ?",
        "answer": 60,
        "unit": "m",
        "explanation": "La distance est la primitive de v nulle en 0 : d(t) = 2t² + 2t. d(5) = 50 + 10 = 60 m."
      },
      {
        "id": "q10",
        "type": "qcm",
        "prompt": "Une primitive de f(x) = 1/√x sur ]0, +∞[ est :",
        "choices": [
          "√x",
          "1/(2√x)",
          "2√x",
          "−2/√x"
        ],
        "answer": 2,
        "explanation": "La dérivée de √x est 1/(2√x), donc celle de 2√x est 1/√x."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Détermine la primitive F de f(x) = x² − 3x + 2 sur ℝ telle que F(0) = 1.",
        "modelAnswer": "F(x) = x³/3 − 3x²/2 + 2x + k. F(0) = k = 1. Donc F(x) = x³/3 − 3x²/2 + 2x + 1.",
        "explanation": "On prend une primitive de chaque terme, puis la condition donne k. Vérification : F′(x) = x² − 3x + 2."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Soit f(x) = (x² + 2)/x² sur ]0, +∞[. Détermine la primitive F de f telle que F(1) = 3.",
        "modelAnswer": "On sépare : f(x) = 1 + 2/x². Donc F(x) = x − 2/x + k. F(1) = 1 − 2 + k = 3, donc k = 4. Ainsi F(x) = x − 2/x + 4.",
        "explanation": "On ne prend pas séparément les primitives du numérateur et du dénominateur : on transforme d’abord le quotient en somme. Vérification : F′(x) = 1 + 2/x²."
      }
    ]
  },
  {
    "id": "2BACL-math-l9",
    "levelId": "2BACL",
    "subjectId": "math",
    "title": "Logarithme népérien : définition et propriétés algébriques",
    "lang": "fr",
    "objectives": [
      "Connaître la définition de ln et ses valeurs remarquables",
      "Utiliser les propriétés algébriques pour simplifier",
      "Déterminer l’ensemble de définition d’une expression avec ln"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Avant les calculatrices, multiplier de grands nombres prenait des heures aux astronomes et aux navigateurs. Au début du XVIIe siècle, l’Écossais John Napier (Neper) a construit des tables qui transformaient les multiplications en additions, bien plus simples. La fonction logarithme népérien porte son nom et possède exactement cette propriété."
      },
      {
        "type": "h",
        "text": "1. Définition"
      },
      {
        "type": "p",
        "text": "La fonction x ↦ 1/x est continue sur ]0, +∞[, donc elle y admet des primitives. Parmi elles, une seule s’annule en 1."
      },
      {
        "type": "rule",
        "text": "La fonction logarithme népérien, notée ln, est la primitive de x ↦ 1/x sur ]0, +∞[ qui s’annule en 1. Donc ln est définie sur ]0, +∞[, ln 1 = 0 et ln′(x) = 1/x."
      },
      {
        "type": "p",
        "text": "Comme 1/x > 0 sur ]0, +∞[, la fonction ln est strictement croissante. On en déduit son signe :"
      },
      {
        "type": "list",
        "items": [
          "si 0 < x < 1, alors ln x < 0 ;",
          "si x = 1, alors ln x = 0 ;",
          "si x > 1, alors ln x > 0."
        ]
      },
      {
        "type": "h",
        "text": "2. Propriétés algébriques"
      },
      {
        "type": "rule",
        "text": "Pour a > 0 et b > 0 : ln(ab) = ln a + ln b ; ln(1/b) = −ln b ; ln(a/b) = ln a − ln b."
      },
      {
        "type": "rule",
        "text": "Pour a > 0 : ln(aⁿ) = n·ln a pour tout entier relatif n, et ln(√a) = (1/2)·ln a."
      },
      {
        "type": "p",
        "text": "Le logarithme transforme donc un produit en somme, un quotient en différence et une puissance en multiplication."
      },
      {
        "type": "h",
        "text": "3. Le nombre e"
      },
      {
        "type": "rule",
        "text": "Il existe un unique réel, noté e, tel que ln e = 1. On a e ≈ 2,718. Pour tout entier relatif n, ln(eⁿ) = n."
      },
      {
        "type": "h",
        "text": "4. Ensemble de définition"
      },
      {
        "type": "p",
        "text": "ln(u(x)) existe si et seulement si u(x) > 0. Par exemple, ln(2x − 6) existe si 2x − 6 > 0, donc si x > 3. S’il y a plusieurs logarithmes, toutes les conditions doivent être vérifiées en même temps."
      },
      {
        "type": "h",
        "text": "5. Méthode pour simplifier"
      },
      {
        "type": "list",
        "items": [
          "Décomposer les nombres en produits de facteurs premiers : 12 = 2² × 3.",
          "Écrire les racines avec le coefficient 1/2 et les inverses avec un signe moins.",
          "Appliquer les propriétés, puis regrouper les termes en ln 2, ln 3, etc."
        ]
      },
      {
        "type": "h",
        "text": "6. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. ln 12 = ln(2² × 3) = ln(2²) + ln 3 = 2·ln 2 + ln 3. Avec ln 2 ≈ 0,69 et ln 3 ≈ 1,10, on trouve ln 12 ≈ 2,48."
      },
      {
        "type": "example",
        "text": "Exemple 2. A = ln 8 + ln(1/4) = 3·ln 2 − 2·ln 2 = ln 2. Autre chemin : A = ln(8 × 1/4) = ln 2. Les deux méthodes concordent."
      },
      {
        "type": "example",
        "text": "Exemple 3. B = ln(e² × √e) = ln(e²) + ln(√e) = 2 + 1/2 = 5/2."
      },
      {
        "type": "example",
        "text": "Exemple 4. C = 2·ln 3 + ln 5 − ln 15 = ln 9 + ln 5 − ln 15 = ln(45/15) = ln 3. On a d’abord fait entrer le coefficient 2 dans le logarithme sous forme de puissance."
      },
      {
        "type": "example",
        "text": "Exemple 5 (domaine). Pour ln(x − 1) + ln(x + 2), il faut x − 1 > 0 et x + 2 > 0, soit x > 1 et x > −2. Les deux conditions ensemble donnent x > 1 : D = ]1, +∞[."
      },
      {
        "type": "h",
        "text": "7. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Écrire ln(a + b) = ln a + ln b : c’est faux. Par exemple, ln(1 + 1) = ln 2 ≈ 0,69, mais ln 1 + ln 1 = 0.",
          "Confondre ln(a/b) et (ln a)/(ln b).",
          "Confondre (ln a)² et ln(a²) = 2·ln a.",
          "Calculer ln 0 ou ln(−3) : ces nombres n’existent pas."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "ln existe pour x > 0, ln 1 = 0, ln e = 1. Produit → somme, quotient → différence, puissance → coefficient. Le signe de ln x dépend de la position de x par rapport à 1."
      },
      {
        "type": "tip",
        "text": "Récite les trois formules comme une petite phrase : « produit, somme ; quotient, différence ; puissance, devant ». Elles te serviront dans tout le semestre."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Calcule ln 1.",
        "answer": 0,
        "explanation": "Par définition, ln est la primitive de 1/x qui s’annule en 1 : ln 1 = 0."
      },
      {
        "id": "q2",
        "type": "qcm",
        "prompt": "Pour a > 0 et b > 0, ln(ab) est égal à :",
        "choices": [
          "ln a × ln b",
          "ln(a + b)",
          "ln a + ln b",
          "a·ln b"
        ],
        "answer": 2,
        "explanation": "Le logarithme transforme un produit en somme."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "Calcule ln(e⁵).",
        "answer": 5,
        "explanation": "ln(e⁵) = 5 × ln e = 5 × 1 = 5."
      },
      {
        "id": "q4",
        "type": "tf",
        "prompt": "Vrai ou faux : ln(0,4) est négatif.",
        "answer": true,
        "explanation": "Vrai : 0 < 0,4 < 1, et ln x < 0 quand x est compris entre 0 et 1."
      },
      {
        "id": "q5",
        "type": "number",
        "prompt": "ln 32 = n·ln 2. Trouve n.",
        "answer": 5,
        "explanation": "32 = 2⁵, donc ln 32 = 5·ln 2."
      },
      {
        "id": "q6",
        "type": "qcm",
        "prompt": "ln 18 est égal à :",
        "choices": [
          "2·ln 3 + ln 2",
          "2·ln 9",
          "ln 9 × ln 2",
          "3·ln 2 + ln 3"
        ],
        "answer": 0,
        "explanation": "18 = 2 × 3², donc ln 18 = ln 2 + 2·ln 3."
      },
      {
        "id": "q7",
        "type": "tf",
        "prompt": "Vrai ou faux : ln(2 + 3) = ln 2 + ln 3.",
        "answer": false,
        "explanation": "Faux : ln 2 + ln 3 = ln(2 × 3) = ln 6, et non ln 5."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Calcule ln(e³) − ln(1/e).",
        "answer": 4,
        "explanation": "ln(e³) = 3 et ln(1/e) = −ln e = −1. Donc 3 − (−1) = 4."
      },
      {
        "id": "q9",
        "type": "qcm",
        "prompt": "L’ensemble de définition de x ↦ ln(5 − x) est :",
        "choices": [
          "]5, +∞[",
          "]−∞, 5[",
          "]−∞, 5]",
          "]0, +∞["
        ],
        "answer": 1,
        "explanation": "Il faut 5 − x > 0, c’est-à-dire x < 5. La valeur 5 est exclue, car ln 0 n’existe pas."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "ln 6 + ln 10 − ln 12 = ln a. Trouve a.",
        "answer": 5,
        "explanation": "ln 6 + ln 10 = ln 60, puis ln 60 − ln 12 = ln(60/12) = ln 5."
      },
      {
        "id": "q11",
        "type": "number",
        "prompt": "On donne ln 2 ≈ 0,69 et ln 5 ≈ 1,61. Calcule une valeur approchée de ln 20.",
        "answer": 2.99,
        "tolerance": 0.011,
        "explanation": "20 = 2² × 5, donc ln 20 = 2·ln 2 + ln 5 ≈ 1,38 + 1,61 = 2,99."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Simplifie A = ln 27 − 2·ln 3 + ln(1/3).",
        "modelAnswer": "ln 27 = ln(3³) = 3·ln 3 et ln(1/3) = −ln 3. Donc A = 3·ln 3 − 2·ln 3 − ln 3 = 0.",
        "explanation": "On exprime tout avec ln 3, puis on additionne les coefficients : 3 − 2 − 1 = 0. Autre vérification : A = ln(27/9 × 1/3) = ln 1 = 0."
      },
      {
        "id": "q13",
        "type": "open",
        "prompt": "Détermine l’ensemble de définition de f(x) = ln(x + 4) + ln(3 − x), puis écris f(x) avec un seul logarithme.",
        "modelAnswer": "Il faut x + 4 > 0 et 3 − x > 0, soit x > −4 et x < 3. Donc D = ]−4, 3[. Pour x ∈ D : f(x) = ln((x + 4)(3 − x)) = ln(−x² − x + 12).",
        "explanation": "On cherche d’abord le domaine sur l’expression de départ. Développement : (x + 4)(3 − x) = 3x − x² + 12 − 4x = −x² − x + 12."
      }
    ]
  },
  {
    "id": "2BACL-math-l10",
    "levelId": "2BACL",
    "subjectId": "math",
    "title": "Équations et inéquations avec le logarithme",
    "lang": "fr",
    "objectives": [
      "Résoudre des équations du type ln u = ln v et ln u = r",
      "Résoudre des inéquations en tenant compte du domaine",
      "Utiliser un changement d’inconnue X = ln x"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "La production d’une coopérative de safran à Taliouine augmente de 5 % par an. Au bout de combien d’années aura-t-elle doublé ? Après n années, elle est multipliée par 1,05ⁿ. Il faut résoudre 1,05ⁿ ≥ 2, où l’inconnue est un exposant. Le logarithme fait descendre cet exposant : ln(1,05ⁿ) = n·ln 1,05."
      },
      {
        "type": "h",
        "text": "1. Les équivalences à connaître"
      },
      {
        "type": "rule",
        "text": "La fonction ln est strictement croissante sur ]0, +∞[. Pour a > 0 et b > 0 : ln a = ln b ⇔ a = b, et ln a < ln b ⇔ a < b."
      },
      {
        "type": "rule",
        "text": "Pour x > 0 et r entier ou rationnel : ln x = r ⇔ x = eʳ. De même, ln x < r ⇔ 0 < x < eʳ, et ln x > r ⇔ x > eʳ."
      },
      {
        "type": "p",
        "text": "Ces équivalences viennent de ln(eʳ) = r. Cas fréquents : ln x = 0 donne x = 1, ln x = 1 donne x = e, ln x = −1 donne x = 1/e."
      },
      {
        "type": "h",
        "text": "2. Le domaine passe en premier"
      },
      {
        "type": "p",
        "text": "Une expression ln(u(x)) n’a de sens que si u(x) > 0. Avant tout calcul, on écrit les conditions et on trouve l’ensemble D. À la fin, on ne garde que les valeurs qui appartiennent à D."
      },
      {
        "type": "h",
        "text": "3. Méthode"
      },
      {
        "type": "list",
        "items": [
          "Étape 1 : écrire toutes les conditions u(x) > 0 et déterminer D.",
          "Étape 2 : regrouper les logarithmes pour obtenir ln(…) = ln(…) ou ln(…) = r.",
          "Étape 3 : supprimer les logarithmes grâce aux équivalences et résoudre.",
          "Étape 4 : comparer les résultats avec D et écrire l’ensemble S des solutions."
        ]
      },
      {
        "type": "h",
        "text": "4. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1. ln(2x − 1) = ln(x + 3). Conditions : x > 1/2 et x > −3, donc D = ]1/2, +∞[. L’équation donne 2x − 1 = x + 3, soit x = 4. Comme 4 ∈ D, S = {4}."
      },
      {
        "type": "example",
        "text": "Exemple 2 (une valeur à écarter). ln x + ln(x − 2) = ln 3. Conditions : x > 0 et x > 2, donc D = ]2, +∞[. Alors ln(x(x − 2)) = ln 3, soit x² − 2x − 3 = 0. Δ = 4 + 12 = 16, racines 3 et −1. Or −1 ∉ D, donc S = {3}. Vérification : ln 3 + ln 1 = ln 3."
      },
      {
        "type": "example",
        "text": "Exemple 3 (changement d’inconnue). (ln x)² − 3·ln x + 2 = 0, avec x > 0. On pose X = ln x : X² − 3X + 2 = 0, donc X = 1 ou X = 2. On revient à x : ln x = 1 donne x = e ; ln x = 2 donne x = e². S = {e, e²}."
      },
      {
        "type": "example",
        "text": "Exemple 4 (inéquation). ln(3 − x) ≤ ln(x + 1). Conditions : x < 3 et x > −1, donc D = ]−1, 3[. L’inéquation donne 3 − x ≤ x + 1, soit 2 ≤ 2x, donc x ≥ 1. En tenant compte de D : S = [1, 3[."
      },
      {
        "type": "example",
        "text": "Exemple 5 (safran). 1,05ⁿ ≥ 2 ⇔ n·ln 1,05 ≥ ln 2. Comme 1,05 > 1, ln 1,05 est positif : n ≥ ln 2/ln 1,05 ≈ 14,2. Le plus petit entier convenable est 15. La production aura doublé au bout de 15 ans."
      },
      {
        "type": "h",
        "text": "5. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Répondre à ln x < 2 par x < e² : il faut aussi x > 0, donc S = ]0, e²[.",
          "Oublier de vérifier que les solutions sont dans D.",
          "Diviser par ln 0,8 sans changer le sens de l’inégalité : si 0 < q < 1, ln q est négatif.",
          "Écrire ln x + ln(x − 2) = ln(2x − 2) : une somme de logarithmes donne le logarithme du produit."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Domaine, regroupement, suppression des logarithmes, vérification. Pour une puissance, on applique ln aux deux membres, en faisant attention au signe de ln q lorsqu’on divise."
      },
      {
        "type": "tip",
        "text": "Encadre l’ensemble D en couleur dès le début de ta copie. Au moment de conclure, un simple coup d’œil suffira."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "number",
        "prompt": "Résous l’équation ln x = 0.",
        "answer": 1,
        "explanation": "ln 1 = 0 et ln est strictement croissante : x = 1 est la seule solution."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Résous l’équation ln(3x − 5) = ln(x + 7).",
        "answer": 6,
        "explanation": "Conditions : x > 5/3 et x > −7, donc x > 5/3. 3x − 5 = x + 7 donne 2x = 12, soit x = 6, qui convient."
      },
      {
        "id": "q3",
        "type": "qcm",
        "prompt": "La solution de ln(x − 4) = 1 est :",
        "choices": [
          "5",
          "e + 4",
          "e − 4",
          "4e"
        ],
        "answer": 1,
        "explanation": "Condition : x > 4. ln(x − 4) = 1 ⇔ x − 4 = e ⇔ x = e + 4, qui est bien supérieur à 4."
      },
      {
        "id": "q4",
        "type": "number",
        "prompt": "Résous l’équation ln x + ln(x + 1) = ln 6.",
        "answer": 2,
        "explanation": "Condition : x > 0. x(x + 1) = 6 donne x² + x − 6 = 0, de racines 2 et −3. On garde x = 2, car −3 n’est pas positif."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "L’ensemble des solutions de ln x < ln 5 est :",
        "choices": [
          "]−∞, 5[",
          "]5, +∞[",
          "]0, 5]",
          "]0, 5["
        ],
        "answer": 3,
        "explanation": "Il faut x > 0 pour que ln x existe, et x < 5 car ln est strictement croissante. Donc S = ]0, 5[."
      },
      {
        "id": "q6",
        "type": "tf",
        "prompt": "Vrai ou faux : l’ensemble des solutions de ln x ≤ 1 est ]−∞, e].",
        "answer": false,
        "explanation": "Faux : ln x n’existe que pour x > 0. Les solutions sont les réels de ]0, e]."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "Combien l’équation (ln x)² − 1 = 0 a-t-elle de solutions ?",
        "answer": 2,
        "explanation": "(ln x)² = 1 donne ln x = 1 ou ln x = −1, donc x = e ou x = 1/e. Il y a 2 solutions."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Résous l’équation 2·ln x = ln 49.",
        "answer": 7,
        "explanation": "Condition : x > 0. 2·ln x = ln(x²), donc x² = 49. On garde x = 7, car x doit être positif."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "Combien de nombres entiers vérifient ln(x − 2) ≤ ln 4 ?",
        "answer": 4,
        "explanation": "Condition : x > 2. Ensuite x − 2 ≤ 4 donne x ≤ 6. Les entiers de ]2, 6] sont 3, 4, 5 et 6 : il y en a 4."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Trouve le plus petit entier n tel que 1,1ⁿ ≥ 3. On donne ln 3 ≈ 1,0986 et ln 1,1 ≈ 0,0953.",
        "answer": 12,
        "explanation": "n·ln 1,1 ≥ ln 3 et ln 1,1 > 0, donc n ≥ 1,0986/0,0953 ≈ 11,5. Le plus petit entier est 12."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Résous l’équation ln(x − 3) + ln(x + 1) = ln 5.",
        "modelAnswer": "Conditions : x > 3 et x > −1, donc D = ]3, +∞[. L’équation devient ln((x − 3)(x + 1)) = ln 5, soit x² − 2x − 3 = 5, puis x² − 2x − 8 = 0. Δ = 4 + 32 = 36, racines (2 + 6)/2 = 4 et (2 − 6)/2 = −2. Comme −2 ∉ D, S = {4}.",
        "explanation": "On regroupe la somme en logarithme d’un produit. Vérification : ln(4 − 3) + ln(4 + 1) = ln 1 + ln 5 = ln 5."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Résous l’inéquation ln(2x − 4) > ln(x + 1).",
        "modelAnswer": "Conditions : 2x − 4 > 0 et x + 1 > 0, soit x > 2 et x > −1, donc D = ]2, +∞[. Comme ln est strictement croissante : 2x − 4 > x + 1, soit x > 5. En tenant compte de D, S = ]5, +∞[.",
        "explanation": "L’intersection de ]2, +∞[ et de ]5, +∞[ est ]5, +∞[. On écrit toujours cette intersection avant de conclure."
      }
    ]
  },
  {
    "id": "2BACL-math-l11",
    "levelId": "2BACL",
    "subjectId": "math",
    "title": "Limites et dérivée de la fonction logarithme",
    "lang": "fr",
    "objectives": [
      "Connaître les limites usuelles de ln",
      "Dériver ln(u(x))",
      "Étudier une fonction contenant un logarithme"
    ],
    "lesson": [
      {
        "type": "h",
        "text": "Situation de départ"
      },
      {
        "type": "p",
        "text": "Mokhtar apprend l’anglais avec une application. Au début, il progresse vite : 50 mots, 100 mots… Puis chaque nouveau progrès demande plus de temps, mais il avance toujours. Beaucoup de phénomènes croissent ainsi, de plus en plus lentement et sans plafond. La fonction ln se comporte de cette façon ; ses limites et sa dérivée permettent de le préciser."
      },
      {
        "type": "h",
        "text": "1. Limites aux bornes du domaine"
      },
      {
        "type": "rule",
        "text": "lim (x→0⁺) ln x = −∞ et lim (x→+∞) ln x = +∞. L’axe des ordonnées (x = 0) est donc une asymptote verticale à la courbe de ln."
      },
      {
        "type": "p",
        "text": "ln tend vers +∞, mais très lentement : ln(1000) ≈ 6,9 et ln(1 000 000) ≈ 13,8."
      },
      {
        "type": "h",
        "text": "2. Limites à connaître"
      },
      {
        "type": "rule",
        "text": "lim (x→+∞) (ln x)/x = 0 ; lim (x→0⁺) x·ln x = 0 ; lim (x→1) (ln x)/(x − 1) = 1 ; lim (x→0) ln(1 + x)/x = 1."
      },
      {
        "type": "p",
        "text": "Les deux premières signifient que, face à x, le logarithme « perd » toujours. Les deux dernières expriment que le nombre dérivé de ln en 1 est égal à 1."
      },
      {
        "type": "h",
        "text": "3. Dérivée"
      },
      {
        "type": "rule",
        "text": "ln est dérivable sur ]0, +∞[ et (ln x)′ = 1/x. Si u est dérivable et strictement positive sur I, alors (ln u)′ = u′/u."
      },
      {
        "type": "p",
        "text": "Comme 1/x > 0, ln est strictement croissante. La tangente à sa courbe au point d’abscisse 1 a pour équation y = 1 × (x − 1) + 0, soit y = x − 1. Conséquence pour les primitives : si u > 0, une primitive de u′/u est ln u."
      },
      {
        "type": "h",
        "text": "4. Méthode pour étudier une fonction avec ln"
      },
      {
        "type": "list",
        "items": [
          "Chercher le domaine : ce qui est dans le logarithme doit être strictement positif.",
          "Calculer les limites ; en cas de forme indéterminée en +∞, mettre x en facteur pour faire apparaître (ln x)/x.",
          "Dériver, réduire au même dénominateur et étudier le signe.",
          "Dresser le tableau de variations et conclure."
        ]
      },
      {
        "type": "h",
        "text": "5. Exemples résolus"
      },
      {
        "type": "example",
        "text": "Exemple 1 (dérivée composée). f(x) = ln(x² + 1). x² + 1 > 0 pour tout x, donc D = ℝ. Avec u = x² + 1 et u′ = 2x : f′(x) = 2x/(x² + 1), qui a le signe de x. f décroît sur ]−∞, 0] et croît sur [0, +∞[, avec pour minimum f(0) = ln 1 = 0."
      },
      {
        "type": "example",
        "text": "Exemple 2 (étude complète). f(x) = x − ln x sur ]0, +∞[. En 0⁺ : x tend vers 0 et −ln x vers +∞, donc f tend vers +∞. En +∞ : f(x) = x(1 − (ln x)/x), la parenthèse tend vers 1, donc f tend vers +∞. f′(x) = 1 − 1/x = (x − 1)/x, du signe de x − 1. f décroît sur ]0, 1] et croît sur [1, +∞[ ; son minimum est f(1) = 1. Conséquence : x − ln x ≥ 1, c’est-à-dire ln x ≤ x − 1 pour tout x > 0."
      },
      {
        "type": "example",
        "text": "Exemple 3 (quotient). f(x) = (ln x)/x sur ]0, +∞[. f′(x) = ((1/x) × x − ln x × 1)/x² = (1 − ln x)/x². f′(x) ≥ 0 ⇔ ln x ≤ 1 ⇔ 0 < x ≤ e. f croît sur ]0, e], puis décroît sur [e, +∞[. Son maximum est f(e) = 1/e ≈ 0,37. Limites : −∞ en 0⁺ et 0 en +∞."
      },
      {
        "type": "example",
        "text": "Exemple 4 (limite). lim (x→0) ln(1 + 2x)/x. On écrit ln(1 + 2x)/x = 2 × ln(1 + 2x)/(2x). Avec t = 2x → 0, ln(1 + t)/t tend vers 1. La limite est 2."
      },
      {
        "type": "h",
        "text": "6. Erreurs fréquentes"
      },
      {
        "type": "list",
        "items": [
          "Écrire (ln u)′ = 1/u : il ne faut pas oublier u′ au numérateur.",
          "Croire que ln a une asymptote horizontale : sa limite en +∞ est bien +∞.",
          "Étudier le signe de f′ sur ℝ au lieu de ]0, +∞[.",
          "Écrire que « +∞ − ∞ » vaut 0 : c’est une forme indéterminée, on factorise."
        ]
      },
      {
        "type": "h",
        "text": "Résumé"
      },
      {
        "type": "p",
        "text": "Limites de ln : −∞ en 0⁺, +∞ en +∞. À l’infini, x l’emporte sur ln x. Dérivées : (ln x)′ = 1/x et (ln u)′ = u′/u. Le domaine ]0, +∞[ se précise avant tout."
      },
      {
        "type": "tip",
        "text": "Entraîne-toi à refaire seul l’étude de x − ln x, puis compare avec l’exemple 2. Quand elle te semblera facile, tu seras prêt pour la plupart des sujets."
      }
    ],
    "exercises": [
      {
        "id": "q1",
        "type": "qcm",
        "prompt": "La limite de ln x quand x tend vers 0⁺ est :",
        "choices": [
          "0",
          "1",
          "+∞",
          "−∞"
        ],
        "answer": 3,
        "explanation": "Quand x se rapproche de 0 par valeurs positives, ln x devient négatif et aussi grand que l’on veut en valeur absolue : la limite est −∞."
      },
      {
        "id": "q2",
        "type": "number",
        "prompt": "Calcule lim (x→+∞) (ln x)/x.",
        "answer": 0,
        "explanation": "C’est une limite usuelle : x l’emporte sur ln x, le quotient tend vers 0."
      },
      {
        "id": "q3",
        "type": "number",
        "prompt": "f(x) = ln(3x + 1). Calcule f′(0).",
        "answer": 3,
        "explanation": "f′(x) = 3/(3x + 1), donc f′(0) = 3/1 = 3."
      },
      {
        "id": "q4",
        "type": "qcm",
        "prompt": "La dérivée de ln(x² + 4) est :",
        "choices": [
          "1/(x² + 4)",
          "2x/(x² + 4)",
          "2x",
          "(x² + 4)/(2x)"
        ],
        "answer": 1,
        "explanation": "(ln u)′ = u′/u avec u = x² + 4 et u′ = 2x."
      },
      {
        "id": "q5",
        "type": "qcm",
        "prompt": "La dérivée de x·ln x sur ]0, +∞[ est :",
        "choices": [
          "1 + ln x",
          "1/x",
          "ln x",
          "1"
        ],
        "answer": 0,
        "explanation": "C’est un produit : 1 × ln x + x × (1/x) = ln x + 1."
      },
      {
        "id": "q6",
        "type": "tf",
        "prompt": "Vrai ou faux : la courbe de ln admet une asymptote horizontale en +∞.",
        "answer": false,
        "explanation": "Faux : ln x tend vers +∞. La croissance est lente, mais sans plafond."
      },
      {
        "id": "q7",
        "type": "number",
        "prompt": "f(x) = 2x − ln x sur ]0, +∞[. En quelle valeur de x le minimum est-il atteint ? (écriture décimale)",
        "answer": 0.5,
        "explanation": "f′(x) = 2 − 1/x = (2x − 1)/x, qui a le signe de 2x − 1. f décroît sur ]0 ; 0,5], puis croît : le minimum est atteint en x = 0,5."
      },
      {
        "id": "q8",
        "type": "number",
        "prompt": "Calcule lim (x→0) ln(1 + 5x)/x.",
        "answer": 5,
        "explanation": "ln(1 + 5x)/x = 5 × ln(1 + 5x)/(5x), et le second facteur tend vers 1. La limite est 5."
      },
      {
        "id": "q9",
        "type": "number",
        "prompt": "f(x) = ln x − x sur ]0, +∞[. Quel est le maximum de f ?",
        "answer": -1,
        "explanation": "f′(x) = 1/x − 1 = (1 − x)/x : f croît sur ]0, 1], puis décroît. Le maximum est f(1) = 0 − 1 = −1."
      },
      {
        "id": "q10",
        "type": "number",
        "prompt": "Quel est le coefficient directeur de la tangente à la courbe de ln au point d’abscisse 4 ? (écriture décimale)",
        "answer": 0.25,
        "explanation": "C’est ln′(4) = 1/4 = 0,25."
      },
      {
        "id": "q11",
        "type": "open",
        "prompt": "Étudie la fonction f(x) = 2·ln x − x + 1 sur ]0, +∞[ : limites, dérivée, tableau de variations.",
        "modelAnswer": "En 0⁺ : 2·ln x tend vers −∞ et −x + 1 vers 1, donc f tend vers −∞. En +∞ : f(x) = x(2(ln x)/x − 1 + 1/x) ; la parenthèse tend vers −1, donc f tend vers −∞. f′(x) = 2/x − 1 = (2 − x)/x, du signe de 2 − x. f croît sur ]0, 2], puis décroît sur [2, +∞[. Maximum : f(2) = 2·ln 2 − 1 ≈ 0,39.",
        "explanation": "En +∞, on a une forme indéterminée : on met x en facteur pour utiliser (ln x)/x → 0. Le signe de f′ se lit sur 2 − x, car x > 0."
      },
      {
        "id": "q12",
        "type": "open",
        "prompt": "Détermine l’équation de la tangente à la courbe de ln au point d’abscisse e, et montre qu’elle passe par l’origine.",
        "modelAnswer": "ln e = 1 et ln′(e) = 1/e. La tangente a pour équation y = (1/e)(x − e) + 1 = x/e − 1 + 1 = x/e. Pour x = 0, on obtient y = 0 : elle passe bien par l’origine.",
        "explanation": "On applique y = f′(a)(x − a) + f(a) avec a = e. Les termes −1 et +1 se compensent, il reste une fonction linéaire."
      }
    ]
  }
];
