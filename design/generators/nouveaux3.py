import json
exec(open('/home/claude/gen/nouveaux.py').read().split('# =====================================================================')[0])
B = {}
FACE = {'Baïla Diallo':'97bb7ccab2c1e71a6949b7b5495a78ed','Mame Diarra Fall':'7c24f1dcb64ba6866017638a4be2e8b2','Khady Ba':'e7e7f83abd22270cfcb5cdd4e3dbfa3f','Rokhaya Gueye':'35651f900a5f0dfcc118619c90de518e','Ousmane Sy':'fa3b928274587f38266e69f3cf3f7716','Ibrahima Ndoye':'3c424ba9d89b4a664d19e3a215dc1a1e','Omar Fall':'f4d54b01682fe8c4703511561b079e3e'}
PH = {'mer1':'c1890c11b9af442a5ee04d02cc405413','mer2':'19c0df6b89b274acaed9e23796af8680','mer3':'58d0fc26ce2b0e413e430f0c64733a7a','foule1':'3a85e2f4977a8a8799dc366e806ce4fb','enfants':'9f4cd7d36d003dbecd7d50239128711d','remise':'7b63849c9864bc22c5533abe9eca1d46'}
def face(n, s=40, extra=''):
    return f'<img src="/_blob/{FACE[n]}" alt="{n}" style="width:{s}px;height:{s}px;border-radius:50%;object-fit:cover;object-position:center 20%;flex:none;{extra}">'
I['eleves'] = '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M17 11h5M19.5 8.5v5"/>'
I['alerte'] = '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>'
I['rapport'] = '<path d="M14 3H6v18h12V7zM14 3v4h4"/><path d="M9 17v-3M12 17v-6M15 17v-4"/>'
I['suivi'] = '<path d="M3 12h4l3-8 4 16 3-8h4"/>'
I['ecole'] = '<path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5"/>'
I['partage'] = '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'

MENUS['ecole'] = [('accueil','Accueil','EcoleAccueil'),('eleves','Mes élèves','EcoleEleves'),('recherche','Réserver','EcoleReserver'),('sessions','Rendez-vous','EcoleRendezVous',1),('suivi','Suivi des élèves','EcoleSuiviEleve'),('ecole','Profil de l\'école','EcoleActiv2')]
USERS['ecole'] = ('ML','Mme Lemare','Référente orientation')
NOTIF['ecole'] = ('NotifUniv', 2); ASK['ecole'] = 'AssistantUniv'; HOME['ecole'] = 'EcoleAccueil'
MENUS['fondation'] = [('accueil','Accueil','Minimal'),('demandes','Demandes','Demandes',7),('sessions','Agenda','Sessions'),('alerte','Alertes','Alertes',3),('interv','Intervenants','Intervenants',4),('univ','Établissements','Universites'),('eval','Évaluations','Evaluations'),('impact','Impact','Impact'),('rapport','Rapports','RapportGenerer'),('equipe','Équipe et rôles','Equipe'),('entreprise','Bailleurs','FondationBailleurs'),('admin','Administration','AdminUtilisateurs')]

def desk(name, title, page, role, active, main, h=900, css=''):
    inner = f'<div class="m" style="min-height:{h}px">\n{sidebar(role, active)}\n<main class="m-main">\n{topbar(role)}\n{main}\n</main>\n</div>'
    B[name] = (title, doc(title, inner, 1440, h, css), h, 1440, page)

COMMON = '''
.x-2{display:grid;grid-template-columns:1fr 360px;gap:24px;align-items:start}
.x-sec{background:#fff;border-radius:16px;padding:22px 24px;display:flex;flex-direction:column;gap:16px}
.x-sec h2{font:800 18px/24px "Schibsted Grotesk",sans-serif}
.x-r2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.x-r3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
.x-aside{display:flex;flex-direction:column;gap:16px}
.x-tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.x-tl li{position:relative;padding:0 0 18px 30px;font-size:14px}
.x-tl li::before{content:"";position:absolute;left:3px;top:4px;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid #c9bfd6}
.x-tl li::after{content:"";position:absolute;left:8px;top:20px;bottom:0;width:2px;background:var(--line)}
.x-tl li:last-child::after{display:none}
.x-tl li[data-e=fait]::before{background:var(--ink);border-color:var(--ink)}
.x-tl li[data-e=cours]::before{background:var(--accent);border-color:var(--accent)}
.x-tl small{display:block;color:var(--ink2);font-size:12px}
.x-chip{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;background:var(--tint);font-size:12px;font-weight:700}
.x-chip--a{background:#fbe9e1;color:var(--accent)}
.x-chip--ok{background:#e9f4ea;color:#2e7d32}
.x-who{display:flex;align-items:center;gap:12px}
.x-who b{display:block}
.x-who small{display:block;color:var(--ink2);font-size:12px}
'''

# =====================================================================
# FONDATION 1 : inviter un établissement + validations
desk('InviterEcole','Fondation : inviter un établissement','fondation','fondation','Établissements',
 head('Agrandir le tissage','Inviter un établissement','La Fondation invite le référent. Il active son compte, complète le profil de l\'école, puis la Fondation valide.', a('Annuler','Universites') + a('Envoyer l\'invitation','AdminValidations','accent','envoyer')) +
 f'''<div class="x-2"><div style="display:flex;flex-direction:column;gap:18px">
<section class="x-sec"><h2>L'établissement</h2><div class="x-r2">{champ("Nom", inp("Lycée [exemple], Dakar"))}{champ("Type", sel("Lycée","Collège","Université","École primaire","Institut de formation"))}</div><div class="x-r2">{champ("Ville", inp("Dakar"))}{champ("Adresse", inp("[Adresse], Dakar"), "Sert à proposer les intervenants les plus proches.")}</div></section>
<section class="x-sec"><h2>Le référent</h2><div class="x-r2">{champ("Civilité et nom", inp("Mme Lemare"))}{champ("Fonction", inp("Référente orientation"))}</div><div class="x-r2">{champ("E-mail", inp("referente@lycee-exemple.sn","email"))}{champ("Téléphone", inp("+221 77 000 00 00","tel"))}</div>
{champ("Message d'accompagnement", '<textarea class="m-in">Bonjour Madame Lemare, nous serions heureux d\'accueillir vos élèves dans le programme Les tisseurs de destin. Ce lien vous permet d\'activer votre compte en quelques minutes.</textarea>')}</section></div>
<aside class="x-aside"><div class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">Les étapes</p><ol class="x-tl"><li data-e="cours"><b>La Fondation invite</b><small>Un lien valable 7 jours</small></li><li><b>Le référent active son compte</b><small>Mot de passe, puis profil de l'école</small></li><li><b>La Fondation valide</b><small>Dans l'onglet Validations</small></li><li><b>L'école est active</b><small>Elle peut enregistrer ses élèves et réserver</small></li></ol></div>
<div class="m-card"><p class="m-lab" style="margin-bottom:8px">Invitations en cours</p><div class="m-ligne"><p class="m-n">Lycée [exemple]</p><p class="m-s m-alerte">Profil à valider</p></div><div class="m-ligne"><p class="m-n">Collège [exemple]</p><p class="m-s m-doux">Lien envoyé, J-5</p></div></div></aside></div>''',
 h=980, css=COMMON)

