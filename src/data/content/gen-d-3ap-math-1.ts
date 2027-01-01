import type { Chapter } from '../types';

export const GEN_D_3AP_MATH_1: Chapter[] = [
  { id: '3AP-math-o1', levelId: '3AP', subjectId: 'math', title: 'Les nombres de 0 à 999', lang: 'fr', objectives: [
      'Lire, écrire et décomposer les nombres jusqu’à 999',
      'Comparer deux nombres avec <, > et =',
      'Ranger des nombres dans l’ordre croissant ou décroissant'
    ], lesson: [
      { type: 'h', text: 'Compter de grandes quantités' },
      { type: 'p', text: 'À la coopérative d’Azilal, Hamou range des noix. Il fait des paquets de 10 noix. Avec 10 paquets, il remplit un sac de 100 noix. Aujourd’hui, il a 3 sacs, 4 paquets et 5 noix seules. Combien de noix a-t-il ?' },
      { type: 'h', text: 'Centaines, dizaines, unités' },
      { type: 'rule', text: '10 unités = 1 dizaine. 10 dizaines = 1 centaine. 1 centaine = 100 unités.' },
      { type: 'p', text: 'Un nombre de trois chiffres se lit de gauche à droite : d’abord les centaines (c), puis les dizaines (d), puis les unités (u).' },
      { type: 'example', text: 'Hamou a 3 centaines, 4 dizaines et 5 unités. 300 + 40 + 5 = 345. On lit : trois cent quarante-cinq.' },
      { type: 'example', text: 'Dans 608, il y a 6 centaines, 0 dizaine et 8 unités. On lit : six cent huit. Le 0 garde la place des dizaines. Sans lui, on lirait 68 !' },
      { type: 'h', text: 'Comparer deux nombres' },
      { type: 'rule', text: 'Le signe < veut dire « est plus petit que ». Le signe > veut dire « est plus grand que ». La pointe montre toujours le plus petit nombre.' },
      { type: 'list', items: [
          '1. Je compte les chiffres : un nombre de 3 chiffres est plus grand qu’un nombre de 2 chiffres.',
          '2. S’ils ont autant de chiffres, je compare les centaines.',
          '3. Si les centaines sont égales, je compare les dizaines.',
          '4. Si les dizaines sont égales, je compare les unités.'
        ] },
      { type: 'example', text: 'Je compare 362 et 358. Les centaines sont égales : 3 et 3. Je regarde les dizaines : 6 est plus grand que 5. Donc 362 > 358.' },
      { type: 'h', text: 'Ranger des nombres' },
      { type: 'rule', text: 'Ordre croissant : du plus petit au plus grand. Ordre décroissant : du plus grand au plus petit.' },
      { type: 'example', text: 'Je range 415, 98 et 451 dans l’ordre croissant. 98 a seulement 2 chiffres : c’est le plus petit. Entre 415 et 451, je compare les dizaines : 1 < 5. Donc 98 < 415 < 451.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne regarde pas seulement le dernier chiffre : 209 est plus petit que 290, même si 9 est grand. Commence toujours par la gauche. Et pour écrire « sept cent trois », n’écris pas 7003 : écris 703.' },
      { type: 'rule', text: 'Je retiens : un nombre jusqu’à 999 a des centaines, des dizaines et des unités. Pour comparer, je commence par les centaines.' },
      { type: 'tip', text: 'Dessine un petit tableau c, d, u dans ton cahier. Il t’aidera à placer chaque chiffre !' }
    ], exercises: [
      { id: 'q1', type: 'number', prompt: 'Écris en chiffres : cinq cent vingt-sept.', answer: 527, explanation: '5 centaines, 2 dizaines et 7 unités : 500 + 20 + 7 = 527.' },
      { id: 'q2', type: 'qcm', prompt: 'Quel est le chiffre des dizaines dans 793 ?', choices: [
          '7',
          '3',
          '9'
        ], answer: 2, explanation: 'Dans 793, il y a 7 centaines, 9 dizaines et 3 unités.' },
      { id: 'q3', type: 'number', prompt: 'Écris en chiffres : six cent huit.', answer: 608, explanation: '6 centaines, 0 dizaine, 8 unités. Il faut écrire le 0 : 608.' },
      { id: 'q4', type: 'number', prompt: 'Quel nombre est égal à 400 + 20 + 5 ?', answer: 425, explanation: '4 centaines, 2 dizaines et 5 unités : 400 + 20 + 5 = 425.' },
      { id: 'q5', type: 'tf', prompt: 'Vrai ou faux ? 489 > 498', answer: false, explanation: 'Faux. Les centaines sont égales. Les dizaines : 8 est plus petit que 9. Donc 489 < 498.' },
      { id: 'q6', type: 'qcm', prompt: 'Quel nombre est le plus grand ?', choices: [
          '709',
          '790',
          '779'
        ], answer: 1, explanation: 'Ils ont tous 7 centaines. Je compare les dizaines : 0, 9 et 7. Le plus grand est 790.' },
      { id: 'q7', type: 'number', prompt: 'Quel nombre vient juste après 699 ?', answer: 700, explanation: '699 + 1 = 700. On complète une nouvelle centaine.' },
      { id: 'q8', type: 'qcm', prompt: 'Quelle liste est rangée dans l’ordre croissant ?', choices: [
          '87, 105, 150, 501',
          '501, 150, 105, 87',
          '105, 87, 150, 501'
        ], answer: 0, explanation: 'Croissant : du plus petit au plus grand. 87 a deux chiffres, puis 105 < 150 < 501.' },
      { id: 'q9', type: 'number', prompt: 'Une caisse contient 2 sacs de 100 noix, 6 paquets de 10 noix et 3 noix seules. Combien de noix y a-t-il ?', answer: 263, unit: 'noix', explanation: '200 + 60 + 3 = 263 noix.' },
      { id: 'q10', type: 'open', prompt: 'Trois élèves comptent leurs points : Hamou 342, Arwa 324 et Salek 432. Range les points du plus grand au plus petit et explique.', modelAnswer: '432 > 342 > 324. Salek a 4 centaines, c’est le plus grand nombre. Hamou et Arwa ont 3 centaines. Hamou a 4 dizaines et Arwa a 2 dizaines, donc 342 est plus grand que 324.', explanation: 'On compare d’abord les centaines, puis les dizaines. C’est l’ordre décroissant.' }
    ] },
  { id: '3AP-math-o2', levelId: '3AP', subjectId: 'math', title: 'Addition et soustraction jusqu’à 999', lang: 'fr', objectives: [
      'Additionner et soustraire des nombres jusqu’à 999',
      'Choisir entre l’addition et la soustraction',
      'Vérifier un calcul'
    ], lesson: [
      { type: 'h', text: 'À l’épicerie' },
      { type: 'p', text: 'Dounia aide son oncle à l’épicerie de Smara. Le matin, il y a 245 œufs. On en livre encore 132. Puis les clients en achètent 50. Combien d’œufs reste-t-il ? Pour répondre, il faut ajouter, puis enlever.' },
      { type: 'h', text: 'Additionner et soustraire' },
      { type: 'rule', text: 'Additionner (+), c’est réunir ou ajouter. Le résultat s’appelle la somme. Soustraire (−), c’est enlever ou chercher ce qui manque. Le résultat s’appelle la différence.' },
      { type: 'rule', text: 'Je calcule toujours les unités avec les unités, les dizaines avec les dizaines, les centaines avec les centaines. Je commence par les unités.' },
      { type: 'example', text: 'Sans retenue : 245 + 132. Unités : 5 + 2 = 7. Dizaines : 4 + 3 = 7. Centaines : 2 + 1 = 3. Donc 245 + 132 = 377.' },
      { type: 'example', text: 'Dounia enlève 50 œufs : 377 − 50. Unités : 7 − 0 = 7. Dizaines : 7 − 5 = 2. Centaines : 3. Donc 377 − 50 = 327. Il reste 327 œufs.' },
      { type: 'h', text: 'Quand une colonne dépasse 9' },
      { type: 'example', text: 'Avec retenue : 358 + 127. Unités : 8 + 7 = 15. J’écris 5 et je retiens 1 dizaine. Dizaines : 5 + 2 + 1 = 8. Centaines : 3 + 1 = 4. Donc 358 + 127 = 485.' },
      { type: 'example', text: 'Soustraction avec retenue : 452 − 138. Je ne peux pas enlever 8 de 2. J’ajoute 10 unités en haut : 12 − 8 = 4. J’ajoute 1 dizaine en bas : 3 + 1 = 4, puis 5 − 4 = 1. Centaines : 4 − 1 = 3. Donc 452 − 138 = 314.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. J’écris les nombres l’un sous l’autre, unités sous unités.',
          '2. Je calcule en commençant par la droite.',
          '3. Je n’oublie pas la retenue.',
          '4. Je vérifie mon résultat.'
        ] },
      { type: 'rule', text: 'Pour vérifier une soustraction, je fais une addition : 452 − 138 = 314, et 314 + 138 = 452. C’est juste !' },
      { type: 'h', text: 'Calculer vite dans sa tête' },
      { type: 'list', items: [
          '300 + 400 = 700, car 3 centaines et 4 centaines font 7 centaines.',
          '650 − 200 = 450',
          '125 + 25 = 150',
          '99, c’est presque 100 : 236 + 99 = 335, car 236 + 100 = 336 et 336 − 1 = 335.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Dans une soustraction, n’inverse pas les chiffres : pour 452 − 138, on ne fait pas 8 − 2. Aligne bien les nombres qui n’ont pas autant de chiffres : dans 245 + 32, le 2 de 32 va sous le 5.' },
      { type: 'rule', text: 'Je retiens : j’additionne pour réunir, je soustrais pour enlever ou trouver ce qui manque. J’aligne, je commence par les unités, je vérifie.' },
      { type: 'tip', text: 'Avant de calculer, cherche à peu près le résultat : 358 + 127, c’est proche de 500. Tu verras vite si ta réponse est possible !' }
    ], exercises: [
      { id: 'q1', type: 'number', prompt: 'Calcule : 324 + 153', answer: 477, explanation: 'Unités : 4 + 3 = 7. Dizaines : 2 + 5 = 7. Centaines : 3 + 1 = 4. Résultat : 477.' },
      { id: 'q2', type: 'number', prompt: 'Calcule : 768 − 425', answer: 343, explanation: 'Unités : 8 − 5 = 3. Dizaines : 6 − 2 = 4. Centaines : 7 − 4 = 3. Résultat : 343.' },
      { id: 'q3', type: 'qcm', prompt: '600 − 250 = ?', choices: [
          '450',
          '250',
          '350'
        ], answer: 2, explanation: '600 − 200 = 400, puis 400 − 50 = 350.' },
      { id: 'q4', type: 'number', prompt: 'Calcule : 467 + 285', answer: 752, explanation: 'Unités : 7 + 5 = 12, j’écris 2 et je retiens 1. Dizaines : 6 + 8 + 1 = 15, j’écris 5 et je retiens 1. Centaines : 4 + 2 + 1 = 7. Résultat : 752.' },
      { id: 'q5', type: 'number', prompt: 'Calcule : 531 − 216', answer: 315, explanation: '11 − 6 = 5. Retenue : 1 + 1 = 2, puis 3 − 2 = 1. Centaines : 5 − 2 = 3. Résultat : 315. Vérification : 315 + 216 = 531.' },
      { id: 'q6', type: 'tf', prompt: 'Vrai ou faux ? Pour vérifier 900 − 300 = 600, on peut calculer 600 + 300.', answer: true, explanation: 'Vrai. 600 + 300 = 900 : on retrouve le nombre de départ.' },
      { id: 'q7', type: 'qcm', prompt: 'Larbi a 180 dirhams. Il achète un ballon à 65 dirhams. Quelle opération donne l’argent qui reste ?', choices: [
          '180 − 65',
          '180 + 65',
          '65 + 65'
        ], answer: 0, explanation: 'Il dépense, donc on enlève : 180 − 65 = 115 dirhams.' },
      { id: 'q8', type: 'number', prompt: 'Un car transporte 132 voyageurs le matin et 249 l’après-midi, en plusieurs voyages. Combien de voyageurs transporte-t-il en tout ?', answer: 381, unit: 'voyageurs', explanation: 'On réunit : 132 + 249 = 381. Unités : 2 + 9 = 11, j’écris 1 et je retiens 1. Dizaines : 3 + 4 + 1 = 8. Centaines : 1 + 2 = 3.' },
      { id: 'q9', type: 'open', prompt: 'Une bibliothèque a 375 livres. Elle en reçoit 48, puis elle en prête 120. Combien de livres reste-t-il ? Écris tes calculs.', modelAnswer: 'La bibliothèque a d’abord 375 + 48 = 423 livres. Puis elle prête 120 livres : 423 − 120 = 303. Il reste 303 livres.', explanation: '« Reçoit » veut dire ajouter. « Prête » veut dire enlever. Il y a deux calculs à faire dans l’ordre.' }
    ] },
  { id: '3AP-math-1', levelId: '3AP', subjectId: 'math', title: 'Les tables de multiplication', lang: 'fr', objectives: [
      'Comprendre le sens de la multiplication',
      'Connaître les tables de 2 à 10',
      'Utiliser une table pour résoudre un petit problème'
    ], lesson: [
      { type: 'h', text: 'Des oranges bien rangées' },
      { type: 'p', text: 'À Berkane, Jilali range des oranges dans des boîtes. Il remplit 4 boîtes avec 6 oranges dans chaque boîte. Il peut compter : 6 + 6 + 6 + 6. Mais il y a plus rapide : la multiplication !' },
      { type: 'h', text: 'Le sens de la multiplication' },
      { type: 'rule', text: 'Multiplier, c’est ajouter plusieurs fois le même nombre. 6 + 6 + 6 + 6 = 4 × 6 = 24. Le signe × se lit « fois » ou « multiplié par ». Le résultat s’appelle le produit.' },
      { type: 'rule', text: 'On peut changer l’ordre des nombres : 4 × 6 = 24 et 6 × 4 = 24. Ainsi, quand je connais un résultat, j’en connais deux !' },
      { type: 'h', text: 'Les tables à connaître' },
      { type: 'list', items: [
          'Table de 2 : 2, 4, 6, 8, 10, 12, 14, 16, 18, 20',
          'Table de 3 : 3, 6, 9, 12, 15, 18, 21, 24, 27, 30',
          'Table de 4 : 4, 8, 12, 16, 20, 24, 28, 32, 36, 40',
          'Table de 5 : 5, 10, 15, 20, 25, 30, 35, 40, 45, 50',
          'Table de 6 : 6, 12, 18, 24, 30, 36, 42, 48, 54, 60',
          'Table de 7 : 7, 14, 21, 28, 35, 42, 49, 56, 63, 70',
          'Table de 8 : 8, 16, 24, 32, 40, 48, 56, 64, 72, 80',
          'Table de 9 : 9, 18, 27, 36, 45, 54, 63, 72, 81, 90',
          'Table de 10 : 10, 20, 30, 40, 50, 60, 70, 80, 90, 100'
        ] },
      { type: 'p', text: 'Comment lire ces listes ? Dans la table de 7, le 4e nombre est 28. Donc 4 × 7 = 28.' },
      { type: 'rule', text: 'Un nombre multiplié par 1 ne change pas : 8 × 1 = 8. Un nombre multiplié par 0 donne 0 : 8 × 0 = 0.' },
      { type: 'h', text: 'Des astuces pour retrouver un résultat' },
      { type: 'list', items: [
          'Table de 2 : c’est le double. 2 × 7 = 7 + 7 = 14',
          'Table de 4 : c’est le double du double. 2 × 7 = 14, puis 14 + 14 = 28',
          'Table de 5 : le résultat finit toujours par 0 ou 5.',
          'Table de 9 : je calcule avec 10, puis j’enlève une fois. 9 × 6 = 60 − 6 = 54'
        ] },
      { type: 'h', text: 'Des exemples résolus' },
      { type: 'example', text: 'Combien font 3 × 5 ? C’est trois fois 5 : 5 + 5 + 5 = 15. Donc 3 × 5 = 15.' },
      { type: 'example', text: 'Je cherche 7 × 6. Je connais 5 × 6 = 30 et 2 × 6 = 12. J’ajoute : 30 + 12 = 42. Donc 7 × 6 = 42.' },
      { type: 'example', text: 'Problème : une boîte contient 8 crayons. Combien de crayons y a-t-il dans 3 boîtes ? C’est trois fois 8 : 3 × 8 = 24. Il y a 24 crayons.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne confonds pas + et × : 3 + 4 = 7, mais 3 × 4 = 12. Et n’oublie pas que × 0 donne toujours 0.' },
      { type: 'rule', text: 'Je retiens : multiplier, c’est répéter une addition. Je peux changer l’ordre des nombres. J’apprends les tables de 2 à 10 par cœur.' },
      { type: 'tip', text: 'Récite une table chaque jour pendant cinq minutes, en marchant ou en sautant à la corde. Petit à petit, elles seront toutes dans ta tête !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quelle addition est égale à 3 × 5 ?', choices: [
          '3 + 5',
          '5 + 5 + 5',
          '3 + 3'
        ], answer: 1, explanation: '3 × 5, c’est trois fois 5 : 5 + 5 + 5 = 15.' },
      { id: 'q2', type: 'number', prompt: 'Calcule : 5 × 7', answer: 35, explanation: 'Dans la table de 5, le 7e nombre est 35 : 5, 10, 15, 20, 25, 30, 35.' },
      { id: 'q3', type: 'number', prompt: 'Calcule : 4 × 8', answer: 32, explanation: 'Le double de 8 est 16, et le double de 16 est 32. Donc 4 × 8 = 32.' },
      { id: 'q4', type: 'number', prompt: 'Calcule : 9 × 6', answer: 54, explanation: '10 × 6 = 60, puis 60 − 6 = 54.' },
      { id: 'q5', type: 'tf', prompt: 'Vrai ou faux ? 7 × 3 = 3 × 7', answer: true, explanation: 'Vrai. On peut changer l’ordre : les deux produits sont égaux à 21.' },
      { id: 'q6', type: 'qcm', prompt: 'Combien font 9 × 0 ?', choices: [
          '9',
          '90',
          '0'
        ], answer: 2, explanation: 'Un nombre multiplié par 0 donne toujours 0.' },
      { id: 'q7', type: 'number', prompt: 'Une table a 4 pieds. Combien de pieds ont 6 tables ?', answer: 24, unit: 'pieds', explanation: 'C’est six fois 4 : 6 × 4 = 24 pieds.' },
      { id: 'q8', type: 'qcm', prompt: 'Quel nombre n’est pas dans la table de 5 ?', choices: [
          '35',
          '42',
          '20',
          '45'
        ], answer: 1, explanation: 'Les nombres de la table de 5 finissent par 0 ou 5. 42 finit par 2.' },
      { id: 'q9', type: 'number', prompt: 'Trouve le nombre caché : 7 × … = 56', answer: 8, explanation: 'Dans la table de 7 : 7, 14, 21, 28, 35, 42, 49, 56. C’est le 8e nombre, donc 7 × 8 = 56.' },
      { id: 'q10', type: 'open', prompt: 'Ikram achète 5 cahiers à 6 dirhams chacun et un stylo à 4 dirhams. Combien paie-t-elle ? Écris tes calculs.', modelAnswer: 'Les cahiers coûtent 5 × 6 = 30 dirhams. Avec le stylo : 30 + 4 = 34. Ikram paie 34 dirhams.', explanation: 'Les 5 cahiers ont le même prix : on multiplie. Puis on ajoute le prix du stylo.' }
    ] },
  { id: '3AP-math-o3', levelId: '3AP', subjectId: 'math', title: 'Droites parallèles et droites perpendiculaires', lang: 'fr', objectives: [
      'Reconnaître des droites perpendiculaires et des droites parallèles',
      'Vérifier avec l’équerre et la règle',
      'Tracer deux droites perpendiculaires et deux droites parallèles'
    ], lesson: [
      { type: 'h', text: 'Observe autour de toi' },
      { type: 'p', text: 'Salek regarde la voie ferrée près de Sidi Bennour. Les deux rails vont tout droit, côte à côte, sans jamais se toucher. Puis il regarde la fenêtre : les barres se croisent en formant des coins bien droits. Ce sont deux idées importantes de la géométrie.' },
      { type: 'h', text: 'Les droites perpendiculaires' },
      { type: 'rule', text: 'Deux droites perpendiculaires se coupent en formant un angle droit. Un angle droit a la forme du coin d’une feuille.' },
      { type: 'p', text: 'Pour vérifier un angle droit, on utilise l’équerre. Attention : deux droites peuvent se croiser sans être perpendiculaires, si l’angle n’est pas droit. On dit alors qu’elles sont sécantes : elles se coupent.' },
      { type: 'h', text: 'Les droites parallèles' },
      { type: 'rule', text: 'Deux droites parallèles ne se coupent jamais, même si on les prolonge. L’écart entre elles reste toujours le même.' },
      { type: 'example', text: 'Les deux rails d’une voie ferrée droite sont parallèles. Les lignes de ton cahier aussi : leur écart ne change pas.' },
      { type: 'example', text: 'Regarde une feuille rectangulaire. Le bord du haut et le bord de gauche se touchent dans un coin : ils sont perpendiculaires. Le bord du haut et le bord du bas sont parallèles.' },
      { type: 'h', text: 'Tracer deux droites perpendiculaires' },
      { type: 'list', items: [
          '1. Je trace une droite avec la règle.',
          '2. Je pose un côté de l’angle droit de l’équerre sur cette droite.',
          '3. Je trace le long de l’autre côté de l’angle droit.',
          '4. Je prolonge avec la règle et je marque l’angle droit par un petit carré.'
        ] },
      { type: 'h', text: 'Tracer deux droites parallèles' },
      { type: 'list', items: [
          '1. Je trace une première droite le long d’un côté de l’équerre.',
          '2. Je place la règle contre l’autre côté de l’équerre et je ne la bouge plus.',
          '3. Je fais glisser l’équerre le long de la règle.',
          '4. Je trace la deuxième droite le long du même côté de l’équerre.'
        ] },
      { type: 'example', text: 'Je vérifie deux droites avec ma règle. Je mesure l’écart à deux endroits : 3 cm ici et 3 cm là-bas. L’écart est le même : elles sont parallèles. Si je trouve 3 cm puis 2 cm, elles ne sont pas parallèles.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Deux traits qui ne se touchent pas sur la feuille ne sont pas toujours parallèles. Il faut imaginer qu’on les prolonge. S’ils se rapprochent, ils vont se couper plus loin. Pour mesurer l’écart, place toujours ta règle bien droite, à angle droit avec les droites.' },
      { type: 'rule', text: 'Je retiens : perpendiculaires, elles se coupent à angle droit ; parallèles, elles gardent le même écart et ne se coupent jamais.' },
      { type: 'tip', text: 'Pars à la chasse dans ta maison : portes, fenêtres, carrelage, étagères. Tu verras des parallèles et des angles droits partout !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Deux droites qui se coupent en formant un angle droit sont…', choices: [
          'parallèles',
          'perpendiculaires',
          'courbes'
        ], answer: 1, explanation: 'Quand l’angle formé est droit, les droites sont perpendiculaires.' },
      { id: 'q2', type: 'tf', prompt: 'Vrai ou faux ? Si on les prolonge, deux droites parallèles finissent par se couper.', answer: false, explanation: 'Faux. Elles gardent toujours le même écart : elles ne se coupent jamais.' },
      { id: 'q3', type: 'qcm', prompt: 'Quel instrument sert à vérifier un angle droit ?', choices: [
          'l’équerre',
          'le compas',
          'la gomme'
        ], answer: 0, explanation: 'L’équerre a un angle droit. On le pose sur l’angle à vérifier.' },
      { id: 'q4', type: 'text', prompt: 'Complète : les lignes d’un cahier sont des droites …', accept: [
          'parallèles',
          'parallele'
        ], explanation: 'Les lignes ne se coupent pas et leur écart reste le même : elles sont parallèles.' },
      { id: 'q5', type: 'number', prompt: 'Combien d’angles droits a un rectangle ?', answer: 4, unit: 'angles droits', explanation: 'Un rectangle a quatre coins, et chaque coin est un angle droit.' },
      { id: 'q6', type: 'qcm', prompt: 'Dans un rectangle, deux côtés qui se touchent sont…', choices: [
          'parallèles',
          'courbes',
          'perpendiculaires'
        ], answer: 2, explanation: 'Ils se rencontrent dans un coin du rectangle et forment un angle droit.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? Deux droites peuvent se couper sans être perpendiculaires.', answer: true, explanation: 'Vrai. Si l’angle n’est pas droit, les droites se coupent, mais elles ne sont pas perpendiculaires.' },
      { id: 'q8', type: 'qcm', prompt: 'L’écart entre deux droites est de 4 cm à un endroit et de 2 cm à un autre. Ces droites…', choices: [
          'sont parallèles',
          'gardent le même écart',
          'ne se couperont jamais',
          'ne sont pas parallèles'
        ], answer: 3, explanation: 'L’écart change : les droites se rapprochent. Elles vont se couper plus loin.' },
      { id: 'q9', type: 'open', prompt: 'Explique comment tu traces deux droites perpendiculaires avec la règle et l’équerre.', modelAnswer: 'Je trace une première droite avec la règle. Je pose un côté de l’angle droit de l’équerre sur cette droite. Je trace une deuxième droite le long de l’autre côté de l’angle droit. Je marque l’angle droit par un petit carré.', explanation: 'L’important est de bien placer le côté de l’angle droit sur la première droite avant de tracer.' }
    ] },
  { id: '3AP-math-2', levelId: '3AP', subjectId: 'math', title: 'Les nombres de 0 à 9 999 : lire, écrire, décomposer', lang: 'fr', objectives: [
      'Comprendre ce qu’est un millier',
      'Lire et écrire un nombre de quatre chiffres',
      'Décomposer et recomposer un nombre'
    ], lesson: [
      { type: 'h', text: 'Plus loin que 999' },
      { type: 'p', text: 'Houssine lit sur un panneau d’Errachidia le nombre de palmiers plantés : 4 528. C’est un nombre de quatre chiffres ! Après 999, on ajoute 1 et on arrive à 1 000. On lit : mille.' },
      { type: 'h', text: 'Les milliers' },
      { type: 'rule', text: '10 centaines = 1 millier = 1 000 unités. Un millier, c’est aussi 100 dizaines.' },
      { type: 'p', text: 'Un nombre de quatre chiffres a, de gauche à droite, des milliers (m), des centaines (c), des dizaines (d) et des unités (u). On laisse un petit espace après le chiffre des milliers : 4 528.' },
      { type: 'h', text: 'Lire et écrire' },
      { type: 'rule', text: 'Pour lire, je dis d’abord les milliers, puis le reste. 4 528 se lit : quatre mille cinq cent vingt-huit. Le mot mille ne prend jamais de s : trois mille.' },
      { type: 'p', text: 'Pour 1 000, on dit « mille » et non « un mille ». Ainsi, 1 250 se lit : mille deux cent cinquante.' },
      { type: 'example', text: 'Je lis 7 305 : sept mille trois cent cinq. Il y a 7 milliers, 3 centaines, 0 dizaine et 5 unités.' },
      { type: 'example', text: 'J’écris en chiffres « deux mille quarante ». Je place 2 milliers, 0 centaine, 4 dizaines, 0 unité : 2 040. J’écris les zéros pour garder les places.' },
      { type: 'h', text: 'Décomposer un nombre' },
      { type: 'rule', text: 'Décomposer, c’est écrire le nombre comme une somme : 4 528 = 4 000 + 500 + 20 + 8.' },
      { type: 'example', text: 'Je décompose 6 074 : 6 milliers, 0 centaine, 7 dizaines, 4 unités. Donc 6 074 = 6 000 + 70 + 4. Je n’écris rien pour les centaines, car il y en a 0.' },
      { type: 'example', text: 'Je recompose 3 000 + 900 + 2. J’ai 3 milliers, 9 centaines, aucune dizaine et 2 unités. Le nombre est 3 902.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je dessine un tableau : m, c, d, u.',
          '2. J’écoute ou je lis le nombre et je place chaque chiffre.',
          '3. J’écris 0 dans chaque case vide.',
          '4. Je relis le nombre pour vérifier.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne confonds pas « le chiffre des centaines » et « le nombre de centaines ». Dans 4 528, le chiffre des centaines est 5. Mais il y a 45 centaines en tout, car 4 milliers font 40 centaines. N’écris pas non plus 200040 pour deux mille quarante : le nombre a quatre chiffres.' },
      { type: 'rule', text: 'Je retiens : un nombre jusqu’à 9 999 a des milliers, des centaines, des dizaines et des unités. Le 0 garde une place.' },
      { type: 'tip', text: 'Lis les nombres que tu vois : prix, compteurs, années. L’année 2027 se lit deux mille vingt-sept !' }
    ], exercises: [
      { id: 'q1', type: 'number', prompt: 'Écris en chiffres : deux mille trois cent six.', answer: 2306, explanation: '2 milliers, 3 centaines, 0 dizaine, 6 unités : 2 306.' },
      { id: 'q2', type: 'number', prompt: 'Quel est le chiffre des centaines dans 8 472 ?', answer: 4, explanation: '8 milliers, 4 centaines, 7 dizaines et 2 unités : le chiffre des centaines est 4.' },
      { id: 'q3', type: 'qcm', prompt: 'Comment lit-on 5 018 ?', choices: [
          'cinq cent dix-huit',
          'cinq mille cent huit',
          'cinq mille dix-huit'
        ], answer: 2, explanation: '5 milliers, 0 centaine, 1 dizaine et 8 unités : cinq mille dix-huit.' },
      { id: 'q4', type: 'number', prompt: 'Recompose le nombre : 7 000 + 400 + 5', answer: 7405, explanation: '7 milliers, 4 centaines, 0 dizaine et 5 unités : 7 405.' },
      { id: 'q5', type: 'qcm', prompt: 'Quelle est la décomposition de 9 260 ?', choices: [
          '9 000 + 200 + 60',
          '900 + 20 + 6',
          '9 000 + 200 + 6'
        ], answer: 0, explanation: '9 milliers, 2 centaines, 6 dizaines, 0 unité : 9 000 + 200 + 60 = 9 260.' },
      { id: 'q6', type: 'number', prompt: 'Quel nombre vient juste après 4 999 ?', answer: 5000, explanation: '4 999 + 1 = 5 000. On complète un nouveau millier.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? 10 centaines font 1 millier.', answer: true, explanation: 'Vrai. 10 fois 100 font 1 000.' },
      { id: 'q8', type: 'number', prompt: 'Une école reçoit 3 cartons de 1 000 feuilles, 2 paquets de 100 feuilles et 8 feuilles seules. Combien de feuilles reçoit-elle ?', answer: 3208, unit: 'feuilles', explanation: '3 000 + 200 + 8 = 3 208 feuilles.' },
      { id: 'q9', type: 'qcm', prompt: 'Dans quel nombre le chiffre 6 vaut-il 600 ?', choices: [
          '6 210',
          '1 630',
          '2 064',
          '3 906'
        ], answer: 1, explanation: 'Dans 1 630, le 6 est à la place des centaines : il vaut 600. Dans 6 210, il vaut 6 000 ; dans 2 064, il vaut 60 ; dans 3 906, il vaut 6.' },
      { id: 'q10', type: 'open', prompt: 'Décompose 8 095 et explique à quoi sert le 0.', modelAnswer: '8 095 = 8 000 + 90 + 5. Il y a 8 milliers, 0 centaine, 9 dizaines et 5 unités. Le 0 garde la place des centaines. Sans lui, on lirait 895.', explanation: 'Le chiffre 0 est nécessaire pour que le 8 reste à la place des milliers.' }
    ] },
  { id: '3AP-math-p1', levelId: '3AP', subjectId: 'math', title: 'Comparer et ranger les nombres de 0 à 9 999', lang: 'fr', objectives: [
      'Comparer deux nombres jusqu’à 9 999',
      'Ranger des nombres dans l’ordre croissant ou décroissant',
      'Encadrer un nombre entre deux milliers ou deux centaines'
    ], lesson: [
      { type: 'h', text: 'Qui a fait le plus de pas ?' },
      { type: 'p', text: 'Pendant une randonnée dans l’Atlas, trois amis comptent leurs pas. Itto en fait 6 210, Daoud 6 120 et Nihal 980. Qui a marché le plus ? Pour répondre, il faut comparer des nombres.' },
      { type: 'h', text: 'Comparer deux nombres' },
      { type: 'rule', text: 'Si les nombres n’ont pas autant de chiffres, celui qui a le plus de chiffres est le plus grand : 6 120 > 980.' },
      { type: 'rule', text: 'S’ils ont autant de chiffres, je compare depuis la gauche : les milliers, puis les centaines, puis les dizaines, puis les unités. Je m’arrête à la première différence.' },
      { type: 'p', text: 'Le signe < se lit « est plus petit que ». Le signe > se lit « est plus grand que ». Le côté ouvert est toujours du côté du plus grand nombre.' },
      { type: 'example', text: 'Je compare 6 210 et 6 120. Milliers : 6 et 6, égaux. Centaines : 2 et 1. 2 est plus grand que 1, donc 6 210 > 6 120. Itto a marché le plus.' },
      { type: 'example', text: 'Je compare 3 080 et 3 008. Milliers égaux, centaines égales (0 et 0). Dizaines : 8 et 0. Donc 3 080 > 3 008.' },
      { type: 'h', text: 'Ranger des nombres' },
      { type: 'rule', text: 'Ordre croissant : du plus petit au plus grand, avec le signe <. Ordre décroissant : du plus grand au plus petit, avec le signe >.' },
      { type: 'list', items: [
          '1. Je cherche le plus petit nombre et je l’écris.',
          '2. Je le barre dans la liste.',
          '3. Je cherche le plus petit de ceux qui restent.',
          '4. Je continue, puis je vérifie que j’ai écrit tous les nombres.'
        ] },
      { type: 'example', text: 'Je range 2 450, 2 045, 5 240 et 940 dans l’ordre croissant. 940 a trois chiffres : il est le premier. Ensuite 2 045 et 2 450 ont 2 milliers, et 0 centaine est plus petit que 4 centaines. Enfin 5 240. Donc 940 < 2 045 < 2 450 < 5 240.' },
      { type: 'h', text: 'Encadrer un nombre' },
      { type: 'p', text: 'Encadrer, c’est placer un nombre entre deux autres. On peut choisir deux milliers qui se suivent, ou deux centaines qui se suivent.' },
      { type: 'example', text: 'J’encadre 4 736. Entre deux milliers : 4 000 < 4 736 < 5 000. Entre deux centaines : 4 700 < 4 736 < 4 800.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne te laisse pas tromper par les grands chiffres : 999 est plus petit que 1 000, car il a seulement trois chiffres. Commence toujours à gauche, et non par les unités.' },
      { type: 'rule', text: 'Je retiens : je compte d’abord les chiffres, puis je compare à partir des milliers. Croissant : ça monte. Décroissant : ça descend.' },
      { type: 'tip', text: 'Pense à un escalier : dans l’ordre croissant, tu montes une marche à chaque nombre. Tu vas y arriver !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quel signe faut-il mettre ? 4 320 … 4 230', choices: [
          '<',
          '=',
          '>'
        ], answer: 2, explanation: 'Les milliers sont égaux. Centaines : 3 est plus grand que 2. Donc 4 320 > 4 230.' },
      { id: 'q2', type: 'tf', prompt: 'Vrai ou faux ? 3 080 < 3 008', answer: false, explanation: 'Faux. Les dizaines sont 8 et 0. Donc 3 080 > 3 008.' },
      { id: 'q3', type: 'qcm', prompt: 'Quel nombre est le plus grand ?', choices: [
          '5 099',
          '5 910',
          '5 901',
          '999'
        ], answer: 1, explanation: '5 910 et 5 901 ont 5 milliers et 9 centaines. Je compare les dizaines : 1 > 0. Le plus grand est 5 910.' },
      { id: 'q4', type: 'number', prompt: 'Écris le plus petit de ces nombres : 7 001, 1 700, 1 070, 7 100.', answer: 1070, explanation: '1 700 et 1 070 ont 1 millier. Centaines : 0 < 7. Le plus petit est 1 070.' },
      { id: 'q5', type: 'qcm', prompt: 'Quelle liste est rangée dans l’ordre décroissant ?', choices: [
          '8 500, 8 050, 5 800, 850',
          '850, 5 800, 8 050, 8 500',
          '8 050, 8 500, 5 800, 850'
        ], answer: 0, explanation: 'Décroissant : du plus grand au plus petit. 8 500 > 8 050 > 5 800 > 850.' },
      { id: 'q6', type: 'number', prompt: 'Complète avec le millier suivant : 6 000 < 6 342 < …', answer: 7000, explanation: '6 342 est entre 6 000 et 7 000, deux milliers qui se suivent.' },
      { id: 'q7', type: 'number', prompt: 'Quel nombre vient juste avant 3 000 ?', answer: 2999, explanation: '3 000 − 1 = 2 999.' },
      { id: 'q8', type: 'qcm', prompt: 'Entre quelles centaines se trouve 2 587 ?', choices: [
          '2 000 et 3 000',
          '2 600 et 2 700',
          '2 500 et 2 600'
        ], answer: 2, explanation: '2 587 a 25 centaines et encore 87 unités : 2 500 < 2 587 < 2 600. Les nombres 2 000 et 3 000 sont des milliers.' },
      { id: 'q9', type: 'tf', prompt: 'Vrai ou faux ? 1 000 est plus grand que 999.', answer: true, explanation: 'Vrai. 1 000 a quatre chiffres et 999 en a trois.' },
      { id: 'q10', type: 'open', prompt: 'Avec les chiffres 3, 7, 0 et 5, utilisés une seule fois chacun, écris le plus grand nombre de quatre chiffres. Explique.', modelAnswer: 'Le plus grand nombre est 7 530. Je place le plus grand chiffre aux milliers : 7. Puis je place 5 aux centaines, 3 aux dizaines et 0 aux unités.', explanation: 'Le chiffre de gauche compte le plus. On place donc les chiffres du plus grand au plus petit.' }
    ] },
  { id: '3AP-math-o4', levelId: '3AP', subjectId: 'math', title: 'La technique de l’addition jusqu’à 9 999', lang: 'fr', objectives: [
      'Poser une addition en colonnes',
      'Utiliser les retenues',
      'Vérifier la somme et résoudre un problème'
    ], lesson: [
      { type: 'h', text: 'Combien d’olives ?' },
      { type: 'p', text: 'Une coopérative de Taounate remplit des caisses d’olives. Lundi, elle prépare 2 478 kg. Mardi, elle prépare 1 365 kg. Combien de kilos en tout ? Les nombres sont grands : on pose l’addition.' },
      { type: 'h', text: 'Bien poser l’opération' },
      { type: 'rule', text: 'J’écris les nombres l’un sous l’autre : unités sous unités, dizaines sous dizaines, centaines sous centaines, milliers sous milliers. Je commence toujours par les unités, à droite.' },
      { type: 'rule', text: 'Si une colonne donne 10 ou plus, j’écris le chiffre des unités et je reporte 1 dans la colonne de gauche. Ce 1 s’appelle la retenue.' },
      { type: 'p', text: 'Pourquoi ? Parce que 10 unités font 1 dizaine, 10 dizaines font 1 centaine et 10 centaines font 1 millier.' },
      { type: 'h', text: 'Des exemples résolus' },
      { type: 'example', text: 'Sans retenue : 3 256 + 1 432. Unités : 6 + 2 = 8. Dizaines : 5 + 3 = 8. Centaines : 2 + 4 = 6. Milliers : 3 + 1 = 4. Somme : 4 688.' },
      { type: 'example', text: 'Avec retenues : 2 478 + 1 365. Unités : 8 + 5 = 13, j’écris 3, je retiens 1. Dizaines : 7 + 6 + 1 = 14, j’écris 4, je retiens 1. Centaines : 4 + 3 + 1 = 8. Milliers : 2 + 1 = 3. La coopérative prépare 3 843 kg.' },
      { type: 'example', text: 'Nombres de tailles différentes : 1 250 + 875. J’aligne à droite. Unités : 0 + 5 = 5. Dizaines : 5 + 7 = 12, j’écris 2, je retiens 1. Centaines : 2 + 8 + 1 = 11, j’écris 1, je retiens 1. Milliers : 1 + 1 = 2. Somme : 2 125.' },
      { type: 'example', text: 'Trois nombres : 1 204 + 350 + 27. Unités : 4 + 0 + 7 = 11, j’écris 1, je retiens 1. Dizaines : 0 + 5 + 2 + 1 = 8. Centaines : 2 + 3 = 5. Milliers : 1. Somme : 1 581.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je cherche à peu près le résultat : 2 478 + 1 365, c’est proche de 2 500 + 1 400 = 3 900.',
          '2. Je pose et j’aligne.',
          '3. Je calcule de droite à gauche.',
          '4. J’écris les retenues en haut.',
          '5. Je compare mon résultat avec mon estimation.'
        ] },
      { type: 'p', text: 'Pour vérifier, je peux aussi changer l’ordre des nombres : 1 365 + 2 478 donne la même somme, 3 843.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Deux oublis arrivent souvent : ne pas ajouter la retenue, ou mal aligner les chiffres. Utilise les carreaux de ton cahier : un chiffre dans chaque carreau.' },
      { type: 'rule', text: 'Je retiens : j’aligne à droite, je commence par les unités et j’ajoute chaque retenue à la colonne suivante.' },
      { type: 'tip', text: 'Écris tes retenues en couleur : elles seront faciles à voir et ton calcul sera juste !' }
    ], exercises: [
      { id: 'q1', type: 'number', prompt: 'Calcule : 5 123 + 2 645', answer: 7768, explanation: 'Unités : 3 + 5 = 8. Dizaines : 2 + 4 = 6. Centaines : 1 + 6 = 7. Milliers : 5 + 2 = 7. Somme : 7 768.' },
      { id: 'q2', type: 'number', prompt: 'Calcule : 4 587 + 2 645', answer: 7232, explanation: 'Unités : 7 + 5 = 12, j’écris 2, je retiens 1. Dizaines : 8 + 4 + 1 = 13, j’écris 3, je retiens 1. Centaines : 5 + 6 + 1 = 12, j’écris 2, je retiens 1. Milliers : 4 + 2 + 1 = 7. Somme : 7 232.' },
      { id: 'q3', type: 'qcm', prompt: 'Combien font 1 999 + 1 ?', choices: [
          '1 990',
          '2 000',
          '2 100'
        ], answer: 1, explanation: 'Il y a une retenue dans chaque colonne : 1 999 + 1 = 2 000.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Dans une addition posée, on commence par la colonne des milliers.', answer: false, explanation: 'Faux. On commence par les unités, à droite, pour pouvoir reporter les retenues.' },
      { id: 'q5', type: 'qcm', prompt: 'Pour poser 3 405 + 62, où place-t-on le 2 de 62 ?', choices: [
          'sous le 3',
          'sous le 4',
          'sous le 5'
        ], answer: 2, explanation: 'Le 2 est le chiffre des unités. Il va sous le 5, le chiffre des unités de 3 405.' },
      { id: 'q6', type: 'number', prompt: 'Calcule : 3 405 + 62', answer: 3467, explanation: 'Unités : 5 + 2 = 7. Dizaines : 0 + 6 = 6. Centaines : 4. Milliers : 3. Somme : 3 467.' },
      { id: 'q7', type: 'number', prompt: 'Une école a reçu 1 375 livres en arabe et 948 livres en français. Combien de livres a-t-elle reçus en tout ?', answer: 2323, unit: 'livres', explanation: 'On réunit : 1 375 + 948 = 2 323. Unités : 5 + 8 = 13. Dizaines : 7 + 4 + 1 = 12. Centaines : 3 + 9 + 1 = 13. Milliers : 1 + 1 = 2.' },
      { id: 'q8', type: 'qcm', prompt: 'Sans poser l’opération, trouve le résultat le plus proche de 3 020 + 1 985.', choices: [
          '5 000',
          '4 000',
          '6 000'
        ], answer: 0, explanation: '3 020 est proche de 3 000 et 1 985 est proche de 2 000. 3 000 + 2 000 = 5 000.' },
      { id: 'q9', type: 'open', prompt: 'Une famille achète un réfrigérateur à 3 850 dirhams et un four à 1 490 dirhams. Combien paie-t-elle ? Écris les étapes.', modelAnswer: 'Je calcule 3 850 + 1 490. Unités : 0 + 0 = 0. Dizaines : 5 + 9 = 14, j’écris 4, je retiens 1. Centaines : 8 + 4 + 1 = 13, j’écris 3, je retiens 1. Milliers : 3 + 1 + 1 = 5. La famille paie 5 340 dirhams.', explanation: 'On cherche le prix des deux objets ensemble : c’est une addition avec deux retenues.' }
    ] },
  { id: '3AP-math-o5', levelId: '3AP', subjectId: 'math', title: 'La technique de la soustraction jusqu’à 9 999', lang: 'fr', objectives: [
      'Poser une soustraction en colonnes',
      'Utiliser les retenues',
      'Vérifier une différence avec une addition'
    ], lesson: [
      { type: 'h', text: 'Combien reste-t-il ?' },
      { type: 'p', text: 'Le réservoir du jardin de Guelmim contient 5 324 litres d’eau. Batoul et son père utilisent 1 758 litres pour arroser. Combien de litres reste-t-il ? On enlève : c’est une soustraction.' },
      { type: 'h', text: 'Bien poser l’opération' },
      { type: 'rule', text: 'J’écris le plus grand nombre en haut. J’aligne les unités, les dizaines, les centaines et les milliers. Je commence par les unités, à droite. Le résultat s’appelle la différence.' },
      { type: 'example', text: 'Sans retenue : 6 875 − 2 341. Unités : 5 − 1 = 4. Dizaines : 7 − 4 = 3. Centaines : 8 − 3 = 5. Milliers : 6 − 2 = 4. Différence : 4 534.' },
      { type: 'h', text: 'Quand le chiffre du haut est trop petit' },
      { type: 'rule', text: 'J’ajoute 10 au chiffre du haut et j’ajoute 1 au chiffre du bas de la colonne suivante. C’est la retenue. Comme j’ajoute la même quantité en haut et en bas, la différence ne change pas.' },
      { type: 'example', text: 'Une retenue : 783 − 458. Unités : 3 est trop petit, je fais 13 − 8 = 5. Dizaines : 5 + 1 = 6, puis 8 − 6 = 2. Centaines : 7 − 4 = 3. Différence : 325.' },
      { type: 'example', text: 'Plusieurs retenues : 5 324 − 1 758. Unités : 14 − 8 = 6. Dizaines : 5 + 1 = 6, puis 12 − 6 = 6. Centaines : 7 + 1 = 8, puis 13 − 8 = 5. Milliers : 1 + 1 = 2, puis 5 − 2 = 3. Il reste 3 566 litres.' },
      { type: 'example', text: 'Avec des zéros : 4 000 − 1 256. Unités : 10 − 6 = 4. Dizaines : 5 + 1 = 6, puis 10 − 6 = 4. Centaines : 2 + 1 = 3, puis 10 − 3 = 7. Milliers : 1 + 1 = 2, puis 4 − 2 = 2. Différence : 2 744.' },
      { type: 'h', text: 'Vérifier' },
      { type: 'rule', text: 'J’ajoute la différence et le nombre du bas. Je dois retrouver le nombre du haut : 3 566 + 1 758 = 5 324.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. J’écris le plus grand nombre en haut et j’aligne.',
          '2. Je commence par les unités.',
          '3. Si c’est impossible, j’ajoute 10 en haut et 1 en bas, à gauche.',
          '4. Je continue jusqu’aux milliers.',
          '5. Je vérifie avec une addition.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'N’inverse jamais les chiffres : dans 5 324 − 1 758, on ne fait pas 8 − 4 pour les unités. Et quand tu as ajouté 10 en haut, n’oublie pas le 1 en bas dans la colonne suivante.' },
      { type: 'rule', text: 'Je retiens : le plus grand nombre en haut, de droite à gauche, et une addition pour vérifier.' },
      { type: 'tip', text: 'Une soustraction vérifiée, c’est un calcul dont tu es sûr. Prends ce petit temps, il en vaut la peine !' }
    ], exercises: [
      { id: 'q1', type: 'number', prompt: 'Calcule : 7 968 − 3 425', answer: 4543, explanation: 'Unités : 8 − 5 = 3. Dizaines : 6 − 2 = 4. Centaines : 9 − 4 = 5. Milliers : 7 − 3 = 4. Différence : 4 543.' },
      { id: 'q2', type: 'number', prompt: 'Calcule : 2 651 − 1 427', answer: 1224, explanation: 'Unités : 11 − 7 = 4. Dizaines : 2 + 1 = 3, puis 5 − 3 = 2. Centaines : 6 − 4 = 2. Milliers : 2 − 1 = 1. Différence : 1 224.' },
      { id: 'q3', type: 'qcm', prompt: 'Comment vérifier que 7 500 − 2 300 = 5 200 ?', choices: [
          '5 200 + 2 300',
          '5 200 − 2 300',
          '7 500 + 2 300'
        ], answer: 0, explanation: '5 200 + 2 300 = 7 500. On retrouve le nombre du haut : le calcul est juste.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? 9 999 − 1 111 = 8 888', answer: true, explanation: 'Vrai. Dans chaque colonne, on calcule 9 − 1 = 8.' },
      { id: 'q5', type: 'number', prompt: 'Calcule : 6 000 − 2 375', answer: 3625, explanation: 'Unités : 10 − 5 = 5. Dizaines : 7 + 1 = 8, puis 10 − 8 = 2. Centaines : 3 + 1 = 4, puis 10 − 4 = 6. Milliers : 2 + 1 = 3, puis 6 − 3 = 3. Différence : 3 625.' },
      { id: 'q6', type: 'qcm', prompt: 'Dans 4 352 − 1 628, que fait-on pour les unités ?', choices: [
          '8 − 2 = 6',
          '2 − 8 = 0',
          '12 − 8 = 4'
        ], answer: 2, explanation: '2 est trop petit pour enlever 8. J’ajoute 10 : 12 − 8 = 4, puis je pense à la retenue.' },
      { id: 'q7', type: 'number', prompt: 'Un vélo coûte 2 450 dirhams. Ayman a 1 875 dirhams. Combien d’argent lui manque-t-il ?', answer: 575, unit: 'dirhams', explanation: 'On cherche ce qui manque : 2 450 − 1 875 = 575. Vérification : 575 + 1 875 = 2 450.' },
      { id: 'q8', type: 'tf', prompt: 'Vrai ou faux ? Dans une soustraction posée, on écrit le plus petit nombre en haut.', answer: false, explanation: 'Faux. On écrit le plus grand nombre en haut, car c’est de lui que l’on enlève.' },
      { id: 'q9', type: 'open', prompt: 'Un théâtre a 1 200 places. 846 places sont occupées. Combien de places sont libres ? Pose, calcule et vérifie.', modelAnswer: 'Je calcule 1 200 − 846. Unités : 10 − 6 = 4. Dizaines : 4 + 1 = 5, puis 10 − 5 = 5. Centaines : 8 + 1 = 9, puis 12 − 9 = 3. Milliers : 0 + 1 = 1, puis 1 − 1 = 0. Il y a 354 places libres. Vérification : 354 + 846 = 1 200.', explanation: 'Les places libres sont celles qui restent quand on enlève les places occupées.' }
    ] },
  { id: '3AP-math-p2', levelId: '3AP', subjectId: 'math', title: 'Problèmes d’addition et de soustraction', lang: 'fr', objectives: [
      'Comprendre un énoncé et trouver la question',
      'Choisir l’addition ou la soustraction',
      'Écrire le calcul et une phrase réponse'
    ], lesson: [
      { type: 'h', text: 'Un problème, c’est une petite histoire' },
      { type: 'p', text: 'Au souk, Mbarek vend des melons. Le matin, il en a 1 450. Le soir, il lui en reste 380. Il se demande : combien de melons ai-je vendus ? Dans cette histoire, il y a des informations et une question. À nous de trouver le bon calcul.' },
      { type: 'h', text: 'Quelle opération choisir ?' },
      { type: 'rule', text: 'J’additionne quand je réunis plusieurs quantités, quand j’ajoute ou quand je cherche « en tout ».' },
      { type: 'rule', text: 'Je soustrais quand j’enlève, quand je cherche ce qui reste, ce qui manque, ou « combien de plus ».' },
      { type: 'p', text: 'Attention : un mot ne suffit pas toujours. Imagine la scène ou fais un dessin. Demande-toi : le résultat sera-t-il plus grand ou plus petit que le nombre de départ ?' },
      { type: 'h', text: 'Ma méthode en cinq étapes' },
      { type: 'list', items: [
          '1. Je lis deux fois l’énoncé.',
          '2. Je souligne la question.',
          '3. Je cherche les nombres utiles et je fais un dessin.',
          '4. Je choisis l’opération et je calcule.',
          '5. J’écris une phrase réponse avec le mot qui convient : melons, dirhams, élèves…'
        ] },
      { type: 'h', text: 'Des problèmes résolus' },
      { type: 'example', text: 'Réunir : Une école a 635 filles et 578 garçons. Combien d’élèves a-t-elle ? Je réunis : 635 + 578 = 1 213. L’école a 1 213 élèves.' },
      { type: 'example', text: 'Chercher ce qui est parti : Mbarek avait 1 450 melons et il en reste 380. Je calcule : 1 450 − 380 = 1 070. Mbarek a vendu 1 070 melons.' },
      { type: 'example', text: 'Comparer : Un village a 2 340 habitants et un autre en a 1 975. Combien le premier a-t-il d’habitants de plus ? Je cherche l’écart : 2 340 − 1 975 = 365. Il a 365 habitants de plus.' },
      { type: 'example', text: 'Deux étapes : Soraya a 500 dirhams. Elle achète un sac à 185 dirhams et un livre à 60 dirhams. Combien lui reste-t-il ? Étape 1, les achats : 185 + 60 = 245. Étape 2, le reste : 500 − 245 = 255. Il lui reste 255 dirhams.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Parfois, un énoncé donne un nombre qui ne sert pas. Exemple : « Anouar a 8 ans. Il a 120 billes et il en gagne 35. » Pour trouver les billes, l’âge ne sert à rien : 120 + 35 = 155. Parfois aussi, le mot « plus » est dans l’histoire, mais on doit soustraire.' },
      { type: 'example', text: 'Anouar a 155 billes. Il en a 40 de plus que Manal. Combien Manal a-t-elle de billes ? Manal en a moins : 155 − 40 = 115. Elle a 115 billes.' },
      { type: 'rule', text: 'Je retiens : je lis, je dessine, je choisis l’opération, je calcule, puis j’écris une phrase réponse. Je vérifie que ma réponse est possible.' },
      { type: 'tip', text: 'Invente un problème avec les prix du souk et donne-le à quelqu’un de ta famille. C’est une bonne façon de t’entraîner !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: '« Combien en tout ? » Quelle opération fait-on le plus souvent pour réunir deux quantités ?', choices: [
          'une soustraction',
          'une addition',
          'aucune opération'
        ], answer: 1, explanation: 'Réunir des quantités, c’est additionner.' },
      { id: 'q2', type: 'number', prompt: 'Un parking a 1 250 places. 840 places sont prises. Combien de places sont libres ?', answer: 410, unit: 'places', explanation: 'On enlève les places prises : 1 250 − 840 = 410.' },
      { id: 'q3', type: 'number', prompt: 'Un camion transporte 1 480 kg de dattes et 765 kg de figues. Quelle masse transporte-t-il en tout ?', answer: 2245, unit: 'kg', explanation: 'On réunit les deux masses : 1 480 + 765 = 2 245 kg.' },
      { id: 'q4', type: 'qcm', prompt: 'Ghada a 90 images. Elle en a 25 de plus que Belaid. Combien Belaid a-t-il d’images ?', choices: [
          '115',
          '90',
          '65'
        ], answer: 2, explanation: 'Belaid en a moins que Ghada : 90 − 25 = 65. Le mot « plus » ne veut pas toujours dire additionner.' },
      { id: 'q5', type: 'qcm', prompt: '« Abla a 9 ans. Elle lit un livre de 240 pages. Elle a lu 95 pages. Combien de pages lui reste-t-il ? » Quel nombre ne sert pas ?', choices: [
          '9',
          '240',
          '95'
        ], answer: 0, explanation: 'L’âge d’Abla n’aide pas à trouver les pages qui restent.' },
      { id: 'q6', type: 'number', prompt: 'Dans le problème d’Abla (un livre de 240 pages, 95 pages lues), combien de pages lui reste-t-il à lire ?', answer: 145, unit: 'pages', explanation: 'On enlève les pages lues : 240 − 95 = 145.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? Pour savoir combien il manque pour arriver à 1 000 quand on a 700, on calcule 1 000 − 700.', answer: true, explanation: 'Vrai. Chercher ce qui manque, c’est soustraire : 1 000 − 700 = 300.' },
      { id: 'q8', type: 'number', prompt: 'Un marchand a 2 000 œufs. Il en vend 650 le matin et 480 le soir. Combien d’œufs lui reste-t-il ?', answer: 870, unit: 'œufs', explanation: 'Œufs vendus : 650 + 480 = 1 130. Œufs qui restent : 2 000 − 1 130 = 870.' },
      { id: 'q9', type: 'open', prompt: 'Une classe veut acheter un ordinateur à 4 200 dirhams. Elle a récolté 1 850 dirhams en mars et 1 375 dirhams en avril. Combien manque-t-il ?', modelAnswer: 'Argent récolté : 1 850 + 1 375 = 3 225 dirhams. Argent qui manque : 4 200 − 3 225 = 975 dirhams. Il manque 975 dirhams à la classe.', explanation: 'Il y a deux étapes : d’abord une addition pour l’argent récolté, puis une soustraction pour ce qui manque.' }
    ] },
  { id: '3AP-math-4', levelId: '3AP', subjectId: 'math', title: 'Les angles', lang: 'fr', objectives: [
      'Reconnaître un angle, son sommet et ses côtés',
      'Vérifier un angle droit avec l’équerre',
      'Distinguer un angle droit, un angle aigu et un angle obtus'
    ], lesson: [
      { type: 'h', text: 'Ouvrir et fermer' },
      { type: 'p', text: 'Ouvre un livre un tout petit peu, puis ouvre-le davantage. Ouvre et ferme des ciseaux. À chaque fois, l’ouverture change. En géométrie, cette ouverture entre deux lignes droites s’appelle un angle.' },
      { type: 'h', text: 'Le sommet et les côtés' },
      { type: 'rule', text: 'Un angle est formé par deux demi-droites qui partent du même point. Ce point est le sommet de l’angle. Les deux demi-droites sont les côtés de l’angle.' },
      { type: 'p', text: 'Ce qui compte, c’est l’ouverture. Si tu dessines des côtés plus longs, l’angle ne change pas.' },
      { type: 'h', text: 'Trois sortes d’angles' },
      { type: 'rule', text: 'L’angle droit a la forme du coin d’une feuille. On le marque par un petit carré.' },
      { type: 'rule', text: 'L’angle aigu est plus petit, donc plus fermé, que l’angle droit. L’angle obtus est plus grand, donc plus ouvert, que l’angle droit.' },
      { type: 'list', items: [
          'Angle droit : le coin d’une porte, d’un cahier, d’une fenêtre.',
          'Angle aigu : la pointe d’une part de pizza, un livre à peine ouvert.',
          'Angle obtus : un éventail très ouvert, le dossier d’une chaise longue.'
        ] },
      { type: 'h', text: 'Vérifier avec l’équerre' },
      { type: 'list', items: [
          '1. Je place le coin droit de l’équerre sur le sommet de l’angle.',
          '2. Je pose un bord de l’équerre sur un côté de l’angle.',
          '3. Je regarde l’autre côté. S’il suit l’autre bord, l’angle est droit.',
          '4. S’il passe sous l’équerre, l’angle est aigu. S’il dépasse à l’extérieur, l’angle est obtus.'
        ] },
      { type: 'example', text: 'Tama pose son équerre sur le coin de son ardoise. Les deux côtés suivent les bords de l’équerre. L’angle est droit.' },
      { type: 'example', text: 'Abdeslam pose son équerre sur la pointe d’une part de gâteau. Le deuxième côté est caché sous l’équerre. L’angle est plus petit que l’angle droit : il est aigu.' },
      { type: 'example', text: 'Il est 3 heures pile. La grande aiguille est sur 12 et la petite est sur 3. Elles forment un angle droit. À 1 heure pile, les aiguilles sont plus serrées : l’angle est aigu. À 4 heures pile, elles sont plus écartées : l’angle est obtus.' },
      { type: 'h', text: 'Fabriquer une équerre en papier' },
      { type: 'p', text: 'Plie une feuille en deux. Plie-la encore une fois, en posant bien le premier pli sur lui-même. Le coin obtenu est un angle droit. Tu peux t’en servir pour vérifier les angles de la classe.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Un angle droit peut être penché : il reste droit même si on tourne la feuille. Vérifie avec l’équerre, pas seulement avec les yeux. Et ne regarde pas la longueur des côtés pour comparer deux angles.' },
      { type: 'rule', text: 'Je retiens : un angle a un sommet et deux côtés. Aigu : plus petit que l’angle droit. Obtus : plus grand que l’angle droit.' },
      { type: 'tip', text: 'Avec tes deux bras, fais un angle aigu, puis droit, puis obtus. Ton corps est un super outil de géométrie !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Comment s’appelle le point où se rencontrent les deux côtés d’un angle ?', choices: [
          'le milieu',
          'le centre',
          'le sommet'
        ], answer: 2, explanation: 'Les deux côtés partent du même point : le sommet de l’angle.' },
      { id: 'q2', type: 'qcm', prompt: 'Quel instrument sert à vérifier un angle droit ?', choices: [
          'le compas',
          'l’équerre',
          'la balance'
        ], answer: 1, explanation: 'L’équerre a un angle droit. On la pose sur l’angle pour comparer.' },
      { id: 'q3', type: 'tf', prompt: 'Vrai ou faux ? Le coin d’une feuille de cahier est un angle droit.', answer: true, explanation: 'Vrai. C’est même un bon modèle pour reconnaître un angle droit.' },
      { id: 'q4', type: 'text', prompt: 'Complète : un angle plus petit que l’angle droit est un angle …', accept: [
          'aigu',
          'angle aigu',
          'un angle aigu'
        ], explanation: 'Aigu veut dire ici plus fermé que l’angle droit.' },
      { id: 'q5', type: 'qcm', prompt: 'Quelle heure pile montre un angle droit entre les deux aiguilles ?', choices: [
          '3 heures',
          '1 heure',
          '6 heures'
        ], answer: 0, explanation: 'À 3 heures, la grande aiguille est sur 12 et la petite sur 3 : elles forment un angle droit. À 6 heures, elles sont sur une même ligne droite.' },
      { id: 'q6', type: 'tf', prompt: 'Vrai ou faux ? Si on allonge les côtés d’un angle, l’angle devient plus grand.', answer: false, explanation: 'Faux. L’angle est une ouverture. Elle ne change pas quand les côtés sont plus longs.' },
      { id: 'q7', type: 'number', prompt: 'Combien d’angles droits a un carré ?', answer: 4, unit: 'angles droits', explanation: 'Un carré a quatre coins, et chacun est un angle droit.' },
      { id: 'q8', type: 'qcm', prompt: 'Je pose l’équerre sur un angle. Le deuxième côté dépasse à l’extérieur de l’équerre. Cet angle est…', choices: [
          'droit',
          'aigu',
          'obtus'
        ], answer: 2, explanation: 'L’angle est plus ouvert que l’angle droit de l’équerre : il est obtus.' },
      { id: 'q9', type: 'open', prompt: 'Explique comment vérifier que le coin d’une table est un angle droit.', modelAnswer: 'Je place le coin droit de l’équerre sur le coin de la table. Je pose un bord de l’équerre le long d’un côté de la table. Je regarde si l’autre côté de la table suit l’autre bord de l’équerre. Si oui, l’angle est droit.', explanation: 'Il faut placer le sommet et un premier côté avant de regarder le deuxième côté.' }
    ] }
];
