from base import *
import os

SITE_CSS = '''
.s{--ink:#23003f;--ink2:#5b4a73;--line:#ece8f0;--tint:#ece6f3;--accent:#c9400c;background:#f7f5f2;color:var(--ink);font:400 16px/26px "Hanken Grotesk",system-ui,sans-serif}
.s *{box-sizing:border-box}
.s p,.s h1,.s h2,.s h3{margin:0}
.s a{color:inherit;text-decoration:none}
.s-wrap{max-width:1200px;margin:0 auto;padding:0 40px}
.s-nav{background:#fff;border-bottom:1px solid var(--line)}
.s-nav .s-wrap{display:flex;flex-wrap:wrap;align-items:center;gap:24px;min-height:76px}
.s-logo{display:flex;align-items:center;gap:10px;font:800 20px "Schibsted Grotesk",sans-serif}
.s-links{display:flex;flex-wrap:wrap;gap:4px;margin-left:auto}
.s-links a{padding:8px 12px;border-radius:999px;font-weight:600;font-size:15px;color:var(--ink2)}
.s-links a[aria-current]{color:var(--ink);background:var(--tint)}
.s-links a:focus-visible,.s-btn:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.s-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 24px;border-radius:999px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font:700 15px "Hanken Grotesk",sans-serif;cursor:pointer;white-space:nowrap}
.s-btn--a{background:var(--accent);border-color:var(--accent);color:#fff}
.s-btn--i{background:var(--ink);border-color:var(--ink);color:#fff}
.s-btn--w{background:#fff;border-color:#fff;color:var(--ink)}
.s-btn--sm{height:40px;padding:0 18px;font-size:14px}
.s-sec{padding:96px 0}
.s-eyebrow{font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.s-h1{font:800 64px/66px "Schibsted Grotesk",sans-serif;letter-spacing:-.01em}
.s-h2{font:800 44px/48px "Schibsted Grotesk",sans-serif;letter-spacing:-.01em}
.s-h3{font:800 22px/28px "Schibsted Grotesk",sans-serif}
.s-lead{font-size:20px;line-height:31px;color:var(--ink2)}
.s-row{display:flex;flex-wrap:wrap;gap:48px;align-items:center}
.s-col{flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:24px}
.s-grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}
.s-grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px}
.s-card{background:#fff;border-radius:24px;padding:32px;box-shadow:0 1px 2px rgba(35,0,63,.05),0 4px 16px rgba(35,0,63,.05);display:flex;flex-direction:column;gap:14px}
.s-num{width:44px;height:44px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font:800 18px "Schibsted Grotesk",sans-serif}
.s-stat b{display:block;font:800 56px/60px "Schibsted Grotesk",sans-serif}
.s-stat span{color:var(--ink2)}
.s-dark{background:var(--ink);color:#fff}
.s-dark .s-lead,.s-dark .s-stat span{color:#ece6f3}
.s-dark .s-eyebrow{color:#fffdb4}
.s-terra{background:var(--accent);color:#fff}
.s-terra .s-lead{color:#fff}
.s-quote{font:800 26px/34px "Schibsted Grotesk",sans-serif}
.s-who{display:flex;align-items:center;gap:12px}
.s-who small{display:block;color:var(--ink2);font-size:14px}
.s-logos{display:flex;flex-wrap:wrap;gap:16px}
.s-logos span{flex:1 1 160px;height:72px;border-radius:16px;background:#fff;display:grid;place-items:center;font-weight:700;color:var(--ink2);box-shadow:0 1px 2px rgba(35,0,63,.05)}
.s-foot{background:var(--ink);color:#ece6f3;padding:64px 0 32px;font-size:15px}
.s-foot h4{margin:0 0 12px;color:#fff;font-size:15px}
.s-foot ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.s-foot .s-legal{border-top:1px solid rgba(255,255,255,.2);margin-top:48px;padding-top:24px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:13px}
.s-field{display:flex;flex-direction:column;gap:6px}
.s-field label{font-size:14px;font-weight:700}
.s-in{height:52px;padding:0 16px;border:1px solid #85779a;border-radius:12px;background:#fff;color:var(--ink);font:500 16px "Hanken Grotesk",sans-serif;width:100%}
textarea.s-in{height:auto;min-height:140px;padding:14px 16px}
.s-in:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.s-faq details{background:#fff;border-radius:16px;padding:20px 24px}
.s-faq summary{font-weight:700;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}
.s-faq summary::after{content:"+";font-size:22px;color:var(--accent)}
.s-faq details[open] summary::after{content:"–"}
.s-faq p{margin-top:10px;color:var(--ink2)}
.ph{position:relative;overflow:hidden;background-color:#d9cfc4;background-image:repeating-linear-gradient(135deg,rgba(35,0,63,.05) 0 2px,transparent 2px 14px);border-radius:24px;display:grid;place-items:center;color:#5b4a73;min-height:200px}
.ph-lab{display:inline-flex;align-items:center;gap:8px;max-width:80%;text-align:center;font:600 13px/18px "Hanken Grotesk",sans-serif;background:rgba(255,255,255,.85);border-radius:999px;padding:8px 14px}
.ph--dark{background-color:#4b3b47}
.ph--dark .ph-lab{background:rgba(255,255,255,.9)}
'''

