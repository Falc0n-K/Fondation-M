from base import ic, I, STAR, doc
import json
L = lambda p: p + ".dc.html"
B = {'etu_homme':'26fc7f742cf8e3f5659082677f2919fc','etu_coach':'28806f12586017a598a8182aa6a7f22d','foule1':'3a85e2f4977a8a8799dc366e806ce4fb','foule2':'699e96e7435fb8ae1d50e12b26b485f8','remise':'7b63849c9864bc22c5533abe9eca1d46','portrait':'71cd74f666a95b3b5b569b5fc6603f46','mer1':'c1890c11b9af442a5ee04d02cc405413','mer2':'19c0df6b89b274acaed9e23796af8680','enfants':'9f4cd7d36d003dbecd7d50239128711d','mer3':'58d0fc26ce2b0e413e430f0c64733a7a','diaw':'03ab005f7d2c685296418cde47aed5ee','stlouis':'a2962962f4ae8b7ae235938b4628eda1','baila':'97bb7ccab2c1e71a6949b7b5495a78ed'}
U = lambda k: f'/_blob/{B[k]}'

CSS = '''
.a{--ink:#23003f;--ink2:#5b4a73;--line:#e3dcea;--tint:#ece6f3;--accent:#c9400c;--sun:#fffdb4;width:1440px;height:900px;display:grid;grid-template-columns:720px 720px;background:#f7f5f2;color:var(--ink);font:400 15px/22px "Hanken Grotesk",system-ui,sans-serif;overflow:hidden}
.a *{box-sizing:border-box}
.a p,.a h1,.a h2,.a h3{margin:0}
.a a{color:inherit;text-decoration:none}
.a-photo{position:relative;background:#23003f center/cover no-repeat;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:44px 56px}
.a-photo::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,0,28,.55) 0%,rgba(15,0,28,0) 30%,rgba(15,0,28,.15) 50%,rgba(15,0,28,.85) 100%)}
.a-photo>*{position:relative}
.a-logo{display:flex;align-items:center;gap:10px;font:800 20px "Schibsted Grotesk",sans-serif;color:#fff}
.a-say{display:flex;flex-direction:column;gap:16px;max-width:540px;text-shadow:0 1px 18px rgba(0,0,0,.35)}
.a-say small{font-weight:700;font-size:14px;color:var(--sun)}
.a-say h2{font:800 42px/46px "Schibsted Grotesk",sans-serif;letter-spacing:-.01em}
.a-say p{font-size:17px;line-height:26px;color:#f3eef7}
.a-main{padding:44px 72px;display:flex;flex-direction:column;gap:26px;height:900px}
.a-top{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:var(--ink2)}
.a-top a{font-weight:700;color:var(--ink);border-bottom:1.5px solid currentColor}
.a-prog{display:flex;flex-direction:column;gap:10px}
.a-prog ol{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;list-style:none;margin:0;padding:0}
.a-prog li{display:flex;flex-direction:column;gap:7px;font-size:12px;font-weight:600;color:#9a8eac}
.a-prog li::before{content:"";height:5px;border-radius:5px;background:var(--line)}
.a-prog li[data-e=fait]{color:var(--ink2)}
.a-prog li[data-e=fait]::before{background:var(--ink)}
.a-prog li[data-e=cours]{color:var(--ink)}
.a-prog li[data-e=cours]::before{background:var(--accent)}
.a-prog p{font-size:13px;color:var(--ink2)}
.a-head{display:flex;flex-direction:column;gap:8px}
.a-head h1{font:800 32px/38px "Schibsted Grotesk",sans-serif}
.a-head p{color:var(--ink2);font-size:16px;line-height:24px}
.a-form{display:flex;flex-direction:column;gap:16px;flex:1;min-height:0}
.a-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.a-f{display:flex;flex-direction:column;gap:6px}
.a-f>label,.a-f>span.l{font-size:13px;font-weight:700}
.a-f small{font-size:12px;color:var(--ink2)}
.a-in{height:46px;padding:0 14px;border:1px solid #85779a;border-radius:12px;background:#fff;color:var(--ink);font:500 15px "Hanken Grotesk",sans-serif;width:100%}
textarea.a-in{height:84px;padding:12px 14px;resize:none}
.a-in:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.a-chips{display:flex;flex-wrap:wrap;gap:8px}
.a-chips label{display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:999px;border:1px solid #d6cfe0;background:#fff;font-weight:600;font-size:13px;cursor:pointer}
.a-chips label:has(input:checked){background:var(--ink);border-color:var(--ink);color:#fff}
.a-chips input{position:absolute;opacity:0;pointer-events:none}
.a-choice{display:flex;gap:14px;align-items:flex-start;padding:18px 20px;border:1.5px solid var(--line);border-radius:16px;background:#fff;cursor:pointer}
.a-choice:has(input:checked){border-color:var(--ink);background:var(--tint)}
.a-choice input{accent-color:#23003f;width:18px;height:18px;margin:3px 0 0}
.a-choice b{display:block;font-size:16px;margin-bottom:2px}
.a-choice p{color:var(--ink2);font-size:14px;line-height:21px}
.a-check{display:flex;gap:12px;align-items:flex-start;font-weight:500}
.a-check input{accent-color:#23003f;width:18px;height:18px;margin:2px 0 0;flex:none}
.a-depot{border:1.5px dashed #c9bfd6;border-radius:14px;padding:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;background:#fff}
.a-file{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;background:#fff;font-size:14px}
.a-file b{flex:1}
.a-box{background:#fff;border-radius:16px;padding:18px 20px;display:flex;flex-direction:column;gap:10px}
.a-box ul{margin:0;padding-left:18px;color:var(--ink2);display:flex;flex-direction:column;gap:4px}
.a-map{height:150px;border-radius:14px;position:relative;overflow:hidden;background:#e8e2d6}
.a-map svg{position:absolute;inset:0;width:100%;height:100%}
.a-actions{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:auto}
.a-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:50px;padding:0 26px;border-radius:999px;border:1.5px solid var(--ink);background:#fff;color:var(--ink);font:700 15px "Hanken Grotesk",sans-serif;cursor:pointer}
.a-btn--a{background:var(--accent);border-color:var(--accent);color:#fff}
.a-btn--i{background:var(--ink);border-color:var(--ink);color:#fff}
.a-btn--t{border-color:transparent;background:none;padding:0 4px}
.a-btn:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.a a.a-btn{color:var(--ink)}.a a.a-btn--a,.a a.a-btn--i{color:#fff}
.a-tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.a-tl li{position:relative;padding:0 0 22px 34px}
.a-tl li::before{content:"";position:absolute;left:4px;top:4px;width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid #c9bfd6}
.a-tl li::after{content:"";position:absolute;left:10px;top:22px;bottom:2px;width:2px;background:var(--line)}
.a-tl li:last-child::after{display:none}
.a-tl li[data-e=fait]::before{background:var(--ink);border-color:var(--ink)}
.a-tl li[data-e=cours]::before{background:var(--accent);border-color:var(--accent)}
.a-tl b{display:block}
.a-tl small{color:var(--ink2);font-size:13px}
.a-todo{display:flex;flex-direction:column;gap:10px}
.a-todo a{display:grid;grid-template-columns:44px 1fr auto;gap:14px;align-items:center;background:#fff;border-radius:16px;padding:14px 18px}
.a-todo i{width:44px;height:44px;border-radius:12px;background:var(--tint);display:grid;place-items:center;font-style:normal}
.a-todo b{display:block;font-size:15px}
.a-todo small{color:var(--ink2);font-size:13px}
.a-todo em{font-style:normal;font-weight:700;font-size:13px;color:var(--accent)}
.a-ok{display:flex;gap:12px;align-items:flex-start;background:#e9f4ea;border-radius:14px;padding:14px 16px}
.a-av{width:96px;height:96px;border-radius:50%;background:var(--tint);display:grid;place-items:center;flex:none;border:2px dashed #c9bfd6;font-size:12px;font-weight:700;color:var(--ink2);text-align:center;cursor:pointer}
'''

