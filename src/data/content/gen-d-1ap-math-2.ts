import type { Chapter } from '../types';

export const GEN_D_1AP_MATH_2: Chapter[] = [
  {
    id: "1AP-math-o9",
    levelId: "1AP",
    subjectId: "math",
    title: "Tracer des figures sur quadrillage",
    lang: "fr",
    objectives: [
      "Reconnaître le carré, le rectangle et le triangle",
      "Suivre les lignes d’un quadrillage en comptant les carreaux",
      "Tracer un carré et un rectangle avec la règle"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "Touda regarde le sol de la cuisine, à Azilal. Il est couvert de petits carreaux bien rangés. Sur son cahier aussi, il y a des carreaux ! Touda veut dessiner une maison. Les carreaux vont l’aider."
      },
      {
        type: "h",
        text: "Le quadrillage"
      },
      {
        type: "p",
        text: "Un quadrillage est fait de lignes droites. Ces lignes se croisent et forment des petits carreaux, tous pareils. Un nœud est un point où deux lignes se croisent."
      },
      {
        type: "rule",
        text: "Pour bien tracer : je pars d’un nœud, je suis les lignes et je compte les carreaux."
      },
      {
        type: "h",
        text: "Les figures"
      },
      {
        type: "list",
        items: [
          "Le carré a 4 côtés de même longueur.",
          "Le rectangle a 4 côtés : 2 longs et 2 courts.",
          "Le triangle a 3 côtés."
        ]
      },
      {
        type: "rule",
        text: "Pour un carré, je compte le même nombre de carreaux pour chaque côté."
      },
      {
        type: "h",
        text: "Je trace pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je marque un point sur un nœud.",
          "2. Je compte les carreaux vers la droite et je marque un autre point.",
          "3. Je fais pareil vers le bas, puis vers la gauche, puis vers le haut.",
          "4. Je relie les points avec la règle."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : un carré de 3 carreaux. Je vais 3 carreaux à droite, 3 en bas, 3 à gauche, 3 en haut. Je reviens au point de départ : c’est gagné !"
      },
      {
        type: "example",
        text: "Exemple 2 : un rectangle de 5 carreaux sur 2. Je vais 5 carreaux à droite, 2 en bas, 5 à gauche, 2 en haut."
      },
      {
        type: "example",
        text: "Exemple 3 : la maison de Touda. Elle trace un carré de 4 carreaux. Puis elle trace un triangle au-dessus : c’est le toit."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "Je compte les carreaux, pas les nœuds. Si je compte le point de départ comme 1, mon trait est trop court."
      },
      {
        type: "rule",
        text: "À retenir : je pars d’un nœud, je compte les carreaux, je trace à la règle et je reviens au départ."
      },
      {
        type: "tip",
        text: "Tiens bien ta règle avec une main et trace doucement avec l’autre. Ton trait sera bien droit !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Combien de côtés a un triangle ?",
        answer: 3,
        explanation: "Je compte les côtés du triangle : 1, 2, 3. Il a 3 côtés."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Combien de côtés a un carré ?",
        answer: 4,
        explanation: "Le carré a 4 côtés, et ils ont tous la même longueur."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Une figure a 4 côtés : 2 longs et 2 courts. C’est…",
        choices: [
          "un triangle",
          "un rectangle",
          "un rond"
        ],
        answer: 1,
        explanation: "Le rectangle a 2 côtés longs et 2 côtés courts."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Les 4 côtés d’un carré ont la même longueur.",
        answer: true,
        explanation: "C’est vrai : on compte le même nombre de carreaux pour chaque côté."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Brahim trace un carré. Le premier côté mesure 2 carreaux. Combien de carreaux mesure le deuxième côté ?",
        answer: 2,
        unit: "carreaux",
        explanation: "Dans un carré, tous les côtés sont pareils. Le deuxième côté mesure aussi 2 carreaux."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "D’où faut-il partir pour tracer sur un quadrillage ?",
        choices: [
          "Du milieu d’un carreau",
          "De n’importe où",
          "D’un nœud"
        ],
        answer: 2,
        explanation: "Le nœud est le point où deux lignes se croisent. En partant d’un nœud, on peut suivre les lignes."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Je vais 4 carreaux à droite, 4 en bas, 4 à gauche, 4 en haut. Quelle figure ai-je tracée ?",
        choices: [
          "un carré",
          "un triangle",
          "un rectangle long"
        ],
        answer: 0,
        explanation: "Les 4 côtés mesurent 4 carreaux chacun : c’est un carré."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Je trace un rectangle. Je vais 6 carreaux à droite, puis 3 en bas, puis 6 à gauche. De combien de carreaux dois-je monter pour finir ?",
        answer: 3,
        unit: "carreaux",
        explanation: "Je suis descendu de 3 carreaux. Je dois donc monter de 3 carreaux pour revenir au départ."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Un carré a des côtés de 2 carreaux. Je fais le tour. Combien de carreaux de long en tout ?",
        answer: 8,
        unit: "carreaux",
        explanation: "J’ajoute les 4 côtés : 2 + 2 + 2 + 2 = 8."
      }
    ]
  },
  {
    id: "1AP-math-o10",
    levelId: "1AP",
    subjectId: "math",
    title: "Estimer et comparer des longueurs",
    lang: "fr",
    objectives: [
      "Dire quel objet est le plus long ou le plus court",
      "Comparer deux longueurs en partant du même point",
      "Mesurer avec une unité comme la main ou le trombone"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "Lahcen et Rahma ont chacun un ruban. « Le mien est plus long ! », dit Lahcen. « Non, c’est le mien ! », dit Rahma. Comment savoir sans se disputer ?"
      },
      {
        type: "h",
        text: "Je compare deux objets"
      },
      {
        type: "p",
        text: "Lahcen et Rahma posent les deux rubans sur la table, l’un à côté de l’autre. Ils mettent les débuts ensemble. Le ruban de Rahma dépasse : il est plus long."
      },
      {
        type: "rule",
        text: "Pour comparer deux objets, je les place côte à côte et je pars du même point. Celui qui dépasse est le plus long."
      },
      {
        type: "list",
        items: [
          "Plus long que : le bus est plus long que la voiture.",
          "Plus court que : la gomme est plus courte que la règle.",
          "Aussi long que : deux stylos pareils ont la même longueur."
        ]
      },
      {
        type: "h",
        text: "Je mesure avec une unité"
      },
      {
        type: "p",
        text: "Une table et une armoire sont trop lourdes pour les mettre côte à côte. Alors, je mesure. Je choisis une unité : ma main, mon pas ou un trombone. Je la reporte plusieurs fois et je compte."
      },
      {
        type: "rule",
        text: "Je garde toujours la même unité. Le plus grand nombre montre l’objet le plus long."
      },
      {
        type: "h",
        text: "Je fais pas à pas"
      },
      {
        type: "list",
        items: [
          "1. J’estime : je devine la longueur avec mes yeux.",
          "2. Je pose l’unité au début de l’objet.",
          "3. Je la reporte sans laisser de trou.",
          "4. Je compte et je vérifie ma réponse."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : la table mesure 6 mains. Le banc mesure 4 mains. 6 est plus grand que 4, donc la table est plus longue."
      },
      {
        type: "example",
        text: "Exemple 2 : un crayon mesure 5 trombones, un feutre mesure 3 trombones. De combien le crayon est-il plus long ? De 3 à 5, il y a 2. Il a 2 trombones de plus."
      },
      {
        type: "example",
        text: "Exemple 3 : Lahcen compte 7 pas dans la classe et son maître compte 4 pas. La classe n’a pas changé ! Le pas du maître est plus grand, c’est tout."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "Si les deux objets ne partent pas du même point, je peux me tromper. Je regarde toujours les deux bouts."
      },
      {
        type: "rule",
        text: "À retenir : je compare en partant du même point, ou je mesure avec la même unité."
      },
      {
        type: "tip",
        text: "Devine d’abord, puis vérifie. Plus tu joues à deviner, plus tes yeux deviennent forts !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Qu’est-ce qui est le plus long ?",
        choices: [
          "un crayon",
          "un autobus",
          "une chaussure"
        ],
        answer: 1,
        explanation: "L’autobus est bien plus long qu’un crayon ou qu’une chaussure."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Qu’est-ce qui est le plus court ?",
        choices: [
          "une porte",
          "un lit",
          "une fourmi"
        ],
        answer: 2,
        explanation: "La fourmi est toute petite. La porte et le lit sont beaucoup plus longs."
      },
      {
        id: "q3",
        type: "tf",
        prompt: "Pour comparer deux crayons, on les place en partant du même point.",
        answer: true,
        explanation: "C’est vrai : ainsi, le crayon qui dépasse est le plus long."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Le ruban de Batoul mesure 5 trombones. Celui de Maati mesure 8 trombones. Quel ruban est le plus court ?",
        choices: [
          "celui de Batoul",
          "celui de Maati",
          "ils sont pareils"
        ],
        answer: 0,
        explanation: "5 est plus petit que 8. Le ruban de Batoul est donc le plus court."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Un tapis mesure 3 pas. Un autre tapis mesure 7 pas. Combien de pas le second a-t-il de plus ?",
        answer: 4,
        unit: "pas",
        explanation: "Je compte de 3 à 7 : 4, 5, 6, 7. Cela fait 4 pas de plus."
      },
      {
        id: "q6",
        type: "tf",
        prompt: "Pour mesurer un banc, je peux laisser des trous entre mes mains.",
        answer: false,
        explanation: "C’est faux : si je laisse des trous, je compte moins de mains et la mesure n’est pas juste."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Quelle unité est pratique pour mesurer la cour de l’école ?",
        choices: [
          "le trombone",
          "la gomme",
          "le pas"
        ],
        answer: 2,
        explanation: "La cour est grande. Avec un trombone, il faudrait compter très longtemps. Le pas est plus pratique."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Le bâton rouge est plus long que le bleu. Le bleu est plus long que le vert. Quel bâton est le plus long ?",
        choices: [
          "le vert",
          "le rouge",
          "le bleu"
        ],
        answer: 1,
        explanation: "Le rouge dépasse le bleu, et le bleu dépasse le vert. Le rouge est donc le plus long des trois."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Une corde mesure 4 mains. J’ajoute au bout une corde de 5 mains. Combien de mains mesure la grande corde ?",
        answer: 9,
        unit: "mains",
        explanation: "Je mets les deux longueurs bout à bout : 4 + 5 = 9 mains."
      }
    ]
  },
  {
    id: "1AP-math-o11",
    levelId: "1AP",
    subjectId: "math",
    title: "Les nombres 0 et 11",
    lang: "fr",
    objectives: [
      "Comprendre que 0 veut dire « aucun objet »",
      "Lire, écrire et représenter 11",
      "Savoir que 11, c’est 10 et encore 1"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "Mbarek a un panier avec 3 figues. Il mange une figue, puis une autre, puis la dernière. Il regarde dans le panier : plus rien ! Quel nombre écrit-on quand il n’y a rien ?"
      },
      {
        type: "h",
        text: "Le nombre 0"
      },
      {
        type: "rule",
        text: "Zéro s’écrit 0. Il veut dire : il n’y a aucun objet. 0 vient juste avant 1."
      },
      {
        type: "p",
        text: "Quand on ajoute 0, rien ne change : 5 + 0 = 5. Quand on enlève tout, il reste 0 : 3 − 3 = 0."
      },
      {
        type: "h",
        text: "Le nombre 11"
      },
      {
        type: "p",
        text: "Je montre mes dix doigts : 10. Un ami me montre un doigt de plus. En tout, cela fait onze doigts."
      },
      {
        type: "rule",
        text: "Onze s’écrit 11. C’est 10 et encore 1 : 10 + 1 = 11. Le nombre 11 vient juste après 10."
      },
      {
        type: "list",
        items: [
          "Le 1 de gauche montre 1 paquet de dix : c’est 1 dizaine.",
          "Le 1 de droite montre 1 objet tout seul : c’est 1 unité."
        ]
      },
      {
        type: "h",
        text: "Je compte 11 objets pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je compte 10 objets et je fais un paquet.",
          "2. Je regarde ce qui reste.",
          "3. S’il reste 1 objet, le nombre est 11."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : la boîte est vide. Il y a 0 bonbon dans la boîte."
      },
      {
        type: "example",
        text: "Exemple 2 : Tama a 10 billes. Sa cousine lui donne 1 bille. 10 + 1 = 11. Tama a 11 billes."
      },
      {
        type: "example",
        text: "Exemple 3 : il y a 11 oiseaux sur un fil à Berkane. 1 oiseau s’envole. 11 − 1 = 10. Il reste 10 oiseaux."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "Dans 11, les deux chiffres sont pareils, mais ils ne valent pas la même chose. 11 n’est pas 1 + 1. En effet, 1 + 1 = 2."
      },
      {
        type: "rule",
        text: "À retenir : 0, c’est aucun objet. 11, c’est 1 dizaine et 1 unité."
      },
      {
        type: "tip",
        text: "Pense à une boîte vide pour 0, et à tes deux mains plus un doigt pour 11."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Un panier est vide. Combien de pommes contient-il ?",
        answer: 0,
        unit: "pomme",
        explanation: "Vide veut dire qu’il n’y a aucun objet. On écrit 0."
      },
      {
        id: "q2",
        type: "number",
        prompt: "10 + 1 = ?",
        answer: 11,
        explanation: "Après 10, j’avance de 1 : c’est 11."
      },
      {
        id: "q3",
        type: "text",
        prompt: "Écris en lettres le nombre 11.",
        accept: [
          "onze"
        ],
        explanation: "11 s’écrit « onze »."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Quel nombre vient juste avant 1 ?",
        choices: [
          "2",
          "10",
          "0"
        ],
        answer: 2,
        explanation: "Je compte : 0, 1, 2… Juste avant 1, il y a 0."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "11 vient juste après 10.",
        answer: true,
        explanation: "C’est vrai : je compte 9, 10, 11."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "11, c’est…",
        choices: [
          "1 dizaine et 1 unité",
          "1 dizaine et 0 unité",
          "1 unité et 1 unité"
        ],
        answer: 0,
        explanation: "Dans 11, il y a un paquet de 10, et 1 objet tout seul."
      },
      {
        id: "q7",
        type: "number",
        prompt: "7 + 0 = ?",
        answer: 7,
        explanation: "Ajouter 0, c’est ne rien ajouter. Il y a toujours 7."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Khira a 4 biscuits. Elle les partage tous avec ses amis et n’en garde aucun. Combien lui en reste-t-il ?",
        answer: 0,
        unit: "biscuit",
        explanation: "Elle a donné les 4 biscuits : 4 − 4 = 0. Il ne lui en reste aucun."
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Dans une équipe de football, il y a 10 joueurs et 1 gardien. Combien sont-ils en tout ?",
        choices: [
          "10",
          "11",
          "2"
        ],
        answer: 1,
        explanation: "10 et encore 1, cela fait 11."
      }
    ]
  },
  {
    id: "1AP-math-o12",
    levelId: "1AP",
    subjectId: "math",
    title: "Comparer et ranger les nombres de 0 à 11",
    lang: "fr",
    objectives: [
      "Utiliser les signes <, > et =",
      "Trouver le plus grand et le plus petit nombre",
      "Ranger des nombres de 0 à 11"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "Dans la cour, Izza a 8 billes et Salek a 6 billes. Qui en a le plus ? On peut aligner les billes deux par deux. Izza en a encore 2 quand Salek n’en a plus. Donc 8 est plus grand que 6."
      },
      {
        type: "h",
        text: "La file des nombres"
      },
      {
        type: "p",
        text: "Voici la file : 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11. Quand j’avance, les nombres deviennent plus grands."
      },
      {
        type: "rule",
        text: "Le nombre qui vient après dans la file est le plus grand. Ici, 0 est le plus petit et 11 est le plus grand."
      },
      {
        type: "h",
        text: "Les signes"
      },
      {
        type: "rule",
        text: "< veut dire « est plus petit que ». > veut dire « est plus grand que ». = veut dire « est égal à »."
      },
      {
        type: "p",
        text: "Une astuce : le signe ressemble à un bec ouvert. Le bec s’ouvre toujours vers le plus grand nombre !"
      },
      {
        type: "example",
        text: "Exemple 1 : je compare 0 et 5. Dans la file, 0 vient avant 5. J’écris 0 < 5."
      },
      {
        type: "example",
        text: "Exemple 2 : je compare 11 et 9. Dans la file, 11 vient après 9. J’écris 11 > 9."
      },
      {
        type: "h",
        text: "Je range des nombres"
      },
      {
        type: "list",
        items: [
          "1. Je cherche le plus petit nombre et je l’écris.",
          "2. Je le barre et je cherche le plus petit parmi ceux qui restent.",
          "3. Je continue jusqu’au dernier nombre.",
          "4. Je vérifie que je n’ai oublié aucun nombre."
        ]
      },
      {
        type: "example",
        text: "Exemple 3 : je range 11, 0, 6 du plus petit au plus grand. Le plus petit est 0. Ensuite vient 6. Puis 11. J’écris : 0, 6, 11."
      },
      {
        type: "p",
        text: "Du plus petit au plus grand, c’est l’ordre croissant. Du plus grand au plus petit, c’est l’ordre décroissant : 11, 6, 0."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "9 semble grand, mais 10 et 11 viennent après lui. Donc 10 > 9 et 11 > 9."
      },
      {
        type: "rule",
        text: "À retenir : je regarde la file des nombres, et le bec s’ouvre vers le plus grand."
      },
      {
        type: "tip",
        text: "Dessine la file des nombres sur une bande de papier. Elle t’aidera à chaque fois que tu en as besoin."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Quel signe faut-il mettre : 0 … 3 ?",
        choices: [
          ">",
          "<",
          "="
        ],
        answer: 1,
        explanation: "0 vient avant 3 dans la file. 0 est plus petit que 3, donc 0 < 3."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Quel est le plus grand nombre : 9, 11, 10 ?",
        answer: 11,
        explanation: "Dans la file, 11 vient après 9 et après 10."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Quel est le plus petit nombre : 7, 4, 8 ?",
        answer: 4,
        explanation: "Dans la file, 4 vient avant 7 et avant 8."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "11 < 8",
        answer: false,
        explanation: "C’est faux : 11 vient après 8. On écrit 11 > 8."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Quel signe faut-il mettre : 10 … 9 ?",
        choices: [
          "<",
          "=",
          ">"
        ],
        answer: 2,
        explanation: "10 vient juste après 9. 10 est plus grand, donc 10 > 9."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel nombre est entre 9 et 11 ?",
        answer: 10,
        explanation: "Je compte 9, 10, 11. Entre 9 et 11, il y a 10."
      },
      {
        id: "q7",
        type: "qcm",
        prompt: "Quelle liste va du plus petit au plus grand ?",
        choices: [
          "0, 4, 11",
          "11, 4, 0",
          "4, 0, 11"
        ],
        answer: 0,
        explanation: "0 est le plus petit, puis vient 4, puis 11."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Quelle liste va du plus grand au plus petit ?",
        choices: [
          "2, 7, 10",
          "10, 2, 7",
          "10, 7, 2"
        ],
        answer: 2,
        explanation: "10 est le plus grand, puis vient 7, puis 2."
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Anir a 7 images, Najat en a 9 et Moha en a 5. Qui en a le plus ?",
        choices: [
          "Anir",
          "Najat",
          "Moha"
        ],
        answer: 1,
        explanation: "9 est plus grand que 7 et que 5. C’est Najat qui en a le plus."
      }
    ]
  },
  {
    id: "1AP-math-1",
    levelId: "1AP",
    subjectId: "math",
    title: "Les nombres de 11 à 21",
    lang: "fr",
    objectives: [
      "Lire et écrire les nombres de 11 à 21",
      "Décomposer un nombre en dizaine et unités",
      "Compter une collection en faisant des paquets de 10"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "Au souk de Guelmim, Dahane aide son oncle à compter des oranges. Il y en a beaucoup ! Son oncle lui dit : « Fais d’abord un tas de dix, puis compte celles qui restent. »"
      },
      {
        type: "h",
        text: "La dizaine"
      },
      {
        type: "rule",
        text: "10 unités font 1 dizaine. Une dizaine, c’est un paquet de 10."
      },
      {
        type: "p",
        text: "Dahane fait 1 tas de 10. Il reste 4 oranges. 10 et encore 4, cela fait 14. On dit quatorze."
      },
      {
        type: "h",
        text: "Je lis et j’écris les nombres"
      },
      {
        type: "list",
        items: [
          "11 : onze. C’est 10 + 1.",
          "12 : douze. C’est 10 + 2.",
          "13 : treize. C’est 10 + 3.",
          "14 : quatorze. C’est 10 + 4.",
          "15 : quinze. C’est 10 + 5.",
          "16 : seize. C’est 10 + 6.",
          "17 : dix-sept. C’est 10 + 7.",
          "18 : dix-huit. C’est 10 + 8.",
          "19 : dix-neuf. C’est 10 + 9.",
          "20 : vingt. C’est 10 + 10, donc 2 dizaines.",
          "21 : vingt et un. C’est 20 + 1."
        ]
      },
      {
        type: "rule",
        text: "Dans 14, le chiffre 1 montre la dizaine et le chiffre 4 montre les unités."
      },
      {
        type: "h",
        text: "Je compte pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je fais un paquet de 10.",
          "2. Si je peux, je fais encore un paquet de 10.",
          "3. Je compte les objets seuls.",
          "4. J’écris les dizaines à gauche et les unités à droite."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 1 paquet de 10 crayons et 7 crayons seuls. 10 + 7 = 17. Il y a dix-sept crayons."
      },
      {
        type: "example",
        text: "Exemple 2 : 2 paquets de 10 œufs et 1 œuf seul. 10 + 10 = 20 et 20 + 1 = 21. Il y a vingt et un œufs."
      },
      {
        type: "example",
        text: "Exemple 3 : quel nombre vient juste avant 20 ? Je compte : 18, 19, 20. C’est 19. Et juste après 20 ? C’est 21."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "12 et 21 ont les mêmes chiffres, mais pas à la même place. 12, c’est 1 dizaine et 2 unités. 21, c’est 2 dizaines et 1 unité."
      },
      {
        type: "rule",
        text: "À retenir : de 11 à 19, il y a 1 dizaine et des unités. 20, c’est 2 dizaines. 21, c’est 2 dizaines et 1 unité."
      },
      {
        type: "tip",
        text: "Compte les marches de l’escalier chaque jour. Les nombres deviendront vite tes amis !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "10 + 5 = ?",
        answer: 15,
        explanation: "Une dizaine et 5 unités : c’est 15, quinze."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Écris en chiffres : treize.",
        answer: 13,
        explanation: "Treize, c’est 10 + 3, donc 13."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Comment lit-on 16 ?",
        choices: [
          "soixante",
          "six",
          "seize"
        ],
        answer: 2,
        explanation: "16, c’est 10 + 6. On dit « seize »."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Combien de dizaines y a-t-il dans 20 ?",
        answer: 2,
        unit: "dizaines",
        explanation: "20 = 10 + 10. Il y a 2 paquets de 10."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Quel nombre vient juste avant 18 ?",
        answer: 17,
        explanation: "Je compte : 16, 17, 18. Juste avant 18, il y a 17."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "1 dizaine et 9 unités, c’est…",
        choices: [
          "19",
          "91",
          "10"
        ],
        answer: 0,
        explanation: "J’écris 1 à gauche pour la dizaine et 9 à droite pour les unités : 19."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "12 et 21 sont le même nombre.",
        answer: false,
        explanation: "C’est faux : 12 = 10 + 2 et 21 = 20 + 1. La place des chiffres compte."
      },
      {
        id: "q8",
        type: "text",
        prompt: "Écris en lettres le nombre 12.",
        accept: [
          "douze"
        ],
        explanation: "12 s’écrit « douze »."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Soraya a 1 boîte de 10 perles et 8 perles seules. Combien de perles a-t-elle ?",
        answer: 18,
        unit: "perles",
        explanation: "10 + 8 = 18. Elle a dix-huit perles."
      },
      {
        id: "q10",
        type: "qcm",
        prompt: "Quelle suite est juste ?",
        choices: [
          "17, 19, 18, 20",
          "18, 19, 20, 21",
          "18, 20, 19, 21"
        ],
        answer: 1,
        explanation: "On avance de 1 à chaque fois : 18, 19, 20, 21."
      }
    ]
  },
  {
    id: "1AP-math-o13",
    levelId: "1AP",
    subjectId: "math",
    title: "Comparer et ranger les nombres de 0 à 21",
    lang: "fr",
    objectives: [
      "Comparer deux nombres en regardant les dizaines puis les unités",
      "Écrire les signes <, > et =",
      "Ranger et intercaler des nombres jusqu’à 21"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "À l’école de Taounate, l’équipe de Zahra a marqué 18 points. L’équipe d’Achour a marqué 21 points. Quelle équipe a gagné ? Il faut comparer 18 et 21."
      },
      {
        type: "h",
        text: "Je regarde d’abord les dizaines"
      },
      {
        type: "p",
        text: "18, c’est 1 dizaine et 8 unités. 21, c’est 2 dizaines et 1 unité. 2 dizaines, c’est plus que 1 dizaine. Donc 21 est plus grand, même si 8 est plus grand que 1. L’équipe d’Achour a gagné."
      },
      {
        type: "rule",
        text: "Je compare d’abord les dizaines. Celui qui a le plus de dizaines est le plus grand."
      },
      {
        type: "h",
        text: "Si les dizaines sont pareilles"
      },
      {
        type: "rule",
        text: "Si les dizaines sont égales, je compare les unités."
      },
      {
        type: "list",
        items: [
          "Un nombre à un chiffre, comme 9, a 0 dizaine : il est plus petit que 10.",
          "< veut dire « plus petit que ».",
          "> veut dire « plus grand que »."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 14 et 17. Les dizaines sont pareilles : 1 et 1. Je regarde les unités : 4 < 7. Donc 14 < 17."
      },
      {
        type: "example",
        text: "Exemple 2 : 20 et 9. 20 a 2 dizaines, 9 n’en a aucune. Donc 20 > 9."
      },
      {
        type: "h",
        text: "Je range pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Je mets ensemble les nombres sans dizaine, puis ceux qui ont 1 dizaine, puis ceux qui en ont 2.",
          "2. Dans chaque groupe, je compare les unités.",
          "3. J’écris la liste et je compte les nombres pour vérifier."
        ]
      },
      {
        type: "example",
        text: "Exemple 3 : je range 19, 8, 21, 13 du plus petit au plus grand. Sans dizaine : 8. Avec 1 dizaine : 13 et 19. Avec 2 dizaines : 21. J’écris 8 < 13 < 19 < 21."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "Je ne regarde pas seulement le dernier chiffre. 9 unités dans 19, c’est beaucoup, mais 20 a 2 dizaines. Donc 20 > 19."
      },
      {
        type: "rule",
        text: "À retenir : les dizaines d’abord, les unités ensuite."
      },
      {
        type: "tip",
        text: "Fais des paquets de 10 bâtonnets. Tu verras tout de suite quel nombre est le plus grand !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Quel signe faut-il mettre : 19 … 21 ?",
        choices: [
          "<",
          ">",
          "="
        ],
        answer: 0,
        explanation: "19 a 1 dizaine et 21 a 2 dizaines. Donc 19 < 21."
      },
      {
        id: "q2",
        type: "qcm",
        prompt: "Quel signe faut-il mettre : 16 … 12 ?",
        choices: [
          "<",
          "=",
          ">"
        ],
        answer: 2,
        explanation: "Les dizaines sont pareilles. Je compare les unités : 6 > 2. Donc 16 > 12."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Quel est le plus petit nombre : 20, 12, 15 ?",
        answer: 12,
        explanation: "20 a 2 dizaines. 12 et 15 ont 1 dizaine, et 2 < 5. Le plus petit est 12."
      },
      {
        id: "q4",
        type: "number",
        prompt: "Quel nombre vient juste après 19 ?",
        answer: 20,
        explanation: "Je compte : 18, 19, 20."
      },
      {
        id: "q5",
        type: "tf",
        prompt: "9 > 11",
        answer: false,
        explanation: "C’est faux : 9 n’a pas de dizaine et 11 en a une. Donc 9 < 11."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Quelle liste va du plus grand au plus petit ?",
        choices: [
          "13, 17, 21",
          "21, 17, 13",
          "21, 13, 17"
        ],
        answer: 1,
        explanation: "21 a 2 dizaines : il est le premier. Puis 17, puis 13, car 7 > 3."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Quel nombre est entre 14 et 16 ?",
        answer: 15,
        explanation: "Je compte : 14, 15, 16."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Quel nombre peut-on mettre : 17 < … < 20 ?",
        choices: [
          "16",
          "21",
          "18"
        ],
        answer: 2,
        explanation: "18 vient après 17 et avant 20. 16 est trop petit et 21 est trop grand."
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Ikram a 15 gommettes, Farid en a 20 et Mina en a 11. Qui en a le moins ?",
        choices: [
          "Ikram",
          "Mina",
          "Farid"
        ],
        answer: 1,
        explanation: "11 est plus petit que 15 et que 20. C’est Mina qui en a le moins."
      }
    ]
  },
  {
    id: "1AP-math-5",
    levelId: "1AP",
    subjectId: "math",
    title: "Solides et figures géométriques",
    lang: "fr",
    objectives: [
      "Distinguer un solide d’une figure plane",
      "Reconnaître le cube, la boule, le cylindre et le pavé",
      "Reconnaître le carré, le rectangle, le triangle et le disque"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "Amnay vide le panier de sa maman : une boîte de conserve, une orange, une boîte de thé et un dé à jouer. « Tu peux les prendre dans ta main et les tourner », dit sa maman. « Ce sont des solides. »"
      },
      {
        type: "h",
        text: "Les solides"
      },
      {
        type: "list",
        items: [
          "La boule est toute ronde. Exemple : une orange, un ballon.",
          "Le cube a 6 faces carrées, toutes pareilles. Exemple : un dé.",
          "Le pavé a 6 faces. Exemple : une boîte de chaussures.",
          "Le cylindre a 2 faces rondes et plates. Exemple : une boîte de conserve."
        ]
      },
      {
        type: "rule",
        text: "La boule roule. Le cube et le pavé ne roulent pas. Le cylindre roule quand il est couché."
      },
      {
        type: "h",
        text: "Les figures planes"
      },
      {
        type: "p",
        text: "Amnay pose le dé sur une feuille et suit le bord avec un crayon. Il obtient un carré. Le carré est plat : c’est une figure plane."
      },
      {
        type: "list",
        items: [
          "Le carré a 4 côtés pareils et 4 coins.",
          "Le rectangle a 4 côtés, 2 longs et 2 courts, et 4 coins.",
          "Le triangle a 3 côtés et 3 coins.",
          "Le disque est tout rond. Il n’a pas de coin."
        ]
      },
      {
        type: "rule",
        text: "Un solide se prend dans la main. Une figure plane se dessine à plat sur la feuille."
      },
      {
        type: "h",
        text: "Je reconnais pas à pas"
      },
      {
        type: "list",
        items: [
          "1. Est-ce plat ou est-ce un objet épais ?",
          "2. Est-ce rond ? Est-ce que cela roule ?",
          "3. Combien de côtés ou de faces ? Sont-ils pareils ?",
          "4. Je dis le nom."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : j’ai 3 côtés et 3 coins, je suis plat. Je suis un triangle."
      },
      {
        type: "example",
        text: "Exemple 2 : j’ai 6 faces carrées toutes pareilles. Je suis un cube."
      },
      {
        type: "example",
        text: "Exemple 3 : je pose une boîte de conserve debout et je suis son bord. Quelle figure est-ce que j’obtiens ? Le fond est rond : j’obtiens un disque."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "Un carré penché reste un carré ! Je compte les côtés et les coins, même si la figure est tournée. Et un cube n’est pas un carré : le carré est plat."
      },
      {
        type: "rule",
        text: "À retenir : cube, boule, cylindre et pavé sont des solides. Carré, rectangle, triangle et disque sont des figures planes."
      },
      {
        type: "tip",
        text: "Joue au détective : trouve chez toi un objet qui roule et un objet qui ne roule pas."
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "qcm",
        prompt: "Quel solide est tout rond comme une orange ?",
        choices: [
          "le cube",
          "la boule",
          "le pavé"
        ],
        answer: 1,
        explanation: "L’orange et le ballon ont la forme d’une boule."
      },
      {
        id: "q2",
        type: "number",
        prompt: "Combien de coins a un triangle ?",
        answer: 3,
        unit: "coins",
        explanation: "Le triangle a 3 côtés et 3 coins."
      },
      {
        id: "q3",
        type: "qcm",
        prompt: "Un dé à jouer a la forme…",
        choices: [
          "d’un cylindre",
          "d’une boule",
          "d’un cube"
        ],
        answer: 2,
        explanation: "Le dé a 6 faces carrées toutes pareilles : c’est un cube."
      },
      {
        id: "q4",
        type: "tf",
        prompt: "Un disque a 4 coins.",
        answer: false,
        explanation: "C’est faux : le disque est tout rond, il n’a pas de coin."
      },
      {
        id: "q5",
        type: "number",
        prompt: "Combien de faces a un cube ?",
        answer: 6,
        unit: "faces",
        explanation: "Je compte : dessus, dessous, devant, derrière, à gauche et à droite. Cela fait 6."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Quelle figure plane a 2 côtés longs et 2 côtés courts ?",
        choices: [
          "le rectangle",
          "le triangle",
          "le disque"
        ],
        answer: 0,
        explanation: "Le rectangle a 4 côtés : 2 longs et 2 courts."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "Une boule peut rouler.",
        answer: true,
        explanation: "C’est vrai : elle est ronde partout, alors elle roule de tous les côtés."
      },
      {
        id: "q8",
        type: "qcm",
        prompt: "Lequel est un solide ?",
        choices: [
          "le carré",
          "le triangle",
          "le cylindre"
        ],
        answer: 2,
        explanation: "Le cylindre se prend dans la main, comme une boîte de conserve. Le carré et le triangle sont plats."
      },
      {
        id: "q9",
        type: "text",
        prompt: "Je suis plat. J’ai 4 côtés tous pareils et 4 coins. Qui suis-je ?",
        accept: [
          "carré",
          "le carré",
          "un carré"
        ],
        explanation: "4 côtés de même longueur et 4 coins droits : c’est le carré."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Hamou dessine 2 triangles. Combien de côtés a-t-il tracés en tout ?",
        answer: 6,
        unit: "côtés",
        explanation: "Un triangle a 3 côtés. Deux triangles : 3 + 3 = 6 côtés."
      }
    ]
  },
  {
    id: "1AP-math-o14",
    levelId: "1AP",
    subjectId: "math",
    title: "Addition de 0 à 21",
    lang: "fr",
    objectives: [
      "Additionner deux nombres jusqu’à 21",
      "Passer par 10 pour calculer plus vite",
      "Résoudre un petit problème d’addition"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "Arwa a 9 dirhams dans sa tirelire. Sa tante lui donne 6 dirhams. Combien a-t-elle maintenant ? Arwa met tout ensemble : elle fait une addition."
      },
      {
        type: "h",
        text: "Additionner, c’est mettre ensemble"
      },
      {
        type: "rule",
        text: "J’écris 9 + 6. Le signe + se lit « plus ». Le résultat s’appelle la somme."
      },
      {
        type: "list",
        items: [
          "Ajouter 0 ne change rien : 8 + 0 = 8.",
          "Ajouter 1, c’est dire le nombre suivant : 15 + 1 = 16.",
          "Ajouter à 10, c’est facile : 10 + 7 = 17.",
          "Je peux changer l’ordre : 3 + 12 = 12 + 3 = 15."
        ]
      },
      {
        type: "h",
        text: "Je passe par 10"
      },
      {
        type: "p",
        text: "Les paires qui font 10 m’aident beaucoup : 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5."
      },
      {
        type: "rule",
        text: "Pour passer par 10 : je complète le grand nombre jusqu’à 10, puis j’ajoute ce qui reste."
      },
      {
        type: "list",
        items: [
          "1. Je prends le plus grand nombre.",
          "2. Je cherche combien il manque pour aller à 10.",
          "3. Je prends ce nombre dans l’autre.",
          "4. J’ajoute le reste à 10."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 12 + 4. Je garde la dizaine. 2 + 4 = 6, donc 12 + 4 = 16."
      },
      {
        type: "example",
        text: "Exemple 2 : les dirhams d’Arwa, 9 + 6. Il manque 1 à 9 pour faire 10. Je prends 1 dans 6, il reste 5. 10 + 5 = 15. Arwa a 15 dirhams."
      },
      {
        type: "example",
        text: "Exemple 3 : 8 + 5. Il manque 2 à 8 pour faire 10. Je prends 2 dans 5, il reste 3. 10 + 3 = 13."
      },
      {
        type: "example",
        text: "Exemple 4 : 14 + 7. Il manque 6 à 14 pour faire 20. Je prends 6 dans 7, il reste 1. 20 + 1 = 21."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "Quand je compte sur mes doigts pour 9 + 3, je ne recompte pas le 9. Je dis 9 dans ma tête, puis : 10, 11, 12."
      },
      {
        type: "rule",
        text: "À retenir : j’additionne pour trouver le tout, et je passe par 10 pour aller plus vite."
      },
      {
        type: "tip",
        text: "Apprends une paire qui fait 10 chaque jour. En une semaine, tu les connaîtras toutes !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "10 + 6 = ?",
        answer: 16,
        explanation: "Une dizaine et 6 unités : 16."
      },
      {
        id: "q2",
        type: "number",
        prompt: "12 + 0 = ?",
        answer: 12,
        explanation: "Ajouter 0 ne change rien : 12."
      },
      {
        id: "q3",
        type: "number",
        prompt: "13 + 5 = ?",
        answer: 18,
        explanation: "Je garde la dizaine : 3 + 5 = 8, donc 13 + 5 = 18."
      },
      {
        id: "q4",
        type: "qcm",
        prompt: "Combien manque-t-il à 7 pour faire 10 ?",
        choices: [
          "2",
          "3",
          "4"
        ],
        answer: 1,
        explanation: "7 + 3 = 10. Il manque 3."
      },
      {
        id: "q5",
        type: "number",
        prompt: "8 + 6 = ?",
        answer: 14,
        explanation: "8 + 2 = 10, il reste 4 : 10 + 4 = 14."
      },
      {
        id: "q6",
        type: "qcm",
        prompt: "Quelle addition fait 20 ?",
        choices: [
          "10 + 2",
          "9 + 10",
          "10 + 10"
        ],
        answer: 2,
        explanation: "10 + 10 = 20. Les autres font 12 et 19."
      },
      {
        id: "q7",
        type: "tf",
        prompt: "4 + 11 = 11 + 4",
        answer: true,
        explanation: "C’est vrai : on peut changer l’ordre. Les deux font 15."
      },
      {
        id: "q8",
        type: "number",
        prompt: "Habib a 14 images. Il en gagne 7. Combien en a-t-il maintenant ?",
        answer: 21,
        unit: "images",
        explanation: "14 + 6 = 20, il reste 1 : 20 + 1 = 21."
      },
      {
        id: "q9",
        type: "number",
        prompt: "Dans le bus, il y a 9 enfants. 4 enfants montent, puis encore 2. Combien d’enfants sont dans le bus ?",
        answer: 15,
        unit: "enfants",
        explanation: "9 + 4 = 13, puis 13 + 2 = 15."
      },
      {
        id: "q10",
        type: "qcm",
        prompt: "Dounia a 8 dattes. Elle en reçoit 9. Quel calcul faut-il faire ?",
        choices: [
          "8 + 9",
          "9 − 8",
          "8 + 8"
        ],
        answer: 0,
        explanation: "Elle en reçoit, donc on met ensemble : 8 + 9 = 17 dattes."
      }
    ]
  },
  {
    id: "1AP-math-o15",
    levelId: "1AP",
    subjectId: "math",
    title: "Les nombres de 21 à 51",
    lang: "fr",
    objectives: [
      "Lire et écrire les nombres de 21 à 51",
      "Trouver les dizaines et les unités d’un nombre",
      "Trouver le nombre juste avant et juste après"
    ],
    lesson: [
      {
        type: "h",
        text: "Je découvre"
      },
      {
        type: "p",
        text: "À Errachidia, Itto et son grand-père rangent des dattes dans des boîtes. Dans chaque boîte, il y a 10 dattes. Ils remplissent 3 boîtes et il reste 4 dattes. Combien y a-t-il de dattes ?"
      },
      {
        type: "h",
        text: "Je compte les dizaines"
      },
      {
        type: "list",
        items: [
          "2 dizaines : 20, vingt.",
          "3 dizaines : 30, trente.",
          "4 dizaines : 40, quarante.",
          "5 dizaines : 50, cinquante."
        ]
      },
      {
        type: "p",
        text: "3 boîtes, c’est 3 dizaines : 30. Et encore 4 dattes : 30 + 4 = 34. Il y a trente-quatre dattes."
      },
      {
        type: "rule",
        text: "Le chiffre de gauche montre les dizaines. Le chiffre de droite montre les unités. 34, c’est 3 dizaines et 4 unités."
      },
      {
        type: "h",
        text: "Je lis et j’écris"
      },
      {
        type: "p",
        text: "Je dis d’abord la dizaine, puis les unités : 27, vingt-sept ; 32, trente-deux ; 45, quarante-cinq."
      },
      {
        type: "rule",
        text: "Avec 1 unité, je dis « et un » : 21, vingt et un ; 31, trente et un ; 41, quarante et un ; 51, cinquante et un."
      },
      {
        type: "h",
        text: "J’écris un nombre pas à pas"
      },
      {
        type: "list",
        items: [
          "1. J’écoute la dizaine : « quarante », c’est 4 dizaines.",
          "2. J’écoute les unités : « six », c’est 6 unités.",
          "3. J’écris 4 à gauche et 6 à droite : 46."
        ]
      },
      {
        type: "example",
        text: "Exemple 1 : 2 dizaines et 8 unités. 20 + 8 = 28. Je lis vingt-huit."
      },
      {
        type: "example",
        text: "Exemple 2 : quel nombre vient juste après 39 ? 9 unités et encore 1, cela fait une nouvelle dizaine. 3 dizaines et 1 dizaine : 4 dizaines. C’est 40."
      },
      {
        type: "example",
        text: "Exemple 3 : je compare 43 et 38. 43 a 4 dizaines, 38 a 3 dizaines. Donc 43 > 38."
      },
      {
        type: "h",
        text: "Attention"
      },
      {
        type: "p",
        text: "Je n’écris pas 304 pour trente-quatre ! Le 3 montre déjà trois dizaines. J’écris 34. Et dans 40, le 0 est important : il dit qu’il n’y a pas d’unité seule."
      },
      {
        type: "rule",
        text: "À retenir : dizaines à gauche, unités à droite. Après 29 vient 30, après 39 vient 40, après 49 vient 50, puis 51."
      },
      {
        type: "tip",
        text: "Compte de 10 en 10 en sautant : 10, 20, 30, 40, 50. C’est amusant et très utile !"
      }
    ],
    exercises: [
      {
        id: "q1",
        type: "number",
        prompt: "Combien de dizaines y a-t-il dans 38 ?",
        answer: 3,
        unit: "dizaines",
        explanation: "Le chiffre de gauche est 3 : il y a 3 dizaines et 8 unités."
      },
      {
        id: "q2",
        type: "number",
        prompt: "4 dizaines et 5 unités, c’est quel nombre ?",
        answer: 45,
        explanation: "40 + 5 = 45."
      },
      {
        id: "q3",
        type: "number",
        prompt: "Écris en chiffres : trente-deux.",
        answer: 32,
        explanation: "Trente, c’est 3 dizaines. Deux, c’est 2 unités. J’écris 32."
      },
      {
        id: "q4",
        type: "text",
        prompt: "Écris en lettres le nombre 40.",
        accept: [
          "quarante"
        ],
        explanation: "4 dizaines, c’est « quarante »."
      },
      {
        id: "q5",
        type: "qcm",
        prompt: "Comment lit-on 41 ?",
        choices: [
          "quatorze",
          "quarante et un",
          "vingt et un"
        ],
        answer: 1,
        explanation: "4 dizaines et 1 unité : on dit « quarante et un ». Quatorze s’écrit 14."
      },
      {
        id: "q6",
        type: "number",
        prompt: "Quel nombre vient juste après 49 ?",
        answer: 50,
        explanation: "49 et encore 1, cela fait 5 dizaines : 50."
      },
      {
        id: "q7",
        type: "number",
        prompt: "Quel nombre vient juste avant 30 ?",
        answer: 29,
        explanation: "Je compte : 28, 29, 30."
      },
      {
        id: "q8",
        type: "tf",
        prompt: "25 = 20 + 5",
        answer: true,
        explanation: "C’est vrai : 25, c’est 2 dizaines et 5 unités."
      },
      {
        id: "q9",
        type: "qcm",
        prompt: "Quel est le plus grand nombre ?",
        choices: [
          "39",
          "29",
          "42"
        ],
        answer: 2,
        explanation: "42 a 4 dizaines. 39 en a 3 et 29 en a 2."
      },
      {
        id: "q10",
        type: "number",
        prompt: "Aissa a 5 boîtes de 10 œufs et 1 œuf seul. Combien d’œufs a-t-il ?",
        answer: 51,
        unit: "œufs",
        explanation: "5 dizaines, c’est 50. 50 + 1 = 51."
      }
    ]
  }
];