PHOTO_CSS = '''
.m-auth-side{position:relative;overflow:hidden;background-color:#4b3b47 !important;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.04) 0 2px,transparent 2px 14px)}
.m-auth-side>*{position:relative;z-index:1}
.m-auth-side .ph-lab{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1}
.m-auth-side>div:not(.ph-lab){background:rgba(35,0,63,.62);border-radius:20px;padding:24px;margin-top:auto}
.m-auth-side>p{background:rgba(35,0,63,.62);border-radius:999px;padding:6px 14px;align-self:flex-start}
'''

def ph(label, h=360, dark=False, style=''):
    return f'<div class="ph{" ph--dark" if dark else ""}" role="img" aria-label="{label}" style="min-height:{h}px;{style}"><span class="ph-lab">{ic(I["fichier"],16)}Photo : {label}</span></div>'

NAV = ['Accueil','La Fondation','Universités','Devenir intervenant','Soutenir','Contact']
def nav(active):
    cur = ' aria-current="page"'
    links = ''.join('<a href="#"' + (cur if n == active else '') + '>' + n + '</a>' for n in NAV)
    return f'<header class="s-nav"><div class="s-wrap"><a href="#" class="s-logo">{STAR(26,"#c9400c")}Fondation M</a><nav class="s-links" aria-label="Navigation principale">{links}</nav><a href="#" class="s-btn s-btn--i s-btn--sm">Se connecter</a></div></header>'

FOOT = f'''<footer class="s-foot"><div class="s-wrap">
<div class="s-row" style="align-items:flex-start;gap:40px">
<div style="flex:2 1 300px;display:flex;flex-direction:column;gap:14px"><span class="s-logo" style="color:#fff">{STAR(26,"#fffdb4")}Fondation M</span><p style="max-width:340px">Accompagner les jeunes vers leur voie, avec des professionnels engagés.</p></div>
<div style="flex:1 1 160px"><h4>La plateforme</h4><ul><li><a href="#">Universités</a></li><li><a href="#">Devenir intervenant</a></li><li><a href="#">Se connecter</a></li></ul></div>
<div style="flex:1 1 160px"><h4>La Fondation</h4><ul><li><a href="#">Notre mission</a></li><li><a href="#">Soutenir</a></li><li><a href="#">Actualités</a></li></ul></div>
<div style="flex:1 1 200px"><h4>Contact</h4><ul><li>Dakar, Sénégal</li><li>[e-mail de la Fondation]</li><li>[réseaux sociaux]</li></ul></div>
</div>
<div class="s-legal"><span>© 2026 Fondation M</span><span><a href="#">Mentions légales</a> · <a href="#">Confidentialité</a></span></div>
</div></footer>'''

def page(title, active, body, h):
    inner = f'<div class="s" style="min-height:{h}px">{nav(active)}<main>{body}</main>{FOOT}</div>'
    return doc(title, inner, 1440, h)

