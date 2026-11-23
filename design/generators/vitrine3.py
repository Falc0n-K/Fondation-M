from base import *
import json, re
BLOB = "/_blob/a2962962f4ae8b7ae235938b4628eda1"
L = lambda p: p + ".dc.html"

CSS2 = '''
.s-faq summary::after{content:"+"}
.s-faq details[open] summary::after{content:"\\2212"}
.s-top{background:var(--ink);color:#ece6f3;font-size:13px}
.s-top .s-wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;min-height:36px;align-items:center}
.s-hero{position:relative;color:#fff;background:linear-gradient(rgba(35,0,63,.45),rgba(0,0,0,.6)),#23003f url(__BLOB__) center 40%/cover no-repeat}
.s-hero .s-eyebrow{color:#fffdb4}
.s-hero .s-lead{color:#fff}
.s-hero--p{background:linear-gradient(rgba(35,0,63,.6),rgba(0,0,0,.6)),#23003f url(__BLOB__) center 30%/cover no-repeat}
.s-feat{margin-top:-96px;position:relative;z-index:2}
.s-feat .s-card{padding:28px;gap:12px}
.s-feat .s-card a.s-more{margin-top:auto}
.s-more{font-weight:700;color:var(--accent);border-bottom:2px solid currentColor;align-self:flex-start;padding-bottom:1px}
.s-more:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.s-verb{border-top:3px solid var(--ink);padding-top:20px;display:flex;flex-direction:column;gap:12px}
.s-verb h3{font:800 34px/38px "Schibsted Grotesk",sans-serif}
.s-verb ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.s-verb li a{font-weight:600;color:var(--accent)}
.s-news{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 1px 2px rgba(35,0,63,.05),0 4px 16px rgba(35,0,63,.05);display:flex;flex-direction:column}
.s-news .ph{border-radius:0;min-height:200px}
.s-news .s-bd{padding:20px 22px 24px;display:flex;flex-direction:column;gap:10px}
.s-cat{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.s-date{font-size:13px;color:var(--ink2)}
.s-chip{display:inline-flex;align-items:center;height:36px;padding:0 16px;border-radius:999px;border:1px solid #d6cfe0;background:#fff;font-weight:600;font-size:14px;color:var(--ink)}
.s-chip[aria-current]{background:var(--ink);border-color:var(--ink);color:#fff}
.s-news-form{background:var(--tint);border-radius:24px;padding:40px}
.s-cookie{position:absolute;left:24px;right:24px;bottom:24px;z-index:5;background:#fff;border-radius:20px;padding:20px 24px;box-shadow:0 8px 32px rgba(35,0,63,.25);display:flex;flex-wrap:wrap;align-items:center;gap:16px;max-width:880px;margin:0 auto}
.s-cookie p{flex:1 1 360px;font-size:14px;line-height:21px}
.s-social{display:flex;gap:10px;flex-wrap:wrap}
.s-social a{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.4);display:grid;place-items:center;font-size:12px;font-weight:700}
.s-toc{position:sticky;top:24px;display:flex;flex-direction:column;gap:6px}
.s-toc a{padding:8px 12px;border-radius:10px;font-weight:600;color:var(--ink2)}
.s-toc a:first-child{background:var(--tint);color:var(--ink)}
.s-prose{max-width:720px;display:flex;flex-direction:column;gap:18px}
.s-prose h2{font:800 28px/34px "Schibsted Grotesk",sans-serif;margin-top:16px}
.s-prose p{color:var(--ink2)}
.s-ok{background:#e9f4ea;border-radius:16px;padding:20px 24px;display:flex;gap:14px;align-items:flex-start}
.s .s-nav .s-links{margin-left:auto}
.s a.s-btn{text-decoration:none}
'''.replace('__BLOB__', BLOB)

CSS2 += '''
.s-hero--home{background:linear-gradient(90deg,rgba(20,0,36,.82) 0%,rgba(20,0,36,.55) 45%,rgba(0,0,0,.15) 100%),#23003f url(/_blob/58d0fc26ce2b0e413e430f0c64733a7a) center 70%/cover no-repeat}
.s-manif{font:700 40px/52px "Schibsted Grotesk",sans-serif;color:var(--ink);max-width:1040px}
.s-manif em{font-style:normal;color:var(--accent)}
.s-thread{display:flex;gap:18px;align-items:flex-start;padding:20px 0;border-top:1px solid #e3dcea}
.s-thread:first-child{border-top:0}
.s-thread b.n{font:800 15px/1 "Schibsted Grotesk",sans-serif;color:#fff;background:var(--accent);border-radius:999px;min-width:34px;height:34px;display:grid;place-items:center}
.s-thread h3{font:800 22px/28px "Schibsted Grotesk",sans-serif;margin-bottom:4px}
.s-thread p{color:var(--ink2)}
.s-terra .s-thread{border-color:rgba(255,255,255,.25)}.s-terra .s-thread p{color:#fff}.s-terra .s-thread b.n{background:#fffdb4;color:var(--accent)}
.s-founder-name{font:800 44px/48px "Schibsted Grotesk",sans-serif}
.s-role{font-weight:600;color:var(--ink2)}
.s-note{font-size:13px;color:var(--ink2)}
.s-dark .s-note,.s-terra .s-note,.s-hero .s-note{color:#fffdb4}
.s-way{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 1px 2px rgba(35,0,63,.05),0 4px 16px rgba(35,0,63,.05);display:flex;flex-direction:column}
.s-way .s-bd{padding:24px 26px 28px;display:flex;flex-direction:column;gap:12px;flex:1}
.s-way .s-bd .s-btn{margin-top:auto;align-self:flex-start}
.s-art p{font-size:18px;line-height:30px}
.s-wrap[style*="flex-direction:column"]>.s-col{flex:none}
.s-card.s-row{flex-direction:row;align-items:center}
'''
B={'etu_homme':'26fc7f742cf8e3f5659082677f2919fc','etu_coach':'28806f12586017a598a8182aa6a7f22d','foule1':'3a85e2f4977a8a8799dc366e806ce4fb','foule2':'699e96e7435fb8ae1d50e12b26b485f8','remise':'7b63849c9864bc22c5533abe9eca1d46','portrait':'71cd74f666a95b3b5b569b5fc6603f46','mer1':'c1890c11b9af442a5ee04d02cc405413','mer2':'19c0df6b89b274acaed9e23796af8680','enfants':'9f4cd7d36d003dbecd7d50239128711d','mer3':'58d0fc26ce2b0e413e430f0c64733a7a','diaw':'03ab005f7d2c685296418cde47aed5ee'}
def img(k, h, alt, pos='center', rad=20, extra=''):
    return f'<img src="/_blob/{B[k]}" alt="{alt}" style="width:100%;height:{h}px;object-fit:cover;object-position:{pos};display:block;border-radius:{rad}px;{extra}">'
JS="var f=this.files[0];if(!f)return;var l=this.parentNode,i=l.querySelector('img');i.src=URL.createObjectURL(f);i.style.display='block';l.querySelector('.ph-lab').style.display='none'"
def inp(label, h, dark=False, rad=20):
    return (f'<label class="ph{" ph--dark" if dark else ""}" aria-label="{label}" style="min-height:{h}px;position:relative;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center;border-radius:{rad}px">'
            f'<img alt="{label}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none">'
            f'<span class="ph-lab">{ic(I["fichier"],16)}{label}<br><small>Cliquer pour ajouter votre photo</small></span>'
            f'<input type="file" accept="image/*" style="display:none" onchange="{JS}"></label>')