def mapsvg():
    return ('<svg viewBox="0 0 560 150" aria-hidden="true"><rect width="560" height="150" fill="#e8e2d6"/>'
            '<path d="M0 110 C120 90 200 130 320 100 S500 60 560 80 L560 150 L0 150Z" fill="#bfd8e6"/>'
            '<path d="M40 0 L120 150 M260 0 L220 150 M0 50 L560 40 M380 0 L460 150" stroke="#fff" stroke-width="6"/>'
            '<path d="M0 50 L560 40" stroke="#f3d9a8" stroke-width="4"/>'
            '<g transform="translate(300 34)"><path d="M0 0c-9 0-16 7-16 16 0 12 16 26 16 26s16-14 16-26C16 7 9 0 0 0z" fill="#c9400c"/><circle cy="16" r="6" fill="#fff"/></g></svg>')

def prog(steps, cur, note):
    lis = ''.join(f'<li data-e="{"fait" if i<cur else "cours" if i==cur else "avenir"}">{s}</li>' for i,s in enumerate(steps))
    return f'<div class="a-prog" aria-label="Progression"><ol>{lis}</ol><p>{note}</p></div>'

def screen(name, title, photo, pos, small, h2, p, main):
    inner = (f'<div class="a"><aside class="a-photo" style="background-image:url({U(photo)});background-position:{pos}">'
             f'<a href="{L("SiteAccueil")}" class="a-logo">{STAR(24,"#fff")}Fondation M</a>'
             f'<div class="a-say"><small>{small}</small><h2>{h2}</h2><p>{p}</p></div></aside>'
             f'<main class="a-main">{main}</main></div>')
    S[name+'.dc.html'] = (title, doc(title, inner, 1440, 900, CSS))