S = {}

S['SiteAccueil.dc.html'] = ('Site : accueil', page('Site vitrine, accueil', 'Accueil', f'''
<section class="s-sec" style="padding-top:72px"><div class="s-wrap s-row">
<div class="s-col" style="flex-basis:520px"><p class="s-eyebrow">Orientation des jeunes</p>
<h1 class="s-h1">Chaque jeune est une étoile à révéler.</h1>
<p class="s-lead">La Fondation M met en relation les étudiants et des professionnels engagés, pour les aider à choisir leur voie selon qui ils sont.</p>
<div style="display:flex;flex-wrap:wrap;gap:12px"><a href="#" class="s-btn s-btn--a">Je représente une université</a><a href="#" class="s-btn">Je veux intervenir</a></div></div>
<div class="s-col" style="flex-basis:480px">{ph("une intervenante face à un amphithéâtre d'étudiants attentifs", 520)}</div>
</div></section>

<section class="s-sec s-dark"><div class="s-wrap" style="display:flex;flex-direction:column;gap:48px">
<div class="s-col" style="max-width:720px"><p class="s-eyebrow">Pilote 2026</p><h2 class="s-h2">Une première année avec les universités du Sénégal</h2></div>
<div class="s-grid4">
<div class="s-stat"><b>1 840</b><span>étudiants rencontrés</span></div><div class="s-stat"><b>42</b><span>sessions organisées</span></div><div class="s-stat"><b>38</b><span>professionnels engagés</span></div><div class="s-stat"><b>4,6</b><span>note moyenne des étudiants</span></div></div>
<p style="font-size:13px;color:#bcacce">Chiffres d'exemple, à remplacer par les données réelles.</p>
</div></section>

<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:48px">
<div class="s-col" style="max-width:720px"><p class="s-eyebrow">Comment ça marche</p><h2 class="s-h2">La Fondation fait le lien, du premier contact au bilan</h2></div>
<div class="s-grid3">
<article class="s-card"><span class="s-num">1</span><h3 class="s-h3">L'université exprime un besoin</h3><p style="color:var(--ink2)">Un thème, une promotion, une date. En quelques minutes sur la plateforme.</p></article>
<article class="s-card"><span class="s-num">2</span><h3 class="s-h3">La Fondation choisit l'intervenant</h3><p style="color:var(--ink2)">Parmi des professionnels validés, et confirme sous 48 à 72 h.</p></article>
<article class="s-card"><span class="s-num">3</span><h3 class="s-h3">Les étudiants donnent leur avis</h3><p style="color:var(--ink2)">Un QR code en fin de session, un avis anonyme, un bilan pour tous.</p></article>
</div></div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row">
<div class="s-col">{ph("étudiants échangeant avec un professionnel après une session", 440)}</div>
<div class="s-col"><p class="s-eyebrow">Pour les universités</p><h2 class="s-h2">Des professionnels au plus près de vos étudiants</h2>
<p class="s-lead">Vous choisissez un profil ou laissez la Fondation décider. Elle s'occupe de tout le reste, et reste votre seul interlocuteur.</p>
<a href="#" class="s-btn s-btn--a" style="align-self:flex-start">Inscrire mon université</a></div>
</div></section>

<section class="s-sec s-terra"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow" style="color:#fffdb4">Pour les professionnels</p><h2 class="s-h2">Une heure de votre temps peut changer une trajectoire</h2>
<p class="s-lead">Partagez votre métier et votre parcours. La Fondation organise les sessions, vous n'avez qu'à venir.</p>
<a href="#" class="s-btn s-btn--w" style="align-self:flex-start">Devenir intervenant</a></div>
<div class="s-col">{ph("portrait d'une professionnelle souriante, en tenue de travail", 440, True)}</div>
</div></section>

<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<div class="s-col" style="max-width:720px"><p class="s-eyebrow">Ils en parlent</p><h2 class="s-h2">Des avis qui comptent</h2></div>
<div class="s-grid3">
<figure class="s-card" style="margin:0"><blockquote class="s-quote" style="margin:0">« J'ai compris qu'on peut lancer un projet sans attendre la fin des études. »</blockquote><figcaption class="s-who">{av("É",0)}<span><b>Étudiante en licence</b><small>Avis anonyme, UCAD</small></span></figcaption></figure>
<figure class="s-card" style="margin:0"><blockquote class="s-quote" style="margin:0">« Nos étudiants découvrent des métiers qu'aucun cours ne montre. »</blockquote><figcaption class="s-who">{av("MS",1)}<span><b>[Nom du référent]</b><small>Université partenaire</small></span></figcaption></figure>
<figure class="s-card" style="margin:0"><blockquote class="s-quote" style="margin:0">« Je donne une heure, je reçois des questions qui me font réfléchir. »</blockquote><figcaption class="s-who">{av("RG",2)}<span><b>[Nom de l'intervenante]</b><small>Directrice des ressources humaines</small></span></figcaption></figure>
</div>
<p style="font-size:13px;color:var(--ink2)">Témoignages d'exemple, à remplacer par de vrais avis avec accord.</p>
</div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap" style="display:flex;flex-direction:column;gap:24px">
<p class="s-eyebrow">Universités partenaires du pilote</p>
<div class="s-logos"><span>[Logo UCAD]</span><span>[Logo UGB]</span><span>[Logo UASZ]</span><span>[Logo UADB]</span><span>[Logo UIDT]</span></div>
</div></section>

<section class="s-sec" style="padding-top:0"><div class="s-wrap"><div class="s-card s-row" style="padding:48px;gap:32px">
<div class="s-col" style="flex-basis:520px"><h2 class="s-h2" style="font-size:36px;line-height:40px">Soutenir la Fondation M</h2><p class="s-lead">Financez des sessions et suivez leur impact en temps réel depuis votre espace.</p></div>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a href="#" class="s-btn s-btn--a">Devenir partenaire</a><a href="#" class="s-btn">Nous écrire</a></div>
</div></div></section>''', 4400), 4400)