VCSS = COMMON + '''
.v-it{display:grid;grid-template-columns:48px 1fr 220px auto;gap:16px;align-items:center;background:#fff;border-radius:16px;padding:16px 20px}
.v-ic{width:48px;height:48px;border-radius:14px;background:var(--tint);display:grid;place-items:center}
.v-chk{display:flex;flex-direction:column;gap:4px;font-size:12px}
.v-chk span{display:flex;align-items:center;gap:6px}
.v-chk .ok{color:#2e7d32}.v-chk .no{color:var(--ink2)}
'''
tabsA = lambda cur: '<div class="m-tabs" role="tablist">' + ''.join(f'<a href="{L(h)}" style="display:inline-flex"><button role="tab" aria-selected="{"true" if t==cur else "false"}">{t}{(" <i>"+c+"</i>") if c else ""}</button></a>' for t,h,c in [("Utilisateurs","AdminUtilisateurs",""),("Validations","AdminValidations","4"),("Paramètres","AdminParametres",""),("Journal d'activité","AdminParametres","")]) + '</div>'
def vit(icon_or_face, t, sub, checks, btns):
    ic_ = icon_or_face if icon_or_face.startswith('<img') else f'<span class="v-ic">{ic(I[icon_or_face],22)}</span>'
    ch = ''.join(f'<span class="{"ok" if ok else "no"}">{ic(I["check"] if ok else "horloge",13) if False else ""}{"✓" if ok else "○"} {c}</span>' for c,ok in checks)
    return f'<div class="v-it">{ic_}<div class="x-who"><span><b>{t}</b><small>{sub}</small></span></div><div class="v-chk">{ch}</div><div class="m-btns">{btns}</div></div>'
desk('AdminValidations','Fondation : administration, validations','fondation','fondation','Administration',
 head('Les coulisses de la plateforme','Administration','Chaque établissement et chaque intervenant est vérifié avant d\'être actif.', a('Inviter un établissement','InviterEcole','accent','plus')) + tabsA('Validations') +
 '<div class="m-pills"><button aria-pressed="true">Tout</button><button>Établissements</button><button>Intervenants</button></div>' +
 vit('ecole','Lycée [exemple], Dakar','Mme Lemare, référente orientation · profil complété hier',[('Compte activé',True),('Profil de l\'école complet',True),('Rôle du référent vérifié',False)], a('Voir le profil','EcoleActiv2',small=True)+a('Valider l\'établissement','AdminValidations','accent',True)) +
 vit(face('Khady Ba',48),'Khady Ba','Pharmacienne d\'officine · candidature · secteur santé',[('Métier et entreprise vérifiés',True),('Entretien avec la Fondation',False),('Charte signée',False)], a('Ouvrir la fiche','IntervenantFiche',small=True)+a('Valider','AdminValidations','accent',True)) +
 vit('interv','Dr Aminata Sow','Médecin généraliste · proposée par l\'UGB · secteur santé',[('Métier et entreprise vérifiés',True),('Entretien avec la Fondation',True),('Charte signée',True)], a('Ouvrir la fiche','IntervenantFiche',small=True)+a('Activer le profil','AdminValidations','accent',True)) +
 vit('univ','Université Iba Der Thiam','Ibou Thiam, référent · inscription à son initiative',[('Compte activé',True),('Profil complet',False),('Justificatif reçu',True)], a('Relancer','AdminValidations',small=True)+a('Voir le dossier','AdminValidations',small=True)),
 h=900, css=VCSS)

# =====================================================================
# FONDATION 3 : alertes de supervision
ALCSS = COMMON + '''
.al-it{display:grid;grid-template-columns:44px 1fr auto;gap:16px;align-items:center;background:#fff;border-radius:16px;padding:16px 20px;border-left:4px solid var(--accent)}
.al-it.lv-m{border-left-color:#e0a100}
.al-it.lv-l{border-left-color:#bcacce}
.al-ic{width:44px;height:44px;border-radius:12px;background:#fbe9e1;color:var(--accent);display:grid;place-items:center}
.al-it.lv-m .al-ic{background:#fff7c2;color:#a58a00}
.al-it.lv-l .al-ic{background:var(--tint);color:var(--ink)}
.al-it p{font-size:14px;line-height:21px}
.al-it small{display:block;color:var(--ink2);font-size:12px;margin-top:2px}
'''
def al(level, icon, txt, sub, btns):
    return f'<div class="al-it {level}"><span class="al-ic">{ic(I[icon],20)}</span><div><p>{txt}</p><small>{sub}</small></div><div class="m-btns">{btns}</div></div>'
