from base import ic, I, STAR, av, doc
import json
L = lambda p: p + ".dc.html"
VH, MH = 900, 844

B = {'etu_homme':'26fc7f742cf8e3f5659082677f2919fc','etu_coach':'28806f12586017a598a8182aa6a7f22d','foule1':'3a85e2f4977a8a8799dc366e806ce4fb','foule2':'699e96e7435fb8ae1d50e12b26b485f8','remise':'7b63849c9864bc22c5533abe9eca1d46','portrait':'71cd74f666a95b3b5b569b5fc6603f46','mer1':'c1890c11b9af442a5ee04d02cc405413','mer2':'19c0df6b89b274acaed9e23796af8680','enfants':'9f4cd7d36d003dbecd7d50239128711d','mer3':'58d0fc26ce2b0e413e430f0c64733a7a','diaw':'03ab005f7d2c685296418cde47aed5ee','stlouis':'a2962962f4ae8b7ae235938b4628eda1'}
U = lambda k: f'/_blob/{B[k]}'

CSS = '''
.s{--ink:#23003f;--ink2:#5b4a73;--line:#e3dcea;--tint:#ece6f3;--accent:#c9400c;--sun:#fffdb4;background:#f7f5f2;color:var(--ink);font:400 16px/26px "Hanken Grotesk",system-ui,sans-serif;width:100%;overflow:hidden}
.s *{box-sizing:border-box}
.s p,.s h1,.s h2,.s h3,.s ul,.s ol{margin:0}
.s a{color:inherit;text-decoration:none}
.s-wrap{width:100%;max-width:1240px;margin:0 auto;padding:0 60px}
.s-sec{height:900px;display:flex;align-items:center;position:relative;overflow:hidden}
.s-sec>.s-wrap{display:flex;flex-direction:column;gap:40px}
.s-dark{background:var(--ink);color:#fff}
.s-terra{background:var(--accent);color:#fff}
.s-white{background:#fff}
.s-dark .s-lead,.s-terra .s-lead,.s-dark .s-p,.s-terra .s-p{color:#ece6f3}
.s-terra .s-p,.s-terra .s-lead{color:#fde8dd}
.s-dark .s-eyebrow,.s-terra .s-eyebrow{color:var(--sun)}
.s-eyebrow{font-weight:700;font-size:15px;color:var(--accent)}
.s-h1{font:800 72px/74px "Schibsted Grotesk",sans-serif;letter-spacing:-.015em;max-width:860px}
.s-h2{font:800 46px/50px "Schibsted Grotesk",sans-serif;letter-spacing:-.01em;max-width:760px}
.s-h3{font:800 22px/28px "Schibsted Grotesk",sans-serif}
.s-lead{font-size:21px;line-height:32px;color:var(--ink2);max-width:640px}
.s-p{color:var(--ink2);font-size:17px;line-height:28px;max-width:600px}
.s-note{font-size:13px;line-height:18px;color:var(--ink2)}
.s-dark .s-note,.s-terra .s-note,.s-hero .s-note{color:var(--sun)}
.s-btns{display:flex;flex-wrap:wrap;gap:12px}
.s .s-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 26px;border-radius:999px;border:1.5px solid var(--ink);background:#fff;color:var(--ink);font:700 15px "Hanken Grotesk",sans-serif;cursor:pointer;white-space:nowrap}
.s .s-btn--a{background:var(--accent);border-color:var(--accent);color:#fff}
.s .s-btn--i{background:var(--ink);border-color:var(--ink);color:#fff}
.s .s-btn--w{background:#fff;border-color:#fff;color:var(--ink)}
.s .s-btn--g{background:transparent;border-color:#fff;color:#fff}
.s .s-btn--sm{height:42px;padding:0 20px;font-size:14px}
.s-btn:focus-visible,.s-more:focus-visible,.s-links a:focus-visible{outline:3px solid var(--sun);outline-offset:3px}
.s .s-more{font-weight:700;color:var(--accent);border-bottom:2px solid currentColor;align-self:flex-start;padding-bottom:2px}
.s .s-dark .s-more,.s .s-terra .s-more{color:var(--sun)}
.s-hero{height:900px;position:relative;display:flex;flex-direction:column;color:#fff;background:#23003f center/cover no-repeat}
.s-hero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,0,36,.86) 0%,rgba(20,0,36,.62) 48%,rgba(20,0,36,.18) 100%)}
.s-hero>*{position:relative}
.s-nav{height:84px;display:flex;align-items:center}
.s-nav .s-wrap{display:flex;align-items:center;gap:28px}
.s-logo{display:flex;align-items:center;gap:10px;font:800 21px "Schibsted Grotesk",sans-serif}
.s-links{display:flex;gap:4px;margin-left:auto}
.s-links a{padding:8px 14px;border-radius:999px;font-weight:600;font-size:15px;color:#fff;opacity:.85}
.s-links a[aria-current]{opacity:1;background:rgba(255,255,255,.14)}
.s-hero-body{flex:1;display:flex;align-items:center}
.s-hero-body .s-wrap{display:flex;flex-direction:column;gap:28px}
.s-hero .s-eyebrow{color:var(--sun)}
.s-hero .s-lead{color:#f1ecf6}
.s-cookie{position:absolute;left:0;right:0;bottom:28px}
.s-cookie .s-wrap{display:flex;align-items:center;gap:16px}
.s-cookie div{background:#fff;color:var(--ink);border-radius:18px;padding:16px 22px;display:flex;flex-wrap:wrap;align-items:center;gap:14px;box-shadow:0 8px 32px rgba(0,0,0,.3);max-width:820px}
.s-cookie p{flex:1 1 360px;font-size:14px;line-height:20px}
.s-split{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center;width:100%}
.s-split--photo{grid-template-columns:480px 1fr}
.s-split--photo-r{grid-template-columns:1fr 480px}
.s-stack{display:flex;flex-direction:column;gap:22px}
.s-img{display:block;width:100%;object-fit:cover;border-radius:24px}
.s-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;width:100%}
.s-grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;width:100%}
.s-grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;width:100%}
.s-card{background:#fff;border-radius:22px;padding:30px;display:flex;flex-direction:column;gap:14px;min-height:240px}
.s-card .s-p{font-size:16px;line-height:25px}
.s-card .s-more{margin-top:auto}
.s-dark .s-card{background:rgba(255,255,255,.06);color:#fff}
.s-dark .s-card .s-p{color:#ddd4e8}
.s-way{background:#fff;border-radius:22px;overflow:hidden;display:flex;flex-direction:column}
.s-way img{height:230px;width:100%;object-fit:cover;display:block}
.s-way>div{padding:24px 26px 28px;display:flex;flex-direction:column;gap:12px;flex:1}
.s-way .s-btn{margin-top:auto;align-self:flex-start}
.s-news{background:#fff;border-radius:22px;overflow:hidden;display:flex;flex-direction:column}
.s-news img,.s-news .ph{height:220px;width:100%;object-fit:cover;display:block;border-radius:0;min-height:0}
.s-news>div{padding:20px 24px 26px;display:flex;flex-direction:column;gap:10px}
.s-cat{font-size:13px;font-weight:700;color:var(--accent)}
.s-date{font-size:13px;color:var(--ink2)}
.s-thread{display:grid;grid-template-columns:40px 1fr;gap:18px;padding:18px 0;border-top:1px solid var(--line)}
.s-thread:first-child{border-top:0;padding-top:0}
.s-thread b{font:800 15px/1 "Schibsted Grotesk",sans-serif;color:#fff;background:var(--accent);border-radius:999px;width:36px;height:36px;display:grid;place-items:center}
.s-thread h3{font:800 20px/26px "Schibsted Grotesk",sans-serif;margin-bottom:4px}
.s-thread p{color:var(--ink2);font-size:15px;line-height:23px}
.s-terra .s-thread{border-color:rgba(255,255,255,.25)}.s-terra .s-thread p{color:#fde8dd}.s-terra .s-thread b{background:var(--sun);color:var(--accent)}
.s-dark .s-thread{border-color:rgba(255,255,255,.18)}.s-dark .s-thread p{color:#ddd4e8}
.s-stats{display:grid;grid-template-columns:1fr 1fr;gap:0}
.s-stat{padding:30px 32px;border-left:1px solid rgba(255,255,255,.2);border-top:1px solid rgba(255,255,255,.2);display:flex;flex-direction:column;gap:6px}
.s-stat:nth-child(-n+2){border-top:0}
.s-stat:nth-child(odd){border-left:0}
.s-stat b{font:800 64px/68px "Schibsted Grotesk",sans-serif}
.s-stat span{color:#ddd4e8;font-size:16px;line-height:24px}
.s-quote{font:800 34px/44px "Schibsted Grotesk",sans-serif}
.s-who{display:flex;align-items:center;gap:12px}
.s-who small{display:block;font-size:14px;color:var(--ink2)}
.s-terra .s-who small,.s-dark .s-who small{color:#fde8dd}
.s-name{font:800 40px/44px "Schibsted Grotesk",sans-serif}
.s-role{font-weight:600;color:var(--ink2)}
.s-manif{font:700 38px/50px "Schibsted Grotesk",sans-serif;max-width:720px}
.s-logos{display:flex;gap:16px}
.s-logos span{flex:1;height:84px;border-radius:16px;background:#fff;display:grid;place-items:center;font-weight:700;color:var(--ink2)}
.s-band{background:var(--ink);color:#fff;border-radius:28px;padding:56px 64px;display:grid;grid-template-columns:1fr auto;gap:48px;align-items:center}
.s-band .s-lead{color:#ddd4e8}
.s-faq{display:flex;flex-direction:column;gap:12px}
.s-faq details{background:#fff;border-radius:16px;padding:18px 24px}
.s-faq summary{font-weight:700;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}
.s-faq summary::after{content:"+";font-size:22px;color:var(--accent);line-height:1}
.s-faq details[open] summary::after{content:"\\2212"}
.s-faq p{margin-top:10px;color:var(--ink2);font-size:15px;line-height:23px}
.s .s-chip{display:inline-flex;align-items:center;height:38px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.5);font-weight:600;font-size:14px;color:#fff}
.s .s-chip[aria-current]{background:#fff;color:var(--ink);border-color:#fff}
.s .s-chip--d{border-color:#d6cfe0;color:var(--ink)}
.s .s-chip--d[aria-current]{background:var(--ink);color:#fff;border-color:var(--ink)}
.s-prose{columns:2;column-gap:56px;font-size:16px;line-height:27px;color:var(--ink2)}
.s-prose p{margin-bottom:18px;break-inside:avoid}
.s-prose h2{font:800 24px/30px "Schibsted Grotesk",sans-serif;color:var(--ink);margin:6px 0 12px;break-after:avoid}
.s-prose blockquote{margin:6px 0 18px;padding-left:18px;border-left:3px solid var(--accent);font:800 22px/30px "Schibsted Grotesk",sans-serif;color:var(--ink);break-inside:avoid}
.s-field{display:flex;flex-direction:column;gap:6px}
.s-field label{font-size:14px;font-weight:700}
.s-in{height:50px;padding:0 16px;border:1px solid #85779a;border-radius:12px;background:#fff;color:var(--ink);font:500 16px "Hanken Grotesk",sans-serif;width:100%}
textarea.s-in{height:auto;min-height:120px;padding:14px 16px}
.s-in:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.s-ok{background:#e9f4ea;border-radius:16px;padding:20px 24px;display:flex;gap:14px;align-items:flex-start}
.s-foot{background:var(--ink);color:#ddd4e8;padding:64px 0 32px;font-size:15px}
.s-foot .s-wrap{display:flex;flex-direction:column;gap:40px}
.s-foot-cols{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:40px}
.s-foot h4{margin:0 0 12px;color:#fff;font-size:15px}
.s-foot ul{list-style:none;padding:0;display:flex;flex-direction:column;gap:8px}
.s-foot .s-legal{border-top:1px solid rgba(255,255,255,.2);padding-top:24px;display:flex;justify-content:space-between;gap:12px;font-size:13px}
.s-social{display:flex;gap:10px}
.s-social a{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.4);display:grid;place-items:center;font-size:12px;font-weight:700;color:#fff}
.s .ph{position:relative;overflow:hidden;background-color:#d9cfc4;background-image:repeating-linear-gradient(135deg,rgba(35,0,63,.05) 0 2px,transparent 2px 14px);border-radius:22px;display:grid;place-items:center;color:#5b4a73;cursor:pointer}
.s .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none}
.s .ph-lab{display:inline-flex;align-items:center;gap:8px;max-width:80%;text-align:center;font:600 13px/18px "Hanken Grotesk",sans-serif;background:rgba(255,255,255,.88);border-radius:999px;padding:8px 14px;position:relative}
.s .ph--dark{background-color:#4b3b47}
.s-toc{display:flex;flex-direction:column;gap:6px}
.s-toc a{padding:8px 12px;border-radius:10px;font-weight:600;color:var(--ink2)}
.s-toc a:first-child{background:var(--tint);color:var(--ink)}
.s-weave{position:absolute;right:0;top:0;bottom:0;width:46%;pointer-events:none}
'''