def top(txt, lien, href):
    return f'<div class="a-top"><span>{txt}</span><a href="{L(href)}">{lien}</a></div>'
def head(h1, p): return f'<div class="a-head"><h1>{h1}</h1><p>{p}</p></div>'
def f(lab, inner, small=''):
    sm = f'<small>{small}</small>' if small else ''
    return f'<div class="a-f"><label>{lab}</label>{inner}{sm}</div>'
def inp(v='', t='text', ph=''): return f'<input class="a-in" type="{t}" value="{v}" placeholder="{ph}">'
def sel(*o): return '<select class="a-in">' + ''.join(f'<option>{x}</option>' for x in o) + '</select>'
def actions(back, nxt, label, k='a'):
    b = f'<a href="{L(back)}" class="a-btn a-btn--t">{ic(I["retour"],16)}Retour</a>' if back else '<span></span>'
    return f'<div class="a-actions">{b}<a href="{L(nxt)}" class="a-btn a-btn--{k}">{label}</a></div>'

S = {}
SU = ["Établissement","Référent","Justificatif","Validation","Premiers pas"]
SI = ["Compte","Parcours","Engagement","Validation","Premiers pas"]

# ---------- Connexion
screen('Connexion','Connexion','mer3','center 60%','Les tisseurs de destin','Bon retour parmi nous.','Chaque connexion, c\'est une rencontre de plus qui se prépare pour un jeune.',
 top('Pas encore de compte ?','Créer un compte','InscChoix') +
 '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:26px;max-width:460px">' +
 head('Se connecter','Universités, tisseurs de destin et équipe de la Fondation.') +
 f'<div class="a-form" style="flex:none">{f("Adresse e-mail",inp("moussa.sarr@ugb.edu.sn","email"))}{f("Mot de passe",inp("motdepasse","password"))}'
 f'<a href="#" style="font-weight:700;font-size:14px;border-bottom:1.5px solid currentColor;align-self:flex-start">Mot de passe oublié</a>'
 f'<a href="{L("UnivAccueil")}" class="a-btn a-btn--a" style="margin-top:8px">Se connecter</a></div>'
 '<div class="a-box" style="flex-direction:row;gap:12px;align-items:flex-start">' + ic(I["info"],20) + '<p style="color:var(--ink2);font-size:14px">Étudiant ? Pas besoin de compte. Ton université te partage un lien vers la session, et tu scannes le QR code le jour J.</p></div></div>')

# ---------- Choix
screen('InscChoix','Inscription : choisir son profil','foule2','center 45%','Rejoindre le tissage','Il y a une place pour vous dans ce tissage.','Chaque compte est vérifié par la Fondation, pour que chaque rencontre se fasse en confiance.',
 top('Déjà inscrit ?','Se connecter','Connexion') +
 '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:24px">' +
 head('Créer votre compte','Dites-nous qui vous êtes, nous adaptons la suite.') +
 '<div class="a-form" style="flex:none;gap:12px">'
 '<label class="a-choice"><input type="radio" name="p" checked><span><b>Une université</b><p>Vous demandez des tisseurs de destin pour vos étudiants, proposez des intervenants et suivez les sessions.</p></span></label>'
 '<label class="a-choice"><input type="radio" name="p"><span><b>Un professionnel</b><p>Vous partagez votre parcours bénévolement, lors de sessions organisées par la Fondation.</p></span></label>'
 '<label class="a-choice"><input type="radio" name="p"><span><b>Une entreprise <span style="font-size:12px;font-weight:700;color:#c9400c;margin-left:6px">Bientôt</span></b><p>Vous proposez des collaborateurs comme intervenants et suivez leur engagement.</p></span></label></div>'
 f'<div class="a-actions" style="margin-top:8px"><span></span><a href="{L("InscUniv1")}" class="a-btn a-btn--a">Continuer</a></div></div>')

