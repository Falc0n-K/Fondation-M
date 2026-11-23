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

def phk(label, kw, h=360, dark=False, style=''):
    return (f'<div class="ph{" ph--dark" if dark else ""}" role="img" aria-label="{label}" style="min-height:{h}px;{style}">'
            f'<span class="ph-lab">{ic(I["fichier"],16)}{label}<br><small>Pexels ou Unsplash : {kw}</small></span></div>')

NAVI = [("La Fondation","SiteFondation"),("Universités","SiteUniversites"),("Devenir intervenant","SiteIntervenant"),("Actualités","SiteActualites"),("Contact","SiteContact")]
def nav(active):
    ls = ''.join(f'<a href="{L(p)}"' + (' aria-current="page"' if n == active else '') + f'>{n}</a>' for n,p in NAVI)
    return (f'<div class="s-top"><div class="s-wrap"><span>Plateforme pilote 2026, universités du Sénégal</span><span>Dakar, Sénégal</span></div></div>'
            f'<header class="s-nav"><div class="s-wrap"><a href="{L("SiteAccueil")}" class="s-logo">{STAR(26,"#c9400c")}Fondation M</a>'
            f'<nav class="s-links" aria-label="Navigation principale">{ls}</nav>'
            f'<a href="{L("Connexion")}" class="s-btn s-btn--sm">Se connecter</a><a href="{L("SiteSoutenir")}" class="s-btn s-btn--a s-btn--sm">Soutenir</a></div></header>')

def foot():
    return f'''<footer class="s-foot"><div class="s-wrap">
<div class="s-row" style="align-items:flex-start;gap:40px">
<div style="flex:2 1 300px;display:flex;flex-direction:column;gap:16px"><span class="s-logo" style="color:#fff">{STAR(26,"#fffdb4")}Fondation M</span><p style="max-width:340px">Accompagner les jeunes vers leur voie, avec des professionnels engagés.</p>
<div class="s-social" aria-label="Réseaux sociaux"><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="YouTube">yt</a><a href="#" aria-label="X">x</a></div></div>
<div style="flex:1 1 160px"><h4>La plateforme</h4><ul><li><a href="{L("SiteUniversites")}">Universités</a></li><li><a href="{L("SiteIntervenant")}">Devenir intervenant</a></li><li><a href="{L("Connexion")}">Se connecter</a></li></ul></div>
<div style="flex:1 1 160px"><h4>La Fondation</h4><ul><li><a href="{L("SiteFondation")}">Notre mission</a></li><li><a href="{L("SiteSoutenir")}">Soutenir</a></li><li><a href="{L("SiteActualites")}">Actualités</a></li><li><a href="{L("SiteFaq")}">Questions fréquentes</a></li></ul></div>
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
<div class="s-col" style="flex-basis:380px"><h2 class="s-h2" style="font-size:34px;line-height:38px">Recevez les nouvelles de la Fondation</h2><p style="color:var(--ink2)">Une lettre par mois : sessions, témoignages, résultats.</p></div>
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

S = {}
H = {}
def add(name, title_html_h):
    S[name + '.dc.html'] = title_html_h

# ---------------- ACCUEIL
add('SiteAccueil', page('Site vitrine, accueil', 'Accueil', f'''
<section class="s-hero" style="padding:120px 0 200px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:28px;max-width:900px;margin-left:0">
<p class="s-eyebrow">Orientation des jeunes</p>
<h1 class="s-h1" style="font-size:76px;line-height:78px">Chaque jeune est une étoile à révéler.</h1>
<p class="s-lead" style="max-width:640px">La Fondation M met en relation les étudiants et des professionnels engagés, pour les aider à choisir leur voie selon qui ils sont.</p>
<div style="display:flex;flex-wrap:wrap;gap:12px"><a href="{L("OnbUniv1")}" class="s-btn s-btn--a">Je représente une université</a><a href="{L("OnbInt1")}" class="s-btn s-btn--w">Je veux intervenir</a></div></div></section>

<section class="s-feat"><div class="s-wrap"><div class="s-grid3">
<article class="s-card"><span class="s-cat">Universités</span><h3 class="s-h3">Demandez un intervenant pour vos étudiants</h3><p style="color:var(--ink2)">Un besoin, une date. La Fondation s'occupe du reste.</p><a class="s-more" href="{L("SiteUniversites")}">Découvrir l'offre</a></article>
<article class="s-card"><span class="s-cat">Professionnels</span><h3 class="s-h3">Partagez votre métier le temps d'une session</h3><p style="color:var(--ink2)">Une heure de votre temps, un cadre clair, aucune logistique.</p><a class="s-more" href="{L("SiteIntervenant")}">Devenir intervenant</a></article>
<article class="s-card"><span class="s-cat">Partenaires</span><h3 class="s-h3">Financez des sessions et suivez leur impact</h3><p style="color:var(--ink2)">Un espace dédié pour voir ce que votre soutien rend possible.</p><a class="s-more" href="{L("SiteSoutenir")}">Soutenir la Fondation</a></article>
</div></div></section>