MCSS = '''
.s-wrap{padding:0 22px}
.s-sec,.s-hero{height:844px}
.s-sec>.s-wrap{gap:22px}
.s-h1{font-size:42px;line-height:46px}
.s-h2{font-size:32px;line-height:36px}
.s-lead{font-size:17px;line-height:27px}
.s-p{font-size:15px;line-height:24px}
.s-manif{font-size:24px;line-height:33px}
.s-quote{font-size:24px;line-height:32px}
.s-nav{height:64px}
.s-links{display:none}
.s-btns{flex-direction:column}
.s .s-btn{width:100%}
.s-split,.s-split--photo,.s-split--photo-r{grid-template-columns:1fr;gap:20px}
.s-grid3,.s-grid4,.s-grid2{grid-template-columns:1fr;gap:12px}
.s-card{padding:20px;min-height:0;gap:8px}
.s-stats{grid-template-columns:1fr 1fr}
.s-stat{padding:18px 16px}
.s-stat b{font-size:40px;line-height:44px}
.s-stat span{font-size:13px;line-height:18px}
.s-thread{padding:12px 0;gap:12px}
.s-thread h3{font-size:17px;line-height:22px}
.s-thread p{font-size:14px;line-height:20px}
.s-hero::before{background:linear-gradient(180deg,rgba(20,0,36,.55) 0%,rgba(20,0,36,.8) 100%)}
.s-band{padding:28px;grid-template-columns:1fr;gap:18px;border-radius:22px}
.s-foot{padding:40px 0 24px}
.s-foot-cols{grid-template-columns:1fr;gap:24px}
.s-foot .s-legal{flex-direction:column}
.s-name{font-size:28px;line-height:32px}
.s-news img{height:150px}
.s-band{padding:22px}
'''

JS = "var f=this.files[0];if(!f)return;var l=this.parentNode,i=l.querySelector('img');i.src=URL.createObjectURL(f);i.style.display='block';l.querySelector('.ph-lab').style.display='none'"
def inp(label, h, dark=False, rad=22):
    return (f'<label class="ph{" ph--dark" if dark else ""}" aria-label="{label}" style="height:{h}px;border-radius:{rad}px">'
            f'<img alt="{label}"><span class="ph-lab">{ic(I["fichier"],16)}{label}<br><small>Cliquer pour ajouter votre photo</small></span>'
            f'<input type="file" accept="image/*" style="display:none" onchange="{JS}"></label>')
def img(k, h, alt, pos='center', rad=24):
    return f'<img class="s-img" src="{U(k)}" alt="{alt}" style="height:{h}px;object-position:{pos};border-radius:{rad}px">'

NAVI = [("La Fondation","SiteFondation"),("Universités","SiteUniversites"),("Devenir tisseur","SiteIntervenant"),("Récits","SiteActualites"),("Contact","SiteContact")]
def nav(active, mobile=False):
    ls = ''.join(f'<a href="{L(p)}"' + (' aria-current="page"' if n == active else '') + f'>{n}</a>' for n,p in NAVI)
    if mobile:
        return f'<header class="s-nav"><div class="s-wrap"><a href="{L("SiteAccueil")}" class="s-logo">{STAR(22,"#fff")}Fondation M</a><a href="#" class="s-btn s-btn--g s-btn--sm" style="margin-left:auto;width:auto;padding:0 14px" aria-label="Ouvrir le menu">{ic(I["liste"],20)}</a></div></header>'
    return (f'<header class="s-nav"><div class="s-wrap"><a href="{L("SiteAccueil")}" class="s-logo">{STAR(24,"#fff")}Fondation M</a>'
            f'<nav class="s-links" aria-label="Navigation principale">{ls}</nav>'
            f'<a href="{L("Connexion")}" class="s-btn s-btn--g s-btn--sm">Se connecter</a><a href="{L("SiteSoutenir")}" class="s-btn s-btn--w s-btn--sm">Soutenir</a></div></header>')

