// Remplace les prénoms trop répétés par des prénoms de toutes les régions, cours par cours (même genre, même élision).
import { readFileSync, writeFileSync } from 'node:fs';
const V = /^[AEIOUYÉ]/;
const F = 'Tilila Touda Fadma Tamou Tama Rkia Mina Rahma Rabia Khira Zahra Safia Batoul Najat Naima Souad Hanae Doha Dounia Nihal Manal Basma Badra Jouda Hiba Fatou Soraya Tiziri Maha Chaden Rachel Itto Izza Ourida Abla Ikram Ilham Arwa Ines Esther'.split(' ');
const M = 'Lahcen Brahim Mbarek Belaid Brik Bachir Daoud Dahane Mokhtar Larbi Houssine Jilali Maati Miloud Bouchaib Salek Sidati Hamou Chouaib Fares Faouzi Farid Habib Ghali Badr Chakib Fouad Moha David Massine Idder Amnay Anir Allal Achour Aissa Abdeslam Ayman Akram Anouar'.split(' ');
const OLD_F = 'Salma Nadia Sara Imane Lina Yasmine Rim Kenza Ghita Fatima Amina Meryem Zineb Leila Nour Khadija Hajar Samira Sofia Aya Hind'.split(' ');
const OLD_M = 'Omar Karim Youssef Yassine Hamza Adam Ali Amine Ilyas Mehdi Anas Hassan Ahmed Sami Ayoub Samir Nabil Hamid Rachid Driss Reda Othmane Younes'.split(' ');
const FAM: Record<string, string> = { Alaoui: 'Ouhammou', Idrissi: 'Azzouzi', Tazi: 'Zeroual', Fassi: 'Laaroussi', Berrada: 'Bouziane', Bennani: 'Maelainine', Lahlou: 'Rahmouni', Chraibi: 'Semlali', Bennis: 'Touzani', Amrani: 'Doukkali', Benjelloun: 'Meziane' };
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const use: Record<string, number> = {};
const B = '[A-Za-zÀ-ÿ]';
let changed = 0, skipped = 0;
for (const f of process.argv.slice(2)) {
  const src = readFileSync(f, 'utf8');
  const marks = [...src.matchAll(/(?<![\w])id"?:\s*['"]((?:EX-)?\d?[A-Z][A-Z0-9]*-([a-z]+)-[^'"]+)['"]/g)];
  if (!marks.length) { console.log('repères absents', f); continue; }
  let out = src.slice(0, marks[0].index);
  marks.forEach((m, i) => {
    let seg = src.slice(m.index, marks[i + 1]?.index ?? src.length);
    const sub = m[2], all = [...OLD_F, ...OLD_M, ...Object.keys(FAM)];
    const has = (n: string) => new RegExp(`(?<!${B})${n}(?!${B})`).test(seg);
    const old = all.filter(has);
    if (old.length) {
      const risky = ['hg', 'islamique'].includes(sub) || /syllabe|alphabétique|alphabetical|syllable/.test(seg)
        || new RegExp(`(Sidi|Moulay|Lalla|Ibn|ibn|Ben|El|Al) (${all.join('|')})|(${all.join('|')}) (Ibn|ibn|ben|Ben|II|VI|V|al-|Al-)(?!${B})`).test(seg);
      if (risky) skipped++; else {
        const taken = new Set([...F, ...M].filter(has));
        for (const n of old) {
          let to = FAM[n];
          if (!to) {
            const pool = (OLD_F.includes(n) ? F : M).filter((x) => V.test(x) === V.test(n) && !taken.has(x));
            to = pool.sort((a, b) => (use[a] ?? 0) - (use[b] ?? 0) || hash(m[1] + a) - hash(m[1] + b))[0];
            taken.add(to); use[to] = (use[to] ?? 0) + 1;
          }
          for (const [a, b] of [[n, to], [n.toUpperCase(), to.toUpperCase()], ...(n.length > 3 ? [[n.toLowerCase(), to.toLowerCase()]] : [])]) seg = seg.replace(new RegExp(`(?<!${B})${a}(?!${B})`, 'g'), b);
        }
        changed++;
      }
    }
    out += seg;
  });
  if (out !== src) writeFileSync(f, out);
}
console.log(`${changed} cours modifiés, ${skipped} laissés (risque de sens).`);
