from base import *
import base

base.MENUS['bailleur'] = [('accueil','Accueil'),('impact','Programmes financés'),('demandes','Mes demandes'),('dl','Rapports')]
base.USERS['bailleur'] = ('BS','Binta Sall','Fonds Teranga (exemple)')
base.MENUS['fondation_b'] = base.MENUS['fondation'][:7] + [('groupe','Bailleurs',3), ('equipe','Équipe et rôles')]
base.USERS['fondation_b'] = base.USERS['fondation']

def auth(side_t, side_p, card, h=900, maxw=''):
    s = f'''<aside class="m-auth-side"><span style="display:flex;align-items:center;gap:10px;font:800 20px 'Schibsted Grotesk',sans-serif">{STAR(24)}Fondation M</span>
<div style="display:flex;flex-direction:column;gap:16px"><h2>{side_t}</h2><p>{side_p}</p></div><p style="font-size:13px">Plateforme pilote 2026, universités du Sénégal.</p></aside>'''
    return f'<div class="m-auth" style="min-height:{h}px">{s}<main class="m-auth-main"><div class="m-auth-card m-form" style="{maxw}">{card}</div></main></div>'

def stp(n, labs):
    parts = []
    for i, l in enumerate(labs, 1):
        e = ' data-e="fait"' if i < n else (' data-e="cours" aria-current="step"' if i == n else '')
        parts.append('<li' + e + '>' + l + '</li>')
    return '<div><p class="m-lab" style="margin-bottom:10px">Étape ' + str(n) + ' sur ' + str(len(labs)) + '</p><ol class="m-steps" aria-label="Progression">' + ''.join(parts) + '</ol></div>'

def checklist(items):
    out = []
    for done, t, d, action in items:
        mark = f'<span class="m-ico" style="width:32px;height:32px;background:{"var(--ink)" if done else "var(--tint)"}">{ic(I["check"],16,"#fff" if done else "#bcacce",2.2)}</span>'
        a = '' if done else btn(action, small=True)
        out.append(f'<div class="m-ligne" style="min-height:64px">{mark}<div style="flex:1"><b style="{"text-decoration:line-through;color:var(--ink2)" if done else ""}">{t}</b><p class="m-aide">{d}</p></div>{a}</div>')
    return ''.join(out)

ON = {}
UL = ['Établissement', 'Référent', 'Justificatif']
ON['OnbUniv1.dc.html'] = ('Université : inscription, étape 1', doc('Inscription université', auth('Inscrire votre université', 'La Fondation valide chaque établissement avant d\'ouvrir les demandes. Comptez 48 à 72 h.', f'''
{stp(1, UL)}<h1 class="m-h1">Votre établissement</h1>
<div class="m-champ"><label for="e">Nom de l'université</label><select class="m-in" id="e"><option>Choisissez dans la liste</option><option>Université Gaston Berger</option></select><p class="m-aide">Absent de la liste ? <a href="#" style="border-bottom:1px solid currentColor">Signalez-le à la Fondation</a>.</p></div>
<div class="m-row"><div class="m-champ" style="flex:1 1 180px"><label for="u">UFR ou service</label><input class="m-in" id="u" placeholder="Service d'orientation"></div><div class="m-champ" style="flex:1 1 180px"><label for="v">Ville</label><input class="m-in" id="v"></div></div>
<div class="m-champ"><label for="nb">Nombre d'étudiants concernés</label><select class="m-in" id="nb"><option>500 à 2 000</option></select></div>
<div style="display:flex;justify-content:space-between;gap:12px">{btn('Retour')}{btn('Continuer','accent')}</div>''', 900, 'max-width:520px'), 1440, 900), 900)