def cookie():
    return (f'<div class="s-cookie"><div class="s-wrap"><div role="dialog" aria-label="Cookies"><p><b>Vos données, votre choix.</b> Nous utilisons uniquement les cookies nécessaires au site et une mesure d\'audience anonyme si vous l\'acceptez.</p>'
            f'<a href="#" class="s-btn s-btn--sm">Refuser</a><a href="#" class="s-btn s-btn--i s-btn--sm">Accepter</a></div></div></div>')

def hero(active, photo, pos, eyebrow, h1, lead, btns='', extra='', mobile=False, cook=False):
    return (f'<section class="s-hero" style="background-image:url({U(photo)});background-position:{pos}">{nav(active, mobile)}'
            f'<div class="s-hero-body"><div class="s-wrap"><p class="s-eyebrow">{eyebrow}</p><h1 class="s-h1">{h1}</h1><p class="s-lead">{lead}</p>'
            f'{("<div class=s-btns>"+btns+"</div>") if btns else ""}{extra}</div></div>{cookie() if cook else ""}</section>')

def foot(mobile=False):
    if mobile:
        return f'''<footer class="s-foot"><div class="s-wrap"><div class="s-stack" style="gap:14px"><span class="s-logo" style="color:#fff">{STAR(22,"#fffdb4")}Fondation M</span><p>Les tisseurs de destin : relier chaque jeune à celles et ceux qui ont déjà fait le chemin.</p><div class="s-social"><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="YouTube">yt</a></div></div>
<ul><li><a href="{L("SiteFondation")}">La Fondation</a></li><li><a href="{L("SiteUniversites")}">Universités</a></li><li><a href="{L("SiteIntervenant")}">Devenir tisseur de destin</a></li><li><a href="{L("SiteSoutenir")}">Soutenir</a></li><li><a href="{L("SiteContact")}">Contact</a></li></ul>
<div class="s-legal"><span>© 2026 Fondation M</span><span><a href="{L("SiteLegal")}">Mentions légales</a> · <a href="{L("SiteLegal")}">Confidentialité</a></span></div></div></footer>'''
    return f'''<footer class="s-foot"><div class="s-wrap">
<div class="s-foot-cols">
<div class="s-stack" style="gap:16px"><span class="s-logo" style="color:#fff">{STAR(24,"#fffdb4")}Fondation M</span><p style="max-width:340px">Les tisseurs de destin : relier chaque jeune à celles et ceux qui ont déjà fait le chemin.</p>
<div class="s-social" aria-label="Réseaux sociaux"><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="YouTube">yt</a><a href="#" aria-label="X">x</a></div></div>
<div><h4>Agir</h4><ul><li><a href="{L("SiteUniversites")}">Inscrire mon université</a></li><li><a href="{L("SiteIntervenant")}">Devenir tisseur de destin</a></li><li><a href="{L("SiteSoutenir")}">Soutenir</a></li><li><a href="{L("Connexion")}">Se connecter</a></li></ul></div>
<div><h4>La Fondation</h4><ul><li><a href="{L("SiteFondation")}">Notre histoire</a></li><li><a href="{L("SiteFondation")}">Le programme</a></li><li><a href="{L("SiteActualites")}">Récits et actualités</a></li><li><a href="{L("SiteFaq")}">Questions fréquentes</a></li></ul></div>
<div><h4>Contact</h4><ul><li>Dakar, Sénégal</li><li>[e-mail de la Fondation]</li><li><a href="{L("SiteContact")}">Nous écrire</a></li></ul></div>
</div>
<div class="s-legal"><span>© 2026 Fondation M</span><span><a href="{L("SiteLegal")}">Mentions légales</a> · <a href="{L("SiteLegal")}">Confidentialité</a> · <a href="#">Gérer les cookies</a></span></div>
</div></footer>'''

def sec(body, kind='', style=''):
    return f'<section class="s-sec {kind}" style="{style}"><div class="s-wrap">{body}</div></section>'

def band(titre, txt, b1, h1, b2=None, h2=None):
    sb = f'<a href="{L(h2)}" class="s-btn s-btn--g">{b2}</a>' if b2 else ''
    return f'<div class="s-band"><div class="s-stack" style="gap:12px"><h2 class="s-h2" style="font-size:38px;line-height:42px">{titre}</h2><p class="s-lead">{txt}</p></div><div class="s-btns"><a href="{L(h1)}" class="s-btn s-btn--a">{b1}</a>{sb}</div></div>'

def news_card(cat, titre, date, k=None, label='', pos='center'):
    pic = f'<img src="{U(k)}" alt="{label}" style="object-position:{pos}">' if k else inp(label, 220, rad=0)
    return f'<article class="s-news">{pic}<div><span class="s-cat">{cat}</span><h3 class="s-h3"><a href="{L("SiteArticle")}">{titre}</a></h3><span class="s-date">{date}</span></div></article>'

def way(k, pos, alt, cat, titre, txt, btn, href):
    return f'<article class="s-way"><img src="{U(k)}" alt="{alt}" style="object-position:{pos}"><div><span class="s-cat">{cat}</span><h3 class="s-h3">{titre}</h3><p class="s-p" style="font-size:16px;line-height:25px">{txt}</p><a href="{L(href)}" class="s-btn s-btn--a s-btn--sm">{btn}</a></div></article>'

def threads(items):
    return ''.join(f'<div class="s-thread"><b>{i+1}</b><div><h3>{t}</h3><p>{d}</p></div></div>' for i,(t,d) in enumerate(items))