S['SiteFondation.dc.html'] = ('Site : la Fondation', page('Site vitrine, la Fondation', 'La Fondation', f'''
<section class="s-sec" style="padding-top:72px"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow">Notre mission</p><h1 class="s-h1" style="font-size:56px;line-height:60px">Influencer positivement, accompagner, transmettre.</h1>
<p class="s-lead">La Fondation M agit pour que chaque jeune trouve une voie qui lui ressemble. En complément de l'enseignement, elle crée des rencontres avec ceux qui exercent les métiers.</p></div>
<div class="s-col">{ph("l'équipe de la Fondation réunie dans ses locaux à Dakar", 480)}</div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap"><div class="s-grid3">
<article class="s-card">{STAR(36,"#c9400c")}<h3 class="s-h3">Révéler</h3><p style="color:var(--ink2)">Aider chaque jeune à connaître ses forces et sa personnalité.</p></article>
<article class="s-card">{STAR(36,"#23003f")}<h3 class="s-h3">Transmettre</h3><p style="color:var(--ink2)">Des compétences concrètes, partagées par des professionnels.</p></article>
<article class="s-card">{STAR(36,"#bcacce")}<h3 class="s-h3">Accompagner</h3><p style="color:var(--ink2)">Un cadre sûr, suivi par la Fondation à chaque étape.</p></article>
</div></div></section>
<section class="s-sec s-dark"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow">Notre feuille de route</p><h2 class="s-h2">Des universités aux écoles primaires</h2></div>
<div class="s-col"><ol class="m-frise" style="--ink:#fffdb4;--line:rgba(255,255,255,.25)">
<li data-e="cours"><b>2026 : pilote universités</b><small style="color:#ece6f3">Cinq universités, des sessions d'orientation</small></li>
<li data-e="avenir"><b>Bêta : les partenaires financiers</b><small style="color:#ece6f3">Suivi de l'impact pour les bailleurs</small></li>
<li data-e="avenir"><b>Ensuite : collèges et écoles</b><small style="color:#ece6f3">Adapter l'accompagnement à chaque âge</small></li></ol></div>
</div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:32px">
<h2 class="s-h2">L'équipe</h2>
<div class="s-grid4">{''.join(f'<div style="display:flex;flex-direction:column;gap:12px">{ph(t,260)}<b>[Nom]</b><span style="color:var(--ink2)">{r}</span></div>' for t,r in [("portrait de la direction","Direction"),("portrait de la coordination","Coordination"),("portrait du suivi des intervenants","Intervenants"),("portrait des partenariats","Impact et partenaires")])}</div>
</div></section>''', 2900), 2900)