ON['OnbUniv2.dc.html'] = ('Université : inscription, étape 2', doc('Inscription université 2', auth('Une personne pour suivre les demandes', 'Le référent reçoit les propositions de la Fondation et confirme les sessions.', f'''
{stp(2, UL)}<h1 class="m-h1">Le référent</h1>
<div class="m-row"><div class="m-champ" style="flex:1 1 180px"><label for="p">Prénom et nom</label><input class="m-in" id="p"></div><div class="m-champ" style="flex:1 1 180px"><label for="f">Fonction</label><input class="m-in" id="f" placeholder="Chargé de l'orientation"></div></div>
<div class="m-champ"><label for="m">E-mail professionnel</label><input class="m-in" id="m" type="email" placeholder="prenom.nom@universite.sn"><p class="m-aide">Une adresse de l'université accélère la validation.</p></div>
<div class="m-champ"><label for="t">Téléphone</label><input class="m-in" id="t" type="tel"><p class="m-aide">Utilisé par la Fondation seulement.</p></div>
<div class="m-champ"><label for="w">Mot de passe</label><input class="m-in" id="w" type="password"><p class="m-aide">10 caractères au moins.</p></div>
<div style="display:flex;justify-content:space-between;gap:12px">{btn('Retour')}{btn('Continuer','accent')}</div>''', 960, 'max-width:520px'), 1440, 960), 960)

ON['OnbUniv3.dc.html'] = ('Université : inscription, étape 3', doc('Inscription université 3', auth('Dernière étape', 'Un document suffit pour que la Fondation confirme votre rôle.', f'''
{stp(3, UL)}<h1 class="m-h1">Justificatif</h1>
<p class="m-sous" style="margin:0">Une lettre de mission, une attestation ou une carte professionnelle de l'université.</p>
<div class="m-depot"><p class="m-aide">PDF ou image, 10 Mo maximum.</p>{btn('Choisir un fichier')}</div>
<div class="m-fichier">{ic(I['fichier'],16,'#5b4a73')}<b>attestation-referent.pdf</b><span class="m-aide">320 Ko</span><button type="button" aria-label="Retirer le fichier">Retirer</button></div>
<label class="m-check" style="border-top:1px solid var(--line)"><input type="checkbox" checked><span style="font-weight:500">J'accepte la charte des universités partenaires et le rôle d'intermédiaire de la Fondation.</span></label>
<div style="display:flex;justify-content:space-between;gap:12px">{btn('Retour')}{btn('Envoyer mon inscription','accent')}</div>''', 900, 'max-width:520px'), 1440, 900), 900)

ON['OnbUnivBienvenue.dc.html'] = ('Université : premiers pas après validation', desk('Bienvenue université', 'universite', 'Accueil', f'''
{head('Bienvenue, Moussa', 'L\'Université Gaston Berger est validée. Voici comment bien démarrer.')}
<div class="m-grid" style="align-items:flex-start">
<section class="m-card" style="flex:2 1 560px"><div class="m-hd"><p class="m-lab">Premiers pas</p><span class="m-aide">1 sur 4</span></div>
<div class="m-bar m-bar--a" style="margin:8px 0 12px"><span style="width:25%"></span></div>
{checklist([(True,'Votre université est validée','Par la Fondation, le 12 novembre',''),(False,'Découvrir les intervenants','Parcourez les profils, sans coordonnées','Voir le catalogue'),(False,'Inviter un collègue','Un second référent peut suivre les demandes','Inviter'),(False,'Faire votre première demande','Réponse de la Fondation sous 48 à 72 h','Demander un intervenant')])}
</section>
<aside style="flex:1 1 320px;display:flex;flex-direction:column;gap:20px">
<section class="m-card m-insight"><p class="m-lab">Comment ça marche</p><div class="m-rows" style="padding-top:16px"><ol class="m-ol"><li>Vous décrivez le besoin de vos étudiants.</li><li>La Fondation choisit et confirme un intervenant.</li><li>Le jour J, vous projetez le QR code pour les avis.</li></ol></div></section>
<div class="m-info">{STAR(20,'#c9400c')}<div><b>Un seul interlocuteur</b><p>Pour toute question, écrivez à la Fondation depuis la plateforme.</p></div></div>
</aside></div>''', 900), 900)

