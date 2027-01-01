/**
 * Dans un texte arabe, un calcul écrit en chiffres se lit de gauche à droite : on l'isole (LRI … PDI)
 * pour que « 7 − 3 = 4 » ne s'affiche pas à l'envers.
 */
const LRI = '\u2066', PDI = '\u2069';
const CALC = /[0-9A-Za-zα-ωΑ-Ω√(\[|][0-9A-Za-zα-ωΑ-Ω√()\[\]|.,%°′'_…?²³⁰¹⁴-⁹⁺⁻₀-₉ \u00a0+\u2212×÷·=<>≤≥≠≈/-]*(?:[0-9A-Za-zα-ωΑ-Ω)\]|%°²³⁰¹⁴-⁹₀-₉_…?]|= ?؟)|[<>≤≥]/g; // un signe < ou > seul serait inversé lui aussi
const OPERATOR = /[+\u2212×÷=<>≤≥≠≈√]/;

/** `rtl` : le texte s'affiche de droite à gauche même s'il ne contient aucun mot arabe (choix, réponse). */
export function isolateCalc(raw: string, rtl = false): string {
  if (!rtl && !/[؀-ۿ]/.test(raw)) return raw;
  // espace insécable dans les milliers : « 4 528 » reste dans l'ordre
  const text = raw.replace(/(?<![\d.,])\d{1,3}(?: \d{3})+(?![\d])/g, (n) => n.replace(/ /g, '\u00a0'));
  if (!OPERATOR.test(text)) return text;
  return text.replace(CALC, (run) => {
    if (!OPERATOR.test(run)) return run;
    let head = '', tail = '', s = run;
    const n = (c: string) => s.split(c).length;
    while (/[)\]]$/.test(s) && n(')') + n(']') > n('(') + n('[')) { tail = s.slice(-1) + tail; s = s.slice(0, -1); }
    while (/^[(\[]/.test(s) && n('(') + n('[') > n(')') + n(']')) { head += s[0]; s = s.slice(1); }
    const end = s.match(/[\s]+$/)?.[0] ?? '';
    if (end) { s = s.slice(0, -end.length); tail = end + tail; }
    if (s.length <= 24) s = s.replace(/ /g, '\u00a0'); // un calcul court ne se coupe pas en fin de ligne
    return OPERATOR.test(s) ? `${head}${LRI}${s}${PDI}${tail}` : run;
  });
}
export const stripIsolates = (text: string) => text.replace(/[\u2066-\u2069]/g, '');
