"""Fabrique src/pdf/police.js : la police des PDF (Inter, licence SIL OFL), réduite aux caractères dont les textes du jeu ont besoin.
   À relancer seulement pour ajouter un caractère à SIGNES. Usage :
     npm pack inter-ui && tar xzf inter-ui-*.tgz && pip install fonttools brotli && python3 tools/police.py package/web"""
import base64, io, sys, json
from fontTools import subset
from fontTools.ttLib import TTFont

SIGNES = ''.join(map(chr, range(32, 127))) + ''.join(map(chr, range(0xA1, 0x100))) + '€œŒŸ–—‘’“”„•…−√≈≠≤≥π∞⁰⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣ→←↑↓↦★☆✓▲●○′″₀₁₂₃'
SIGNES = SIGNES.replace('\xad', '')
out = {}
for cle, nom in (('r', 'Inter-Regular'), ('b', 'Inter-Bold')):
    f = TTFont(f'{sys.argv[1]}/{nom}.woff2')
    o = subset.Options(); o.layout_features = []; o.hinting = False; o.name_IDs = []; o.notdef_outline = True; o.drop_tables += ['GSUB', 'GPOS', 'GDEF', 'STAT', 'MATH', 'meta']
    s = subset.Subsetter(o); s.populate(text=SIGNES); s.subset(f); f.flavor = None
    cm, k = f.getBestCmap(), 1000 / f['head'].unitsPerEm
    manque = [c for c in SIGNES if ord(c) not in cm]
    if manque: print(nom, 'sans', ''.join(manque), file=sys.stderr)
    car = ''.join(c for c in SIGNES if ord(c) in cm)
    buf = io.BytesIO(); f.save(buf)
    out[cle] = {'car': car, 'gid': [f.getGlyphID(cm[ord(c)]) for c in car], 'larg': [round(f['hmtx'][cm[ord(c)]][0] * k) for c in car],
                'bbox': [round(f['head'].__getattribute__(a) * k) for a in ('xMin', 'yMin', 'xMax', 'yMax')], 'asc': round(f['hhea'].ascent * k), 'desc': round(f['hhea'].descent * k), 'cap': round(f['OS/2'].sCapHeight * k), 'ttf': base64.b64encode(buf.getvalue()).decode()}
    print(nom, len(car), 'signes,', len(buf.getvalue()) // 1024, 'Ko', file=sys.stderr)
with open('src/pdf/police.js', 'w') as js:
    js.write("/* La police des PDF : Inter (licence SIL OFL 1.1, rsms.me/inter), réduite aux signes utiles. Fichier fabriqué par tools/police.py : ne pas le modifier à la main.\n   car : les signes ; gid, larg : le numéro du glyphe et la largeur (en millièmes) de chacun ; ttf : le fichier, en base 64. */\n")
    js.write('export const POLICE = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