IL = ['Compte', 'Parcours', 'Engagement']
ON['OnbInt1.dc.html'] = ('Intervenant : inscription, étape 1', doc('Inscription intervenant 1', auth('Partagez votre parcours', 'Une heure de votre temps peut changer la trajectoire d\'un étudiant.', f'''
{stp(1, IL)}<h1 class="m-h1">Votre compte</h1>
<div class="m-row"><div class="m-champ" style="flex:1 1 180px"><label for="p">Prénom</label><input class="m-in" id="p"></div><div class="m-champ" style="flex:1 1 180px"><label for="n">Nom</label><input class="m-in" id="n"></div></div>
<div class="m-champ"><label for="m">E-mail</label><input class="m-in" id="m" type="email"></div>
<div class="m-champ"><label for="t">Téléphone</label><input class="m-in" id="t" type="tel"><p class="m-aide">Connu de la Fondation seule, jamais transmis aux universités ni aux étudiants.</p></div>
<div class="m-champ"><label for="w">Mot de passe</label><input class="m-in" id="w" type="password"><p class="m-aide">10 caractères au moins.</p></div>
<div style="display:flex;justify-content:space-between;gap:12px">{btn('Retour')}{btn('Continuer','accent')}</div>''', 900, 'max-width:520px'), 1440, 900), 900)

ON['OnbInt3.dc.html'] = ('Intervenant : inscription, étape 3', doc('Inscription intervenant 3', auth('Votre engagement', 'La charte protège les étudiants et le cadre de chaque session.', f'''
{stp(3, IL)}<h1 class="m-h1">Engagement</h1>
<div class="m-champ"><span class="m-l2">Disponibilités habituelles</span><div class="m-pills" role="group" aria-label="Jours"><button type="button" aria-pressed="false">Lun</button><button type="button" aria-pressed="false">Mar</button><button type="button" aria-pressed="true">Mer</button><button type="button" aria-pressed="false">Jeu</button><button type="button" aria-pressed="false">Ven</button><button type="button" aria-pressed="true">Sam</button></div></div>
<div class="m-champ"><label for="r">Combien de sessions par trimestre ?</label><select class="m-in" id="r"><option>1 à 2</option></select></div>
<div class="m-card" style="background:#f7f5f2;box-shadow:none;display:flex;flex-direction:column;gap:6px"><p class="m-lab">La charte en bref</p><p>Je passe par la Fondation pour tout échange. Je ne donne pas mes coordonnées aux étudiants. Je respecte le programme convenu. J'interviens bénévolement.</p><a href="#" class="m-aide" style="border-bottom:1px solid currentColor;align-self:flex-start">Lire la charte complète</a></div>
<label class="m-check" style="border-top:0"><input type="checkbox"><span style="font-weight:500">J'accepte la charte de l'intervenant.</span></label>
<div style="display:flex;justify-content:space-between;gap:12px">{btn('Retour')}{btn('Envoyer ma candidature','accent')}</div>''', 960, 'max-width:520px'), 1440, 960), 960)

ON['OnbIntBienvenue.dc.html'] = ('Intervenant : premiers pas après validation', desk('Bienvenue intervenant', 'intervenant', 'Accueil', f'''
{head('Bienvenue, Khady', 'Votre profil est validé par la Fondation. Vous apparaissez dans le catalogue des universités.')}
<div class="m-grid" style="align-items:flex-start">
<section class="m-card" style="flex:2 1 560px"><div class="m-hd"><p class="m-lab">Premiers pas</p><span class="m-aide">2 sur 4</span></div>
<div class="m-bar m-bar--a" style="margin:8px 0 12px"><span style="width:50%"></span></div>
{checklist([(True,'Profil validé','Par la Fondation, après votre entretien',''),(True,'Charte signée','Le 9 novembre',''),(False,'Ajouter une photo et vos thèmes','Un profil complet est choisi plus souvent','Compléter'),(False,'Indiquer vos disponibilités du trimestre','La Fondation vous propose des sessions en fonction','Renseigner')])}
</section>
<aside style="flex:1 1 320px;display:flex;flex-direction:column;gap:20px">
<section class="m-card m-insight"><p class="m-lab">Ce qui vous attend</p><div class="m-rows" style="padding-top:16px"><ol class="m-ol"><li>La Fondation vous envoie une proposition.</li><li>Vous l'acceptez sous 48 h.</li><li>Vous intervenez, les étudiants donnent leur avis.</li></ol></div></section>
</aside></div>''', 900), 900)

