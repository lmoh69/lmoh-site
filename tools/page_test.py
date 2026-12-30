"""Passage en ligne (30/12/2026) : avis Google, photos et teasers alleges, un seul titre principal, descriptions des photos.
Modifie index.html, app.js, selection.js, cree leger/, retire la page test. Ne s'applique qu'une fois."""
import glob, html, json, os, re, shutil, subprocess, sys
from PIL import Image, ImageOps

NOTE, NB = '4,9', '39'  # fiche Google, releve le 30/12/2026
AVIS_URL = 'https://www.google.com/maps/search/?api=1&query=Lmoh+Photography&query_place_id=ChIJ85D8Q1zq9EcRNkBnEBdbJpw'
AVIS = [
 ('Chaque année, nous prenons le temps de regarder le film et les photos de notre mariage. Et à chaque fois, c’est la même émotion… comme si nous y étions à nouveau.', 'S. B.', 'Mariage'),
 ('C’est un photographe unique. Il vous fait vivre votre journée de mariage sans stress.', 'T. M.', 'Mariage'),
 ('Tu as su capter les beaux moments, les émotions et tous ces petits instants spontanés qu’on est tellement heureux de retrouver aujourd’hui.', 'J.', 'Baptême'),
]
M = json.load(open('media.json', encoding='utf-8')); F = json.load(open('films.json', encoding='utf-8'))
if 'var LEGER=' in open('app.js', encoding='utf-8').read(): sys.exit('Deja applique')
CATS = ['nb', 'details', 'couple', 'mariage2', 'chateau', 'soiree', 'cannes', 'mariage']
PHOTOS = []
for c in CATS:
    ids = [i[0][7:-4] for i in M['photos'].get(c, [])]
    best = F.get('heroPhotos', {}).get(c)
    PHOTOS += [i for i in ids if i not in F.get('photoHide', []) and (not best or i.split('/')[1] in best)]
PHOTOS = list(dict.fromkeys(PHOTOS + ['couple/p1020416', 'couple/p1077148', 'couple/p1350698', 'mariage/m15', 'mariage/m24',
    'soiree/p1352177', 'details/p1091438', 'portrait/p1077179']))
CLIPS = [c for c in F['heroOnly'] if c not in F.get('heroExclude', []) + F.get('hide', [])]

def rd(p): return open(p, encoding='utf-8').read()
def wr(p, s): open(p, 'w', encoding='utf-8').write(s)
def rep(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:80])
    return s.replace(a, b)

# 1. Photos et teasers
os.makedirs('leger', exist_ok=True)
ok = []
for p in PHOTOS:
    src, out = 'photos/%s.jpg' % p, 'leger/%s.webp' % p.replace('/', '-')
    if not os.path.exists(src): continue
    if not os.path.exists(out):
        raw = Image.open(src); icc = raw.info.get('icc_profile') or b''
        im = ImageOps.exif_transpose(raw).convert('RGB'); w, h = im.size
        t = min(w, 1800 if w > h else 1280)
        im.resize((t, round(h * t / w)), Image.LANCZOS).save(out, quality=80, method=6, icc_profile=icc)
    if os.path.getsize(out) < os.path.getsize(src): ok.append(src)
# Teasers d'ouverture : remplaces sur place (originaux dans l'historique du depot), pour ne pas alourdir le site
gain = 0
for c in CLIPS:
    src, out = 'video/clip/%s.mp4' % c, '/tmp/%s.mp4' % c
    if not os.path.exists(src): continue
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-map', '0:v:0', '-map', '0:a:0?', '-c:v', 'libx264', '-preset', 'slow',
                    '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out], check=True)
    if os.path.getsize(out) < os.path.getsize(src) * .9:
        gain += os.path.getsize(src) - os.path.getsize(out); shutil.copyfile(out, src)
for f in glob.glob('leger/*.mp4'): os.remove(f)

# 2. Descriptions
desc = {'photos/%s.jpg' % x['id']: x['desc'] for x in json.load(open('tools/catalog.json', encoding='utf-8'))['photos'] if x.get('desc')}
H = rd('index.html')
for t in re.findall(r'<img[^>]+>', H):
    s, a = re.search(r'src="(photos/[^"]+)"', t), re.search(r'alt="([^"]+)"', t)
    if s and a: desc[s.group(1)] = html.unescape(a.group(1))