desk('Alertes','Fondation : alertes de supervision','fondation','fondation','Alertes',
 head('Veiller sur chaque rencontre','Ce qui demande votre attention','Annulations tardives, absences et créneaux sans intervenant. Chaque alerte propose une action.', a('Voir l\'agenda','Sessions')) +
 '<div class="m-kpis"><div class="m-card m-kpi2"><p class="m-lab">Annulations tardives</p><p class="m-big" style="color:var(--accent)">1</p><p class="m-evol">Moins de 48 h avant</p></div><div class="m-card m-kpi2"><p class="m-lab">Absences</p><p class="m-big">1</p><p class="m-evol">Intervenant non présent</p></div><div class="m-card m-kpi2"><p class="m-lab">Créneaux orphelins</p><p class="m-big">1</p><p class="m-evol">Réservés sans intervenant</p></div><div class="m-card m-kpi2"><p class="m-lab">Résolues ce mois</p><p class="m-big">9</p><p class="m-evol">Délai moyen 6 h</p></div></div>'
 '<div class="m-pills"><button aria-pressed="true">Ouvertes</button><button>Résolues</button><button>Annulations</button><button>Absences</button><button>Créneaux orphelins</button></div>' +
 al('', 'alerte', '<b>Annulation tardive</b> : Mame Diarra Fall annule la rencontre « Métiers de la santé » du vendredi 4 décembre à l\'UGB. Motif : urgence à la maternité.', 'Il y a 35 min · 150 étudiants inscrits · 29 h avant la session', a('Réaffecter','DemandeProposer','accent',True)+a('Prévenir l\'université','NotifFondation',small=True)) +
 al('lv-m', 'horloge', '<b>Créneau orphelin</b> : le Lycée [exemple] a réservé mardi 8 décembre, 10 h, « Métiers du numérique ». L\'intervenant s\'est retiré.', 'Depuis 2 jours · 24 élèves assignés', a('Réaffecter','DemandeProposer','accent',True)+a('Relancer Ibrahima Ndoye','NotifFondation',small=True)) +
 al('lv-l', 'groupe', '<b>Absence</b> : Ousmane Sy n\'a pas émargé à la session « Atelier CV » de l\'UASZ, lundi 30 novembre.', 'Session tenue par le référent · à vérifier avec l\'intervenant', a('Relancer','NotifFondation','plein',True)+a('Clore','Alertes',small=True)) +
 al('lv-l', 'eleves', '<b>Élèves absents</b> : 6 élèves assignés n\'ont pas émargé au rendez-vous de Rokhaya Gueye, Lycée [exemple].', 'Hier · l\'école est prévenue', a('Voir le suivi','EcoleSuiviEleve',small=True)),
 h=900, css=ALCSS)

# =====================================================================
# FONDATION 5 : générer et publier un rapport
RCSS = COMMON + '''
.rp-prev{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px rgba(35,0,63,.12)}
.rp-cov{height:170px;background:#23003f center/cover;position:relative;color:#fff;padding:20px;display:flex;flex-direction:column;justify-content:flex-end}
.rp-cov::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,0,36,.2),rgba(20,0,36,.85))}
.rp-cov>*{position:relative}
.rp-cov b{font:800 22px/26px "Schibsted Grotesk",sans-serif}
.rp-body{padding:18px 20px;display:flex;flex-direction:column;gap:12px;font-size:13px}
.rp-k{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.rp-k div{background:#f7f5f2;border-radius:10px;padding:10px}
.rp-k b{display:block;font:800 20px/22px "Schibsted Grotesk",sans-serif}
'''
desk('RapportGenerer','Fondation : générer et publier un rapport','fondation','fondation','Rapports',
 head('Rendre compte','Générer un rapport d\'impact','Choisissez une période et un programme. Le rapport se publie dans l\'espace du donateur, qui est prévenu.', a('Télécharger en PDF','RapportGenerer',icon='dl') + a('Publier dans l\'espace donateur','BailleurRapports','accent','envoyer')) +
 f'''<div class="x-2" style="grid-template-columns:1fr 420px"><div style="display:flex;flex-direction:column;gap:18px">
<section class="x-sec"><h2>Le périmètre</h2><div class="x-r3">{champ("Période", sel("Trimestre 4, 2026","Trimestre 3, 2026","Année 2026","Personnalisée"))}{champ("Programme", sel("Santé et orientation","Numérique pour tous","Tous les programmes"))}{champ("Donateur", sel("Fonds Teranga (exemple)","Tous"))}</div></section>
<section class="x-sec"><h2>Ce que contient le rapport</h2>
<label class="m-check"><input type="checkbox" checked><span>Les chiffres clés : jeunes, présence, heures, satisfaction</span></label>
<label class="m-check"><input type="checkbox" checked><span>La répartition par établissement et par secteur</span></label>
<label class="m-check"><input type="checkbox" checked><span>Trois visages : un intervenant, un établissement, une parole d'élève anonyme</span></label>
<label class="m-check"><input type="checkbox" checked><span>Les photos des rencontres</span></label>
<label class="m-check"><input type="checkbox"><span>Le détail session par session</span></label></section>
<section class="x-sec"><h2>Le mot de la Fondation</h2><textarea class="m-in" style="min-height:110px">Ce trimestre, 640 jeunes ont rencontré un professionnel grâce à votre soutien. Derrière chaque chiffre, une question posée et une porte qui s'entrouvre. Merci de tisser avec nous.</textarea></section>
<div class="m-card"><p class="m-lab" style="margin-bottom:8px">Rapports déjà publiés</p><div class="m-ligne"><p class="m-n">Trimestre 3, 2026</p><p class="m-t">Santé et orientation</p><p class="m-s m-ok">Publié le 10 oct.</p></div><div class="m-ligne"><p class="m-n">Bilan 2025</p><p class="m-t">Insertion</p><p class="m-s m-ok">Publié le 15 janv.</p></div></div></div>
<aside class="x-aside"><p class="m-lab">Aperçu</p><div class="rp-prev"><div class="rp-cov" style="background-image:url(/_blob/{PH["mer3"]});background-position:center 60%"><small style="color:#fffdb4;font-weight:700">Fondation M · Trimestre 4, 2026</small><b>Santé et orientation : ce que votre soutien a fait naître</b></div>
<div class="rp-body"><div class="rp-k"><div><b>640</b>jeunes</div><div><b>88 %</b>présence</div><div><b>4,6</b>sur 5</div></div>
<div class="x-who">{face("Mame Diarra Fall",36)}<span><b>Mame Diarra Fall</b><small>Sage-femme, 3 rencontres</small></span></div>
<p style="color:var(--ink2)">« Je suis venue parler de mon métier. Je suis repartie avec l'envie d'en faire plus. »</p>
<p class="m-note">12 pages · prêt à publier</p></div></div></aside></div>''',
 h=1100, css=RCSS)

# =====================================================================
# ÉCOLE : activation (2 écrans, format inscription)
_keep=(head,inp,sel,B)
exec(open('/home/claude/gen/auth2.py').read().split("S = {}")[0].replace("from base import ic, I, STAR, doc","pass"))
ahead,ainp,asel=head,inp,sel
S = {}
SE = ["Mot de passe","Profil de l'école","Validation"]
screen('EcoleActiv1','École : activer son compte 1/3','enfants','center','Invitation de la Fondation M','Bienvenue, Madame Lemare. Vos élèves vont rencontrer des parcours réels.','La Fondation M vous a invitée à rejoindre Les tisseurs de destin. Trois minutes suffisent pour activer votre compte.',
 top('Invitation reçue le 12 novembre','Besoin d\'aide ?','Connexion') + prog(SE,0,'Étape 1 sur 3') + head('Choisissez votre mot de passe','Votre adresse est déjà renseignée par la Fondation.') +
 '<div class="a-form">' + f('Adresse e-mail', inp('referente@lycee-exemple.sn','email'), 'Invitation envoyée par Awa Diop, coordination.') + f('Mot de passe', inp('motdepasse','password'), '10 caractères au moins.') + f('Confirmer le mot de passe', inp('motdepasse','password')) +
 '<label class="a-check"><input type="checkbox" checked><span>J\'accepte la charte des établissements partenaires.</span></label>' + actions(None,'EcoleActiv2','Continuer') + '</div>')
