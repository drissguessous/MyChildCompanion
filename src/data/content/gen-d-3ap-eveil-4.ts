import type { Chapter } from '../types';

export const GEN_D_3AP_EVEIL_4: Chapter[] = [
  { id: '3AP-eveil-p21', levelId: '3AP', subjectId: 'eveil', title: 'Comment se forme une ombre ?', lang: 'fr', objectives: [
      'Dire ce qu’il faut pour former une ombre',
      'Distinguer un objet opaque, translucide et transparent',
      'Expliquer pourquoi une ombre change de taille et de place'
    ], lesson: [
      { type: 'h', text: 'Une forme noire qui te suit' },
      { type: 'p', text: 'Le matin, Fadma marche vers son école à Smara. Une grande forme sombre la suit sur le sol. Elle lève le bras, la forme lève le bras aussi ! C’est son ombre. Comment se forme-t-elle ?' },
      { type: 'h', text: 'La recette d’une ombre' },
      { type: 'rule', text: 'Pour former une ombre, il faut trois choses : une source de lumière, un objet qui arrête la lumière et une surface où l’on voit l’ombre (le sol, un mur, un écran).' },
      { type: 'p', text: 'La lumière avance en ligne droite. Quand elle rencontre le corps de Fadma, elle ne peut pas le traverser ni le contourner. Derrière Fadma, une partie du sol ne reçoit pas la lumière du Soleil : elle est plus sombre. C’est l’ombre.' },
      { type: 'h', text: 'Tous les objets font-ils la même ombre ?' },
      { type: 'rule', text: 'Un objet opaque arrête la lumière : son ombre est bien sombre. Un objet transparent laisse passer la lumière et on voit à travers : il ne fait presque pas d’ombre. Un objet translucide laisse passer un peu de lumière : son ombre est claire.' },
      { type: 'list', items: [
          'Opaques : le bois, le carton, un livre, notre corps.',
          'Transparents : une vitre propre, l’eau claire.',
          'Translucides : le papier calque, un verre dépoli.'
        ] },
      { type: 'h', text: 'L’expérience de la lampe' },
      { type: 'list', items: [
          '1. Je pose une lampe sur une table, devant un mur, dans une pièce sombre.',
          '2. Je place un jouet opaque entre la lampe et le mur.',
          '3. J’observe l’ombre sur le mur.',
          '4. J’approche le jouet de la lampe, puis je l’éloigne.',
          '5. Je note ce que je vois.'
        ] },
      { type: 'example', text: 'Le jouet est près de la lampe : il arrête beaucoup de lumière. Son ombre sur le mur est grande.' },
      { type: 'example', text: 'Le jouet est près du mur et loin de la lampe : son ombre est plus petite.' },
      { type: 'h', text: 'Les ombres dehors' },
      { type: 'p', text: 'L’ombre est toujours du côté opposé à la lumière. Si le Soleil est devant toi, ton ombre est derrière toi.' },
      { type: 'example', text: 'Le matin, le Soleil est bas dans le ciel : l’ombre d’un arbre est longue. Vers le milieu de la journée, le Soleil est haut : l’ombre est courte. Le soir, elle est de nouveau longue, mais de l’autre côté.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'L’ombre n’est pas un reflet. Dans un miroir, on voit ses yeux et ses couleurs. Dans une ombre, on voit seulement une forme sombre. Et ne regarde jamais le Soleil directement : il peut blesser tes yeux.' },
      { type: 'rule', text: 'Je retiens : une ombre se forme quand un objet opaque arrête la lumière. Elle est du côté opposé à la source de lumière. Sa taille peut changer.' },
      { type: 'tip', text: 'Avec tes mains et une lampe, invente un théâtre d’ombres : un oiseau, un chien, un lapin. Tu es un petit scientifique !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Que faut-il pour former une ombre sur un mur ?', choices: [
          'seulement un mur',
          'une lumière, un objet qui l’arrête et le mur',
          'un miroir et de l’eau'
        ], answer: 1, explanation: 'Il faut une source de lumière, un objet opaque et une surface où l’on voit l’ombre.' },
      { id: 'q2', type: 'qcm', prompt: 'Quel objet est opaque ?', choices: [
          'un livre',
          'une vitre propre',
          'l’eau claire'
        ], answer: 0, explanation: 'Le livre arrête la lumière. La vitre propre et l’eau claire la laissent passer.' },
      { id: 'q3', type: 'tf', prompt: 'Vrai ou faux ? Si le Soleil est devant toi, ton ombre est aussi devant toi.', answer: false, explanation: 'Faux. L’ombre est du côté opposé à la lumière : elle est derrière toi.' },
      { id: 'q4', type: 'text', prompt: 'Complète : un objet qui laisse passer la lumière et à travers lequel on voit bien est …', accept: [
          'transparent',
          'transparente'
        ], explanation: 'Une vitre propre est transparente : on voit nettement à travers.' },
      { id: 'q5', type: 'qcm', prompt: 'Quand l’ombre d’un arbre est-elle la plus courte ?', choices: [
          'le matin, au lever du Soleil',
          'le soir',
          'vers le milieu de la journée'
        ], answer: 2, explanation: 'Vers le milieu de la journée, le Soleil est haut dans le ciel : les ombres sont courtes.' },
      { id: 'q6', type: 'qcm', prompt: 'J’approche un jouet de la lampe. Que devient son ombre sur le mur ?', choices: [
          'Elle disparaît.',
          'Elle devient rouge.',
          'Elle devient plus grande.'
        ], answer: 2, explanation: 'Plus le jouet est près de la lampe, plus il arrête de lumière : l’ombre grandit.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? La lumière avance en ligne droite.', answer: true, explanation: 'Vrai. C’est pour cela qu’elle ne passe pas derrière l’objet qui l’arrête.' },
      { id: 'q8', type: 'text', prompt: 'Complète : on ne doit jamais regarder directement le …', accept: [
          'soleil',
          'le soleil'
        ], explanation: 'La lumière du Soleil est très forte et peut blesser les yeux.' },
      { id: 'q9', type: 'open', prompt: 'Explique pourquoi un arbre fait de l’ombre quand il y a du Soleil.', modelAnswer: 'La lumière du Soleil arrive sur l’arbre. L’arbre est opaque : il arrête la lumière. Derrière lui, le sol reçoit moins de lumière. Cette partie sombre est l’ombre de l’arbre.', explanation: 'On doit citer la source de lumière (le Soleil), l’objet opaque (l’arbre) et la surface (le sol).' }
    ] },
  { id: '3AP-eveil-p16', levelId: '3AP', subjectId: 'eveil', title: 'L’effet des forces sur les objets', lang: 'fr', objectives: [
      'Reconnaître une force : pousser ou tirer',
      'Décrire ce qu’une force fait à un objet',
      'Donner des exemples de la vie de tous les jours'
    ], lesson: [
      { type: 'h', text: 'Pousser, tirer' },
      { type: 'p', text: 'Dans la cour de l’école de Taounate, Fouad pousse une brouette et Jouda tire une corde. Un ballon roule, Fouad l’arrête avec le pied. À chaque geste, ils exercent une force.' },
      { type: 'rule', text: 'Une force est une action d’un objet ou d’une personne sur un autre objet. Pousser et tirer, c’est exercer une force.' },
      { type: 'h', text: 'Que peut faire une force ?' },
      { type: 'rule', text: 'Une force peut : 1. mettre un objet en mouvement ; 2. l’arrêter ou changer sa vitesse ; 3. changer sa direction ; 4. changer sa forme (le déformer).' },
      { type: 'example', text: 'Mettre en mouvement : le ballon est posé sur le sol. Fouad tape dedans avec le pied. Le ballon part. Son pied a exercé une force.' },
      { type: 'example', text: 'Arrêter et changer la direction : le gardien bloque le ballon, qui s’arrête. Une autre fois, il le repousse de la main, et le ballon part sur le côté.' },
      { type: 'example', text: 'Changer la forme : Jouda appuie sur de la pâte à modeler. La pâte s’aplatit. Quand elle tire sur un élastique, il s’allonge.' },
      { type: 'h', text: 'Une force petite ou grande' },
      { type: 'p', text: 'Pour pousser une boîte vide, une petite force suffit. Pour pousser la même boîte remplie de livres, il faut une force plus grande. Et si je pousse plus fort un petit chariot, il va plus vite.' },
      { type: 'h', text: 'Avec ou sans contact' },
      { type: 'p', text: 'Le plus souvent, on touche l’objet pour exercer une force : la main pousse la porte. Parfois, la force agit sans toucher. Un aimant attire un clou, même à une petite distance. La Terre attire aussi les objets : si tu lâches une gomme, elle tombe.' },
      { type: 'list', items: [
          'Le vent pousse un bateau à voile.',
          'L’eau de la rivière entraîne une feuille.',
          'Un animal tire une charrette.',
          'Un ressort que l’on a serré repousse la main.'
        ] },
      { type: 'h', text: 'L’expérience des trois objets' },
      { type: 'list', items: [
          '1. Je prends une éponge, un élastique et une bille.',
          '2. J’appuie sur l’éponge : elle s’écrase, puis reprend sa forme.',
          '3. Je tire doucement l’élastique : il s’allonge, puis reprend sa forme.',
          '4. Je pousse la bille : elle roule.',
          '5. Je note l’effet de la force sur chaque objet.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Une force n’est pas toujours très grande : tourner une page demande aussi une force. Et un objet peut recevoir une force sans bouger : si tu pousses un mur, il reste en place.' },
      { type: 'rule', text: 'Je retiens : pousser ou tirer, c’est exercer une force. Une force peut mettre en mouvement, arrêter, changer la direction ou la forme d’un objet.' },
      { type: 'tip', text: 'Pendant ta journée, compte combien de fois tu pousses ou tires un objet. Tu seras surpris du résultat !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quel geste exerce une force en tirant ?', choices: [
          'fermer les yeux',
          'écouter une histoire',
          'ouvrir un tiroir vers soi'
        ], answer: 2, explanation: 'Pour ouvrir un tiroir, on le tire vers soi. C’est une force.' },
      { id: 'q2', type: 'qcm', prompt: 'Je tape dans un ballon posé au sol. Quel est l’effet de la force ?', choices: [
          'Le ballon se met en mouvement.',
          'Le ballon change de couleur.',
          'Il ne se passe rien.'
        ], answer: 0, explanation: 'Le ballon ne bougeait pas. La force du pied le met en mouvement.' },
      { id: 'q3', type: 'qcm', prompt: 'J’appuie sur de la pâte à modeler. Que fait la force ?', choices: [
          'Elle la refroidit.',
          'Elle change sa forme.',
          'Elle la fait disparaître.'
        ], answer: 1, explanation: 'La pâte s’aplatit : la force déforme l’objet.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Une force peut arrêter un objet qui bouge.', answer: true, explanation: 'Vrai. Le gardien de but arrête le ballon avec ses mains.' },
      { id: 'q5', type: 'qcm', prompt: 'Quelle boîte demande la plus grande force pour être poussée sur le même sol ?', choices: [
          'une boîte vide',
          'une boîte avec un cahier',
          'une boîte remplie de livres'
        ], answer: 2, explanation: 'La boîte remplie de livres est la plus lourde : il faut pousser plus fort.' },
      { id: 'q6', type: 'text', prompt: 'Complète : pousser ou tirer, c’est exercer une …', accept: [
          'force',
          'une force'
        ], explanation: 'Une force est l’action d’une personne ou d’un objet sur un autre objet.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? Il faut toujours toucher un objet pour exercer une force sur lui.', answer: false, explanation: 'Faux. Un aimant attire un clou sans le toucher, à une petite distance.' },
      { id: 'q8', type: 'qcm', prompt: 'Le vent souffle sur un bateau à voile. Que fait-il ?', choices: [
          'Il tire l’eau vers le ciel.',
          'Il arrête toujours le bateau.',
          'Il pousse le bateau.'
        ], answer: 2, explanation: 'Le vent exerce une force sur la voile et le bateau avance.' },
      { id: 'q9', type: 'open', prompt: 'Donne deux exemples de forces dans ta journée et dis leur effet.', modelAnswer: 'Je pousse la porte de la classe : elle s’ouvre, donc elle se met en mouvement. J’appuie sur une éponge : elle s’écrase, donc elle change de forme.', explanation: 'Pour chaque exemple, on dit l’action (pousser, tirer, appuyer) et son effet (mouvement, arrêt, direction ou forme).' }
    ] },
  { id: '3AP-eveil-p23', levelId: '3AP', subjectId: 'eveil', title: 'L’aimant et les objets qu’il attire', lang: 'fr', objectives: [
      'Savoir quels objets un aimant attire',
      'Connaître les deux pôles d’un aimant',
      'Faire une expérience de tri'
    ], lesson: [
      { type: 'h', text: 'Les aiguilles perdues' },
      { type: 'p', text: 'La grand-mère de Ghali fait de la couture à Azilal. Oh ! Sa boîte d’aiguilles tombe sur le tapis. Ghali approche un aimant : hop, les aiguilles se collent dessus ! Mais les boutons en plastique restent par terre. Pourquoi ?' },
      { type: 'h', text: 'Ce que l’aimant attire' },
      { type: 'rule', text: 'Un aimant attire les objets qui contiennent du fer, comme la plupart des objets en acier. L’acier est fabriqué surtout avec du fer.' },
      { type: 'list', items: [
          'Objets souvent attirés : un clou en fer, une aiguille en acier, un trombone, une boîte de conserve en acier.',
          'Objets non attirés : une gomme, une règle en bois, un bouton en plastique, un verre, une feuille de papier.'
        ] },
      { type: 'rule', text: 'Un aimant n’attire pas tous les métaux. Il n’attire pas le cuivre, l’aluminium, l’or ou l’argent.' },
      { type: 'h', text: 'Les pôles de l’aimant' },
      { type: 'p', text: 'Un aimant a deux extrémités très fortes : le pôle nord et le pôle sud. C’est là que les trombones se collent le plus.' },
      { type: 'rule', text: 'Deux pôles différents s’attirent : nord et sud. Deux pôles identiques se repoussent : nord et nord, ou sud et sud.' },
      { type: 'h', text: 'L’expérience de tri' },
      { type: 'list', items: [
          '1. Je prépare des objets : clou en fer, gomme, trombone, bouchon, papier d’aluminium, crayon.',
          '2. Je dis ce que je pense : attiré ou non ?',
          '3. J’approche l’aimant de chaque objet.',
          '4. Je range les objets en deux groupes.',
          '5. Je compare avec mes idées de départ.'
        ] },
      { type: 'example', text: 'Je teste le clou en fer : il se colle à l’aimant. Je le range dans le groupe « attiré ».' },
      { type: 'example', text: 'Je teste le papier d’aluminium. Il brille comme un métal, mais il ne se colle pas. Je le range dans le groupe « non attiré ».' },
      { type: 'example', text: 'Je pose un trombone en acier sur une feuille et je déplace l’aimant sous la feuille. Le trombone bouge ! L’aimant agit à travers le papier et sans toucher l’objet.' },
      { type: 'h', text: 'À quoi servent les aimants ?' },
      { type: 'p', text: 'Les aimants ferment la porte du réfrigérateur et certains sacs. L’aiguille de la boussole est un petit aimant : elle aide à trouver le nord. Dans certains centres de tri, de gros aimants séparent le fer des autres déchets.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne mets jamais un aimant dans ta bouche : avaler de petits aimants est très dangereux. N’approche pas un aimant d’un téléphone, d’une carte bancaire ou d’un appareil médical.' },
      { type: 'rule', text: 'Je retiens : l’aimant attire le fer et la plupart des aciers. Il a deux pôles. Deux pôles différents s’attirent, deux pôles identiques se repoussent.' },
      { type: 'tip', text: 'Avant de tester un objet, devine le résultat. Que ton idée soit confirmée ou non, tu apprends à chaque essai !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quel objet est attiré par un aimant ?', choices: [
          'une gomme',
          'un clou en fer',
          'une règle en bois'
        ], answer: 1, explanation: 'Le clou contient du fer. La gomme et le bois n’en contiennent pas.' },
      { id: 'q2', type: 'tf', prompt: 'Vrai ou faux ? Un aimant attire tous les métaux.', answer: false, explanation: 'Faux. Il attire le fer, mais pas le cuivre, l’aluminium, l’or ou l’argent.' },
      { id: 'q3', type: 'text', prompt: 'Complète : l’aimant attire surtout les objets qui contiennent du …', accept: [
          'fer',
          'du fer'
        ], explanation: 'Le fer est attiré par l’aimant. L’acier contient beaucoup de fer.' },
      { id: 'q4', type: 'qcm', prompt: 'Que font deux pôles nord que l’on approche ?', choices: [
          'Ils se repoussent.',
          'Ils s’attirent.',
          'Ils fondent.'
        ], answer: 0, explanation: 'Deux pôles identiques se repoussent toujours.' },
      { id: 'q5', type: 'number', prompt: 'Combien de pôles a un aimant ?', answer: 2, unit: 'pôles', explanation: 'Il a deux pôles : le pôle nord et le pôle sud.' },
      { id: 'q6', type: 'tf', prompt: 'Vrai ou faux ? Un aimant peut attirer un trombone en acier à travers une feuille de papier.', answer: true, explanation: 'Vrai. L’aimant agit à une petite distance, même à travers le papier.' },
      { id: 'q7', type: 'qcm', prompt: 'Quel instrument contient une aiguille aimantée et aide à trouver le nord ?', choices: [
          'la règle',
          'le thermomètre',
          'la boussole'
        ], answer: 2, explanation: 'L’aiguille de la boussole est un petit aimant qui s’oriente vers le nord.' },
      { id: 'q8', type: 'qcm', prompt: 'Un seau contient des clous en fer et du sable. Comment les séparer facilement ?', choices: [
          'avec une lampe',
          'avec un aimant',
          'avec un miroir'
        ], answer: 1, explanation: 'L’aimant attire les clous en fer et laisse le sable.' },
      { id: 'q9', type: 'open', prompt: 'Rahma a une boîte fermée et un aimant. Comment peut-elle deviner s’il y a des objets en fer dans la boîte en carton ?', modelAnswer: 'Elle approche l’aimant de la boîte et le déplace doucement. Si quelque chose bouge ou se colle à l’intérieur, contre le carton, il y a sûrement un objet en fer. L’aimant agit à travers le carton.', explanation: 'On utilise une propriété de l’aimant : il attire le fer à une petite distance, même à travers une matière mince.' }
    ] },
  { id: '3AP-eveil-p39', levelId: '3AP', subjectId: 'eveil', title: 'La succession du jour et de la nuit', lang: 'fr', objectives: [
      'Expliquer pourquoi il y a le jour et la nuit',
      'Savoir que la Terre tourne sur elle-même en 24 heures environ',
      'Faire une expérience avec une balle et une lampe'
    ], lesson: [
      { type: 'h', text: 'Un appel de très loin' },
      { type: 'p', text: 'Il est midi à Guelmim. Habib téléphone à sa tante qui vit au Japon. Elle répond : « Chez moi, il fait nuit ! » Comment peut-il faire jour ici et nuit là-bas, au même moment ?' },
      { type: 'h', text: 'La Terre et le Soleil' },
      { type: 'rule', text: 'La Terre a la forme d’une boule. Le Soleil est une étoile : il produit de la lumière. La Terre ne produit pas sa propre lumière comme lui.' },
      { type: 'p', text: 'Le Soleil éclaire seulement la moitié de la Terre. Dans la moitié éclairée, il fait jour. Dans l’autre moitié, il fait nuit.' },
      { type: 'h', text: 'La Terre tourne sur elle-même' },
      { type: 'rule', text: 'La Terre tourne sur elle-même, comme une toupie. Elle fait un tour complet en 24 heures environ. C’est pourquoi le jour et la nuit se suivent toujours.' },
      { type: 'p', text: 'Nous ne sentons pas ce mouvement, car nous tournons avec la Terre. Le matin, notre pays arrive du côté éclairé : le Soleil se lève, du côté de l’est. Le soir, notre pays passe du côté sombre : le Soleil se couche, du côté de l’ouest.' },
      { type: 'h', text: 'L’expérience de la balle' },
      { type: 'list', items: [
          '1. Je prends une balle : c’est la Terre. Je colle une gommette : c’est le Maroc.',
          '2. Dans une pièce sombre, j’allume une lampe : c’est le Soleil.',
          '3. J’éclaire la balle. Une moitié est claire, l’autre est sombre.',
          '4. Je fais tourner lentement la balle sur elle-même, sans bouger la lampe.',
          '5. La gommette passe de la lumière à l’ombre, puis revient.'
        ] },
      { type: 'example', text: 'La gommette est face à la lampe : il fait jour au Maroc. La lampe n’a pas bougé.' },
      { type: 'example', text: 'Je fais un demi-tour : la gommette est dans l’ombre. Il fait nuit au Maroc. Un demi-tour dure 12 heures environ, car 24 ÷ 2 = 12.' },
      { type: 'example', text: 'Je fais encore un demi-tour : la gommette revient face à la lampe. Un jour complet est passé : 12 + 12 = 24 heures.' },
      { type: 'h', text: 'Le jour et la nuit dans notre vie' },
      { type: 'p', text: 'Le jour, nous allons à l’école et beaucoup de plantes ouvrent leurs fleurs. La nuit, nous dormons. D’autres animaux, comme la chouette et le hérisson, sortent pour chercher à manger.' },
      { type: 'p', text: 'La durée du jour change pendant l’année. Au Maroc, en été, les journées sont longues et les nuits sont courtes. En hiver, c’est le contraire.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'On dit « le Soleil se lève », mais ce n’est pas le Soleil qui fait le tour de la Terre chaque jour. C’est la Terre qui tourne sur elle-même. Et la nuit, le Soleil ne s’éteint pas : il éclaire d’autres pays.' },
      { type: 'rule', text: 'Je retiens : la Terre tourne sur elle-même en 24 heures environ. Le côté éclairé par le Soleil a le jour, l’autre côté a la nuit.' },
      { type: 'tip', text: 'Refais l’expérience pour ta famille avec une orange et une lampe. Expliquer aux autres, c’est apprendre deux fois !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Pourquoi y a-t-il le jour et la nuit ?', choices: [
          'parce que le Soleil s’éteint',
          'parce que les nuages cachent le Soleil',
          'parce que la Terre tourne sur elle-même'
        ], answer: 2, explanation: 'La Terre tourne. Chaque pays passe du côté éclairé au côté sombre.' },
      { id: 'q2', type: 'number', prompt: 'En combien d’heures environ la Terre fait-elle un tour sur elle-même ?', answer: 24, unit: 'heures', explanation: 'Un tour complet dure environ 24 heures : c’est une journée entière, avec un jour et une nuit.' },
      { id: 'q3', type: 'tf', prompt: 'Vrai ou faux ? Il fait jour partout sur la Terre au même moment.', answer: false, explanation: 'Faux. Le Soleil éclaire une moitié de la Terre. Dans l’autre moitié, il fait nuit.' },
      { id: 'q4', type: 'qcm', prompt: 'De quel côté le Soleil se lève-t-il ?', choices: [
          'du côté de l’est',
          'du côté de l’ouest',
          'du côté du nord'
        ], answer: 0, explanation: 'Le Soleil se lève du côté de l’est et se couche du côté de l’ouest.' },
      { id: 'q5', type: 'qcm', prompt: 'Dans l’expérience, que représente la lampe ?', choices: [
          'la Terre',
          'le Soleil',
          'la Lune'
        ], answer: 1, explanation: 'La lampe donne la lumière, comme le Soleil. La balle représente la Terre.' },
      { id: 'q6', type: 'text', prompt: 'Complète : le Soleil est une …, car il produit de la lumière.', accept: [
          'étoile',
          'une étoile'
        ], explanation: 'Les étoiles produisent leur propre lumière. Le Soleil est l’étoile la plus proche de nous.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? Au Maroc, les journées sont plus longues en été qu’en hiver.', answer: true, explanation: 'Vrai. En été, le Soleil se lève plus tôt et se couche plus tard qu’en hiver.' },
      { id: 'q8', type: 'qcm', prompt: 'Quel animal sort surtout la nuit ?', choices: [
          'la poule',
          'l’abeille',
          'la chouette'
        ], answer: 2, explanation: 'La chouette chasse surtout la nuit. On dit que c’est un animal nocturne.' },
      { id: 'q9', type: 'open', prompt: 'Explique à un camarade pourquoi il fait nuit au Japon quand il est midi au Maroc.', modelAnswer: 'La Terre est ronde comme une boule et le Soleil éclaire seulement une moitié. À midi, le Maroc est du côté éclairé. Le Japon est alors du côté sombre : il y fait nuit. Comme la Terre tourne, le Japon passera ensuite du côté éclairé.', explanation: 'On attend deux idées : une moitié de la Terre est éclairée, et la Terre tourne sur elle-même.' }
    ] },
  { id: '3AP-eveil-p27', levelId: '3AP', subjectId: 'eveil', title: 'Le temps qu’il fait et ses mesures', lang: 'fr', objectives: [
      'Décrire le temps qu’il fait avec des mots précis',
      'Connaître les instruments de mesure du temps',
      'Lire une température et un petit tableau'
    ], lesson: [
      { type: 'h', text: 'Quel temps fait-il ?' },
      { type: 'p', text: 'Ce matin, Zahra hésite : manteau ou chemise légère ? Elle regarde par la fenêtre, puis elle écoute le bulletin météo. « Il fera 9 degrés à Errachidia ce matin, avec du vent. » Elle choisit son manteau.' },
      { type: 'rule', text: 'Le temps qu’il fait, c’est l’état du ciel et de l’air à un endroit et à un moment donnés. Il peut changer d’une heure à l’autre.' },
      { type: 'h', text: 'Observer le temps' },
      { type: 'list', items: [
          'Le ciel : ensoleillé, nuageux, couvert.',
          'L’eau qui tombe : la pluie, la neige, la grêle.',
          'Le vent : léger, fort.',
          'La température : chaude, douce, froide.'
        ] },
      { type: 'h', text: 'Mesurer avec des instruments' },
      { type: 'rule', text: 'Le thermomètre mesure la température, en degrés Celsius (°C). Le pluviomètre mesure la quantité de pluie, en millimètres (mm).' },
      { type: 'rule', text: 'L’anémomètre mesure la vitesse du vent, en kilomètres par heure (km/h). La girouette montre d’où vient le vent.' },
      { type: 'p', text: 'Les météorologues sont les personnes qui étudient le temps. Ils utilisent des instruments et des images de satellites pour préparer les prévisions. Prévoir, c’est dire à l’avance ce qui va sans doute arriver.' },
      { type: 'h', text: 'Lire un thermomètre' },
      { type: 'list', items: [
          '1. Je place le thermomètre à l’ombre, dehors.',
          '2. J’attends quelques minutes.',
          '3. Je regarde la hauteur du liquide, avec les yeux juste en face.',
          '4. Je lis le nombre et j’ajoute « degrés Celsius ».'
        ] },
      { type: 'example', text: 'Le liquide est juste sur la ligne 20. Je lis : il fait 20 °C. Le temps est doux.' },
      { type: 'example', text: 'Le matin, il fait 9 °C. L’après-midi, il fait 21 °C. Je calcule : 21 − 9 = 12. La température a augmenté de 12 degrés.' },
      { type: 'example', text: 'Je lis un relevé de la pluie : lundi 5 mm, mardi 0 mm, mercredi 12 mm. Il a plu le plus mercredi. Mardi, il n’a pas plu. En tout : 5 + 0 + 12 = 17 mm.' },
      { type: 'h', text: 'À quoi sert la météo ?' },
      { type: 'p', text: 'Elle aide le pêcheur à savoir si la mer est dangereuse, l’agriculteur à choisir le jour pour semer et les voyageurs à préparer leur route. Elle nous aide aussi à choisir nos vêtements.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne place pas le thermomètre en plein Soleil : il serait trop chauffé et ne donnerait pas la température de l’air. Ne confonds pas la girouette, qui montre la direction, et l’anémomètre, qui mesure la vitesse. Pendant un orage, ne t’abrite jamais sous un arbre isolé.' },
      { type: 'rule', text: 'Je retiens : thermomètre pour la température, pluviomètre pour la pluie, anémomètre pour la vitesse du vent, girouette pour sa direction.' },
      { type: 'tip', text: 'Pendant une semaine, note chaque jour le ciel et la température dans un tableau. Tu deviendras le météorologue de la famille !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quel instrument mesure la température ?', choices: [
          'le thermomètre',
          'la girouette',
          'le pluviomètre'
        ], answer: 0, explanation: 'Le thermomètre indique la température en degrés Celsius.' },
      { id: 'q2', type: 'qcm', prompt: 'À quoi sert la girouette ?', choices: [
          'à mesurer la pluie',
          'à chauffer l’air',
          'à montrer d’où vient le vent'
        ], answer: 2, explanation: 'La girouette tourne avec le vent et montre sa direction.' },
      { id: 'q3', type: 'text', prompt: 'Quel instrument mesure la quantité de pluie ?', accept: [
          'pluviomètre',
          'le pluviomètre',
          'un pluviomètre'
        ], explanation: 'Le pluviomètre recueille l’eau de pluie. On lit la hauteur d’eau en millimètres.' },
      { id: 'q4', type: 'number', prompt: 'Le matin, il fait 8 °C. L’après-midi, il fait 19 °C. De combien de degrés la température a-t-elle augmenté ?', answer: 11, unit: '°C', explanation: 'On calcule l’écart : 19 − 8 = 11 degrés.' },
      { id: 'q5', type: 'tf', prompt: 'Vrai ou faux ? Pour connaître la température de l’air, on met le thermomètre en plein Soleil.', answer: false, explanation: 'Faux. Le Soleil chaufferait trop l’instrument. On le place à l’ombre.' },
      { id: 'q6', type: 'qcm', prompt: 'Il a plu 7 mm jeudi, 15 mm vendredi et 3 mm samedi. Quel jour a-t-il plu le plus ?', choices: [
          'jeudi',
          'vendredi',
          'samedi'
        ], answer: 1, explanation: '15 est le plus grand des trois nombres : il a plu le plus vendredi.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? Le temps qu’il fait peut changer dans la même journée.', answer: true, explanation: 'Vrai. Il peut faire beau le matin et pleuvoir le soir.' },
      { id: 'q8', type: 'qcm', prompt: 'Que mesure l’anémomètre ?', choices: [
          'la température',
          'la pluie',
          'la vitesse du vent',
          'l’heure'
        ], answer: 2, explanation: 'L’anémomètre tourne plus ou moins vite selon la force du vent. Il donne une vitesse en km/h.' },
      { id: 'q9', type: 'open', prompt: 'Écris un petit bulletin météo pour ta ville : le ciel, la température, le vent et un conseil.', modelAnswer: 'Aujourd’hui, à Berkane, le ciel est nuageux. Il fait 14 °C. Le vent est léger. Prenez une veste, car il peut pleuvoir ce soir.', explanation: 'On vérifie que le bulletin parle du ciel, d’une température en °C et du vent. Le conseil doit aller avec le temps annoncé.' }
    ] },
  { id: '3AP-eveil-p2', levelId: '3AP', subjectId: 'eveil', title: 'Classer les êtres vivants', lang: 'fr', objectives: [
      'Distinguer un être vivant et un objet non vivant',
      'Distinguer les animaux et les végétaux',
      'Ranger des animaux dans des groupes grâce à leurs caractères'
    ], lesson: [
      { type: 'h', text: 'Une promenade au bord de l’oued' },
      { type: 'p', text: 'Chaden et sa classe se promènent près d’un oued. Ils voient un roseau, une grenouille, une pierre, un héron, une libellule et un poisson. Comment mettre de l’ordre dans tout cela ? Les scientifiques ont une idée : classer.' },
      { type: 'h', text: 'Vivant ou non vivant ?' },
      { type: 'rule', text: 'Un être vivant naît, se nourrit, grandit, peut avoir des petits ou produire de nouvelles plantes, puis meurt. Une pierre ou une voiture ne fait pas tout cela : elle n’est pas vivante.' },
      { type: 'h', text: 'Animaux et végétaux' },
      { type: 'rule', text: 'Les végétaux, ou plantes, sont des êtres vivants : ils ont besoin d’eau, d’air et de lumière. Les plantes vertes fabriquent leur nourriture grâce à la lumière. Les animaux, eux, mangent des plantes ou d’autres animaux.' },
      { type: 'p', text: 'Les champignons sont aussi des êtres vivants, mais ce ne sont ni des plantes ni des animaux. Ils forment un groupe à part.' },
      { type: 'h', text: 'Classer les animaux' },
      { type: 'rule', text: 'Classer, c’est mettre ensemble des êtres vivants qui ont des caractères communs. Les vertébrés ont une colonne vertébrale, avec des os ou du cartilage. Les invertébrés n’en ont pas.' },
      { type: 'p', text: 'Voici les groupes de vertébrés que l’on apprend à l’école.' },
      { type: 'list', items: [
          'Les mammifères : ils ont des poils et la mère allaite ses petits. Exemples : la vache, le chat, l’être humain.',
          'Les oiseaux : ils ont des plumes et un bec, et ils pondent des œufs. Exemples : la poule, la cigogne.',
          'Les poissons : ils ont des nageoires et respirent dans l’eau avec des branchies. Exemple : la sardine.',
          'Les reptiles : leur peau est couverte d’écailles. Exemples : le lézard, la tortue.',
          'Les amphibiens : leur peau est nue et humide. Exemple : la grenouille.'
        ] },
      { type: 'p', text: 'Parmi les invertébrés, il y a les insectes, qui ont six pattes : l’abeille, la fourmi, la libellule. Il y a aussi l’escargot et le ver de terre.' },
      { type: 'h', text: 'Ma méthode pour classer' },
      { type: 'list', items: [
          '1. J’observe l’être vivant.',
          '2. Je demande : est-ce une plante ou un animal ?',
          '3. Pour un animal, je demande : a-t-il une colonne vertébrale ?',
          '4. Je cherche son caractère : poils, plumes, nageoires, écailles, nombre de pattes.',
          '5. Je le place dans son groupe.'
        ] },
      { type: 'example', text: 'La cigogne : c’est un animal. Elle a une colonne vertébrale et des plumes. C’est un oiseau.' },
      { type: 'example', text: 'La fourmi : c’est un animal sans colonne vertébrale. Elle a six pattes. C’est un insecte.' },
      { type: 'example', text: 'Le dauphin : il vit dans la mer et il a des nageoires. Mais il respire l’air avec des poumons et la mère allaite son petit. C’est un mammifère, et non un poisson.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Ne classe pas un animal seulement d’après l’endroit où il vit ou parce qu’il vole. La chauve-souris vole, mais elle a des poils et allaite ses petits : c’est un mammifère. L’araignée a huit pattes : ce n’est pas un insecte.' },
      { type: 'rule', text: 'Je retiens : je classe les êtres vivants d’après ce qu’ils ont en commun. Plumes : oiseau. Poils et lait : mammifère. Six pattes : insecte.' },
      { type: 'tip', text: 'Découpe des images d’animaux et range-les dans des boîtes par groupe. Classer, c’est déjà faire de la science !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Lequel est un être vivant ?', choices: [
          'une pierre',
          'un olivier',
          'un vélo'
        ], answer: 1, explanation: 'L’olivier naît d’un noyau ou d’une bouture, se nourrit, grandit et meurt. La pierre et le vélo ne sont pas vivants.' },
      { id: 'q2', type: 'qcm', prompt: 'À quel groupe appartient la poule ?', choices: [
          'aux mammifères',
          'aux poissons',
          'aux oiseaux'
        ], answer: 2, explanation: 'La poule a des plumes, un bec et elle pond des œufs : c’est un oiseau.' },
      { id: 'q3', type: 'tf', prompt: 'Vrai ou faux ? Une plante est un être vivant.', answer: true, explanation: 'Vrai. Elle a besoin d’eau, d’air et de lumière, elle grandit et elle produit de nouvelles plantes.' },
      { id: 'q4', type: 'number', prompt: 'Combien de pattes a un insecte ?', answer: 6, unit: 'pattes', explanation: 'Tous les insectes adultes ont six pattes, c’est-à-dire trois paires.' },
      { id: 'q5', type: 'qcm', prompt: 'Pourquoi le dauphin n’est-il pas un poisson ?', choices: [
          'Il respire avec des poumons et allaite son petit.',
          'Il vit dans la mer.',
          'Il nage très vite.'
        ], answer: 0, explanation: 'Allaiter ses petits est un caractère des mammifères. Les poissons respirent avec des branchies.' },
      { id: 'q6', type: 'text', prompt: 'Complète : les animaux qui ont une colonne vertébrale sont des …', accept: [
          'vertébrés',
          'vertébré',
          'des vertébrés',
          'animaux vertébrés'
        ], explanation: 'La colonne vertébrale est au milieu du dos. Ceux qui n’en ont pas sont des invertébrés.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? L’araignée est un insecte.', answer: false, explanation: 'Faux. L’araignée a huit pattes. Un insecte en a six.' },
      { id: 'q8', type: 'qcm', prompt: 'Cherche l’intrus.', choices: [
          'le chat',
          'la vache',
          'le lézard',
          'le mouton'
        ], answer: 2, explanation: 'Le chat, la vache et le mouton sont des mammifères. Le lézard a des écailles : c’est un reptile.' },
      { id: 'q9', type: 'open', prompt: 'Classe ces animaux et explique : la sardine, l’abeille, le chien.', modelAnswer: 'La sardine est un poisson : elle a des nageoires et des branchies. L’abeille est un insecte : elle a six pattes. Le chien est un mammifère : il a des poils et la mère allaite ses petits.', explanation: 'Pour chaque animal, on donne le groupe et au moins un caractère qui le prouve.' }
    ] },
  { id: '3AP-eveil-p5', levelId: '3AP', subjectId: 'eveil', title: 'L’effet de la pollution sur la santé', lang: 'fr', objectives: [
      'Dire ce qu’est la pollution',
      'Relier une pollution à un danger pour la santé',
      'Proposer des gestes pour protéger l’air, l’eau et le sol'
    ], lesson: [
      { type: 'h', text: 'Pourquoi Miloud tousse-t-il ?' },
      { type: 'p', text: 'Miloud marche près d’une route pleine de voitures. Une fumée grise sort des véhicules. Il tousse et ses yeux piquent. Plus tard, dans la forêt, il respire mieux. Que s’est-il passé ?' },
      { type: 'h', text: 'Qu’est-ce que la pollution ?' },
      { type: 'rule', text: 'La pollution, c’est la présence dans l’air, l’eau ou le sol de produits ou de déchets qui font du mal aux êtres vivants et à la nature.' },
      { type: 'list', items: [
          'La pollution de l’air : fumées des voitures, des usines, des déchets que l’on brûle.',
          'La pollution de l’eau : eaux sales, produits chimiques, ordures jetées dans la rivière ou la mer.',
          'La pollution du sol : plastique, piles, huiles, trop de produits chimiques.',
          'Le bruit trop fort est aussi une pollution.'
        ] },
      { type: 'h', text: 'Les dangers pour la santé' },
      { type: 'rule', text: 'L’air pollué peut irriter les yeux et la gorge, faire tousser et gêner la respiration. L’eau polluée peut donner mal au ventre, de la diarrhée et des maladies graves.' },
      { type: 'p', text: 'Un sol pollué peut salir les légumes que nous mangeons. Un bruit très fort peut fatiguer, empêcher de dormir et abîmer l’oreille. Les bébés, les personnes âgées et les malades sont plus fragiles.' },
      { type: 'example', text: 'De la cause au danger : des personnes brûlent des sacs en plastique. La fumée contient des produits toxiques. Les voisins la respirent. Ils peuvent tousser et avoir mal à la gorge.' },
      { type: 'example', text: 'De la cause au danger : des ordures sont jetées près d’un puits. La pluie entraîne des saletés vers l’eau. Une personne boit cette eau sans traitement. Elle peut tomber malade.' },
      { type: 'example', text: 'Je cherche une solution : il y a beaucoup de fumée devant l’école le matin. On peut venir à pied quand c’est possible et sûr, et demander aux conducteurs de couper le moteur à l’arrêt.' },
      { type: 'h', text: 'Protéger la santé et la nature' },
      { type: 'list', items: [
          'Je jette mes déchets à la poubelle et je trie quand c’est possible.',
          'Je bois seulement de l’eau potable, c’est-à-dire sans danger pour la santé.',
          'Je marche ou j’utilise les transports en commun.',
          'Je porte les piles usées à un point de collecte.',
          'Je me lave les mains et je lave les fruits et les légumes.'
        ] },
      { type: 'h', text: 'Ma méthode pour réfléchir' },
      { type: 'list', items: [
          '1. Qu’est-ce qui est pollué : l’air, l’eau ou le sol ?',
          '2. D’où vient la pollution ?',
          '3. Quel est le danger pour la santé ?',
          '4. Que peut-on faire ?'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Une eau claire n’est pas toujours potable : les microbes sont trop petits pour être vus. Et brûler les déchets ne les fait pas vraiment disparaître : une partie devient de la fumée qui pollue l’air.' },
      { type: 'rule', text: 'Je retiens : la pollution de l’air, de l’eau et du sol peut rendre malade. En gardant la nature propre, je protège ma santé et celle des autres.' },
      { type: 'tip', text: 'Choisis un geste aujourd’hui, par exemple une gourde à la place d’une bouteille jetable. Un petit geste répété devient une grande aide !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Qu’est-ce qui pollue l’air ?', choices: [
          'la fumée des voitures',
          'un arbre',
          'le vent'
        ], answer: 0, explanation: 'La fumée des voitures contient des produits dangereux à respirer.' },
      { id: 'q2', type: 'qcm', prompt: 'Quel danger y a-t-il à boire une eau polluée ?', choices: [
          'grandir plus vite',
          'mieux dormir',
          'avoir mal au ventre et tomber malade'
        ], answer: 2, explanation: 'L’eau polluée peut contenir des microbes ou des produits toxiques.' },
      { id: 'q3', type: 'tf', prompt: 'Vrai ou faux ? Une eau claire est toujours bonne à boire.', answer: false, explanation: 'Faux. Les microbes sont trop petits pour être vus. Il faut boire de l’eau potable.' },
      { id: 'q4', type: 'text', prompt: 'Complète : une eau que l’on peut boire sans danger est une eau …', accept: [
          'potable',
          'eau potable'
        ], explanation: 'L’eau potable est contrôlée ou traitée pour ne pas rendre malade.' },
      { id: 'q5', type: 'qcm', prompt: 'Que faire des piles usées ?', choices: [
          'les jeter dans la rivière',
          'les porter à un point de collecte',
          'les brûler'
        ], answer: 1, explanation: 'Les piles contiennent des produits dangereux pour le sol et l’eau. On les collecte à part.' },
      { id: 'q6', type: 'tf', prompt: 'Vrai ou faux ? Un bruit trop fort peut être dangereux pour l’oreille.', answer: true, explanation: 'Vrai. Un bruit très fort peut abîmer l’oreille. Il peut aussi fatiguer et gêner le sommeil.' },
      { id: 'q7', type: 'qcm', prompt: 'Quel geste diminue la pollution de l’air ?', choices: [
          'brûler du plastique',
          'laisser le moteur allumé à l’arrêt',
          'marcher pour un petit trajet'
        ], answer: 2, explanation: 'Quand on marche, on ne produit pas de fumée. Les deux autres gestes en produisent.' },
      { id: 'q8', type: 'qcm', prompt: 'Des ordures sont jetées dans un oued. Qu’est-ce qui est pollué en premier ?', choices: [
          'l’eau',
          'la Lune',
          'le bruit'
        ], answer: 0, explanation: 'Les ordures salissent l’eau de l’oued et sont un danger pour les poissons et pour les personnes.' },
      { id: 'q9', type: 'open', prompt: 'Un voisin veut brûler ses déchets dans la rue. Que lui dis-tu poliment ? Donne une raison et une solution.', modelAnswer: 'S’il vous plaît, ne brûlez pas les déchets. La fumée pollue l’air et peut nous faire tousser. Vous pouvez les mettre dans la poubelle ou le conteneur du quartier.', explanation: 'On attend une phrase polie, un danger pour la santé et une autre solution.' }
    ] },
  { id: '3AP-eveil-p7', levelId: '3AP', subjectId: 'eveil', title: 'Distinguer le mâle et la femelle chez les animaux', lang: 'fr', objectives: [
      'Savoir qu’il y a souvent des mâles et des femelles dans une espèce',
      'Citer des différences visibles',
      'Nommer le mâle, la femelle et le petit de quelques animaux'
    ], lesson: [
      { type: 'h', text: 'À la ferme' },
      { type: 'p', text: 'Chez sa grand-mère, près de Sidi Bennour, Basma voit deux volailles. L’une a une grande crête rouge, une longue queue colorée et chante « cocorico ». L’autre est plus discrète et couve ses œufs. Ce sont un coq et une poule : le mâle et la femelle.' },
      { type: 'rule', text: 'Chez beaucoup d’animaux, il y a des mâles et des femelles. Pour avoir des petits, il faut le plus souvent un mâle et une femelle de la même espèce.' },
      { type: 'h', text: 'Des différences que l’on voit' },
      { type: 'rule', text: 'Le mâle et la femelle peuvent être différents par la taille, la couleur, les plumes ou les poils, les cornes ou les bois, et par le cri.' },
      { type: 'list', items: [
          'Le lion a une crinière ; la lionne n’en a pas.',
          'Le paon a de longues plumes très colorées ; la paonne est plus terne.',
          'Le cerf porte des bois sur la tête ; la biche n’en a pas.',
          'Le coq a une grande crête ; celle de la poule est souvent plus petite.'
        ] },
      { type: 'h', text: 'Le rôle de la femelle' },
      { type: 'rule', text: 'Chez les mammifères, c’est la femelle qui porte les petits dans son ventre et qui les allaite. Chez les oiseaux, c’est la femelle qui pond les œufs.' },
      { type: 'p', text: 'Les deux parents peuvent s’occuper des petits. Chez la cigogne, par exemple, le mâle et la femelle couvent les œufs chacun à leur tour et nourrissent les petits.' },
      { type: 'h', text: 'Les mots à connaître' },
      { type: 'list', items: [
          'le coq, la poule, le poussin',
          'le bélier, la brebis, l’agneau',
          'le taureau, la vache, le veau',
          'le bouc, la chèvre, le chevreau',
          'le cheval, la jument, le poulain',
          'le dromadaire, la chamelle, le chamelon'
        ] },
      { type: 'h', text: 'Des exemples résolus' },
      { type: 'example', text: 'J’observe deux lions. L’un a de longs poils autour de la tête : c’est une crinière. C’est le mâle, le lion. L’autre n’en a pas : c’est la lionne.' },
      { type: 'example', text: 'Dans le troupeau, un animal allaite un agneau. Seule la femelle allaite. C’est donc une brebis.' },
      { type: 'example', text: 'Je vois deux pigeons gris. Ils se ressemblent beaucoup. Avec mes yeux seulement, je ne peux pas dire lequel est le mâle. Un éleveur ou un vétérinaire peut m’aider.' },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je vérifie que les deux animaux sont de la même espèce.',
          '2. Je compare la taille, les couleurs, la tête et la queue.',
          '3. Je cherche un signe sûr : elle allaite ou elle pond, donc c’est une femelle.',
          '4. Je donne le nom juste.'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Il n’y a pas toujours de différence visible : c’est le cas chez beaucoup de pigeons et de cigognes. Les cornes ne suffisent pas non plus : la vache et la chèvre peuvent en avoir. Et la grenouille n’est pas la femelle du crapaud : ce sont deux animaux différents.' },
      { type: 'rule', text: 'Je retiens : le mâle et la femelle peuvent avoir une apparence différente. La femelle des mammifères porte et allaite les petits, la femelle des oiseaux pond les œufs.' },
      { type: 'tip', text: 'Fais un jeu de cartes avec les familles d’animaux : le mâle, la femelle et le petit. Tu apprendras en jouant !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Comment s’appelle la femelle du coq ?', choices: [
          'la cane',
          'la poule',
          'la brebis'
        ], answer: 1, explanation: 'Le coq est le mâle, la poule est la femelle et le poussin est le petit. La cane est la femelle du canard.' },
      { id: 'q2', type: 'qcm', prompt: 'Quel signe permet de reconnaître un lion mâle adulte ?', choices: [
          'ses quatre pattes',
          'ses yeux',
          'sa crinière'
        ], answer: 2, explanation: 'La crinière est formée de longs poils autour de la tête. La lionne n’en a pas.' },
      { id: 'q3', type: 'text', prompt: 'Comment s’appelle la femelle du bélier ?', accept: [
          'brebis',
          'la brebis',
          'une brebis'
        ], explanation: 'Le bélier, la brebis et l’agneau forment la famille du mouton.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Chez les mammifères, c’est la femelle qui allaite les petits.', answer: true, explanation: 'Vrai. La vache, la chèvre et la chamelle, par exemple, allaitent leurs petits.' },
      { id: 'q5', type: 'qcm', prompt: 'Quelle famille est juste ?', choices: [
          'le cheval, la jument, le poulain',
          'le cheval, la vache, le veau',
          'le bouc, la poule, l’agneau'
        ], answer: 0, explanation: 'La jument est la femelle du cheval et le poulain est leur petit.' },
      { id: 'q6', type: 'tf', prompt: 'Vrai ou faux ? On peut toujours distinguer le mâle et la femelle avec les yeux.', answer: false, explanation: 'Faux. Chez beaucoup de pigeons, par exemple, ils se ressemblent.' },
      { id: 'q7', type: 'qcm', prompt: 'Quel animal pond des œufs ?', choices: [
          'la chèvre',
          'la jument',
          'la paonne'
        ], answer: 2, explanation: 'La paonne est la femelle du paon. C’est un oiseau, donc elle pond des œufs.' },
      { id: 'q8', type: 'text', prompt: 'Comment s’appelle le petit de la vache ?', accept: [
          'veau',
          'le veau',
          'un veau'
        ], explanation: 'Le taureau est le mâle, la vache est la femelle et le veau est le petit.' },
      { id: 'q9', type: 'open', prompt: 'Compare le paon et la paonne : donne une ressemblance et une différence.', modelAnswer: 'Ressemblance : ce sont deux oiseaux de la même espèce, avec des plumes et un bec. Différence : le mâle a une très longue queue colorée, la femelle a des couleurs plus discrètes.', explanation: 'On compare deux animaux en cherchant d’abord ce qui est pareil, puis ce qui est différent.' }
    ] },
  { id: '3AP-eveil-p10', levelId: '3AP', subjectId: 'eveil', title: 'L’adaptation des animaux à leur milieu', lang: 'fr', objectives: [
      'Dire ce qu’est un milieu de vie',
      'Expliquer comment le corps d’un animal l’aide à vivre dans son milieu',
      'Donner des exemples d’animaux du Maroc'
    ], lesson: [
      { type: 'h', text: 'Pourquoi vit-il ici ?' },
      { type: 'p', text: 'Sidati habite près de Guelmim. Il voit des dromadaires marcher des heures sous le Soleil. Son cousin, à la mer, pêche des sardines. Un dromadaire peut-il vivre dans l’eau ? Une sardine peut-elle marcher sur le sable ? Bien sûr que non !' },
      { type: 'rule', text: 'Le milieu de vie est l’endroit où vit un animal : le désert, la forêt, la mer, la rivière, la montagne. Il y trouve sa nourriture, son eau et un abri.' },
      { type: 'rule', text: 'Un animal est adapté à son milieu quand son corps et ses habitudes l’aident à y vivre : se déplacer, se nourrir, respirer, se protéger.' },
      { type: 'h', text: 'Vivre dans le désert' },
      { type: 'example', text: 'Le dromadaire : ses pieds larges ne s’enfoncent pas beaucoup dans le sable. Ses longs cils protègent ses yeux. Sa bosse contient de la graisse, une réserve d’énergie. Il peut rester plusieurs jours sans boire.' },
      { type: 'example', text: 'Le fennec : ce petit renard a de très grandes oreilles, qui l’aident à perdre de la chaleur et à entendre ses proies. Il dort dans son terrier le jour et sort surtout la nuit, quand il fait plus frais.' },
      { type: 'h', text: 'Vivre dans l’eau' },
      { type: 'example', text: 'La sardine : son corps allongé glisse dans l’eau. Elle avance avec sa queue et ses nageoires. Elle respire avec des branchies.' },
      { type: 'p', text: 'Le canard vit sur l’eau et sur la terre. Ses pattes palmées servent de rames et ses plumes grasses ne se mouillent presque pas.' },
      { type: 'h', text: 'Vivre en forêt et en montagne' },
      { type: 'p', text: 'Le singe magot vit dans les forêts de cèdres de l’Atlas. En hiver, son pelage épais le protège du froid. Ses mains l’aident à grimper et à cueillir sa nourriture.' },
      { type: 'h', text: 'Voler, se cacher' },
      { type: 'list', items: [
          'Les oiseaux qui volent ont des ailes, des plumes et un corps léger.',
          'L’aigle a un bec crochu et des griffes, appelées serres, pour attraper ses proies.',
          'Le caméléon ressemble souvent aux feuilles qui l’entourent : on le voit mal. Se cacher ainsi, c’est le camouflage.',
          'Des cigognes partent vers des pays plus chauds en hiver : c’est la migration.'
        ] },
      { type: 'h', text: 'Ma méthode' },
      { type: 'list', items: [
          '1. Je nomme le milieu : est-il chaud, froid, sec, humide ?',
          '2. Je cherche la difficulté : trouver de l’eau, nager, se cacher…',
          '3. J’observe le corps : pattes, peau, bec, oreilles.',
          '4. J’explique : il a… pour…'
        ] },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'La bosse du dromadaire n’est pas remplie d’eau : elle contient de la graisse. Un animal ne choisit pas non plus son corps : ses caractères viennent de ses parents. C’est pourquoi il faut protéger les milieux : si la forêt disparaît, ses animaux sont en danger.' },
      { type: 'rule', text: 'Je retiens : chaque animal a un corps et des habitudes qui l’aident à vivre dans son milieu. Nageoires pour nager, ailes pour voler, pieds larges pour le sable.' },
      { type: 'tip', text: 'Choisis un animal et complète : « Il a… pour… ». Tu parles déjà comme un vrai naturaliste !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Qu’est-ce que le milieu de vie d’un animal ?', choices: [
          'son nom',
          'l’endroit où il vit',
          'sa couleur'
        ], answer: 1, explanation: 'C’est l’endroit où l’animal trouve sa nourriture, son eau et un abri.' },
      { id: 'q2', type: 'qcm', prompt: 'Que contient la bosse du dromadaire ?', choices: [
          'de la graisse',
          'de l’eau',
          'du sable'
        ], answer: 0, explanation: 'La graisse est une réserve d’énergie. La bosse n’est pas un réservoir d’eau.' },
      { id: 'q3', type: 'text', prompt: 'Complète : la sardine respire dans l’eau avec des …', accept: [
          'branchies',
          'des branchies',
          'branchie'
        ], explanation: 'Les poissons prennent l’oxygène de l’eau grâce à leurs branchies.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Les pattes palmées du canard l’aident à nager.', answer: true, explanation: 'Vrai. La peau entre ses doigts pousse l’eau, comme une rame.' },
      { id: 'q5', type: 'qcm', prompt: 'Pourquoi le fennec sort-il surtout la nuit ?', choices: [
          'parce qu’il aime la Lune',
          'parce qu’il vit dans l’eau',
          'parce qu’il fait plus frais'
        ], answer: 2, explanation: 'Dans le désert, il fait très chaud le jour. Le fennec se repose alors dans son terrier.' },
      { id: 'q6', type: 'qcm', prompt: 'Quel animal est adapté à la vie en mer ?', choices: [
          'le singe magot',
          'la sardine',
          'le fennec'
        ], answer: 1, explanation: 'La sardine a des nageoires et des branchies. Les deux autres vivent sur la terre ferme.' },
      { id: 'q7', type: 'tf', prompt: 'Vrai ou faux ? Un poisson peut vivre longtemps hors de l’eau dans le désert.', answer: false, explanation: 'Faux. Le poisson respire dans l’eau avec ses branchies. Le désert n’est pas son milieu.' },
      { id: 'q8', type: 'qcm', prompt: 'Le caméléon ressemble aux feuilles qui l’entourent. À quoi cela lui sert-il ?', choices: [
          'à voler',
          'à boire plus d’eau',
          'à se cacher',
          'à chanter'
        ], answer: 2, explanation: 'On le voit mal parmi les feuilles. C’est le camouflage : il échappe mieux à ses ennemis et surprend ses proies.' },
      { id: 'q9', type: 'open', prompt: 'Choisis un animal du Maroc et explique deux adaptations à son milieu.', modelAnswer: 'Le dromadaire vit dans le désert. Il a des pieds larges pour marcher sur le sable. Il a de longs cils pour protéger ses yeux du sable et du Soleil.', explanation: 'On nomme l’animal et son milieu, puis on dit : « Il a… pour… » pour deux parties du corps ou deux habitudes.' }
    ] },
  { id: '3AP-eveil-p14', levelId: '3AP', subjectId: 'eveil', title: 'Les propriétés des métaux', lang: 'fr', objectives: [
      'Reconnaître un objet en métal',
      'Connaître les principales propriétés des métaux',
      'Choisir un métal selon son usage'
    ], lesson: [
      { type: 'h', text: 'Dans l’atelier du forgeron' },
      { type: 'p', text: 'Brik visite l’atelier de son oncle, à Errachidia. Le fer rougit dans le feu. Son oncle frappe et la barre se plie sans se casser. À côté, il y a des fils de cuivre, une casserole en aluminium et une vieille grille couverte de rouille. Que de métaux !' },
      { type: 'h', text: 'Des métaux autour de nous' },
      { type: 'list', items: [
          'Le fer : clous, portails. L’acier, fait surtout de fer : ciseaux, couteaux.',
          'L’aluminium : canettes, cadres de fenêtres, casseroles.',
          'Le cuivre : fils électriques, plateaux.',
          'L’or et l’argent : bijoux.'
        ] },
      { type: 'h', text: 'Les propriétés communes' },
      { type: 'p', text: 'Une propriété dit comment est une matière et comment elle se comporte.' },
      { type: 'rule', text: 'Les métaux brillent quand ils sont polis. Ils conduisent bien la chaleur. Ils conduisent bien l’électricité.' },
      { type: 'rule', text: 'On peut déformer la plupart des métaux sans les casser : on les plie, on les aplatit en feuilles, on les étire en fils. À très haute température, ils fondent et on peut les mouler.' },
      { type: 'example', text: 'La chaleur : je mets une cuillère en métal et une cuillère en bois dans un bol d’eau tiède. Après un moment, le manche en métal devient plus chaud que le manche en bois. Le métal conduit bien la chaleur.' },
      { type: 'example', text: 'L’électricité : dans un petit circuit avec une pile, la lampe s’allume si on ferme le circuit avec un fil de cuivre. Elle ne s’allume pas avec un fil de laine. Le cuivre conduit l’électricité, la laine non.' },
      { type: 'h', text: 'Des différences entre les métaux' },
      { type: 'rule', text: 'Un aimant attire le fer, mais pas l’aluminium ni le cuivre. Le fer rouille avec l’air et l’eau. L’aluminium ne rouille pas et il est plus léger que le fer.' },
      { type: 'p', text: 'La rouille est une matière brun-rouge qui abîme le fer peu à peu. Pour protéger un portail, on le peint.' },
      { type: 'example', text: 'Trier deux canettes : la canette A est attirée par l’aimant, donc elle contient du fer. La canette B n’est pas attirée : elle est sans doute en aluminium. On peut recycler les deux.' },
      { type: 'h', text: 'Ma méthode pour choisir une matière' },
      { type: 'list', items: [
          '1. Je me demande à quoi sert l’objet.',
          '2. Je cherche la propriété utile : conduire la chaleur, être léger, ne pas rouiller…',
          '3. Je choisis la matière.',
          '4. Je vérifie qu’il n’y a pas de danger.'
        ] },
      { type: 'p', text: 'Par exemple, une casserole est en métal pour bien chauffer, mais son manche est souvent en bois ou en plastique dur pour ne pas brûler la main.' },
      { type: 'h', text: 'Attention !' },
      { type: 'p', text: 'Tout ce qui brille n’est pas un métal : le verre et certains plastiques brillent aussi. Tous les métaux ne sont pas attirés par un aimant. Ne fais jamais d’expérience avec les prises de la maison : l’électricité peut tuer. On utilise seulement une petite pile, avec un adulte.' },
      { type: 'rule', text: 'Je retiens : un métal brille, conduit la chaleur et l’électricité, et peut se déformer. Le fer rouille et il est attiré par l’aimant.' },
      { type: 'tip', text: 'Cherche cinq objets en métal dans la cuisine, avec un adulte, et demande-toi pourquoi on a choisi le métal. Bravo, jeune ingénieur !' }
    ], exercises: [
      { id: 'q1', type: 'qcm', prompt: 'Quel objet est en métal ?', choices: [
          'une gomme',
          'un clou',
          'une feuille de papier'
        ], answer: 1, explanation: 'Le clou est en fer ou en acier. La gomme et le papier ne sont pas des métaux.' },
      { id: 'q2', type: 'qcm', prompt: 'Pourquoi les fils électriques contiennent-ils souvent du cuivre ?', choices: [
          'parce qu’il conduit bien l’électricité',
          'parce qu’il est mou comme la laine',
          'parce qu’il sent bon'
        ], answer: 0, explanation: 'Le cuivre est un très bon conducteur. Autour, une gaine en plastique nous protège.' },
      { id: 'q3', type: 'text', prompt: 'Quelle matière brun-rouge se forme sur le fer avec l’air et l’eau ?', accept: [
          'rouille',
          'la rouille',
          'de la rouille'
        ], explanation: 'La rouille abîme le fer. La peinture aide à le protéger.' },
      { id: 'q4', type: 'tf', prompt: 'Vrai ou faux ? Un aimant attire l’aluminium.', answer: false, explanation: 'Faux. L’aimant attire le fer, mais pas l’aluminium ni le cuivre.' },
      { id: 'q5', type: 'qcm', prompt: 'Pourquoi le manche d’une casserole est-il souvent en bois ou en plastique dur ?', choices: [
          'pour qu’elle brille',
          'pour l’attirer avec un aimant',
          'pour ne pas se brûler la main'
        ], answer: 2, explanation: 'Le bois et le plastique conduisent mal la chaleur. Le manche reste moins chaud que la casserole.' },
      { id: 'q6', type: 'tf', prompt: 'Vrai ou faux ? On peut étirer le cuivre pour faire des fils.', answer: true, explanation: 'Vrai. On peut déformer beaucoup de métaux sans les casser.' },
      { id: 'q7', type: 'qcm', prompt: 'Quel métal est léger et ne rouille pas ?', choices: [
          'le fer',
          'l’aluminium',
          'le bois'
        ], answer: 1, explanation: 'L’aluminium sert à faire des canettes et des cadres de fenêtres. Le bois n’est pas un métal.' },
      { id: 'q8', type: 'text', prompt: 'Complète : un métal laisse passer la chaleur, on dit qu’il … la chaleur.', accept: [
          'conduit',
          'conduit bien',
          'il conduit'
        ], explanation: 'Une matière qui laisse bien passer la chaleur est un conducteur.' },
      { id: 'q9', type: 'open', prompt: 'Tu as un objet brillant. Comment vérifier s’il contient du fer ? Et s’il n’est pas attiré, peut-on dire que ce n’est pas un métal ?', modelAnswer: 'J’approche un aimant. Si l’objet est attiré, il contient sûrement du fer. S’il n’est pas attiré, il peut quand même être en métal, par exemple en aluminium ou en cuivre.', explanation: 'L’aimant aide à reconnaître le fer, mais il n’attire pas tous les métaux. Il faut alors observer d’autres propriétés.' }
    ] }
];