ON['OnbIntMobile.dc.html'] = ('Intervenant : bienvenue (mobile)', mobile('Bienvenue mobile', f'''
<header style="display:flex;align-items:center;gap:10px;font:800 17px 'Schibsted Grotesk',sans-serif;padding:4px 0 20px">{STAR(20,'#c9400c')}Fondation M</header>
<main style="flex:1;display:flex;flex-direction:column;gap:18px">
<div style="height:180px;border-radius:20px;background:var(--accent);display:grid;place-items:center">{STAR(72)}</div>
<p class="m-lab">1 sur 3</p>
<h1 style="font:800 28px/32px 'Schibsted Grotesk',sans-serif">La Fondation organise tout pour vous</h1>
<p style="color:var(--ink2);font-size:16px;line-height:24px">Vous recevez des propositions de sessions. Vous acceptez celles qui vous conviennent. La Fondation s'occupe de l'université, de la salle et du suivi.</p>
<div style="display:flex;gap:6px" aria-hidden="true"><span style="width:24px;height:6px;border-radius:6px;background:var(--accent)"></span><span style="width:6px;height:6px;border-radius:6px;background:#d6cfe0"></span><span style="width:6px;height:6px;border-radius:6px;background:#d6cfe0"></span></div>
</main>
<div style="display:flex;flex-direction:column;gap:10px"><button class="m-btn m-btn--accent" style="height:52px;justify-content:center">Suivant</button><button class="m-btn" style="height:44px;justify-content:center;border:0">Passer</button></div>'''), 844)

ON['OnbFondation.dc.html'] = ('Membre de la Fondation : accepter l\'invitation', doc('Invitation membre', auth('Rejoindre l\'équipe', 'Samirath N. vous invite sur la plateforme de la Fondation M.', f'''
<h1 class="m-h1">Activer votre compte</h1>
<div class="m-card" style="background:#f7f5f2;box-shadow:none;display:flex;gap:14px;align-items:center">{av('PL',2,'m-av--l')}<div><b>Pape Lo</b><p class="m-aide">Rôle : <b style="color:var(--ink)">Gestion des intervenants</b></p></div></div>
<p class="m-aide" style="font-size:14px">Vous pourrez valider les candidatures, suivre les intervenants et voir leurs coordonnées. Votre rôle est modifiable par l'administration.</p>
<div class="m-champ"><label for="w">Choisissez un mot de passe</label><input class="m-in" id="w" type="password"><p class="m-aide">10 caractères au moins.</p></div>
<div class="m-champ"><label for="w2">Confirmez le mot de passe</label><input class="m-in" id="w2" type="password"></div>
<label class="m-check" style="border-top:0"><input type="checkbox"><span style="font-weight:500">Je m'engage à ne jamais partager les coordonnées des intervenants hors de la Fondation.</span></label>
<button class="m-btn m-btn--accent" style="height:48px;justify-content:center">Activer mon compte</button>''', 900), 1440, 900), 900)

ON['OnbBailleur.dc.html'] = ('Bailleur : invitation et premier accès (bêta)', doc('Invitation bailleur', auth('Suivre l\'impact de votre soutien', 'Les bailleurs accèdent sur invitation de la Fondation. Fonctionnalité prévue pour la bêta.', f'''
<p class="m-lab">Bêta</p><h1 class="m-h1">Bienvenue sur votre espace</h1>
<p class="m-sous" style="margin:0">La Fondation M vous invite à suivre les programmes que vous financez.</p>
<div class="m-row"><div class="m-champ" style="flex:1 1 180px"><label for="o">Organisation</label><input class="m-in" id="o" value="Fonds Teranga (exemple)" readonly></div><div class="m-champ" style="flex:1 1 180px"><label for="p">Votre nom</label><input class="m-in" id="p" value="Binta Sall"></div></div>
<div class="m-champ"><label for="w">Choisissez un mot de passe</label><input class="m-in" id="w" type="password"></div>
<fieldset class="m-fs"><legend>Ce qui vous intéresse le plus</legend>
<label class="m-check"><input type="checkbox" checked><span style="font-weight:500">Les chiffres d'impact de mes programmes</span></label>
<label class="m-check"><input type="checkbox"><span style="font-weight:500">Les rapports trimestriels</span></label>
<label class="m-check"><input type="checkbox"><span style="font-weight:500">Les visites de terrain</span></label></fieldset>
<button class="m-btn m-btn--accent" style="height:48px;justify-content:center">Accéder à mon espace</button>''', 960, 'max-width:520px'), 1440, 960), 960)