# ---------- Université
NU = lambda i: f'Étape {i+1} sur 5 · environ 4 minutes en tout'
screen('InscUniv1','Université 1/5 : établissement','foule2','center 45%','Pour les universités','Vos étudiants méritent de rencontrer des parcours réels.','Inscrivez votre établissement. La Fondation s\'occupe de trouver les bons tisseurs de destin.',
 top('Inscription université','Changer de profil','InscChoix') + prog(SU,0,NU(0)) + head('Votre établissement','Ces informations nous aident à proposer des intervenants proches de vous.') +
 '<div class="a-form">' + f('Nom de l\'université', sel('Université Gaston Berger','Université Cheikh Anta Diop','Université Assane Seck','Université Alioune Diop','Université Iba Der Thiam'), 'Absent de la liste ? Écrivez à la Fondation.') +
 '<div class="a-row">' + f('UFR ou service', inp('UFR Sciences économiques et de gestion')) + f('Étudiants concernés', sel('500 à 2 000','Moins de 500','Plus de 2 000')) + '</div>' +
 f('Adresse du campus', inp('Route de Ngallèle, Saint-Louis'), 'Utilisée pour trouver les intervenants les plus proches.') + f'<div class="a-map">{mapsvg()}</div>' +
 actions(None,'InscUniv2','Continuer') + '</div>')

screen('InscUniv2','Université 2/5 : référent','mer1','center 55%','Pour les universités','Une personne, et tout devient simple.','Le référent reçoit les propositions de la Fondation, confirme les sessions et partage le lien avec les étudiants.',
 top('Inscription université','Enregistrer et finir plus tard','Connexion') + prog(SU,1,NU(1)) + head('Le référent de l\'université','C\'est avec cette personne que la Fondation échangera.') +
 '<div class="a-form"><div class="a-row">' + f('Prénom et nom', inp('Moussa Sarr')) + f('Fonction', inp('Responsable insertion professionnelle')) + '</div>' +
 '<div class="a-row">' + f('E-mail professionnel', inp('moussa.sarr@ugb.edu.sn','email'), 'Une adresse de l\'université accélère la validation.') + f('Téléphone', inp('+221 77 000 00 00','tel'), 'Visible par la Fondation seulement.') + '</div>' +
 f('Mot de passe', inp('motdepasse','password'), '10 caractères au moins.') +
 actions('InscUniv1','InscUniv3','Continuer') + '</div>')

screen('InscUniv3','Université 3/5 : justificatif','etu_homme','center 30%','Pour les universités','La confiance se tisse dès le premier jour.','Un document suffit pour que la Fondation confirme votre rôle au sein de l\'université.',
 top('Inscription université','Enregistrer et finir plus tard','Connexion') + prog(SU,2,NU(2)) + head('Votre justificatif','Une lettre de mission, une attestation ou une carte professionnelle.') +
 '<div class="a-form"><div class="a-depot"><span><b>Déposer un document</b><br><small style="color:var(--ink2)">PDF ou image, 10 Mo maximum</small></span><span class="a-btn" style="height:42px">Choisir un fichier</span></div>' +
 f'<div class="a-file">{ic(I["fichier"],18)}<b>attestation-referent.pdf</b><small style="color:var(--ink2)">320 Ko</small><a href="#" style="font-weight:700;border-bottom:1.5px solid currentColor">Retirer</a></div>' +
 '<div class="a-box"><b>La charte des universités partenaires</b><ul><li>La Fondation reste l\'intermédiaire avec les intervenants.</li><li>Vous partagez le lien de session avec les étudiants avant le jour J.</li><li>Vous faites émarger les étudiants présents.</li></ul></div>' +
 '<label class="a-check"><input type="checkbox" checked><span>J\'accepte la charte des universités partenaires.</span></label>' +
 actions('InscUniv2','InscUniv4','Envoyer mon inscription') + '</div>')

