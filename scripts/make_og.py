"""Render a 1200x630 social share card for every indexable page.

Run after `npm run build`:  python3 scripts/make_og.py
Needs Python Playwright with Chromium. Writes public/og/<lang>-<page>.png and public/og/default.png,
then rebuild so the pages point at their cards. Pages without a card use default.png.
"""
import glob, html, re, subprocess, time, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST, OUT = ROOT / 'dist', ROOT / 'public' / 'og'
OUT.mkdir(parents=True, exist_ok=True)
FAV = (ROOT / 'public' / 'favicon.svg').read_text()

def name_for(path, lang):
    eng = re.sub(r'^/(ne|es)/', '/', path)
    return f"{lang}-home" if eng == '/' else f"{lang}{eng.rstrip('/').replace('/', '-')}"

CARD = """<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><link rel="stylesheet" href="{css}">
<style>
*{{box-sizing:border-box}} body{{margin:0;width:1200px;height:630px;background:#17153B;font-family:'Lexend','Mukta',sans-serif}}
.card{{position:absolute;inset:28px 40px 40px 28px;background:#EEF0F5;border:5px solid #17153B;box-shadow:12px 12px 0 #5EEAD4;padding:46px 56px;display:flex;flex-direction:column}}
.top{{display:flex;align-items:center;gap:16px}}
.chip{{font:900 40px 'Grandstander';background:#047857;color:#fff;border:4px solid #17153B;padding:6px 16px;transform:rotate(-2deg);letter-spacing:.01em}}
.word{{font:900 40px 'Grandstander';color:#17153B}}
.fav{{margin-left:auto;width:84px;height:84px}} .fav svg{{width:84px;height:84px}}
h1{{font-family:'Grandstander','Baloo 2';font-weight:900;color:#17153B;margin:auto 0 0;line-height:1.05;font-size:{size}px;max-width:{maxw}px}}
:lang(ne) h1{{line-height:1.3}}
.row{{display:flex;align-items:flex-end;gap:28px;margin-top:auto}}
.badge-wrap .badge{{width:128px;height:128px;border-width:5px;box-shadow:6px 6px 0 #17153B}} .badge-wrap .badge svg{{width:72px;height:72px}}
.foot{{margin-top:26px;font:800 24px 'Lexend','Mukta';color:#5B21B6}}
</style></head><body><div class="card">
<div class="top"><span class="chip">RUBBER CITY</span><span class="word">PARENTS</span><span class="fav">{fav}</span></div>
<div class="row"><h1>{h1}</h1><div class="badge-wrap">{badge}</div></div>
<div class="foot">rubbercityparents.org · English · नेपाली · Español</div>
</div></body></html>"""

srv = subprocess.Popen(['python3', '-m', 'http.server', '4399', '-d', str(DIST)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': 1200, 'height': 630})
        made = 0
        pages = []
        for f in sorted(glob.glob(str(DIST / '**' / 'index.html'), recursive=True)):
            s = open(f).read()
            if 'noindex' in s: continue
            path = '/' + str(pathlib.Path(f).parent.relative_to(DIST)).replace('.', '').strip('/') + '/'
            path = path.replace('//', '/')
            pages.append(path)
        for path in pages:
            pg.goto(f'http://localhost:4399{path}')
            info = pg.evaluate("""() => {
              const h = document.querySelector('h1');
              const badge = document.querySelector('h1 .badge');
              const span = h.querySelector(':scope > span:last-child:not(.badge)');
              return { lang: document.documentElement.lang, h1: (span || h).innerText.trim(),
                       badge: badge ? badge.outerHTML : '', css: [...document.querySelectorAll('link[rel=stylesheet]')].map(l => l.href) };
            }""")
            lang = info['lang'][:2]
            text = info['h1']
            if path in ('/', '/ne/', '/es/'):
                text = {'en': 'Raising kids in Akron? Start here.', 'ne': 'एक्रनमा बच्चा हुर्काउँदै हुनुहुन्छ? यहाँबाट सुरु गर्नुहोस्।', 'es': '¿Criando niños en Akron? Empieza aquí.'}[lang]
            n = len(text)
            size = 92 if n < 28 else 78 if n < 44 else 66 if n < 62 else 56
            css = ''.join(f'<link rel="stylesheet" href="{c}">' for c in info['css'])
            doc = CARD.format(lang=lang, css=info['css'][0] if info['css'] else '', size=size, maxw=860 if info['badge'] else 1040,
                              h1=html.escape(text), badge=info['badge'], fav=FAV).replace('<link rel="stylesheet" href="' + (info['css'][0] if info['css'] else '') + '">', css)
            pg.set_content(doc, wait_until='networkidle')
            pg.evaluate('document.fonts.ready')
            pg.wait_for_timeout(150)
            pg.screenshot(path=str(OUT / f"{name_for(path, lang)}.png"))
            made += 1
        # default card
        pg.goto('http://localhost:4399/')
        css = pg.evaluate("[...document.querySelectorAll('link[rel=stylesheet]')].map(l => l.href)")
        doc = CARD.format(lang='en', css=css[0], size=78, maxw=1040, h1='For Akron parents and caregivers. Every family.', badge='', fav=FAV)
        pg.set_content(doc, wait_until='networkidle'); pg.wait_for_timeout(150)
        pg.screenshot(path=str(OUT / 'default.png'))
        print(f'made {made} cards + default')
        b.close()
finally:
    srv.terminate()