# ---------- BETA ----------
BE = {}
BR = 'bailleur'
BE['BailleurAccueil.dc.html'] = ('Bailleur : tableau de bord', desk('Tableau de bord bailleur', BR, 'Accueil', f'''
{head('Bonjour Binta', 'L\'impact des programmes financés par Fonds Teranga, en temps réel.', btn('Demander une visite')+btn('Nouvelle demande','accent',icon='plus'))}
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Jeunes touchés</p><p class="m-big">1 120</p><p class="m-evol">Grâce à vos programmes</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Sessions financées</p><p class="m-big">26</p><p class="m-evol">Dans 4 universités</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Budget engagé</p><p class="m-big">62 %</p><div class="m-bar m-bar--a" style="margin-top:4px"><span style="width:62%"></span></div></div>
<div class="m-card m-kpi2"><p class="m-lab">Note des étudiants</p><p class="m-big">4,7</p><p class="m-evol">380 avis anonymes</p></div>
</div>
<div class="m-grid">
<section class="m-card m-chart" style="flex:2 1 560px"><h3>Jeunes touchés par trimestre</h3>
<svg viewBox="0 0 600 200" role="img" aria-label="Jeunes touchés : T1 120, T2 260, T3 310, T4 430">
<g stroke="#ece8f0"><path d="M40 170H590M40 120H590M40 70H590M40 20H590"/></g><g text-anchor="end"><text x="32" y="173">0</text><text x="32" y="123">150</text><text x="32" y="73">300</text><text x="32" y="23">450</text></g>
<path d="M90 130L250 83.3L410 66.7L570 26.7V170H90Z" fill="#c9400c" fill-opacity=".1"/><path d="M90 130L250 83.3L410 66.7L570 26.7" fill="none" stroke="#c9400c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="#fff" stroke="#c9400c" stroke-width="2"><circle cx="90" cy="130" r="4"/><circle cx="250" cy="83.3" r="4"/><circle cx="410" cy="66.7" r="4"/><circle cx="570" cy="26.7" r="4"/></g>
<g text-anchor="middle"><text x="90" y="190">T1</text><text x="250" y="190">T2</text><text x="410" y="190">T3</text><text x="570" y="190">T4</text></g></svg><p class="m-note">Exemples de valeurs, pas des mesures.</p></section>
<section class="m-card" style="flex:1 1 320px"><p class="m-lab" style="margin-bottom:8px">Vos programmes</p>
<div class="m-ligne"><p class="m-n">Santé et orientation</p><p class="m-s m-ok">En cours</p>{btn('Voir',small=True)}</div>
<div class="m-ligne"><p class="m-n">Numérique pour tous</p><p class="m-s m-ok">En cours</p>{btn('Voir',small=True)}</div>
<div class="m-ligne"><p class="m-n">Insertion 2025</p><p class="m-s m-doux">Terminé</p>{btn('Rapport',small=True)}</div></section>
</div>''', 900), 900)