screen('EcoleActiv2','École : activer son compte 2/3, profil de l\'école','mer1','center 55%','Invitation de la Fondation M','Parlez-nous de votre établissement.','Le niveau et les filières nous aident à proposer les bons tisseurs de destin à vos élèves.',
 top('Activation du compte','Enregistrer et finir plus tard','Connexion') + prog(SE,1,'Étape 2 sur 3') + head('Le profil de votre école','Vous pourrez le modifier à tout moment.') +
 '<div class="a-form"><div class="a-row">' + f('Établissement', inp('Lycée [exemple]')) + f('Ville', inp('Dakar')) + '</div>' +
 '<div class="a-f"><span class="l">Niveaux accueillis</span><div class="a-chips">' + ''.join(f'<label><input type="checkbox"{" checked" if n in ("Seconde","Première","Terminale") else ""}>{n}</label>' for n in ["Collège","Seconde","Première","Terminale","Post-bac"]) + '</div></div>' +
 '<div class="a-f"><span class="l">Filières</span><div class="a-chips">' + ''.join(f'<label><input type="checkbox"{" checked" if n in ("Scientifique","Littéraire","Technique") else ""}>{n}</label>' for n in ["Scientifique","Littéraire","Économique","Technique","Professionnelle"]) + '</div></div>' +
 '<div class="a-row">' + f('Contact de l\'école', inp('+221 33 000 00 00','tel')) + f('Effectif concerné', sel('200 à 500 élèves','Moins de 200','Plus de 500')) + '</div>' +
 actions('EcoleActiv1','EcoleActiv3','Envoyer à la Fondation') + '</div>')
screen('EcoleActiv3','École : activer son compte 3/3, validation','foule1','center 40%','Merci','Votre établissement rejoint le tissage.','La Fondation vérifie votre profil. En attendant, vous pouvez déjà enregistrer vos élèves.',
 top('Activation du compte','Revenir au site','SiteAccueil') + prog(SE,2,'Étape 3 sur 3') + head('Merci, Madame Lemare.','La Fondation valide votre établissement sous 48 h. Vous recevez un e-mail dès que c\'est fait.') +
 '<div class="a-form"><ol class="a-tl"><li data-e="fait"><b>Compte activé</b><small>Aujourd\'hui, 9 h 12</small></li><li data-e="fait"><b>Profil de l\'école envoyé</b><small>Aujourd\'hui, 9 h 15</small></li><li data-e="cours"><b>Validation par la Fondation</b><small>Sous 48 h</small></li><li data-e="avenir"><b>École active</b><small>Vous pouvez réserver des rendez-vous</small></li></ol>' +
 actions(None,'EcoleEleves','Enregistrer mes élèves dès maintenant') + '</div>')
head,inp,sel,B=_keep
for n,(t,h) in S.items():
    B[n[:-8]] = (t, h, 900, 1440, 'ecole')

# =====================================================================
# ÉCOLE : accueil avec spotlight et fil d'activité
EACSS = COMMON + '''
.ea-top{display:grid;grid-template-columns:1.25fr 1fr;gap:20px}
.ea-spot{position:relative;border-radius:22px;overflow:hidden;background:#23003f;color:#fff;display:grid;grid-template-columns:260px 1fr;min-height:330px}
.ea-spot img{width:100%;height:100%;object-fit:cover;object-position:center 20%}
.ea-spot>div{padding:26px 28px;display:flex;flex-direction:column;gap:12px}
.ea-spot small{color:#fffdb4;font-weight:700}
.ea-spot h2{font:800 26px/30px "Schibsted Grotesk",sans-serif;margin:0}
.ea-spot blockquote{margin:0;font:700 17px/25px "Schibsted Grotesk",sans-serif;color:#f1ecf6}
.ea-spot .row{display:flex;gap:22px;font-size:13px;color:#ddd4e8}
.ea-spot .row b{display:block;font:800 22px/24px "Schibsted Grotesk",sans-serif;color:#fff}
.ea-feed{background:#fff;border-radius:22px;padding:20px 22px;display:flex;flex-direction:column}
.ea-f{display:grid;grid-template-columns:40px 1fr;gap:12px;padding:12px 0;border-top:1px solid var(--line);font-size:14px;line-height:20px}
.ea-f:first-of-type{border-top:0}
.ea-f small{display:block;color:var(--ink2);font-size:12px}
.ea-ini{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;background:#fffdb4}
.ea-faces{background:#fff;border-radius:22px;padding:20px 22px;display:flex;flex-direction:column;gap:14px}
.ea-row{display:grid;grid-template-columns:repeat(7,1fr);gap:14px}
.ea-p{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;font-size:12px;color:var(--ink2)}
.ea-p img{width:78px;height:78px;border-radius:50%;object-fit:cover;object-position:center 20%;border:3px solid #fff;box-shadow:0 0 0 2px var(--line)}
.ea-p b{color:var(--ink);font-size:13px}
.ea-p i{font-style:normal;font-weight:700;color:#2e7d32;font-size:11px}
.ea-k{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.ea-k div{background:#fff;border-radius:16px;padding:14px 16px}
.ea-k b{display:block;font:800 26px/30px "Schibsted Grotesk",sans-serif}
.ea-k span{font-size:12px;color:var(--ink2)}
'''
feed = [
 (face('Baïla Diallo',40),'<b>Baïla Diallo</b> a confirmé le rendez-vous du jeudi 3 décembre avec la 1re S2.','Il y a 20 min'),
 ('<span class="ea-ini">AN</span>','<b>Awa, Terminale L</b> a préparé ses deux questions pour Rokhaya Gueye.','Il y a 1 h · élève'),
 (face('Khady Ba',40),'<b>Khady Ba</b> a déposé un support : « Les études de pharmacie, pas à pas ».','Il y a 3 h'),
 (face('Rokhaya Gueye',40),'<b>Rokhaya Gueye</b> a reçu 4,9 sur 5 de vos élèves. « Elle nous a parlé comme à des adultes. »','Hier'),
 (face('Ibrahima Ndoye',40),'<b>Ibrahima Ndoye</b> rejoint les tisseurs : développeur et fondateur d\'une jeune pousse.','Hier · nouveau'),
]
fd = ''.join(f'<div class="ea-f">{f_}<p>{t}<small>{w}</small></p></div>' for f_,t,w in feed)
near = [('Mame Diarra Fall','Sage-femme','Libre mar.'),('Baïla Diallo','Juriste','Libre jeu.'),('Rokhaya Gueye','DRH','Libre ven.'),('Khady Ba','Pharmacienne','Visio'),('Ousmane Sy','Pharmacien','Libre lun.'),('Ibrahima Ndoye','Développeur','Visio'),('Omar Fall','Photographe','Libre mer.')]
nr = ''.join(f'<a href="{L("EcoleReserver")}" class="ea-p">{face(n,78).replace("width:78px;height:78px;border-radius:50%;","width:78px;height:78px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #e3dcea;")}<b>{n.split()[0]} {n.split()[-1]}</b><span>{m}</span><i>{d}</i></a>' for n,m,d in near)
desk('EcoleAccueil','École : accueil de la référente','ecole','ecole','Accueil',
 head('Bienvenue','Bonjour Madame Lemare, merci d\'ouvrir des portes à vos élèves','Lycée [exemple], Dakar. Ce mois-ci, 86 de vos élèves ont rencontré un professionnel.', a('Enregistrer des élèves','EcoleEleves') + a('Réserver un rendez-vous','EcoleReserver','accent','plus')) +
 f'''<div class="ea-top"><div class="ea-spot"><img src="/_blob/{FACE["Mame Diarra Fall"]}" alt="Mame Diarra Fall"><div><small>Le tisseur du mois</small><h2>Mame Diarra Fall, sage-femme à Rao</h2><blockquote>« Une élève m'a écrit qu'elle avait choisi la filière santé après notre rencontre. C'est pour ça que je reviens. »</blockquote>
<div class="row"><span><b>3</b>rencontres chez vous</span><span><b>96</b>élèves</span><span><b>4,9</b>sur 5</span></div><a href="{L("EcoleReserver")}" class="m-btn" style="align-self:flex-start;margin-top:auto">Réserver une rencontre avec elle</a></div></div>
<div class="ea-feed"><div class="m-hd"><p class="m-lab">Ce qui se passe en ce moment</p><a href="{L("NotifUniv")}" class="m-btn m-btn--petit">Tout voir</a></div>{fd}</div></div>
<div class="ea-faces"><div class="m-hd"><p class="m-lab">Les tisseurs de destin près de votre école</p><a href="{L("EcoleReserver")}" class="m-btn m-btn--petit">Voir tous les profils</a></div><div class="ea-row">{nr}</div></div>
<div class="ea-k"><div><b>212</b><span>élèves accompagnés cette année</span></div><div><b>14</b><span>rendez-vous ce trimestre</span></div><div><b>91 %</b><span>de présence réelle</span></div><div><b>4,7</b><span>sur 5, la note de vos élèves</span></div></div>''',
 h=1080, css=EACSS)