NAVI = [("La Fondation","SiteFondation"),("Universités","SiteUniversites"),("Devenir tisseur","SiteIntervenant"),("Récits","SiteActualites"),("Contact","SiteContact")]
def nav(active):
    ls = ''.join(f'<a href="{L(p)}"' + (' aria-current="page"' if n == active else '') + f'>{n}</a>' for n,p in NAVI)
    return (f'<div class="s-top"><div class="s-wrap"><span>Les tisseurs de destin, un programme de la Fondation M. Pilote 2026 dans les universités du Sénégal</span><span>Dakar, Sénégal</span></div></div>'
            f'<header class="s-nav"><div class="s-wrap"><a href="{L("SiteAccueil")}" class="s-logo">{STAR(26,"#c9400c")}Fondation M</a>'
            f'<nav class="s-links" aria-label="Navigation principale">{ls}</nav>'
            f'<a href="{L("Connexion")}" class="s-btn s-btn--sm">Se connecter</a><a href="{L("SiteSoutenir")}" class="s-btn s-btn--a s-btn--sm">Soutenir</a></div></header>')


def foot():
    return f'''<footer class="s-foot"><div class="s-wrap">
<div class="s-row" style="align-items:flex-start;gap:40px">
<div style="flex:2 1 300px;display:flex;flex-direction:column;gap:16px"><span class="s-logo" style="color:#fff">{STAR(26,"#fffdb4")}Fondation M</span><p style="max-width:360px">Les tisseurs de destin : relier chaque jeune à celles et ceux qui ont déjà fait le chemin.</p>
<div class="s-social" aria-label="Réseaux sociaux"><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="YouTube">yt</a><a href="#" aria-label="X">x</a></div></div>
<div style="flex:1 1 160px"><h4>Agir</h4><ul><li><a href="{L("SiteUniversites")}">Inscrire mon université</a></li><li><a href="{L("SiteIntervenant")}">Devenir tisseur de destin</a></li><li><a href="{L("SiteSoutenir")}">Soutenir</a></li><li><a href="{L("Connexion")}">Se connecter</a></li></ul></div>
<div style="flex:1 1 160px"><h4>La Fondation</h4><ul><li><a href="{L("SiteFondation")}">Notre histoire</a></li><li><a href="{L("SiteFondation")}">Le programme</a></li><li><a href="{L("SiteActualites")}">Récits et actualités</a></li><li><a href="{L("SiteFaq")}">Questions fréquentes</a></li></ul></div>
<div style="flex:1 1 200px"><h4>Contact</h4><ul><li>Dakar, Sénégal</li><li>[e-mail de la Fondation]</li><li><a href="{L("SiteContact")}">Nous écrire</a></li></ul></div>
</div>
<div class="s-legal"><span>© 2026 Fondation M</span><span><a href="{L("SiteLegal")}">Mentions légales</a> · <a href="{L("SiteLegal")}">Confidentialité</a> · <a href="#">Gérer les cookies</a></span></div>
</div></footer>'''
def cookie():
    return '<div class="s-cookie" role="dialog" aria-label="Cookies"><p><b>Vos données, votre choix.</b> Nous utilisons uniquement les cookies nécessaires au site et une mesure d\'audience anonyme si vous l\'acceptez.</p><a href="#" class="s-btn s-btn--sm">Refuser</a><a href="#" class="s-btn s-btn--i s-btn--sm">Accepter</a></div>'

def page(title, active, body, h, cook=False):
    inner = f'<div class="s" style="min-height:{h}px;position:relative">{nav(active)}<main>{body}</main>{foot()}{cookie() if cook else ""}</div>'
    return (title, doc(title, inner, 1440, h, CSS2), h)

def newsletter():
    return f'''<section class="s-sec" style="padding-top:0"><div class="s-wrap"><form class="s-news-form s-row" style="gap:32px" aria-label="Lettre d'information">
<div class="s-col" style="flex-basis:380px"><h2 class="s-h2" style="font-size:34px;line-height:38px">Suivez les destins que nous tissons</h2><p style="color:var(--ink2)">Une lettre par mois : des récits de rencontres, des parcours qui basculent, les résultats du programme.</p></div>
<div class="s-col" style="flex-basis:560px;gap:14px"><div style="display:flex;gap:12px;flex-wrap:wrap"><div class="s-field" style="flex:1 1 200px"><label for="nl1">Prénom</label><input class="s-in" id="nl1"></div><div class="s-field" style="flex:1 1 200px"><label for="nl2">Nom</label><input class="s-in" id="nl2"></div></div>
<div class="s-field"><label for="nl3">Adresse e-mail</label><input class="s-in" id="nl3" type="email"></div><button class="s-btn s-btn--a" type="button" style="align-self:flex-start">S'abonner</button></div></form></div></section>'''

def cta_band(titre, txt, b1, h1, b2=None, h2=None):
    sec = f'<a href="{L(h2)}" class="s-btn">{b2}</a>' if b2 else ''
    return f'''<section class="s-sec" style="padding-top:0"><div class="s-wrap"><div class="s-card s-row" style="padding:48px;gap:32px">
<div class="s-col" style="flex-basis:520px"><h2 class="s-h2" style="font-size:36px;line-height:40px">{titre}</h2><p class="s-lead">{txt}</p></div>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a href="{L(h1)}" class="s-btn s-btn--a">{b1}</a>{sec}</div></div></div></section>'''

def news_card(cat, titre, date, kw, label):
    return f'<article class="s-news">{phk(label, kw, 200)}<div class="s-bd"><span class="s-cat">{cat}</span><h3 class="s-h3"><a href="{L("SiteArticle")}">{titre}</a></h3><span class="s-date">{date}</span></div></article>'

def faq(items, open0=True):
    out = ''
    for i,(q,a) in enumerate(items):
        out += f'<details{" open" if i==0 and open0 else ""}><summary>{q}</summary><p>{a}</p></details>'
    return out


def news_card(cat, titre, date, k=None, label='', pos='center'):
    pic = img(k, 220, label, pos, 0) if k else inp(label, 220, rad=0)
    return f'<article class="s-news">{pic}<div class="s-bd"><span class="s-cat">{cat}</span><h3 class="s-h3"><a href="{L("SiteArticle")}">{titre}</a></h3><span class="s-date">{date}</span></div></article>'

def way(k, pos, alt, cat, titre, txt, btn, href):
    return f'<article class="s-way">{img(k,220,alt,pos,0)}<div class="s-bd"><span class="s-cat">{cat}</span><h3 class="s-h3">{titre}</h3><p style="color:var(--ink2)">{txt}</p><a href="{L(href)}" class="s-btn s-btn--a s-btn--sm">{btn}</a></div></article>'

def threads(items):
    return ''.join(f'<div class="s-thread"><b class="n">{i+1}</b><div><h3>{t}</h3><p>{d}</p></div></div>' for i,(t,d) in enumerate(items))

FILS = [("Le fil de la connaissance de soi","Mettre des mots sur sa personnalité, ses forces, ce qui donne envie de se lever le matin."),
        ("Le fil de la rencontre","Des professionnels racontent leur métier tel qu'il est, avec ses joies, ses doutes et ses détours."),
        ("Le fil de l'action","Repartir avec une prochaine étape concrète : une filière à explorer, un stage à chercher, un contact à suivre.")]
QUOTE_DIAW = "« Éduquer, ce n'est pas seulement transmettre un savoir. C'est aider chaque jeune à trouver la place qui lui revient, et lui montrer qu'il n'est pas seul pour y arriver. »"

S = {}
def add(name, t):
    S[name + '.dc.html'] = t