BE['BailleurProgramme.dc.html'] = ('Bailleur : détail d\'un programme', desk('Programme', BR, 'Programmes financés', f'''
{ariane('Programmes financés','Santé et orientation')}
{head('Santé et orientation', 'Programme 2026, financé par Fonds Teranga. Suivi par la Fondation M.', btn('Télécharger le rapport',icon='dl'))}
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Sessions</p><p class="m-big">14 <span style="font-size:16px;color:var(--ink2)">sur 20 prévues</span></p><div class="m-bar"><span style="width:70%"></span></div></div>
<div class="m-card m-kpi2"><p class="m-lab">Jeunes touchés</p><p class="m-big">640</p><p class="m-evol">Objectif 800</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Budget utilisé</p><p class="m-big">[MONTANT]</p><p class="m-evol">Sur [BUDGET TOTAL]</p></div>
</div>
<div class="m-grid" style="align-items:flex-start">
<section class="m-card m-table-wrap" style="flex:2 1 560px"><table class="m-table"><caption>Dernières sessions financées</caption><thead><tr><th scope="col">Date</th><th scope="col">Université</th><th scope="col">Présents</th><th scope="col">Note</th></tr></thead><tbody>
<tr><td>4 déc.</td><td>Université Gaston Berger</td><td>À venir</td><td class="m-doux">–</td></tr>
<tr><td>21 nov.</td><td>Université Cheikh Anta Diop</td><td>58</td><td>4,8</td></tr>
<tr><td>7 nov.</td><td>Université Alioune Diop</td><td>36</td><td>4,5</td></tr>
<tr><td>24 oct.</td><td>Université Assane Seck</td><td>44</td><td>4,6</td></tr></tbody></table></section>
<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="m-card" style="display:flex;flex-direction:column;gap:10px"><p class="m-lab">Paroles d'étudiants</p><p class="m-quote">Je sais maintenant que je veux faire pharmacie.<small>Anonyme, UCAD</small></p></section>
<section class="m-card" style="display:flex;flex-direction:column;gap:10px"><p class="m-lab">Répartition des fonds</p>
<div class="m-hbar"><span>Logistique</span><div class="m-bar m-bar--a"><span style="width:45%"></span></div><b>45 %</b></div>
<div class="m-hbar"><span>Coordination</span><div class="m-bar"><span style="width:35%"></span></div><b>35 %</b></div>
<div class="m-hbar"><span>Outils</span><div class="m-bar"><span style="width:20%"></span></div><b>20 %</b></div>
<p class="m-note">Exemples de valeurs.</p></section>
</aside></div>''', 960), 960)

BE['BailleurDemandes.dc.html'] = ('Bailleur : mes demandes', desk('Demandes bailleur', BR, 'Mes demandes', f'''
{head('Mes demandes', 'Vos questions à la Fondation. Réponse sous 48 à 72 h.', btn('Nouvelle demande','accent',icon='plus'))}
<div class="m-card">
<div class="m-ligne">{av('UF',0)}<p class="m-n">Usage des fonds du T3</p><p class="m-t">Détail des dépenses logistiques</p><p class="m-s m-ok">Répondue</p>{btn('Voir',small=True)}</div>
<div class="m-ligne">{av('VT',1)}<p class="m-n">Visite de terrain</p><p class="m-t">Session du 4 décembre à l'UGB</p><p class="m-s m-doux">En cours</p>{btn('Suivre',small=True)}</div>
<div class="m-ligne">{av('FN',2)}<p class="m-n">Financer un nouveau programme</p><p class="m-t">Entrepreneuriat féminin 2027</p><p class="m-s m-alerte">Nouvelle</p>{btn('Voir',small=True)}</div>
</div>''', 900), 900)