# =====================================================================
# ÉCOLE : élèves (liste + ajout manuel) et import CSV
ELCSS = COMMON + '''
.el-wrap{display:grid;grid-template-columns:1fr 340px;gap:20px;align-items:start}
.el-ini{width:32px;height:32px;border-radius:50%;background:var(--tint);display:grid;place-items:center;font-size:11px;font-weight:700;flex:none}
.el-dr{background:#fff;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:12px;box-shadow:0 8px 28px rgba(35,0,63,.12)}
.el-dr .m-in{height:40px;font-size:13px}
'''
els = [('AN','Awa Ndiaye','Terminale L','Droit','Parent','2','100 %'),('MF','Moussa Faye','1re S2','Médecine','Élève','1','100 %'),('SD','Seynabou Diouf','Terminale S1','Ingénierie','Parent','3','67 %'),('IB','Ibrahima Ba','2nde C','Numérique','Parent','0','Aucun'),('FG','Fatou Guèye','1re S2','Pharmacie','Parent','2','100 %'),('OS','Omar Sow','Terminale G','Gestion','Élève','1','100 %'),('KD','Khadija Diallo','Terminale L','Journalisme','Parent','1','0 %')]
rows = ''.join(f'<tr><td><span class="m-who"><span class="el-ini">{i}</span><span>{n}</span></span></td><td>{c}</td><td>{fv}</td><td>{ct}</td><td>{r}</td><td>{p}</td><td>{a("Suivi","EcoleSuiviEleve",small=True)}</td></tr>' for i,n,c,fv,ct,r,p in els)
desk('EcoleEleves','École : mes élèves','ecole','ecole','Mes élèves',
 head('Vos élèves','Chaque élève a un fil à tirer','212 élèves enregistrés. Les coordonnées restent visibles par votre école et la Fondation seulement.', a('Importer un fichier CSV','EcoleImport',icon='upload') + a('Ajouter un élève','EcoleEleves','accent','plus')) +
 f'''<div class="el-wrap"><div class="m-card"><div class="m-toolbar" style="margin-bottom:12px"><label class="m-search">{ic(I["recherche"],16)}<input placeholder="Nom, classe, filière visée"></label><div class="m-pills"><button aria-pressed="true">Toutes les classes</button><button>2nde</button><button>1re</button><button>Terminale</button></div></div>
<div class="m-table-wrap"><table class="m-table"><thead><tr><th>Élève</th><th>Classe</th><th>Filière visée</th><th>Contact</th><th>Rendez-vous</th><th>Présence</th><th></th></tr></thead><tbody>{rows}</tbody></table></div>
<div class="m-pag"><span>7 sur 212</span><div><button class="m-btn m-btn--petit">Précédent</button><button class="m-btn m-btn--petit">Suivant</button></div></div></div>
<aside class="el-dr"><p class="m-lab">Ajouter un élève</p><div class="x-r2">{champ("Prénom", inp("Mariama"))}{champ("Nom", inp("Sall"))}</div><div class="x-r2">{champ("Classe", sel("Terminale L","1re S2","2nde C"))}{champ("Filière visée", inp("Architecture"))}</div>
{champ("Téléphone", inp("+221 77 000 00 00","tel"))}<div class="m-pills"><button aria-pressed="true">Parent</button><button>Élève</button></div>
<label class="m-check" style="border:0;min-height:0"><input type="checkbox" checked><span style="font-weight:500;font-size:13px">Les parents ont donné leur accord (élève mineur).</span></label>
<a href="{L("EcoleEleves")}" class="m-btn m-btn--plein" style="justify-content:center">Ajouter l'élève</a></aside></div>''',
 h=900, css=ELCSS)