screen('InscUniv4','Université 4/5 : validation','mer2','center 60%','Merci','Votre université rejoint le tissage.','Pendant que nous vérifions votre profil, vous pouvez déjà préparer votre première demande.',
 top('Inscription université','Revenir au site','SiteAccueil') + prog(SU,3,NU(3)) + head('Merci, Moussa. Nous vérifions votre profil.','La Fondation vous répond sous 48 à 72 h, par e-mail.') +
 '<div class="a-form"><ol class="a-tl"><li data-e="fait"><b>Inscription reçue</b><small>Aujourd\'hui, 11 h 42</small></li><li data-e="cours"><b>Vérification par la Fondation</b><small>Sous 48 à 72 h. Un appel rapide est possible.</small></li><li data-e="avenir"><b>Compte activé</b><small>Vous recevez un e-mail et accédez à votre espace.</small></li></ol>' +
 '<div class="a-box" style="flex-direction:row;gap:12px">' + ic(I["info"],20) + '<p style="color:var(--ink2)">Vous connaissez un professionnel qui aimerait intervenir ? Vous pourrez le proposer depuis votre espace.</p></div>' +
 actions(None,'InscUniv5','Voir la suite (compte validé)','i') + '</div>')

screen('InscUniv5','Université 5/5 : premiers pas','foule1','center 40%','Bienvenue','Bienvenue, Moussa. Le premier fil est posé.','Votre espace est prêt. Trois gestes suffisent pour offrir une première rencontre à vos étudiants.',
 top('Compte activé','Passer et aller à l\'accueil','UnivAccueil') + prog(SU,4,'Dernière étape : vos premiers pas') + head('Par où commencer ?','Chaque action ouvre la bonne page de votre espace.') +
 '<div class="a-form"><div class="a-todo">' +
 f'<a href="{L("UnivDemande1")}"><i>{ic(I["demandes"],20)}</i><span><b>Faire une première demande</b><small>Un thème, une promotion, une date.</small></span><em>3 min</em></a>' +
 f'<a href="{L("ProposerIntervenant")}"><i>{ic(I["plus"],20)}</i><span><b>Proposer un intervenant de votre réseau</b><small>Un ancien, un partenaire, un enseignant vacataire.</small></span><em>2 min</em></a>' +
 f'<a href="{L("UnivCatalogue")}"><i>{ic(I["interv"],20)}</i><span><b>Découvrir les tisseurs de destin</b><small>Les profils validés, près de votre campus.</small></span><em>1 min</em></a>' +
 '</div>' + actions(None,'UnivAccueil','Accéder à mon espace') + '</div>')

# ---------- Intervenant
NI = lambda i: f'Étape {i+1} sur 5 · environ 6 minutes en tout'
screen('InscInt1','Intervenant 1/5 : compte','mer2','center 60%','Devenir tisseur de destin','Quelqu\'un vous a ouvert une porte. À votre tour.','Une heure de votre temps peut éclairer des années de parcours. Commençons par faire connaissance.',
 top('Candidature tisseur de destin','Changer de profil','InscChoix') + prog(SI,0,NI(0)) + head('Faisons connaissance','Vos coordonnées restent connues de la Fondation seule.') +
 '<div class="a-form"><div class="a-row">' + f('Prénom', inp('Baïla')) + f('Nom', inp('Diallo')) + '</div>' +
 '<div class="a-row">' + f('E-mail', inp('baila.diallo@mail.com','email')) + f('Téléphone', inp('+221 76 000 00 00','tel'), 'Jamais transmis aux étudiants.') + '</div>' +
 '<div class="a-row">' + f('Ville', inp('Dakar')) + f('Quartier', inp('Mermoz'), 'Pour vous proposer des sessions proches.') + '</div>' +
 f('Mot de passe', inp('motdepasse','password'), '10 caractères au moins.') +
 actions(None,'InscInt2','Continuer') + '</div>')