S['SiteIntervenant.dc.html'] = ('Site : devenir intervenant', page('Site vitrine, devenir intervenant', 'Devenir intervenant', f'''
<section class="s-sec s-terra" style="padding:80px 0"><div class="s-wrap s-row">
<div class="s-col"><p class="s-eyebrow" style="color:#fffdb4">Devenir intervenant</p><h1 class="s-h1" style="font-size:56px;line-height:60px">Partagez ce que vous faites. Ouvrez des portes.</h1>
<p class="s-lead">Médecin, juriste, artisan, entrepreneur : votre métier intéresse des étudiants qui hésitent encore.</p><a href="#" class="s-btn s-btn--w" style="align-self:flex-start">Proposer ma candidature</a></div>
<div class="s-col">{ph("un professionnel répondant aux questions d'un petit groupe d'étudiants", 460, True)}</div></div></section>
<section class="s-sec"><div class="s-wrap" style="display:flex;flex-direction:column;gap:40px">
<h2 class="s-h2">Comment ça se passe</h2>
<div class="s-grid4">
<article class="s-card"><span class="s-num">1</span><h3 class="s-h3">Vous candidatez</h3><p style="color:var(--ink2)">10 minutes en ligne.</p></article>
<article class="s-card"><span class="s-num">2</span><h3 class="s-h3">La Fondation vous rencontre</h3><p style="color:var(--ink2)">Un court entretien et la charte.</p></article>
<article class="s-card"><span class="s-num">3</span><h3 class="s-h3">Vous recevez des propositions</h3><p style="color:var(--ink2)">Vous acceptez celles qui vous vont.</p></article>
<article class="s-card"><span class="s-num">4</span><h3 class="s-h3">Vous intervenez</h3><p style="color:var(--ink2)">La Fondation gère tout le reste.</p></article>
</div></div></section>
<section class="s-sec" style="padding-top:0"><div class="s-wrap s-row" style="align-items:flex-start">
<div class="s-col" style="flex-basis:360px"><h2 class="s-h2">Questions fréquentes</h2></div>
<div class="s-col s-faq" style="flex-basis:600px;gap:12px">
<details open><summary>Combien de temps faut-il donner ?</summary><p>Une à deux sessions par trimestre suffisent. Vous choisissez.</p></details>
<details><summary>Suis-je rémunéré ?</summary><p>L'intervention est bénévole. Les frais de déplacement sont à préciser par la Fondation.</p></details>
<details><summary>Dois-je donner mes coordonnées aux étudiants ?</summary><p>Non. La Fondation reste l'intermédiaire, pour votre tranquillité et celle des étudiants.</p></details>
<details><summary>Qui peut candidater ?</summary><p>Tout professionnel avec quelques années d'expérience et l'envie de transmettre.</p></details>
</div></div></section>''', 2500), 2500)