IMCSS = COMMON + '''
.im-drop{border:2px dashed #c9bfd6;border-radius:16px;padding:20px;display:flex;align-items:center;gap:16px;background:#fff}
.im-map td select{height:34px;font-size:12px;padding:0 8px}
.im-ok{color:#2e7d32;font-weight:700}
.im-err{color:var(--accent);font-weight:700}
'''
prev = [('Awa','Ndiaye','Terminale L','Droit','77 123 45 67','ok'),('Moussa','Faye','1re S2','Médecine','76 234 56 78','ok'),('Seynabou','Diouf','Terminale S1','Ingénierie','70 345 67 89','ok'),('Ibrahima','Ba','2nde C','','','err'),('Fatou','Guèye','1re S2','Pharmacie','77 456 78 90','ok')]
prow = ''.join(f'<tr><td>{a1}</td><td>{b1}</td><td>{c1}</td><td>{d1 or "<span class=im-err>manquant</span>"}</td><td>{e1 or "<span class=im-err>manquant</span>"}</td><td>{"<span class=im-ok>Prêt</span>" if s1=="ok" else "<span class=im-err>À compléter</span>"}</td></tr>' for a1,b1,c1,d1,e1,s1 in prev)
desk('EcoleImport','École : importer des élèves (CSV)','ecole','ecole','Mes élèves',
 head('Vos élèves','Importer une liste d\'élèves','Un fichier CSV ou Excel exporté de votre logiciel de vie scolaire. Vous vérifiez avant d\'importer.', a('Télécharger le modèle CSV','EcoleImport',icon='dl') + a('Importer 211 élèves','EcoleEleves','accent')) +
 f'''<div class="im-drop">{ic(I["fichier"],28)}<div style="flex:1"><b>eleves-terminale-2026.csv</b><p class="m-note">212 lignes · 6 colonnes détectées</p></div><a href="{L("EcoleImport")}" class="m-btn">Changer de fichier</a></div>
<div class="x-2" style="grid-template-columns:1fr 340px"><div class="m-card"><p class="m-lab" style="margin-bottom:10px">Aperçu des 5 premières lignes</p><div class="m-table-wrap"><table class="m-table im-map"><thead><tr><th>Prénom</th><th>Nom</th><th>Classe</th><th>Filière visée</th><th>Tél. parent ou élève</th><th>État</th></tr></thead><tbody>{prow}</tbody></table></div></div>
<aside class="m-card" style="display:flex;flex-direction:column;gap:10px"><p class="m-lab">Résultat</p><div class="m-ligne"><p class="m-n">Prêts à importer</p><p class="m-s m-ok">211</p></div><div class="m-ligne"><p class="m-n">À compléter</p><p class="m-s m-alerte">1</p></div><div class="m-ligne"><p class="m-n">Doublons ignorés</p><p class="m-s m-doux">0</p></div>
<label class="m-check" style="border:0"><input type="checkbox" checked><span style="font-weight:500;font-size:13px">J'atteste que les parents des élèves mineurs ont été informés et ont donné leur accord.</span></label></aside></div>''',
 h=900, css=IMCSS)

# =====================================================================
# ÉCOLE : réserver (recherche + créneaux) puis confirmer
RSCSS = COMMON + '''
.rs-f{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:12px;background:#fff;border-radius:16px;padding:16px}
.rs-list{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.rs-c{background:#fff;border-radius:18px;padding:18px;display:grid;grid-template-columns:84px 1fr;gap:16px;border:1.5px solid transparent}
.rs-c[aria-current]{border-color:var(--ink)}
.rs-c img{width:84px;height:84px;border-radius:16px;object-fit:cover;object-position:center 20%}
.rs-c b{font-size:16px}
.rs-c small{display:block;color:var(--ink2);font-size:13px}
.rs-slots{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.rs-slots a{height:32px;padding:0 12px;border-radius:10px;border:1px solid #d6cfe0;display:inline-flex;align-items:center;font-size:12px;font-weight:700}
.rs-slots a.on{background:var(--ink);border-color:var(--ink);color:#fff}
'''
cards = [('Mame Diarra Fall','Sage-femme, Rao','Santé · présentiel ou visio',['Mar 8 déc. 10 h','Mar 8 déc. 14 h','Jeu 10 déc. 9 h'],False),
         ('Baïla Diallo','Juriste en droit social, Saint-Louis','Juridique · présentiel',['Jeu 3 déc. 10 h','Sam 5 déc. 9 h'],True),
         ('Ibrahima Ndoye','Développeur, fondateur de jeune pousse','Numérique · visio',['Mer 9 déc. 16 h','Ven 11 déc. 15 h','Lun 14 déc. 10 h'],False),
         ('Rokhaya Gueye','Directrice des ressources humaines','Insertion · présentiel',['Ven 4 déc. 11 h','Ven 11 déc. 11 h'],False)]
cs = ''.join(f'<div class="rs-c"{" aria-current=true" if cur else ""}>{face(n,84).replace("border-radius:50%","border-radius:16px")}<div><b>{n}</b><small>{m}</small><small>{t}</small><div class="rs-slots">' + ''.join(f'<a href="{L("EcoleReserver2")}" class="{"on" if cur and i==0 else ""}">{s}</a>' for i,s in enumerate(sl)) + '</div></div></div>' for n,m,t,sl,cur in cards)
desk('EcoleReserver','École : réserver un rendez-vous','ecole','ecole','Réserver',
 head('Ouvrir une porte','Trouver le bon tisseur pour vos élèves','Cherchez par métier, secteur ou format, puis choisissez un créneau. La Fondation garde un œil sur chaque rendez-vous.') +
 f'''<div class="rs-f">{champ("Métier", inp("Juriste, sage-femme, développeur…"))}{champ("Secteur", sel("Tous les secteurs","Santé","Juridique","Numérique","Insertion","Arts et culture"))}{champ("Format", sel("Présentiel ou visio","Présentiel","Visio"))}{champ("Période", sel("Les 3 prochaines semaines","Ce mois-ci","Le trimestre"))}</div>
<p class="m-note">12 tisseurs disponibles. Les créneaux affichés sont ceux que les intervenants ont ouverts.</p><div class="rs-list">{cs}</div>''',
 h=900, css=RSCSS)