screen('InscInt2','Intervenant 2/5 : parcours','mer1','center 55%','Devenir tisseur de destin','Votre parcours, avec ses détours, est précieux.','Les étudiants ne cherchent pas un parcours parfait. Ils cherchent quelqu\'un qui leur ressemble.',
 top('Candidature tisseur de destin','Enregistrer et finir plus tard','Connexion') + prog(SI,1,NI(1)) + head('Votre parcours','Ce que vous faites, et ce que vous aimeriez transmettre.') +
 '<div class="a-form"><div style="display:flex;gap:18px;align-items:center"><label class="a-av">Ajouter une photo</label><div style="flex:1;display:flex;flex-direction:column;gap:14px">' +
 '<div class="a-row">' + f('Métier actuel', inp('Juriste en droit social')) + f('Années d\'expérience', sel('10 à 15 ans','Moins de 5 ans','5 à 10 ans','Plus de 15 ans')) + '</div>' + '<div class="a-row">' + f('Entreprise', inp('Cabinet [exemple]')) + f('Secteur d\'activité', sel('Juridique et conseil','Santé','Numérique','Industrie','Commerce','Administration','Arts et culture')) + '</div>' + '</div></div>' +
 '<div class="a-f"><span class="l">Thèmes que vous pouvez aborder</span><div class="a-chips">' + ''.join(f'<label><input type="checkbox"{" checked" if t in ("Droit","Insertion") else ""}>{t}</label>' for t in ["Santé","Numérique","Entrepreneuriat","Droit","Insertion","Finance","Arts et culture","Agriculture"]) + '</div></div>' +
 f('Pourquoi voulez-vous intervenir ?', '<textarea class="a-in">On m\'a aidé à trouver ma voie après un premier échec. Je veux rendre la pareille.</textarea>') +
 actions('InscInt1','InscInt3','Continuer') + '</div>')

screen('InscInt3','Intervenant 3/5 : engagement','etu_coach','center 30%','Devenir tisseur de destin','Un engagement simple, un cadre sûr.','La charte protège les étudiants et vous. La Fondation reste l\'intermédiaire, toujours.',
 top('Candidature tisseur de destin','Enregistrer et finir plus tard','Connexion') + prog(SI,2,NI(2)) + head('Votre engagement','Vous choisissez votre rythme. La Fondation s\'adapte.') +
 '<div class="a-form"><div class="a-f"><span class="l">Disponibilités habituelles</span><div class="a-chips">' + ''.join(f'<label><input type="checkbox"{" checked" if d in ("Mer","Sam") else ""}>{d}</label>' for d in ["Lun","Mar","Mer","Jeu","Ven","Sam"]) + '</div></div>' +
 '<div class="a-row">' + f('Sessions par trimestre', sel('1 à 2','3 à 4','Plus de 4')) + f('Distance maximale', sel('Dans ma ville','Jusqu\'à 50 km','Partout au Sénégal','En ligne seulement')) + '</div>' +
 '<div class="a-box"><b>La charte du tisseur en bref</b><ul><li>Je passe par la Fondation pour tout échange.</li><li>Je ne donne pas mes coordonnées aux étudiants.</li><li>Je respecte le programme convenu et j\'interviens bénévolement.</li></ul></div>' +
 '<label class="a-check"><input type="checkbox" checked><span>J\'accepte la charte du tisseur de destin.</span></label>' +
 actions('InscInt2','InscInt4','Envoyer ma candidature') + '</div>')

screen('InscInt4','Intervenant 4/5 : validation','mer3','center 60%','Merci','Merci, Baïla. Votre fil compte déjà.','La Fondation rencontre chaque tisseur avant sa première session. C\'est notre façon de prendre soin des étudiants.',
 top('Candidature tisseur de destin','Revenir au site','SiteAccueil') + prog(SI,3,NI(3)) + head('Votre candidature est entre de bonnes mains.','La Fondation vous répond sous 48 à 72 h et vous propose un court échange.') +
 '<div class="a-form"><ol class="a-tl"><li data-e="fait"><b>Candidature reçue</b><small>Aujourd\'hui, 11 h 42</small></li><li data-e="cours"><b>Échange avec la Fondation</b><small>15 minutes, par téléphone ou en visio.</small></li><li data-e="avenir"><b>Profil validé</b><small>Vous recevez vos premières propositions de sessions.</small></li></ol>' +
 '<div class="a-box" style="flex-direction:row;gap:12px">' + ic(I["cal"],20) + '<p style="color:var(--ink2)">Choisissez dès maintenant un créneau pour l\'échange : <b style="color:var(--ink)">mercredi 18 novembre, 10 h</b> est disponible.</p></div>' +
 actions(None,'InscInt5','Voir la suite (profil validé)','i') + '</div>')