BE['BailleurNouvelle.dc.html'] = ('Bailleur : nouvelle demande', desk('Nouvelle demande bailleur', BR, 'Mes demandes', f'''
{ariane('Mes demandes','Nouvelle demande')}
<header><h1 class="m-h1">Nouvelle demande</h1><p class="m-sous">Écrivez à la Fondation. Elle vous répond sous 48 à 72 h.</p></header>
<div class="m-grid" style="align-items:flex-start">
<form class="m-card m-form" style="flex:2 1 560px;padding:28px" aria-label="Demande bailleur">
<fieldset class="m-fs"><legend>Votre demande porte sur</legend>
<label class="m-choice"><input type="radio" name="t" checked><span><b>L'usage des fonds</b><p>Détail des dépenses d'un programme ou d'une période.</p></span></label>
<label class="m-choice"><input type="radio" name="t"><span><b>Financer un programme</b><p>Un nouveau thème, une université, une durée.</p></span></label>
<label class="m-choice"><input type="radio" name="t"><span><b>Une visite de terrain</b><p>Assister à une session dans une université.</p></span></label></fieldset>
<div class="m-champ"><label for="pg">Programme concerné</label><select class="m-in" id="pg"><option>Santé et orientation</option></select></div>
<div class="m-champ"><label for="ms">Votre message</label><textarea class="m-in" id="ms"></textarea></div>
<hr class="m-sep"><div style="display:flex;justify-content:flex-end;gap:12px">{btn('Annuler')}{btn('Envoyer à la Fondation','accent',icon='propo')}</div>
</form>
<aside style="flex:1 1 300px"><div class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">Délai</p><div class="m-delai">{ic(I['horloge'],18,'#c9400c',2)}Réponse sous 48 à 72 h</div><p class="m-aide">Une visite se cale au moins deux semaines à l'avance avec l'université.</p></div></aside>
</div>''', 960), 960)

BE['BailleurRapports.dc.html'] = ('Bailleur : rapports', desk('Rapports', BR, 'Rapports', f'''
{head('Rapports', 'Les rapports d\'impact préparés par la Fondation pour vos programmes.')}
<div class="m-cards">
{''.join(f'<article class="m-card m-pc"><span class="m-ico">{ic(I["fichier"],22)}</span><div><b>{t}</b><p class="m-aide">{d}</p></div>{btn("Télécharger le PDF",small=True,icon="dl")}</article>' for t,d in [('Rapport T3 2026','Santé et orientation, publié le 10 octobre'),('Rapport T2 2026','Tous programmes, publié le 8 juillet'),('Bilan 2025','Insertion 2025, publié le 15 janvier'),('Rapport T1 2026','Tous programmes, publié le 9 avril')])}
</div>''', 900), 900)

BE['FondationBailleurs.dc.html'] = ('Fondation : bailleurs et demandes (bêta)', desk('Bailleurs', 'fondation_b', 'Bailleurs', f'''
{head('Bailleurs', 'Les partenaires financiers et leurs demandes. Visible par l\'administration et le rôle Impact et partenaires.', btn('Inviter un bailleur','accent',icon='plus'))}
<div class="m-tabs" role="tablist"><button role="tab" aria-selected="true">Demandes <i>3</i></button><button role="tab" aria-selected="false">Bailleurs <i>4</i></button><button role="tab" aria-selected="false">Rapports</button></div>
<div class="m-card m-table-wrap"><table class="m-table"><caption>3 demandes</caption><thead><tr><th scope="col">Bailleur</th><th scope="col">Demande</th><th scope="col">Reçue</th><th scope="col">Statut</th><th scope="col"><span class="m-doux">Action</span></th></tr></thead><tbody>
<tr><td><span class="m-who">{av('FT',0)}Fonds Teranga</span></td><td>Financer un nouveau programme</td><td>Hier</td><td>{st('Sous 48 h','alerte')}</td><td>{btn('Traiter',small=True)}</td></tr>
<tr><td><span class="m-who">{av('FT',0)}Fonds Teranga</span></td><td>Visite de terrain, UGB</td><td>Il y a 3 j</td><td>{st('En cours','doux')}</td><td>{btn('Ouvrir',small=True)}</td></tr>
<tr><td><span class="m-who">{av('ES',2)}Entreprise partenaire</span></td><td>Usage des fonds du T3</td><td>Il y a 8 j</td><td>{st('Répondue','ok')}</td><td>{btn('Ouvrir',small=True)}</td></tr>
</tbody></table></div>
<div class="m-info">{ic(I['info'],20)}<div><b>Bêta</b><p>Ces écrans arrivent après le pilote universités. Les noms des bailleurs sont des exemples.</p></div></div>''', 900), 900)
