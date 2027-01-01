import type { Chapter } from '../types';

export const GEN_D_3AP_FRANCAIS_3: Chapter[] = [
  { id: '3AP-francais-o2', levelId: '3AP', subjectId: 'francais', title: 'Projet : un dossier sur l’amitié', lang: 'fr', objectives: [
      'Connaître les parties d’un dossier sur l’amitié',
      'Présenter un ami ou une amie avec des phrases simples',
      'Écrire une page du dossier et vérifier son texte'
    ], lesson: [
      { type: 'h', text: 'On prépare un dossier' },
      { type: 'p', text: 'Dans la classe de Tiziri, à Azilal, chaque élève a un ami à présenter. La maîtresse propose un projet : faire ensemble un dossier sur l’amitié. Un dossier, c’est plusieurs pages sur le même sujet, rangées dans une chemise ou agrafées comme un petit livre.' },
      { type: 'h', text: 'Que met-on dans le dossier ?' },
      { type: 'list', items: [
          'Une couverture : le titre, un beau dessin, le nom de la classe.',
          'Une page « Voici mon ami » : son prénom, son âge, ses qualités, ce qu’il aime.',
          'Une page « Les mots de l’amitié » : partager, aider, écouter, jouer ensemble, pardonner.',
          'Une page « Nos règles pour rester amis ».',
          'Des photos, des dessins ou un petit poème.'
        ] },
      { type: 'h', text: 'Présenter un ami ou une amie' },
      { type: 'rule', text: 'Pour un garçon : Il s’appelle… Il a … ans. Il est gentil. Il aime… Pour une fille : Elle s’appelle… Elle a … ans. Elle est gentille. Elle aime…' },
      { type: 'rule', text: 'Pour dire l’âge, on utilise le verbe avoir : « Il a huit ans. » On ne dit pas : « Il est huit ans. »' },
      { type: 'p', text: 'Une qualité dit comment est une personne. Elle change souvent entre le garçon et la fille : gentil, gentille ; poli, polie ; généreux, généreuse ; patient, patiente. Certains mots ne changent pas : drôle, calme, timide.' },
      { type: 'example', text: 'Je présente un garçon : « Mon ami s’appelle Bachir. Il a neuf ans. Il est drôle et poli. Il aime le football. »' },
      { type: 'example', text: 'Je présente une fille : « Mon amie s’appelle Ourida. Elle a huit ans. Elle habite à Azilal. Elle est généreuse : elle partage toujours son goûter. Elle aime dessiner. »' },
      { type: 'example', text: 'J’écris une règle de l’amitié. Je commence par un verbe : « Partager ses jouets. Dire bonjour. Aider son ami quand il est triste. »' },
      { type: 'h', text: 'Je fais ma page, pas à pas' },
      { type: 'list', items: [
          '1. Je choisis un ami ou une amie.',
          '2. Je cherche mes idées : prénom, âge, qualité, goûts.',
          '3. J’écris une phrase pour chaque idée, au brouillon.',
          '4. Je vérifie : une majuscule au début et aux prénoms, un point à la fin.',
          '5. Je recopie proprement et je dessine.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'On écrit « mon ami » pour un garçon et « mon amie » pour une fille. On dit « mon amie », et non « ma amie », parce que le mot amie commence par une voyelle. Ne mélange pas il et elle dans la même présentation.' },
      { type: 'rule', text: 'Je retiens : un dossier a une couverture et des pages sur un même sujet. Je présente mon ami avec son prénom, son âge, une qualité et ce qu’il aime.' },
      { type: 'tip', text: 'Lis ta page à ton ami avant de la ranger dans le dossier : il sera très content de t’écouter !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Que trouve-t-on sur la couverture du dossier ?', choices: [
          'la liste des courses',
          'le titre et un dessin',
          'les règles du football'
        ], answer: 1, explanation: 'La couverture est la première page. Elle montre le titre, un dessin et le nom de la classe.' },
      { id: 'q2', type: 'qcm', prompt: 'Choisis la bonne phrase pour présenter une fille.', choices: [
          'Elle est gentil.',
          'Il est gentille.',
          'Elle est gentille.'
        ], answer: 2, explanation: 'Pour une fille, on utilise « elle » et la qualité au féminin : gentil devient gentille.' },
      { id: 'q3', type: 'text', prompt: 'Complète avec un seul mot : « Mon ami … neuf ans. »', accept: [
          'a'
        ], explanation: 'Pour dire l’âge, on utilise le verbe avoir : il a neuf ans.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Partager son goûter est un geste d’ami.', answer: true, explanation: 'Vrai. Partager, c’est donner une partie de ce qu’on a. C’est un beau geste d’amitié.' },
      { id: 'q5', type: 'qcm', prompt: 'Quel mot est une qualité ?', choices: [
          'poli',
          'cartable',
          'courir'
        ], answer: 0, explanation: '« Poli » dit comment est une personne. Un cartable est un objet et courir est une action.' },
      { id: 'q6', type: 'text', prompt: 'Écris au féminin : Il est généreux. Elle est …', accept: [
          'généreuse',
          'elle est généreuse'
        ], explanation: 'Les mots en -eux font -euse au féminin : généreux, généreuse.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? On écrit le prénom de son ami sans majuscule.', answer: false, explanation: 'Faux. Un prénom commence toujours par une majuscule : Bachir, Ourida.' },
      { id: 'q8', type: 'qcm', prompt: 'Tu présentes Ourida. Quelle phrase dit ce qu’elle aime ?', choices: [
          'Elle a huit ans.',
          'Elle habite à Azilal.',
          'Elle s’appelle Ourida.',
          'Elle adore dessiner.'
        ], answer: 3, explanation: '« Adorer », c’est aimer beaucoup. Les autres phrases donnent l’âge, le lieu et le prénom.' },
      { id: 'q9', type: 'open', prompt: 'Écris quatre phrases pour présenter ton ami ou ton amie dans le dossier.', modelAnswer: 'Mon ami s’appelle Chouaib. Il a huit ans. Il est calme et gentil. Il aime les livres et le vélo.', explanation: 'On attend le prénom, l’âge, une qualité et un goût. On vérifie les majuscules, les points, et le même pronom (il ou elle) du début à la fin.' }
    ] },
  { id: '3AP-francais-q17', levelId: '3AP', subjectId: 'francais', title: 'Oral : parler d’une association et proposer son aide', lang: 'fr', objectives: [
      'Dire ce que fait une association',
      'Proposer son aide avec une phrase polie',
      'Accepter ou refuser une aide poliment'
    ], lesson: [
      { type: 'h', text: 'Une association dans le quartier' },
      { type: 'p', text: 'À Berkane, des voisins se réunissent le samedi. Ils nettoient le jardin et plantent des arbres. Ils ont créé une association. Hanae les regarde et demande : « Est-ce que je peux vous aider ? »' },
      { type: 'rule', text: 'Une association, c’est un groupe de personnes qui travaillent ensemble pour un but utile. Elles ne cherchent pas à gagner de l’argent pour elles.' },
      { type: 'h', text: 'Parler d’une association' },
      { type: 'p', text: 'Pour présenter une association, je dis son nom, qui sont les membres et ce qu’ils font. Un membre est une personne qui fait partie du groupe.' },
      { type: 'list', items: [
          'Elle s’appelle « Les amis du jardin ».',
          'Les membres sont des parents, des élèves et des voisins.',
          'Ils plantent des arbres. Ils nettoient la rue.',
          'Ils aident les personnes âgées. Ils collectent des livres.'
        ] },
      { type: 'example', text: 'Je présente : « Je te présente l’association Les amis du jardin. Les membres sont des voisins. Ils plantent des fleurs et ils arrosent les arbres. »' },
      { type: 'h', text: 'Proposer son aide' },
      { type: 'rule', text: 'Pour proposer mon aide, je dis : Je peux vous aider ? Est-ce que je peux t’aider ? Je veux participer. Je peux apporter… Si tu veux, je…' },
      { type: 'p', text: 'Je dis « tu » à un ami ou à un camarade. Je dis « vous » à un adulte que je ne connais pas bien, ou à plusieurs personnes.' },
      { type: 'example', text: 'À un camarade : « Tu portes beaucoup de livres, Faouzi. Je peux t’aider ? – Oui, merci, c’est gentil ! »' },
      { type: 'example', text: 'À un adulte : « Bonjour madame. Je peux vous aider à arroser les fleurs ? – Avec plaisir, Hanae. Prends ce petit arrosoir. »' },
      { type: 'h', text: 'Répondre à une aide' },
      { type: 'list', items: [
          'J’accepte : Oui, merci beaucoup ! Avec plaisir ! C’est gentil !',
          'Je refuse poliment : Non merci, c’est gentil, j’ai fini.'
        ] },
      { type: 'h', text: 'Je prépare ma prise de parole' },
      { type: 'list', items: [
          '1. Je salue : Bonjour !',
          '2. Je me présente : Je m’appelle…',
          '3. Je propose : Je peux vous aider à…',
          '4. Je dis ce que je sais faire : Je sais dessiner, ranger, planter.',
          '5. Je remercie : Merci !'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne dis pas « Je peux aider toi ». Le petit mot se place avant le verbe : « Je peux t’aider. » Pense aussi à faire monter ta voix à la fin d’une question.' },
      { type: 'rule', text: 'Je retiens : une association agit pour les autres. Pour proposer mon aide : « Je peux t’aider ? » à un ami, « Je peux vous aider ? » à un adulte.' },
      { type: 'tip', text: 'Entraîne-toi à la maison : propose ton aide pour mettre la table, en français. Tu feras plaisir à tout le monde !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Qu’est-ce qu’une association ?', choices: [
          'un magasin de jouets',
          'un groupe qui agit ensemble pour un but utile',
          'une équipe qui joue contre une autre'
        ], answer: 1, explanation: 'Les membres d’une association se réunissent pour faire une action utile, par exemple planter des arbres.' },
      { id: 'q2', type: 'qcm', prompt: 'Quelle phrase sert à proposer son aide ?', choices: [
          'Est-ce que je peux vous aider ?',
          'Quelle heure est-il ?',
          'Je suis fatigué.'
        ], answer: 0, explanation: '« Je peux vous aider ? » montre que l’on veut faire quelque chose pour l’autre.' },
      { id: 'q3', type: 'qcm', prompt: 'Hanae parle à une dame qu’elle ne connaît pas. Que dit-elle ?', choices: [
          'Je peux t’aider ?',
          'Donne-moi ça !',
          'Je peux vous aider, madame ?'
        ], answer: 2, explanation: 'À un adulte que l’on ne connaît pas bien, on dit « vous ». C’est une marque de politesse.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? « Avec plaisir ! » sert à accepter.', answer: true, explanation: 'Vrai. « Avec plaisir » veut dire : oui, je suis content.' },
      { id: 'q5', type: 'text', prompt: 'Complète : une personne qui fait partie d’une association est un …', accept: [
          'membre',
          'un membre'
        ], explanation: 'Les personnes du groupe sont les membres de l’association.' },
      { id: 'q6', type: 'qcm', prompt: 'Quelle réponse refuse l’aide poliment ?', choices: [
          'Laisse-moi !',
          'Non merci, c’est gentil.',
          'Oui, merci beaucoup !'
        ], answer: 1, explanation: 'On dit « non merci », puis un mot gentil. « Oui, merci beaucoup » accepte l’aide.' },
      { id: 'q7', type: 'text', prompt: 'Mets le mot qui manque : « Bonjour monsieur, je peux … aider ? »', accept: [
          'vous'
        ], explanation: 'On parle à un adulte : on dit « vous » et on place ce mot avant le verbe aider.' },
      { id: 'q8', type: 'tf', prompt: 'Vrai ou faux ? On dit : « Je peux aider toi ? »', answer: false, explanation: 'Faux. Le petit mot se place avant le verbe : « Je peux t’aider ? »' },
      { id: 'q9', type: 'open', prompt: 'L’association de ton quartier nettoie le jardin samedi. Que dis-tu pour te présenter et proposer ton aide ?', modelAnswer: 'Bonjour ! Je m’appelle Farid et j’ai huit ans. Je peux vous aider à nettoyer le jardin ? Je sais ramasser les papiers et arroser les fleurs. Merci !', explanation: 'On attend une salutation, le prénom, une phrase pour proposer son aide avec « vous » et, si possible, une action précise.' }
    ] },
  { id: '3AP-francais-q18', levelId: '3AP', subjectId: 'francais', title: 'Lecture : y, é, er, ez, es', lang: 'fr', objectives: [
      'Lire la lettre y qui fait le son « i »',
      'Reconnaître plusieurs écritures du son « é »',
      'Lire des mots et un petit texte avec ces sons'
    ], lesson: [
      { type: 'h', text: 'Écoute et observe' },
      { type: 'p', text: 'Dis à voix haute : « Le bébé a un pyjama. » Dans bébé, tu entends deux fois « é ». Dans pyjama, tu entends « i », mais tu vois la lettre y !' },
      { type: 'h', text: 'La lettre y' },
      { type: 'rule', text: 'Entre deux consonnes, la lettre y se lit « i » : un stylo, un pyjama, une pyramide, la gymnastique.' },
      { type: 'p', text: 'On appelle cette lettre « i grec ». Au début d’un mot, devant une voyelle, elle fait le son que tu entends dans yaourt, yeux et yoga.' },
      { type: 'h', text: 'Le son « é » s’écrit de plusieurs façons' },
      { type: 'rule', text: 'Le son « é » peut s’écrire : é (un bébé), er à la fin de beaucoup de mots (jouer, le goûter), ez (le nez, vous jouez), es dans les petits mots (les, des, mes, tes, ses).' },
      { type: 'list', items: [
          'é : une école, un élève, le café, la télé.',
          'er : danser, chanter, le boulanger, un panier.',
          'ez : le nez, chez, assez, vous chantez.',
          'es : les, des, mes, tes, ses, ces.'
        ] },
      { type: 'example', text: 'Je lis « stylo ». Je découpe : sty – lo. Le y fait « i ». Je lis : « stilo ».' },
      { type: 'example', text: 'Je lis « vous dansez ». Je découpe : dan – sez. À la fin, ez fait « é ». Je n’entends pas le z.' },
      { type: 'example', text: 'Je lis « mes cahiers ». Le petit mot mes se lit « mé ». Dans cahiers, er se lit « é » et le s final est muet.' },
      { type: 'h', text: 'Je lis un petit texte' },
      { type: 'p', text: 'Samedi, Lahcen est à l’école avec ses amis. Les élèves vont aider la coopérative. Ils vont ranger les cahiers et les stylos dans des paniers. « Vous avez bien travaillé ! Venez goûter ! » dit le maître.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je cherche les lettres que je connais : y, é, er, ez, es.',
          '2. Je découpe le mot en syllabes.',
          '3. Je lis chaque syllabe, puis tout le mot.',
          '4. Je relis la phrase pour la comprendre.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Dans quelques mots courts, er se lit « èr » et on entend le r : la mer, le fer, hier, l’hiver. À la fin d’un nom au pluriel, es ne se lit pas « é » : des tables, des robes.' },
      { type: 'rule', text: 'Je retiens : y peut faire « i ». Le son « é » s’écrit é, er, ez, ou es dans les, des, mes, tes, ses.' },
      { type: 'tip', text: 'Cherche ces sons dans ton livre et entoure-les au crayon. Chaque mot lu te fait avancer !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Dans quel mot la lettre y fait-elle le son « i » ?', choices: [
          'yaourt',
          'stylo',
          'yeux'
        ], answer: 1, explanation: 'Dans stylo, y est entre deux consonnes, t et l : on lit « stilo ».' },
      { id: 'q2', type: 'qcm', prompt: 'Dans quel mot entends-tu le son « é » ?', choices: [
          'le nez',
          'la lune',
          'le sac'
        ], answer: 0, explanation: 'Dans nez, les lettres ez font le son « é ».' },
      { id: 'q3', type: 'text', prompt: 'Dans « les », « mes » et « des », quelles sont les deux lettres qui font le son « é » ?', accept: [
          'es',
          'e s',
          'e et s'
        ], explanation: 'Dans ces petits mots, les lettres es se lisent « é ».' },
      { id: 'q4', type: 'qcm', prompt: 'Dans quel mot er ne se lit-il pas « é » ?', choices: [
          'jouer',
          'panier',
          'la mer'
        ], answer: 2, explanation: 'Dans la mer, on entend « èr » avec le r. Dans jouer et panier, er fait « é ».' },
      { id: 'q5', type: 'tf', prompt: 'Vrai ou faux ? Dans « vous chantez », on n’entend pas le z.', answer: true, explanation: 'Vrai. Les lettres ez font ensemble le son « é ».' },
      { id: 'q6', type: 'text', prompt: 'Complète avec er ou ez : « Vous jou… dans la cour. » Écris les deux lettres.', accept: [
          'ez',
          'jouez',
          'vous jouez'
        ], explanation: 'Avec « vous », le verbe jouer se termine par ez : vous jouez.' },
      { id: 'q7', type: 'number', prompt: 'Lis : école, lune, panier, chez, table. Combien de mots contiennent le son « é » ?', answer: 3, unit: 'mots', explanation: 'Il y en a trois : école (é), panier (er) et chez (ez). Dans lune et table, on n’entend pas « é ».' },
      { id: 'q8', type: 'qcm', prompt: 'Relis le texte. Où les élèves rangent-ils les stylos ?', choices: [
          'dans une boîte',
          'sur une table',
          'dans la cour',
          'dans des paniers'
        ], answer: 3, explanation: 'Le texte dit : « Ils vont ranger les cahiers et les stylos dans des paniers. »' },
      { id: 'q9', type: 'tf', prompt: 'Vrai ou faux ? Dans « des tables », la fin du mot tables se lit « é ».', answer: false, explanation: 'Faux. Dans tables, le s du pluriel est muet et on n’entend pas « é ». C’est dans le petit mot des que l’on entend « é ».' },
      { id: 'q10', type: 'open', prompt: 'Écris une phrase avec un mot où tu entends « é » et le mot stylo.', modelAnswer: 'J’écris avec mon stylo bleu à l’école.', explanation: 'Dans cette phrase, on entend « é » dans écris et dans école. On vérifie la majuscule et le point.' }
    ] },
  { id: '3AP-francais-q19', levelId: '3AP', subjectId: 'francais', title: 'Lecture : ou, è, ê, ai', lang: 'fr', objectives: [
      'Lire le son « ou »',
      'Reconnaître trois écritures du son « è » : è, ê, ai',
      'Lire un petit texte et répondre à des questions'
    ], lesson: [
      { type: 'h', text: 'Écoute et observe' },
      { type: 'p', text: 'Le matin, Rkia entend le coq. Elle ouvre la fenêtre et voit la lumière. Dis ces mots lentement : ouvre, fenêtre, lumière. Tu entends « ou », puis deux fois le même son « è ».' },
      { type: 'h', text: 'Le son « ou »' },
      { type: 'rule', text: 'Les lettres o et u, l’une à côté de l’autre, font un seul son : « ou ». Exemples : une poule, un mouton, la cour, un journal, rouge.' },
      { type: 'p', text: 'Ne confonds pas u et ou. Dis : « une rue, une roue ». Dans rue, tu entends « u ». Dans roue, tu entends « ou ». Une seule lettre change tout !' },
      { type: 'h', text: 'Le son « è »' },
      { type: 'rule', text: 'Le son « è » peut s’écrire : è (une règle), ê (une fête), ai (une maison, du lait).' },
      { type: 'list', items: [
          'è avec un accent grave : la mère, le père, un élève, une règle, la rivière.',
          'ê avec un accent circonflexe : la tête, une fenêtre, une fête, la forêt.',
          'ai sans accent, avec deux lettres : du lait, une chaise, un balai, la semaine.'
        ] },
      { type: 'example', text: 'Je lis « mouton ». Je découpe : mou – ton. Les lettres ou font un seul son. Je lis : « mouton ».' },
      { type: 'example', text: 'Je lis « fenêtre ». Je découpe : fe – nê – tre. Le ê se lit « è ».' },
      { type: 'example', text: 'Je lis « une chaise rouge ». Dans chaise, ai se lit « è ». Dans rouge, ou se lit « ou ».' },
      { type: 'h', text: 'Je lis un petit texte' },
      { type: 'p', text: 'C’est la fête de la coopérative. Dans la cour, les élèves vendent du lait, des gâteaux et du pain. La mère de Rkia apporte une chaise. Le père de Habib accroche des ballons rouges à la fenêtre. Tout le monde joue et chante.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je repère les lettres qui vont ensemble : ou, ai.',
          '2. Je regarde les accents : è, ê.',
          '3. Je découpe en syllabes et je lis.',
          '4. Je relis toute la phrase sans m’arrêter.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Regarde bien la lettre après ai. Dans pain et main, les lettres ain font un autre son : on n’entend pas « è ». Ne confonds pas non plus é et è : ta bouche est plus ouverte pour è.' },
      { type: 'rule', text: 'Je retiens : o + u se lit « ou ». Les lettres è, ê et ai se lisent « è ».' },
      { type: 'tip', text: 'Lis le petit texte trois fois : ta lecture sera de plus en plus facile. Bravo pour tes efforts !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Dans quel mot entends-tu « ou » ?', choices: [
          'la rue',
          'le pot',
          'la poule'
        ], answer: 2, explanation: 'Dans poule, les lettres o et u font ensemble le son « ou ». Dans rue, on entend « u ».' },
      { id: 'q2', type: 'qcm', prompt: 'Quel mot contient le son « è » écrit ai ?', choices: [
          'une chaise',
          'une fête',
          'une règle'
        ], answer: 0, explanation: 'Dans chaise, les lettres ai font « è ». Dans fête, c’est ê, et dans règle, c’est è.' },
      { id: 'q3', type: 'text', prompt: 'Complète avec deux lettres : « un m…ton ». Écris les deux lettres.', accept: [
          'ou',
          'o u',
          'mouton'
        ], explanation: 'On entend « ou » dans mouton : on écrit o puis u.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Dans « fête » et « règle », on entend le même son « è ».', answer: true, explanation: 'Vrai. Le ê de fête et le è de règle se lisent « è ».' },
      { id: 'q5', type: 'qcm', prompt: 'Quel mot est bien écrit ?', choices: [
          'la fenaitre',
          'la fenêtre',
          'la fenoutre'
        ], answer: 1, explanation: 'Fenêtre s’écrit avec ê, l’accent circonflexe.' },
      { id: 'q6', type: 'number', prompt: 'Lis : lait, mouton, tête, rue, père. Combien de mots contiennent le son « è » ?', answer: 3, unit: 'mots', explanation: 'Il y en a trois : lait (ai), tête (ê) et père (è).' },
      { id: 'q7', type: 'qcm', prompt: 'Quel mot ne contient pas le son « è » ?', choices: [
          'la semaine',
          'le balai',
          'la forêt',
          'la main'
        ], answer: 3, explanation: 'Dans main, les lettres ain font un autre son, comme dans pain.' },
      { id: 'q8', type: 'text', prompt: 'Relis le texte. De quelle couleur sont les ballons ?', accept: [
          'rouges',
          'rouge',
          'ils sont rouges',
          'les ballons sont rouges'
        ], explanation: 'Le texte dit que le père de Habib accroche des ballons rouges à la fenêtre.' },
      { id: 'q9', type: 'tf', prompt: 'Vrai ou faux ? Dans le texte, la mère de Rkia apporte du lait.', answer: false, explanation: 'Faux. Elle apporte une chaise. Ce sont les élèves qui vendent du lait.' },
      { id: 'q10', type: 'open', prompt: 'Écris une phrase avec un mot en « ou » et un mot où tu entends « è ».', modelAnswer: 'La poule est devant la maison.', explanation: 'Dans poule, on entend « ou ». Dans maison, les lettres ai se lisent « è ». On vérifie la majuscule et le point.' }
    ] },
  { id: '3AP-francais-q20', levelId: '3AP', subjectId: 'francais', title: 'Lexique : les mots de l’école et de la coopérative', lang: 'fr', objectives: [
      'Nommer les lieux, les personnes et les objets de l’école',
      'Connaître les mots de la coopérative scolaire',
      'Utiliser ces mots dans des phrases'
    ], lesson: [
      { type: 'h', text: 'Une visite de l’école' },
      { type: 'p', text: 'Touda est nouvelle à l’école de Sidi Bennour. Chakib lui fait visiter : « Voici la cour, voici la classe, et là, c’est l’armoire de la coopérative ! » Apprenons tous ces mots.' },
      { type: 'h', text: 'Les mots de l’école' },
      { type: 'list', items: [
          'Les lieux : la classe, la cour, la bibliothèque, le bureau du directeur, le portail.',
          'Les personnes : le maître, la maîtresse, le directeur, la directrice, l’élève, le gardien.',
          'Les objets : le cartable, le cahier, le livre, la trousse, la règle, la gomme, l’ardoise, le tableau.'
        ] },
      { type: 'h', text: 'Les mots de la coopérative' },
      { type: 'rule', text: 'La coopérative scolaire est un groupe d’élèves et de maîtres qui préparent ensemble des activités utiles pour l’école.' },
      { type: 'list', items: [
          'Les personnes : un membre, le président, la présidente, le trésorier, la trésorière.',
          'Les actions : aider, participer, voter, ranger, planter, décorer, collecter.',
          'Les choses : une réunion, une affiche, une fête, une caisse, un projet.'
        ] },
      { type: 'rule', text: 'Le trésorier garde l’argent de la caisse et note les dépenses. Le président dirige les réunions. Voter, c’est donner son choix.' },
      { type: 'example', text: 'Je cherche le bon mot : « Je range mes crayons dans la … ». C’est un objet où l’on met des crayons : la trousse.' },
      { type: 'example', text: 'Je cherche l’intrus : la gomme, la règle, la cour, le cahier. Trois mots sont des objets. La cour est un lieu : c’est l’intrus.' },
      { type: 'example', text: 'Je fais une phrase avec « réunion » : « Les membres de la coopérative font une réunion dans la bibliothèque. »' },
      { type: 'h', text: 'Comment apprendre un mot nouveau ?' },
      { type: 'list', items: [
          '1. Je lis le mot à voix haute.',
          '2. Je l’apprends avec son petit mot : la trousse, le cartable.',
          '3. Je cherche son sens avec un dessin ou un exemple.',
          '4. Je l’écris dans une phrase.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne confonds pas la bibliothèque et la librairie. À la bibliothèque, on lit et on emprunte des livres. À la librairie, on les achète. Emprunter, c’est prendre un objet, puis le rendre.' },
      { type: 'rule', text: 'Je retiens : je range les mots en familles : les lieux, les personnes, les objets et les actions. C’est plus facile pour les apprendre.' },
      { type: 'tip', text: 'Colle des étiquettes avec les mots français sur tes affaires : tu les apprendras en jouant !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Où les élèves jouent-ils pendant la récréation ?', choices: [
          'dans l’armoire',
          'dans la cour',
          'dans la trousse'
        ], answer: 1, explanation: 'La cour est le lieu où l’on joue pendant la récréation. L’armoire et la trousse servent à ranger.' },
      { id: 'q2', type: 'qcm', prompt: 'Quel mot nomme une personne ?', choices: [
          'la gomme',
          'la classe',
          'la directrice'
        ], answer: 2, explanation: 'La directrice dirige l’école : c’est une personne. La gomme est un objet et la classe est un lieu.' },
      { id: 'q3', type: 'text', prompt: 'Complète : « Je mets mes livres et mes cahiers dans mon … et je le porte sur le dos. »', accept: [
          'cartable',
          'sac',
          'sac à dos'
        ], explanation: 'Le cartable est le sac de l’école. On y range les livres et les cahiers.' },
      { id: 'q4', type: 'qcm', prompt: 'Qui garde l’argent de la coopérative ?', choices: [
          'le trésorier',
          'le gardien',
          'l’élève absent'
        ], answer: 0, explanation: 'Le trésorier s’occupe de la caisse et note les dépenses.' },
      { id: 'q5', type: 'tf', prompt: 'Vrai ou faux ? Voter, c’est donner son choix.', answer: true, explanation: 'Vrai. Les membres votent, par exemple, pour choisir un président ou un projet.' },
      { id: 'q6', type: 'qcm', prompt: 'Cherche l’intrus.', choices: [
          'aider',
          'planter',
          'ranger',
          'le tableau'
        ], answer: 3, explanation: 'Aider, planter et ranger sont des actions. Le tableau est un objet.' },
      { id: 'q7', type: 'text', prompt: 'Complète : on emprunte des livres à la … de l’école.', accept: [
          'bibliothèque'
        ], explanation: 'À la bibliothèque, on lit et on emprunte des livres. À la librairie, on les achète.' },
      { id: 'q8', type: 'tf', prompt: 'Vrai ou faux ? Une réunion est un objet que l’on met dans la trousse.', answer: false, explanation: 'Faux. Dans une réunion, les membres se retrouvent pour parler et décider ensemble.' },
      { id: 'q9', type: 'open', prompt: 'Écris deux phrases sur ta coopérative scolaire avec les mots « membres » et « planter ».', modelAnswer: 'Les membres de la coopérative sont dans la cour. Ils vont planter des fleurs.', explanation: 'On vérifie que les deux mots sont bien utilisés, avec une majuscule au début et un point à la fin de chaque phrase.' }
    ] },
  { id: '3AP-francais-3', levelId: '3AP', subjectId: 'francais', title: 'Grammaire : les adjectifs qualificatifs', lang: 'fr', objectives: [
      'Reconnaître un adjectif qualificatif',
      'Trouver le nom qu’il précise',
      'Accorder l’adjectif au féminin et au pluriel dans des cas simples'
    ], lesson: [
      { type: 'h', text: 'Comment est-il ?' },
      { type: 'p', text: 'La coopérative cherche un cartable perdu. « Comment est-il ? » demande le gardien. Idder répond : « C’est un petit cartable bleu. » Grâce aux mots petit et bleu, on peut le retrouver ! Ce sont des adjectifs qualificatifs.' },
      { type: 'h', text: 'À quoi sert l’adjectif ?' },
      { type: 'rule', text: 'L’adjectif qualificatif accompagne le nom et dit comment est la personne, l’animal ou la chose.' },
      { type: 'list', items: [
          'La couleur : rouge, vert, noir, blanc.',
          'La taille : grand, petit, long, court.',
          'La forme : rond, carré.',
          'Le caractère : gentil, calme, poli, drôle.'
        ] },
      { type: 'p', text: 'L’adjectif peut être avant le nom : un grand arbre. Il peut être après le nom : une robe verte. Il peut aussi venir après le verbe être : La cour est grande.' },
      { type: 'h', text: 'L’adjectif s’accorde avec le nom' },
      { type: 'rule', text: 'Au féminin, on ajoute souvent un e : un grand jardin, une grande cour. Au pluriel, on ajoute souvent un s : les grands jardins, les grandes cours.' },
      { type: 'p', text: 'Si l’adjectif finit déjà par e, on n’ajoute rien au féminin : un garçon calme, une fille calme. Certains adjectifs changent autrement : blanc, blanche ; gentil, gentille ; beau, belle.' },
      { type: 'example', text: 'Je trouve l’adjectif dans « Mina porte une robe verte. » Je demande : comment est la robe ? Elle est verte. L’adjectif est verte.' },
      { type: 'example', text: 'J’accorde « une (joli) fleur ». Le mot fleur est féminin et singulier. J’ajoute e : une jolie fleur.' },
      { type: 'example', text: 'J’accorde « des portes (vert) ». Le mot portes est féminin et pluriel. J’ajoute e, puis s : des portes vertes.' },
      { type: 'h', text: 'Ma méthode pour accorder' },
      { type: 'list', items: [
          '1. Je cherche le nom.',
          '2. Je demande : est-il masculin ou féminin ?',
          '3. Je demande : est-il singulier ou pluriel ?',
          '4. J’ajoute e au féminin, s au pluriel, es au féminin pluriel.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'On n’entend pas toujours la différence. « Un stylo noir » et « une gomme noire » se disent de la même façon, mais on ajoute un e à noire. Regarde toujours le nom avant d’écrire.' },
      { type: 'rule', text: 'Je retiens : l’adjectif dit comment est le nom. Il prend souvent e au féminin et s au pluriel.' },
      { type: 'tip', text: 'Joue à décrire un objet de la classe avec deux adjectifs : tes amis devinent lequel c’est !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quel est l’adjectif dans : « Brahim a un vélo rouge. » ?', choices: [
          'vélo',
          'a',
          'rouge'
        ], answer: 2, explanation: 'Comment est le vélo ? Il est rouge. Le mot rouge est l’adjectif. Vélo est le nom et « a » est le verbe.' },
      { id: 'q2', type: 'text', prompt: 'Accorde l’adjectif : une (grand) maison. Écris seulement l’adjectif.', accept: [
          'grande'
        ], explanation: 'Maison est un nom féminin : grand + e = grande.' },
      { id: 'q3', type: 'text', prompt: 'Accorde l’adjectif : des stylos (noir). Écris seulement l’adjectif.', accept: [
          'noirs'
        ], explanation: 'Stylos est masculin et pluriel : noir + s = noirs.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Au féminin, « calme » s’écrit « calmee ».', answer: false, explanation: 'Faux. Calme finit déjà par e : on écrit un garçon calme et une fille calme.' },
      { id: 'q5', type: 'qcm', prompt: 'Quel groupe est bien écrit ?', choices: [
          'les petites filles',
          'les petit filles',
          'les petite fille'
        ], answer: 0, explanation: 'Filles est féminin et pluriel : petit + e + s = petites.' },
      { id: 'q6', type: 'qcm', prompt: 'Dans « La cour est propre. », quel nom l’adjectif « propre » précise-t-il ?', choices: [
          'est',
          'cour',
          'la'
        ], answer: 1, explanation: 'Qu’est-ce qui est propre ? La cour. L’adjectif propre est placé après le verbe être.' },
      { id: 'q7', type: 'number', prompt: 'Combien y a-t-il d’adjectifs dans : « Un petit chat noir dort sur une chaise. » ?', answer: 2, unit: 'adjectifs', explanation: 'Comment est le chat ? Petit et noir. Cela fait deux adjectifs.' },
      { id: 'q8', type: 'text', prompt: 'Écris au féminin : un mur blanc, une porte …', accept: [
          'blanche'
        ], explanation: 'Blanc change autrement au féminin : il devient blanche.' },
      { id: 'q9', type: 'qcm', prompt: 'Quel mot complète la phrase : « Rabia et Zahra sont … » ?', choices: [
          'poli',
          'polie',
          'polis',
          'polies'
        ], answer: 3, explanation: 'Rabia et Zahra sont deux filles : féminin pluriel. Poli + e + s = polies.' },
      { id: 'q10', type: 'open', prompt: 'Décris ton cartable en deux phrases, avec deux adjectifs.', modelAnswer: 'Mon cartable est grand. Il a une poche verte.', explanation: 'Les adjectifs sont grand et verte. On vérifie l’accord : poche est féminin, donc verte prend un e.' }
    ] },
  { id: '3AP-francais-q21', levelId: '3AP', subjectId: 'francais', title: 'Orthographe : le pluriel des noms (ajout du s)', lang: 'fr', objectives: [
      'Distinguer un et plusieurs',
      'Ajouter un s au nom pluriel',
      'Utiliser les, des, mes ou un nombre devant un nom pluriel'
    ], lesson: [
      { type: 'h', text: 'Un ou plusieurs ?' },
      { type: 'p', text: 'Amnay range l’armoire de la coopérative à Guelmim. Il compte : un livre, deux livres, trois livres… Écoute : livre et livres se disent pareil ! Mais quand on écrit, une petite lettre change.' },
      { type: 'h', text: 'Singulier et pluriel' },
      { type: 'rule', text: 'Le singulier, c’est quand il y a une seule personne ou une seule chose : un livre. Le pluriel, c’est quand il y en a plusieurs : des livres.' },
      { type: 'rule', text: 'Pour écrire un nom au pluriel, on ajoute le plus souvent un s à la fin : un cahier, des cahiers. Ce s est muet : on ne l’entend pas.' },
      { type: 'h', text: 'Les petits mots qui aident' },
      { type: 'list', items: [
          'un cahier, une table : singulier.',
          'des cahiers, des tables : pluriel.',
          'le livre, la gomme, l’élève : singulier.',
          'les livres, les gommes, les élèves : pluriel.',
          'mon ami, mes amis ; ton stylo, tes stylos.',
          'deux affiches, cinq affiches, beaucoup d’affiches : pluriel.'
        ] },
      { type: 'p', text: 'Le petit mot s’entend : quand tu entends les, des, mes, tes ou ses, pense au s !' },
      { type: 'example', text: 'Je mets au pluriel « un arbre ». Un devient des. J’ajoute s au nom : des arbres.' },
      { type: 'example', text: 'Je mets au pluriel « la fleur ». La devient les. J’ajoute s : les fleurs.' },
      { type: 'example', text: 'J’écris « trois (ballon) ». Trois, c’est plusieurs. J’ajoute s : trois ballons.' },
      { type: 'example', text: 'Je mets au singulier « mes crayons ». Mes devient mon. J’enlève le s : mon crayon.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je regarde le petit mot devant le nom.',
          '2. Je me demande : un seul ou plusieurs ?',
          '3. S’il y en a plusieurs, j’ajoute s au nom.',
          '4. Je relis et je montre chaque s avec mon doigt.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Si le nom finit déjà par s, x ou z, il ne change pas : une souris, des souris ; un nez, des nez. Quelques noms prennent un x : un gâteau, des gâteaux. Tu les apprendras peu à peu.' },
      { type: 'rule', text: 'Je retiens : avec les, des, mes, tes, ses, deux, trois ou beaucoup de, le nom est au pluriel et je pense au s.' },
      { type: 'tip', text: 'Après chaque dictée, relis seulement pour chercher les s. C’est le secret des bons lecteurs !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quel groupe est au pluriel ?', choices: [
          'les gommes',
          'une gomme',
          'ma gomme'
        ], answer: 0, explanation: '« Les » montre qu’il y en a plusieurs, et gommes se termine par s.' },
      { id: 'q2', type: 'text', prompt: 'Écris au pluriel : un livre, des …', accept: [
          'livres',
          'des livres'
        ], explanation: 'Il y a plusieurs livres : on ajoute un s.' },
      { id: 'q3', type: 'text', prompt: 'Écris au pluriel : la table, les …', accept: [
          'tables',
          'les tables'
        ], explanation: 'La devient les, et on ajoute un s à table.' },
      { id: 'q4', type: 'qcm', prompt: 'Quelle écriture est juste ?', choices: [
          'trois cahier',
          'trois cahiers',
          'trois cahiere'
        ], answer: 1, explanation: 'Trois, c’est plusieurs : cahier prend un s.' },
      { id: 'q5', type: 'tf', prompt: 'Vrai ou faux ? On entend toujours le s du pluriel à la fin du nom.', answer: false, explanation: 'Faux. Ce s est muet : livre et livres se disent pareil. C’est le petit mot devant qui nous aide.' },
      { id: 'q6', type: 'text', prompt: 'Écris au singulier : des fleurs, une …', accept: [
          'fleur',
          'une fleur'
        ], explanation: 'Il n’y a plus qu’une fleur : on enlève le s.' },
      { id: 'q7', type: 'qcm', prompt: 'Quel nom ne change pas au pluriel ?', choices: [
          'un arbre',
          'une classe',
          'une souris'
        ], answer: 2, explanation: 'Souris finit déjà par s : une souris, des souris.' },
      { id: 'q8', type: 'number', prompt: 'Lis : « Les élèves rangent deux livres, une règle et des stylos. » Combien de noms sont au pluriel ?', answer: 3, unit: 'noms', explanation: 'Les noms au pluriel sont élèves, livres et stylos. Règle est au singulier, car on dit « une règle ».' },
      { id: 'q9', type: 'qcm', prompt: 'Complète : « Dans la cour, il y a beaucoup d’… »', choices: [
          'enfant',
          'enfants',
          'un enfant'
        ], answer: 1, explanation: '« Beaucoup de » annonce plusieurs personnes : on écrit enfants avec un s.' },
      { id: 'q10', type: 'open', prompt: 'Écris une phrase avec deux noms au pluriel.', modelAnswer: 'Les filles plantent des roses.', explanation: 'Les noms filles et roses sont au pluriel : ils sont après les et des, et ils prennent un s.' }
    ] },
  { id: '3AP-francais-q22', levelId: '3AP', subjectId: 'francais', title: 'Écriture : écrire une affiche pour annoncer une activité', lang: 'fr', objectives: [
      'Connaître les informations d’une affiche',
      'Répondre aux questions Quoi ? Quand ? Où ? Pour qui ?',
      'Écrire une affiche claire et agréable à lire'
    ], lesson: [
      { type: 'h', text: 'Comment inviter toute l’école ?' },
      { type: 'p', text: 'La coopérative de l’école de Taounate organise une journée de plantation. Comment le dire à tous les élèves ? Badra a une idée : « Faisons une grande affiche près du portail ! »' },
      { type: 'rule', text: 'Une affiche est une grande feuille avec un texte court et une image. Elle donne une information à beaucoup de personnes.' },
      { type: 'h', text: 'Les informations à écrire' },
      { type: 'rule', text: 'Une affiche pour annoncer une activité répond à quatre questions : Quoi ? (l’activité) Quand ? (le jour et l’heure) Où ? (le lieu) Pour qui ? (les personnes invitées)' },
      { type: 'list', items: [
          'Le titre : en gros, en haut, pour dire l’activité.',
          'La date et l’heure : samedi 20 mars, à 10 heures.',
          'Le lieu : dans la cour de l’école.',
          'Les invités : tous les élèves et leurs parents.',
          'Une phrase pour inviter : Venez nombreux !',
          'Une image et le nom du groupe qui organise.'
        ] },
      { type: 'h', text: 'Des exemples d’affiches' },
      { type: 'example', text: 'Affiche 1. Titre : Plantons des arbres ! Quand : samedi, à 10 heures. Où : dans la cour. Pour qui : tous les élèves. Phrase : Venez nombreux ! Signature : la coopérative scolaire.' },
      { type: 'example', text: 'Affiche 2. Titre : Grande fête du livre. Quand : mercredi, à 15 heures. Où : à la bibliothèque. Pour qui : les élèves de 3e année. Phrase : Apporte un livre à échanger !' },
      { type: 'example', text: 'Je corrige une affiche incomplète : « Match de football, samedi, pour tous les élèves. » Je cherche : Quoi ? oui. Quand ? le jour, mais pas l’heure. Où ? il manque le lieu. J’ajoute : à 9 heures, au stade du quartier.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je réponds aux quatre questions au brouillon.',
          '2. Je choisis un titre court.',
          '3. J’écris des phrases courtes et je vérifie l’orthographe.',
          '4. Je recopie en grandes lettres.',
          '5. J’ajoute un dessin et des couleurs.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'N’écris pas un long texte : on lit une affiche debout, en passant. N’oublie pas l’heure et le lieu. Pour inviter, on utilise souvent un verbe comme venez, participez ou apportez, avec un point d’exclamation.' },
      { type: 'rule', text: 'Je retiens : une bonne affiche a un titre en gros, les réponses à Quoi, Quand, Où et Pour qui, une phrase pour inviter et une image.' },
      { type: 'tip', text: 'Recule de trois pas et regarde ton affiche : si tu peux lire le titre, c’est gagné !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'À quoi sert une affiche ?', choices: [
          'à ranger les livres',
          'à donner une information à beaucoup de personnes',
          'à écrire un secret'
        ], answer: 1, explanation: 'On met l’affiche à un endroit où tout le monde passe, pour informer et inviter.' },
      { id: 'q2', type: 'qcm', prompt: '« À la bibliothèque » répond à quelle question ?', choices: [
          'Quand ?',
          'Pour qui ?',
          'Où ?'
        ], answer: 2, explanation: 'La bibliothèque est un lieu. La question du lieu est « Où ? ».' },
      { id: 'q3', type: 'qcm', prompt: '« Samedi, à 10 heures » répond à quelle question ?', choices: [
          'Quand ?',
          'Quoi ?',
          'Où ?'
        ], answer: 0, explanation: 'Le jour et l’heure disent le moment : c’est la question « Quand ? ».' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Le titre de l’affiche est écrit en gros.', answer: true, explanation: 'Vrai. On doit lire le titre de loin et comprendre tout de suite l’activité.' },
      { id: 'q5', type: 'text', prompt: 'Complète avec le verbe venir pour inviter plusieurs personnes : « … nombreux ! »', accept: [
          'venez',
          'venez nombreux'
        ], explanation: 'Pour inviter plusieurs personnes, on dit : Venez nombreux !' },
      { id: 'q6', type: 'qcm', prompt: 'Lis : « Fête de l’école, samedi à 15 heures, pour tous les élèves. » Quelle information manque ?', choices: [
          'l’heure',
          'l’activité',
          'le lieu',
          'le jour'
        ], answer: 2, explanation: 'On connaît l’activité, le jour, l’heure et les invités. On ne sait pas où est la fête.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? Une affiche doit avoir un texte très long.', answer: false, explanation: 'Faux. On lit une affiche rapidement : les phrases sont courtes et claires.' },
      { id: 'q8', type: 'number', prompt: 'Combien de questions importantes dois-tu te poser avant d’écrire ton affiche : Quoi ? Quand ? Où ? Pour qui ?', answer: 4, unit: 'questions', explanation: 'Il y a quatre questions : l’activité, le moment, le lieu et les personnes invitées.' },
      { id: 'q9', type: 'open', prompt: 'Ta coopérative nettoie la cour dimanche à 9 heures. Écris le texte de l’affiche.', modelAnswer: 'Titre : Une cour toute propre ! Dimanche, à 9 heures, dans la cour de l’école. Pour tous les élèves et les parents. Venez nombreux ! La coopérative scolaire.', explanation: 'On vérifie le titre, le jour et l’heure, le lieu, les invités et une phrase pour inviter. Le texte doit rester court.' }
    ] },
  { id: '3AP-francais-o3', levelId: '3AP', subjectId: 'francais', title: 'Projet : un journal sur la coopérative scolaire', lang: 'fr', objectives: [
      'Connaître les parties d’un journal de classe',
      'Écrire un petit article avec Qui ? Quoi ? Où ? Quand ?',
      'Travailler en équipe pour réaliser le journal'
    ], lesson: [
      { type: 'h', text: 'Une bonne nouvelle à raconter' },
      { type: 'p', text: 'À l’école de Maati, à Errachidia, les élèves de la coopérative ont planté des palmiers. Les parents veulent tout savoir ! La classe décide de faire un journal pour raconter les activités.' },
      { type: 'rule', text: 'La coopérative scolaire, ce sont des élèves et des maîtres qui agissent ensemble pour leur école : ils plantent, ils rangent, ils décorent, ils organisent des fêtes.' },
      { type: 'h', text: 'Les parties du journal' },
      { type: 'list', items: [
          'Le nom du journal, en haut, en grandes lettres.',
          'La date.',
          'Les articles : des petits textes qui donnent des nouvelles. Chaque article a un titre.',
          'Les images : des photos ou des dessins, avec une phrase dessous.',
          'Un jeu, une recette ou une devinette.',
          'Les noms des élèves qui ont écrit.'
        ] },
      { type: 'h', text: 'Écrire un article' },
      { type: 'rule', text: 'Un article répond à quatre questions : Qui ? Quoi ? Où ? Quand ? On écrit des phrases courtes et on raconte des choses vraies.' },
      { type: 'example', text: 'Je réponds aux questions. Qui ? les élèves de 3e année. Quoi ? planter des palmiers. Où ? dans la cour. Quand ? lundi matin.' },
      { type: 'example', text: 'J’écris l’article. Titre : Des palmiers dans notre cour. Texte : « Lundi matin, les élèves de 3e année plantent des palmiers dans la cour. Le gardien apporte de l’eau. Tout le monde est content. »' },
      { type: 'example', text: 'J’écris la phrase sous une photo : « Maati et Safia arrosent un petit palmier. »' },
      { type: 'h', text: 'Le travail en équipe' },
      { type: 'p', text: 'Chacun a un rôle. Des élèves écrivent, d’autres dessinent, d’autres relisent. Un élève colle les articles sur une grande feuille.' },
      { type: 'list', items: [
          '1. On choisit le nom du journal et les sujets.',
          '2. On partage le travail.',
          '3. On écrit au brouillon.',
          '4. On relit et on corrige ensemble.',
          '5. On recopie, on colle les images et on affiche le journal.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'N’oublie pas le titre de l’article. Vérifie que le lecteur sait où et quand cela se passe. Avec « les élèves », le verbe finit par ent au présent : les élèves plantent.' },
      { type: 'rule', text: 'Je retiens : un journal a un nom, une date, des articles avec des titres et des images. Un article dit qui fait quoi, où et quand.' },
      { type: 'tip', text: 'Chaque petit article compte : ensemble, vous ferez un vrai journal dont vous serez fiers !' }
    ], exercises: [
      { id: 'q1', type: 'tf', prompt: 'Vrai ou faux ? Dans une coopérative, les élèves agissent ensemble pour leur école.', answer: true, explanation: 'Vrai. Coopérer, c’est travailler ensemble pour un même but.' },
      { id: 'q2', type: 'qcm', prompt: 'Que trouve-t-on dans un journal ?', choices: [
          'des billets de train',
          'des articles avec des titres',
          'des pinceaux'
        ], answer: 1, explanation: 'Un article est un petit texte qui donne une nouvelle. Il a toujours un titre.' },
      { id: 'q3', type: 'qcm', prompt: '« Lundi matin » répond à quelle question ?', choices: [
          'Quand ?',
          'Qui ?',
          'Où ?'
        ], answer: 0, explanation: 'Lundi matin est un moment. La question du moment est « Quand ? ».' },
      { id: 'q4', type: 'qcm', prompt: '« Dans la cour » répond à quelle question ?', choices: [
          'Quoi ?',
          'Quand ?',
          'Où ?'
        ], answer: 2, explanation: 'La cour est un lieu. La question du lieu est « Où ? ».' },
      { id: 'q5', type: 'text', prompt: 'Écris le verbe planter au présent : « Les élèves … des fleurs. »', accept: [
          'plantent',
          'les élèves plantent des fleurs'
        ], explanation: '« Les élèves », c’est comme « ils » : le verbe se termine par ent, ils plantent.' },
      { id: 'q6', type: 'text', prompt: 'Dans la phrase « Samedi, Safia décore la classe. », qui fait l’action ?', accept: [
          'Safia',
          'c’est Safia'
        ], explanation: 'On demande : qui décore la classe ? C’est Safia.' },
      { id: 'q7', type: 'qcm', prompt: 'Quel est le meilleur titre pour un article sur des livres rangés par les élèves ?', choices: [
          'Un match de football',
          'Ma recette de crêpes',
          'La pluie arrive',
          'Une bibliothèque bien rangée'
        ], answer: 3, explanation: 'Le titre doit annoncer le sujet. Ici, l’article parle des livres et du rangement.' },
      { id: 'q8', type: 'tf', prompt: 'Vrai ou faux ? On recopie l’article au propre avant de le relire.', answer: false, explanation: 'Faux. On relit et on corrige d’abord le brouillon, puis on recopie au propre.' },
      { id: 'q9', type: 'open', prompt: 'Écris un petit article sur une activité de ta coopérative, avec un titre et deux phrases.', modelAnswer: 'Titre : Une classe en couleurs. Samedi matin, les élèves de 3e année décorent leur classe. Ils collent des dessins sur les murs.', explanation: 'On vérifie que l’article répond à Qui ? (les élèves), Quoi ? (décorer), Où ? (la classe) et Quand ? (samedi matin).' }
    ] },
  { id: '3AP-francais-q23', levelId: '3AP', subjectId: 'francais', title: 'Oral : informer sur l’importance de l’eau et recommander', lang: 'fr', objectives: [
      'Dire pourquoi l’eau est importante',
      'Donner un conseil avec « il faut » et « il ne faut pas »',
      'Préparer une petite prise de parole'
    ], lesson: [
      { type: 'h', text: 'Le robinet coule !' },
      { type: 'p', text: 'Dans la cour, le robinet coule et personne ne le ferme. Sultana court et dit : « Il faut fermer le robinet ! L’eau est précieuse ! » Précieuse veut dire très importante. Pourquoi a-t-elle raison ?' },
      { type: 'h', text: 'Informer : à quoi sert l’eau ?' },
      { type: 'rule', text: 'Informer, c’est donner une information vraie aux autres. Exemple : Sans eau, les plantes, les animaux et les hommes ne peuvent pas vivre.' },
      { type: 'list', items: [
          'Nous buvons de l’eau.',
          'Nous nous lavons avec de l’eau.',
          'Nous cuisinons et nous nettoyons avec de l’eau.',
          'Les agriculteurs arrosent les champs.',
          'Les animaux boivent et les poissons vivent dans l’eau.'
        ] },
      { type: 'p', text: 'Au Maroc, il ne pleut pas beaucoup dans certaines régions. L’eau vient de la pluie, de la neige des montagnes, des rivières, des puits et des barrages. Nous devons tous l’économiser. Économiser l’eau, c’est ne pas la gaspiller.' },
      { type: 'h', text: 'Recommander : donner un bon conseil' },
      { type: 'rule', text: 'Pour recommander, je dis : Il faut + verbe. Il ne faut pas + verbe. Tu dois + verbe. Le verbe ne change pas : il faut fermer, il ne faut pas gaspiller.' },
      { type: 'example', text: 'Le robinet coule. Je dis : « Il faut fermer le robinet. »' },
      { type: 'example', text: 'Un enfant jette un sac dans la rivière. Je dis : « Il ne faut pas jeter de déchets dans l’eau. Il faut utiliser la poubelle. »' },
      { type: 'example', text: 'J’informe, puis je recommande : « L’eau est importante pour les plantes. Il faut arroser le jardin le soir, quand il fait moins chaud. »' },
      { type: 'h', text: 'Je prépare ma prise de parole' },
      { type: 'list', items: [
          '1. Je salue : Bonjour mes amis !',
          '2. J’annonce le sujet : Je vais vous parler de l’eau.',
          '3. Je donne deux informations : Nous buvons l’eau. Les plantes ont besoin d’eau.',
          '4. Je donne deux conseils avec il faut et il ne faut pas.',
          '5. Je remercie : Merci de votre attention !'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne dis pas « il faut ferme » : après il faut, on dit fermer. Dans « il ne faut pas », n’oublie pas le petit mot ne. Parle lentement et regarde tes camarades.' },
      { type: 'rule', text: 'Je retiens : j’informe avec une phrase vraie sur l’eau. Je recommande avec il faut, il ne faut pas ou tu dois.' },
      { type: 'tip', text: 'Dis ton petit discours devant ta famille : chaque goutte économisée compte, et chaque phrase aussi !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quelle phrase donne une information sur l’eau ?', choices: [
          'Ferme la porte !',
          'Les plantes ont besoin d’eau.',
          'Bonjour, ça va ?'
        ], answer: 1, explanation: 'Cette phrase dit une chose vraie sur l’eau : elle informe.' },
      { id: 'q2', type: 'qcm', prompt: 'Quelle phrase donne un conseil ?', choices: [
          'Il faut fermer le robinet.',
          'L’eau coule.',
          'La mer est bleue.'
        ], answer: 0, explanation: '« Il faut » sert à recommander, c’est-à-dire à donner un conseil.' },
      { id: 'q3', type: 'text', prompt: 'Complète avec le verbe fermer : « Il faut … le robinet. »', accept: [
          'fermer'
        ], explanation: 'Après « il faut », le verbe ne change pas : fermer.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Sans eau, les plantes ne peuvent pas vivre.', answer: true, explanation: 'Vrai. Les plantes, les animaux et les hommes ont besoin d’eau pour vivre.' },
      { id: 'q5', type: 'qcm', prompt: 'Que veut dire « économiser l’eau » ?', choices: [
          'jouer avec l’eau',
          'vendre l’eau',
          'ne pas gaspiller l’eau'
        ], answer: 2, explanation: 'Économiser l’eau, c’est utiliser seulement l’eau dont on a besoin.' },
      { id: 'q6', type: 'qcm', prompt: 'Un enfant laisse couler l’eau pendant qu’il se brosse les dents. Que lui dis-tu ?', choices: [
          'Il faut ouvrir un autre robinet.',
          'Il ne faut pas te brosser les dents.',
          'Il ne faut pas laisser couler l’eau.',
          'Il faut dormir.'
        ], answer: 2, explanation: 'On ferme le robinet pendant le brossage et on l’ouvre seulement pour se rincer.' },
      { id: 'q7', type: 'text', prompt: 'Complète avec un mot : « Il ne faut … gaspiller l’eau. »', accept: [
          'pas',
          'jamais'
        ], explanation: 'Pour dire de ne pas faire une action : il ne faut pas + verbe.' },
      { id: 'q8', type: 'tf', prompt: 'Vrai ou faux ? On peut jeter des déchets dans la rivière.', answer: false, explanation: 'Faux. Les déchets salissent l’eau et sont dangereux pour les animaux. Il faut utiliser la poubelle.' },
      { id: 'q9', type: 'open', prompt: 'Prépare un petit discours sur l’eau : une information et deux conseils.', modelAnswer: 'Bonjour mes amis ! L’eau est importante : nous buvons de l’eau chaque jour. Il faut fermer le robinet. Il ne faut pas jeter de déchets dans la rivière. Merci !', explanation: 'On attend une phrase vraie sur l’eau, un conseil avec « il faut » et un conseil avec « il ne faut pas ».' }
    ] }
];