# ================= ACCUEIL
add('SiteAccueil', page('Site vitrine, accueil', 'Accueil', f'''
<section class="s-hero s-hero--home" style="padding:140px 0 210px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:28px;max-width:860px;margin-left:0">
<p class="s-eyebrow">Les tisseurs de destin</p>
<h1 class="s-h1" style="font-size:80px;line-height:82px">Aucun destin ne se tisse seul.</h1>
<p class="s-lead" style="max-width:620px">Nous relions des jeunes qui cherchent leur voie à des professionnels prêts à partager leur parcours. Parfois, une seule rencontre suffit à tout changer.</p>
<div style="display:flex;flex-wrap:wrap;gap:12px"><a href="{L("SiteIntervenant")}" class="s-btn s-btn--a">Devenir tisseur de destin</a><a href="{L("SiteUniversites")}" class="s-btn s-btn--w">Inscrire mon université</a></div></div></section>

<section class="s-feat"><div class="s-wrap"><div class="s-grid3">
<article class="s-card"><span class="s-cat">Universités</span><h3 class="s-h3">Ouvrez vos amphis à des parcours réels</h3><p style="color:var(--ink2)">Vos étudiants rencontrent celles et ceux qui exercent les métiers qu'ils imaginent.</p><a class="s-more" href="{L("SiteUniversites")}">Découvrir l'offre</a></article>
<article class="s-card"><span class="s-cat">Professionnels</span><h3 class="s-h3">Votre histoire peut en écrire une autre</h3><p style="color:var(--ink2)">Une heure de votre temps, et un jeune repart avec une direction.</p><a class="s-more" href="{L("SiteIntervenant")}">Devenir tisseur de destin</a></article>
<article class="s-card"><span class="s-cat">Partenaires</span><h3 class="s-h3">Offrez des rencontres qui changent une vie</h3><p style="color:var(--ink2)">Financez des sessions et voyez, chiffres à l'appui, ce qu'elles font naître.</p><a class="s-more" href="{L("SiteSoutenir")}">Soutenir la Fondation</a></article>
</div></div></section>

<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px">
<p class="s-eyebrow">Pourquoi nous existons</p>
<p class="s-manif">Trop de jeunes choisissent leur avenir sans avoir jamais rencontré quelqu'un qui exerce le métier dont ils rêvent. Ils avancent seuls, avec des questions que personne n'entend. Nous croyons qu'un destin se tisse <em>à plusieurs mains</em> : celles du jeune, de sa famille, de ses enseignants, et de ces professionnels qui ont un jour été à sa place.</p>
</div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row" style="gap:64px">
<div class="s-col">{img("mer1",560,"Un intervenant explique son métier à un groupe d'étudiants, face à la mer","center 55%")}</div>
<div class="s-col" style="gap:20px"><p class="s-eyebrow">Le programme</p><h2 class="s-h2">Les tisseurs de destin</h2>
<p class="s-lead">Comme un pagne tissé à la main, un parcours se construit fil après fil. Le programme réunit trois fils que l'école seule ne peut pas toujours offrir.</p>
<div>{threads(FILS)}</div><a class="s-more" href="{L("SiteFondation")}">Découvrir le programme</a></div>
</div></section>

<section class="s-sec s-terra"><div class="s-wrap s-row" style="gap:64px">
<div class="s-col" style="flex-basis:420px">{img("etu_coach",600,"Portrait d'une étudiante souriante en tenue de cérémonie","center 30%")}</div>
<div class="s-col" style="gap:24px;flex-basis:560px"><p class="s-eyebrow" style="color:#fffdb4">Un fil, une histoire</p>
<blockquote class="s-quote" style="margin:0;font-size:38px;line-height:48px">« Je voulais faire comme tout le monde. Une heure avec une cheffe d'entreprise m'a donné le courage de choisir ma propre voie. »</blockquote>
<div class="s-who">{av("A",0)}<span><b>[Prénom], 22 ans</b><small style="color:#fff">Étudiante en master, promotion 2026</small></span></div>
<p class="s-note">Témoignage d'exemple, à remplacer par un vrai récit recueilli avec accord.</p>
<a href="{L("SiteArticle")}" class="s-btn s-btn--w" style="align-self:flex-start">Lire son histoire</a></div>
</div></section>

<section class="s-sec s-dark"><div class="s-wrap" style="display:flex;flex-direction:column;gap:48px">
<div class="s-col" style="max-width:760px"><p class="s-eyebrow">Pilote 2026</p><h2 class="s-h2">Fil après fil, les premiers résultats</h2><p style="color:#ece6f3;font-size:19px;line-height:30px">Derrière chaque chiffre, il y a un visage, une question posée, une porte entrouverte.</p></div>
<div class="s-grid4">
<div class="s-stat"><b>1 840</b><span>jeunes ont rencontré un professionnel</span></div><div class="s-stat"><b>42</b><span>sessions dans 5 universités</span></div><div class="s-stat"><b>38</b><span>tisseurs de destin engagés</span></div><div class="s-stat"><b>9 sur 10</b><span>étudiants se disent plus sûrs de leur choix</span></div></div>
<p class="s-note">Chiffres d'exemple, à remplacer par les données réelles du pilote.</p></div></section>

<section class="s-sec"><div class="s-wrap s-row" style="gap:64px;align-items:center">
<div class="s-col" style="flex-basis:440px">{img("diaw",620,"Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M","center 30%")}</div>
<div class="s-col" style="gap:20px;flex-basis:560px"><p class="s-eyebrow">Le fondateur</p>
<blockquote class="s-quote" style="margin:0;font-size:34px;line-height:44px;color:var(--ink)">{QUOTE_DIAW}</blockquote>
<div><p class="s-founder-name">Amadou Diaw</p><p class="s-role">Président fondateur du Groupe ISM et de la Fondation M</p></div>
<p class="s-note">Proposition de citation, à valider avec M. Diaw.</p>
<a class="s-more" href="{L("SiteFondation")}">Notre histoire</a></div>
</div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<div class="s-col" style="max-width:760px"><p class="s-eyebrow">Agir avec nous</p><h2 class="s-h2">Il y a une place pour vous dans ce tissage</h2></div>
<div class="s-grid3">
{way("foule2","center 45%","Des centaines d'étudiants réunis lors d'une cérémonie","Universités","Vous accompagnez des étudiants","Offrez-leur des rencontres que les cours ne permettent pas, sans aucune logistique à gérer.","Inscrire mon université","SiteUniversites")}
{way("mer2","center 60%","Un professionnel échange avec un groupe d'étudiants au bord de la mer","Professionnels","Vous exercez un métier","Racontez votre parcours, vos réussites comme vos détours. C'est exactement ce dont ils ont besoin.","Devenir tisseur de destin","SiteIntervenant")}
{way("remise","center 40%","Une remise de cadeau lors d'une cérémonie","Partenaires","Vous voulez soutenir","Financez des sessions et suivez leur impact depuis votre espace partenaire.","Soutenir la Fondation","SiteSoutenir")}
</div></div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px"><div><p class="s-eyebrow">Récits et actualités</p><h2 class="s-h2">Des rencontres qui comptent</h2></div><a class="s-more" href="{L("SiteActualites")}">Tous les récits</a></div>
<div class="s-grid3">{news_card("Récit","Au bord de la mer, une classe pas comme les autres","12 novembre 2026","mer2","Un intervenant face à des étudiants au bord de la mer","center 60%")}{news_card("Annonce","Les tisseurs de destin arrivent dans cinq universités","5 novembre 2026","foule1","Étudiants réunis lors d'une cérémonie")}{news_card("Portrait","Ce que les étudiants nous ont appris cette année","28 octobre 2026","portrait","Portrait d'une diplômée souriante","center 25%")}</div>
<p class="s-note">Titres d'exemple, à remplacer par de vrais contenus.</p></div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px">
<p class="s-eyebrow">Ils tissent avec nous</p>
<div class="s-logos"><span>[Logo Groupe ISM]</span><span>[Logo université 1]</span><span>[Logo université 2]</span><span>[Logo université 3]</span><span>[Logo partenaire]</span></div></div></section>

{cta_band("Le prochain destin commence peut-être avec vous","Université, professionnel ou partenaire : rejoignez celles et ceux qui tissent l'avenir des jeunes du Sénégal.","Rejoindre le programme","SiteContact","Soutenir","SiteSoutenir")}
{newsletter()}''', 6400, cook=True))