<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:56px">
<div class="s-col" style="max-width:820px"><p class="s-eyebrow">Notre mission</p><h2 class="s-h2">Aider les jeunes à choisir en fonction de qui ils sont, en complément de l'enseignement classique.</h2></div>
<div class="s-grid3">
<div class="s-verb"><h3>Orienter</h3><p style="color:var(--ink2)">Des rencontres avec des métiers réels, pour choisir en connaissance de cause.</p><ul><li><a href="{L("SiteFondation")}">Notre approche</a></li><li><a href="{L("SiteUniversites")}">Pour les universités</a></li></ul></div>
<div class="s-verb"><h3>Relier</h3><p style="color:var(--ink2)">La Fondation fait le lien entre les établissements et des professionnels validés.</p><ul><li><a href="{L("SiteIntervenant")}">Devenir intervenant</a></li><li><a href="{L("SiteFaq")}">Comment ça marche</a></li></ul></div>
<div class="s-verb"><h3>Accompagner</h3><p style="color:var(--ink2)">Un cadre sûr, suivi à chaque étape, avec un bilan partagé.</p><ul><li><a href="{L("SiteActualites")}">Les résultats du pilote</a></li><li><a href="{L("SiteSoutenir")}">Soutenir</a></li></ul></div>
</div></div></section>

<section class="s-sec s-dark"><div class="s-wrap" style="display:flex;flex-direction:column;gap:48px">
<div class="s-col" style="max-width:720px"><p class="s-eyebrow">Pilote 2026</p><h2 class="s-h2">Une première année avec les universités du Sénégal</h2></div>
<div class="s-grid4">
<div class="s-stat"><b>1 840</b><span>étudiants rencontrés</span></div><div class="s-stat"><b>42</b><span>sessions organisées</span></div><div class="s-stat"><b>38</b><span>professionnels engagés</span></div><div class="s-stat"><b>4,6</b><span>note moyenne sur 5</span></div></div>
<p style="font-size:13px;color:#bcacce">Chiffres d'exemple, à remplacer par les données réelles du pilote.</p>
</div></section>

<section class="s-sec"><div class="s-wrap s-row">
<div class="s-col">{phk("étudiants échangeant avec un professionnel après une session","african students talking professional", 480)}</div>
<div class="s-col"><p class="s-eyebrow">Comment ça marche</p><h2 class="s-h2">La Fondation fait le lien, du premier contact au bilan</h2>
<ol style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:20px">
<li style="display:flex;gap:16px"><span class="s-num">1</span><div><h3 class="s-h3">L'université exprime un besoin</h3><p style="color:var(--ink2)">Un thème, une promotion, une date, en quelques minutes.</p></div></li>
<li style="display:flex;gap:16px"><span class="s-num">2</span><div><h3 class="s-h3">La Fondation choisit l'intervenant</h3><p style="color:var(--ink2)">Parmi des professionnels validés, confirmation sous 48 à 72 h.</p></div></li>
<li style="display:flex;gap:16px"><span class="s-num">3</span><div><h3 class="s-h3">Les étudiants donnent leur avis</h3><p style="color:var(--ink2)">Un QR code en fin de session, un avis anonyme, un bilan pour tous.</p></div></li></ol></div>
</div></section>

<section class="s-sec s-terra"><div class="s-wrap s-row">
<div class="s-col">{phk("portrait d'une professionnelle souriante","african woman professional portrait", 420, True)}</div>
<div class="s-col"><p class="s-eyebrow" style="color:#fffdb4">Ils en parlent</p><blockquote class="s-quote" style="margin:0;font-size:34px;line-height:42px">« J'ai compris qu'on peut lancer un projet sans attendre la fin des études. »</blockquote>
<div class="s-who">{av("É",0)}<span><b>Étudiante en licence</b><small style="color:#fff">Université partenaire du pilote</small></span></div>
<p style="font-size:13px;color:#fffdb4">Témoignage d'exemple, à remplacer par un vrai avis avec accord.</p></div>
</div></section>

<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px"><div><p class="s-eyebrow">Actualités</p><h2 class="s-h2">Les dernières nouvelles</h2></div><a class="s-more" href="{L("SiteActualites")}">Toutes les actualités</a></div>
<div class="s-grid3">{news_card("Annonce","Lancement du pilote dans les universités du Sénégal","12 novembre 2026","students university campus senegal","campus universitaire")}{news_card("Témoignage","Une intervenante raconte sa première session","5 novembre 2026","woman speaking to students","intervenante face aux étudiants")}{news_card("Actualité","Comment la Fondation choisit ses intervenants","28 octobre 2026","handshake professional meeting","poignée de main entre professionnels")}</div>
<p style="font-size:13px;color:var(--ink2)">Titres d'exemple, à remplacer par de vrais contenus.</p></div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px">
<p class="s-eyebrow">Universités partenaires du pilote</p>
<div class="s-logos"><span>[Logo UCAD]</span><span>[Logo UGB]</span><span>[Logo UASZ]</span><span>[Logo UADB]</span><span>[Logo UIDT]</span></div></div></section>