desk('EcoleReserver2','École : choisir les élèves et confirmer','ecole','ecole','Réserver',
 head('Ouvrir une porte','Confirmer le rendez-vous avec Baïla Diallo','Jeudi 3 décembre, 10 h à 11 h 30, au lycée. Choisissez les élèves ou un groupe.', a('Changer de créneau','EcoleReserver') + a('Confirmer la réservation','EcoleRendezVous','accent','check')) +
 f'''<div class="x-2"><div style="display:flex;flex-direction:column;gap:18px">
<section class="x-sec"><h2>Qui participe ?</h2><div class="m-pills"><button>Un élève</button><button aria-pressed="true">Un groupe</button><button>Une classe entière</button></div>
<div class="x-r2">{champ("Groupe", sel("1re S2 · 32 élèves","Terminale L · 28 élèves","Groupe droit et sciences po · 14 élèves"))}{champ("Places", inp("32","number"), "Baïla Diallo accepte jusqu'à 40 élèves.")}</div>
<div class="m-tags"><span class="m-tag">Moussa Faye</span><span class="m-tag">Fatou Guèye</span><span class="m-tag">Awa Ndiaye</span><span class="m-tag">et 29 autres</span></div></section>
<section class="x-sec"><h2>Le rendez-vous</h2><div class="x-r3">{champ("Format", sel("Présentiel, au lycée","Visio"))}{champ("Salle", inp("Salle polyvalente"))}{champ("Thème", inp("Le droit, un métier pour qui ?"))}</div>
{champ("Un mot pour l'intervenant", '<textarea class="m-in">Nos élèves hésitent entre droit et sciences politiques. Ils aimeraient savoir à quoi ressemble une journée de juriste.</textarea>')}</section></div>
<aside class="x-aside"><div class="m-card" style="display:flex;flex-direction:column;gap:12px"><div class="x-who">{face("Baïla Diallo",52)}<span><b>Baïla Diallo</b><small>Juriste en droit social · 4,8 sur 5</small></span></div><hr class="m-sep"><p class="m-lab">Après confirmation</p><ol class="x-tl"><li data-e="cours"><b>Baïla Diallo est notifié</b><small>Immédiatement</small></li><li><b>La Fondation est informée</b><small>Elle suit le rendez-vous</small></li><li><b>Rappel J-2</b><small>Vous transmettez la convocation aux élèves</small></li></ol></div></aside></div>''',
 h=900, css=COMMON)

# =====================================================================
# ÉCOLE : rendez-vous (préparer, convoquer) + annuler / reprogrammer
RVCSS = COMMON + '''
.rv-wrap{display:grid;grid-template-columns:1fr 400px;gap:24px;align-items:start}
.rv-it{display:grid;grid-template-columns:52px 1fr auto;gap:14px;align-items:center;background:#fff;border-radius:16px;padding:16px 18px;border:1.5px solid transparent}
.rv-it[aria-current]{border-color:var(--ink)}
.rv-it small{display:block;color:var(--ink2);font-size:12px}
.rv-conv{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 8px 28px rgba(35,0,63,.12)}
.rv-conv-h{background:#23003f;color:#fff;padding:18px 20px}
.rv-conv-h small{color:#fffdb4;font-weight:700}
.rv-conv-h b{display:block;font:800 20px/24px "Schibsted Grotesk",sans-serif;margin-top:4px}
.rv-conv-b{padding:16px 20px;display:flex;flex-direction:column;gap:10px;font-size:14px}
.rv-q{background:#f7f5f2;border-radius:12px;padding:10px 12px}
'''
desk('EcoleRendezVous','École : rendez-vous et convocations','ecole','ecole','Rendez-vous',
 head('Préparer la rencontre','Vos rendez-vous à venir','Rappel J-2 : transmettez la convocation à vos élèves. Ils arrivent avec deux questions prêtes.', a('Réserver un rendez-vous','EcoleReserver','accent','plus')) +
 f'''<div class="rv-wrap"><div style="display:flex;flex-direction:column;gap:12px">
<div class="m-info" style="background:#fbe9e1">{ic(I["cloche"],20)}<div><b>Rappel J-2 : rendez-vous avec Baïla Diallo, jeudi 3 décembre</b><p>La convocation est prête. Envoyez-la aux 32 élèves de la 1re S2.</p></div></div>
<div class="rv-it" aria-current="true">{face("Baïla Diallo",52)}<div><b>Le droit, un métier pour qui ?</b><small>Jeudi 3 décembre, 10 h · 1re S2, 32 élèves · salle polyvalente</small></div><div class="m-btns"><span class="x-chip x-chip--ok">Confirmé</span><a href="{L("EcoleAnnuler")}" class="m-btn m-btn--petit">Annuler ou reprogrammer</a></div></div>
<div class="rv-it">{face("Rokhaya Gueye",52)}<div><b>Réussir son premier entretien</b><small>Vendredi 4 décembre, 11 h · Terminale G, 24 élèves</small></div><div class="m-btns"><span class="x-chip x-chip--ok">Confirmé</span><a href="{L("EcoleAnnuler")}" class="m-btn m-btn--petit">Annuler ou reprogrammer</a></div></div>
<div class="rv-it">{face("Ibrahima Ndoye",52)}<div><b>Coder, créer, entreprendre</b><small>Mercredi 9 décembre, 16 h · visio · groupe numérique, 14 élèves</small></div><div class="m-btns"><span class="x-chip x-chip--a">Intervenant à trouver</span></div></div>
<div class="rv-it">{face("Mame Diarra Fall",52)}<div><b>Les métiers de la naissance</b><small>Mardi 8 décembre, 10 h · Terminale S1, 30 élèves</small></div><div class="m-btns"><span class="x-chip">En attente de l'intervenante</span></div></div></div>
<aside class="x-aside"><p class="m-lab">La convocation envoyée aux élèves</p><div class="rv-conv"><div class="rv-conv-h"><small>Convocation · Lycée [exemple]</small><b>Jeudi 3 décembre, 10 h, salle polyvalente</b></div>
<div class="rv-conv-b"><div class="x-who">{face("Baïla Diallo",40)}<span><b>Baïla Diallo</b><small>Juriste en droit social</small></span></div><p>Prépare deux questions pour cette rencontre :</p><div class="rv-q">1. Qu'est-ce qui t'attire, ou t'inquiète, dans les métiers du droit ?</div><div class="rv-q">2. Quelle question n'as-tu jamais osé poser sur ton orientation ?</div>
<p class="m-note">Lien de la rencontre : fondation-m.sn/r/lycee-droit-3dec</p></div></div>
<div class="m-btns"><a href="{L("EcoleRendezVous")}" class="m-btn m-btn--accent">{ic(I["envoyer"],14)}Envoyer aux élèves</a><a href="#" class="m-btn">SMS aux parents</a><a href="#" class="m-btn">WhatsApp</a></div></aside></div>''',
 h=980, css=RVCSS)