# ================= FONDATION
add('SiteFondation', page('Site vitrine, la Fondation', 'La Fondation', f'''
<section class="s-hero s-hero--p" style="padding:120px 0 130px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px;max-width:900px;margin-left:0">
<p class="s-eyebrow">La Fondation M</p><h1 class="s-h1" style="font-size:68px;line-height:72px">Nous tissons des destins, fil après fil.</h1>
<p class="s-lead" style="max-width:660px">La Fondation M accompagne les jeunes vers une voie qui leur ressemble, en les reliant à celles et ceux qui ont déjà fait le chemin.</p></div></section>

<section class="s-sec"><div class="s-wrap s-row" style="gap:64px">
<div class="s-col" style="flex-basis:440px">{img("diaw",640,"Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M","center 30%")}</div>
<div class="s-col" style="gap:20px;flex-basis:560px"><p class="s-eyebrow">Notre histoire</p><h2 class="s-h2">Une fondation née de l'éducation</h2>
<p class="s-lead">La Fondation M a été créée à l'initiative d'Amadou Diaw, président fondateur du Groupe ISM. Elle prolonge un engagement de toujours envers la jeunesse.</p>
<p style="color:var(--ink2);font-size:18px;line-height:30px">Beaucoup de jeunes sortent de l'école sans savoir ce qu'ils veulent faire, ni à qui poser la question. La Fondation existe pour combler ce vide : avoir un impact concret sur les jeunes, les influencer positivement, les accompagner, leur transmettre des compétences et promouvoir la jeunesse.</p>
<blockquote class="s-quote" style="margin:8px 0 0;font-size:28px;line-height:38px;color:var(--ink)">{QUOTE_DIAW}</blockquote>
<div><p class="s-founder-name" style="font-size:32px;line-height:36px">Amadou Diaw</p><p class="s-role">Président fondateur du Groupe ISM et de la Fondation M</p></div>
<p class="s-note">Proposition de citation, à valider avec M. Diaw.</p></div>
</div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<div class="s-col" style="max-width:760px"><p class="s-eyebrow">Ce qui nous guide</p><h2 class="s-h2">Quatre engagements envers chaque jeune</h2></div>
<div class="s-grid4">
<article class="s-card">{STAR(36,"#c9400c")}<h3 class="s-h3">Révéler</h3><p style="color:var(--ink2)">Chaque jeune porte une singularité. Nous l'aidons à la reconnaître et à en être fier.</p></article>
<article class="s-card">{STAR(36,"#23003f")}<h3 class="s-h3">Transmettre</h3><p style="color:var(--ink2)">Des savoir-faire concrets, partagés par ceux qui les pratiquent chaque jour.</p></article>
<article class="s-card">{STAR(36,"#bcacce")}<h3 class="s-h3">Accompagner</h3><p style="color:var(--ink2)">Personne ne devrait avancer seul. Nous restons présents à chaque étape.</p></article>
<article class="s-card">{STAR(36,"#c9400c")}<h3 class="s-h3">Promouvoir</h3><p style="color:var(--ink2)">Montrer au monde ce dont la jeunesse sénégalaise est capable.</p></article></div></div></section>

<section class="s-sec s-terra"><div class="s-wrap s-row" style="gap:64px">
<div class="s-col" style="gap:20px"><p class="s-eyebrow" style="color:#fffdb4">Le programme</p><h2 class="s-h2">Les tisseurs de destin</h2>
<p class="s-lead" style="color:#fff">Au Sénégal, le tissage est un art de patience : chaque fil compte, et c'est leur rencontre qui fait la beauté du pagne. Notre programme fonctionne de la même façon.</p>
<div>{threads(FILS)}</div></div>
<div class="s-col">{img("mer3",560,"Un intervenant face à des étudiants assis au bord de la mer","center 60%")}</div>
</div></section>

<section class="s-sec"><div class="s-wrap s-row" style="gap:64px">
<div class="s-col">{img("enfants",460,"Des enfants dans une rue de Saint-Louis","center")}</div>
<div class="s-col" style="gap:20px"><p class="s-eyebrow">Pour tous les âges</p><h2 class="s-h2">De l'amphithéâtre à la cour d'école</h2>
<p class="s-lead">Un destin se prépare tôt. Universités, collèges, écoles primaires : tous les établissements sont concernés. Le programme commence en 2026 avec les universités du Sénégal, puis s'ouvrira aux plus jeunes avec un accompagnement adapté à chaque âge.</p></div>
</div></section>

<section class="s-sec s-dark"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow">Notre feuille de route</p><h2 class="s-h2">Un métier à tisser qui grandit</h2></div>
<div class="s-col"><ol class="m-frise" style="--ink:#fffdb4;--line:rgba(255,255,255,.25)">
<li data-e="cours"><b>2026 : pilote dans les universités</b><small style="color:#ece6f3">Cinq universités, les premières sessions d'orientation</small></li>
<li data-e="avenir"><b>Bêta : les partenaires financiers</b><small style="color:#ece6f3">Un espace pour suivre l'impact de chaque soutien</small></li>
<li data-e="avenir"><b>Ensuite : collèges et écoles primaires</b><small style="color:#ece6f3">Le programme à la rencontre des plus jeunes</small></li></ol></div></div></section>

<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:32px"><div class="s-col" style="max-width:760px"><p class="s-eyebrow">L'équipe</p><h2 class="s-h2">Celles et ceux qui tiennent le métier à tisser</h2></div>
<div class="s-grid4">{''.join(f'<div style="display:flex;flex-direction:column;gap:12px">{inp(t,300)}<b>[Nom]</b><span style="color:var(--ink2)">{r}</span></div>' for t,r in [("portrait de la direction","Direction"),("portrait de la coordination","Coordination du programme"),("portrait de la gestion des intervenants","Relation avec les tisseurs"),("portrait de l'impact et des partenariats","Impact et partenaires")])}</div></div></section>
{cta_band("Rejoignez le tissage","Université, professionnel ou partenaire : il y a un fil qui n'attend que vous.","Nous écrire","SiteContact","Soutenir","SiteSoutenir")}''', 5000))

# ================= UNIVERSITES
add('SiteUniversites', page('Site vitrine, universités', 'Universités', f'''
<section class="s-hero s-hero--p" style="padding:120px 0 130px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px;max-width:900px;margin-left:0">
<p class="s-eyebrow">Pour les universités</p><h1 class="s-h1" style="font-size:66px;line-height:70px">Ouvrez vos amphis à des parcours réels.</h1>
<p class="s-lead" style="max-width:660px">Vos étudiants ont des questions que les cours ne couvrent pas. Les tisseurs de destin leur amène des professionnels qui y répondent avec leur propre histoire.</p>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a href="{L("OnbUniv1")}" class="s-btn s-btn--a">Inscrire mon université</a><a href="{L("SiteContact")}" class="s-btn s-btn--w">Parler à la Fondation</a></div></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px"><div class="s-col" style="max-width:760px"><p class="s-eyebrow">Ce que vous offrez à vos étudiants</p><h2 class="s-h2">Des rencontres qui donnent du sens aux études</h2></div>
<div class="s-grid3">
<article class="s-card"><h3 class="s-h3">Des professionnels de confiance</h3><p style="color:var(--ink2)">Chaque tisseur de destin est rencontré par la Fondation et signe une charte avant d'intervenir.</p></article>
<article class="s-card"><h3 class="s-h3">Une réponse sous 48 à 72 h</h3><p style="color:var(--ink2)">Vous exprimez un besoin, la Fondation s'occupe de tout et vous tient informé.</p></article>
<article class="s-card"><h3 class="s-h3">Un bilan après chaque session</h3><p style="color:var(--ink2)">Présence, avis anonymes des étudiants, synthèse prête à partager avec votre direction.</p></article></div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row" style="gap:64px">
<div class="s-col">{img("foule2",520,"Des centaines d'étudiants réunis lors d'une cérémonie","center 45%")}</div>
<div class="s-col"><p class="s-eyebrow">Le déroulé</p><h2 class="s-h2">De la demande au bilan, en quatre étapes</h2>
<div>{threads([("Vous créez votre compte","La Fondation le valide sous 48 h."),("Vous exprimez un besoin","Un thème, une promotion, une date, un format."),("La rencontre a lieu","Un QR code permet de noter la présence et de recueillir les avis."),("Vous recevez le bilan","Pour votre direction, vos enseignants et vos partenaires.")])}</div></div></div></section>
<section class="s-sec s-terra"><div class="s-wrap s-row"><div class="s-col" style="flex-basis:640px"><blockquote class="s-quote" style="margin:0;font-size:34px;line-height:44px">« Ce jour-là, nos étudiants ont découvert des métiers qu'aucun cours ne leur avait montrés. Certains en parlent encore. »</blockquote><div class="s-who">{av("R",1)}<span><b>[Nom du référent]</b><small style="color:#fff">Université partenaire du pilote</small></span></div><p class="s-note">Témoignage d'exemple, à remplacer.</p></div>
<div class="s-col" style="flex-basis:280px"><a href="{L("OnbUniv1")}" class="s-btn s-btn--w" style="align-self:flex-start">Inscrire mon université</a></div></div></section>
<section class="s-sec"><div class="s-wrap s-row" style="align-items:flex-start"><div class="s-col" style="flex-basis:360px"><h2 class="s-h2">Questions fréquentes</h2><a class="s-more" href="{L("SiteFaq")}">Toutes les questions</a></div>
<div class="s-col s-faq" style="flex-basis:600px;gap:12px">{faq([("Combien cela coûte-t-il ?","Le pilote est gratuit pour les universités. Les conditions suivantes seront communiquées par la Fondation."),("Qui choisit l'intervenant ?","Vous pouvez en proposer un depuis le catalogue ou laisser la Fondation choisir."),("Les étudiants ont-ils besoin d'un compte ?","Non. Ils scannent un QR code en fin de session pour donner leur avis, de façon anonyme."),("Comment prouver que je représente l'université ?","La Fondation vérifie votre rôle avant d'activer le compte.")])}</div></div></section>
{newsletter()}''', 4200))

