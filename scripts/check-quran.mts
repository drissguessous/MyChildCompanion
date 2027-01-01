// Compare les versets cités (après « تعالى ») au texte coranique ; npm i quran-json dans /home/claude/quran.
import { readFileSync } from 'node:fs';
import { ALL_CHAPTERS, ALL_EXAMS } from '../src/data/content/all.ts';
const Q = JSON.parse(readFileSync(process.argv[2], 'utf8')) as { id: number; name: string; verses: { text: string }[] }[];
// squelette consonantique : sans voyelles, sans alifs ni hamzas, car l'orthographe du mushaf les note autrement
const sk = (s: string) => s.normalize('NFKD').replace(/[\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u200c-\u200f\u2066-\u2069]/g, '').replace(/[ٱأإآاءىئؤٔ]/g, '').replace(/ة/g, 'ه').replace(/[يى]/g, '').replace(/و/g, '').replace(/[^\u0621-\u064a]/g, '');
const all = Q.map((s) => sk(s.verses.map((v) => v.text).join(' '))).join('|');
let n = 0; const bad: string[] = [];
for (const c of [...ALL_CHAPTERS, ...ALL_EXAMS]) {
  const seen = new Set<string>();
  const walk = (x: unknown): void => { if (typeof x === 'string') {
    for (const m of x.matchAll(/(?:تَ?عَ?الَ?ى)[^«﴿]{0,40}[«﴿]([^»﴾]{6,400})[»﴾]|﴿([^﴾]{6,400})﴾/g)) {
      const quote = m[1] ?? m[2]; if (seen.has(quote)) continue; seen.add(quote);
      for (const part of quote.split(/…|\.\.\.|[*۝()]|\d+/)) { const k = sk(part); if (k.length < 8) continue; n++; if (!all.includes(k)) bad.push(`${c.id}\t${part.trim()}`); }
    } } else if (x && typeof x === 'object') Object.values(x).forEach(walk); };
  walk(c);
}
console.log(`${n} citations contrôlées, ${bad.length} à revoir`); console.log(bad.join('\n'));