screen('InscInt5','Intervenant 5/5 : premiers pas','baila','center 20%','Bienvenue','Bienvenue, Monsieur Diallo. Merci pour votre engagement.','Votre profil est validé. Des étudiants attendent déjà de vous entendre.',
 top('Profil validé','Passer et aller à l\'accueil','IntAccueil') + prog(SI,4,'Dernière étape : vos premiers pas') + head('Trois gestes pour bien démarrer','Chaque action ouvre la bonne page de votre espace.') +
 '<div class="a-form"><div class="a-todo">' +
 f'<a href="{L("IntProfil")}"><i>{ic(I["profil"],20)}</i><span><b>Compléter votre profil</b><small>Une photo et trois lignes sur votre parcours.</small></span><em>2 min</em></a>' +
 f'<a href="{L("IntProposition")}"><i>{ic(I["propo"],20)}</i><span><b>Répondre à votre première proposition</b><small>UCAD, droit du travail, 18 décembre.</small></span><em>1 min</em></a>' +
 f'<a href="{L("IntSessions")}"><i>{ic(I["dl"],20)}</i><span><b>Préparer un support pour les étudiants</b><small>Facultatif, partagé avant la session.</small></span><em>5 min</em></a>' +
 '</div>' + actions(None,'IntAccueil','Accéder à mon espace') + '</div>')

# ---------- Invitations (Fondation, bailleur)
screen('OnbFondation','Membre de la Fondation : accepter l\'invitation','mer1','center 55%','Rejoindre l\'équipe','Bienvenue dans l\'équipe qui tient le métier à tisser.','Samirath N. vous invite sur la plateforme de la Fondation M. Votre rôle détermine ce que vous voyez.',
 top('Invitation de la Fondation M','Besoin d\'aide ?','Connexion') +
 '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:24px;max-width:480px">' +
 head('Activer votre compte','Choisissez un mot de passe, et c\'est parti.') +
 '<div class="a-box" style="flex-direction:row;align-items:center;gap:14px"><span style="width:44px;height:44px;border-radius:50%;background:#fffdb4;display:grid;place-items:center;font-weight:800">PL</span><span><b>Pape Lo</b><br><small style="color:var(--ink2)">Rôle : relation avec les tisseurs. Valider les candidatures, suivre les intervenants.</small></span></div>' +
 '<div class="a-form" style="flex:none">' + f('Mot de passe', inp('motdepasse','password'), '10 caractères au moins.') + f('Confirmer le mot de passe', inp('motdepasse','password')) +
 '<label class="a-check"><input type="checkbox" checked><span>Je m\'engage à ne jamais partager les coordonnées des intervenants hors de la Fondation.</span></label>' +
 f'<a href="{L("Minimal")}" class="a-btn a-btn--a" style="margin-top:6px">Activer mon compte</a></div></div>')

screen('OnbBailleur','Bailleur : invitation et premier accès (bêta)','remise','center 40%','Bêta · partenaires financiers','Voyez ce que votre soutien fait naître.','Les bailleurs accèdent à la plateforme sur invitation de la Fondation, pour suivre l\'impact des programmes qu\'ils financent.',
 top('Invitation de la Fondation M','Besoin d\'aide ?','Connexion') +
 '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px;max-width:520px">' +
 head('Bienvenue sur votre espace','La Fondation M vous invite à suivre les programmes que vous financez.') +
 '<div class="a-form" style="flex:none"><div class="a-row">' + f('Organisation', inp('Fonds Teranga (exemple)')) + f('Votre nom', inp('Binta Sall')) + '</div>' + f('Choisissez un mot de passe', inp('motdepasse','password'), '10 caractères au moins.') +
 '<div class="a-f"><span class="l">Ce qui vous intéresse le plus</span><div class="a-chips"><label><input type="checkbox" checked>Les chiffres d\'impact</label><label><input type="checkbox" checked>Les rapports trimestriels</label><label><input type="checkbox">Les visites de terrain</label></div></div>' +
 f'<a href="{L("BailleurAccueil")}" class="a-btn a-btn--a" style="margin-top:6px">Accéder à mon espace</a></div></div>')

OUT = '/home/claude/canvas/project/'
for n,(t,h) in S.items():
    open(OUT+n,'w').write(h)
json.dump({n:t for n,(t,_) in S.items()}, open('/tmp/auth_boards.json','w'), ensure_ascii=False)
print(list(S))