# 3. index.html
etoiles = '<span class="av-st" aria-hidden="true">★★★★★</span>'
bloc = ('<section class="wrap avis rv" id="avis" aria-label="Avis Google"><div class="title"><span class="kicker">Avis Google</span>'
 '<h2>Ils m’ont confié leur histoire</h2><p class="av-note">' + etoiles + ' <strong>%s/5</strong> sur %s avis Google</p></div><div class="av-grid">' % (NOTE, NB)
 + ''.join('<figure><blockquote>« %s »</blockquote><figcaption>%s<span>%s · extrait d’un avis Google</span></figcaption></figure>' % a for a in AVIS)
 + '</div><div class="cta-band"><a class="btn line" href="%s" target="_blank" rel="noopener">Lire tous les avis</a></div></section>\n' % html.escape(AVIS_URL))
css = '''<style>
.hero .center h1.tag{font-weight:inherit;line-height:inherit;margin-bottom:0}
.av-mini{display:block;margin:1.6rem 0 0;font-size:.95rem;color:var(--muted);text-decoration:none}
.av-mini:hover{color:var(--ink)}
.av-st{color:#b08d57;letter-spacing:.12em}
.avis{padding-bottom:clamp(3.5rem,8vw,6rem)}
.avis .title{margin-bottom:clamp(2rem,4vw,3rem)}
.avis .title h2{font-size:clamp(2rem,4.4vw,3.4rem);line-height:1.12}
.avis .av-note strong{font-weight:600;color:var(--ink)}
.av-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.av-grid figure{margin:0;padding:2rem 1.6rem;background:var(--soft);display:flex;flex-direction:column;justify-content:space-between;gap:1.6rem;text-align:center}
.av-grid blockquote{margin:0;font-family:var(--serif);font-style:italic;font-size:1.2rem;line-height:1.5}
.av-grid figcaption{font-size:.95rem}.av-grid figcaption span{display:block;color:#6f6962;font-size:.82rem}
.avis .cta-band{margin-top:2.2rem;text-align:center}
@media(max-width:820px){.av-grid{grid-template-columns:1fr}.av-grid figure{padding:1.7rem 1.3rem}}
</style>
'''
T = rep(H, '</head>', '' + css + '</head>')
T = re.sub(r'<h1>(.*?)</h1>', r'<h2 data-h1>\1</h2>', T, flags=re.S)
T = rep(T, '<span class="tag">Photographe de mariage à Lyon</span>', '<h1 class="tag">Photographe &amp; vidéaste professionnel</h1>')
T = rep(T, '<img src="photos/couple/p1020416.jpg" alt="" fetchpriority="high">', '<img src="leger/couple-p1020416.webp" alt="" fetchpriority="high">')
T = rep(T, 'Vérifier la disponibilité de ma date</a>', 'Vérifier la disponibilité de ma date</a>\n<a class="av-mini" href="%s" target="_blank" rel="noopener">%s %s/5 · %s avis Google</a>' % (html.escape(AVIS_URL), etoiles, NOTE, NB))
T = rep(T, '<div class="strip rv" aria-hidden="true">', bloc + '<div class="strip rv" aria-hidden="true">')


# 4. app.js
A = rd('app.js')
pre = ('var LEGER=%s,DESC=%s;\nfunction LG(s){return LEGER.indexOf(s)>-1?"leger/"+s.slice(7).replace("/","-").replace(".jpg",".webp"):s}\nwindow.LMOH_LG=LG;\n'
       % (json.dumps(ok), json.dumps(desc, ensure_ascii=False)))
