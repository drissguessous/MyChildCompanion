import type { Exam } from '../types';

export const GEN_X_3AP2AP1AP_CONTROLES: Exam[] = [
  {
    id: 'EX-3AP-math-2', levelId: '3AP', subjectId: 'math', title: 'Contrôle de synthèse — Mathématiques, 3e année', lang: 'fr', durationMin: 40, kind: 'controle', instructions: 'Respire et lis bien chaque question. Commence par ce que tu sais faire. Tu as le temps, et tu peux relire à la fin. Prends une feuille pour poser tes opérations.',
    sections: [
      { title: 'Nombres et calcul (4,5 points)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'Écris en chiffres : quatre mille soixante-sept.', answer: 4067, explanation: '4 milliers, 0 centaine, 6 dizaines, 7 unités : 4 067.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'Quel est le plus grand nombre ?', choices: ['5 908', '5 890', '5 980'], answer: 2, explanation: 'Les milliers et les centaines : 5 980 et 5 908 ont 9 centaines. 8 dizaines, c’est plus que 0 dizaine : 5 980 est le plus grand.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'Calcule : 2 456 + 1 378', answer: 3834, explanation: 'On additionne les unités, puis les dizaines, avec les retenues : 2 456 + 1 378 = 3 834.' },
        { id: 'a4', type: 'number', points: 0.5, prompt: 'Calcule : 5 000 − 1 250', answer: 3750, explanation: '5 000 − 1 000 = 4 000, puis 4 000 − 250 = 3 750.' },
        { id: 'a5', type: 'number', points: 0.5, prompt: 'Calcule : 46 × 12', answer: 552, explanation: '46 × 2 = 92 et 46 × 10 = 460. 92 + 460 = 552.' },
        { id: 'a6', type: 'number', points: 0.5, prompt: 'Calcule : 84 ÷ 4', answer: 21, explanation: '80 ÷ 4 = 20 et 4 ÷ 4 = 1. Donc 84 ÷ 4 = 21.' },
        { id: 'a7', type: 'qcm', points: 0.5, prompt: 'Quelle est la plus grande fraction ?', choices: ['2/7', '5/7', '3/7'], answer: 1, explanation: 'Les parts sont de la même taille (des septièmes). 5 parts, c’est plus que 3 ou 2 parts.' },
        { id: 'a8', type: 'qcm', points: 1, prompt: 'Combien font 1/5 + 3/5 ?', choices: ['4/10', '3/5', '4/5'], answer: 2, explanation: 'On ajoute les numérateurs : 1 + 3 = 4. Le dénominateur reste 5. Cela fait 4/5.' },
      ] },
      { title: 'Géométrie et mesures (2,5 points)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'Combien de centimètres font 3 m 25 cm ?', answer: 325, unit: 'cm', explanation: '1 m = 100 cm, donc 3 m = 300 cm. 300 + 25 = 325 cm.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'Un rectangle mesure 9 cm de long et 4 cm de large. Calcule son périmètre.', answer: 26, unit: 'cm', explanation: '9 + 4 + 9 + 4 = 26 cm.' },
        { id: 'b3', type: 'tf', points: 0.5, prompt: 'Vrai ou faux : un carré a quatre angles droits.', answer: true, explanation: 'Vrai. Le carré a quatre angles droits et quatre côtés égaux.' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'Quel solide roule et n’a aucune face plane ?', choices: ['Le cube', 'La boule', 'Le cylindre'], answer: 1, explanation: 'La boule est toute ronde. Le cylindre roule aussi, mais il a deux faces planes.' },
        { id: 'b5', type: 'number', points: 0.5, prompt: 'Combien de minutes y a-t-il dans 2 heures ?', answer: 120, unit: 'min', explanation: '1 heure = 60 minutes. 2 × 60 = 120 minutes.' },
      ] },
      { title: 'Problèmes (3 points)', questions: [
        { id: 'c1', type: 'number', points: 1, prompt: '6 amis se partagent 48 noix, chacun en reçoit autant. Combien chaque ami reçoit-il de noix ?', answer: 8, unit: 'noix', explanation: 'On partage en parts égales : 48 ÷ 6 = 8, car 6 × 8 = 48.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'À Zagora, Habib a 200 DH. Il achète 5 boîtes de dattes à 24 DH la boîte. Combien paie-t-il ? Combien lui reste-t-il ? Écris tes opérations.', modelAnswer: 'Prix des dattes : 5 × 24 = 120 DH. Il lui reste : 200 − 120 = 80 DH.', explanation: 'Barème : prix payé 1 (opération 0,5 et résultat 0,5) ; argent restant 1 (opération 0,5 et résultat 0,5).' },
      ] },
    ],
  },
  {
    id: 'EX-3AP-math-3', levelId: '3AP', subjectId: 'math', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — الرِّيَاضِيَّاتُ، الْمُسْتَوَى الثَّالِثُ', lang: 'ar', durationMin: 40, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا وَاقْرَأْ كُلَّ سُؤَالٍ جَيِّدًا. اِبْدَأْ بِمَا تَعْرِفُهُ، ثُمَّ رَاجِعْ أَجْوِبَتَكَ فِي النِّهَايَةِ. خُذْ وَرَقَةً لِإِنْجَازِ الْعَمَلِيَّاتِ.',
    sections: [
      { title: 'الْأَعْدَادُ وَالْحِسَابُ (4,5 نُقَطٍ)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'اُكْتُبْ بِالْأَرْقَامِ: سِتَّةُ آلَافٍ وَثَلَاثُمِئَةٍ وَخَمْسَةٌ.', answer: 6305, explanation: '6 آلَافٍ وَ3 مِئَاتٍ وَ0 عَشَرَاتٍ وَ5 وَحَدَاتٍ: 6 305.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'مَا أَصْغَرُ عَدَدٍ؟', choices: ['7 430', '7 043', '7 403'], answer: 1, explanation: 'عَدَدُ الْآلَافِ مُتَسَاوٍ. فِي 7 043 صِفْرُ مِئَاتٍ، وَفِي الْعَدَدَيْنِ الْآخَرَيْنِ 4 مِئَاتٍ، فَهُوَ الْأَصْغَرُ.' },
        { id: 'a3', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 3 527 + 2 184', answer: 5711, explanation: 'نَجْمَعُ الْوَحَدَاتِ ثُمَّ الْعَشَرَاتِ مَعَ الِاحْتِفَاظِ: 3 527 + 2 184 = 5 711.' },
        { id: 'a4', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 4 000 − 1 600', answer: 2400, explanation: '4 000 − 1 000 = 3 000، ثُمَّ 3 000 − 600 = 2 400.' },
        { id: 'a5', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 35 × 14', answer: 490, explanation: '35 × 4 = 140 وَ35 × 10 = 350. الْمَجْمُوعُ: 140 + 350 = 490.' },
        { id: 'a6', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 96 ÷ 3', answer: 32, explanation: '90 ÷ 3 = 30 وَ6 ÷ 3 = 2. إِذَنْ 96 ÷ 3 = 32.' },
        { id: 'a7', type: 'qcm', points: 0.5, prompt: 'مَا أَكْبَرُ عَدَدٍ كَسْرِيٍّ؟', choices: ['1/2', '1/4', '1/8'], answer: 0, explanation: 'إِذَا قَسَمْنَا رَغِيفًا إِلَى جُزْأَيْنِ كَانَ الْجُزْءُ أَكْبَرَ مِمَّا لَوْ قَسَمْنَاهُ إِلَى 4 أَوْ 8. إِذَنْ 1/2 هُوَ الْأَكْبَرُ.' },
        { id: 'a8', type: 'qcm', points: 1, prompt: 'كَمْ يُسَاوِي 5/6 − 1/6؟', choices: ['4/0', '6/6', '4/6'], answer: 2, explanation: 'نَطْرَحُ الْبَسْطَيْنِ: 5 − 1 = 4، وَيَبْقَى الْمَقَامُ 6. النَّتِيجَةُ 4/6.' },
      ] },
      { title: 'الْهَنْدَسَةُ وَالْقِيَاسُ (2,5 نُقْطَةٍ)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'كَمْ g فِي 2 kg وَ300 g؟', answer: 2300, unit: 'g', explanation: '1 kg = 1 000 g، إِذَنْ 2 kg = 2 000 g. الْمَجْمُوعُ: 2 000 + 300 = 2 300 g.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'مُرَبَّعٌ طُولُ ضِلْعِهِ 7 cm. اُحْسُبْ مُحِيطَهُ.', answer: 28, unit: 'cm', explanation: 'لِلْمُرَبَّعِ 4 أَضْلَاعٍ مُتَسَاوِيَةٍ: 7 × 4 = 28 cm.' },
        { id: 'b3', type: 'tf', points: 0.5, prompt: 'صَحِيحٌ أَمْ خَطَأٌ: الزَّاوِيَةُ الْحَادَّةُ أَكْبَرُ مِنَ الزَّاوِيَةِ الْقَائِمَةِ.', answer: false, explanation: 'خَطَأٌ: الزَّاوِيَةُ الْحَادَّةُ أَصْغَرُ مِنَ الْقَائِمَةِ، وَالْمُنْفَرِجَةُ أَكْبَرُ مِنْهَا.' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'كَمْ وَجْهًا لِلْمُكَعَّبِ؟', choices: ['4', '6', '8'], answer: 1, explanation: 'لِلْمُكَعَّبِ 6 أَوْجُهٍ، وَكُلُّ وَجْهٍ مُرَبَّعٌ.' },
        { id: 'b5', type: 'number', points: 0.5, prompt: 'كَمْ دَقِيقَةً فِي 3 سَاعَاتٍ؟', answer: 180, unit: 'min', explanation: 'السَّاعَةُ 60 دَقِيقَةً. 3 × 60 = 180 دَقِيقَةً.' },
      ] },
      { title: 'الْمَسَائِلُ (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'number', points: 1, prompt: 'وَزَّعَتِ الْمُعَلِّمَةُ 36 قَلَمًا عَلَى 9 تَلَامِيذَ بِالتَّسَاوِي. كَمْ قَلَمًا أَخَذَ كُلُّ تِلْمِيذٍ؟', answer: 4, explanation: 'نُقَسِّمُ بِالتَّسَاوِي: 36 ÷ 9 = 4، لِأَنَّ 9 × 4 = 36. أَخَذَ كُلُّ تِلْمِيذٍ 4 أَقْلَامٍ.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'مَعَ إِيزَّةَ 150 دِرْهَمًا. اِشْتَرَتْ 4 قِصَصٍ، ثَمَنُ كُلِّ قِصَّةٍ 25 دِرْهَمًا. كَمْ دَفَعَتْ؟ وَكَمْ بَقِيَ مَعَهَا؟ اُكْتُبِ الْعَمَلِيَّاتِ.', modelAnswer: 'ثَمَنُ الْقِصَصِ: 4 × 25 = 100 دِرْهَمٍ. الْبَاقِي: 150 − 100 = 50 دِرْهَمًا.', explanation: 'سُلَّمُ التَّنْقِيطِ: الثَّمَنُ الْمَدْفُوعُ 1 (الْعَمَلِيَّةُ 0,5 وَالنَّتِيجَةُ 0,5)؛ الْبَاقِي 1 (الْعَمَلِيَّةُ 0,5 وَالنَّتِيجَةُ 0,5).' },
      ] },
    ],
  },
  {
    id: 'EX-3AP-francais-2', levelId: '3AP', subjectId: 'francais', title: 'Contrôle de synthèse — Français, 3e année', lang: 'fr', durationMin: 40, kind: 'controle', instructions: 'Respire et lis bien chaque question. Commence par ce que tu sais faire. Tu as le temps, et tu peux relire à la fin. Lis le texte deux fois.',
    sections: [
      { title: 'Lecture (4 points)', questions: [
        { id: 'a1', type: 'qcm', points: 1, prompt: 'Lis le texte, puis réponds.\n\n« Monsieur Brahim est facteur à Azilal. Chaque matin, il met sa casquette bleue et prend son grand sac. Il monte sur son vélo et distribue les lettres.\nAujourd’hui, il pleut. Monsieur Brahim met son manteau. Il s’arrête devant la maison de Mina.\n— Bonjour Mina ! J’ai une carte pour toi.\n— Merci, monsieur Brahim ! C’est une carte de mon amie Rachel. Elle habite à Essaouira.\nMina est très contente. »\n\nQuel est le métier de monsieur Brahim ?', choices: ['Boulanger', 'Facteur', 'Médecin'], answer: 1, explanation: 'Le texte dit : « Monsieur Brahim est facteur ». Le facteur distribue les lettres.' },
        { id: 'a2', type: 'text', points: 0.5, prompt: 'De quelle couleur est sa casquette ?', accept: ['bleue', 'bleu', 'elle est bleue'], explanation: 'Le texte dit : « il met sa casquette bleue ».' },
        { id: 'a3', type: 'tf', points: 0.5, prompt: 'Vrai ou faux : monsieur Brahim distribue les lettres en voiture.', answer: false, explanation: 'Faux. « Il monte sur son vélo. »' },
        { id: 'a4', type: 'qcm', points: 1, prompt: 'Pourquoi met-il son manteau ?', choices: ['Parce qu’il fait chaud', 'Parce qu’il dort', 'Parce qu’il pleut'], answer: 2, explanation: 'Le texte dit : « Aujourd’hui, il pleut. Monsieur Brahim met son manteau. »' },
        { id: 'a5', type: 'open', points: 1, prompt: 'Pourquoi Mina est-elle contente ? Réponds par une phrase.', modelAnswer: 'Mina est contente parce qu’elle a reçu une carte de son amie Rachel.', explanation: 'Barème : bonne raison 0,5 ; phrase complète avec majuscule et point 0,5.' },
      ] },
      { title: 'Langue (3 points)', questions: [
        { id: 'b1', type: 'text', points: 0.5, prompt: 'Complète avec le verbe « être » au présent : « Nous … amis. »', accept: ['sommes', 'nous sommes'], explanation: 'Au présent : je suis, tu es, il est, nous sommes, vous êtes, ils sont.' },
        { id: 'b2', type: 'text', points: 0.5, prompt: 'Complète avec le verbe « chanter » au présent : « Tu … bien. »', accept: ['chantes', 'tu chantes'], explanation: 'Avec « tu », le verbe du 1er groupe se termine par -es : tu chantes.' },
        { id: 'b3', type: 'text', points: 0.5, prompt: 'Mets au pluriel : « un livre ». Écris les deux mots.', accept: ['des livres'], explanation: '« Un » devient « des » et le nom prend un s : des livres.' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'Quel mot est bien écrit ?', choices: ['une chanbre', 'une chambre', 'une chembre'], answer: 1, explanation: 'Devant m, b et p, on écrit m : une chambre.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'Quel est le contraire de « propre » ?', choices: ['sale', 'petit', 'joli'], answer: 0, explanation: 'Une chose qui n’est pas propre est sale.' },
        { id: 'b6', type: 'text', points: 0.5, prompt: 'Mets à la forme négative : « Je mange. »', accept: ['Je ne mange pas'], explanation: 'On met « ne » avant le verbe et « pas » après : Je ne mange pas.' },
      ] },
      { title: 'Écriture (3 points)', questions: [
        { id: 'c1', type: 'open', points: 3, prompt: 'Écris trois ou quatre phrases sur un métier que tu aimes : son nom, le lieu de travail, les outils et pourquoi tu l’aimes.', modelAnswer: 'J’aime le métier de boulanger. Le boulanger travaille dans une boulangerie. Il utilise de la farine, de l’eau et un four. J’aime ce métier parce que le pain chaud sent bon.', explanation: 'Barème : le sujet est respecté 1 ; les phrases sont correctes 1 ; majuscules et points 0,5 ; mots bien écrits et écriture lisible 0,5.' },
      ] },
    ],
  },
  {
    id: 'EX-3AP-arabe-2', levelId: '3AP', subjectId: 'arabe', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — اللُّغَةُ الْعَرَبِيَّةُ، الْمُسْتَوَى الثَّالِثُ', lang: 'ar', durationMin: 40, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا وَاقْرَأْ كُلَّ سُؤَالٍ جَيِّدًا. اِبْدَأْ بِمَا تَعْرِفُهُ، ثُمَّ رَاجِعْ أَجْوِبَتَكَ فِي النِّهَايَةِ.',
    sections: [
      { title: 'الْقِرَاءَةُ وَالْفَهْمُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'اِقْرَأِ النَّصَّ ثُمَّ أَجِبْ.\n\n«فِي يَوْمِ الْأَحَدِ، ذَهَبَتْ رُقَيَّةُ مَعَ جَدِّهَا إِلَى الْحَقْلِ. حَمَلَ الْجَدُّ الْفَأْسَ، وَحَمَلَتْ رُقَيَّةُ شُجَيْرَةَ زَيْتُونٍ صَغِيرَةً.\nحَفَرَ الْجَدُّ حُفْرَةً، ثُمَّ وَضَعَتْ رُقَيَّةُ الشُّجَيْرَةَ فِيهَا وَسَقَتْهَا بِالْمَاءِ.\nقَالَ الْجَدُّ: «اِعْتَنِي بِهَا يَا صَغِيرَتِي، فَسَتَكْبُرُ مَعَكِ». فَرِحَتْ رُقَيَّةُ وَصَارَتْ تَزُورُ شُجَيْرَتَهَا كُلَّ أُسْبُوعٍ.»\n\nإِلَى أَيْنَ ذَهَبَتْ رُقَيَّةُ مَعَ جَدِّهَا؟', choices: ['إِلَى السُّوقِ', 'إِلَى الْحَقْلِ', 'إِلَى الْمَدْرَسَةِ'], answer: 1, explanation: 'جَاءَ فِي النَّصِّ: «ذَهَبَتْ رُقَيَّةُ مَعَ جَدِّهَا إِلَى الْحَقْلِ».' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'مَاذَا حَمَلَ الْجَدُّ؟', choices: ['الْفَأْسَ', 'الشُّجَيْرَةَ', 'السَّلَّةَ'], answer: 0, explanation: 'حَمَلَ الْجَدُّ الْفَأْسَ لِيَحْفِرَ، وَحَمَلَتْ رُقَيَّةُ الشُّجَيْرَةَ.' },
        { id: 'a3', type: 'tf', points: 0.5, prompt: 'الْجَدُّ هُوَ الَّذِي وَضَعَ الشُّجَيْرَةَ فِي الْحُفْرَةِ.', answer: false, explanation: 'خَطَأٌ: حَفَرَ الْجَدُّ الْحُفْرَةَ، وَوَضَعَتْ رُقَيَّةُ الشُّجَيْرَةَ فِيهَا.' },
        { id: 'a4', type: 'text', points: 0.5, prompt: 'فِي أَيِّ يَوْمٍ ذَهَبَتْ رُقَيَّةُ إِلَى الْحَقْلِ؟', accept: ['الأحد', 'يوم الأحد', 'في يوم الأحد', 'الاحد', 'يوم الاحد'], explanation: 'يَبْدَأُ النَّصُّ بِعِبَارَةِ «فِي يَوْمِ الْأَحَدِ».' },
        { id: 'a5', type: 'qcm', points: 1, prompt: 'مَا الْفِكْرَةُ الْعَامَّةُ لِلنَّصِّ؟', choices: ['بَيْعُ الزَّيْتُونِ فِي السُّوقِ', 'رِحْلَةٌ إِلَى الْبَحْرِ', 'غَرْسُ شُجَيْرَةِ زَيْتُونٍ وَالْعِنَايَةُ بِهَا'], answer: 2, explanation: 'يَحْكِي النَّصُّ كَيْفَ غَرَسَتْ رُقَيَّةُ وَجَدُّهَا شُجَيْرَةَ زَيْتُونٍ، وَكَيْفَ اعْتَنَتْ بِهَا.' },
        { id: 'a6', type: 'open', points: 1, prompt: 'كَيْفَ اعْتَنَتْ رُقَيَّةُ بِشُجَيْرَتِهَا؟ أَجِبْ بِجُمْلَةٍ تَامَّةٍ.', modelAnswer: 'سَقَتْ رُقَيَّةُ شُجَيْرَتَهَا بِالْمَاءِ، وَصَارَتْ تَزُورُهَا كُلَّ أُسْبُوعٍ.', explanation: 'سُلَّمُ التَّنْقِيطِ: ذِكْرُ السَّقْيِ أَوِ الزِّيَارَةِ 0,5؛ جُمْلَةٌ تَامَّةٌ 0,5.' },
      ] },
      { title: 'الدَّرْسُ اللُّغَوِيُّ (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'مَا نَوْعُ كَلِمَةِ «حَمَلَ»؟', choices: ['اِسْمٌ', 'حَرْفٌ', 'فِعْلٌ'], answer: 2, explanation: 'تَدُلُّ «حَمَلَ» عَلَى عَمَلٍ وَقَعَ فِي الْمَاضِي، فَهِيَ فِعْلٌ.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'مَا الْفَاعِلُ فِي الْجُمْلَةِ: «حَفَرَ الْجَدُّ حُفْرَةً»؟', choices: ['حَفَرَ', 'الْجَدُّ', 'حُفْرَةً'], answer: 1, explanation: 'الْجَدُّ هُوَ الَّذِي قَامَ بِالْحَفْرِ، فَهُوَ الْفَاعِلُ، وَهُوَ مَرْفُوعٌ بِالضَّمَّةِ.' },
        { id: 'b3', type: 'text', points: 0.5, prompt: 'حَوِّلِ الْفِعْلَ «لَعِبَ» إِلَى الْمُضَارِعِ: «الطِّفْلُ … بِالْكُرَةِ».', accept: ['يلعب', 'يَلْعَبُ'], explanation: 'مَعَ الْمُفْرَدِ الْغَائِبِ يَبْدَأُ الْمُضَارِعُ بِالْيَاءِ: لَعِبَ ← يَلْعَبُ.' },
        { id: 'b4', type: 'text', points: 0.5, prompt: 'هَاتِ جَمْعَ كَلِمَةِ «كِتَابٍ».', accept: ['كتب', 'كُتُبٌ', 'الكتب'], explanation: 'كِتَابٌ ← كُتُبٌ، وَهُوَ جَمْعُ تَكْسِيرٍ.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'أَكْمِلْ: «هَذَا هُوَ التِّلْمِيذُ … سَاعَدَ زَمِيلَهُ».', choices: ['الَّذِي', 'الَّتِي', 'الَّذِينَ'], answer: 0, explanation: '«التِّلْمِيذُ» مُفْرَدٌ مُذَكَّرٌ، فَنَسْتَعْمِلُ «الَّذِي».' },
        { id: 'b6', type: 'qcm', points: 0.5, prompt: 'أَيُّ كَلِمَةٍ تَبْدَأُ بِـ«ال» الشَّمْسِيَّةِ؟', choices: ['الْقَمَرُ', 'الْبَابُ', 'الشَّجَرَةُ'], answer: 2, explanation: 'فِي «الشَّجَرَةُ» لَا نَنْطِقُ اللَّامَ، وَنُشَدِّدُ الشِّينَ، فَهِيَ «ال» الشَّمْسِيَّةُ.' },
      ] },
      { title: 'التَّعْبِيرُ الْكِتَابِيُّ (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'open', points: 3, prompt: 'صِفْ صَدِيقًا أَوْ صَدِيقَةً فِي 4 جُمَلٍ: الِاسْمُ، وَالشَّكْلُ، وَالْأَخْلَاقُ، وَمَا تُحِبُّ أَنْ تَفْعَلَا مَعًا.', modelAnswer: 'صَدِيقِي اسْمُهُ فُؤَادٌ. هُوَ طَوِيلُ الْقَامَةِ وَشَعْرُهُ أَسْوَدُ. هُوَ لَطِيفٌ وَيُسَاعِدُ زُمَلَاءَهُ. نُحِبُّ أَنْ نَلْعَبَ كُرَةَ الْقَدَمِ مَعًا.', explanation: 'سُلَّمُ التَّنْقِيطِ: ذِكْرُ الْعَنَاصِرِ الْمَطْلُوبَةِ 1؛ جُمَلٌ سَلِيمَةٌ 1؛ الْإِمْلَاءُ 0,5؛ النُّقَطُ وَوُضُوحُ الْخَطِّ 0,5.' },
      ] },
    ],
  },
  {
    id: 'EX-3AP-islamique-2', levelId: '3AP', subjectId: 'islamique', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — التَّرْبِيَةُ الْإِسْلَامِيَّةُ، الْمُسْتَوَى الثَّالِثُ', lang: 'ar', durationMin: 30, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا وَاقْرَأْ كُلَّ سُؤَالٍ جَيِّدًا. اِبْدَأْ بِمَا تَعْرِفُهُ، ثُمَّ رَاجِعْ أَجْوِبَتَكَ فِي النِّهَايَةِ.',
    sections: [
      { title: 'الْقُرْآنُ الْكَرِيمُ وَالْعَقِيدَةُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'text', points: 1, prompt: 'أَتْمِمْ قَوْلَ اللَّهِ تَعَالَى: «إِنَّا أَعْطَيْنَاكَ …». (كَلِمَةٌ وَاحِدَةٌ)', accept: ['الكوثر', 'الْكَوْثَرَ'], explanation: 'قَالَ تَعَالَى: «إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ»، وَهِيَ بِدَايَةُ سُورَةِ الْكَوْثَرِ.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'بِمَاذَا أَقْسَمَ اللَّهُ فِي أَوَّلِ سُورَةِ الشَّمْسِ؟', choices: ['بِالْبَحْرِ وَأَمْوَاجِهِ', 'بِالشَّمْسِ وَضُحَاهَا', 'بِالْكِتَابِ وَالْقَلَمِ'], answer: 1, explanation: 'تَبْدَأُ السُّورَةُ بِقَوْلِهِ تَعَالَى: «وَالشَّمْسِ وَضُحَاهَا»، وَالضُّحَى ضَوْءُ الشَّمْسِ بَعْدَ طُلُوعِهَا.' },
        { id: 'a3', type: 'tf', points: 0.5, prompt: 'تُعَلِّمُنَا سُورَةُ الزَّلْزَلَةِ أَنَّ اللَّهَ يُحَاسِبُنَا عَلَى الْخَيْرِ وَالشَّرِّ وَلَوْ كَانَا قَلِيلَيْنِ.', answer: true, explanation: 'صَحِيحٌ: قَالَ تَعَالَى: «فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ».' },
        { id: 'a4', type: 'qcm', points: 1, prompt: 'مَنْ يَرْزُقُ النَّاسَ وَالْحَيَوَانَاتِ جَمِيعًا؟', choices: ['الْمَطَرُ', 'التُّجَّارُ', 'اللَّهُ الرَّزَّاقُ'], answer: 2, explanation: 'الرَّزَّاقُ اسْمٌ مِنْ أَسْمَاءِ اللَّهِ الْحُسْنَى، فَهُوَ الَّذِي يَرْزُقُ كُلَّ الْمَخْلُوقَاتِ.' },
        { id: 'a5', type: 'open', points: 1, prompt: 'اللَّهُ عَلِيمٌ خَبِيرٌ، يَعْلَمُ مَا نُسِرُّ وَمَا نُعْلِنُ. كَيْفَ يَجْعَلُكَ هَذَا تَتَصَرَّفُ عِنْدَمَا تَكُونُ وَحْدَكَ؟', modelAnswer: 'أَفْعَلُ الْخَيْرَ وَأَقُولُ الصِّدْقَ وَلَوْ كُنْتُ وَحْدِي، لِأَنَّ اللَّهَ يَعْلَمُ كُلَّ مَا أَفْعَلُهُ.', explanation: 'سُلَّمُ التَّنْقِيطِ: ذِكْرُ سُلُوكٍ حَسَنٍ 0,5؛ رَبْطُهُ بِعِلْمِ اللَّهِ 0,5.' },
      ] },
      { title: 'الِاقْتِدَاءُ وَالِاسْتِجَابَةُ (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'بِمَاذَا كَانَ أَهْلُ مَكَّةَ يُلَقِّبُونَ الرَّسُولَ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَبْلَ الْبَعْثَةِ؟', choices: ['الصَّادِقَ الْأَمِينَ', 'الشَّاعِرَ', 'الْمَلِكَ'], answer: 0, explanation: 'عُرِفَ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ بِالصِّدْقِ وَحِفْظِ الْأَمَانَاتِ، فَلُقِّبَ بِالصَّادِقِ الْأَمِينِ.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'أَيُّ عَمَلٍ فَرْضٌ مِنْ فَرَائِضِ الْوُضُوءِ؟', choices: ['الْمَضْمَضَةُ', 'غَسْلُ الْوَجْهِ', 'السِّوَاكُ'], answer: 1, explanation: 'غَسْلُ الْوَجْهِ فَرْضٌ، أَمَّا الْمَضْمَضَةُ فَمِنَ السُّنَنِ، وَالسِّوَاكُ مُسْتَحَبٌّ.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'مَاذَا نَقُولُ فِي أَذَانِ الصُّبْحِ وَلَا نَقُولُهُ فِي غَيْرِهِ؟', choices: ['اللَّهُ أَكْبَرُ', 'حَيَّ عَلَى الصَّلَاةِ', 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ'], answer: 2, explanation: 'يَزِيدُ الْمُؤَذِّنُ فِي أَذَانِ الصُّبْحِ: «الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ».' },
        { id: 'b4', type: 'tf', points: 0.5, prompt: 'يَسْتَقْبِلُ الْمُصَلِّي الْقِبْلَةَ فِي صَلَاتِهِ.', answer: true, explanation: 'صَحِيحٌ: اسْتِقْبَالُ الْقِبْلَةِ، أَيِ الْكَعْبَةِ، شَرْطٌ مِنْ شُرُوطِ الصَّلَاةِ.' },
        { id: 'b5', type: 'open', points: 1, prompt: 'اُذْكُرْ فِعْلَيْنِ مِنْ فَرَائِضِ الصَّلَاةِ.', modelAnswer: 'مِنْ فَرَائِضِ الصَّلَاةِ: تَكْبِيرَةُ الْإِحْرَامِ وَالرُّكُوعُ. وَمِنْهَا أَيْضًا قِرَاءَةُ الْفَاتِحَةِ وَالسُّجُودُ وَالسَّلَامُ.', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,5 لِكُلِّ فَرْضٍ صَحِيحٍ.' },
      ] },
      { title: 'الْقِسْطُ وَالْحِكْمَةُ (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'وَجَدَ بَشِيرٌ حَجَرًا وَسَطَ الطَّرِيقِ. مَاذَا يَفْعَلُ؟', choices: ['يُزِيلُهُ بِحَذَرٍ', 'يَتْرُكُهُ فِي مَكَانِهِ', 'يَرْمِيهِ عَلَى الْآخَرِينَ'], answer: 0, explanation: 'إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ، فَنُزِيلُ مَا يُؤْذِي النَّاسَ مَعَ الِانْتِبَاهِ إِلَى سَلَامَتِنَا.' },
        { id: 'c2', type: 'tf', points: 0.5, prompt: 'الْمُسْلِمُ يَحْفَظُ لِسَانَهُ مِنَ السَّبِّ وَالْكَذِبِ.', answer: true, explanation: 'صَحِيحٌ: يَقُولُ الْمُسْلِمُ كَلَامًا طَيِّبًا أَوْ يَصْمُتُ.' },
        { id: 'c3', type: 'open', points: 2, prompt: 'أَخَذَ زَمِيلُكَ قَلَمَكَ دُونَ إِذْنٍ، ثُمَّ أَعَادَهُ وَاعْتَذَرَ. مَاذَا تَفْعَلُ؟ وَلِمَاذَا؟', modelAnswer: 'أَقْبَلُ اعْتِذَارَهُ وَأُسَامِحُهُ، وَأَطْلُبُ مِنْهُ بِلُطْفٍ أَنْ يَسْتَأْذِنَ فِي الْمَرَّةِ الْقَادِمَةِ. فَدِينُنَا يَدْعُونَا إِلَى الْعَفْوِ وَالتَّسَامُحِ، وَالْعَفْوُ يَزِيدُ الْمَحَبَّةَ بَيْنَنَا.', explanation: 'سُلَّمُ التَّنْقِيطِ: ذِكْرُ الْمُسَامَحَةِ 1؛ تَعْلِيلٌ مُنَاسِبٌ 1.' },
      ] },
    ],
  },
  {
    id: 'EX-3AP-eveil-2', levelId: '3AP', subjectId: 'eveil', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — النَّشَاطُ الْعِلْمِيُّ، الْمُسْتَوَى الثَّالِثُ', lang: 'ar', durationMin: 35, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا وَاقْرَأْ كُلَّ سُؤَالٍ جَيِّدًا. اِبْدَأْ بِمَا تَعْرِفُهُ، ثُمَّ رَاجِعْ أَجْوِبَتَكَ فِي النِّهَايَةِ.',
    sections: [
      { title: 'جِسْمِي وَالْكَائِنَاتُ الْحَيَّةُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'qcm', points: 0.5, prompt: 'مَاذَا يَحْدُثُ لِلْقَفَصِ الصَّدْرِيِّ عِنْدَ الشَّهِيقِ؟', choices: ['يَتَّسِعُ', 'يَضِيقُ', 'لَا يَتَغَيَّرُ'], answer: 0, explanation: 'عِنْدَ الشَّهِيقِ يَدْخُلُ الْهَوَاءُ إِلَى الرِّئَتَيْنِ فَيَتَّسِعُ الْقَفَصُ الصَّدْرِيُّ.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'أَيُّ وَجْبَةٍ مُتَوَازِنَةٌ؟', choices: ['حَلْوَى وَمَشْرُوبٌ غَازِيٌّ', 'خُبْزٌ وَسَمَكٌ وَخُضَرٌ وَفَاكِهَةٌ', 'بَطَاطِسُ مَقْلِيَّةٌ فَقَطْ'], answer: 1, explanation: 'الْوَجْبَةُ الْمُتَوَازِنَةُ تَضُمُّ أَغْذِيَةً مِنْ مَجْمُوعَاتٍ مُخْتَلِفَةٍ.' },
        { id: 'a3', type: 'tf', points: 0.5, prompt: 'الْعِظَامُ وَالْعَضَلَاتُ تَعْمَلُ مَعًا لِيَتَحَرَّكَ الْجِسْمُ.', answer: true, explanation: 'صَحِيحٌ: تَنْقَبِضُ الْعَضَلَاتُ فَتُحَرِّكُ الْعِظَامَ.' },
        { id: 'a4', type: 'qcm', points: 0.5, prompt: 'أَيُّ حَيَوَانٍ بَيُوضٌ؟', choices: ['الْبَقَرَةُ', 'الْقِطَّةُ', 'الْحَمَامَةُ'], answer: 2, explanation: 'الْحَمَامَةُ تَضَعُ الْبَيْضَ، أَمَّا الْبَقَرَةُ وَالْقِطَّةُ فَتَلِدَانِ.' },
        { id: 'a5', type: 'qcm', points: 0.5, prompt: 'مَا السِّلْسِلَةُ الْغِذَائِيَّةُ الصَّحِيحَةُ؟', choices: ['أَسَدٌ ← عُشْبٌ ← غَزَالٌ', 'عُشْبٌ ← غَزَالٌ ← أَسَدٌ', 'غَزَالٌ ← أَسَدٌ ← عُشْبٌ'], answer: 1, explanation: 'يَأْكُلُ الْغَزَالُ الْعُشْبَ، ثُمَّ يَأْكُلُ الْأَسَدُ الْغَزَالَ. يَعْنِي السَّهْمُ: «يُؤْكَلُ مِنْ طَرَفِ».' },
        { id: 'a6', type: 'open', points: 1.5, prompt: 'اُذْكُرْ ثَلَاثَ حَاجَاتٍ ضَرُورِيَّةٍ لِتَنْمُوَ النَّبْتَةُ.', modelAnswer: 'تَحْتَاجُ النَّبْتَةُ إِلَى الْمَاءِ وَالضَّوْءِ وَالْهَوَاءِ. وَتَأْخُذُ الْأَمْلَاحَ الْمَعْدِنِيَّةَ مِنَ التُّرْبَةِ.', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,5 لِكُلِّ حَاجَةٍ صَحِيحَةٍ.' },
      ] },
      { title: 'الْمَادَّةُ وَالطَّاقَةُ (4 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'مَاذَا يَحْدُثُ لِقِطْعَةِ ثَلْجٍ تَحْتَ الشَّمْسِ؟', choices: ['تَنْصَهِرُ', 'تَتَجَمَّدُ', 'تَكْبُرُ'], answer: 0, explanation: 'تُسَخِّنُ الشَّمْسُ الثَّلْجَ فَيَتَحَوَّلُ مِنَ الْحَالَةِ الصُّلْبَةِ إِلَى الْحَالَةِ السَّائِلَةِ: هَذَا هُوَ الِانْصِهَارُ.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'بِأَيِّ أَدَاةٍ نَقِيسُ دَرَجَةَ الْحَرَارَةِ؟', choices: ['بِالْمِيزَانِ', 'بِالْمِسْطَرَةِ', 'بِالْمِحْرَارِ'], answer: 2, explanation: 'الْمِحْرَارُ يَقِيسُ دَرَجَةَ الْحَرَارَةِ، وَالْمِيزَانُ يَقِيسُ الْكُتْلَةَ، وَالْمِسْطَرَةُ تَقِيسُ الطُّولَ.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'أَيُّ جِسْمٍ يَجْذِبُهُ الْمِغْنَاطِيسُ؟', choices: ['مِمْحَاةٌ', 'مِسْمَارٌ مِنْ حَدِيدٍ', 'كَأْسٌ مِنْ زُجَاجٍ'], answer: 1, explanation: 'يَجْذِبُ الْمِغْنَاطِيسُ الْأَجْسَامَ الَّتِي تَحْتَوِي عَلَى الْحَدِيدِ.' },
        { id: 'b4', type: 'tf', points: 0.5, prompt: 'يُمْكِنُنِي أَنْ أَلْمِسَ الْمَقْبِسَ الْكَهْرَبَائِيَّ بِيَدٍ مُبَلَّلَةٍ.', answer: false, explanation: 'خَطَأٌ: هَذَا خَطِيرٌ جِدًّا، لِأَنَّ الْمَاءَ يُسَهِّلُ مُرُورَ الْكَهْرَبَاءِ إِلَى الْجِسْمِ.' },
        { id: 'b5', type: 'qcm', points: 0.5, prompt: 'مَتَى يَتَكَوَّنُ الظِّلُّ؟', choices: ['عِنْدَمَا يَحْجُبُ جِسْمٌ مُعْتِمٌ الضَّوْءَ', 'عِنْدَمَا يَغِيبُ كُلُّ ضَوْءٍ', 'عِنْدَمَا يَمُرُّ الضَّوْءُ مِنَ الزُّجَاجِ'], answer: 0, explanation: 'لَا يَمُرُّ الضَّوْءُ عَبْرَ الْجِسْمِ الْمُعْتِمِ، فَيَظْهَرُ خَلْفَهُ ظِلٌّ.' },
        { id: 'b6', type: 'open', points: 1.5, prompt: 'عِنْدَكَ كَأْسُ مَاءٍ فِيهِ رَمْلٌ. كَيْفَ تَفْصِلُ الرَّمْلَ عَنِ الْمَاءِ؟', modelAnswer: 'أَتْرُكُ الْكَأْسَ حَتَّى يَنْزِلَ الرَّمْلُ إِلَى الْأَسْفَلِ، ثُمَّ أَصُبُّ الْمَاءَ فِي إِنَاءٍ آخَرَ عَبْرَ وَرَقِ التَّرْشِيحِ، فَيَبْقَى الرَّمْلُ فَوْقَ الْوَرَقِ.', explanation: 'سُلَّمُ التَّنْقِيطِ: ذِكْرُ التَّرْسِيبِ أَوِ التَّرْشِيحِ 0,75؛ شَرْحُ مَا يَحْدُثُ 0,75.' },
      ] },
      { title: 'الْأَرْضُ وَالطَّقْسُ (نُقْطَتَانِ)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'لِمَاذَا يَتَعَاقَبُ اللَّيْلُ وَالنَّهَارُ؟', choices: ['لِأَنَّ الشَّمْسَ تَنْطَفِئُ', 'لِأَنَّ الْأَرْضَ تَدُورُ حَوْلَ نَفْسِهَا', 'لِأَنَّ السُّحُبَ تُغَطِّي السَّمَاءَ'], answer: 1, explanation: 'تَدُورُ الْأَرْضُ حَوْلَ نَفْسِهَا، فَيَكُونُ النَّهَارُ فِي الْجِهَةِ الْمُقَابِلَةِ لِلشَّمْسِ وَاللَّيْلُ فِي الْجِهَةِ الْأُخْرَى.' },
        { id: 'c2', type: 'tf', points: 0.5, prompt: 'تُشِيرُ دَوَّارَةُ الرِّيَاحِ إِلَى اتِّجَاهِ الرِّيحِ.', answer: true, explanation: 'صَحِيحٌ: تَدُورُ الدَّوَّارَةُ وَتُبَيِّنُ مِنْ أَيِّ جِهَةٍ تَهُبُّ الرِّيحُ.' },
        { id: 'c3', type: 'open', points: 1, prompt: 'كَيْفَ هُوَ الطَّقْسُ الْيَوْمَ فِي مَدِينَتِكَ أَوْ قَرْيَتِكَ؟ اُكْتُبْ جُمْلَتَيْنِ.', modelAnswer: 'السَّمَاءُ الْيَوْمَ غَائِمَةٌ وَالْجَوُّ بَارِدٌ. تَهُبُّ رِيحٌ خَفِيفَةٌ.', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,5 لِكُلِّ جُمْلَةٍ تَصِفُ عُنْصُرًا مِنْ عَنَاصِرِ الطَّقْسِ (السَّمَاءُ، الْحَرَارَةُ، الرِّيحُ، الْمَطَرُ).' },
      ] },
    ],
  },
  {
    id: 'EX-2AP-math-2', levelId: '2AP', subjectId: 'math', title: 'Contrôle de synthèse — Mathématiques, 2e année', lang: 'fr', durationMin: 35, kind: 'controle', instructions: 'Respire bien. Lis doucement chaque question. Commence par ce que tu sais faire. Un adulte peut te lire les consignes. Prends une feuille pour poser tes opérations.',
    sections: [
      { title: 'Les nombres (3 points)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'Écris en chiffres : trois cent quarante-deux.', answer: 342, explanation: '3 centaines, 4 dizaines, 2 unités : 342.' },
        { id: 'a2', type: 'number', points: 0.5, prompt: 'Dans 568, quel est le chiffre des dizaines ?', answer: 6, explanation: '568, c’est 5 centaines, 6 dizaines et 8 unités.' },
        { id: 'a3', type: 'qcm', points: 1, prompt: 'Quel est le plus grand nombre ?', choices: ['397', '379', '793'], answer: 2, explanation: '793 a 7 centaines. Les autres ont 3 centaines. 793 est le plus grand.' },
        { id: 'a4', type: 'number', points: 1, prompt: 'Continue : 210, 220, 230, …', answer: 240, explanation: 'On ajoute 10 à chaque fois : 230 + 10 = 240.' },
      ] },
      { title: 'Le calcul (3 points)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'Calcule : 245 + 138', answer: 383, explanation: '5 + 8 = 13 : je pose 3 et je retiens 1. Le total est 383.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'Calcule : 372 − 145', answer: 227, explanation: 'Je commence par les unités, avec une retenue : 372 − 145 = 227.' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'Calcule : 5 × 7', answer: 35, explanation: '5 × 7, c’est 7 fois 5 : 35.' },
        { id: 'b4', type: 'number', points: 0.5, prompt: 'Calcule : 8 × 6', answer: 48, explanation: '8 × 5 = 40, puis 40 + 8 = 48.' },
        { id: 'b5', type: 'number', points: 1, prompt: 'Calcule : 23 × 3', answer: 69, explanation: '3 × 3 = 9 et 20 × 3 = 60. 60 + 9 = 69.' },
      ] },
      { title: 'Mesures et formes (2 points)', questions: [
        { id: 'c1', type: 'number', points: 0.5, prompt: '1 mètre, c’est combien de centimètres ?', answer: 100, unit: 'cm', explanation: '1 m = 100 cm.' },
        { id: 'c2', type: 'qcm', points: 0.5, prompt: 'Combien de côtés a un triangle ?', choices: ['4', '3', '2'], answer: 1, explanation: 'Un triangle a 3 côtés et 3 sommets.' },
        { id: 'c3', type: 'number', points: 1, prompt: 'Tu as un billet de 50 DH et deux pièces de 10 DH. Combien as-tu ?', answer: 70, unit: 'DH', explanation: '10 + 10 = 20 et 50 + 20 = 70 DH.' },
      ] },
      { title: 'Petit problème (2 points)', questions: [
        { id: 'd1', type: 'open', points: 2, prompt: 'Akram a 4 boîtes. Il y a 6 crayons dans chaque boîte. Il donne 5 crayons à sa sœur. Combien de crayons lui reste-t-il ? Écris tes calculs.', modelAnswer: '4 × 6 = 24 crayons. 24 − 5 = 19. Il lui reste 19 crayons.', explanation: 'Barème : 1 point pour 4 × 6 = 24 ; 1 point pour 24 − 5 = 19. Un dessin juste qui aide à trouver est accepté.' },
      ] },
    ],
  },
  {
    id: 'EX-2AP-math-3', levelId: '2AP', subjectId: 'math', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — الرِّيَاضِيَّاتُ، الْمُسْتَوَى الثَّانِي', lang: 'ar', durationMin: 35, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ. خُذْ وَرَقَةً لِلْعَمَلِيَّاتِ.',
    sections: [
      { title: 'الْأَعْدَادُ (3 نُقَطٍ)', questions: [
        { id: 'a1', type: 'number', points: 0.5, prompt: 'اُكْتُبْ بِالْأَرْقَامِ: أَرْبَعُمِئَةٍ وَسَبْعَةٌ وَعِشْرُونَ.', answer: 427, explanation: '4 مِئَاتٍ وَ2 عَشَرَاتٍ وَ7 وَحَدَاتٍ: 427.' },
        { id: 'a2', type: 'number', points: 0.5, prompt: 'مَا رَقْمُ الْمِئَاتِ فِي الْعَدَدِ 835؟', answer: 8, explanation: '835 هُوَ 8 مِئَاتٍ وَ3 عَشَرَاتٍ وَ5 وَحَدَاتٍ.' },
        { id: 'a3', type: 'qcm', points: 1, prompt: 'مَا أَصْغَرُ عَدَدٍ؟', choices: ['264', '462', '246'], answer: 2, explanation: 'فِي 264 وَ246 مِئَتَانِ. 4 عَشَرَاتٍ أَقَلُّ مِنْ 6 عَشَرَاتٍ، إِذَنْ 246 هُوَ الْأَصْغَرُ.' },
        { id: 'a4', type: 'number', points: 1, prompt: 'أَكْمِلْ: 300، 400، 500، …', answer: 600, explanation: 'نُضِيفُ 100 كُلَّ مَرَّةٍ: 500 + 100 = 600.' },
      ] },
      { title: 'الْحِسَابُ (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 326 + 147', answer: 473, explanation: '6 + 7 = 13: أَكْتُبُ 3 وَأَحْتَفِظُ بِـ1. الْمَجْمُوعُ 473.' },
        { id: 'b2', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 581 − 234', answer: 347, explanation: 'أَبْدَأُ بِالْوَحَدَاتِ مَعَ الِاحْتِفَاظِ: 581 − 234 = 347.' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 4 × 9', answer: 36, explanation: '4 × 10 = 40، ثُمَّ 40 − 4 = 36.' },
        { id: 'b4', type: 'number', points: 0.5, prompt: 'اُحْسُبْ: 7 × 5', answer: 35, explanation: 'نَعُدُّ خَمْسَةً خَمْسَةً 7 مَرَّاتٍ: 5، 10، 15، 20، 25، 30، 35.' },
        { id: 'b5', type: 'number', points: 1, prompt: 'اُحْسُبْ: 42 × 2', answer: 84, explanation: '2 × 2 = 4 وَ40 × 2 = 80. الْمَجْمُوعُ 84.' },
      ] },
      { title: 'الْقِيَاسُ وَالْأَشْكَالُ (نُقْطَتَانِ)', questions: [
        { id: 'c1', type: 'number', points: 0.5, prompt: 'كَمْ g فِي 1 kg؟', answer: 1000, unit: 'g', explanation: '1 kg = 1000 g.' },
        { id: 'c2', type: 'qcm', points: 0.5, prompt: 'مَا الشَّكْلُ الَّذِي أَضْلَاعُهُ الْأَرْبَعَةُ مُتَسَاوِيَةٌ وَزَوَايَاهُ قَائِمَةٌ؟', choices: ['الْمُرَبَّعُ', 'الْمُثَلَّثُ', 'الْقُرْصُ'], answer: 0, explanation: 'لِلْمُرَبَّعِ 4 أَضْلَاعٍ مُتَسَاوِيَةٍ وَ4 زَوَايَا قَائِمَةٍ.' },
        { id: 'c3', type: 'number', points: 1, prompt: 'عِنْدَكَ وَرَقَةُ 20 دِرْهَمًا وَثَلَاثُ قِطَعٍ مِنْ 5 دَرَاهِمَ. كَمْ دِرْهَمًا عِنْدَكَ؟', answer: 35, unit: 'دِرْهَمًا', explanation: '3 × 5 = 15، ثُمَّ 20 + 15 = 35 دِرْهَمًا.' },
      ] },
      { title: 'مَسْأَلَةٌ (نُقْطَتَانِ)', questions: [
        { id: 'd1', type: 'open', points: 2, prompt: 'عِنْدَ صَفِيَّةَ 3 سِلَالٍ. فِي كُلِّ سَلَّةٍ 8 بُرْتُقَالَاتٍ. أَكَلَتِ الْأُسْرَةُ 6 بُرْتُقَالَاتٍ. كَمْ بُرْتُقَالَةً بَقِيَتْ؟ اُكْتُبِ الْعَمَلِيَّاتِ.', modelAnswer: '3 × 8 = 24 بُرْتُقَالَةً. 24 − 6 = 18. بَقِيَتْ 18 بُرْتُقَالَةً.', explanation: 'سُلَّمُ التَّنْقِيطِ: نُقْطَةٌ لِلْعَمَلِيَّةِ 3 × 8 = 24، وَنُقْطَةٌ لِلْعَمَلِيَّةِ 24 − 6 = 18. يُقْبَلُ رَسْمٌ صَحِيحٌ يُوصِلُ إِلَى الْجَوَابِ.' },
      ] },
    ],
  },
  {
    id: 'EX-2AP-francais-2', levelId: '2AP', subjectId: 'francais', title: 'Contrôle de synthèse — Français, 2e année', lang: 'fr', durationMin: 30, kind: 'controle', instructions: 'Respire bien. Lis doucement chaque question. Commence par ce que tu sais faire. Un adulte peut te lire les consignes.',
    sections: [
      { title: 'Je lis et je comprends (4 points)', questions: [
        { id: 'a1', type: 'qcm', points: 1, prompt: 'Lis le texte, puis réponds.\n\n« Hanae a un petit chat. Il est blanc. Il s’appelle Coco.\nLe matin, Coco boit du lait. Puis il joue avec une balle rouge.\nLe soir, il dort sur le tapis. »\n\nQuel animal a Hanae ?', choices: ['Un chien', 'Un chat', 'Un lapin'], answer: 1, explanation: 'Le texte dit : « Hanae a un petit chat. »' },
        { id: 'a2', type: 'text', points: 1, prompt: 'De quelle couleur est le chat ?', accept: ['blanc', 'il est blanc', 'le chat est blanc'], explanation: 'Le texte dit : « Il est blanc. »' },
        { id: 'a3', type: 'tf', points: 1, prompt: 'Vrai ou faux : Coco joue avec une balle rouge.', answer: true, explanation: 'Vrai. C’est écrit : « il joue avec une balle rouge ».' },
        { id: 'a4', type: 'qcm', points: 1, prompt: 'Où dort Coco ?', choices: ['Sur le tapis', 'Sur le lit', 'Dans le jardin'], answer: 0, explanation: 'Le texte dit : « il dort sur le tapis ».' },
      ] },
      { title: 'J’utilise les mots et les sons (3 points)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'Dans quel mot entends-tu « ou » ?', choices: ['lune', 'mouton', 'robe'], answer: 1, explanation: 'Dans « mouton », on entend « ou » : m-ou-ton.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'Quel mot va avec « une » ?', choices: ['livre', 'stylo', 'école'], answer: 2, explanation: 'On dit : une école, un livre, un stylo.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'Complète : « J’ai trois … »', choices: ['pommes', 'pomme', 'la pomme'], answer: 0, explanation: 'Il y a trois pommes : on ajoute un s.' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'Complète : « … m’appelle Ayman. »', choices: ['Tu', 'Je', 'Il'], answer: 1, explanation: 'Quand je parle de moi, je dis : Je m’appelle…' },
        { id: 'b5', type: 'text', points: 1, prompt: 'Complète la syllabe qui manque : « Un …val mange de l’herbe. »', accept: ['che', 'cheval', 'un cheval'], explanation: 'Le mot est « cheval ». Les lettres c et h font le son « ch ».' },
      ] },
      { title: 'J’écris (3 points)', questions: [
        { id: 'c1', type: 'open', points: 1, prompt: 'Remets les mots en ordre et écris la phrase : mange – Le – du pain – garçon.', modelAnswer: 'Le garçon mange du pain.', explanation: 'Barème : ordre des mots 0,5 ; majuscule et point 0,5.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'Écris deux phrases sur un animal que tu aimes.', modelAnswer: 'J’aime le lapin. Il est gris et il mange des carottes.', explanation: 'Barème : 1 point par phrase (sens 0,5 ; mots lisibles, majuscule et point 0,5).' },
      ] },
    ],
  },
  {
    id: 'EX-2AP-arabe-2', levelId: '2AP', subjectId: 'arabe', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — اللُّغَةُ الْعَرَبِيَّةُ، الْمُسْتَوَى الثَّانِي', lang: 'ar', durationMin: 35, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ.',
    sections: [
      { title: 'أَقْرَأُ وَأَفْهَمُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'qcm', points: 1, prompt: 'اِقْرَأِ النَّصَّ ثُمَّ أَجِبْ.\n\n«اِسْتَيْقَظَ حَبِيبٌ بَاكِرًا. غَسَلَ وَجْهَهُ وَأَكَلَ فَطُورَهُ. حَمَلَ مِحْفَظَتَهُ وَذَهَبَ إِلَى الْمَدْرَسَةِ.\nفِي الطَّرِيقِ، وَجَدَ عُصْفُورًا صَغِيرًا تَحْتَ شَجَرَةٍ. وَضَعَهُ حَبِيبٌ فِي الْعُشِّ بِمُسَاعَدَةِ الْحَارِسِ. غَرَّدَ الْعُصْفُورُ، فَفَرِحَ حَبِيبٌ.»\n\nإِلَى أَيْنَ ذَهَبَ حَبِيبٌ؟', choices: ['إِلَى السُّوقِ', 'إِلَى الْبَحْرِ', 'إِلَى الْمَدْرَسَةِ'], answer: 2, explanation: 'فِي النَّصِّ: «حَمَلَ مِحْفَظَتَهُ وَذَهَبَ إِلَى الْمَدْرَسَةِ».' },
        { id: 'a2', type: 'text', points: 1, prompt: 'مَاذَا وَجَدَ حَبِيبٌ تَحْتَ الشَّجَرَةِ؟', accept: ['عصفورا', 'عُصْفُورًا', 'عصفور', 'عصفورا صغيرا', 'العصفور', 'وجد عصفورا', 'وجد عصفورا صغيرا'], explanation: 'فِي النَّصِّ: «وَجَدَ عُصْفُورًا صَغِيرًا تَحْتَ شَجَرَةٍ».' },
        { id: 'a3', type: 'tf', points: 1, prompt: 'تَرَكَ حَبِيبٌ الْعُصْفُورَ عَلَى الْأَرْضِ.', answer: false, explanation: 'خَطَأٌ: وَضَعَهُ فِي الْعُشِّ بِمُسَاعَدَةِ الْحَارِسِ.' },
        { id: 'a4', type: 'qcm', points: 1, prompt: 'مَاذَا فَعَلَ حَبِيبٌ أَوَّلًا؟', choices: ['ذَهَبَ إِلَى الْمَدْرَسَةِ', 'غَسَلَ وَجْهَهُ', 'وَجَدَ الْعُصْفُورَ'], answer: 1, explanation: 'اِسْتَيْقَظَ ثُمَّ غَسَلَ وَجْهَهُ، ثُمَّ أَكَلَ فَطُورَهُ، ثُمَّ ذَهَبَ إِلَى الْمَدْرَسَةِ.' },
      ] },
      { title: 'لُغَتِي (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'أَكْمِلْ: «… بِنْتٌ مُجْتَهِدَةٌ».', choices: ['هَذَا', 'هَذِهِ', 'هَذَانِ'], answer: 1, explanation: '«بِنْتٌ» مُفْرَدٌ مُؤَنَّثٌ، فَنَقُولُ: هَذِهِ بِنْتٌ.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'أَكْمِلْ: «أَنَا … الدَّرْسَ».', choices: ['أَكْتُبُ', 'تَكْتُبُ', 'يَكْتُبُ'], answer: 0, explanation: 'مَعَ «أَنَا» يَبْدَأُ الْفِعْلُ الْمُضَارِعُ بِالْهَمْزَةِ: أَنَا أَكْتُبُ.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'أَيُّ كَلِمَةٍ فِيهَا لَامٌ قَمَرِيَّةٌ؟', choices: ['الشَّمْسُ', 'النَّجْمُ', 'الْقَمَرُ'], answer: 2, explanation: 'نَنْطِقُ اللَّامَ فِي «الْقَمَرُ»، وَلَا نَنْطِقُهَا فِي «الشَّمْسُ» وَ«النَّجْمُ».' },
        { id: 'b4', type: 'qcm', points: 0.5, prompt: 'كَيْفَ نَقُولُ لِكِتَابَيْنِ اثْنَيْنِ؟', choices: ['كُتُبٌ', 'كِتَابَانِ', 'كِتَابٌ'], answer: 1, explanation: 'الْمُثَنَّى يَدُلُّ عَلَى اثْنَيْنِ: كِتَابَانِ.' },
        { id: 'b5', type: 'text', points: 1, prompt: 'هَاتِ ضِدَّ كَلِمَةِ «كَبِيرٍ».', accept: ['صغير', 'صَغِيرٌ', 'الصغير'], explanation: 'الضِّدُّ هُوَ الْعَكْسُ: كَبِيرٌ وَصَغِيرٌ.' },
      ] },
      { title: 'أَكْتُبُ (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'open', points: 1, prompt: 'رَتِّبِ الْكَلِمَاتِ وَاكْتُبِ الْجُمْلَةَ: الْحَلِيبَ – الطِّفْلُ – شَرِبَ.', modelAnswer: 'شَرِبَ الطِّفْلُ الْحَلِيبَ.', explanation: 'سُلَّمُ التَّنْقِيطِ: تَرْتِيبُ الْكَلِمَاتِ 0,5؛ كِتَابَةٌ وَاضِحَةٌ وَنُقْطَةٌ فِي النِّهَايَةِ 0,5. يُقْبَلُ أَيْضًا: الطِّفْلُ شَرِبَ الْحَلِيبَ.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'اُكْتُبْ جُمْلَتَيْنِ تَصِفُ فِيهِمَا صَدِيقَكَ أَوْ صَدِيقَتَكَ.', modelAnswer: 'صَدِيقَتِي اسْمُهَا دُنْيَا. هِيَ لَطِيفَةٌ وَشَعْرُهَا طَوِيلٌ.', explanation: 'سُلَّمُ التَّنْقِيطِ: نُقْطَةٌ لِكُلِّ جُمْلَةٍ (الْمَعْنَى 0,5؛ الْكِتَابَةُ 0,5).' },
      ] },
    ],
  },
  {
    id: 'EX-2AP-islamique-2', levelId: '2AP', subjectId: 'islamique', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — التَّرْبِيَةُ الْإِسْلَامِيَّةُ، الْمُسْتَوَى الثَّانِي', lang: 'ar', durationMin: 30, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ.',
    sections: [
      { title: 'الْقُرْآنُ وَالْعَقِيدَةُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'text', points: 1, prompt: 'أَكْمِلْ: «إِذَا جَاءَ نَصْرُ اللَّهِ وَ…». (كَلِمَةٌ وَاحِدَةٌ)', accept: ['الفتح', 'والفتح', 'الْفَتْحُ'], explanation: 'قَالَ تَعَالَى فِي سُورَةِ النَّصْرِ: «إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ».' },
        { id: 'a2', type: 'qcm', points: 1, prompt: 'أَيُّ سُورَةٍ تَبْدَأُ بِـ«أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ»؟', choices: ['سُورَةُ الْعَصْرِ', 'سُورَةُ الشَّرْحِ', 'سُورَةُ الْمَاعُونِ'], answer: 1, explanation: 'هَذِهِ أَوَّلُ آيَةٍ فِي سُورَةِ الشَّرْحِ.' },
        { id: 'a3', type: 'qcm', points: 1, prompt: 'مَنْ خَلَقَ السَّمَاءَ وَالْأَرْضَ؟', choices: ['اللَّهُ', 'الْإِنْسَانُ', 'الشَّمْسُ'], answer: 0, explanation: 'اللَّهُ هُوَ الْخَالِقُ، خَلَقَ كُلَّ شَيْءٍ.' },
        { id: 'a4', type: 'tf', points: 1, prompt: 'اللَّهُ يَسْمَعُنِي وَيَرَانِي فِي كُلِّ مَكَانٍ.', answer: true, explanation: 'صَحِيحٌ: اللَّهُ هُوَ السَّمِيعُ الْبَصِيرُ.' },
      ] },
      { title: 'الرَّسُولُ وَالصَّلَاةُ (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'أَيْنَ وُلِدَ الرَّسُولُ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ؟', choices: ['فِي الْمَدِينَةِ', 'فِي الْقُدْسِ', 'فِي مَكَّةَ'], answer: 2, explanation: 'وُلِدَ الرَّسُولُ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ فِي مَكَّةَ الْمُكَرَّمَةِ فِي عَامِ الْفِيلِ.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'مَاذَا كَانَ الرَّسُولُ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ يَرْعَى فِي صِغَرِهِ؟', choices: ['الْغَنَمَ', 'الْخُيُولَ', 'الْبَقَرَ'], answer: 0, explanation: 'كَانَ يَرْعَى الْغَنَمَ، فَتَعَلَّمَ الصَّبْرَ وَالرَّحْمَةَ وَالْعَمَلَ.' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'كَمْ صَلَاةً مَفْرُوضَةً فِي الْيَوْمِ؟', answer: 5, explanation: '5 صَلَوَاتٍ: الصُّبْحُ وَالظُّهْرُ وَالْعَصْرُ وَالْمَغْرِبُ وَالْعِشَاءُ.' },
        { id: 'b4', type: 'number', points: 0.5, prompt: 'كَمْ رَكْعَةً فِي صَلَاةِ الْمَغْرِبِ؟', answer: 3, explanation: 'صَلَاةُ الْمَغْرِبِ 3 رَكَعَاتٍ.' },
        { id: 'b5', type: 'qcm', points: 1, prompt: 'مَاذَا نَقُولُ فِي الرُّكُوعِ؟', choices: ['السَّلَامُ عَلَيْكُمْ', 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', 'بِسْمِ اللَّهِ'], answer: 1, explanation: 'نَقُولُ فِي الرُّكُوعِ: سُبْحَانَ رَبِّيَ الْعَظِيمِ، وَفِي السُّجُودِ: سُبْحَانَ رَبِّيَ الْأَعْلَى.' },
      ] },
      { title: 'سُلُوكِي (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'tf', points: 1, prompt: 'آكُلُ بِيَدِي الْيُمْنَى وَأَقُولُ «بِسْمِ اللَّهِ» قَبْلَ الْأَكْلِ.', answer: true, explanation: 'صَحِيحٌ: هَذَا مِنْ آدَابِ الْأَكْلِ فِي الْإِسْلَامِ.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'كَيْفَ تُسَاعِدُ عَلَى نَظَافَةِ بَيْتِكَ؟ اُذْكُرْ عَمَلَيْنِ.', modelAnswer: 'أُرَتِّبُ أَلْعَابِي، وَأَضَعُ الْأَزْبَالَ فِي سَلَّةِ الْمُهْمَلَاتِ.', explanation: 'سُلَّمُ التَّنْقِيطِ: نُقْطَةٌ لِكُلِّ عَمَلٍ مُنَاسِبٍ. يُقْبَلُ الْجَوَابُ الشَّفَهِيُّ.' },
      ] },
    ],
  },
  {
    id: 'EX-2AP-eveil-2', levelId: '2AP', subjectId: 'eveil', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — النَّشَاطُ الْعِلْمِيُّ، الْمُسْتَوَى الثَّانِي', lang: 'ar', durationMin: 30, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ.',
    sections: [
      { title: 'النَّبَاتَاتُ وَالْحَيَوَانَاتُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'qcm', points: 1, prompt: 'أَيُّ جُزْءٍ مِنَ النَّبْتَةِ يُوجَدُ تَحْتَ الْأَرْضِ؟', choices: ['الْجُذُورُ', 'الْأَزْهَارُ', 'الْأَوْرَاقُ'], answer: 0, explanation: 'الْجُذُورُ تُثَبِّتُ النَّبْتَةَ فِي التُّرْبَةِ وَتَمْتَصُّ الْمَاءَ.' },
        { id: 'a2', type: 'qcm', points: 0.5, prompt: 'مَاذَا نَأْكُلُ مِنْ نَبْتَةِ الْجَزَرِ؟', choices: ['الزَّهْرَةَ', 'الْجَذْرَ', 'الْبَذْرَةَ'], answer: 1, explanation: 'الْجَزَرَةُ جَذْرٌ يَنْمُو تَحْتَ الْأَرْضِ.' },
        { id: 'a3', type: 'qcm', points: 0.5, prompt: 'أَيْنَ تَعِيشُ السَّمَكَةُ؟', choices: ['فِي الْهَوَاءِ', 'فِي الْيَابِسَةِ', 'فِي الْمَاءِ'], answer: 2, explanation: 'تَعِيشُ السَّمَكَةُ فِي الْمَاءِ وَتَتَنَفَّسُ بِالْخَيَاشِيمِ.' },
        { id: 'a4', type: 'tf', points: 1, prompt: 'الطَّائِرُ يَطِيرُ بِجَنَاحَيْهِ.', answer: true, explanation: 'صَحِيحٌ: يُحَرِّكُ الطَّائِرُ جَنَاحَيْهِ لِيَتَنَقَّلَ فِي الْهَوَاءِ.' },
        { id: 'a5', type: 'open', points: 1, prompt: 'كَيْفَ تَعْتَنِي بِنَبْتَةٍ فِي بَيْتِكَ؟', modelAnswer: 'أَسْقِيهَا بِالْمَاءِ وَأَضَعُهَا فِي مَكَانٍ فِيهِ ضَوْءٌ.', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,5 لِلْمَاءِ؛ 0,5 لِلضَّوْءِ أَوْ لِعِنَايَةٍ أُخْرَى مُنَاسِبَةٍ.' },
      ] },
      { title: 'جِسْمِي (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 0.5, prompt: 'بِأَيِّ عُضْوٍ أَسْمَعُ الْأَصْوَاتَ؟', choices: ['بِالْعَيْنِ', 'بِالْأُذُنِ', 'بِالْأَنْفِ'], answer: 1, explanation: 'الْأُذُنُ هِيَ عُضْوُ حَاسَّةِ السَّمْعِ.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'مَا اسْمُ الْمَفْصِلِ الَّذِي فِي وَسَطِ الرِّجْلِ؟', choices: ['الرُّكْبَةُ', 'الْمِرْفَقُ', 'الْكَتِفُ'], answer: 0, explanation: 'نَثْنِي الرِّجْلَ بِفَضْلِ الرُّكْبَةِ. أَمَّا الْمِرْفَقُ وَالْكَتِفُ فَفِي الذِّرَاعِ.' },
        { id: 'b3', type: 'tf', points: 1, prompt: 'أُنَظِّفُ أَسْنَانِي بَعْدَ الْأَكْلِ لِأَحْمِيَهَا مِنَ التَّسَوُّسِ.', answer: true, explanation: 'صَحِيحٌ: تُزِيلُ الْفُرْشَاةُ وَالْمَعْجُونُ بَقَايَا الطَّعَامِ.' },
        { id: 'b4', type: 'open', points: 1, prompt: 'لِمَاذَا نَغْسِلُ الْفَوَاكِهَ قَبْلَ أَكْلِهَا؟', modelAnswer: 'نَغْسِلُ الْفَوَاكِهَ لِنُزِيلَ الْغُبَارَ وَالْجَرَاثِيمَ حَتَّى لَا نَمْرَضَ.', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,5 لِذِكْرِ الْأَوْسَاخِ أَوِ الْجَرَاثِيمِ؛ 0,5 لِذِكْرِ الْوِقَايَةِ مِنَ الْمَرَضِ.' },
      ] },
      { title: 'الْمَادَّةُ وَالْكَهْرَبَاءُ وَالْحَرَكَةُ (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'أَيُّ مَادَّةٍ سَائِلَةٌ؟', choices: ['الْحَجَرُ', 'الْخَشَبُ', 'الْحَلِيبُ'], answer: 2, explanation: 'الْحَلِيبُ يَسِيلُ وَيَأْخُذُ شَكْلَ الْكَأْسِ. الْحَجَرُ وَالْخَشَبُ صُلْبَانِ.' },
        { id: 'c2', type: 'qcm', points: 0.5, prompt: 'مَاذَا يُعْطِي الْعَمُودُ (الْبَطَّارِيَّةُ) لِلْمِصْبَاحِ؟', choices: ['الْكَهْرَبَاءَ', 'الْمَاءَ', 'الْهَوَاءَ'], answer: 0, explanation: 'يُعْطِي الْعَمُودُ التَّيَّارَ الْكَهْرَبَائِيَّ فَيُضِيءُ الْمِصْبَاحُ.' },
        { id: 'c3', type: 'tf', points: 1, prompt: 'إِذَا دَفَعْتُ كُرَةً سَاكِنَةً فَإِنَّهَا تَتَحَرَّكُ.', answer: true, explanation: 'صَحِيحٌ: الدَّفْعُ قُوَّةٌ تُحَرِّكُ الْكُرَةَ.' },
        { id: 'c4', type: 'open', points: 1, prompt: 'اُذْكُرْ صَوْتًا تُحِبُّهُ وَصَوْتًا يُزْعِجُكَ.', modelAnswer: 'أُحِبُّ صَوْتَ الْعُصْفُورِ. يُزْعِجُنِي صَوْتُ الْمُنَبِّهِ الْقَوِيِّ.', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,5 لِكُلِّ صَوْتٍ. يُقْبَلُ الْجَوَابُ الشَّفَهِيُّ.' },
      ] },
    ],
  },
  {
    id: 'EX-1AP-math-2', levelId: '1AP', subjectId: 'math', title: 'Contrôle de synthèse — Mathématiques, 1re année', lang: 'fr', durationMin: 30, kind: 'controle', instructions: 'Respire bien. Lis doucement chaque question. Commence par ce que tu sais faire. Un adulte peut te lire les consignes. Tu peux compter sur tes doigts ou dessiner.',
    sections: [
      { title: 'Je connais les nombres (4 points)', questions: [
        { id: 'a1', type: 'number', points: 1, prompt: 'Compte les étoiles : ★ ★ ★ ★ ★ ★ ★', answer: 7, explanation: 'On compte une par une : 1, 2, 3, 4, 5, 6, 7. Il y a 7 étoiles.' },
        { id: 'a2', type: 'number', points: 1, prompt: 'Quel nombre vient après 19 ?', answer: 20, explanation: '18, 19, 20.' },
        { id: 'a3', type: 'qcm', points: 1, prompt: 'Quel est le plus grand ?', choices: ['35', '53', '29'], answer: 1, explanation: '53 a 5 dizaines. 35 a 3 dizaines et 29 a 2 dizaines.' },
        { id: 'a4', type: 'number', points: 1, prompt: '4 dizaines et 6 unités, c’est quel nombre ?', answer: 46, explanation: '4 dizaines, c’est 40. 40 + 6 = 46.' },
      ] },
      { title: 'Je calcule (3 points)', questions: [
        { id: 'b1', type: 'number', points: 1, prompt: '8 + 5 = ?', answer: 13, explanation: '8 + 2 = 10, puis 10 + 3 = 13.' },
        { id: 'b2', type: 'number', points: 1, prompt: '23 + 14 = ?', answer: 37, explanation: '3 + 4 = 7 et 20 + 10 = 30. Cela fait 37.' },
        { id: 'b3', type: 'number', points: 1, prompt: '9 − 4 = ?', answer: 5, explanation: 'Je pars de 9 et je recule de 4 : 8, 7, 6, 5.' },
      ] },
      { title: 'Formes et temps (1 point)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'Une roue a la forme d’un…', choices: ['carré', 'triangle', 'rond'], answer: 2, explanation: 'La roue est ronde, comme un disque.' },
        { id: 'c2', type: 'number', points: 0.5, prompt: 'Combien de jours y a-t-il dans une semaine ?', answer: 7, unit: 'jours', explanation: 'Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche : 7 jours.' },
      ] },
      { title: 'Petit problème (2 points)', questions: [
        { id: 'd1', type: 'open', points: 2, prompt: 'Basma a 10 billes. Elle en donne 3 à Ghali. Combien de billes a-t-elle maintenant ? Dessine ou écris ton calcul.', modelAnswer: '10 − 3 = 7. Basma a 7 billes.', explanation: 'Barème : dessin ou calcul 1 ; résultat juste 1.' },
      ] },
    ],
  },
  {
    id: 'EX-1AP-math-3', levelId: '1AP', subjectId: 'math', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — الرِّيَاضِيَّاتُ، الْمُسْتَوَى الْأَوَّلُ', lang: 'ar', durationMin: 30, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ. يُمْكِنُكَ أَنْ تَعُدَّ بِأَصَابِعِكَ أَوْ تَرْسُمَ.',
    sections: [
      { title: 'أَعْرِفُ الْأَعْدَادَ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'number', points: 1, prompt: 'كَمْ نَجْمَةً هُنَا؟ ★ ★ ★ ★ ★ ★ ★ ★', answer: 8, explanation: 'نَعُدُّ: 1، 2، 3، 4، 5، 6، 7، 8. هُنَا 8 نُجُومٍ.' },
        { id: 'a2', type: 'number', points: 1, prompt: 'مَا الْعَدَدُ الَّذِي يَأْتِي بَعْدَ 29؟', answer: 30, explanation: '28، 29، 30.' },
        { id: 'a3', type: 'qcm', points: 1, prompt: 'مَا أَصْغَرُ عَدَدٍ؟', choices: ['41', '14', '44'], answer: 1, explanation: 'فِي 14 عَشَرَةٌ وَاحِدَةٌ، وَفِي 41 وَ44 أَرْبَعُ عَشَرَاتٍ.' },
        { id: 'a4', type: 'number', points: 1, prompt: '3 عَشَرَاتٍ وَ8 وَحَدَاتٍ: مَا الْعَدَدُ؟', answer: 38, explanation: '3 عَشَرَاتٍ هِيَ 30. ثُمَّ 30 + 8 = 38.' },
      ] },
      { title: 'أَحْسُبُ (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'number', points: 1, prompt: 'كَمْ يُسَاوِي 7 + 6؟', answer: 13, explanation: '7 + 3 = 10، ثُمَّ 10 + 3 = 13.' },
        { id: 'b2', type: 'number', points: 1, prompt: 'كَمْ يُسَاوِي 32 + 15؟', answer: 47, explanation: '2 + 5 = 7 وَ30 + 10 = 40. الْمَجْمُوعُ 47.' },
        { id: 'b3', type: 'number', points: 1, prompt: 'كَمْ يُسَاوِي 8 − 3؟', answer: 5, explanation: 'أَنْطَلِقُ مِنْ 8 وَأَرْجِعُ 3 خُطُوَاتٍ: 7، 6، 5.' },
      ] },
      { title: 'الْأَشْكَالُ وَالزَّمَنُ (نُقْطَةٌ وَاحِدَةٌ)', questions: [
        { id: 'c1', type: 'qcm', points: 0.5, prompt: 'كَمْ ضِلْعًا لِلْمُرَبَّعِ؟', choices: ['4', '3', '5'], answer: 0, explanation: 'لِلْمُرَبَّعِ 4 أَضْلَاعٍ مُتَسَاوِيَةٍ.' },
        { id: 'c2', type: 'qcm', points: 0.5, prompt: 'مَا الْيَوْمُ الَّذِي يَأْتِي بَعْدَ الِاثْنَيْنِ؟', choices: ['الْأَحَدُ', 'الْجُمُعَةُ', 'الثُّلَاثَاءُ'], answer: 2, explanation: 'نَقُولُ: الْأَحَدُ، الِاثْنَانِ، الثُّلَاثَاءُ.' },
      ] },
      { title: 'مَسْأَلَةٌ (نُقْطَتَانِ)', questions: [
        { id: 'd1', type: 'open', points: 2, prompt: 'عِنْدَ فَارِسٍ 6 تَمَرَاتٍ. أَعْطَتْهُ أُمُّهُ 4 تَمَرَاتٍ. كَمْ تَمْرَةً عِنْدَهُ الْآنَ؟ اُرْسُمْ أَوِ اكْتُبِ الْحِسَابَ.', modelAnswer: '6 + 4 = 10. عِنْدَ فَارِسٍ 10 تَمَرَاتٍ.', explanation: 'سُلَّمُ التَّنْقِيطِ: الرَّسْمُ أَوِ الْحِسَابُ 1؛ النَّتِيجَةُ الصَّحِيحَةُ 1.' },
      ] },
    ],
  },
  {
    id: 'EX-1AP-francais-2', levelId: '1AP', subjectId: 'francais', title: 'Contrôle de synthèse — Français, 1re année', lang: 'fr', durationMin: 30, kind: 'controle', instructions: 'Respire bien. Lis doucement chaque question. Commence par ce que tu sais faire. Un adulte peut te lire les consignes.',
    sections: [
      { title: 'Je lis (4 points)', questions: [
        { id: 'a1', type: 'qcm', points: 1, prompt: 'Lis, puis réponds.\n\n« Papa est à la porte. Il a une petite moto. La moto est rouge. »\n\nQui est à la porte ?', choices: ['Papa', 'Maman', 'Le chat'], answer: 0, explanation: 'On lit : « Papa est à la porte. »' },
        { id: 'a2', type: 'qcm', points: 1, prompt: 'De quelle couleur est la moto ?', choices: ['Verte', 'Bleue', 'Rouge'], answer: 2, explanation: 'On lit : « La moto est rouge. »' },
        { id: 'a3', type: 'qcm', points: 1, prompt: 'Quel mot commence par la lettre m ?', choices: ['lune', 'moto', 'robe'], answer: 1, explanation: 'Moto : m-o-t-o. La première lettre est m.' },
        { id: 'a4', type: 'text', points: 1, prompt: 'Quelle lettre manque ? « une t…mate »', accept: ['o', 'tomate', 'une tomate'], explanation: 'Le mot est « tomate » : t-o-m-a-t-e.' },
      ] },
      { title: 'Je connais les mots (3 points)', questions: [
        { id: 'b1', type: 'qcm', points: 1, prompt: 'Le matin, à l’école, je dis…', choices: ['Bonjour !', 'Bonne nuit !', 'Au revoir !'], answer: 0, explanation: 'Le matin, on dit « Bonjour ». Le soir, avant de dormir, on dit « Bonne nuit ».' },
        { id: 'b2', type: 'qcm', points: 1, prompt: 'J’écris avec…', choices: ['une pomme', 'un stylo', 'un sac'], answer: 1, explanation: 'Le stylo sert à écrire.' },
        { id: 'b3', type: 'qcm', points: 0.5, prompt: 'Je mets mes chaussures à mes…', choices: ['mains', 'yeux', 'pieds'], answer: 2, explanation: 'On porte les chaussures aux pieds.' },
        { id: 'b4', type: 'tf', points: 0.5, prompt: 'Vrai ou faux : le lapin est un animal.', answer: true, explanation: 'Vrai. Le lapin est un animal.' },
      ] },
      { title: 'J’écris (3 points)', questions: [
        { id: 'c1', type: 'open', points: 1, prompt: 'Sur ton cahier, écris les voyelles : a, e, i, o, u.', modelAnswer: 'a – e – i – o – u', explanation: 'Barème : 0,2 point par voyelle bien formée.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'Sur ton cahier, copie la phrase : « Papa a une moto. »', modelAnswer: 'Papa a une moto.', explanation: 'Barème : tous les mots sont là 1 ; majuscule et point 0,5 ; lettres lisibles 0,5.' },
      ] },
    ],
  },
  {
    id: 'EX-1AP-arabe-2', levelId: '1AP', subjectId: 'arabe', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — اللُّغَةُ الْعَرَبِيَّةُ، الْمُسْتَوَى الْأَوَّلُ', lang: 'ar', durationMin: 30, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ.',
    sections: [
      { title: 'أَقْرَأُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'qcm', points: 1, prompt: 'اِقْرَأْ ثُمَّ أَجِبْ.\n\n«هَذِهِ زَهْرَةُ. زَهْرَةُ فِي الْحَدِيقَةِ. رَأَتْ زَهْرَةُ أَرْنَبًا أَبْيَضَ. أَكَلَ الْأَرْنَبُ جَزَرَةً.»\n\nأَيْنَ زَهْرَةُ؟', choices: ['فِي الْبَيْتِ', 'فِي الْحَدِيقَةِ', 'فِي الْقِسْمِ'], answer: 1, explanation: 'فِي النَّصِّ: «زَهْرَةُ فِي الْحَدِيقَةِ».' },
        { id: 'a2', type: 'qcm', points: 1, prompt: 'مَاذَا رَأَتْ زَهْرَةُ؟', choices: ['أَرْنَبًا', 'قِطًّا', 'سَمَكَةً'], answer: 0, explanation: 'فِي النَّصِّ: «رَأَتْ زَهْرَةُ أَرْنَبًا أَبْيَضَ».' },
        { id: 'a3', type: 'text', points: 1, prompt: 'مَاذَا أَكَلَ الْأَرْنَبُ؟', accept: ['جزرة', 'جَزَرَةً', 'الجزرة', 'جزر', 'جزرا', 'أكل جزرة', 'أكل الأرنب جزرة'], explanation: 'فِي النَّصِّ: «أَكَلَ الْأَرْنَبُ جَزَرَةً».' },
        { id: 'a4', type: 'tf', points: 1, prompt: 'الْأَرْنَبُ أَسْوَدُ.', answer: false, explanation: 'خَطَأٌ: الْأَرْنَبُ أَبْيَضُ.' },
      ] },
      { title: 'أَعْرِفُ الْحُرُوفَ وَالْكَلِمَاتِ (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 1, prompt: 'أَيُّ كَلِمَةٍ تَبْدَأُ بِحَرْفِ الْبَاءِ؟', choices: ['دَارٌ', 'تِينٌ', 'بَابٌ'], answer: 2, explanation: 'بَابٌ: الْحَرْفُ الْأَوَّلُ هُوَ الْبَاءُ.' },
        { id: 'b2', type: 'qcm', points: 1, prompt: 'أَكْمِلْ: «… وَلَدٌ».', choices: ['هَذَا', 'هَذِهِ', 'هَاتَانِ'], answer: 0, explanation: '«وَلَدٌ» مُذَكَّرٌ، فَنَقُولُ: هَذَا وَلَدٌ.' },
        { id: 'b3', type: 'text', points: 1, prompt: 'أَكْتُبُ الْحَرْفَ النَّاقِصَ: «قَـ…ـمٌ» نَكْتُبُ بِهِ.', accept: ['ل', 'اللام', 'لام', 'قلم', 'لـ', 'ـلـ'], explanation: 'الْكَلِمَةُ هِيَ «قَلَمٌ»، وَالْحَرْفُ النَّاقِصُ هُوَ اللَّامُ.' },
      ] },
      { title: 'أَكْتُبُ (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'open', points: 1, prompt: 'اُكْتُبْ فِي دَفْتَرِكَ: دَ – مَ – سَ – رَ.', modelAnswer: 'دَ – مَ – سَ – رَ', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,25 لِكُلِّ حَرْفٍ مَكْتُوبٍ بِوُضُوحٍ مَعَ حَرَكَتِهِ.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'رَتِّبْ وَاكْتُبْ فِي دَفْتَرِكَ: الدَّرْسَ – الْوَلَدُ – كَتَبَ.', modelAnswer: 'كَتَبَ الْوَلَدُ الدَّرْسَ.', explanation: 'سُلَّمُ التَّنْقِيطِ: تَرْتِيبُ الْكَلِمَاتِ 1؛ كِتَابَةٌ وَاضِحَةٌ 1. يُقْبَلُ أَيْضًا: الْوَلَدُ كَتَبَ الدَّرْسَ.' },
      ] },
    ],
  },
  {
    id: 'EX-1AP-islamique-2', levelId: '1AP', subjectId: 'islamique', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — التَّرْبِيَةُ الْإِسْلَامِيَّةُ، الْمُسْتَوَى الْأَوَّلُ', lang: 'ar', durationMin: 30, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ.',
    sections: [
      { title: 'الْقُرْآنُ وَالْعَقِيدَةُ (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'text', points: 1, prompt: 'أَكْمِلْ: «قُلْ هُوَ اللَّهُ …». (كَلِمَةٌ وَاحِدَةٌ)', accept: ['أحد', 'أَحَدٌ', 'احد'], explanation: 'قَالَ تَعَالَى فِي سُورَةِ الْإِخْلَاصِ: «قُلْ هُوَ اللَّهُ أَحَدٌ».' },
        { id: 'a2', type: 'qcm', points: 1, prompt: 'أَيُّ سُورَةٍ تَبْدَأُ بِـ«قُلْ أَعُوذُ بِرَبِّ النَّاسِ»؟', choices: ['سُورَةُ قُرَيْشٍ', 'سُورَةُ النَّاسِ', 'سُورَةُ التِّينِ'], answer: 1, explanation: 'هَذِهِ أَوَّلُ آيَةٍ فِي سُورَةِ النَّاسِ.' },
        { id: 'a3', type: 'qcm', points: 1, prompt: 'مَنْ رَبُّكَ؟', choices: ['اللَّهُ', 'الشَّمْسُ', 'الْقَمَرُ'], answer: 0, explanation: 'اللَّهُ رَبِّي وَخَالِقِي.' },
        { id: 'a4', type: 'tf', points: 1, prompt: 'اللَّهُ وَاحِدٌ لَا شَرِيكَ لَهُ.', answer: true, explanation: 'صَحِيحٌ: هَذَا مَعْنَى «لَا إِلَهَ إِلَّا اللَّهُ».' },
      ] },
      { title: 'نَبِيِّي وَعِبَادَتِي (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 1, prompt: 'مَا اسْمُ أُمِّ الرَّسُولِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ؟', choices: ['خَدِيجَةُ', 'حَلِيمَةُ', 'آمِنَةُ'], answer: 2, explanation: 'أُمُّهُ هِيَ آمِنَةُ بِنْتُ وَهْبٍ، وَمُرْضِعَتُهُ هِيَ حَلِيمَةُ السَّعْدِيَّةُ.' },
        { id: 'b2', type: 'qcm', points: 1, prompt: 'مَاذَا أَفْعَلُ قَبْلَ الصَّلَاةِ؟', choices: ['أَلْعَبُ', 'أَتَوَضَّأُ', 'أَنَامُ'], answer: 1, explanation: 'أَتَوَضَّأُ بِالْمَاءِ الطَّاهِرِ قَبْلَ الصَّلَاةِ.' },
        { id: 'b3', type: 'tf', points: 1, prompt: 'بَعْدَ الْأَكْلِ أَقُولُ: الْحَمْدُ لِلَّهِ.', answer: true, explanation: 'صَحِيحٌ: أَحْمَدُ اللَّهَ عَلَى نِعَمِهِ.' },
      ] },
      { title: 'سُلُوكِي (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'qcm', points: 1, prompt: 'كَيْفَ أَسْتَعْمِلُ الْمَاءَ؟', choices: ['أَسْتَعْمِلُ قَدْرَ حَاجَتِي', 'أَتْرُكُ الصُّنْبُورَ مَفْتُوحًا', 'أَلْعَبُ بِهِ كَثِيرًا'], answer: 0, explanation: 'الْمَاءُ نِعْمَةٌ، فَلَا نُسْرِفُ فِيهِ.' },
        { id: 'c2', type: 'open', points: 2, prompt: 'كَيْفَ تُطِيعُ وَالِدَيْكَ؟ قُلْ أَوِ اكْتُبْ مِثَالَيْنِ.', modelAnswer: 'أَسْمَعُ كَلَامَ أُمِّي وَأَبِي. أُسَاعِدُهُمَا فِي تَرْتِيبِ الْبَيْتِ.', explanation: 'سُلَّمُ التَّنْقِيطِ: نُقْطَةٌ لِكُلِّ مِثَالٍ مُنَاسِبٍ. يُقْبَلُ الْجَوَابُ الشَّفَهِيُّ.' },
      ] },
    ],
  },
  {
    id: 'EX-1AP-eveil-2', levelId: '1AP', subjectId: 'eveil', title: 'مُرَاقَبَةٌ تَرْكِيبِيَّةٌ — النَّشَاطُ الْعِلْمِيُّ، الْمُسْتَوَى الْأَوَّلُ', lang: 'ar', durationMin: 30, kind: 'controle', instructions: 'خُذْ نَفَسًا عَمِيقًا. اِقْرَأْ كُلَّ سُؤَالٍ بِهُدُوءٍ. اِبْدَأْ بِمَا تَعْرِفُهُ. يُمْكِنُ لِشَخْصٍ كَبِيرٍ أَنْ يَقْرَأَ لَكَ السُّؤَالَ.',
    sections: [
      { title: 'حَوَاسِّي وَصِحَّتِي (4 نُقَطٍ)', questions: [
        { id: 'a1', type: 'qcm', points: 1, prompt: 'بِمَاذَا أَشُمُّ الْوَرْدَةَ؟', choices: ['بِالْعَيْنِ', 'بِالْأَنْفِ', 'بِالْيَدِ'], answer: 1, explanation: 'الْأَنْفُ هُوَ عُضْوُ الشَّمِّ.' },
        { id: 'a2', type: 'qcm', points: 1, prompt: 'بِمَاذَا أَعْرِفُ طَعْمَ الْعَسَلِ؟', choices: ['بِاللِّسَانِ', 'بِالْأُذُنِ', 'بِالرِّجْلِ'], answer: 0, explanation: 'أَذُوقُ الطَّعَامَ بِاللِّسَانِ. طَعْمُ الْعَسَلِ حُلْوٌ.' },
        { id: 'a3', type: 'tf', points: 1, prompt: 'أَغْسِلُ يَدَيَّ قَبْلَ الْأَكْلِ.', answer: true, explanation: 'صَحِيحٌ: غَسْلُ الْيَدَيْنِ يُزِيلُ الْجَرَاثِيمَ.' },
        { id: 'a4', type: 'qcm', points: 1, prompt: 'مَاذَا يَدْخُلُ إِلَى جِسْمِي عِنْدَمَا أَتَنَفَّسُ؟', choices: ['الْمَاءُ', 'الطَّعَامُ', 'الْهَوَاءُ'], answer: 2, explanation: 'أَتَنَفَّسُ الْهَوَاءَ مِنَ الْأَنْفِ أَوِ الْفَمِ.' },
      ] },
      { title: 'الْحَيَوَانَاتُ وَالْمَاءُ (3 نُقَطٍ)', questions: [
        { id: 'b1', type: 'qcm', points: 1, prompt: 'مَاذَا تَأْكُلُ الْبَقَرَةُ؟', choices: ['اللَّحْمَ', 'الْعُشْبَ', 'السَّمَكَ'], answer: 1, explanation: 'الْبَقَرَةُ تَأْكُلُ الْعُشْبَ وَالْعَلَفَ.' },
        { id: 'b2', type: 'qcm', points: 0.5, prompt: 'أَيْنَ أَجِدُ الْمَاءَ فِي الطَّبِيعَةِ؟', choices: ['فِي النَّهْرِ', 'فِي الْحَجَرِ', 'فِي الرَّمْلِ الْجَافِّ'], answer: 0, explanation: 'نَجِدُ الْمَاءَ فِي الْأَنْهَارِ وَالْبُحُورِ وَالْعُيُونِ.' },
        { id: 'b3', type: 'number', points: 0.5, prompt: 'كَمْ فَصْلًا فِي السَّنَةِ؟', answer: 4, explanation: '4 فُصُولٍ: الْخَرِيفُ وَالشِّتَاءُ وَالرَّبِيعُ وَالصَّيْفُ.' },
        { id: 'b4', type: 'open', points: 1, prompt: 'لِمَاذَا نَحْتَاجُ إِلَى الْمَاءِ؟ قُلْ أَوِ اكْتُبْ سَبَبًا.', modelAnswer: 'نَحْتَاجُ إِلَى الْمَاءِ لِنَشْرَبَ وَنَغْتَسِلَ وَنَسْقِيَ النَّبَاتَاتِ.', explanation: 'سُلَّمُ التَّنْقِيطِ: نُقْطَةٌ لِكُلِّ سَبَبٍ صَحِيحٍ، وَيَكْفِي سَبَبٌ وَاحِدٌ.' },
      ] },
      { title: 'الْحَرَكَةُ (3 نُقَطٍ)', questions: [
        { id: 'c1', type: 'qcm', points: 1, prompt: 'أَيُّ جِسْمٍ يَتَحَرَّكُ؟', choices: ['الْجَبَلُ', 'الْبَيْتُ', 'سَيَّارَةٌ تَسِيرُ'], answer: 2, explanation: 'السَّيَّارَةُ الَّتِي تَسِيرُ تُغَيِّرُ مَكَانَهَا، فَهِيَ تَتَحَرَّكُ.' },
        { id: 'c2', type: 'tf', points: 1, prompt: 'إِذَا تَرَكْتُ الْكُرَةَ مِنْ يَدِي فَإِنَّهَا تَسْقُطُ عَلَى الْأَرْضِ.', answer: true, explanation: 'صَحِيحٌ: الْأَرْضُ تَجْذِبُ الْأَجْسَامَ نَحْوَهَا.' },
        { id: 'c3', type: 'open', points: 1, prompt: 'مَاذَا تَفْعَلُ قَبْلَ أَنْ تَعْبُرَ الطَّرِيقَ؟', modelAnswer: 'أُمْسِكُ يَدَ شَخْصٍ كَبِيرٍ، وَأَنْظُرُ إِلَى الْجِهَتَيْنِ، ثُمَّ أَعْبُرُ مِنْ مَمَرِّ الرَّاجِلِينَ.', explanation: 'سُلَّمُ التَّنْقِيطِ: 0,5 لِذِكْرِ الِانْتِبَاهِ أَوِ النَّظَرِ؛ 0,5 لِذِكْرِ شَخْصٍ كَبِيرٍ أَوْ مَمَرِّ الرَّاجِلِينَ.' },
      ] },
    ],
  },
];
