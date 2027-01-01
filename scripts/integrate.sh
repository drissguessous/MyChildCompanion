#!/usr/bin/env bash
# Usage : scripts/integrate.sh lot1 lot2 … — valide, raccorde, teste, commite et pousse. NOPUSH=1 pour ne pas pousser.
cd "$(dirname "$0")/.."
ok=()
for g in "$@"; do
  f="src/data/content/gen-$g.ts"
  if [[ $g == x-* ]]; then cmd=(npx tsx scripts/validate-exams.mts "$f"); elif [[ $g == d-* ]]; then cmd=(npx tsx scripts/validate-chapters.mts "$f" scripts/content-manifest-detail.json "$g"); else cmd=(npx tsx scripts/validate-chapters.mts "$f" scripts/content-manifest-official.json "$g"); fi
  if r=$("${cmd[@]}" 2>&1); then ok+=("$g"); else echo "✗ $g : $(echo "$r" | tail -4 | tr '\n' ' ' | cut -c1-400)"; fi
done
[ ${#ok[@]} -eq 0 ] && exit 1
cp scripts/content-done.json /tmp/content-done.bak
node -e "const f='scripts/content-done.json',fs=require('fs');const d=new Set(JSON.parse(fs.readFileSync(f)));process.argv.slice(1).forEach(g=>d.add(g));fs.writeFileSync(f,JSON.stringify([...d],null,1))" "${ok[@]}"
node scripts/wire-generated.mjs || exit 1
npx tsx scripts/build-packs.mts || exit 1
# Types : l'application, puis les seuls lots ajoutés (l'ensemble du contenu serait trop lourd)
printf '{"extends":"./tsconfig.json","files":[%s],"include":[],"exclude":[]}' "$(printf '"src/data/content/gen-%s.ts",' "${ok[@]}" | sed 's/,$//')" > tsconfig.lots.json
t1=$(npx tsc --noEmit 2>&1); c1=$?; t2=$(npx tsc --noEmit -p tsconfig.lots.json 2>&1); c2=$?; rm -f tsconfig.lots.json
errs=""; [ $c1 -ne 0 ] && errs="$t1"; [ $c2 -ne 0 ] && errs="$errs $t2"
if [ -n "$(echo "$errs" | tr -d '[:space:]')" ]; then echo "$errs" | head; cp /tmp/content-done.bak scripts/content-done.json; node scripts/wire-generated.mjs; npx tsx scripts/build-packs.mts; exit 1; fi
r=$( (npm run -s check:tone && npm run -s check:i18n && npm run -s check:content) 2>&1) || { echo "$r" | tail -8; cp /tmp/content-done.bak scripts/content-done.json; node scripts/wire-generated.mjs; npx tsx scripts/build-packs.mts; exit 1; }
echo "$r" | grep "Contenu"
git add -u src/data/content
git add scripts src/data/content/all.ts src/data/programme
git add -f $(printf "src/data/content/gen-%s.ts " "${ok[@]}")
git commit -q -m "Contenu : ${ok[*]}"
[ -z "$NOPUSH" ] && { git pull -q --rebase && git push -q 2>&1 | grep -i "error\|reject"; }
echo "✓ intégré : ${ok[*]}"