S['SiteContact.dc.html'] = ('Site : contact', page('Site vitrine, contact', 'Contact', f'''
<section class="s-sec" style="padding-top:72px"><div class="s-wrap s-row" style="align-items:flex-start">
<div class="s-col" style="flex-basis:400px"><p class="s-eyebrow">Contact</p><h1 class="s-h1" style="font-size:52px;line-height:56px">Parlons de votre projet</h1>
<p class="s-lead">Université, professionnel ou partenaire : la Fondation vous répond sous 48 à 72 h.</p>
{ph("la façade des locaux de la Fondation à Dakar", 280)}
<p><b>Adresse</b><br>[Adresse de la Fondation], Dakar</p></div>
<form class="s-card s-col" style="flex-basis:560px;gap:20px;padding:40px" aria-label="Formulaire de contact">
<div class="s-field"><label for="q">Vous êtes</label><select class="s-in" id="q"><option>Une université</option><option>Un professionnel</option><option>Un partenaire financier</option><option>Autre</option></select></div>
<div class="m-row" style="display:flex;gap:16px;flex-wrap:wrap"><div class="s-field" style="flex:1 1 220px"><label for="n">Nom</label><input class="s-in" id="n"></div><div class="s-field" style="flex:1 1 220px"><label for="e">E-mail</label><input class="s-in" id="e" type="email"></div></div>
<div class="s-field"><label for="m">Message</label><textarea class="s-in" id="m"></textarea></div>
<button class="s-btn s-btn--a" type="submit" style="align-self:flex-start">Envoyer le message</button>
<p style="font-size:13px;color:var(--ink2)">Vos données servent uniquement à vous répondre.</p>
</form></div></section>''', 1700), 1700)

S['SiteAccueilMobile.dc.html'] = ('Site : accueil (mobile)', doc('Site mobile', f'''<div class="s" style="width:390px;min-height:2600px">
<header class="s-nav"><div class="s-wrap" style="padding:0 20px;min-height:64px;flex-wrap:nowrap"><a href="#" class="s-logo" style="font-size:18px">{STAR(22,"#c9400c")}Fondation M</a><button class="s-btn s-btn--sm" style="margin-left:auto;width:44px;padding:0" aria-label="Ouvrir le menu">{ic(I['liste'],20)}</button></div></header>
<main>
<section style="padding:32px 20px;display:flex;flex-direction:column;gap:20px"><p class="s-eyebrow">Orientation des jeunes</p><h1 class="s-h1" style="font-size:40px;line-height:44px">Chaque jeune est une étoile à révéler.</h1>
<p style="font-size:17px;line-height:27px;color:var(--ink2)">La Fondation M met en relation les étudiants et des professionnels engagés.</p>
<a href="#" class="s-btn s-btn--a">Je représente une université</a><a href="#" class="s-btn">Je veux intervenir</a>
{ph("une intervenante face à des étudiants", 300)}</section>
<section class="s-dark" style="padding:40px 20px;display:grid;grid-template-columns:1fr 1fr;gap:24px">
<div class="s-stat"><b style="font-size:40px;line-height:44px">1 840</b><span>étudiants</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">42</b><span>sessions</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">38</b><span>professionnels</span></div><div class="s-stat"><b style="font-size:40px;line-height:44px">4,6</b><span>note moyenne</span></div></section>
<section style="padding:40px 20px;display:flex;flex-direction:column;gap:16px"><p class="s-eyebrow">Comment ça marche</p><h2 class="s-h2" style="font-size:30px;line-height:34px">La Fondation fait le lien</h2>
<article class="s-card" style="padding:24px"><span class="s-num">1</span><h3 class="s-h3">L'université exprime un besoin</h3></article>
<article class="s-card" style="padding:24px"><span class="s-num">2</span><h3 class="s-h3">La Fondation choisit l'intervenant</h3></article>
<article class="s-card" style="padding:24px"><span class="s-num">3</span><h3 class="s-h3">Les étudiants donnent leur avis</h3></article></section>
<section class="s-terra" style="padding:40px 20px;display:flex;flex-direction:column;gap:18px"><h2 class="s-h2" style="font-size:30px;line-height:34px">Une heure de votre temps peut changer une trajectoire</h2><a href="#" class="s-btn s-btn--w">Devenir intervenant</a>{ph("portrait d'une professionnelle", 260, True)}</section>
</main>
<footer class="s-foot" style="padding:40px 20px 24px"><span class="s-logo" style="color:#fff">{STAR(22,"#fffdb4")}Fondation M</span><p style="margin-top:12px">Dakar, Sénégal</p><div class="s-legal" style="margin-top:24px">© 2026 Fondation M</div></footer>
</div>''', 390, 2600), 2600)