pre += '''/* Descriptions : chaque photo recoit la sienne, sinon celle de sa categorie */
var CATD={mariage:'Mariage',mariage2:'Mariage au bord du lac',couple:'Séance couple',nb:'Mariage en noir et blanc',details:'Détail de mariage',soiree:'Soirée de mariage',portrait:'Portrait',culinaire:'Photographie culinaire',grossesse:'Séance naissance',pro:'Photo professionnelle',chateau:'Mariage au château',cannes:'Mariage à Cannes',orthodoxe:'Mariage orthodoxe',famille:'Séance famille',monde:'Demande en mariage à Dubaï',seminaire:'Soirée d’entreprise'};
function alts(){document.querySelectorAll('main img').forEach(function(i){
 var s=i.dataset.full||i.dataset.src||i.getAttribute('src')||'',m=s.match(/^(?:photos|thumbs)\\/([^\\/]+)\\/(.+)$/),b=i.closest('.film-grid button'),d='';
 if(b){var l=b.querySelector('.lbl');d='Extrait du film « '+(l?l.textContent:'mariage')+' »'}
 else if(m){d=DESC['photos/'+m[1]+'/'+m[2]];if(!d&&!i.alt)d=(CATD[m[1]]||'Photo')+', LMOH Photography'}
 if(d&&i.alt!==d)i.alt=d;else if(!i.alt)i.alt='Photographie LMOH Photography';
})}
/* Un seul titre principal par ecran */
function swap(e,t){var n=document.createElement(t);n.innerHTML=e.innerHTML;if(t==='h2')n.setAttribute('data-h1','');e.replaceWith(n)}
var READY=false;
function oneH1(hit){hit.querySelectorAll('h2[data-h1]').forEach(function(e){swap(e,'h1')});
 if(READY)document.querySelectorAll('.page').forEach(function(p){if(p!==hit)p.querySelectorAll('h1:not(.tag)').forEach(function(e){swap(e,'h2')})});}
'''
A = rep(A, "var CFG={", pre + "var CFG={")
A = rep(A, "if(n>5)i.loading='lazy';", "")
A = rep(A, "i.src=T(it.src);a.appendChild(i)", "i.dataset.src=T(it.src);a.appendChild(i)")
A = rep(A, "\nbuildStrip();\n", "\nbuildStrip();\n/* Le bandeau ne charge ses photos qu'a l'approche */\nnew IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();track.querySelectorAll('img').forEach(function(i){i.src=i.dataset.src})}},{rootMargin:'700px'}).observe(track.parentNode);\n")
A = rep(A, "slides[0].classList.add('on');prep(1);\nif(!reduce)", "slides[0].classList.add('on');\nif(!reduce)")
A = rep(A, "im.src=im.dataset.src}\nslides", "im.src=LG(im.dataset.src)}\nslides")
A = rep(A, "if(i===0)im.src=it[0];else", "if(i===0)im.src=LG(it[0]);else")
A = rep(A, "first.src=pick[0][0];", "first.src=LG(pick[0][0]);")
A = rep(A, "slides[0].classList.add('on');prep(1);\n  setTimeout", "slides[0].classList.add('on');setTimeout(function(){prep(1)},1500);\n  setTimeout")
A = rep(A, "v.preload='auto';v.poster=poster;v.src=src;", "v.preload='auto';v.src=src;")
A = rep(A, "heroTheme(P);heroVideo(h[0],h[1])", "heroTheme(P);var hv=function(){setTimeout(function(){if(current==='/')heroVideo(h[0],h[1])},2500)};if(document.readyState==='complete')hv();else window.addEventListener('load',hv,{once:true})")
A = rep(A, " watch(hit);\n", " oneH1(hit);watch(hit);\n")
A = rep(A, "/* --- Visionneuse photo --- */", "[900,2500,5000].forEach(function(t){setTimeout(alts,t)});\nsetTimeout(function(){READY=true;var p=document.querySelector('.page.show');if(p)oneH1(p)},3500);\nwindow.addEventListener('hashchange',function(){setTimeout(alts,300)});\n\n/* --- Visionneuse photo --- */")


# 5. selection.js : les photos ne se chargent qu'a l'approche
S = rd('selection.js')
S = rep(S, "timer=null,visible=false;", "timer=null,visible=false,near=false;")
S = rep(S, "im.src=im.dataset.src})}", "im.src=(window.LMOH_LG||String)(im.dataset.src)})}")
S = rep(S, "load(cur);load((cur+1)%THEMES.length);\n", "if(near){load(cur);load((cur+1)%THEMES.length)}\n")
S = rep(S, "go(cur);\n})();", "new IntersectionObserver(function(es,o){if(es[0].isIntersecting){near=true;load(cur);o.disconnect()}},{rootMargin:'500px'}).observe(sec);\ngo(cur);\n})();")
# Ecriture en une fois : si un remplacement echoue, rien n'est modifie
wr('index.html', T); wr('app.js', A); wr('selection.js', S)
for f in ('test.html', 'test-app.js', 'test-selection.js'):
    if os.path.exists(f): os.remove(f)
print(len(ok), 'photos allegees,', gain // 1024, 'Ko gagnes sur les teasers')