def faq(items, open0=False):
    return ''.join(f'<details{" open" if i==0 and open0 else ""}><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(items))

def weave():
    # fils tissés : motif décoratif, une seule fois sur le site
    p = ''
    cols = ['#c9400c','#23003f','#fffdb4','#c9400c','#bcacce','#23003f']
    for i,c in enumerate(cols):
        y = 60 + i*95
        p += f'<path d="M0 {y} C 160 {y-70}, 260 {y+70}, 420 {y} S 640 {y-70}, 800 {y}" fill="none" stroke="{c}" stroke-width="7" stroke-linecap="round" opacity=".9"/>'
    for i in range(7):
        x = 60 + i*110
        p += f'<path d="M{x} 0 C {x-50} 200, {x+50} 420, {x} 640" fill="none" stroke="#23003f" stroke-width="2" opacity=".25"/>'
    return f'<svg class="s-weave" viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{p}</svg>'

FILS = [("Le fil de la connaissance de soi","Mettre des mots sur sa personnalité, ses forces, ce qui donne envie de se lever le matin."),
        ("Le fil de la rencontre","Des professionnels racontent leur métier tel qu'il est, avec ses joies, ses doutes et ses détours."),
        ("Le fil de l'action","Repartir avec une prochaine étape concrète : une filière à explorer, un stage à chercher, un contact à suivre.")]
QUOTE_DIAW = "« Éduquer, ce n'est pas seulement transmettre un savoir. C'est aider chaque jeune à trouver la place qui lui revient, et lui montrer qu'il n'est pas seul pour y arriver. »"

S = {}
def page(name, title, active, sections, cook=False, mobile=False):
    n = len(sections)
    vh = MH if mobile else VH
    h = n*vh + (520 if mobile else 420)
    w = 390 if mobile else 1440
    inner = f'<div class="s" style="width:{w}px">{"".join(sections)}{foot(mobile)}</div>'
    S[name+'.dc.html'] = (title, doc(title, inner, w, h, CSS + (MCSS if mobile else '')), h, w)

def titre(eyebrow, h2, lead=None, right=None):
    r = f'<div>{right}</div>' if right else ''
    l = f'<p class="s-lead">{lead}</p>' if lead else ''
    return f'<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:32px"><div class="s-stack" style="gap:12px"><p class="s-eyebrow">{eyebrow}</p><h2 class="s-h2">{h2}</h2>{l}</div>{r}</div>'

# =============== ACCUEIL
page('SiteAccueil', 'Site : accueil', 'Accueil', [
hero('Accueil','mer3','center 70%','Les tisseurs de destin','Aucun destin ne se tisse seul.',
     'Nous relions des jeunes qui cherchent leur voie à des professionnels prêts à partager leur parcours. Parfois, une seule rencontre suffit à tout changer.',
     f'<a href="{L("SiteIntervenant")}" class="s-btn s-btn--a">Devenir tisseur de destin</a><a href="{L("SiteUniversites")}" class="s-btn s-btn--w">Inscrire mon université</a>', cook=True),

f'''<section class="s-sec s-white"><div class="s-wrap" style="position:relative"><div style="max-width:52%;display:flex;flex-direction:column;gap:28px;position:relative;z-index:1">
<p class="s-eyebrow">Pourquoi nous existons</p>
<p class="s-manif">Trop de jeunes choisissent leur avenir sans avoir jamais rencontré quelqu'un qui exerce le métier dont ils rêvent. Ils avancent seuls, avec des questions que personne n'entend.</p>
<p class="s-lead">Nous croyons qu'un destin se tisse à plusieurs mains : celles du jeune, de sa famille, de ses enseignants, et de ces professionnels qui ont un jour été à sa place.</p>
<a class="s-more" href="{L("SiteFondation")}">Découvrir la Fondation</a></div></div>{weave()}</section>''',

sec(f'''<div class="s-split s-split--photo">{img("mer1",620,"Un intervenant explique son métier à un groupe d'étudiants, face à la mer","center 55%")}
<div class="s-stack"><p class="s-eyebrow">Le programme</p><h2 class="s-h2">Les tisseurs de destin</h2>
<p class="s-p">Comme un pagne tissé à la main, un parcours se construit fil après fil. Le programme réunit trois fils que l'école seule ne peut pas toujours offrir.</p>
<div>{threads(FILS)}</div></div></div>'''),

sec(f'''<div class="s-split s-split--photo">{img("etu_coach",620,"Portrait d'une étudiante souriante en tenue de cérémonie","center 30%")}
<div class="s-stack" style="gap:26px"><p class="s-eyebrow">Un fil, une histoire</p>
<blockquote class="s-quote">« Je voulais faire comme tout le monde. Une heure avec une cheffe d'entreprise m'a donné le courage de choisir ma propre voie. »</blockquote>
<div class="s-who">{av("A",0)}<span><b>[Prénom], 22 ans</b><small>Étudiante en master, promotion 2026</small></span></div>
<a href="{L("SiteArticle")}" class="s-btn s-btn--w" style="align-self:flex-start">Lire son histoire</a>
<p class="s-note">Témoignage d'exemple, à remplacer par un vrai récit recueilli avec accord.</p></div></div>''','s-terra'),

sec(f'''<div class="s-split" style="grid-template-columns:1fr 1.1fr">
<div class="s-stack"><p class="s-eyebrow">Pilote 2026</p><h2 class="s-h2">Fil après fil, les premiers résultats</h2><p class="s-p">Derrière chaque chiffre, il y a un visage, une question posée, une porte entrouverte.</p><p class="s-note">Chiffres d'exemple, à remplacer par les données réelles du pilote.</p></div>
<div class="s-stats"><div class="s-stat"><b>1 840</b><span>jeunes ont rencontré un professionnel</span></div><div class="s-stat"><b>42</b><span>sessions dans 5 universités</span></div><div class="s-stat"><b>38</b><span>tisseurs de destin engagés</span></div><div class="s-stat"><b>9 / 10</b><span>étudiants se disent plus sûrs de leur choix</span></div></div></div>''','s-dark'),

sec(f'''<div class="s-split s-split--photo">{img("diaw",620,"Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M","center 30%")}
<div class="s-stack" style="gap:24px"><p class="s-eyebrow">Le fondateur</p>
<blockquote class="s-quote" style="font-size:30px;line-height:40px">{QUOTE_DIAW}</blockquote>
<div><p class="s-name">Amadou Diaw</p><p class="s-role">Président fondateur du Groupe ISM et de la Fondation M</p></div>
<a class="s-more" href="{L("SiteFondation")}">Notre histoire</a><p class="s-note">Proposition de citation, à valider avec M. Diaw.</p></div></div>''','s-white'),

sec(titre("Agir avec nous","Il y a une place pour vous dans ce tissage") + f'''<div class="s-grid3">
{way("foule2","center 45%","Des centaines d'étudiants réunis lors d'une cérémonie","Universités","Vous accompagnez des étudiants","Offrez-leur des rencontres que les cours ne permettent pas, sans aucune logistique à gérer.","Inscrire mon université","SiteUniversites")}
{way("mer2","center 60%","Un professionnel échange avec un groupe d'étudiants au bord de la mer","Professionnels","Vous exercez un métier","Racontez votre parcours, vos réussites comme vos détours. C'est exactement ce dont ils ont besoin.","Devenir tisseur de destin","SiteIntervenant")}
{way("remise","center 40%","Une remise de cadeau lors d'une cérémonie","Partenaires","Vous voulez soutenir","Financez des sessions et suivez leur impact depuis votre espace partenaire.","Soutenir la Fondation","SiteSoutenir")}</div>'''),

sec(titre("Récits et actualités","Des rencontres qui comptent", right=f'<a class="s-more" href="{L("SiteActualites")}">Tous les récits</a>') + f'''<div class="s-grid3">{news_card("Récit","Au bord de la mer, une classe pas comme les autres","12 novembre 2026","mer2","Un intervenant face à des étudiants au bord de la mer","center 60%")}{news_card("Annonce","Les tisseurs de destin arrivent dans cinq universités","5 novembre 2026","foule1","Étudiants réunis lors d'une cérémonie")}{news_card("Portrait","Ce que les étudiants nous ont appris cette année","28 octobre 2026","portrait","Portrait d'une diplômée souriante","center 25%")}</div><p class="s-note">Titres d'exemple, à remplacer par de vrais contenus.</p>''','s-white'),

sec(f'''<div class="s-stack" style="gap:20px"><p class="s-eyebrow">Ils tissent avec nous</p><div class="s-logos"><span>[Logo Groupe ISM]</span><span>[Logo université 1]</span><span>[Logo université 2]</span><span>[Logo université 3]</span><span>[Logo partenaire]</span></div></div>
{band("Le prochain destin commence peut-être avec vous","Université, professionnel ou partenaire : rejoignez celles et ceux qui tissent l'avenir des jeunes du Sénégal.","Rejoindre le programme","SiteContact","Soutenir","SiteSoutenir")}'''),
])

# =============== FONDATION
page('SiteFondation', 'Site : la Fondation', 'La Fondation', [
hero('La Fondation','foule2','center 45%','La Fondation M','Nous tissons des destins, fil après fil.','La Fondation M accompagne les jeunes vers une voie qui leur ressemble, en les reliant à celles et ceux qui ont déjà fait le chemin.'),

sec(f'''<div class="s-split s-split--photo">{img("diaw",640,"Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M","center 30%")}
<div class="s-stack" style="gap:18px"><p class="s-eyebrow">Notre histoire</p><h2 class="s-h2">Une fondation née de l'éducation</h2>
<p class="s-p">La Fondation M a été créée à l'initiative d'Amadou Diaw, président fondateur du Groupe ISM. Elle prolonge un engagement de toujours envers la jeunesse : avoir un impact concret sur les jeunes, les influencer positivement, les accompagner, leur transmettre des compétences et promouvoir la jeunesse.</p>
<blockquote class="s-quote" style="font-size:24px;line-height:33px">{QUOTE_DIAW}</blockquote>
<div><p class="s-name" style="font-size:30px;line-height:34px">Amadou Diaw</p><p class="s-role">Président fondateur du Groupe ISM et de la Fondation M</p></div>
<p class="s-note">Proposition de citation, à valider avec M. Diaw.</p></div></div>''','s-white'),

sec(titre("Ce qui nous guide","Quatre engagements envers chaque jeune") + f'''<div class="s-grid4">
<article class="s-card">{STAR(36,"#c9400c")}<h3 class="s-h3">Révéler</h3><p class="s-p">Chaque jeune porte une singularité. Nous l'aidons à la reconnaître et à en être fier.</p></article>
<article class="s-card">{STAR(36,"#23003f")}<h3 class="s-h3">Transmettre</h3><p class="s-p">Des savoir-faire concrets, partagés par ceux qui les pratiquent chaque jour.</p></article>
<article class="s-card">{STAR(36,"#bcacce")}<h3 class="s-h3">Accompagner</h3><p class="s-p">Personne ne devrait avancer seul. Nous restons présents à chaque étape.</p></article>
<article class="s-card">{STAR(36,"#c9400c")}<h3 class="s-h3">Promouvoir</h3><p class="s-p">Montrer au monde ce dont la jeunesse sénégalaise est capable.</p></article></div>'''),

sec(f'''<div class="s-split s-split--photo-r"><div class="s-stack"><p class="s-eyebrow">Le programme</p><h2 class="s-h2">Les tisseurs de destin</h2>
<p class="s-p">Au Sénégal, le tissage est un art de patience : chaque fil compte, et c'est leur rencontre qui fait la beauté du pagne. Notre programme fonctionne de la même façon.</p>
<div>{threads(FILS)}</div></div>{img("mer3",620,"Un intervenant face à des étudiants assis au bord de la mer","center 60%")}</div>''','s-terra'),

sec(f'''<div class="s-split s-split--photo">{img("enfants",560,"Des enfants dans une rue de Saint-Louis")}
<div class="s-stack"><p class="s-eyebrow">Pour tous les âges</p><h2 class="s-h2">De l'amphithéâtre à la cour d'école</h2>
<p class="s-p">Un destin se prépare tôt. Universités, collèges, écoles primaires : tous les établissements sont concernés. Le programme commence en 2026 avec les universités du Sénégal, puis s'ouvrira aux plus jeunes avec un accompagnement adapté à chaque âge.</p>
<div>{threads([("2026 : pilote dans les universités","Cinq universités, les premières sessions d'orientation."),("Ensuite : les partenaires financiers","Un espace pour suivre l'impact de chaque soutien."),("Puis : collèges et écoles primaires","Le programme à la rencontre des plus jeunes.")])}</div></div></div>''','s-white'),

sec(titre("L'équipe","Celles et ceux qui tiennent le métier à tisser") + f'''<div class="s-grid4">{''.join(f'<div class="s-stack" style="gap:12px">{inp(t,340)}<b>[Nom]</b><span class="s-p" style="font-size:15px">{r}</span></div>' for t,r in [("portrait de la direction","Direction"),("portrait de la coordination","Coordination du programme"),("portrait de la gestion des intervenants","Relation avec les tisseurs"),("portrait de l'impact et des partenariats","Impact et partenaires")])}</div>'''),

sec(band("Rejoignez le tissage","Université, professionnel ou partenaire : il y a un fil qui n'attend que vous.","Nous écrire","SiteContact","Soutenir","SiteSoutenir")),
])

# =============== UNIVERSITES
page('SiteUniversites', 'Site : universités', 'Universités', [
hero('Universités','foule1','center 40%','Pour les universités','Ouvrez vos amphis à des parcours réels.','Vos étudiants ont des questions que les cours ne couvrent pas. Les tisseurs de destin leur amènent des professionnels qui y répondent avec leur propre histoire.',
     f'<a href="{L("InscUniv1")}" class="s-btn s-btn--a">Inscrire mon université</a><a href="{L("SiteContact")}" class="s-btn s-btn--w">Parler à la Fondation</a>'),

sec(titre("Ce que vous offrez à vos étudiants","Des rencontres qui donnent du sens aux études") + f'''<div class="s-grid3">
<article class="s-card"><h3 class="s-h3">Des professionnels de confiance</h3><p class="s-p">Chaque tisseur de destin est rencontré par la Fondation et signe une charte avant d'intervenir.</p></article>
<article class="s-card"><h3 class="s-h3">Une réponse sous 48 à 72 h</h3><p class="s-p">Vous exprimez un besoin, la Fondation s'occupe de tout et vous tient informé.</p></article>
<article class="s-card"><h3 class="s-h3">Un bilan après chaque session</h3><p class="s-p">Présence, avis anonymes des étudiants, synthèse prête à partager avec votre direction.</p></article></div>'''),

sec(f'''<div class="s-split s-split--photo">{img("foule2",620,"Des centaines d'étudiants réunis lors d'une cérémonie","center 45%")}
<div class="s-stack"><p class="s-eyebrow">Le déroulé</p><h2 class="s-h2">De la demande au bilan, en quatre étapes</h2>
<div>{threads([("Vous créez votre compte","La Fondation le valide sous 48 h."),("Vous exprimez un besoin","Un thème, une promotion, une date, un format."),("La rencontre a lieu","Un QR code permet de noter la présence et de recueillir les avis."),("Vous recevez le bilan","Pour votre direction, vos enseignants et vos partenaires.")])}</div></div></div>''','s-white'),

sec(f'''<div class="s-split"><div class="s-stack" style="gap:24px"><blockquote class="s-quote">« Ce jour-là, nos étudiants ont découvert des métiers qu'aucun cours ne leur avait montrés. Certains en parlent encore. »</blockquote><div class="s-who">{av("R",1)}<span><b>[Nom du référent]</b><small>Université partenaire du pilote</small></span></div><p class="s-note">Témoignage d'exemple, à remplacer.</p></div>
<div class="s-stack" style="align-items:flex-start"><h2 class="s-h2" style="font-size:34px;line-height:40px">Votre université peut rejoindre le programme dès cette année.</h2><a href="{L("InscUniv1")}" class="s-btn s-btn--w">Inscrire mon université</a></div></div>''','s-terra'),

sec(f'''<div class="s-split" style="align-items:flex-start"><div class="s-stack"><p class="s-eyebrow">Avant de vous lancer</p><h2 class="s-h2">Questions fréquentes</h2><a class="s-more" href="{L("SiteFaq")}">Toutes les questions</a></div>
<div class="s-faq">{faq([("Combien cela coûte-t-il ?","Le pilote est gratuit pour les universités. Les conditions suivantes seront communiquées par la Fondation."),("Qui choisit l'intervenant ?","Vous pouvez en proposer un depuis le catalogue ou laisser la Fondation choisir."),("Les étudiants ont-ils besoin d'un compte ?","Non. Ils scannent un QR code en fin de session pour donner leur avis, de façon anonyme."),("Comment prouver que je représente l'université ?","La Fondation vérifie votre rôle avant d'activer le compte.")], True)}</div></div>'''),
])

# =============== INTERVENANT
page('SiteIntervenant', 'Site : devenir tisseur de destin', 'Devenir tisseur', [
hero('Devenir tisseur','mer2','center 60%','Devenir tisseur de destin','Quelqu\'un vous a ouvert une porte. À votre tour.','Médecin, juriste, artisane, ingénieur, entrepreneur : votre parcours, avec ses réussites et ses détours, peut éclairer des années de vie d\'un jeune qui hésite encore.',
     f'<a href="{L("InscInt1")}" class="s-btn s-btn--a">Devenir tisseur de destin</a><a href="{L("SiteFaq")}" class="s-btn s-btn--w">Lire les questions fréquentes</a>'),

sec(titre("Ce que vous y trouvez","Donner une heure, recevoir bien plus") + f'''<div class="s-grid3">
<article class="s-card">{STAR(32,"#c9400c")}<h3 class="s-h3">Le plaisir de transmettre</h3><p class="s-p">Voir dans un regard qu'une idée vient de naître, grâce à ce que vous avez raconté.</p></article>
<article class="s-card">{STAR(32,"#23003f")}<h3 class="s-h3">Un lien avec la jeunesse</h3><p class="s-p">Leurs questions bousculent, inspirent et donnent un autre regard sur son propre métier.</p></article>
<article class="s-card">{STAR(32,"#bcacce")}<h3 class="s-h3">Un cadre simple et sûr</h3><p class="s-p">La Fondation organise tout. Vous venez, vous partagez, vous repartez.</p></article></div>'''),

sec(f'''<div class="s-split s-split--photo-r"><div class="s-stack"><p class="s-eyebrow">Comment ça se passe</p><h2 class="s-h2">Quatre étapes, et la Fondation gère le reste</h2>
<div>{threads([("Vous candidatez","Dix minutes en ligne, en une seule page."),("La Fondation vous rencontre","Un court échange et la charte du tisseur."),("Vous recevez des propositions","Vous acceptez celles qui vous conviennent, à votre rythme."),("Vous intervenez","Vous pouvez déposer un support avant la session. Le jour J, tout est prêt.")])}</div></div>{img("mer1",620,"Un intervenant explique son métier devant des étudiants","center 55%")}</div>''','s-white'),

sec(f'''<div class="s-split"><div class="s-stack" style="gap:24px"><blockquote class="s-quote">« Je suis venue raconter mon métier. Je suis repartie avec vingt questions qui m'ont fait repenser le mien. »</blockquote><div class="s-who">{av("F",2)}<span><b>[Nom de l'intervenante]</b><small>Directrice, [entreprise]</small></span></div><p class="s-note">Témoignage d'exemple, à remplacer.</p></div>
<div class="s-faq">{faq([("Combien de temps faut-il donner ?","Une à deux sessions par trimestre suffisent. Vous choisissez votre rythme."),("Suis-je rémunéré ?","L'engagement est bénévole. Les frais de déplacement sont à préciser par la Fondation."),("Dois-je donner mes coordonnées aux étudiants ?","Non. La Fondation reste l'intermédiaire, pour votre tranquillité et celle des étudiants."),("Qui peut devenir tisseur de destin ?","Tout professionnel avec quelques années d'expérience et l'envie sincère de transmettre.")], True)}</div></div>''','s-terra'),

sec(band("Votre histoire peut en écrire une autre","La candidature prend dix minutes. La rencontre, elle, peut compter pour toute une vie.","Devenir tisseur de destin","InscInt1")),
])

# =============== SOUTENIR
page('SiteSoutenir', 'Site : soutenir', 'Soutenir', [
hero('Soutenir','remise','center 40%','Soutenir la Fondation','Offrez un fil de plus à un destin.','Chaque session financée, c\'est une salle entière de jeunes qui repartent avec une idée plus claire de leur avenir, et l\'envie d\'y croire.',
     f'<a href="{L("SiteContact")}" class="s-btn s-btn--a">Devenir partenaire</a>'),

sec(titre("Trois façons d'agir","Choisissez votre manière de tisser") + f'''<div class="s-grid3">
{way("foule1","center","Étudiants réunis lors d'une cérémonie","Financer","Financer des sessions","Prenez en charge des rencontres dans l'université de votre choix et suivez chacune d'elles.","En parler","SiteContact")}
{way("mer3","center 60%","Un intervenant face à des étudiants au bord de la mer","Parrainer","Parrainer une université","Accompagnez une promotion entière sur une année, de la première rencontre au bilan.","En parler","SiteContact")}
{way("etu_homme","center 30%","Portrait d'un étudiant diplômé","Mobiliser","Mobiliser vos équipes","Vos collaborateurs deviennent tisseurs de destin et partagent leur métier avec les étudiants.","Voir comment","SiteIntervenant")}</div>'''),

sec(f'''<div class="s-split"><div class="s-stack"><p class="s-eyebrow">Transparence</p><h2 class="s-h2">Voyez ce que votre soutien fait naître</h2><p class="s-p">Sessions financées, jeunes rencontrés, avis recueillis : tout est visible depuis votre espace partenaire, avec des rapports à télécharger.</p><a href="{L("Connexion")}" class="s-btn s-btn--w" style="align-self:flex-start">Accéder à mon espace</a></div>
{inp("tableau de bord d'un partenaire ouvert sur un ordinateur",520,True)}</div>''','s-dark'),

sec(f'''<div class="s-split s-split--photo">{img("remise",520,"Une remise de cadeau lors d'une cérémonie","center 40%")}
<div class="s-stack" style="gap:24px"><blockquote class="s-quote">« Nous voulions un engagement dont on voit les effets. Ici, on voit des visages. »</blockquote><div class="s-who">{av("P",3)}<span><b>[Nom du partenaire]</b><small>[Entreprise partenaire]</small></span></div><p class="s-note">Témoignage d'exemple, à remplacer.</p>
{band("Parlons de votre engagement","Notre équipe vous répond sous 48 à 72 h.","Nous écrire","SiteContact").replace('padding:56px 64px','padding:32px 36px').replace('font-size:38px;line-height:42px','font-size:28px;line-height:32px')}</div></div>''','s-white'),
])

# =============== ACTUALITES
chips = ''.join(f'<a href="#" class="s-chip"' + (' aria-current="true"' if i==0 else '') + f'>{t}</a>' for i,t in enumerate(["Tous","Récits","Portraits","Annonces","Résultats"]))
page('SiteActualites', 'Site : récits et actualités', 'Récits', [
hero('Récits','mer1','center 55%','Récits et actualités','Des rencontres qui comptent.','Les histoires des jeunes, des tisseurs de destin et des universités qui font vivre le programme.', extra=f'<div class="s-btns">{chips}</div>'),

sec(f'''<article class="s-news" style="flex-direction:row;min-height:0"><img src="{U("mer2")}" alt="Un intervenant face à des étudiants au bord de la mer" style="width:50%;height:340px;object-position:center 60%"><div style="justify-content:center;gap:14px;padding:40px;flex:1"><span class="s-cat">À la une · Récit</span><h2 class="s-h2" style="font-size:34px;line-height:38px"><a href="{L("SiteArticle")}">Au bord de la mer, une classe pas comme les autres</a></h2><p class="s-p">Un tableau, des chaises, l'océan pour horizon. Récit d'une rencontre où des étudiants ont osé poser les questions qui comptent vraiment.</p><span class="s-date">12 novembre 2026</span><a class="s-more" href="{L("SiteArticle")}">Lire le récit</a></div></article>
<div class="s-grid3">{news_card("Annonce","Les tisseurs de destin arrivent dans cinq universités","5 novembre 2026","foule1","Étudiants réunis lors d'une cérémonie")}{news_card("Portrait","Ce que les étudiants nous ont appris cette année","28 octobre 2026","portrait","Portrait d'une diplômée souriante","center 25%")}{news_card("Résultats","Neuf étudiants sur dix plus sûrs de leur choix","20 octobre 2026","etu_homme","Portrait d'un étudiant diplômé","center 30%")}</div>'''),

sec(f'''<div class="s-grid3">{news_card("Appel","Nous cherchons des tisseurs dans le numérique","14 octobre 2026",None,"professionnel devant un ordinateur")}{news_card("Coulisses","Une journée avec l'équipe de la Fondation","6 octobre 2026",None,"équipe en réunion")}{news_card("Annonce","De nouveaux partenaires rejoignent le tissage","30 septembre 2026",None,"partenariat")}</div>
<div style="display:flex;justify-content:center;gap:10px"><a href="#" class="s-chip s-chip--d">Précédente</a><a href="#" class="s-chip s-chip--d" aria-current="true">1</a><a href="#" class="s-chip s-chip--d">2</a><a href="#" class="s-chip s-chip--d">Suivante</a></div>
<p class="s-note">Titres d'exemple, à remplacer par de vrais contenus.</p>
{band("Vous aussi, vous avez un fil à transmettre","Rejoignez les tisseurs de destin et partagez votre parcours avec des étudiants.","Devenir tisseur de destin","SiteIntervenant")}''','s-white'),
])

# =============== ARTICLE
page('SiteArticle', 'Site : article', 'Récits', [
hero('Récits','mer3','center 60%','Récit · 12 novembre 2026 · Lecture : 4 min','Au bord de la mer, une classe pas comme les autres','Un tableau blanc, quelques chaises, un banc de bois. Et devant, l\'océan. Ce matin-là, la salle de classe n\'avait pas de murs.',
     f'<a href="{L("SiteActualites")}" class="s-btn s-btn--g">Retour aux récits</a>'),

sec(f'''<div class="s-prose">
<p>Ils étaient une dizaine, en chemise blanche, carnet sur les genoux. Face à eux, un professionnel venu raconter son métier. Pas un cours, pas une conférence : une conversation. Le genre de conversation que beaucoup d'entre eux n'avaient jamais eue.</p>
<h2>Les questions qu'on n'ose pas poser</h2>
<p>Au début, le silence. Puis une main se lève. « Est-ce que vous avez déjà eu peur de vous tromper ? » La réponse vient sans détour : oui, souvent. Il raconte une première orientation ratée, un changement de cap, des années de doute avant de trouver sa place. Les regards changent. Ce n'est plus un expert qui parle, c'est quelqu'un qui leur ressemble.</p>
<p>C'est tout l'esprit des tisseurs de destin. Personne ne vient avec un parcours parfait. Chacun apporte un fil : une expérience, un échec surmonté, un conseil qu'il aurait aimé recevoir à vingt ans.</p>
<blockquote>« Je croyais être la seule à ne pas savoir quoi faire. En fait, lui non plus ne savait pas, à mon âge. »</blockquote>
<h2>Repartir avec une prochaine étape</h2>
<p>À la fin de la rencontre, chaque étudiant a noté une action concrète : contacter une entreprise, se renseigner sur une filière, demander un stage. Puis ils ont scanné un QR code pour donner leur avis, de façon anonyme. Ces retours aident la Fondation à améliorer chaque session.</p>
<p>Quand le soleil a commencé à baisser, personne ne semblait pressé de partir. Les conversations ont continué, par petits groupes, au bord de l'eau.</p>
<p class="s-note">Récit d'exemple, à remplacer par un vrai compte rendu de session.</p></div>
<div style="display:flex;gap:12px;align-items:center"><b>Partager</b><a href="#" class="s-chip s-chip--d">LinkedIn</a><a href="#" class="s-chip s-chip--d">Facebook</a><a href="#" class="s-chip s-chip--d">WhatsApp</a></div>''','s-white'),

sec(titre("À lire aussi","D'autres fils, d'autres histoires") + f'''<div class="s-grid3">{news_card("Annonce","Les tisseurs de destin arrivent dans cinq universités","5 novembre 2026","foule1","Étudiants réunis lors d'une cérémonie")}{news_card("Portrait","Ce que les étudiants nous ont appris cette année","28 octobre 2026","portrait","Portrait d'une diplômée souriante","center 25%")}{news_card("Résultats","Neuf étudiants sur dix plus sûrs de leur choix","20 octobre 2026","etu_homme","Portrait d'un étudiant diplômé","center 30%")}</div>
{band("Vous aussi, vous avez un fil à transmettre","Rejoignez les tisseurs de destin et partagez votre parcours avec des étudiants.","Devenir tisseur de destin","SiteIntervenant")}'''),
])

# =============== FAQ
groups = [("Le programme",[("Qu'est-ce que Les tisseurs de destin ?","Le programme de la Fondation M. Il relie des jeunes à des professionnels qui partagent leur parcours, pour les aider à choisir une voie qui leur ressemble."),("Pourquoi ce nom ?","Parce qu'un destin se construit fil après fil, avec l'aide de plusieurs personnes. Chaque professionnel apporte le sien."),("Qui peut en bénéficier ?","En 2026, les étudiants des universités partenaires du pilote. Les collèges et écoles suivront.")]),
("Universités",[("Combien cela coûte-t-il ?","Le pilote est gratuit pour les universités."),("Combien de temps pour avoir une réponse ?","La Fondation confirme sous 48 à 72 h."),("Puis-je proposer un intervenant ?","Oui. Vous pouvez proposer un professionnel de votre réseau, la Fondation le rencontre et le valide.")]),
("Tisseurs de destin",[("Suis-je rémunéré ?","L'engagement est bénévole."),("Mes coordonnées sont-elles partagées ?","Non, la Fondation reste l'intermédiaire."),("Combien de sessions par an ?","Autant que vous le souhaitez, à votre rythme.")]),
("Étudiants et données",[("Dois-je créer un compte ?","Non, un QR code suffit pour donner son avis."),("Mon avis est-il anonyme ?","Oui. Les résultats ne sont affichés qu'à partir de cinq réponses."),("Où sont stockées les données ?","[À préciser par la Fondation].")])]
page('SiteFaq', 'Site : questions fréquentes', 'Contact', [
hero('Contact','foule1','center 40%','Aide','Questions fréquentes.','Tout ce qu\'il faut savoir pour rejoindre le programme. Une autre question ? Écrivez-nous.',
     f'<a href="{L("SiteContact")}" class="s-btn s-btn--w">Nous écrire</a>'),
sec('<div class="s-grid2" style="gap:40px;align-items:start">' + ''.join(f'<div class="s-stack" style="gap:14px"><h2 class="s-h3" style="font-size:24px">{g}</h2><div class="s-faq">{faq(q)}</div></div>' for g,q in groups) + '</div>'),
])

# =============== CONTACT / MERCI
form_fields = f'''<div class="s-field"><label for="q">Vous êtes</label><select class="s-in" id="q"><option>Une université</option><option>Un professionnel</option><option>Une entreprise</option><option>Un partenaire financier</option><option>Autre</option></select></div>
<div class="s-grid2" style="gap:16px"><div class="s-field"><label for="n">Nom</label><input class="s-in" id="n"></div><div class="s-field"><label for="e">E-mail</label><input class="s-in" id="e" type="email"></div></div>
<div class="s-field"><label for="m">Message</label><textarea class="s-in" id="m"></textarea></div>'''
def contact(merci):
    left = f'''<div class="s-stack"><p class="s-eyebrow">Contact</p><h2 class="s-h2">Écrivons la suite ensemble</h2><p class="s-p">Une université à inscrire, un parcours à partager, un soutien à proposer ? La Fondation vous répond sous 48 à 72 h.</p>{inp("la façade des locaux de la Fondation à Dakar",260)}<p class="s-p"><b>Adresse</b><br>[Adresse de la Fondation], Dakar</p></div>'''
    if merci:
        right = f'''<div class="s-card" style="gap:20px;padding:40px"><div class="s-ok" role="status">{ic(I["check"],22)}<div><b>Message bien reçu</b><p class="s-p" style="font-size:15px">Merci de vouloir tisser avec nous. La Fondation vous répond sous 48 à 72 h à l'adresse indiquée.</p></div></div><div class="s-btns"><a href="{L("SiteAccueil")}" class="s-btn s-btn--a">Retour à l'accueil</a><a href="{L("SiteActualites")}" class="s-btn">Lire les récits</a></div></div>'''
    else:
        right = f'''<form class="s-card" style="gap:18px;padding:40px" aria-label="Formulaire de contact">{form_fields}<a href="{L("SiteContactMerci")}" class="s-btn s-btn--a" style="align-self:flex-start">Envoyer le message</a><p class="s-note">Vos données servent uniquement à vous répondre.</p></form>'''
    return sec(f'<div class="s-split" style="align-items:start">{left}{right}</div>')
hc = lambda: hero('Contact','stlouis','center 40%','Contact','Parlons de votre projet.','Université, professionnel, entreprise ou partenaire : il y a toujours quelqu\'un pour vous répondre.')
page('SiteContact', 'Site : contact', 'Contact', [hc(), contact(False)])
page('SiteContactMerci', 'Site : contact envoyé', 'Contact', [hc(), contact(True)])

# =============== LEGAL
page('SiteLegal', 'Site : mentions légales et confidentialité', 'Contact', [
hero('Contact','stlouis','center 40%','Informations légales','Mentions légales et confidentialité.','Ce que nous collectons, pourquoi, et vos droits.'),
sec(f'''<div class="s-split" style="grid-template-columns:240px 1fr;align-items:start"><nav class="s-toc" aria-label="Sommaire"><a href="#">Mentions légales</a><a href="#">Données personnelles</a><a href="#">Anonymat des avis</a><a href="#">Cookies</a><a href="#">Vos droits</a></nav>
<div class="s-prose" style="columns:1"><h2>Mentions légales</h2><p>[Dénomination, statut, adresse, responsable de la publication, hébergeur. À fournir par la Fondation.]</p>
<h2>Données personnelles</h2><p>[Données collectées, finalités, durées de conservation. À rédiger avec la Fondation.]</p>
<h2>Anonymat des avis</h2><p>Les étudiants n'ont pas besoin de compte. Leurs avis sont anonymes et ne sont affichés qu'à partir de cinq réponses.</p>
<h2>Cookies</h2><p>[Cookies nécessaires et mesure d'audience. À préciser.]</p>
<h2>Vos droits</h2><p>[Accès, rectification, suppression : adresse de contact.]</p></div></div>''','s-white'),
])

# =============== MOBILES
mh = lambda active, photo, pos, eyebrow, h1, lead, btns='': hero(active, photo, pos, eyebrow, h1, lead, btns, mobile=True)
page('SiteAccueilMobile', 'Site : accueil (mobile)', 'Accueil', [
mh('Accueil','mer3','center 70%','Les tisseurs de destin','Aucun destin ne se tisse seul.','Nous relions des jeunes qui cherchent leur voie à des professionnels prêts à partager leur parcours.',
   f'<a href="{L("SiteIntervenant")}" class="s-btn s-btn--a">Devenir tisseur de destin</a><a href="{L("SiteUniversites")}" class="s-btn s-btn--w">Inscrire mon université</a>'),
sec(f'''<p class="s-eyebrow">Pourquoi nous existons</p><p class="s-manif">Trop de jeunes choisissent leur avenir sans avoir jamais rencontré quelqu'un qui exerce le métier dont ils rêvent.</p><p class="s-p">Nous croyons qu'un destin se tisse à plusieurs mains : celles du jeune, de sa famille, de ses enseignants, et de ces professionnels qui ont un jour été à sa place.</p><a class="s-more" href="{L("SiteFondation")}">Découvrir la Fondation</a>''','s-white'),
sec(f'''{img("mer1",220,"Un intervenant explique son métier à des étudiants","center 55%",18)}<p class="s-eyebrow">Le programme</p><h2 class="s-h2">Les tisseurs de destin</h2><div>{threads(FILS)}</div>'''),
sec(f'''{img("etu_coach",300,"Portrait d'une étudiante souriante","center 30%",18)}<blockquote class="s-quote">« Une heure avec une cheffe d'entreprise m'a donné le courage de choisir ma propre voie. »</blockquote><div class="s-who">{av("A",0)}<span><b>[Prénom], 22 ans</b><small>Étudiante en master</small></span></div><a href="{L("SiteArticle")}" class="s-btn s-btn--w">Lire son histoire</a>''','s-terra'),
sec(f'''<p class="s-eyebrow">Pilote 2026</p><h2 class="s-h2">Fil après fil, les premiers résultats</h2><div class="s-stats"><div class="s-stat"><b>1 840</b><span>jeunes rencontrés</span></div><div class="s-stat"><b>42</b><span>sessions</span></div><div class="s-stat"><b>38</b><span>tisseurs engagés</span></div><div class="s-stat"><b>9/10</b><span>plus sûrs de leur choix</span></div></div><p class="s-note">Chiffres d'exemple.</p>''','s-dark'),
sec(f'''{img("diaw",330,"Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M","center 25%",18)}<p class="s-eyebrow">Le fondateur</p><blockquote class="s-quote" style="font-size:20px;line-height:28px">{QUOTE_DIAW}</blockquote><div><p class="s-name">Amadou Diaw</p><p class="s-role" style="font-size:14px">Président fondateur du Groupe ISM et de la Fondation M</p></div>''','s-white'),
sec(f'''<p class="s-eyebrow">Agir avec nous</p><h2 class="s-h2">Il y a une place pour vous</h2><div class="s-grid3"><article class="s-card"><span class="s-cat">Universités</span><h3 class="s-h3">Vous accompagnez des étudiants</h3><a href="{L("SiteUniversites")}" class="s-more">Inscrire mon université</a></article><article class="s-card"><span class="s-cat">Professionnels</span><h3 class="s-h3">Vous exercez un métier</h3><a href="{L("SiteIntervenant")}" class="s-more">Devenir tisseur de destin</a></article><article class="s-card"><span class="s-cat">Partenaires</span><h3 class="s-h3">Vous voulez soutenir</h3><a href="{L("SiteSoutenir")}" class="s-more">Soutenir la Fondation</a></article></div>'''),
sec(f'''<p class="s-eyebrow">Récits</p>{news_card("Récit","Au bord de la mer, une classe pas comme les autres","12 novembre 2026","mer2","Un intervenant face à des étudiants","center 60%")}<a class="s-more" href="{L("SiteActualites")}">Tous les récits</a>{band("Le prochain destin commence peut-être avec vous","Rejoignez celles et ceux qui tissent l'avenir des jeunes.","Rejoindre le programme","SiteContact")}''','s-white'),
], mobile=True)

page('SiteFondationMobile', 'Site : la Fondation (mobile)', 'La Fondation', [
mh('La Fondation','foule2','center 45%','La Fondation M','Nous tissons des destins, fil après fil.','Accompagner chaque jeune vers une voie qui lui ressemble.'),
sec(f'''{img("diaw",340,"Amadou Diaw","center 25%",18)}<p class="s-eyebrow">Notre histoire</p><h2 class="s-h2">Une fondation née de l'éducation</h2><p class="s-p">Créée à l'initiative d'Amadou Diaw, président fondateur du Groupe ISM, la Fondation prolonge un engagement de toujours envers la jeunesse.</p>''','s-white'),
sec('<p class="s-eyebrow">Ce qui nous guide</p><h2 class="s-h2">Quatre engagements</h2><div class="s-grid4">' + ''.join(f'<article class="s-card" style="flex-direction:row;align-items:center;gap:14px">{STAR(26,c)}<div><h3 class="s-h3" style="font-size:18px">{t}</h3><p class="s-p" style="font-size:14px;line-height:20px">{d}</p></div></article>' for c,t,d in [("#c9400c","Révéler","Reconnaître sa singularité."),("#23003f","Transmettre","Des savoir-faire concrets."),("#bcacce","Accompagner","Personne n'avance seul."),("#c9400c","Promouvoir","Faire rayonner la jeunesse.")]) + '</div>'),
sec(f'''<p class="s-eyebrow">Le programme</p><h2 class="s-h2">Les tisseurs de destin</h2><div>{threads(FILS)}</div>''','s-terra'),
sec(f'''{img("enfants",240,"Des enfants dans une rue de Saint-Louis","center",18)}<h2 class="s-h2">De l'amphithéâtre à la cour d'école</h2><p class="s-p">2026 : pilote dans les universités. Ensuite, collèges et écoles primaires, avec un accompagnement adapté à chaque âge.</p><a href="{L("SiteContact")}" class="s-btn s-btn--w">Rejoindre le tissage</a>''','s-dark'),
], mobile=True)

page('SiteIntervenantMobile', 'Site : devenir tisseur (mobile)', 'Devenir tisseur', [
mh('Devenir tisseur','mer2','center 60%','Devenir tisseur de destin','Quelqu\'un vous a ouvert une porte. À votre tour.','Votre parcours peut éclairer des années de vie d\'un jeune qui hésite encore.',f'<a href="{L("InscInt1")}" class="s-btn s-btn--a">Devenir tisseur de destin</a>'),
sec(f'''<p class="s-eyebrow">Comment ça se passe</p><h2 class="s-h2">Quatre étapes</h2><div>{threads([("Vous candidatez","Dix minutes en ligne."),("La Fondation vous rencontre","Un court échange et la charte."),("Vous recevez des propositions","À votre rythme."),("Vous intervenez","La Fondation gère le reste.")])}</div>''','s-white'),
sec(f'''<h2 class="s-h2">Questions fréquentes</h2><div class="s-faq">{faq([("Combien de temps faut-il donner ?","Une à deux sessions par trimestre."),("Suis-je rémunéré ?","L'engagement est bénévole."),("Mes coordonnées sont-elles partagées ?","Non, la Fondation reste l'intermédiaire.")], True)}</div><a href="{L("InscInt1")}" class="s-btn s-btn--a">Devenir tisseur de destin</a>'''),
], mobile=True)

page('SiteContactMobile', 'Site : contact (mobile)', 'Contact', [
mh('Contact','stlouis','center 40%','Contact','Parlons de votre projet.','La Fondation répond sous 48 à 72 h.'),
sec(f'''<form class="s-card" style="gap:14px;padding:22px" aria-label="Formulaire de contact">{form_fields.replace('class="s-grid2" style="gap:16px"','class="s-stack" style="gap:14px"')}<a href="{L("SiteContactMerci")}" class="s-btn s-btn--a">Envoyer le message</a></form>''','s-white'),
], mobile=True)

OUT = '/home/claude/canvas/project/'
for name,(title,html,h,w) in S.items():
    open(OUT+name,'w').write(html)
json.dump({n:(t,h,w) for n,(t,_,h,w) in S.items()}, open('/tmp/site_boards.json','w'))
print(len(S))