{cta_band("Soutenir la Fondation M","Financez des sessions et suivez leur impact en temps réel depuis votre espace.","Devenir partenaire","SiteSoutenir","Nous écrire","SiteContact")}
{newsletter()}''', 5600, cook=True))

# ---------------- FONDATION
add('SiteFondation', page('Site vitrine, la Fondation', 'La Fondation', f'''
<section class="s-hero s-hero--p" style="padding:110px 0 120px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px;max-width:900px;margin-left:0">
<p class="s-eyebrow">Notre mission</p><h1 class="s-h1" style="font-size:64px;line-height:68px">Influencer positivement, accompagner, transmettre.</h1>
<p class="s-lead" style="max-width:660px">La Fondation M agit pour que chaque jeune trouve une voie qui lui ressemble, en créant des rencontres avec ceux qui exercent les métiers.</p></div></section>
<section class="s-sec"><div class="s-wrap"><div class="s-grid3">
<article class="s-card">{STAR(36,"#c9400c")}<h3 class="s-h3">Révéler</h3><p style="color:var(--ink2)">Aider chaque jeune à connaître ses forces et sa personnalité.</p></article>
<article class="s-card">{STAR(36,"#23003f")}<h3 class="s-h3">Transmettre</h3><p style="color:var(--ink2)">Des compétences concrètes, partagées par des professionnels.</p></article>
<article class="s-card">{STAR(36,"#bcacce")}<h3 class="s-h3">Accompagner</h3><p style="color:var(--ink2)">Un cadre sûr, suivi par la Fondation à chaque étape.</p></article></div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow">Pourquoi la Fondation</p><h2 class="s-h2">Les établissements sont notre terrain d'action</h2>
<p class="s-lead">Universités, collèges, écoles primaires : le projet s'adresse à tous les établissements. Le pilote commence par les universités, pour apprendre vite et bien.</p></div>
<div class="s-col">{phk("jeunes en uniforme dans une cour d'école","african school children smiling", 420)}</div></div></section>
<section class="s-sec s-dark"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow">Notre feuille de route</p><h2 class="s-h2">Des universités aux écoles primaires</h2></div>
<div class="s-col"><ol class="m-frise" style="--ink:#fffdb4;--line:rgba(255,255,255,.25)">
<li data-e="cours"><b>2026 : pilote universités</b><small style="color:#ece6f3">Cinq universités, des sessions d'orientation</small></li>
<li data-e="avenir"><b>Bêta : les partenaires financiers</b><small style="color:#ece6f3">Suivi de l'impact pour les bailleurs</small></li>
<li data-e="avenir"><b>Ensuite : collèges et écoles</b><small style="color:#ece6f3">Adapter l'accompagnement à chaque âge</small></li></ol></div></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:32px"><h2 class="s-h2">L'équipe</h2>
<div class="s-grid4">{''.join(f'<div style="display:flex;flex-direction:column;gap:12px">{phk(t,"professional portrait",260)}<b>[Nom]</b><span style="color:var(--ink2)">{r}</span></div>' for t,r in [("portrait de la direction","Direction"),("portrait de la coordination","Coordination"),("portrait de la gestion des intervenants","Gestion des intervenants"),("portrait de l'impact et des partenariats","Impact et partenaires")])}</div></div></section>
{cta_band("Rejoignez l'aventure","Université, professionnel ou partenaire : il y a une place pour vous.","Nous écrire","SiteContact","Soutenir","SiteSoutenir")}''', 3400))

# ---------------- UNIVERSITES
add('SiteUniversites', page('Site vitrine, universités', 'Universités', f'''
<section class="s-hero s-hero--p" style="padding:110px 0 120px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px;max-width:900px;margin-left:0">
<p class="s-eyebrow">Pour les universités</p><h1 class="s-h1" style="font-size:64px;line-height:68px">Des professionnels au plus près de vos étudiants.</h1>
<p class="s-lead" style="max-width:640px">Vous exprimez un besoin, la Fondation trouve et coordonne l'intervenant. Vous gardez un seul interlocuteur.</p>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a href="{L("OnbUniv1")}" class="s-btn s-btn--a">Inscrire mon université</a><a href="{L("SiteContact")}" class="s-btn s-btn--w">Parler à la Fondation</a></div></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px"><div class="s-col" style="max-width:720px"><p class="s-eyebrow">Ce que vous obtenez</p><h2 class="s-h2">Une offre simple, un cadre sûr</h2></div>
<div class="s-grid3">
<article class="s-card"><h3 class="s-h3">Des intervenants validés</h3><p style="color:var(--ink2)">Chaque professionnel est rencontré et signe la charte avant d'intervenir.</p></article>
<article class="s-card"><h3 class="s-h3">Une réponse sous 48 à 72 h</h3><p style="color:var(--ink2)">Vous suivez l'état de chaque demande depuis votre espace.</p></article>
<article class="s-card"><h3 class="s-h3">Un bilan pour chaque session</h3><p style="color:var(--ink2)">Présence, avis anonymes des étudiants, synthèse téléchargeable.</p></article></div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row">
<div class="s-col">{phk("amphithéâtre plein d'étudiants attentifs","university lecture hall students", 460)}</div>
<div class="s-col"><p class="s-eyebrow">Le déroulé</p><h2 class="s-h2">Quatre étapes, de la demande au bilan</h2>
<ol style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:18px">
<li style="display:flex;gap:16px"><span class="s-num">1</span><div><h3 class="s-h3">Vous créez votre compte</h3><p style="color:var(--ink2)">Validé par la Fondation sous 48 h.</p></div></li>
<li style="display:flex;gap:16px"><span class="s-num">2</span><div><h3 class="s-h3">Vous demandez un intervenant</h3><p style="color:var(--ink2)">Thème, public, date, format.</p></div></li>
<li style="display:flex;gap:16px"><span class="s-num">3</span><div><h3 class="s-h3">La session a lieu</h3><p style="color:var(--ink2)">Un QR code permet la présence et l'évaluation.</p></div></li>
<li style="display:flex;gap:16px"><span class="s-num">4</span><div><h3 class="s-h3">Vous recevez le bilan</h3><p style="color:var(--ink2)">Pour votre direction et vos partenaires.</p></div></li></ol></div></div></section>
<section class="s-sec s-terra"><div class="s-wrap s-row"><div class="s-col"><blockquote class="s-quote" style="margin:0;font-size:32px;line-height:40px">« Nos étudiants découvrent des métiers qu'aucun cours ne montre. »</blockquote><div class="s-who">{av("MS",1)}<span><b>[Nom du référent]</b><small style="color:#fff">Université partenaire du pilote</small></span></div><p style="font-size:13px;color:#fffdb4">Témoignage d'exemple, à remplacer.</p></div>
<div class="s-col"><a href="{L("OnbUniv1")}" class="s-btn s-btn--w" style="align-self:flex-start">Inscrire mon université</a></div></div></section>
<section class="s-sec"><div class="s-wrap s-row" style="align-items:flex-start"><div class="s-col" style="flex-basis:360px"><h2 class="s-h2">Questions fréquentes</h2><a class="s-more" href="{L("SiteFaq")}">Toutes les questions</a></div>
<div class="s-col s-faq" style="flex-basis:600px;gap:12px">{faq([("Combien cela coûte-t-il ?","Le pilote est gratuit pour les universités. Les conditions suivantes seront communiquées par la Fondation."),("Qui choisit l'intervenant ?","Vous pouvez en proposer un depuis le catalogue ou laisser la Fondation choisir."),("Les étudiants ont-ils besoin d'un compte ?","Non. Ils scannent un QR code en fin de session pour donner leur avis, de façon anonyme."),("Comment prouver que je représente l'université ?","La Fondation vérifie votre rôle avant d'activer le compte.")])}</div></div></section>
{newsletter()}''', 3900))

# ---------------- INTERVENANT
add('SiteIntervenant', page('Site vitrine, devenir intervenant', 'Devenir intervenant', f'''
<section class="s-sec s-terra" style="padding:96px 0"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow" style="color:#fffdb4">Devenir intervenant</p><h1 class="s-h1" style="font-size:60px;line-height:64px">Partagez ce que vous faites. Ouvrez des portes.</h1>
<p class="s-lead">Médecin, juriste, artisan, entrepreneur : votre métier intéresse des étudiants qui hésitent encore.</p><a href="{L("OnbInt1")}" class="s-btn s-btn--w" style="align-self:flex-start">Proposer ma candidature</a></div>
<div class="s-col">{phk("un professionnel répondant aux questions d'un petit groupe d'étudiants","professional mentoring young people", 460, True)}</div></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px"><h2 class="s-h2">Comment ça se passe</h2>
<div class="s-grid4">
<article class="s-card"><span class="s-num">1</span><h3 class="s-h3">Vous candidatez</h3><p style="color:var(--ink2)">10 minutes en ligne.</p></article>
<article class="s-card"><span class="s-num">2</span><h3 class="s-h3">La Fondation vous rencontre</h3><p style="color:var(--ink2)">Un court entretien et la charte.</p></article>
<article class="s-card"><span class="s-num">3</span><h3 class="s-h3">Vous recevez des propositions</h3><p style="color:var(--ink2)">Vous acceptez celles qui vous vont.</p></article>
<article class="s-card"><span class="s-num">4</span><h3 class="s-h3">Vous intervenez</h3><p style="color:var(--ink2)">La Fondation gère tout le reste.</p></article></div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row"><div class="s-col"><blockquote class="s-quote" style="margin:0;font-size:32px;line-height:40px">« Je donne une heure, je reçois des questions qui me font réfléchir. »</blockquote><div class="s-who">{av("RG",2)}<span><b>[Nom de l'intervenante]</b><small>Directrice, [entreprise]</small></span></div><p style="font-size:13px;color:var(--ink2)">Témoignage d'exemple, à remplacer.</p></div>
<div class="s-col">{phk("intervenante en échange avec des étudiants","woman speaking audience", 340)}</div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row" style="align-items:flex-start"><div class="s-col" style="flex-basis:360px"><h2 class="s-h2">Questions fréquentes</h2><a class="s-more" href="{L("SiteFaq")}">Toutes les questions</a></div>
<div class="s-col s-faq" style="flex-basis:600px;gap:12px">{faq([("Combien de temps faut-il donner ?","Une à deux sessions par trimestre suffisent. Vous choisissez."),("Suis-je rémunéré ?","L'intervention est bénévole. Les frais de déplacement sont à préciser par la Fondation."),("Dois-je donner mes coordonnées aux étudiants ?","Non. La Fondation reste l'intermédiaire, pour votre tranquillité et celle des étudiants."),("Qui peut candidater ?","Tout professionnel avec quelques années d'expérience et l'envie de transmettre.")])}</div></div></section>
{cta_band("Prêt à partager votre parcours ?","La candidature prend dix minutes.","Proposer ma candidature","OnbInt1")}''', 3300))

# ---------------- SOUTENIR
add('SiteSoutenir', page('Site vitrine, soutenir', 'Soutenir', f'''
<section class="s-hero s-hero--p" style="padding:110px 0 120px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px;max-width:900px;margin-left:0">
<p class="s-eyebrow">Soutenir la Fondation</p><h1 class="s-h1" style="font-size:64px;line-height:68px">Chaque session financée change une trajectoire.</h1>
<p class="s-lead" style="max-width:640px">Entreprises, institutions et particuliers : financez des sessions d'orientation et suivez leur impact.</p>
<a href="{L("SiteContact")}" class="s-btn s-btn--a" style="align-self:flex-start">Devenir partenaire</a></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px"><div class="s-col" style="max-width:720px"><p class="s-eyebrow">Trois façons de soutenir</p><h2 class="s-h2">Choisissez le niveau d'engagement</h2></div>
<div class="s-grid3">
<article class="s-card"><h3 class="s-h3">Financer des sessions</h3><p style="color:var(--ink2)">Prenez en charge un nombre de sessions dans une université de votre choix.</p><a class="s-more" href="{L("SiteContact")}">En parler</a></article>
<article class="s-card"><h3 class="s-h3">Parrainer une université</h3><p style="color:var(--ink2)">Soutenez un programme complet sur une année universitaire.</p><a class="s-more" href="{L("SiteContact")}">En parler</a></article>
<article class="s-card"><h3 class="s-h3">Mobiliser vos équipes</h3><p style="color:var(--ink2)">Vos collaborateurs deviennent intervenants auprès des étudiants.</p><a class="s-more" href="{L("SiteIntervenant")}">Voir comment</a></article></div></div></section>
<section class="s-sec s-dark"><div class="s-wrap s-row"><div class="s-col"><p class="s-eyebrow">Transparence</p><h2 class="s-h2">Un espace partenaire pour suivre l'impact</h2><p class="s-lead">Sessions financées, étudiants touchés, avis recueillis : tout est visible depuis votre espace, avec des rapports téléchargeables.</p><a href="{L("Connexion")}" class="s-btn s-btn--w" style="align-self:flex-start">Accéder à mon espace</a></div>
<div class="s-col">{phk("tableau de bord d'un partenaire ouvert sur un ordinateur","business meeting laptop", 380, True)}</div></div></section>
{cta_band("Parlons de votre engagement","Notre équipe vous répond sous 48 à 72 h.","Nous écrire","SiteContact")}''', 2900))

# ---------------- ACTUALITES
chips = ''.join(f'<a href="#" class="s-chip"' + (' aria-current="true"' if i==0 else '') + f'>{t}</a>' for i,t in enumerate(["Toutes","Annonces","Témoignages","Actualités","Résultats"]))
add('SiteActualites', page('Site vitrine, actualités', 'Actualités', f'''
<section class="s-sec" style="padding:72px 0 32px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:20px"><p class="s-eyebrow">Actualités</p><h1 class="s-h1" style="font-size:56px;line-height:60px">Les nouvelles de la Fondation</h1>
<div style="display:flex;gap:10px;flex-wrap:wrap">{chips}</div></div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<article class="s-news s-row" style="flex-direction:row;gap:0;align-items:stretch;flex-wrap:wrap"><div style="flex:1 1 560px">{phk("séance d'orientation dans un amphithéâtre","university lecture african students", 400)}</div><div class="s-bd" style="flex:1 1 440px;padding:40px;justify-content:center;gap:16px"><span class="s-cat">À la une</span><h2 class="s-h2" style="font-size:36px;line-height:40px"><a href="{L("SiteArticle")}">Lancement du pilote dans les universités du Sénégal</a></h2><p class="s-lead" style="font-size:17px;line-height:27px">Les premières sessions d'orientation commencent. Voici comment elles se déroulent.</p><span class="s-date">12 novembre 2026</span><a class="s-more" href="{L("SiteArticle")}">Lire l'article</a></div></article>
<div class="s-grid3">{news_card("Témoignage","Une intervenante raconte sa première session","5 novembre 2026","woman speaking to students","intervenante face aux étudiants")}{news_card("Actualité","Comment la Fondation choisit ses intervenants","28 octobre 2026","handshake professional meeting","poignée de main")}{news_card("Résultats","Premiers retours des étudiants","20 octobre 2026","students smiling classroom","étudiants souriants")}{news_card("Annonce","Appel à intervenants dans le numérique","14 octobre 2026","young professional laptop africa","professionnel devant un ordinateur")}{news_card("Actualité","Une journée type avec la Fondation","6 octobre 2026","team meeting office africa","équipe en réunion")}{news_card("Annonce","Nouveaux partenaires du pilote","30 septembre 2026","partnership agreement handshake","partenariat")}</div>
<div style="display:flex;justify-content:center;gap:10px"><a href="#" class="s-chip">Précédente</a><a href="#" class="s-chip" aria-current="true">1</a><a href="#" class="s-chip">2</a><a href="#" class="s-chip">Suivante</a></div>
<p style="font-size:13px;color:var(--ink2)">Titres d'exemple, à remplacer par de vrais contenus.</p></div></section>
{newsletter()}''', 3500))

# ---------------- ARTICLE
add('SiteArticle', page('Site vitrine, article', 'Actualités', f'''
<section class="s-sec" style="padding:56px 0 24px"><div class="s-wrap" style="max-width:880px;display:flex;flex-direction:column;gap:18px"><a class="s-more" href="{L("SiteActualites")}">Retour aux actualités</a><span class="s-cat">Annonce</span>
<h1 class="s-h1" style="font-size:52px;line-height:56px">Lancement du pilote dans les universités du Sénégal</h1><span class="s-date">12 novembre 2026 · Lecture : 3 min</span></div></section>
<section style="padding-bottom:40px"><div class="s-wrap" style="max-width:1100px">{phk("étudiants pendant la première session du pilote","african university students event", 480)}</div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap" style="max-width:880px"><div class="s-prose">
<p class="s-lead">Les premières sessions d'orientation commencent. Voici comment elles se déroulent, de la demande de l'université au bilan.</p>
<p>[Paragraphe d'introduction de l'article. Contenu à rédiger avec l'équipe de la Fondation.]</p>
<h2>[Intertitre]</h2><p>[Paragraphe de contenu.]</p>
<blockquote class="s-quote" style="margin:12px 0;color:var(--ink)">« [Citation mise en avant dans l'article.] »</blockquote>
<h2>[Intertitre]</h2><p>[Paragraphe de contenu.]</p></div>
<div style="display:flex;gap:12px;margin-top:40px;flex-wrap:wrap;align-items:center"><b>Partager</b><a href="#" class="s-chip">LinkedIn</a><a href="#" class="s-chip">Facebook</a><a href="#" class="s-chip">WhatsApp</a></div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:32px"><h2 class="s-h2" style="font-size:34px">À lire aussi</h2><div class="s-grid3">{news_card("Témoignage","Une intervenante raconte sa première session","5 novembre 2026","woman speaking to students","intervenante")}{news_card("Actualité","Comment la Fondation choisit ses intervenants","28 octobre 2026","handshake professional","poignée de main")}{news_card("Résultats","Premiers retours des étudiants","20 octobre 2026","students smiling","étudiants")}</div></div></section>''', 3300))

# ---------------- FAQ
groups = [("Universités",[("Combien cela coûte-t-il ?","Le pilote est gratuit pour les universités."),("Combien de temps pour avoir une réponse ?","La Fondation confirme sous 48 à 72 h."),("Puis-je choisir l'intervenant ?","Oui depuis le catalogue, ou la Fondation choisit pour vous.")]),
("Intervenants",[("Suis-je rémunéré ?","L'intervention est bénévole."),("Mes coordonnées sont-elles partagées ?","Non, la Fondation reste l'intermédiaire."),("Combien de sessions par an ?","Autant que vous le souhaitez, à votre rythme.")]),
("Étudiants et données",[("Dois-je créer un compte ?","Non, un QR code suffit pour donner son avis."),("Mon avis est-il anonyme ?","Oui. Les résultats ne sont affichés qu'à partir de cinq réponses."),("Où sont stockées les données ?","[À préciser par la Fondation].")])]
blocks = ''.join(f'<div class="s-col" style="gap:12px"><h2 class="s-h3" style="font-size:26px">{g}</h2><div class="s-faq" style="display:flex;flex-direction:column;gap:12px">{faq(q, False)}</div></div>' for g,q in groups)
add('SiteFaq', page('Site vitrine, questions fréquentes', 'Contact', f'''
<section class="s-sec" style="padding:72px 0 32px"><div class="s-wrap" style="display:flex;flex-direction:column;gap:16px"><p class="s-eyebrow">Aide</p><h1 class="s-h1" style="font-size:56px;line-height:60px">Questions fréquentes</h1><p class="s-lead" style="max-width:640px">Vous ne trouvez pas votre réponse ? Écrivez-nous.</p></div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap" style="max-width:880px;display:flex;flex-direction:column;gap:48px">{blocks}</div></section>
{cta_band("Une autre question ?","La Fondation répond sous 48 à 72 h.","Nous écrire","SiteContact")}''', 2400))

# ---------------- CONTACT / MERCI
form_fields = '''<div class="s-field"><label for="q">Vous êtes</label><select class="s-in" id="q"><option>Une université</option><option>Un professionnel</option><option>Un partenaire financier</option><option>Autre</option></select></div>
<div style="display:flex;gap:16px;flex-wrap:wrap"><div class="s-field" style="flex:1 1 220px"><label for="n">Nom</label><input class="s-in" id="n"></div><div class="s-field" style="flex:1 1 220px"><label for="e">E-mail</label><input class="s-in" id="e" type="email"></div></div>
<div class="s-field"><label for="m">Message</label><textarea class="s-in" id="m"></textarea></div>'''
def contact(merci):
    left = f'''<div class="s-col" style="flex-basis:400px"><p class="s-eyebrow">Contact</p><h1 class="s-h1" style="font-size:52px;line-height:56px">Parlons de votre projet</h1>
<p class="s-lead">Université, professionnel ou partenaire : la Fondation vous répond sous 48 à 72 h.</p>{phk("la façade des locaux de la Fondation à Dakar","dakar city building", 260)}
<p><b>Adresse</b><br>[Adresse de la Fondation], Dakar</p><p>Une question simple ? <a class="s-more" href="{L("SiteFaq")}">Lire les questions fréquentes</a></p></div>'''
    if merci:
        right = f'''<div class="s-card s-col" style="flex-basis:560px;gap:20px;padding:40px"><div class="s-ok" role="status">{ic(I["fichier"],22)}<div><b>Message envoyé</b><p style="color:var(--ink2)">Merci. La Fondation vous répond sous 48 à 72 h à l'adresse indiquée.</p></div></div>
<a href="{L("SiteAccueil")}" class="s-btn s-btn--a" style="align-self:flex-start">Retour à l'accueil</a><a href="{L("SiteActualites")}" class="s-more">Lire les actualités</a></div>'''
    else:
        right = f'''<form class="s-card s-col" style="flex-basis:560px;gap:20px;padding:40px" aria-label="Formulaire de contact">{form_fields}
<a href="{L("SiteContactMerci")}" class="s-btn s-btn--a" style="align-self:flex-start">Envoyer le message</a><p style="font-size:13px;color:var(--ink2)">Vos données servent uniquement à vous répondre.</p></form>'''
    return f'<section class="s-sec" style="padding-top:72px"><div class="s-wrap s-row" style="align-items:flex-start">{left}{right}</div></section>'
add('SiteContact', page('Site vitrine, contact', 'Contact', contact(False), 1800))
add('SiteContactMerci', page('Site vitrine, contact envoyé', 'Contact', contact(True), 1800))

# ---------------- LEGAL
add('SiteLegal', page('Site vitrine, mentions légales et confidentialité', 'Contact', f'''
<section class="s-sec" style="padding:72px 0 24px"><div class="s-wrap"><p class="s-eyebrow">Informations légales</p><h1 class="s-h1" style="font-size:52px;line-height:56px">Mentions légales et confidentialité</h1></div></section>
<section class="s-sec" style="padding-top:24px"><div class="s-wrap s-row" style="align-items:flex-start;gap:64px">
<nav class="s-toc" style="flex:0 0 240px" aria-label="Sommaire"><a href="#">Mentions légales</a><a href="#">Données personnelles</a><a href="#">Anonymat des avis</a><a href="#">Cookies</a><a href="#">Vos droits</a></nav>
<div class="s-prose" style="flex:1 1 560px"><h2>Mentions légales</h2><p>[Dénomination, statut, adresse, responsable de la publication, hébergeur. À fournir par la Fondation.]</p>
<h2>Données personnelles</h2><p>[Données collectées, finalités, durées de conservation. À rédiger avec la Fondation.]</p>
<h2>Anonymat des avis</h2><p>Les étudiants n'ont pas besoin de compte. Leurs avis sont anonymes et ne sont affichés qu'à partir de cinq réponses.</p>
<h2>Cookies</h2><p>[Cookies nécessaires et mesure d'audience. À préciser.]</p>
<h2>Vos droits</h2><p>[Accès, rectification, suppression : adresse de contact.]</p></div></div></section>''', 1900))

# ---------------- MOBILES
def mpage(title, body, h, active_label=''):
    top = f'<header class="s-nav"><div class="s-wrap" style="padding:0 20px;min-height:64px;flex-wrap:nowrap"><a href="{L("SiteAccueil")}" class="s-logo" style="font-size:18px">{STAR(22,"#c9400c")}Fondation M</a><button class="s-btn s-btn--sm" style="margin-left:auto;width:44px;padding:0" aria-label="Ouvrir le menu">{ic(I["liste"] if "liste" in I else I["fichier"],20)}</button></div></header>'
    ft = f'<footer class="s-foot" style="padding:40px 20px 24px"><span class="s-logo" style="color:#fff">{STAR(22,"#fffdb4")}Fondation M</span><p style="margin-top:12px">Dakar, Sénégal</p><ul style="margin-top:16px"><li><a href="{L("SiteFaq")}">Questions fréquentes</a></li><li><a href="{L("SiteLegal")}">Mentions légales et confidentialité</a></li></ul><div class="s-legal" style="margin-top:24px">© 2026 Fondation M</div></footer>'
    inner = f'<div class="s" style="width:390px;min-height:{h}px">{top}<main>{body}</main>{ft}</div>'
    return (title, doc(title, inner, 390, h, CSS2), h)

M = lambda e: f'<section style="padding:32px 20px;display:flex;flex-direction:column;gap:18px">{e}</section>'
add('SiteAccueilMobile', mpage('Site mobile, accueil', f'''
<section class="s-hero" style="padding:56px 20px 64px;display:flex;flex-direction:column;gap:18px"><p class="s-eyebrow">Orientation des jeunes</p><h1 class="s-h1" style="font-size:40px;line-height:44px">Chaque jeune est une étoile à révéler.</h1>
<p style="font-size:17px;line-height:27px">La Fondation M met en relation les étudiants et des professionnels engagés.</p>
<a href="{L("OnbUniv1")}" class="s-btn s-btn--a">Je représente une université</a><a href="{L("OnbInt1")}" class="s-btn s-btn--w">Je veux intervenir</a></section>
<section class="s-dark" style="padding:40px 20px;display:grid;grid-template-columns:1fr 1fr;gap:24px"><div class="s-stat"><b style="font-size:40px;line-height:44px">1 840</b><span>étudiants</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">42</b><span>sessions</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">38</b><span>professionnels</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">4,6</b><span>note sur 5</span></div></section>
{M(f'<p class="s-eyebrow">Comment ça marche</p><h2 class="s-h2" style="font-size:30px;line-height:34px">La Fondation fait le lien</h2><article class="s-card" style="padding:24px"><span class="s-num">1</span><h3 class="s-h3">L\'université exprime un besoin</h3></article><article class="s-card" style="padding:24px"><span class="s-num">2</span><h3 class="s-h3">La Fondation choisit l\'intervenant</h3></article><article class="s-card" style="padding:24px"><span class="s-num">3</span><h3 class="s-h3">Les étudiants donnent leur avis</h3></article>')}
<section class="s-terra" style="padding:40px 20px;display:flex;flex-direction:column;gap:18px"><h2 class="s-h2" style="font-size:30px;line-height:34px">Une heure de votre temps peut changer une trajectoire</h2><a href="{L("SiteIntervenant")}" class="s-btn s-btn--w">Devenir intervenant</a>{phk("portrait d'une professionnelle","african woman professional portrait", 260, True)}</section>
{M(f'<p class="s-eyebrow">Actualités</p>{news_card("Annonce","Lancement du pilote dans les universités","12 novembre 2026","students university campus","campus")}<a class="s-more" href="{L("SiteActualites")}">Toutes les actualités</a>')}''', 3000))

add('SiteFondationMobile', mpage('Site mobile, la Fondation', f'''
<section class="s-hero s-hero--p" style="padding:56px 20px 64px;display:flex;flex-direction:column;gap:18px"><p class="s-eyebrow">Notre mission</p><h1 class="s-h1" style="font-size:38px;line-height:42px">Influencer positivement, accompagner, transmettre.</h1></section>
{M(f'<article class="s-card" style="padding:24px">{STAR(30,"#c9400c")}<h3 class="s-h3">Révéler</h3><p style="color:var(--ink2)">Connaître ses forces et sa personnalité.</p></article><article class="s-card" style="padding:24px">{STAR(30,"#23003f")}<h3 class="s-h3">Transmettre</h3><p style="color:var(--ink2)">Des compétences concrètes.</p></article><article class="s-card" style="padding:24px">{STAR(30,"#bcacce")}<h3 class="s-h3">Accompagner</h3><p style="color:var(--ink2)">Un cadre sûr et suivi.</p></article>{phk("jeunes en uniforme dans une cour d\'école","african school children smiling", 240)}')}
<section class="s-dark" style="padding:40px 20px"><h2 class="s-h2" style="font-size:30px;line-height:34px">Des universités aux écoles primaires</h2><p style="margin-top:12px;color:#ece6f3">2026 pilote universités, puis bêta partenaires, puis collèges et écoles.</p></section>''', 2200))

add('SiteIntervenantMobile', mpage('Site mobile, devenir intervenant', f'''
<section class="s-terra" style="padding:48px 20px;display:flex;flex-direction:column;gap:18px"><p class="s-eyebrow" style="color:#fffdb4">Devenir intervenant</p><h1 class="s-h1" style="font-size:38px;line-height:42px">Partagez ce que vous faites. Ouvrez des portes.</h1><a href="{L("OnbInt1")}" class="s-btn s-btn--w">Proposer ma candidature</a></section>
{M('<h2 class="s-h2" style="font-size:30px;line-height:34px">Comment ça se passe</h2><article class="s-card" style="padding:24px"><span class="s-num">1</span><h3 class="s-h3">Vous candidatez</h3></article><article class="s-card" style="padding:24px"><span class="s-num">2</span><h3 class="s-h3">La Fondation vous rencontre</h3></article><article class="s-card" style="padding:24px"><span class="s-num">3</span><h3 class="s-h3">Vous intervenez</h3></article>')}
{M(f'<h2 class="s-h2" style="font-size:30px;line-height:34px">Questions fréquentes</h2><div class="s-faq" style="display:flex;flex-direction:column;gap:12px">{faq([("Combien de temps faut-il donner ?","Une à deux sessions par trimestre."),("Suis-je rémunéré ?","L\'intervention est bénévole.")])}</div>')}''', 2400))

add('SiteContactMobile', mpage('Site mobile, contact', f'''
{M(f'<p class="s-eyebrow">Contact</p><h1 class="s-h1" style="font-size:38px;line-height:42px">Parlons de votre projet</h1><p style="color:var(--ink2)">La Fondation répond sous 48 à 72 h.</p><form class="s-card s-col" style="padding:24px;gap:16px" aria-label="Formulaire de contact"><div class="s-field"><label for="mq">Vous êtes</label><select class="s-in" id="mq"><option>Une université</option><option>Un professionnel</option><option>Un partenaire</option></select></div><div class="s-field"><label for="mn">Nom</label><input class="s-in" id="mn"></div><div class="s-field"><label for="me">E-mail</label><input class="s-in" id="me" type="email"></div><div class="s-field"><label for="mm">Message</label><textarea class="s-in" id="mm"></textarea></div><a href="{L("SiteContactMerci")}" class="s-btn s-btn--a">Envoyer le message</a></form>')}''', 1700))

for name,(title,html,h) in S.items():
    open(f'/home/claude/canvas/project/{name}','w').write(html)
json.dump({n:(t,h, 390 if 'Mobile' in n else 1440) for n,(t,_,h) in S.items()}, open('/tmp/site_boards.json','w'))
print(len(S), list(S))