# ================= INTERVENANT
add('SiteIntervenant', page('Site vitrine, devenir intervenant', 'Devenir tisseur', f'''
<section class="s-sec s-terra" style="padding:100px 0"><div class="s-wrap s-row" style="gap:64px">
<div class="s-col" style="gap:24px"><p class="s-eyebrow" style="color:#fffdb4">Devenir tisseur de destin</p><h1 class="s-h1" style="font-size:64px;line-height:68px">Quelqu'un vous a ouvert une porte. À votre tour.</h1>
<p class="s-lead" style="color:#fff">Médecin, juriste, artisane, ingénieur, entrepreneur : votre parcours, avec ses réussites et ses détours, peut éclairer des années de vie d'un jeune qui hésite encore.</p><a href="{L("OnbInt1")}" class="s-btn s-btn--w" style="align-self:flex-start">Devenir tisseur de destin</a></div>
<div class="s-col">{img("mer2",500,"Un professionnel répond aux questions d'un groupe d'étudiants au bord de la mer","center 60%")}</div></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px"><div class="s-col" style="max-width:760px"><p class="s-eyebrow">Ce que vous y trouvez</p><h2 class="s-h2">Donner une heure, recevoir bien plus</h2></div>
<div class="s-grid3">
<article class="s-card">{STAR(32,"#c9400c")}<h3 class="s-h3">Le plaisir de transmettre</h3><p style="color:var(--ink2)">Voir dans un regard qu'une idée vient de naître, grâce à ce que vous avez raconté.</p></article>
<article class="s-card">{STAR(32,"#23003f")}<h3 class="s-h3">Un lien avec la jeunesse</h3><p style="color:var(--ink2)">Leurs questions bousculent, inspirent et donnent un autre regard sur son propre métier.</p></article>
<article class="s-card">{STAR(32,"#bcacce")}<h3 class="s-h3">Un cadre simple et sûr</h3><p style="color:var(--ink2)">La Fondation organise tout. Vous venez, vous partagez, vous repartez.</p></article></div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px"><h2 class="s-h2">Comment ça se passe</h2>
<div class="s-grid4">
<article class="s-card"><span class="s-num">1</span><h3 class="s-h3">Vous candidatez</h3><p style="color:var(--ink2)">Dix minutes en ligne.</p></article>
<article class="s-card"><span class="s-num">2</span><h3 class="s-h3">La Fondation vous rencontre</h3><p style="color:var(--ink2)">Un court échange et la charte du tisseur.</p></article>
<article class="s-card"><span class="s-num">3</span><h3 class="s-h3">Vous recevez des propositions</h3><p style="color:var(--ink2)">Vous acceptez celles qui vous conviennent.</p></article>
<article class="s-card"><span class="s-num">4</span><h3 class="s-h3">Vous intervenez</h3><p style="color:var(--ink2)">La Fondation gère tout le reste.</p></article></div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row" style="gap:64px"><div class="s-col"><blockquote class="s-quote" style="margin:0;font-size:34px;line-height:44px">« Je suis venue raconter mon métier. Je suis repartie avec vingt questions qui m'ont fait repenser le mien. »</blockquote><div class="s-who">{av("F",2)}<span><b>[Nom de l'intervenante]</b><small>Directrice, [entreprise]</small></span></div><p class="s-note">Témoignage d'exemple, à remplacer.</p></div>
<div class="s-col">{img("mer1",400,"Un intervenant explique son métier devant des étudiants","center 55%")}</div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row" style="align-items:flex-start"><div class="s-col" style="flex-basis:360px"><h2 class="s-h2">Questions fréquentes</h2><a class="s-more" href="{L("SiteFaq")}">Toutes les questions</a></div>
<div class="s-col s-faq" style="flex-basis:600px;gap:12px">{faq([("Combien de temps faut-il donner ?","Une à deux sessions par trimestre suffisent. Vous choisissez votre rythme."),("Suis-je rémunéré ?","L'engagement est bénévole. Les frais de déplacement sont à préciser par la Fondation."),("Dois-je donner mes coordonnées aux étudiants ?","Non. La Fondation reste l'intermédiaire, pour votre tranquillité et celle des étudiants."),("Qui peut devenir tisseur de destin ?","Tout professionnel avec quelques années d'expérience et l'envie sincère de transmettre.")])}</div></div></section>
{cta_band("Votre histoire peut en écrire une autre","La candidature prend dix minutes. La rencontre, elle, peut compter pour toute une vie.","Devenir tisseur de destin","OnbInt1")}''', 4300))

