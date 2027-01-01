/** Dans un centre ou une association : « encadrant » et « élève » remplacent « parent » et « enfant ». */
import type { Lang } from '../coach/messages';

const FR: [RegExp, string][] = [
  [/papa ou maman/g, 'ton encadrant'], [/Espace parent/g, 'Espace encadrant'], [/mot de passe parent/gi, 'mot de passe encadrant'], [/réglage parent/g, 'réglage encadrant'],
  [/réservée aux parents/g, 'réservée aux encadrants'], [/(ton|mon|un|le) parent/g, '$1 encadrant'], [/ajouter mon enfant/g, 'ajouter les élèves'],
  [/Votre enfant/g, 'L’élève'], [/votre enfant/g, 'l’élève'], [/Nouvel enfant/g, 'Nouvel élève'], [/des enfants/g, 'des élèves'],
  [/Aucun enfant/g, 'Aucun élève'], [/un enfant/g, 'un élève'], [/L’enfant/g, 'L’élève'], [/l’enfant/g, 'l’élève'], [/Changer de profil/g, 'Terminer ma session'],
];
const AR: [RegExp, string][] = [
  [/أحد الوالدين|أحد والديك/g, 'المؤطر'], [/مع والدي|مع الوالدين/g, 'مع المؤطر'], [/الوالد(?!ي)/g, 'المؤطر'], [/الآباء|الوالدين/g, 'المؤطرين'], [/بالآباء/g, 'بالمؤطرين'],
  [/طفلي/g, 'التلاميذ'], [/طفلكم|طفلك/g, 'التلميذ'], [/الطفل/g, 'التلميذ'], [/طفل/g, 'تلميذ'], [/الأطفال/g, 'التلاميذ'], [/تغيير الملف الشخصي|تغيير الملف/g, 'إنهاء حصتي'],
];
export const centerText = (lang: Lang, s: string) => (lang === 'zgh' ? FR : lang === 'ar' ? AR : FR).reduce((x, [re, by]) => x.replace(re, by), s);
