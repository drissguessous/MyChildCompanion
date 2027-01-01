# Essai sur un appareil Android sans aucune connexion : démo, matière, cours, exercice.
import re, subprocess, sys, time
import xml.etree.ElementTree as ET
adb = lambda *a: subprocess.run(['adb', *a], capture_output=True, text=True).stdout
def nodes():
    for _ in range(6):
        adb('shell', 'uiautomator', 'dump', '/sdcard/u.xml'); x = adb('shell', 'cat', '/sdcard/u.xml')
        if x.startswith('<'):
            return [((n.get('text') or '') + ' ' + (n.get('content-desc') or ''), list(map(int, re.findall(r'\d+', n.get('bounds'))))) for n in ET.fromstring(x).iter('node')]
        time.sleep(3)
    return []
def shot(name):
    with open(f'{name}.png', 'wb') as f: f.write(subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True).stdout)
def text(): return ' | '.join(dict.fromkeys(t.strip() for t, _ in nodes() if t.strip()))
def tap(pat, tries=12):
    for i in range(tries):
        hit = [b for t, b in nodes() if re.search(pat, t) and b[3] > b[1] and 250 < (b[1] + b[3]) / 2 < 2000]
        if hit:
            b = hit[-1]; adb('shell', 'input', 'tap', str((b[0] + b[2]) // 2), str((b[1] + b[3]) // 2)); time.sleep(5); return
        if i > 2: adb('shell', 'input', 'swipe', '500', '1500', '500', '700', '300')
        time.sleep(3)
    shot('echec'); sys.exit(f'introuvable : {pat}\n{text()[:1500]}')
adb('shell', 'svc', 'wifi', 'disable'); adb('shell', 'svc', 'data', 'disable'); adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable'); time.sleep(5)
ping = adb('shell', 'ping', '-c', '1', '-W', '3', '8.8.8.8')
if ' 0% packet loss' in ping: sys.exit('appareil encore connecté')
print('appareil sans connexion')
adb('shell', 'monkey', '-p', 'ma.oustadati.app', '-c', 'android.intent.category.LAUNCHER', '1'); time.sleep(20)
shot('1-accueil'); print(text()[:400])
tap('Découvrir avec la démo'); time.sleep(10); shot('2-profils'); print(text()[:400])
tap(sys.argv[1]); shot('3-eleve'); print(text()[:600])
for m in ['Mathématiques', 'Français']:
    tap(f'^\\W*{m}'); shot(f'4-{m}'); tap('Nouveau|Lu$'); shot(f'5-{m}')
    t = text(); print(m, ':', t[:500])
    if 'pas pu être chargé' in t or 'exerce' not in t and len(t) < 300: sys.exit('cours non affiché')
    for _ in range(2): adb('shell', 'input', 'keyevent', '4'); time.sleep(4)
    print('retour :', text()[:80])
print('OK : cours ouverts sans connexion')