# ================= SOUTENIR
add('SiteSoutenir', page('Site vitrine, soutenir', 'Soutenir', f'''
<section class="s-hero s-hero--p" style="padding:120px 0 130px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px;max-width:900px;margin-left:0">
<p class="s-eyebrow">Soutenir la Fondation</p><h1 class="s-h1" style="font-size:66px;line-height:70px">Offrez un fil de plus à un destin.</h1>
<p class="s-lead" style="max-width:640px">Chaque session financée, c'est une salle entière de jeunes qui repartent avec une idée plus claire de leur avenir, et l'envie d'y croire.</p>
<a href="{L("SiteContact")}" class="s-btn s-btn--a" style="align-self:flex-start">Devenir partenaire</a></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px"><div class="s-col" style="max-width:760px"><p class="s-eyebrow">Trois façons d'agir</p><h2 class="s-h2">Choisissez votre manière de tisser</h2></div>
<div class="s-grid3">
{way("foule1","center","Étudiants réunis lors d'une cérémonie","Financer","Financer des sessions","Prenez en charge des rencontres dans l'université de votre choix et suivez chacune d'elles.","En parler","SiteContact")}
{way("mer3","center 60%","Un intervenant face à des étudiants au bord de la mer","Parrainer","Parrainer une université","Accompagnez une promotion entière sur une année, de la première rencontre au bilan.","En parler","SiteContact")}
{way("etu_homme","center 30%","Portrait d'un étudiant diplômé","Mobiliser","Mobiliser vos équipes","Vos collaborateurs deviennent tisseurs de destin et partagent leur métier avec les étudiants.","Voir comment","SiteIntervenant")}
</div></div></section>
<section class="s-sec s-dark"><div class="s-wrap s-row" style="gap:64px"><div class="s-col"><p class="s-eyebrow">Transparence</p><h2 class="s-h2">Voyez ce que votre soutien fait naître</h2><p class="s-lead" style="color:#ece6f3">Sessions financées, jeunes rencontrés, avis recueillis : tout est visible depuis votre espace partenaire, avec des rapports à télécharger.</p><a href="{L("Connexion")}" class="s-btn s-btn--w" style="align-self:flex-start">Accéder à mon espace</a></div>
<div class="s-col">{inp("tableau de bord d'un partenaire ouvert sur un ordinateur",400,True)}</div></div></section>
<section class="s-sec"><div class="s-wrap s-row" style="gap:64px"><div class="s-col">{img("remise",420,"Une remise de cadeau lors d'une cérémonie","center 40%")}</div>
<div class="s-col"><blockquote class="s-quote" style="margin:0;font-size:32px;line-height:42px;color:var(--ink)">« Nous voulions un engagement dont on voit les effets. Ici, on voit des visages. »</blockquote><div class="s-who">{av("P",3)}<span><b>[Nom du partenaire]</b><small>[Entreprise partenaire]</small></span></div><p class="s-note">Témoignage d'exemple, à remplacer.</p></div></div></section>
{cta_band("Parlons de votre engagement","Notre équipe vous répond sous 48 à 72 h.","Nous écrire","SiteContact")}''', 3800))

# ================= ACTUALITES
chips = ''.join(f'<a href="#" class="s-chip"' + (' aria-current="true"' if i==0 else '') + f'>{t}</a>' for i,t in enumerate(["Tous","Récits","Portraits","Annonces","Résultats"]))
add('SiteActualites', page('Site vitrine, actualités', 'Récits', f'''
<section class="s-sec" style="padding:72px 0 32px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:20px"><p class="s-eyebrow">Récits et actualités</p><h1 class="s-h1" style="font-size:58px;line-height:62px">Des rencontres qui comptent</h1>
<p class="s-lead" style="max-width:680px">Les histoires des jeunes, des tisseurs de destin et des universités qui font vivre le programme.</p>
<div style="display:flex;gap:10px;flex-wrap:wrap">{chips}</div></div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<article class="s-news s-row" style="flex-direction:row;gap:0;align-items:stretch;flex-wrap:wrap"><div style="flex:1 1 560px">{img("mer1",440,"Un intervenant explique son métier à des étudiants, face à la mer","center 55%",0)}</div><div class="s-bd" style="flex:1 1 440px;padding:40px;justify-content:center;gap:16px"><span class="s-cat">À la une · Récit</span><h2 class="s-h2" style="font-size:38px;line-height:42px"><a href="{L("SiteArticle")}">Au bord de la mer, une classe pas comme les autres</a></h2><p class="s-lead" style="font-size:17px;line-height:27px">Un tableau, des chaises, l'océan pour horizon. Récit d'une rencontre où des étudiants ont osé poser les questions qui comptent vraiment.</p><span class="s-date">12 novembre 2026</span><a class="s-more" href="{L("SiteArticle")}">Lire le récit</a></div></article>
<div class="s-grid3">{news_card("Annonce","Les tisseurs de destin arrivent dans cinq universités","5 novembre 2026","foule1","Étudiants réunis lors d'une cérémonie")}{news_card("Portrait","Ce que les étudiants nous ont appris cette année","28 octobre 2026","portrait","Portrait d'une diplômée souriante","center 25%")}{news_card("Résultats","Neuf étudiants sur dix plus sûrs de leur choix","20 octobre 2026","etu_homme","Portrait d'un étudiant diplômé","center 30%")}{news_card("Appel","Nous cherchons des tisseurs dans le numérique","14 octobre 2026",None,"professionnel devant un ordinateur")}{news_card("Coulisses","Une journée avec l'équipe de la Fondation","6 octobre 2026",None,"équipe en réunion")}{news_card("Annonce","De nouveaux partenaires rejoignent le tissage","30 septembre 2026",None,"partenariat")}</div>
<div style="display:flex;justify-content:center;gap:10px"><a href="#" class="s-chip">Précédente</a><a href="#" class="s-chip" aria-current="true">1</a><a href="#" class="s-chip">2</a><a href="#" class="s-chip">Suivante</a></div>
<p class="s-note">Titres d'exemple, à remplacer par de vrais contenus.</p></div></section>
{newsletter()}''', 3700))

# ================= ARTICLE
add('SiteArticle', page('Site vitrine, article', 'Récits', f'''
<section class="s-sec" style="padding:56px 0 24px"><div class="s-wrap" style="max-width:880px;display:flex;flex-direction:column;gap:18px"><a class="s-more" href="{L("SiteActualites")}">Retour aux récits</a><span class="s-cat">Récit</span>
<h1 class="s-h1" style="font-size:54px;line-height:58px">Au bord de la mer, une classe pas comme les autres</h1><span class="s-date">12 novembre 2026 · Lecture : 4 min</span></div></section>
<section style="padding-bottom:40px"><div class="s-wrap" style="max-width:1100px">{img("mer3",540,"Un intervenant face à des étudiants assis au bord de la mer","center 60%")}</div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap" style="max-width:880px"><div class="s-prose s-art">
<p class="s-lead">Un tableau blanc, quelques chaises, un banc de bois. Et devant, l'océan. Ce matin-là, la salle de classe n'avait pas de murs.</p>
<p>Ils étaient une dizaine, en chemise blanche, carnet sur les genoux. Face à eux, un professionnel venu raconter son métier. Pas un cours, pas une conférence : une conversation. Le genre de conversation que beaucoup d'entre eux n'avaient jamais eue.</p>
<h2>Les questions qu'on n'ose pas poser</h2>
<p>Au début, le silence. Puis une main se lève. « Est-ce que vous avez déjà eu peur de vous tromper ? » La réponse vient sans détour : oui, souvent. Il raconte une première orientation ratée, un changement de cap, des années de doute avant de trouver sa place. Les regards changent. Ce n'est plus un expert qui parle, c'est quelqu'un qui leur ressemble.</p>
{img("mer1",420,"Un intervenant montre un schéma au tableau devant des étudiants","center 55%")}
<p>C'est tout l'esprit des tisseurs de destin. Personne ne vient avec un parcours parfait. Chacun apporte un fil : une expérience, un échec surmonté, un conseil qu'il aurait aimé recevoir à vingt ans.</p>
<blockquote class="s-quote" style="margin:12px 0;color:var(--ink)">« Je croyais être la seule à ne pas savoir quoi faire. En fait, lui non plus ne savait pas, à mon âge. »</blockquote>
<h2>Repartir avec une prochaine étape</h2>
<p>À la fin de la rencontre, chaque étudiant a noté une action concrète : contacter une entreprise, se renseigner sur une filière, demander un stage. Puis ils ont scanné un QR code pour donner leur avis, de façon anonyme. Ces retours aident la Fondation à améliorer chaque session.</p>
<p>Quand le soleil a commencé à baisser, personne ne semblait pressé de partir. Les conversations ont continué, par petits groupes, au bord de l'eau.</p>
<p class="s-note">Récit d'exemple, à remplacer par un vrai compte rendu de session.</p></div>
<div style="display:flex;gap:12px;margin-top:40px;flex-wrap:wrap;align-items:center"><b>Partager</b><a href="#" class="s-chip">LinkedIn</a><a href="#" class="s-chip">Facebook</a><a href="#" class="s-chip">WhatsApp</a></div></div></section>
{cta_band("Vous aussi, vous avez un fil à transmettre","Rejoignez les tisseurs de destin et partagez votre parcours avec des étudiants.","Devenir tisseur de destin","SiteIntervenant")}
<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:32px"><h2 class="s-h2" style="font-size:34px">À lire aussi</h2><div class="s-grid3">{news_card("Annonce","Les tisseurs de destin arrivent dans cinq universités","5 novembre 2026","foule1","Étudiants réunis lors d'une cérémonie")}{news_card("Portrait","Ce que les étudiants nous ont appris cette année","28 octobre 2026","portrait","Portrait d'une diplômée souriante","center 25%")}{news_card("Résultats","Neuf étudiants sur dix plus sûrs de leur choix","20 octobre 2026","etu_homme","Portrait d'un étudiant diplômé","center 30%")}</div></div></section>''', 4600))