ANCSS = COMMON + '''
.an-bg{filter:blur(1px);opacity:.35;pointer-events:none}
.an-ov{position:absolute;inset:0;background:rgba(35,0,63,.45);display:grid;place-items:center}
.an-m{width:560px;background:#fff;border-radius:22px;padding:28px;display:flex;flex-direction:column;gap:16px;box-shadow:0 18px 50px rgba(35,0,63,.3)}
.an-m h2{font:800 24px/28px "Schibsted Grotesk",sans-serif;margin:0}
'''
desk('EcoleAnnuler','École : annuler ou reprogrammer un rendez-vous','ecole','ecole','Rendez-vous',
 head('Préparer la rencontre','Vos rendez-vous à venir','Rappel J-2 : transmettez la convocation à vos élèves.') +
 f'''<div style="position:relative;flex:1;min-height:640px"><div class="an-bg"><div class="rv-it" style="background:#fff;border-radius:16px;padding:16px;display:flex;gap:14px;align-items:center">{face("Baïla Diallo",52)}<b>Le droit, un métier pour qui ?</b></div></div>
<div class="an-ov" style="border-radius:20px"><div class="an-m" role="dialog" aria-label="Annuler ou reprogrammer"><div class="x-who">{face("Baïla Diallo",44)}<span><b>Le droit, un métier pour qui ?</b><small>Jeudi 3 décembre, 10 h, avec Baïla Diallo · 32 élèves</small></span></div>
<h2>Que souhaitez-vous faire ?</h2><div class="m-pills"><button aria-pressed="true">Reprogrammer</button><button>Annuler</button></div>
{champ("Motif (obligatoire)", sel("Choisissez un motif","Examen ou devoir surveillé","Grève ou fermeture de l'établissement","Salle indisponible","Trop peu d'élèves disponibles","Autre"))}
{champ("Précisions", '<textarea class="m-in" style="min-height:80px">Un devoir commun de mathématiques a été placé le même jour.</textarea>')}
{champ("Nouveau créneau proposé", sel("Samedi 5 décembre, 9 h (libre pour Baïla Diallo)","Jeudi 10 décembre, 10 h","Laisser la Fondation proposer"))}
<div class="m-info" style="padding:12px 14px">{ic(I["info"],18)}<p style="font-size:13px">La Fondation et Baïla Diallo sont prévenus. À moins de 48 h, l'annulation est signalée comme tardive.</p></div>
<div class="m-btns" style="justify-content:flex-end"><a href="{L("EcoleRendezVous")}" class="m-btn">Retour</a><a href="{L("EcoleRendezVous")}" class="m-btn m-btn--accent">Envoyer la demande</a></div></div></div></div>''',
 h=900, css=ANCSS)

# =====================================================================
# ÉCOLE : suivi d'un élève
SUCSS = COMMON + '''
.su-head{background:#fff;border-radius:20px;padding:22px 24px;display:grid;grid-template-columns:64px 1fr auto;gap:18px;align-items:center}
.su-ini{width:64px;height:64px;border-radius:50%;background:#fffdb4;display:grid;place-items:center;font:800 20px "Schibsted Grotesk",sans-serif}
.su-k{display:flex;gap:28px}
.su-k b{display:block;font:800 26px/28px "Schibsted Grotesk",sans-serif}
.su-k span{font-size:12px;color:var(--ink2)}
.su-tl{background:#fff;border-radius:20px;padding:22px 24px;display:flex;flex-direction:column}
.su-it{display:grid;grid-template-columns:110px 48px 1fr 140px;gap:16px;align-items:start;padding:16px 0;border-top:1px solid var(--line)}
.su-it:first-of-type{border-top:0}
.su-it small{display:block;color:var(--ink2);font-size:12px}
.su-q{background:#f7f5f2;border-radius:12px;padding:10px 12px;font-size:13px;margin-top:8px}
'''
hist = [('3 déc. 2026','Baïla Diallo','Le droit, un métier pour qui ?','À venir',None,None),
        ('12 nov. 2026','Rokhaya Gueye','Réussir son premier entretien','Présente','« Je sais maintenant comment me présenter en deux minutes. »','Prochaine étape : chercher un stage d\'été'),
        ('21 oct. 2026','Khady Ba','Les études de pharmacie','Présente','« J\'ai découvert que le droit de la santé existe. »','Prochaine étape : se renseigner sur un double cursus')]
hs = ''.join(f'<div class="su-it"><p><b>{d}</b><small>{"" }</small></p>{face(n,48)}<div><b>{t}</b><small>Avec {n}</small>' + (f'<div class="su-q">{r}<small style="margin-top:4px">{s}</small></div>' if r else '') + f'</div><span class="x-chip {"x-chip--ok" if p=="Présente" else ""}" style="justify-self:end">{p}</span></div>' for d,n,t,p,r,s in hist)
desk('EcoleSuiviEleve','École : suivi d\'un élève','ecole','ecole','Suivi des élèves',
 head('Suivre chaque fil','Le parcours d\'Awa Ndiaye','Rendez-vous, présence et ce qu\'elle en a retenu. Ses avis sur les intervenants restent anonymes.', a('Retour aux élèves','EcoleEleves') + a('Réserver pour Awa','EcoleReserver','accent','plus')) +
 f'''<div class="su-head"><span class="su-ini">AN</span><div><b style="font:800 22px/26px Schibsted Grotesk,sans-serif">Awa Ndiaye</b><p class="m-note">Terminale L · filière visée : droit · contact : parent</p></div><div class="su-k"><span><b>3</b>rendez-vous</span><span><b>100 %</b>présence</span><span><b>2</b>prochaines étapes</span></div></div>
<div class="su-tl"><p class="m-lab" style="margin-bottom:6px">Son fil</p>{hs}</div>
<p class="m-note">Les phrases citées viennent de la partie « ce que j'ai appris » de l'évaluation, que l'élève accepte de partager avec son école.</p>''',
 h=900, css=SUCSS)

for n,(t,h,hh_,w,pg) in B.items():
    open(P+L(n),'w').write(h)
json.dump({L(n):(t,hh_,w,pg) for n,(t,h,hh_,w,pg) in B.items()}, open('/tmp/new3.json','w'), ensure_ascii=False)
print(list(B))
