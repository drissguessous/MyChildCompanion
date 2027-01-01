import type { Exam } from '../types';

export const GEN_X_5AP4AP_CONTROLES: Exam[] = [
  {
    id: 'EX-5AP-math-2', levelId: '5AP', subjectId: 'math', title: 'Contrôle de synthèse — Mathématiques, 5e année', lang: 'fr', durationMin: 45, kind: 'controle', instructions: 'Respire et lis chaque question jusqu’au bout. Commence par ce que tu sais faire, puis reviens au reste. Garde cinq minutes pour te relire. Une feuille de brouillon t’aidera pour les opérations.',
    sections: [
      { title: 'Nombres et calcul (4 points)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'Écris en chiffres : trois millions quarante-cinq mille deux cent six.', answer: 3045206, explanation: '3 millions, 045 mille, 206 unités : 3 045 206. On n’oublie pas le zéro des centaines de mille.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'Quel est le plus petit multiple commun non nul de 12 et 18 ?', choices: ['6', '216', '36', '72'], answer: 2, explanation: 'Multiples de 12 : 12, 24, 36… Multiples de 18 : 18, 36… Le premier nombre commun est 36. Le nombre 6 est un diviseur commun, pas un multiple.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'Calcule : 45,6 + 7,85', answer: 53.45, explanation: 'On aligne les virgules et on écrit 45,60 + 7,85 = 53,45.' },
        { id: 'a4', type: 'number', points: 0.5, prompt: 'Calcule : 3,6 × 2,5', answer: 9, explanation: '36 × 25 = 900. Il y a deux chiffres après la virgule en tout, donc 3,6 × 2,5 = 9,00 = 9.' },
        { id: 'a5', type: 'number', points: 0.5, prompt: 'Calcule le quotient : 1 258 ÷ 17', answer: 74, explanation: '17 × 70 = 1 190 ; il reste 68 et 17 × 4 = 68. Le quotient est 70 + 4 = 74.' },
        { id: 'a6', type: 'qcm', points: 0.5, prompt: 'Combien font 2/3 + 1/4 ?', choices: ['3/7', '11/12', '3/12', '2/12'], answer: 1, explanation: 'On choisit le dénominateur commun 12 : 2/3 = 8/12 et 1/4 = 3/12. Donc 8/12 + 3/12 = 11/12.' },
        { id: 'a7', type: 'qcm', points: 0.5, prompt: 'Quelle liste est rangée du plus petit au plus grand ?', choices: ['3,4 ; 3,04 ; 3,45', '3,45 ; 3,4 ; 3,04', '3,04 ; 3,45 ; 3,4', '3,04 ; 3,4 ; 3,45'], answer: 3, explanation: 'On écrit les nombres avec deux chiffres après la virgule : 3,04 ; 3,40 ; 3,45. L’ordre est donc 3,04 < 3,4 < 3,45.' },
        { id: 'a8', type: 'tf', points: 0.5, prompt: 'Vrai ou faux : 5² = 10.', answer: false, explanation: 'Faux. 5² se lit « 5 au carré » et veut dire 5 × 5 = 25.' },
      ] },
      { title: 'Géométrie et mesures (3 points)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'Un triangle rectangle a un angle de 35°. Combien mesure son troisième angle ?', answer: 55, unit: '°', explanation: 'La somme des angles d’un triangle est 180°. 180 − 90 − 35 = 55. L’angle mesure 55°.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'Un parallélogramme a une base de 12 cm et une hauteur de 7,5 cm. Calcule son aire.', answer: 90, unit: 'cm²', explanation: 'Aire = base × hauteur = 12 × 7,5 = 90 cm².' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'Un cercle a un diamètre de 10 cm. Calcule son périmètre (prends π = 3,14).', answer: 31.4, unit: 'cm', explanation: 'Périmètre = diamètre × π = 10 × 3,14 = 31,4 cm.' },
        { id: 'b4', type: 'number', points: 0.5, prompt: 'Combien de minutes font 2 h 45 min + 1 h 30 min ?', answer: 255, unit: 'min', explanation: '2 h 45 min = 165 min et 1 h 30 min = 90 min. 165 + 90 = 255 min, c’est-à-dire 4 h 15 min.' },
        { id: 'b5', type: 'open', points: 1, prompt: 'Une boîte a la forme d’un prisme droit. Sa base est un rectangle de 8 cm sur 5 cm et sa hauteur est de 10 cm. Calcule son aire latérale, puis son aire totale.', modelAnswer: 'Périmètre de la base : (8 + 5) × 2 = 26 cm. Aire latérale : 26 × 10 = 260 cm². Aire d’une base : 8 × 5 = 40 cm². Aire totale : 260 + 2 × 40 = 340 cm².', explanation: 'Barème : aire latérale 0,5 (méthode et résultat) ; aire totale 0,5, en pensant à compter les deux bases.' },
      ] },
      { title: 'Problèmes (3 points)', questions: [
        { id: 'c1', type: 'number', points: 1, prompt: 'Un autocar parcourt les 210 km qui séparent deux villes en 3 heures. Quelle est sa vitesse moyenne ?', answer: 70, unit: 'km/h', explanation: 'Vitesse moyenne = distance ÷ durée = 210 ÷ 3 = 70 km/h.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'À Berkane, Touda achète 3 cahiers à 12,50 DH l’un et un cartable affiché à 180 DH. Le marchand lui accorde une remise de 20 % sur le cartable. Elle paie avec un billet de 200 DH. Combien le marchand lui rend-il ? Écris toutes les étapes.', modelAnswer: 'Prix des cahiers : 3 × 12,50 = 37,50 DH. Remise : 180 × 20 ÷ 100 = 36 DH. Prix du cartable : 180 − 36 = 144 DH. Dépense totale : 37,50 + 144 = 181,50 DH. Monnaie rendue : 200 − 181,50 = 18,50 DH.', explanation: 'Barème : prix des cahiers 0,5 ; prix du cartable après la remise 0,75 ; dépense totale 0,25 ; monnaie rendue 0,25 ; phrase réponse avec l’unité 0,25.' },
      ] },
    ],
  },
  {
    id: 'EX-5AP-math-3', levelId: '5AP', subjectId: 'math', title: 'مراقبة تركيبية — الرياضيات، المستوى الخامس', lang: 'ar', durationMin: 45, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة. استعن بورقة للتسويد لإنجاز العمليات.',
    sections: [
      { title: 'الأعداد والحساب (4 نقط)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'اكتب بالأرقام: مليونان وستون ألفا وثلاثمئة وأربعة.', answer: 2060304, explanation: '2 مليون، و060 ألف، و304 وحدات: 2 060 304. لا ننسى الصفر في منزلة مئات الآلاف.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'ما المضاعف المشترك الأصغر غير المنعدم للعددين 8 و12؟', choices: ['24', '4', '96', '48'], answer: 0, explanation: 'مضاعفات 8 هي 8، 16، 24… ومضاعفات 12 هي 12، 24… أول مضاعف مشترك هو 24. أما 4 فهو قاسم مشترك.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'احسب: 63,4 − 8,75', answer: 54.65, explanation: 'نضع الفاصلة تحت الفاصلة ونكتب 63,40 − 8,75 = 54,65.' },
        { id: 'a4', type: 'number', points: 0.5, prompt: 'احسب: 4,5 × 1,2', answer: 5.4, explanation: '45 × 12 = 540، وفي العاملين رقمان بعد الفاصلة، إذن 4,5 × 1,2 = 5,40 = 5,4.' },
        { id: 'a5', type: 'number', points: 0.5, prompt: 'احسب الخارج: 1 104 ÷ 23', answer: 48, explanation: '23 × 40 = 920، والباقي 184، و23 × 8 = 184. الخارج هو 40 + 8 = 48.' },
        { id: 'a6', type: 'qcm', points: 0.5, prompt: 'كم يساوي 3/4 − 1/6؟', choices: ['2/2', '2/12', '4/10', '7/12'], answer: 3, explanation: 'نوحد المقامين: 3/4 = 9/12 و1/6 = 2/12. إذن 9/12 − 2/12 = 7/12.' },
        { id: 'a7', type: 'qcm', points: 0.5, prompt: 'أي لائحة مرتبة من الأصغر إلى الأكبر؟', choices: ['5,2 ؛ 5,19 ؛ 5,02', '5,02 ؛ 5,19 ؛ 5,2', '5,02 ؛ 5,2 ؛ 5,19', '5,19 ؛ 5,02 ؛ 5,2'], answer: 1, explanation: 'نكتب كل عدد برقمين بعد الفاصلة: 5,02 ثم 5,19 ثم 5,20. إذن 5,02 < 5,19 < 5,2.' },
        { id: 'a8', type: 'tf', points: 0.5, prompt: 'صحيح أم خطأ: مكعب العدد 2 هو 8.', answer: true, explanation: 'صحيح: مكعب العدد 2 هو 2 × 2 × 2 = 8.' },
      ] },
      { title: 'الهندسة والقياس (3 نقط)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'في مثلث زاويتان قياسهما 70° و60°. ما قياس الزاوية الثالثة؟', answer: 50, unit: '°', explanation: 'مجموع قياسات زوايا المثلث 180°. إذن 180 − 70 − 60 = 50، أي 50°.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'مثلث قاعدته 14 cm وارتفاعه 9 cm. احسب مساحته.', answer: 63, unit: 'cm²', explanation: 'المساحة = القاعدة × الارتفاع ÷ 2 = 14 × 9 ÷ 2 = 126 ÷ 2 = 63 cm².' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'قرص شعاعه 10 cm. احسب مساحته (خذ π = 3,14).', answer: 314, unit: 'cm²', explanation: 'المساحة = الشعاع × الشعاع × π = 10 × 10 × 3,14 = 314 cm².' },
        { id: 'b4', type: 'number', points: 0.5, prompt: 'كم دقيقة في 3 h 20 min − 1 h 35 min؟', answer: 105, unit: 'min', explanation: '3 h 20 min = 200 min و1 h 35 min = 95 min. إذن 200 − 95 = 105 min، أي 1 h 45 min.' },
        { id: 'b5', type: 'open', points: 1, prompt: 'علبة على شكل موشور قائم، قاعدتها مستطيل طوله 9 cm وعرضه 4 cm، وارتفاعها 10 cm. احسب مساحتها الجانبية ثم مساحتها الكلية.', modelAnswer: 'محيط القاعدة: (9 + 4) × 2 = 26 cm. المساحة الجانبية: 26 × 10 = 260 cm². مساحة القاعدة: 9 × 4 = 36 cm². المساحة الكلية: 260 + 2 × 36 = 332 cm².', explanation: 'سلم التنقيط: المساحة الجانبية 0,5؛ المساحة الكلية 0,5 مع احتساب القاعدتين معا.' },
      ] },
      { title: 'المسائل (3 نقط)', questions: [
        { id: 'c1', type: 'number', points: 1, prompt: 'قطعت شاحنة 240 km في 4 ساعات. ما سرعتها المتوسطة؟', answer: 60, unit: 'km/h', explanation: 'السرعة المتوسطة = المسافة ÷ المدة = 240 ÷ 4 = 60 km/h.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'في الراشيدية، اشترى بلعيد 4 kg من التمر بثمن 32,50 درهما للكيلوغرام الواحد، واشترى جلبابا ثمنه 200 درهم بتخفيض قدره 15 %. أدى للبائع 400 درهم. كم سيرد له البائع؟ اكتب كل المراحل.', modelAnswer: 'ثمن التمر: 4 × 32,50 = 130 درهما. قيمة التخفيض: 200 × 15 ÷ 100 = 30 درهما. ثمن الجلباب: 200 − 30 = 170 درهما. مجموع المصاريف: 130 + 170 = 300 درهم. سيرد له البائع: 400 − 300 = 100 درهم.', explanation: 'سلم التنقيط: ثمن التمر 0,5؛ ثمن الجلباب بعد التخفيض 0,75؛ المجموع 0,25؛ المبلغ المردود 0,25؛ جملة الجواب مع الوحدة 0,25.' },
      ] },
    ],
  },
  {
    id: 'EX-5AP-francais-2', levelId: '5AP', subjectId: 'francais', title: 'Contrôle de synthèse — Français, 5e année', lang: 'fr', durationMin: 45, kind: 'controle', instructions: 'Respire et lis chaque question jusqu’au bout. Commence par ce que tu sais faire, puis reviens au reste. Garde cinq minutes pour te relire. Lis le texte deux fois avant de commencer.',
    sections: [
      { title: 'Compréhension de l’écrit (4 points)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'Lis le texte, puis réponds aux questions.\n\n« Chaque été, Tiziri attend avec impatience le retour de son oncle Massine, qui travaille à Bruxelles. Cette année, il est arrivé à Tiznit avec un grand carton mystérieux.\n— Qu’est-ce que c’est ? a demandé Tiziri.\n— C’est un télescope, a répondu son oncle. Ce soir, nous regarderons la Lune !\nAprès le dîner, toute la famille est montée sur la terrasse. Le ciel était clair et les étoiles brillaient. Tiziri a collé son œil au télescope : elle a vu des montagnes et de grands trous ronds.\n— Ce sont des cratères, a expliqué l’oncle Massine. Des roches venues de l’espace les ont creusés il y a très longtemps.\nDepuis cette nuit-là, Tiziri note ses observations dans un petit cahier bleu. Plus tard, elle sera astronome. »\n\nOù l’oncle Massine travaille-t-il ?', choices: ['À Tiznit', 'À Bruxelles', 'À Casablanca'], answer: 1, explanation: 'La première phrase dit : « son oncle Massine, qui travaille à Bruxelles ». Il revient à Tiznit en été.' },
        { id: 'a2', type: 'text', points: 0.5, prompt: 'Quel objet se trouve dans le grand carton ?', accept: ['télescope', 'un télescope', 'le télescope', 'c’est un télescope', 'c\'est un télescope'], explanation: 'L’oncle répond : « C’est un télescope ». Cet instrument sert à observer le ciel.' },
        { id: 'a3', type: 'tf', points: 0.5, prompt: 'Vrai ou faux : la famille observe la Lune depuis la plage.', answer: false, explanation: 'Faux. « Toute la famille est montée sur la terrasse. »' },
        { id: 'a4', type: 'qcm', points: 0.5, prompt: 'Selon l’oncle, qu’est-ce qui a creusé les cratères ?', choices: ['Des roches venues de l’espace', 'La pluie et le vent', 'Des astronautes'], answer: 0, explanation: 'Il explique : « Des roches venues de l’espace les ont creusés il y a très longtemps. »' },
        { id: 'a5', type: 'open', points: 1, prompt: 'Pourquoi peut-on dire que cette soirée a changé la vie de Tiziri ? Réponds avec deux éléments du texte.', modelAnswer: 'Cette soirée a fait naître une passion chez Tiziri : depuis, elle note ses observations dans un petit cahier bleu, et elle veut devenir astronome.', explanation: 'Barème : le cahier d’observations 0,5 ; le métier d’astronome 0,5. On accepte toute formulation claire.' },
        { id: 'a6', type: 'qcm', points: 1, prompt: 'Que veut dire « avec impatience » dans la première phrase ?', choices: ['Avec peur', 'Sans y penser', 'Avec l’envie que cela arrive vite'], answer: 2, explanation: 'Tiziri est pressée de revoir son oncle : elle voudrait que l’été arrive vite. Le préfixe « im- » indique le contraire de « patience ».' },
      ] },
      { title: 'Langue (3 points)', questions: [
        { id: 'b1', type: 'text', points: 0.5, prompt: 'Complète avec le verbe « regarder » au futur simple : « Demain, nous … les étoiles. »', accept: ['regarderons', 'nous regarderons'], explanation: 'Au futur simple, on garde l’infinitif « regarder » et on ajoute -ons : nous regarderons.' },
        { id: 'b2', type: 'text', points: 0.5, prompt: 'Mets le verbe entre parenthèses au passé composé : « Ma sœur (aller) à la bibliothèque. » Écris seulement le verbe.', accept: ['est allée', 'ma sœur est allée', 'ma soeur est allée'], explanation: '« Aller » se conjugue avec « être », donc le participe passé s’accorde avec « ma sœur » (féminin singulier) : est allée. Vérifie bien le « e » final.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'Dans « Tiziri note ses observations », quelle est la fonction de « ses observations » ?', choices: ['Sujet', 'COD', 'COI'], answer: 1, explanation: 'Tiziri note quoi ? Ses observations. Le complément est relié directement au verbe : c’est un COD.' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'Quel est le pluriel correct ?', choices: ['des journals', 'des journaux', 'des journales'], answer: 1, explanation: 'La plupart des noms en « al » font leur pluriel en « aux » : un journal, des journaux.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'Complète : « Les élèves rangent … cahiers. »', choices: ['leur', 'leurs', 'leures'], answer: 1, explanation: 'Il y a plusieurs cahiers, donc le déterminant possessif prend un s : leurs cahiers.' },
        { id: 'b6', type: 'text', points: 0.5, prompt: 'Mets la phrase à la forme négative : « Le ciel est clair. »', accept: ['Le ciel n’est pas clair', 'Le ciel n\'est pas clair'], explanation: 'On encadre le verbe avec « n’… pas », car « est » commence par une voyelle : Le ciel n’est pas clair.' },
      ] },
      { title: 'Production écrite (3 points)', questions: [
        { id: 'c1', type: 'open', points: 3, prompt: 'Un membre de ta famille ou un ami t’a offert un objet qui t’a fait plaisir. Raconte en 6 à 8 phrases : qui t’a offert cet objet, à quoi il ressemble et ce que tu as fait avec lui.', modelAnswer: 'Pour mes onze ans, ma tante Ourida m’a offert un petit appareil photo. Il est noir et léger, avec un bouton rouge. J’ai sauté de joie et j’ai embrassé ma tante. Le lendemain, nous sommes allés au bord de la rivière. J’ai photographié un héron, des fleurs et le coucher du soleil. Le soir, j’ai montré mes photos à toute la famille. Maintenant, je prépare un bel album.', explanation: 'Barème : respect du sujet et de la longueur 1 ; ordre des idées 0,5 ; phrases correctes et verbes bien conjugués 1 ; orthographe, majuscules et ponctuation 0,5.' },
      ] },
    ],
  },
  {
    id: 'EX-5AP-arabe-2', levelId: '5AP', subjectId: 'arabe', title: 'مراقبة تركيبية — اللغة العربية، المستوى الخامس', lang: 'ar', durationMin: 45, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة. اقرأ النص مرتين قبل الإجابة.',
    sections: [
      { title: 'القراءة والفهم (4 نقط)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'اقرأ النص ثم أجب عن الأسئلة.\n\n«في صباح يوم مشمس، خرج تلاميذ القسم الخامس بمدرسة قرية قرب أزيلال في رحلة إلى الغابة. كان الحارس الغابوي السيد موحى ينتظرهم مبتسما عند المدخل.\nسار التلاميذ بين أشجار الأرز الشامخة، فلاحظت باتول أن بعض الأشجار مقطوعة، وأن قنينات بلاستيكية مرمية قرب العين. سألت الحارس بحزن: «من فعل هذا؟». أجابها: «بعض الزوار لا يدركون أن الغابة بيت للحيوانات ومصدر للهواء النقي».\nاقترح حمو على أصدقائه تنظيف المكان، فوضعوا القفازات وجمعوا النفايات في أكياس كبيرة. وقبل العودة، غرس كل تلميذ شجيرة صغيرة وكتب اسمه على لوحة بجانبها.\nشكرهم الحارس قائلا: «لقد تركتم الغابة أجمل مما وجدتموها». فرجع التلاميذ إلى القرية فرحين، وقرروا أن يزوروا شجيراتهم كل شهر.»\n\nما الفكرة العامة للنص؟', choices: ['رحلة لجمع الحطب من الغابة', 'رحلة مدرسية تنتهي بالعناية بالغابة', 'حكاية عن حيوانات الغابة'], answer: 1, explanation: 'خرج التلاميذ في رحلة إلى الغابة، ثم نظفوها وغرسوا فيها شجيرات، فالنص يدور حول العناية بالغابة.' },
        { id: 'a2', type: 'tf', points: 0.5, prompt: 'حسب النص: كان السيد موحى معلم القسم الخامس.', answer: false, explanation: 'خطأ، فالسيد موحى هو الحارس الغابوي الذي انتظر التلاميذ عند المدخل.' },
        { id: 'a3', type: 'qcm', points: 0.5, prompt: 'من اقترح تنظيف المكان؟', choices: ['باتول', 'الحارس', 'حمو'], answer: 2, explanation: 'جاء في الفقرة الثالثة: «اقترح حمو على أصدقائه تنظيف المكان».' },
        { id: 'a4', type: 'text', points: 0.5, prompt: 'استخرج من الفقرة الثانية صفة لأشجار الأرز بمعنى «العالية».', accept: ['الشامخة', 'شامخة'], explanation: 'ورد في النص: «أشجار الأرز الشامخة»، والشامخة هي العالية المرتفعة.' },
        { id: 'a5', type: 'qcm', points: 1, prompt: 'لماذا سألت باتول الحارس بحزن؟', choices: ['لأنها ضاعت في الغابة', 'لأن الرحلة انتهت بسرعة', 'لأنها لم تر أي حيوان', 'لأنها رأت أشجارا مقطوعة وقنينات مرمية'], answer: 3, explanation: 'لاحظت باتول أن بعض الأشجار مقطوعة وأن قنينات بلاستيكية مرمية قرب العين، فأحزنها ذلك.' },
        { id: 'a6', type: 'open', points: 1, prompt: 'اشرح قول الحارس: «لقد تركتم الغابة أجمل مما وجدتموها»، واذكر سلوكا تحافظ به أنت على الغابة.', modelAnswer: 'يقصد الحارس أن التلاميذ جمعوا النفايات وغرسوا الشجيرات، فصارت الغابة أنظف وأجمل. وأنا أحافظ على الغابة بحمل نفاياتي معي وعدم إشعال النار فيها.', explanation: 'سلم التنقيط: شرح القول 0,5؛ ذكر سلوك مناسب 0,5.' },
      ] },
      { title: 'الدرس اللغوي (3 نقط)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'ما إعراب كلمة «فَرِحِينَ» في الجملة: «رَجَعَ التَّلامِيذُ فَرِحِينَ»؟', choices: ['نعت مرفوع بالواو', 'حال منصوبة بالياء', 'مفعول به منصوب بالفتحة'], answer: 1, explanation: 'تبين «فرحين» حالة التلاميذ عند رجوعهم (كيف رجعوا؟)، فهي حال منصوبة وعلامة نصبها الياء لأنها جمع مذكر سالم.' },
        { id: 'b2', type: 'text', points: 0.5, prompt: 'حوِّل إلى المبني للمجهول: «غَرَسَ التِّلْمِيذُ شَجَرَةً». اكتب الجملة الجديدة.', accept: ['غُرِسَتْ شَجَرَةٌ', 'غرست شجرة', 'غرست الشجرة'], explanation: 'نحذف الفاعل ونضم أول الفعل ونكسر ما قبل آخره: غُرِسَتْ شَجَرَةٌ. صارت «شجرة» نائب فاعل مرفوعا، وأُنِّث الفعل لأنها مؤنثة.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'ما نوع كلمة «احْتِرَامًا» في الجملة: «وَقَفَ التِّلْمِيذُ احْتِرَامًا لِلْعَلَمِ»؟', choices: ['مفعول لأجله', 'مفعول مطلق', 'تمييز'], answer: 0, explanation: 'تبين الكلمة سبب الوقوف (لماذا وقف؟)، فهي مفعول لأجله منصوب.' },
        { id: 'b4', type: 'text', points: 0.5, prompt: 'هات اسم الفاعل من الفعل «كَتَبَ».', accept: ['كاتب', 'كَاتِبٌ', 'الكاتب'], explanation: 'يصاغ اسم الفاعل من الفعل الثلاثي على وزن «فَاعِل»: كَتَبَ ← كَاتِب.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'أدخل «كَانَ» على الجملة «الْجَوُّ جَمِيلٌ»:', choices: ['كَانَ الْجَوَّ جَمِيلٌ', 'كَانَ الْجَوَّ جَمِيلًا', 'كَانَ الْجَوُّ جَمِيلًا'], answer: 2, explanation: 'ترفع كان المبتدأ ويسمى اسمها، وتنصب الخبر ويسمى خبرها: كَانَ الْجَوُّ جَمِيلًا.' },
        { id: 'b6', type: 'qcm', points: 0.5, prompt: 'اختر الكتابة الصحيحة للهمزة:', choices: ['سُئَال', 'سُؤَال', 'سُأَال'], answer: 1, explanation: 'الهمزة مفتوحة وما قبلها مضموم، والضمة أقوى من الفتحة، فتكتب على الواو: سُؤَال.' },
      ] },
      { title: 'التعبير الكتابي (3 نقط)', questions: [
        { id: 'c1', type: 'open', points: 3, prompt: 'شاركت مع زملائك في رحلة أو في نشاط لحماية البيئة. احك ما وقع في فقرة من 6 إلى 8 أسطر، مع ذكر الزمان والمكان والأحداث وشعورك في النهاية.', modelAnswer: 'في يوم الأحد الماضي، اتفقت مع زملائي على تنظيف شاطئ مدينتنا. وصلنا في الصباح الباكر ومعنا أكياس وقفازات. انقسمنا إلى مجموعات، فجمعت مجموعتي الأوراق والقنينات، وجمعت مجموعة أخرى بقايا الشباك. ثم علقنا لوحة كتبنا عليها: «شاطئنا مرآتنا». وعند الظهر صار الرمل نظيفا لامعا، فصفق لنا المصطافون. رجعت إلى البيت متعبا، لكني كنت سعيدا وفخورا بما أنجزناه معا.', explanation: 'سلم التنقيط: احترام الموضوع وعناصر الحكي (الزمان والمكان والأحداث) 1؛ ترتيب الأفكار وأدوات الربط 0,75؛ سلامة التراكيب والإملاء 0,75؛ التعبير عن الشعور ووضوح الخط 0,5.' },
      ] },
    ],
  },
  {
    id: 'EX-5AP-islamique-2', levelId: '5AP', subjectId: 'islamique', title: 'مراقبة تركيبية — التربية الإسلامية، المستوى الخامس', lang: 'ar', durationMin: 35, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة.',
    sections: [
      { title: 'التزكية: القرآن الكريم والعقيدة (4 نقط)', questions: [
        { id: 'a1', type: 'text', points: 1, prompt: 'أتمم قول الله تعالى من سورة العلق: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي …». (كلمة واحدة)', accept: ['خلق', 'خَلَقَ'], explanation: 'قال تعالى: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ». وهي من أول ما نزل من القرآن الكريم.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'ما معنى «وَذَرُوا الْبَيْعَ» في سورة الجمعة؟', choices: ['أكثروا من البيع', 'اتركوا البيع', 'تعلموا البيع'], answer: 1, explanation: 'تأمر الآية المؤمنين عند النداء لصلاة الجمعة بالسعي إلى ذكر الله وترك البيع، فمعنى «ذروا»: اتركوا.' },
        { id: 'a3', type: 'qcm', points: 0.5, prompt: 'من هم «المطففون» الذين توعدتهم سورة المطففين؟', choices: ['الذين ينقصون حقوق الناس في الكيل والوزن', 'الذين ينامون كثيرا', 'الذين يسافرون للتجارة'], answer: 0, explanation: 'المطفف يأخذ حقه كاملا إذا اكتال من الناس، وينقصهم إذا كال لهم أو وزن لهم.' },
        { id: 'a4', type: 'tf', points: 0.5, prompt: 'الإيمان بالملائكة ركن من أركان الإيمان.', answer: true, explanation: 'صحيح: أركان الإيمان هي الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره.' },
        { id: 'a5', type: 'text', points: 0.5, prompt: 'ما اسم الملك المكلف بتبليغ الوحي إلى الرسل؟', accept: ['جبريل', 'جبريل عليه السلام'], explanation: 'جبريل عليه السلام هو الذي نزل بالوحي على الأنبياء والرسل، ومنهم سيدنا محمد صلى الله عليه وسلم.' },
        { id: 'a6', type: 'open', points: 1, prompt: 'ما أثر الإيمان بالبعث والجزاء في سلوكك اليومي؟ اذكر أثرين.', modelAnswer: 'أومن بأن الله سيبعثنا بعد الموت ويجازينا على أعمالنا، لذلك أحرص على فعل الخير كمساعدة الناس والمحافظة على الصلاة، وأبتعد عن الكذب والظلم.', explanation: 'سلم التنقيط: نصف نقطة لكل أثر مناسب ومصوغ بوضوح.' },
      ] },
      { title: 'الاقتداء والاستجابة (3 نقط)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'أين كان الرسول صلى الله عليه وسلم عندما نزل عليه الوحي أول مرة؟', choices: ['في غار ثور', 'في غار حراء', 'في المدينة المنورة'], answer: 1, explanation: 'كان صلى الله عليه وسلم يتعبد في غار حراء قرب مكة فنزل عليه جبريل بأول الوحي. أما غار ثور فاختبأ فيه أثناء الهجرة.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'من هو أول من أسلم من الصبيان؟', choices: ['علي بن أبي طالب', 'بلال بن رباح', 'عثمان بن عفان'], answer: 0, explanation: 'أسلم علي بن أبي طالب كرم الله وجهه وهو صبي يعيش في بيت النبي صلى الله عليه وسلم.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'كم ركعة في صلاة الوتر في المذهب المالكي؟', choices: ['ثلاث ركعات بتسليم واحد', 'أربع ركعات', 'ركعة واحدة بعد الشفع'], answer: 2, explanation: 'يصلي المسلم ركعتي الشفع ويسلم، ثم يصلي الوتر ركعة واحدة.' },
        { id: 'b4', type: 'tf', points: 0.5, prompt: 'تحية المسجد ركعتان يصليهما المسلم إذا دخل المسجد قبل أن يجلس.', answer: true, explanation: 'صحيح: هي ركعتان يصليهما من دخل المسجد على وضوء قبل جلوسه، في غير أوقات النهي.' },
        { id: 'b5', type: 'open', points: 1, prompt: 'كيف ساندت خديجة رضي الله عنها الرسول صلى الله عليه وسلم في بداية الوحي؟', modelAnswer: 'طمأنته وخففت عنه عندما عاد إليها من غار حراء خائفا، وذكرته بأخلاقه الكريمة، وصدقته وآمنت به، وأخذته إلى ورقة بن نوفل، وأعانته بمالها.', explanation: 'سلم التنقيط: نصف نقطة لكل مظهر من مظاهر المساندة، ويكفي مظهران.' },
      ] },
      { title: 'القسط والحكمة (3 نقط)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'أخفى بائع عيب سلعته تحت السلعة الجيدة، فنهاه الرسول صلى الله عليه وسلم عن ذلك. ما العبرة من هذه القصة؟', choices: ['إظهار عيب السلعة وتجنب الغش', 'رفع الأثمان', 'الاكتفاء ببيع الطعام'], answer: 0, explanation: 'نهى الرسول صلى الله عليه وسلم البائع عن إخفاء العيب عن الناس، لأن الغش ليس من أخلاق المؤمنين.' },
        { id: 'c2', type: 'tf', points: 0.5, prompt: 'استغفر يونس عليه السلام ربه وهو في بطن الحوت فنجاه الله.', answer: true, explanation: 'صحيح: اعترف بخطئه وسبح الله واستغفره، فاستجاب الله له ونجاه من الغم.' },
        { id: 'c3', type: 'open', points: 2, prompt: 'كسر شعيب زجاج نافذة القسم دون قصد وخاف أن يخبر المعلم، واتُّهم زميله بذلك. ماذا تنصحه أن يفعل؟ علل جوابك بما تعلمته من دروس التربية الإسلامية.', modelAnswer: 'أنصح شعيبا أن يعترف بخطئه ويعتذر للمعلم ولزميله، ويساهم في إصلاح النافذة. فالاعتراف بالخطأ خلق كريم، ولا يجوز أن يُظلم زميله بسببه. وقد اعترف يونس عليه السلام بخطئه واستغفر ربه فنجاه الله، وديننا ينهانا عن التمادي في الخطأ.', explanation: 'سلم التنقيط: النصح بالاعتراف 0,5؛ الاعتذار أو إصلاح الضرر 0,5؛ تعليل مناسب من الدروس (قصة يونس أو الصدق أو رفع الظلم) 1.' },
      ] },
    ],
  },
  {
    id: 'EX-5AP-eveil-2', levelId: '5AP', subjectId: 'eveil', title: 'مراقبة تركيبية — النشاط العلمي، المستوى الخامس', lang: 'ar', durationMin: 40, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة.',
    sections: [
      { title: 'صحة الإنسان والكائنات الحية (4 نقط)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'ما الترتيب الصحيح لمسار الغذاء في الأنبوب الهضمي؟', choices: ['الفم، المعدة، المريء، الأمعاء', 'الفم، المريء، المعدة، الأمعاء الدقيقة، الأمعاء الغليظة', 'المريء، الفم، الأمعاء، المعدة'], answer: 1, explanation: 'يمضغ الغذاء في الفم، ثم يمر عبر المريء إلى المعدة، فالأمعاء الدقيقة حيث يمتص معظم المغذيات، ثم الأمعاء الغليظة.' },
        { id: 'a2', type: 'text', points: 0.5, prompt: 'ما العضو الذي يضخ الدم إلى جميع أنحاء الجسم؟', accept: ['القلب', 'قلب'], explanation: 'القلب عضلة تنقبض باستمرار فتدفع الدم في الأوعية الدموية.' },
        { id: 'a3', type: 'qcm', points: 0.5, prompt: 'ما الغاز الذي يأخذه الدم من الرئتين؟', choices: ['ثنائي أوكسيد الكربون', 'بخار الماء', 'الأوكسجين'], answer: 2, explanation: 'ينتقل الأوكسجين من الرئتين إلى الدم، بينما ينتقل ثنائي أوكسيد الكربون من الدم إلى الرئتين ليطرح مع الزفير.' },
        { id: 'a4', type: 'tf', points: 0.5, prompt: 'دودة الأرض تساعد على تهوية التربة.', answer: true, explanation: 'صحيح: تحفر دودة الأرض أنفاقا يدخل منها الهواء والماء، وتساهم في تحليل البقايا النباتية.' },
        { id: 'a5', type: 'qcm', points: 0.5, prompt: 'أي مجموعة تضم حيوانات ولودة فقط؟', choices: ['القطة والبقرة والأرنب', 'الدجاجة والسمكة والبقرة', 'السلحفاة والحمامة والأرنب'], answer: 0, explanation: 'تنمو صغار القطة والبقرة والأرنب داخل رحم الأم. أما الدجاجة والسلحفاة والحمامة فهي بيوضة.' },
        { id: 'a6', type: 'open', points: 1.5, prompt: 'ما الفرق بين التكاثر الجنسي والتكاثر اللاجنسي عند النباتات؟ أعط مثالا لكل واحد منهما.', modelAnswer: 'يحدث التكاثر الجنسي بواسطة الأزهار: بعد التأبير والإخصاب تتكون البذور التي تعطي نباتات جديدة، مثل الفول. أما التكاثر اللاجنسي فيحدث دون بذور، انطلاقا من جزء من النبتة، مثل غرس قطعة من درنة البطاطس أو فسيلة من نخلة التمر.', explanation: 'سلم التنقيط: تعريف كل نوع 0,5؛ مثال صحيح لكل نوع 0,25.' },
      ] },
      { title: 'المادة والطاقة والحركة (3,5 نقط)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'وضعنا 50 g من الثلج في علبة مغلقة حتى انصهر كله. ما كتلة الماء السائل المحصل عليه؟', answer: 50, unit: 'g', explanation: 'لا تتغير كتلة المادة عند تغير حالتها الفيزيائية، فنحصل على 50 g من الماء السائل.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'أذبنا 15 g من السكر في 200 g من الماء. ما كتلة المحلول؟', answer: 215, unit: 'g', explanation: 'تنحفظ الكتلة عند الذوبان: 200 + 15 = 215 g.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'كيف نسترجع الملح من الماء المالح؟', choices: ['بالترشيح', 'بالتبخير', 'باستعمال المغناطيس'], answer: 1, explanation: 'الماء المالح خليط متجانس، فلا يحجز الترشيح الملح الذائب. عند تبخر الماء يبقى الملح في الإناء.' },
        { id: 'b4', type: 'tf', points: 0.5, prompt: 'يتجاذب القطبان المتشابهان لمغناطيسين.', answer: false, explanation: 'خطأ: القطبان المتشابهان (شمالي وشمالي) يتنافران، والقطبان المختلفان يتجاذبان.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'أي هذه المصادر مصدر طاقة متجددة؟', choices: ['الفحم', 'البترول', 'الرياح'], answer: 2, explanation: 'الرياح لا تنفد بالاستعمال فهي متجددة، مثل الشمس. أما الفحم والبترول فمخزونهما محدود.' },
        { id: 'b6', type: 'open', points: 1, prompt: 'لدينا خليط من الرمل وبرادة الحديد والملح. اقترح مراحل لفصل مكوناته الثلاثة.', modelAnswer: 'أولا نمرر مغناطيسا فوق الخليط فيجذب برادة الحديد. ثانيا نضيف الماء ونحرك فيذوب الملح، ثم نرشح فيبقى الرمل في ورق الترشيح. ثالثا نبخر الماء المالح فنحصل على الملح.', explanation: 'سلم التنقيط: استعمال المغناطيس 0,25؛ الإذابة والترشيح 0,5؛ التبخير 0,25.' },
      ] },
      { title: 'الأرض ومواردها (2,5 نقط)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'ما الغاز الأكثر وفرة في الهواء؟', choices: ['الأوكسجين', 'الآزوت (النيتروجين)', 'ثنائي أوكسيد الكربون'], answer: 1, explanation: 'يشكل الآزوت حوالي 78 % من الهواء، والأوكسجين حوالي 21 %.' },
        { id: 'c2', type: 'tf', points: 0.5, prompt: 'الشمس نجم، وهي المصدر الرئيسي للضوء والحرارة على الأرض.', answer: true, explanation: 'صحيح: الشمس أقرب نجم إلى الأرض، ومنها يصلنا الضوء والحرارة اللازمان للحياة.' },
        { id: 'c3', type: 'open', points: 1.5, prompt: 'تعاني عدة مناطق في المغرب من ندرة الماء. اذكر ثلاثة سلوكات تحافظ بها على الماء، وبين لماذا نحافظ عليه.', modelAnswer: 'أغلق الصنبور أثناء تنظيف أسناني، وأخبر أسرتي بكل تسرب لإصلاحه، وأسقي النباتات في المساء حتى لا يتبخر الماء بسرعة. نحافظ على الماء لأن الإنسان والحيوان والنبات لا يعيشون دونه، ولأن المياه العذبة قليلة.', explanation: 'سلم التنقيط: 0,25 لكل سلوك مناسب (0,75)؛ تعليل واضح 0,75.' },
      ] },
    ],
  },
  {
    id: 'EX-5AP-hg-2', levelId: '5AP', subjectId: 'hg', title: 'مراقبة تركيبية — الاجتماعيات، المستوى الخامس', lang: 'ar', durationMin: 40, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة.',
    sections: [
      { title: 'التاريخ (3,5 نقط)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'ما العلم الذي يدرس الماضي بالتنقيب عن البقايا المدفونة في الأرض؟', choices: ['الأركيولوجيا (علم الآثار)', 'الطبوغرافيا', 'الأرصاد الجوية'], answer: 0, explanation: 'يبحث عالم الآثار عن الأدوات والمباني والعظام القديمة ويدرسها لمعرفة حياة الناس في الماضي البعيد.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'نريد أن نعرف كيف كانت قريتنا قبل خمسين سنة. أي مصدر يعد شهادة شفوية؟', choices: ['رسالة مكتوبة قديمة', 'حديث الجدة عن طفولتها', 'قطعة نقدية'], answer: 1, explanation: 'الشهادة الشفوية يرويها شخص عاش الحدث أو سمعه. أما الرسالة فوثيقة مكتوبة والقطعة النقدية أثر مادي.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'كم سنة في القرن الواحد؟', answer: 100, unit: 'سنة', explanation: 'القرن 100 سنة، والعقد 10 سنوات.' },
        { id: 'a4', type: 'qcm', points: 0.5, prompt: 'في أي قرن تقع سنة 1956، سنة استقلال المغرب؟', choices: ['القرن التاسع عشر', 'القرن الحادي والعشرون', 'القرن العشرون'], answer: 2, explanation: 'يمتد القرن العشرون من سنة 1901 إلى سنة 2000، وسنة 1956 تقع بينهما.' },
        { id: 'a5', type: 'number', points: 0.5, prompt: 'بنيت مدرسة سنة 1974. كم كان عمرها سنة 2024؟', answer: 50, unit: 'سنة', explanation: 'نطرح السنتين: 2024 − 1974 = 50 سنة.' },
        { id: 'a6', type: 'open', points: 1, prompt: 'قارن بين وسائل المواصلات في الماضي واليوم: اذكر وسيلتين من كل فترة، وبين ما الذي تغير.', modelAnswer: 'في الماضي كان الناس يتنقلون على ظهور الدواب كالحمير والجمال وبالعربات التي تجرها الخيول. واليوم نستعمل السيارة والقطار والطائرة. أصبح السفر أسرع وأكثر راحة، وصار نقل البضائع الكثيرة أسهل.', explanation: 'سلم التنقيط: وسيلتان من الماضي 0,25؛ وسيلتان من اليوم 0,25؛ ذكر تغير واضح 0,5.' },
      ] },
      { title: 'الجغرافيا (3,5 نقط)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'ما دور المفتاح في الخريطة؟', choices: ['يبين عنوان الخريطة', 'يشرح معنى الرموز والألوان', 'يبين اتجاه الشمال'], answer: 1, explanation: 'يفسر المفتاح الرموز والألوان المستعملة. أما الشمال فيبينه سهم الاتجاه.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'على خريطة مقياسها 1 cm لكل 10 km، المسافة بين مدينتين هي 6 cm. ما المسافة الحقيقية؟', answer: 60, unit: 'km', explanation: 'كل 1 cm يمثل 10 km، إذن 6 × 10 = 60 km.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'ماذا تصل خطوط التسوية؟', choices: ['بين النقط التي لها نفس الارتفاع', 'بين المدن الكبرى', 'بين الأنهار والبحر'], answer: 0, explanation: 'يمر خط التسوية بجميع النقط التي لها الارتفاع نفسه عن سطح البحر.' },
        { id: 'b4', type: 'tf', points: 0.5, prompt: 'تدل خطوط التسوية المتقاربة على انحدار شديد.', answer: true, explanation: 'صحيح: كلما تقاربت الخطوط تغير الارتفاع في مسافة قصيرة، أي إن الانحدار شديد.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'أي هذه العناصر من مكونات المناخ؟', choices: ['عدد السكان', 'نوع الطرق', 'الحرارة والتساقطات والرياح'], answer: 2, explanation: 'يصف المناخ الحرارة والتساقطات والرياح والرطوبة خلال مدة طويلة.' },
        { id: 'b6', type: 'open', points: 1, prompt: 'اذكر نشاطين بشريين، أحدهما في وسط قروي والآخر في وسط ساحلي بالمغرب، واربط كل نشاط بما يوفره المكان.', modelAnswer: 'في الوسط القروي يمارس السكان الفلاحة لوجود تربة خصبة وماء للسقي، مثل سهل الغرب. وفي الوسط الساحلي يمارسون الصيد البحري لقربهم من المحيط، مثل مدينة الداخلة.', explanation: 'سلم التنقيط: كل نشاط مناسب 0,25؛ ربطه بما يوفره المكان 0,25.' },
      ] },
      { title: 'التربية على المواطنة (3 نقط)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'أي جملة تعبر عن واجب من واجبات التلميذ؟', choices: ['أن يتعلم في مدرسة قريبة', 'أن يعبر عن رأيه', 'أن يحافظ على تجهيزات المدرسة'], answer: 2, explanation: 'المحافظة على تجهيزات المدرسة مسؤولية يقوم بها التلميذ. أما التعلم والتعبير عن الرأي فمن حقوقه.' },
        { id: 'c2', type: 'tf', points: 0.5, prompt: 'في انتخاب مجلس القسم، يحترم الجميع النتيجة حتى إن لم يفز مرشحهم.', answer: true, explanation: 'صحيح: قبول نتيجة التصويت واحترام اختيار الأغلبية من قواعد الممارسة الديمقراطية.' },
        { id: 'c3', type: 'open', points: 2, prompt: 'يريد عيسى أن يرفع صوت التلفاز ليلا، ويريد جيرانه أن يناموا. بين العلاقة بين حق عيسى وحقوق جيرانه، واقترح حلا.', modelAnswer: 'من حق عيسى أن يستمتع بالتلفاز، ومن حق جيرانه أن يرتاحوا في الليل. يقف حق عيسى عندما يبدأ حق الآخرين، فكل حق يقابله واجب احترام حقوق الغير. الحل أن يخفض الصوت أو يستعمل السماعات، أو يشاهد برنامجه في النهار.', explanation: 'سلم التنقيط: ذكر الحقين معا 0,5؛ بيان العلاقة بين الحق والواجب 0,75؛ حل مناسب يرضي الطرفين 0,75.' },
      ] },
    ],
  },
  {
    id: 'EX-4AP-math-2', levelId: '4AP', subjectId: 'math', title: 'Contrôle de synthèse — Mathématiques, 4e année', lang: 'fr', durationMin: 45, kind: 'controle', instructions: 'Respire et lis chaque question jusqu’au bout. Commence par ce que tu sais faire, puis reviens au reste. Garde cinq minutes pour te relire. Une feuille de brouillon t’aidera pour les opérations.',
    sections: [
      { title: 'Nombres et calcul (4 points)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'Écris en chiffres : deux cent sept mille quarante-trois.', answer: 207043, explanation: '207 mille et 043 unités : 207 043. Le zéro montre qu’il n’y a pas de centaine.' },
        { id: 'a2', type: 'number', points: 0.5, prompt: 'Calcule : 45 678 + 9 564', answer: 55242, explanation: 'On aligne les unités et on pense aux retenues : 45 678 + 9 564 = 55 242.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'Calcule : 60 000 − 24 375', answer: 35625, explanation: '60 000 − 24 375 = 35 625. Vérification : 35 625 + 24 375 = 60 000.' },
        { id: 'a4', type: 'number', points: 0.5, prompt: 'Calcule : 236 × 24', answer: 5664, explanation: '236 × 4 = 944 et 236 × 20 = 4 720. 944 + 4 720 = 5 664.' },
        { id: 'a5', type: 'number', points: 0.5, prompt: 'On divise 500 par 12. Quel est le reste ?', answer: 8, explanation: '12 × 41 = 492 et 500 − 492 = 8. Le quotient est 41 et le reste est 8, plus petit que 12.' },
        { id: 'a6', type: 'qcm', points: 0.5, prompt: 'Quelle fraction est égale à 3/4 ?', choices: ['4/3', '5/6', '6/8', '3/8'], answer: 2, explanation: 'On multiplie le numérateur et le dénominateur par 2 : 3/4 = 6/8.' },
        { id: 'a7', type: 'qcm', points: 0.5, prompt: 'Combien font 3/8 + 2/8 ?', choices: ['5/8', '5/16', '6/8', '1/8'], answer: 0, explanation: 'Les dénominateurs sont pareils : on ajoute seulement les numérateurs. 3 + 2 = 5, donc 5/8.' },
        { id: 'a8', type: 'qcm', points: 0.5, prompt: 'Quel est le plus grand nombre ?', choices: ['4,08', '4,5', '4,39'], answer: 1, explanation: 'Les parties entières sont égales. On compare 4,08 ; 4,50 ; 4,39 : le plus grand est 4,5.' },
      ] },
      { title: 'Géométrie et mesures (3 points)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'Un rectangle mesure 12 cm de long et 8 cm de large. Calcule son aire.', answer: 96, unit: 'cm²', explanation: 'Aire = longueur × largeur = 12 × 8 = 96 cm².' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'Un carré a un côté de 15 cm. Calcule son périmètre.', answer: 60, unit: 'cm', explanation: 'Le carré a 4 côtés égaux : 15 × 4 = 60 cm.' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'Combien de grammes font 3 kg 250 g ?', answer: 3250, unit: 'g', explanation: '1 kg = 1 000 g, donc 3 kg = 3 000 g. 3 000 + 250 = 3 250 g.' },
        { id: 'b4', type: 'number', points: 1, prompt: 'Un film commence à 14 h 20 et finit à 16 h 05. Combien de minutes dure-t-il ?', answer: 105, unit: 'min', explanation: 'De 14 h 20 à 16 h 00 : 1 h 40 min, soit 100 min. On ajoute 5 min : 105 min.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'Combien d’arêtes un cube a-t-il ?', choices: ['6', '8', '12'], answer: 2, explanation: 'Le cube a 6 faces, 8 sommets et 12 arêtes.' },
      ] },
      { title: 'Problèmes (3 points)', questions: [
        { id: 'c1', type: 'number', points: 1, prompt: '3 kg d’oranges coûtent 18 DH. Combien coûtent 7 kg d’oranges au même prix ?', answer: 42, unit: 'DH', explanation: '1 kg coûte 18 ÷ 3 = 6 DH. 7 kg coûtent 7 × 6 = 42 DH.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'Idder a 250 DH. À la librairie de Guelmim, il achète 4 livres à 35 DH l’un et un ballon à 67,50 DH. Combien d’argent lui reste-t-il ? Écris toutes les étapes.', modelAnswer: 'Prix des livres : 4 × 35 = 140 DH. Dépense totale : 140 + 67,50 = 207,50 DH. Argent restant : 250 − 207,50 = 42,50 DH. Il reste 42,50 DH à Idder.', explanation: 'Barème : prix des livres 0,5 ; dépense totale 0,5 ; argent restant 0,75 ; phrase réponse avec l’unité 0,25.' },
      ] },
    ],
  },
  {
    id: 'EX-4AP-math-3', levelId: '4AP', subjectId: 'math', title: 'مراقبة تركيبية — الرياضيات، المستوى الرابع', lang: 'ar', durationMin: 45, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة. استعن بورقة للتسويد لإنجاز العمليات.',
    sections: [
      { title: 'الأعداد والحساب (4 نقط)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'اكتب بالأرقام: ثلاثمئة وخمسة آلاف وستة وعشرون.', answer: 305026, explanation: '305 آلاف و026 وحدة: 305 026. يدل الصفر على عدم وجود مئات في الوحدات البسيطة.' },
        { id: 'a2', type: 'number', points: 0.5, prompt: 'احسب: 37 856 + 8 467', answer: 46323, explanation: 'نضع الوحدات تحت الوحدات وننتبه إلى الاحتفاظ: 37 856 + 8 467 = 46 323.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'احسب: 50 000 − 18 640', answer: 31360, explanation: '50 000 − 18 640 = 31 360. للتحقق: 31 360 + 18 640 = 50 000.' },
        { id: 'a4', type: 'number', points: 0.5, prompt: 'احسب: 145 × 32', answer: 4640, explanation: '145 × 2 = 290 و145 × 30 = 4 350. المجموع: 290 + 4 350 = 4 640.' },
        { id: 'a5', type: 'number', points: 0.5, prompt: 'نقسم 400 على 15. ما باقي القسمة؟', answer: 10, explanation: '15 × 26 = 390 و400 − 390 = 10. الخارج 26 والباقي 10، وهو أصغر من 15.' },
        { id: 'a6', type: 'qcm', points: 0.5, prompt: 'أي عدد كسري يساوي 2/3؟', choices: ['3/2', '8/12', '4/5', '2/6'], answer: 1, explanation: 'نضرب البسط والمقام في 4: 2/3 = 8/12.' },
        { id: 'a7', type: 'qcm', points: 0.5, prompt: 'كم يساوي 7/9 − 3/9؟', choices: ['4/0', '10/9', '4/9', '4/18'], answer: 2, explanation: 'المقامان متساويان، فنطرح البسطين فقط: 7 − 3 = 4، إذن 4/9.' },
        { id: 'a8', type: 'qcm', points: 0.5, prompt: 'ما أصغر عدد؟', choices: ['6,7', '6,07', '6,17'], answer: 1, explanation: 'الأجزاء الصحيحة متساوية. نقارن 6,70 و6,07 و6,17: الأصغر هو 6,07.' },
      ] },
      { title: 'الهندسة والقياس (3 نقط)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'مربع طول ضلعه 9 cm. احسب مساحته.', answer: 81, unit: 'cm²', explanation: 'مساحة المربع = الضلع × الضلع = 9 × 9 = 81 cm².' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'مستطيل طوله 14 cm وعرضه 6 cm. احسب محيطه.', answer: 40, unit: 'cm', explanation: 'المحيط = (الطول + العرض) × 2 = (14 + 6) × 2 = 40 cm.' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'كم cl في 2 l و50 cl؟', answer: 250, unit: 'cl', explanation: '1 l = 100 cl، إذن 2 l = 200 cl. والمجموع 200 + 50 = 250 cl.' },
        { id: 'b4', type: 'number', points: 1, prompt: 'انطلقت حافلة على الساعة 9 h 40 ووصلت على الساعة 11 h 15. كم دقيقة دامت الرحلة؟', answer: 95, unit: 'min', explanation: 'من 9 h 40 إلى 11 h 00 تمر 80 دقيقة، ونضيف 15 دقيقة: 80 + 15 = 95 min.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'كم رأسا لمتوازي المستطيلات؟', choices: ['8', '6', '12'], answer: 0, explanation: 'لمتوازي المستطيلات 8 رؤوس و6 أوجه و12 حرفا.' },
      ] },
      { title: 'المسائل (3 نقط)', questions: [
        { id: 'c1', type: 'number', points: 1, prompt: 'ثمن 4 دفاتر هو 28 درهما. ما ثمن 9 دفاتر من النوع نفسه؟', answer: 63, unit: 'درهما', explanation: 'ثمن الدفتر الواحد: 28 ÷ 4 = 7 دراهم. ثمن 9 دفاتر: 9 × 7 = 63 درهما.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'مع فدوى 300 درهم. اشترت من سوق تاونات 3 kg من العسل بثمن 80 درهما للكيلوغرام، وسلة بثمن 24,50 درهما. كم بقي معها؟ اكتب كل المراحل.', modelAnswer: 'ثمن العسل: 3 × 80 = 240 درهما. مجموع المصاريف: 240 + 24,50 = 264,50 درهما. الباقي: 300 − 264,50 = 35,50 درهما. بقي مع فدوى 35,50 درهما.', explanation: 'سلم التنقيط: ثمن العسل 0,5؛ المجموع 0,5؛ الباقي 0,75؛ جملة الجواب مع الوحدة 0,25.' },
      ] },
    ],
  },
  {
    id: 'EX-4AP-francais-2', levelId: '4AP', subjectId: 'francais', title: 'Contrôle de synthèse — Français, 4e année', lang: 'fr', durationMin: 45, kind: 'controle', instructions: 'Respire et lis chaque question jusqu’au bout. Commence par ce que tu sais faire, puis reviens au reste. Garde cinq minutes pour te relire. Lis le texte deux fois avant de commencer.',
    sections: [
      { title: 'Lecture et compréhension (4 points)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'Lis le texte, puis réponds aux questions.\n\n« Dimanche matin, Anir et sa sœur Jouda vont à la forêt de la Maâmora avec leur père. Il fait beau et les oiseaux chantent.\nSous un grand chêne-liège, Jouda trouve une petite tortue. Elle est cachée dans sa carapace.\n— Je veux la ramener à la maison ! dit-elle.\n— Non, répond son père. Sa maison, c’est la forêt. Ici, elle trouve de l’herbe fraîche et elle est libre.\nJouda réfléchit, puis elle sourit. Elle dessine la tortue dans son carnet. Anir prend une photo. Doucement, la tortue sort la tête et continue son chemin. »\n\nOù se passe l’histoire ?', choices: ['À la plage', 'Dans une forêt', 'À l’école'], answer: 1, explanation: 'La première phrase dit qu’ils vont « à la forêt de la Maâmora ».' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'Qui trouve la tortue ?', choices: ['Anir', 'Le père', 'Jouda'], answer: 2, explanation: 'Le texte dit : « Jouda trouve une petite tortue. »' },
        { id: 'a3', type: 'tf', points: 0.5, prompt: 'Vrai ou faux : il pleut ce jour-là.', answer: false, explanation: 'Faux. Le texte dit : « Il fait beau ».' },
        { id: 'a4', type: 'text', points: 0.5, prompt: 'Recopie le mot du texte qui désigne la « maison » que la tortue porte sur son dos.', accept: ['carapace', 'sa carapace', 'la carapace'], explanation: '« Elle est cachée dans sa carapace. » La carapace est dure et protège la tortue.' },
        { id: 'a5', type: 'qcm', points: 1, prompt: 'Pourquoi le père ne veut-il pas ramener la tortue ?', choices: ['Parce que la tortue vit mieux dans la forêt', 'Parce que la tortue est trop lourde', 'Parce qu’il a peur des tortues'], answer: 0, explanation: 'Il explique : « Sa maison, c’est la forêt. Ici, elle trouve de l’herbe fraîche et elle est libre. »' },
        { id: 'a6', type: 'open', points: 1, prompt: 'Que fait Jouda à la place, pour garder un souvenir de la tortue ? Et toi, qu’aurais-tu fait ? Réponds en deux phrases.', modelAnswer: 'Jouda dessine la tortue dans son carnet. Moi aussi, je l’aurais laissée libre et je l’aurais regardée marcher.', explanation: 'Barème : le dessin dans le carnet 0,5 ; réponse personnelle dans une phrase correcte 0,5.' },
      ] },
      { title: 'Langue (3 points)', questions: [
        { id: 'b1', type: 'text', points: 0.5, prompt: 'Écris le verbe « finir » au présent : « Nous … nos devoirs. »', accept: ['finissons', 'nous finissons'], explanation: '« Finir » est un verbe du 2e groupe : nous finissons.' },
        { id: 'b2', type: 'text', points: 0.5, prompt: 'Écris le verbe « voyager » au futur simple : « Demain, tu … en train. »', accept: ['voyageras', 'tu voyageras'], explanation: 'Au futur simple, on ajoute la terminaison -as à l’infinitif : tu voyageras.' },
        { id: 'b3', type: 'text', points: 0.5, prompt: 'Écris le verbe « visiter » au passé composé : « Hier, ils … un musée. »', accept: ['ont visité', 'ils ont visité'], explanation: 'Passé composé avec « avoir » : ils ont visité. On écrit « ont » avec un t, car c’est le verbe avoir.' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'Choisis la bonne écriture.', choices: ['des fleurs blanc', 'des fleurs blanches', 'des fleurs blanche'], answer: 1, explanation: 'L’adjectif s’accorde avec « fleurs », qui est au féminin pluriel : blanches.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'Complète : « Regarde … oiseaux, là-haut dans le ciel ! »', choices: ['C’est', 'Ses', 'Ces'], answer: 2, explanation: 'On montre des oiseaux, « là-haut dans le ciel » : on emploie l’adjectif démonstratif pluriel « ces ». « Ses » voudrait dire « les siens ».' },
        { id: 'b6', type: 'qcm', points: 0.5, prompt: 'Quelle phrase est interrogative ?', choices: ['Quel beau paysage !', 'Ferme la porte.', 'Est-ce que tu viens ?'], answer: 2, explanation: 'La phrase interrogative pose une question et se termine par un point d’interrogation.' },
      ] },
      { title: 'Production écrite (3 points)', questions: [
        { id: 'c1', type: 'open', points: 3, prompt: 'Raconte en 5 ou 6 phrases une promenade que tu as faite. Dis avec qui tu étais, où tu es allé(e), ce que tu as vu et ce que tu as aimé.', modelAnswer: 'Samedi, je suis allé à la montagne avec mes parents et ma sœur Hiba. Nous avons marché sur un petit chemin. J’ai vu une cascade et des chèvres. À midi, nous avons mangé sous un arbre. L’eau de la source était très fraîche. J’ai beaucoup aimé cette promenade.', explanation: 'Barème : réponses aux quatre demandes 1 ; phrases correctes et verbes bien écrits 1 ; majuscules et points 0,5 ; orthographe et écriture lisible 0,5.' },
      ] },
    ],
  },
  {
    id: 'EX-4AP-arabe-2', levelId: '4AP', subjectId: 'arabe', title: 'مراقبة تركيبية — اللغة العربية، المستوى الرابع', lang: 'ar', durationMin: 45, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة. اقرأ النص مرتين قبل الإجابة.',
    sections: [
      { title: 'القراءة والفهم (4 نقط)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'اقرأ النص ثم أجب عن الأسئلة.\n\n«كان الجيلالي يسكن مع أسرته في قرية قرب سيدي بنور. في يوم السوق الأسبوعي، رافق أباه ليبيعا الخضر.\nرتب الجيلالي الطماطم والجزر في صناديق نظيفة، ثم جلس بجانب الميزان. جاءت امرأة عجوز واشترت كيلوغرامين من الطماطم، ونسيت محفظة نقودها فوق الصندوق.\nرأى الجيلالي المحفظة، فأسرع خلف المرأة بين الناس حتى لحق بها، وقال لها: «خذي محفظتك يا خالتي». فرحت العجوز ودعت له بالخير.\nعاد الجيلالي إلى أبيه، فربت على كتفه وقال: «أنا فخور بك يا بني، فالأمانة أغلى من المال».»\n\nإلى أين رافق الجيلالي أباه؟', choices: ['إلى السوق الأسبوعي', 'إلى المدرسة', 'إلى البحر'], answer: 0, explanation: 'جاء في الفقرة الأولى: «في يوم السوق الأسبوعي، رافق أباه ليبيعا الخضر».' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'ماذا نسيت المرأة العجوز؟', choices: ['سلة الطماطم', 'الميزان', 'محفظة نقودها'], answer: 2, explanation: 'جاء في النص: «ونسيت محفظة نقودها فوق الصندوق».' },
        { id: 'a3', type: 'tf', points: 0.5, prompt: 'احتفظ الجيلالي بالمحفظة لنفسه.', answer: false, explanation: 'خطأ، فقد أسرع خلف المرأة وأعادها إليها.' },
        { id: 'a4', type: 'text', points: 0.5, prompt: 'استخرج من الفقرة الأخيرة الصفة الحميدة التي يتحدث عنها الأب.', accept: ['الأمانة', 'أمانة'], explanation: 'قال الأب: «فالأمانة أغلى من المال»، والأمانة هي حفظ حقوق الناس وردها إليهم.' },
        { id: 'a5', type: 'qcm', points: 1, prompt: 'ما العنوان الأنسب للنص؟', choices: ['فوائد الطماطم', 'البائع الأمين', 'رحلة إلى البحر', 'ضياع الميزان'], answer: 1, explanation: 'يحكي النص عن طفل يبيع الخضر مع أبيه ويعيد المحفظة إلى صاحبتها، فالعنوان المناسب هو «البائع الأمين».' },
        { id: 'a6', type: 'open', points: 1, prompt: 'لماذا كان الأب فخورا بابنه؟ وماذا كنت ستفعل لو كنت مكانه؟', modelAnswer: 'كان الأب فخورا بابنه لأنه كان أمينا وأعاد المحفظة إلى صاحبتها. ولو كنت مكانه لبحثت أنا أيضا عن المرأة وأعدت إليها نقودها.', explanation: 'سلم التنقيط: ذكر سبب الفخر 0,5؛ جواب شخصي في جملة سليمة 0,5.' },
      ] },
      { title: 'الدرس اللغوي (3 نقط)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'ما وظيفة كلمة «الْخُضَرَ» في الجملة: «بَاعَ الْفَلَّاحُ الْخُضَرَ»؟', choices: ['فاعل مرفوع', 'مفعول به منصوب', 'مبتدأ مرفوع'], answer: 1, explanation: '«الفلاحُ» هو من قام بالفعل فهو الفاعل، و«الخضرَ» وقع عليها البيع فهي مفعول به منصوب بالفتحة.' },
        { id: 'b2', type: 'text', points: 0.5, prompt: 'حوِّل الفعل «كَتَبَ» إلى الأمر مع الضمير «أَنْتَ».', accept: ['اكتب', 'اُكْتُبْ', 'أكتب'], explanation: 'المضارع «تَكْتُبُ»، نحذف التاء ونبدأ بهمزة وصل ونسكن الآخر: اُكْتُبْ.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'أدخل «إِنَّ» على الجملة «السُّوقُ وَاسِعٌ»:', choices: ['إِنَّ السُّوقَ وَاسِعٌ', 'إِنَّ السُّوقُ وَاسِعًا', 'إِنَّ السُّوقَ وَاسِعًا'], answer: 0, explanation: 'تنصب إن المبتدأ ويسمى اسمها، وترفع الخبر ويسمى خبرها: إِنَّ السُّوقَ وَاسِعٌ.' },
        { id: 'b4', type: 'text', points: 0.5, prompt: 'هات اسم المفعول من الفعل «فَتَحَ».', accept: ['مفتوح', 'مَفْتُوحٌ', 'المفتوح'], explanation: 'يصاغ اسم المفعول من الفعل الثلاثي على وزن «مَفْعُول»: فَتَحَ ← مَفْتُوح.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'ما جمع كلمة «مُعَلِّمَة»؟', choices: ['مُعَلِّمُونَ', 'مُعَلِّمَتَانِ', 'مُعَلِّمَات'], answer: 2, explanation: '«معلمة» اسم مؤنث، ويجمع جمع مؤنث سالما بزيادة الألف والتاء: مُعَلِّمَات.' },
        { id: 'b6', type: 'qcm', points: 0.5, prompt: 'اختر الكلمة المكتوبة كتابة صحيحة:', choices: ['الْبَيْة', 'الْبَيْت', 'الْبِنْة'], answer: 1, explanation: 'تكتب «البيت» بتاء مبسوطة لأنها تنطق تاء عند الوقف ولا تنطق هاء، وكذلك «البنت».' },
      ] },
      { title: 'التعبير الكتابي (3 نقط)', questions: [
        { id: 'c1', type: 'open', points: 3, prompt: 'ساعدت شخصا في موقف ما. احك ذلك في فقرة من 5 إلى 6 أسطر: من هو؟ أين كنتما؟ ماذا فعلت؟ وكيف شعرت؟', modelAnswer: 'في مساء يوم الجمعة، كنت عائدا إلى البيت، فرأيت جارنا الشيخ الهاشمي يحمل أكياسا ثقيلة. سلمت عليه وقلت له: «هل أساعدك يا عمي؟». ابتسم وأعطاني كيسين. مشينا معا ببطء حتى وصلنا إلى باب منزله. شكرني ودعا لي بالنجاح. شعرت بفرح كبير لأنني قدمت له المساعدة.', explanation: 'سلم التنقيط: الإجابة عن الأسئلة الأربعة 1؛ ترتيب الأحداث 0,5؛ جمل سليمة 1؛ الإملاء وعلامات الترقيم 0,5.' },
      ] },
    ],
  },
  {
    id: 'EX-4AP-islamique-2', levelId: '4AP', subjectId: 'islamique', title: 'مراقبة تركيبية — التربية الإسلامية، المستوى الرابع', lang: 'ar', durationMin: 35, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة.',
    sections: [
      { title: 'التزكية: القرآن الكريم والعقيدة (4 نقط)', questions: [
        { id: 'a1', type: 'text', points: 1, prompt: 'أتمم قول الله تعالى: «سَبِّحِ اسْمَ رَبِّكَ …». (كلمة واحدة)', accept: ['الأعلى', 'الْأَعْلَى', 'الاعلى'], explanation: 'قال تعالى في بداية سورة الأعلى: «سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى».' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'بأي سورة يبدأ قوله تعالى: «وَاللَّيْلِ إِذَا يَغْشَى»؟', choices: ['سورة النبأ', 'سورة الليل', 'سورة عبس'], answer: 1, explanation: 'هذه هي الآية الأولى من سورة الليل، ومعناها: قسم بالليل حين يغطي الكون بظلامه.' },
        { id: 'a3', type: 'qcm', points: 0.5, prompt: 'ما «النَّبَإِ الْعَظِيمِ» الذي يتساءل عنه الناس في سورة النبأ؟', choices: ['خبر رحلة التجارة', 'خبر نزول المطر', 'خبر البعث بعد الموت'], answer: 2, explanation: 'كان المشركون يتساءلون عن البعث بعد الموت وينكرونه، فبينت السورة أنه حق.' },
        { id: 'a4', type: 'qcm', points: 0.5, prompt: 'ما معنى أن الله «رقيب»؟', choices: ['يعلم أعمالنا ولا يخفى عليه شيء', 'يحب السفر', 'ينسى بعض الأعمال'], answer: 0, explanation: 'الرقيب هو المطلع على كل شيء، فالمؤمن يحسن عمله في السر والعلن.' },
        { id: 'a5', type: 'text', points: 0.5, prompt: 'على أي نبي أنزل الله التوراة؟', accept: ['موسى', 'موسى عليه السلام', 'سيدنا موسى', 'سيدنا موسى عليه السلام'], explanation: 'أنزل الله التوراة على موسى، والإنجيل على عيسى، والزبور على داود، والقرآن على محمد، عليهم الصلاة والسلام.' },
        { id: 'a6', type: 'open', points: 1, prompt: 'اذكر معجزتين من معجزات أنبياء الله، مع اسم النبي صاحب كل معجزة.', modelAnswer: 'من معجزات موسى عليه السلام تحول عصاه إلى حية بإذن الله. والقرآن الكريم معجزة سيدنا محمد صلى الله عليه وسلم الخالدة.', explanation: 'سلم التنقيط: نصف نقطة لكل معجزة منسوبة إلى صاحبها نسبة صحيحة.' },
      ] },
      { title: 'الاقتداء والاستجابة (3 نقط)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'في أي شهر بدأ نزول القرآن الكريم على الرسول صلى الله عليه وسلم؟', choices: ['شوال', 'رمضان', 'محرم'], answer: 1, explanation: 'قال تعالى في سورة البقرة: «شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ».' },
        { id: 'b2', type: 'text', points: 0.5, prompt: 'من هي أول من آمن بالرسول صلى الله عليه وسلم من النساء؟ (اكتب اسمها)', accept: ['خديجة', 'خديجة بنت خويلد', 'خديجة رضي الله عنها', 'خديجة بنت خويلد رضي الله عنها', 'السيدة خديجة'], explanation: 'هي زوجته خديجة بنت خويلد رضي الله عنها، صدقته وآمنت به منذ البداية.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'متى يتيمم المسلم؟', choices: ['كلما أحس بالتعب', 'قبل النوم كل ليلة', 'عند فقد الماء أو العجز عن استعماله'], answer: 2, explanation: 'التيمم يعوض الوضوء والغسل إذا لم يوجد الماء، أو إذا كان استعماله يضر المريض.' },
        { id: 'b4', type: 'tf', points: 0.5, prompt: 'الكلام عمدا لغير إصلاح الصلاة يبطل الصلاة.', answer: true, explanation: 'صحيح: من تكلم متعمدا أثناء الصلاة لغير إصلاحها بطلت صلاته وعليه أن يعيدها.' },
        { id: 'b5', type: 'open', points: 1, prompt: 'اذكر فائدتين لصلاة الجماعة.', modelAnswer: 'صلاة الجماعة أجرها أعظم من صلاة الفرد، وهي تقوي المحبة والتعارف بين المسلمين وتعلمهم النظام.', explanation: 'سلم التنقيط: نصف نقطة لكل فائدة صحيحة.' },
      ] },
      { title: 'القسط والحكمة (3 نقط)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'أي سلوك يناسب آداب المسجد؟', choices: ['الجري بين الصفوف', 'خفض الصوت والمحافظة على النظافة', 'التحدث في الهاتف'], answer: 1, explanation: 'المسجد بيت الله، فنحترم المصلين بالهدوء ونحافظ على نظافته.' },
        { id: 'c2', type: 'tf', points: 0.5, prompt: 'أساعد الشخص في وضعية إعاقة باحترام ودون سخرية.', answer: true, explanation: 'صحيح: للشخص في وضعية إعاقة الحق نفسه في الاحترام، ونعرض عليه المساعدة بلطف.' },
        { id: 'c3', type: 'open', points: 2, prompt: 'في الاستراحة، قال داود رأيا مختلفا عن رأي زملائه، فضحك منه بعضهم. ماذا تقول لهم؟ وكيف نتحاور حوارا حسنا؟', modelAnswer: 'أقول لهم: لا يجوز أن نسخر من أحد، فلكل واحد الحق في إبداء رأيه. والحوار الحسن يكون بالإصغاء إلى المتكلم وعدم مقاطعته، واختيار الكلام الطيب، وبيان رأينا بهدوء دون غضب.', explanation: 'سلم التنقيط: رفض السخرية واحترام الرأي 1؛ ذكر أدبين من آداب الحوار 1 (نصف نقطة لكل واحد).' },
      ] },
    ],
  },
  {
    id: 'EX-4AP-eveil-2', levelId: '4AP', subjectId: 'eveil', title: 'مراقبة تركيبية — النشاط العلمي، المستوى الرابع', lang: 'ar', durationMin: 40, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة.',
    sections: [
      { title: 'الطاقة والمادة والضوء (4 نقط)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'أي هذه الأجسام موصل للكهرباء؟', choices: ['مسطرة بلاستيكية', 'سلك من النحاس', 'قلم من الخشب'], answer: 1, explanation: 'النحاس فلز، والفلزات توصل الكهرباء. أما البلاستيك والخشب الجاف فعازلان.' },
        { id: 'a2', type: 'tf', points: 0.5, prompt: 'يضيء المصباح عندما تكون الدارة الكهربائية مفتوحة.', answer: false, explanation: 'خطأ: يجب أن تكون الدارة مغلقة حتى يمر التيار الكهربائي ويضيء المصباح.' },
        { id: 'a3', type: 'qcm', points: 0.5, prompt: 'وضعنا ملعقة معدنية باردة في كأس شاي ساخن. كيف تنتقل الحرارة؟', choices: ['من الملعقة إلى الشاي', 'لا تنتقل الحرارة', 'من الشاي إلى الملعقة'], answer: 2, explanation: 'تنتقل الحرارة دائما من الجسم الساخن إلى الجسم البارد، لذلك تسخن الملعقة.' },
        { id: 'a4', type: 'qcm', points: 0.5, prompt: 'ماذا يسمى تحول الماء السائل إلى جليد؟', choices: ['التجمد', 'التبخر', 'الانصهار'], answer: 0, explanation: 'التجمد هو المرور من الحالة السائلة إلى الحالة الصلبة، ويحدث للماء عند 0 °C.' },
        { id: 'a5', type: 'text', points: 0.5, prompt: 'يتحلل ضوء الشمس إلى ألوان عندما يمر عبر قطرات المطر. ماذا نسمي هذه الألوان التي تظهر في السماء؟', accept: ['قوس قزح', 'قزح'], explanation: 'يظهر قوس قزح عندما تحلل قطرات الماء ضوء الشمس الأبيض إلى ألوان الطيف.' },
        { id: 'a6', type: 'open', points: 1.5, prompt: 'تريد صنع دارة كهربائية بسيطة. اذكر العناصر التي تحتاج إليها ودور كل واحد منها.', modelAnswer: 'أحتاج إلى عمود كهربائي (بطارية) يعطي التيار، ومصباح يضيء عند مرور التيار، وأسلاك توصيل تنقل التيار، وقاطع يفتح الدارة ويغلقها.', explanation: 'سلم التنقيط: ذكر العناصر الأربعة 0,75؛ بيان دورها 0,75.' },
      ] },
      { title: 'الكائنات الحية والصحة (3,5 نقط)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'أي صفة يرثها الجرو عن أبويه؟', choices: ['لون الفرو', 'الجلوس عند سماع الأمر', 'جرح في الرجل'], answer: 0, explanation: 'لون الفرو صفة وراثية. أما الجلوس عند الأمر فيتعلمه، والجرح يحدث بسبب حادث.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'كيف تحتمي الحرباء من أعدائها؟', choices: ['تطير بعيدا', 'تغير لونها لتختفي', 'تنبح بقوة'], answer: 1, explanation: 'يساعد تغير اللون والحركة البطيئة الحرباء على التخفي، وهي إحدى استراتيجيات البقاء.' },
        { id: 'b3', type: 'tf', points: 0.5, prompt: 'تحتاج النباتات الخضراء إلى الضوء لتصنع غذاءها.', answer: true, explanation: 'صحيح: تستعمل النباتات الخضراء الضوء والماء وثنائي أوكسيد الكربون لصنع غذائها.' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'أي سلوك يقي من انتقال العدوى؟', choices: ['استعمال كأس شخص مريض', 'العطس دون تغطية الفم', 'غسل اليدين بالماء والصابون'], answer: 2, explanation: 'غسل اليدين يزيل الجراثيم ويمنع انتقالها إلى الفم والأنف والعينين.' },
        { id: 'b5', type: 'text', points: 0.5, prompt: 'تتنفس السمكة في الماء بواسطة عضو خاص. ما اسمه؟', accept: ['الخياشيم', 'خياشيم', 'الغلاصم', 'غلاصم'], explanation: 'تأخذ الخياشيم (وتسمى أيضا الغلاصم) الأوكسجين الذائب في الماء.' },
        { id: 'b6', type: 'open', points: 1, prompt: 'اذكر تأثيرا سلبيا للإنسان على البيئة، واقترح حلا لإصلاحه.', modelAnswer: 'يرمي بعض الناس البلاستيك في الطبيعة فيؤذي الحيوانات ويلوث التربة. والحل هو استعمال أكياس قابلة للاستعمال مرات عديدة ووضع النفايات في الحاويات المخصصة لها.', explanation: 'سلم التنقيط: ذكر تأثير سلبي 0,5؛ حل مناسب 0,5.' },
      ] },
      { title: 'الأرض والسماء (2,5 نقط)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'ما سبب تعاقب الليل والنهار؟', choices: ['دوران القمر حول الأرض', 'دوران الأرض حول محورها', 'اختفاء الشمس خلف السحب'], answer: 1, explanation: 'تدور الأرض حول محورها دورة كاملة في 24 ساعة تقريبا، فيضيء نور الشمس كل جهة بالتناوب.' },
        { id: 'c2', type: 'tf', points: 0.5, prompt: 'القمر ينتج ضوءه بنفسه.', answer: false, explanation: 'خطأ: القمر ليس منبعا للضوء، بل يعكس ضوء الشمس نحونا.' },
        { id: 'c3', type: 'open', points: 1.5, prompt: 'ما الفرق بين الطقس والمناخ؟ أعط مثالا لكل واحد منهما.', modelAnswer: 'الطقس هو حالة الجو في مكان معين ومدة قصيرة، مثل: الجو اليوم ممطر في إفران. أما المناخ فهو حالة الجو المعتادة في منطقة خلال سنوات كثيرة، مثل: مناخ السمارة حار وجاف.', explanation: 'سلم التنقيط: تعريف كل كلمة 0,5؛ مثال صحيح لكل واحدة 0,25.' },
      ] },
    ],
  },
  {
    id: 'EX-4AP-hg-2', levelId: '4AP', subjectId: 'hg', title: 'مراقبة تركيبية — الاجتماعيات، المستوى الرابع', lang: 'ar', durationMin: 40, kind: 'controle', instructions: 'خذ نفسا عميقا واقرأ كل سؤال إلى آخره. ابدأ بما تعرفه ثم عد إلى الباقي، واترك خمس دقائق للمراجعة.',
    sections: [
      { title: 'التاريخ (3,5 نقط)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'ما الترتيب الصحيح من المدة الأقصر إلى المدة الأطول؟', choices: ['سنة، شهر، قرن', 'شهر، سنة، عقد، قرن', 'قرن، عقد، سنة'], answer: 1, explanation: 'الشهر أقصر من السنة، والعقد 10 سنوات، والقرن 100 سنة.' },
        { id: 'a2', type: 'number', points: 0.5, prompt: 'كم سنة في العقد الواحد؟', answer: 10, unit: 'سنوات', explanation: 'العقد 10 سنوات، والقرن يساوي 10 عقود أي 100 سنة.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'افتتحت مدرسة «الأطلس» سنة 1985. كم كان عمرها سنة 2025؟', answer: 40, unit: 'سنة', explanation: 'نطرح: 2025 − 1985 = 40 سنة.' },
        { id: 'a4', type: 'qcm', points: 0.5, prompt: 'أي مكان يعد معلمة تاريخية؟', choices: ['موقف الحافلات الجديد', 'ملعب مدرسي حديث', 'سور المدينة العتيقة'], answer: 2, explanation: 'المعلمة التاريخية بناء قديم يشهد على الماضي، مثل الأسوار والأبواب والقصبات.' },
        { id: 'a5', type: 'tf', points: 0.5, prompt: 'لمعرفة تاريخ مدرستي يمكنني أن أسأل معلما قديما وأنظر إلى الصور القديمة.', answer: true, explanation: 'صحيح: شهادة المعلم والصور القديمة مصادر تساعدنا على معرفة الماضي.' },
        { id: 'a6', type: 'open', points: 1, prompt: 'قارن بين السوق في الماضي والسوق اليوم: اذكر اختلافين.', modelAnswer: 'في الماضي كان الباعة يعرضون سلعهم على الأرض أو تحت الخيام وينقلونها على الدواب. واليوم توجد متاجر كبرى تستعمل الثلاجات، وتنقل السلع بالشاحنات، ويمكن الأداء بالبطاقة البنكية.', explanation: 'سلم التنقيط: نصف نقطة لكل اختلاف واضح.' },
      ] },
      { title: 'الجغرافيا (3,5 نقط)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'بماذا يهتم الجغرافي؟', choices: ['بدراسة المكان وكيف يعيش فيه الإنسان', 'بعلاج الأمراض', 'بكتابة القصائد'], answer: 0, explanation: 'يلاحظ الجغرافي المكان ويصفه ويمثله، ويدرس علاقة الإنسان به.' },
        { id: 'b2', type: 'text', points: 0.5, prompt: 'تشرق الشمس من جهة … (أتمم بكلمة واحدة)', accept: ['الشرق', 'المشرق', 'شرق'], explanation: 'الجهات الأصلية أربع: الشمال والجنوب والشرق والغرب، والشمس تشرق من جهة الشرق.' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'في قسم مساحته 50 m² يوجد 25 تلميذا. كم m² لكل تلميذ؟', answer: 2, unit: 'm²', explanation: 'نقسم المساحة على عدد التلاميذ: 50 ÷ 25 = 2 m² لكل تلميذ.' },
        { id: 'b4', type: 'number', points: 0.5, prompt: 'على تصميم القسم، 1 cm يمثل 2 m. طول القسم على التصميم 4 cm. ما طوله الحقيقي؟', answer: 8, unit: 'm', explanation: 'كل 1 cm يمثل 2 m، إذن 4 × 2 = 8 m.' },
        { id: 'b5', type: 'tf', points: 0.5, prompt: 'نستعمل الرموز في الرسم لتمثيل المرافق مثل الملعب والمكتبة.', answer: true, explanation: 'صحيح: نختار رمزا لكل مرفق ونشرح معناه في المفتاح.' },
        { id: 'b6', type: 'open', points: 1, prompt: 'صف الطريق من بيتك إلى مدرستك: اذكر ثلاثة أشياء تراها في الطريق.', modelAnswer: 'أخرج من بيتي وأمشي نحو اليمين، فأمر أمام المخبزة، ثم أرى حديقة صغيرة، وأعبر ممر الراجلين قرب الصيدلية حتى أصل إلى باب المدرسة.', explanation: 'سلم التنقيط: ثلاثة معالم 0,75؛ وصف مرتب للاتجاه 0,25.' },
      ] },
      { title: 'التربية على المواطنة (3 نقط)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'من أين أعبر الطريق؟', choices: ['من بين السيارات الواقفة', 'من ممر الراجلين بعد النظر في الجهتين', 'من أي مكان وأنا أجري'], answer: 1, explanation: 'ممر الراجلين هو المكان الأكثر أمانا، وننظر يسارا ويمينا قبل العبور.' },
        { id: 'c2', type: 'qcm', points: 0.5, prompt: 'أي هذه الأشياء حاجة ضرورية وليس مجرد رغبة؟', choices: ['لعبة إلكترونية', 'حلوى', 'ماء صالح للشرب'], answer: 2, explanation: 'لا يعيش الإنسان دون ماء، فهو حاجة وحق. أما اللعبة والحلوى فرغبتان.' },
        { id: 'c3', type: 'open', points: 2, prompt: 'كلف المعلم مجموعتك بإنجاز لوحة عن مخاطر التدخين. كيف تنظمون العمل بينكم؟ واذكر خطرين من مخاطر التدخين على الصحة.', modelAnswer: 'نختار منسقا للمجموعة ونوزع الأدوار: من يبحث عن المعلومات، ومن يكتب، ومن يرسم، ومن يقدم العمل، ويصغي بعضنا إلى بعض. ومن مخاطر التدخين أنه يسبب أمراض الرئتين والقلب، ويضر أيضا من يتنفس الدخان قرب المدخن.', explanation: 'سلم التنقيط: توزيع الأدوار والتعاون 1؛ خطران صحيحان 1 (نصف نقطة لكل واحد).' },
      ] },
    ],
  },
];