# ================= FAQ
groups = [("Le programme",[("Qu'est-ce que Les tisseurs de destin ?","C'est le programme de la Fondation M. Il relie des jeunes à des professionnels qui partagent leur parcours, pour les aider à choisir une voie qui leur ressemble."),("Pourquoi ce nom ?","Parce qu'un destin se construit fil après fil, avec l'aide de plusieurs personnes. Chaque professionnel apporte le sien."),("Qui peut en bénéficier ?","En 2026, les étudiants des universités partenaires du pilote. Les collèges et écoles suivront.")]),
("Universités",[("Combien cela coûte-t-il ?","Le pilote est gratuit pour les universités."),("Combien de temps pour avoir une réponse ?","La Fondation confirme sous 48 à 72 h."),("Puis-je choisir l'intervenant ?","Oui depuis le catalogue, ou la Fondation choisit pour vous.")]),
("Tisseurs de destin",[("Suis-je rémunéré ?","L'engagement est bénévole."),("Mes coordonnées sont-elles partagées ?","Non, la Fondation reste l'intermédiaire."),("Combien de sessions par an ?","Autant que vous le souhaitez, à votre rythme.")]),
("Étudiants et données",[("Dois-je créer un compte ?","Non, un QR code suffit pour donner son avis."),("Mon avis est-il anonyme ?","Oui. Les résultats ne sont affichés qu'à partir de cinq réponses."),("Où sont stockées les données ?","[À préciser par la Fondation].")])]
blocks = ''.join(f'<div class="s-col" style="gap:12px"><h2 class="s-h3" style="font-size:26px">{g}</h2><div class="s-faq" style="display:flex;flex-direction:column;gap:12px">{faq(q, False)}</div></div>' for g,q in groups)
add('SiteFaq', page('Site vitrine, questions fréquentes', 'Contact', f'''
<section class="s-sec" style="padding:72px 0 32px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:16px"><p class="s-eyebrow">Aide</p><h1 class="s-h1" style="font-size:56px;line-height:60px">Questions fréquentes</h1><p class="s-lead" style="max-width:640px">Tout ce qu'il faut savoir pour rejoindre le programme. Une autre question ? Écrivez-nous.</p></div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap" style="max-width:880px;display:flex;flex-direction:column;gap:48px">{blocks}</div></section>
{cta_band("Une autre question ?","La Fondation répond sous 48 à 72 h.","Nous écrire","SiteContact")}''', 2900))
form_fields = '''<div class="s-field"><label for="q">Vous êtes</label><select class="s-in" id="q"><option>Une université</option><option>Un professionnel</option><option>Un partenaire financier</option><option>Autre</option></select></div>
<div style="display:flex;gap:16px;flex-wrap:wrap"><div class="s-field" style="flex:1 1 220px"><label for="n">Nom</label><input class="s-in" id="n"></div><div class="s-field" style="flex:1 1 220px"><label for="e">E-mail</label><input class="s-in" id="e" type="email"></div></div>
<div class="s-field"><label for="m">Message</label><textarea class="s-in" id="m"></textarea></div>'''
def contact(merci):
    left = f'''<div class="s-col" style="flex-basis:400px"><p class="s-eyebrow">Contact</p><h1 class="s-h1" style="font-size:52px;line-height:56px">Écrivons la suite ensemble</h1>
<p class="s-lead">Une université à inscrire, un parcours à partager, un soutien à proposer ? La Fondation vous répond sous 48 à 72 h.</p>{inp("la façade des locaux de la Fondation à Dakar",260)}
<p><b>Adresse</b><br>[Adresse de la Fondation], Dakar</p><p>Une question simple ? <a class="s-more" href="{L("SiteFaq")}">Lire les questions fréquentes</a></p></div>'''
    if merci:
        right = f'''<div class="s-card s-col" style="flex-basis:560px;gap:20px;padding:40px"><div class="s-ok" role="status">{ic(I["fichier"],22)}<div><b>Message bien reçu</b><p style="color:var(--ink2)">Merci de vouloir tisser avec nous. La Fondation vous répond sous 48 à 72 h à l'adresse indiquée.</p></div></div>
<a href="{L("SiteAccueil")}" class="s-btn s-btn--a" style="align-self:flex-start">Retour à l'accueil</a><a href="{L("SiteActualites")}" class="s-more">Lire les récits</a></div>'''
    else:
        right = f'''<form class="s-card s-col" style="flex-basis:560px;gap:20px;padding:40px" aria-label="Formulaire de contact">{form_fields}
<a href="{L("SiteContactMerci")}" class="s-btn s-btn--a" style="align-self:flex-start">Envoyer le message</a><p style="font-size:13px;color:var(--ink2)">Vos données servent uniquement à vous répondre.</p></form>'''
    return f'<section class="s-sec" style="padding-top:72px"><div class="s-wrap s-row" style="align-items:flex-start">{left}{right}</div></section>'
add('SiteContact', page('Site vitrine, contact', 'Contact', contact(False), 1800))
add('SiteContactMerci', page('Site vitrine, contact envoyé', 'Contact', contact(True), 1800))

add('SiteLegal', page('Site vitrine, mentions légales et confidentialité', 'Contact', f'''
<section class="s-sec" style="padding:72px 0 24px"><div class="s-wrap"><p class="s-eyebrow">Informations légales</p><h1 class="s-h1" style="font-size:52px;line-height:56px">Mentions légales et confidentialité</h1></div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap s-row" style="align-items:flex-start;gap:64px">
<nav class="s-toc" style="flex:0 0 240px" aria-label="Sommaire"><a href="#">Mentions légales</a><a href="#">Données personnelles</a><a href="#">Anonymat des avis</a><a href="#">Cookies</a><a href="#">Vos droits</a></nav>
<div class="s-prose" style="flex:1 1 560px"><h2>Mentions légales</h2><p>[Dénomination, statut, adresse, responsable de la publication, hébergeur. À fournir par la Fondation.]</p>
<h2>Données personnelles</h2><p>[Données collectées, finalités, durées de conservation. À rédiger avec la Fondation.]</p>
<h2>Anonymat des avis</h2><p>Les étudiants n'ont pas besoin de compte. Leurs avis sont anonymes et ne sont affichés qu'à partir de cinq réponses.</p>
<h2>Cookies</h2><p>[Cookies nécessaires et mesure d'audience. À préciser.]</p>
<h2>Vos droits</h2><p>[Accès, rectification, suppression : adresse de contact.]</p></div></div></section>''', 1900))

def mpage(title, body, h, active_label=''):
    top = f'<header class="s-nav"><div class="s-wrap" style="padding:0 20px;min-height:64px;flex-wrap:nowrap"><a href="{L("SiteAccueil")}" class="s-logo" style="font-size:18px">{STAR(22,"#c9400c")}Fondation M</a><button class="s-btn s-btn--sm" style="margin-left:auto;width:44px;padding:0" aria-label="Ouvrir le menu">{ic(I["liste"] if "liste" in I else I["fichier"],20)}</button></div></header>'
    ft = f'<footer class="s-foot" style="padding:40px 20px 24px"><span class="s-logo" style="color:#fff">{STAR(22,"#fffdb4")}Fondation M</span><p style="margin-top:12px">Dakar, Sénégal</p><ul style="margin-top:16px"><li><a href="{L("SiteFaq")}">Questions fréquentes</a></li><li><a href="{L("SiteLegal")}">Mentions légales et confidentialité</a></li></ul><div class="s-legal" style="margin-top:24px">© 2026 Fondation M</div></footer>'
    inner = f'<div class="s" style="width:390px;min-height:{h}px">{top}<main>{body}</main>{ft}</div>'
    return (title, doc(title, inner, 390, h, CSS2), h)


M = lambda e: f'<section style="padding:32px 20px;display:flex;flex-direction:column;gap:18px">{e}</section>'
add('SiteAccueilMobile', mpage('Site mobile, accueil', f'''
<section class="s-hero s-hero--home" style="padding:64px 20px 72px;display:flex;flex-direction:column;gap:18px"><p class="s-eyebrow">Les tisseurs de destin</p><h1 class="s-h1" style="font-size:42px;line-height:46px">Aucun destin ne se tisse seul.</h1>
<p style="font-size:17px;line-height:27px">Nous relions des jeunes qui cherchent leur voie à des professionnels prêts à partager leur parcours.</p>
<a href="{L("SiteIntervenant")}" class="s-btn s-btn--a">Devenir tisseur de destin</a><a href="{L("SiteUniversites")}" class="s-btn s-btn--w">Inscrire mon université</a></section>
{M('<p class="s-eyebrow">Pourquoi nous existons</p><p class="s-manif" style="font-size:24px;line-height:33px">Trop de jeunes choisissent leur avenir sans avoir jamais rencontré quelqu\'un qui exerce le métier dont ils rêvent. Nous croyons qu\'un destin se tisse <em>à plusieurs mains</em>.</p>')}
{M(img("mer1",240,"Un intervenant explique son métier à des étudiants, face à la mer","center 55%") + '<p class="s-eyebrow">Le programme</p><h2 class="s-h2" style="font-size:30px;line-height:34px">Les tisseurs de destin</h2><div>' + threads(FILS) + '</div>')}
<section class="s-terra" style="padding:40px 20px;display:flex;flex-direction:column;gap:18px">{img("etu_coach",320,"Portrait d'une étudiante souriante","center 30%")}<blockquote class="s-quote" style="margin:0;font-size:24px;line-height:32px">« Une heure avec une cheffe d'entreprise m'a donné le courage de choisir ma propre voie. »</blockquote><p class="s-note">Témoignage d'exemple.</p></section>
<section class="s-dark" style="padding:40px 20px;display:grid;grid-template-columns:1fr 1fr;gap:24px"><div class="s-stat"><b style="font-size:40px;line-height:44px">1 840</b><span>jeunes</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">42</b><span>sessions</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">38</b><span>tisseurs</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">9/10</b><span>plus sûrs de leur choix</span></div></section>
{M(img("diaw",380,"Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M","center 30%") + '<p class="s-eyebrow">Le fondateur</p><blockquote class="s-quote" style="margin:0;font-size:22px;line-height:30px;color:var(--ink)">' + QUOTE_DIAW + '</blockquote><div><p class="s-founder-name" style="font-size:28px;line-height:32px">Amadou Diaw</p><p class="s-role">Président fondateur du Groupe ISM et de la Fondation M</p></div><p class="s-note">Proposition de citation, à valider.</p>')}
{M('<p class="s-eyebrow">Récits</p>' + news_card("Récit","Au bord de la mer, une classe pas comme les autres","12 novembre 2026","mer2","Un intervenant face à des étudiants au bord de la mer","center 60%") + f'<a class="s-more" href="{L("SiteActualites")}">Tous les récits</a>')}
<section class="s-terra" style="padding:40px 20px;display:flex;flex-direction:column;gap:18px"><h2 class="s-h2" style="font-size:30px;line-height:34px">Le prochain destin commence peut-être avec vous</h2><a href="{L("SiteContact")}" class="s-btn s-btn--w">Rejoindre le programme</a></section>''', 4600))

add('SiteFondationMobile', mpage('Site mobile, la Fondation', f'''
<section class="s-hero s-hero--p" style="padding:56px 20px 64px;display:flex;flex-direction:column;gap:18px"><p class="s-eyebrow">La Fondation M</p><h1 class="s-h1" style="font-size:38px;line-height:42px">Nous tissons des destins, fil après fil.</h1><p style="font-size:17px;line-height:27px">Accompagner chaque jeune vers une voie qui lui ressemble.</p></section>
{M(img("diaw",400,"Amadou Diaw","center 30%") + '<p class="s-eyebrow">Notre histoire</p><h2 class="s-h2" style="font-size:30px;line-height:34px">Une fondation née de l\'éducation</h2><p style="color:var(--ink2)">Créée à l\'initiative d\'Amadou Diaw, président fondateur du Groupe ISM, la Fondation prolonge un engagement de toujours envers la jeunesse.</p>')}
{M(''.join(f'<article class="s-card" style="padding:24px">{STAR(30,c)}<h3 class="s-h3">{t}</h3><p style="color:var(--ink2)">{d}</p></article>' for c,t,d in [("#c9400c","Révéler","Reconnaître sa singularité."),("#23003f","Transmettre","Des savoir-faire concrets."),("#bcacce","Accompagner","Personne n'avance seul."),("#c9400c","Promouvoir","Faire rayonner la jeunesse.")]))}
<section class="s-dark" style="padding:40px 20px;display:flex;flex-direction:column;gap:14px">{img("enfants",220,"Des enfants dans une rue de Saint-Louis")}<h2 class="s-h2" style="font-size:30px;line-height:34px">De l'amphithéâtre à la cour d'école</h2><p style="color:#ece6f3">2026 : pilote dans les universités. Ensuite, collèges et écoles primaires.</p></section>''', 2900))

add('SiteIntervenantMobile', mpage('Site mobile, devenir intervenant', f'''
<section class="s-terra" style="padding:48px 20px;display:flex;flex-direction:column;gap:18px"><p class="s-eyebrow" style="color:#fffdb4">Devenir tisseur de destin</p><h1 class="s-h1" style="font-size:36px;line-height:40px">Quelqu'un vous a ouvert une porte. À votre tour.</h1><p>Votre parcours peut éclairer des années de vie d'un jeune qui hésite encore.</p>{img("mer2",240,"Un professionnel répond aux questions d'étudiants","center 60%")}<a href="{L("OnbInt1")}" class="s-btn s-btn--w">Devenir tisseur de destin</a></section>
{M('<h2 class="s-h2" style="font-size:30px;line-height:34px">Comment ça se passe</h2>' + ''.join(f'<article class="s-card" style="padding:24px"><span class="s-num">{i+1}</span><h3 class="s-h3">{t}</h3></article>' for i,t in enumerate(["Vous candidatez","La Fondation vous rencontre","Vous recevez des propositions","Vous intervenez"])))}
{M(f'<h2 class="s-h2" style="font-size:30px;line-height:34px">Questions fréquentes</h2><div class="s-faq" style="display:flex;flex-direction:column;gap:12px">{faq([("Combien de temps faut-il donner ?","Une à deux sessions par trimestre."),("Suis-je rémunéré ?","L engagement est bénévole.".replace("L e","L’e"))])}</div>')}''', 2300))

add('SiteContactMobile', mpage('Site mobile, contact', f'''
{M(f'<p class="s-eyebrow">Contact</p><h1 class="s-h1" style="font-size:36px;line-height:40px">Écrivons la suite ensemble</h1><p style="color:var(--ink2)">La Fondation répond sous 48 à 72 h.</p><form class="s-card s-col" style="gap:18px;padding:24px" aria-label="Formulaire de contact">{form_fields}<a href="{L("SiteContactMerci")}" class="s-btn s-btn--a">Envoyer le message</a></form>')}''', 1500))

OUT = '/home/claude/canvas/project/'
for name,(title,html,h) in S.items():
    open(OUT+name,'w').write(html)
json.dump({n:h for n,(t,_,h) in S.items()}, open('/tmp/site_h.json','w'))
print(len(S))
