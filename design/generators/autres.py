from base import *

# ---------- Intervenant ----------
R = 'intervenant'
INT = {}
INT['IntAccueil.dc.html'] = ('Accueil de l\'intervenant', desk('Accueil intervenant', R, 'Accueil', f'''
{head('Bonjour Aïssatou', 'Merci pour votre engagement auprès des étudiants.', btn('Proposer une intervention','accent',icon='plus'))}
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Propositions</p><div class="m-kpi" style="margin-top:4px"><span>{ic(I['propo'])}À répondre</span><b>2</b></div></div>
<div class="m-card m-kpi2"><p class="m-lab">Sessions données</p><p class="m-big">7</p><p class="m-evol">Depuis mars 2026</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Étudiants rencontrés</p><p class="m-big">312</p><p class="m-evol">Note moyenne 4,6 sur 5</p></div>
</div>
<div class="m-grid">
<section class="m-card" style="flex:2 1 520px;min-width:0"><div class="m-hd"><p class="m-lab">Propositions de la Fondation</p>{btn('Tout voir',small=True)}</div>
<div class="m-ligne">{av('UC',0)}<p class="m-n">UCAD</p><p class="m-t">Droit du travail, 18 déc., 10 h</p><p class="m-s m-alerte">Sous 36 h</p>{btn('Répondre',small=True)}</div>
<div class="m-ligne">{av('UA',2)}<p class="m-n">UASZ</p><p class="m-t">Panel insertion, janvier</p><p class="m-s m-doux">Sous 46 h</p>{btn('Répondre',small=True)}</div></section>
<section class="m-card m-insight" style="flex:1 1 320px"><p class="m-lab">Prochaine session</p>
<div class="m-rows" style="display:flex;flex-direction:column;gap:12px;padding-top:16px"><b style="font:800 20px/26px 'Schibsted Grotesk',sans-serif">Droit et insertion</b>
<div class="m-meta" style="flex-direction:column;gap:8px"><span>{ic(I['cal'],16)}Mercredi 3 décembre, 15 h</span><span>{ic(I['univ'],16)}Université Gaston Berger</span><span>{ic(I['groupe'],16)}45 étudiants de licence 3</span></div>
{btn('Voir les détails',small=True)}</div></section>
</div>''', 900), 900)

INT['IntProposition.dc.html'] = ('Répondre à une proposition', desk('Proposition', R, 'Propositions', f'''
{ariane('Propositions','UCAD, droit du travail')}
{head('Droit du travail : vos premiers contrats', 'Proposition de la Fondation, reçue le 12 novembre.')}
<div class="m-delai" style="align-self:flex-start">{ic(I['horloge'],18,'#c9400c',2)}Merci de répondre sous 36 h</div>
<div class="m-grid" style="align-items:flex-start">
<section class="m-card" style="flex:2 1 560px;display:flex;flex-direction:column;gap:16px">
<p class="m-lab">La session</p>
<dl class="m-dl"><dt>Université</dt><dd>Université Cheikh Anta Diop, faculté des sciences juridiques</dd><dt>Date</dt><dd>Jeudi 18 décembre, 10 h à 12 h</dd><dt>Lieu</dt><dd>Salle 204, campus de Dakar</dd><dt>Public</dt><dd>60 étudiants de master 1</dd><dt>Format</dt><dd>Conférence suivie de questions</dd></dl>
<hr class="m-sep"><p class="m-lab">Le mot de la Fondation</p>
<p class="m-quote">Les étudiants préparent leurs stages. Ils aimeraient comprendre ce qu'on signe vraiment au premier emploi.<small>Awa Diop, coordination</small></p>
<hr class="m-sep">
<div class="m-btns" style="justify-content:flex-end">{btn('Décliner')}{btn('Proposer une autre date')}{btn('Accepter la session','accent',icon='check')}</div>
</section>
<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<div class="m-info">{STAR(20,'#c9400c')}<div><b>La Fondation organise tout</b><p>Elle gère le contact avec l'université, la salle et le suivi. Merci de ne pas partager vos coordonnées avec les étudiants.</p></div></div>
<section class="m-card" style="display:flex;flex-direction:column;gap:8px"><p class="m-lab">Documents</p><div class="m-fichier">{ic(I['fichier'],16,'#5b4a73')}<b>programme-master1.pdf</b><span class="m-aide">0,8 Mo</span></div></section>
</aside></div>''', 900), 900)

INT['IntProposer.dc.html'] = ('Proposer une intervention', desk('Proposer', R, 'Propositions', f'''
{ariane('Propositions','Proposer une intervention')}
<header><h1 class="m-h1">Proposer une intervention</h1><p class="m-sous">Vous souhaitez intervenir dans une université ? La Fondation étudie votre idée et vous répond sous 48 à 72 h.</p></header>
<div class="m-grid" style="align-items:flex-start">
<form class="m-card m-form" style="flex:2 1 560px;padding:28px" aria-label="Proposition d'intervention">
<div class="m-champ"><label for="ut">Université souhaitée</label><select class="m-in" id="ut"><option>Université Cheikh Anta Diop</option><option>Peu importe, la Fondation choisit</option></select></div>
<div class="m-champ"><label for="ti">Sujet</label><input class="m-in" id="ti" value="Atelier : lire et négocier son premier contrat"></div>
<fieldset class="m-fs"><legend>Format</legend><div class="m-row">
<label class="m-radio" style="flex:1 1 160px"><input type="radio" name="f">Conférence</label><label class="m-radio" style="flex:1 1 160px"><input type="radio" name="f" checked>Atelier</label><label class="m-radio" style="flex:1 1 160px"><input type="radio" name="f">Panel</label></div></fieldset>
<div class="m-row"><div class="m-champ" style="flex:1 1 200px"><label for="p">Période</label><select class="m-in" id="p"><option>Janvier 2027</option></select></div>
<div class="m-champ" style="flex:1 1 200px"><label for="n">Nombre d'étudiants idéal</label><input class="m-in" id="n" value="25"></div></div>
<div class="m-champ"><label for="d">Ce que les étudiants vont en retirer</label><textarea class="m-in" id="d">Savoir repérer les clauses clés d'un contrat de stage ou de CDD et poser les bonnes questions.</textarea></div>
<hr class="m-sep"><div style="display:flex;justify-content:flex-end;gap:12px">{btn('Enregistrer le brouillon')}{btn('Envoyer à la Fondation','accent',icon='propo')}</div>
</form>
<aside style="flex:1 1 300px"><div class="m-card" style="display:flex;flex-direction:column;gap:16px"><p class="m-lab">Ce qui se passe ensuite</p>
<ol class="m-ol"><li>La Fondation étudie votre proposition.</li><li>Elle la présente à l'université.</li><li>Vous recevez la date confirmée.</li></ol>
<div class="m-delai">{ic(I['horloge'],18,'#c9400c',2)}Réponse sous 48 à 72 h</div></div></aside>
</div>''', 960), 960)

sess = [('3 déc.','Droit et insertion','UGB, Saint-Louis',st('À venir','alerte'),'45 inscrits'),('21 nov.','Panel numérique','UCAD, Dakar',st('Tenue','ok'),'4,8 sur 5, 31 avis'),
        ('7 nov.','Droit et entreprise','UADB, Bambey',st('Tenue','ok'),'4,5 sur 5, 18 avis'),('17 oct.','Vos premiers contrats','UT, Thiès',st('Tenue','ok'),'3 avis, synthèse dès 5')]
stb = ''.join(f'<tr><td><b>{a}</b></td><td>{b}<span class="m-sub">{c}</span></td><td>{d}</td><td class="m-doux">{e}</td><td>{btn("Voir",small=True)}</td></tr>' for a,b,c,d,e in sess)
INT['IntSessions.dc.html'] = ('Mes sessions', desk('Mes sessions', R, 'Mes sessions', f'''
{head('Mes sessions', 'Vos interventions passées et à venir, avec la synthèse anonyme des avis.')}
<div class="m-tabs" role="tablist"><button role="tab" aria-selected="true">Toutes <i>8</i></button><button role="tab" aria-selected="false">À venir <i>1</i></button><button role="tab" aria-selected="false">Passées <i>7</i></button></div>
<div class="m-card m-table-wrap"><table class="m-table"><caption>8 sessions</caption><thead><tr><th scope="col">Date</th><th scope="col">Session</th><th scope="col">Statut</th><th scope="col">Avis des étudiants</th><th scope="col"><span class="m-doux">Action</span></th></tr></thead><tbody>{stb}</tbody></table></div>''', 900), 900)

INT['IntProfil.dc.html'] = ('Mon profil', desk('Mon profil', R, 'Mon profil', f'''
{head('Mon profil', 'Ce que voient les universités dans le catalogue. Vos coordonnées restent connues de la Fondation seule.', btn('Voir comme une université')+btn('Enregistrer','accent'))}
<div class="m-grid" style="align-items:flex-start">
<form class="m-card m-form" style="flex:2 1 560px;padding:28px" aria-label="Profil">
<div style="display:flex;gap:16px;align-items:center">{av('AN',0,'m-av--xl')}<div class="m-btns">{btn('Changer la photo',small=True)}<p class="m-aide" style="align-self:center">Photo affichée selon la règle de la Fondation, à définir.</p></div></div>
<div class="m-row"><div class="m-champ" style="flex:1 1 240px"><label for="pn">Prénom et nom</label><input class="m-in" id="pn" value="Aïssatou Ndiaye"></div><div class="m-champ" style="flex:1 1 240px"><label for="me">Métier</label><input class="m-in" id="me" value="Juriste d'entreprise"></div></div>
<div class="m-champ"><label for="bio">Présentation</label><textarea class="m-in" id="bio">Juriste dans une entreprise de télécoms depuis 10 ans. J'aide les étudiants à comprendre le droit au travail, loin des amphis.</textarea><p class="m-aide">300 caractères au plus.</p></div>
<div class="m-champ"><span class="m-l2">Thèmes</span>{tags('Droit','Insertion','Premiers contrats')}{btn('Ajouter un thème',small=True,icon='plus')}</div>
<div class="m-champ"><span class="m-l2">Disponibilités</span><div class="m-pills" role="group" aria-label="Jours"><button aria-pressed="false">Lun</button><button aria-pressed="true">Mer</button><button aria-pressed="false">Jeu</button><button aria-pressed="true">Sam</button></div></div>
</form>
<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="m-card" style="display:flex;flex-direction:column;gap:4px"><p class="m-lab" style="margin-bottom:8px">Préférences</p>
<label class="m-switch"><span>Recevoir les propositions par e-mail</span><input type="checkbox" checked></label>
<label class="m-switch"><span>Visible dans le catalogue</span><input type="checkbox" checked></label>
<label class="m-switch"><span>Je fais une pause</span><input type="checkbox"></label></section>
<section class="m-card" style="display:flex;flex-direction:column;gap:8px"><p class="m-lab">Coordonnées</p><p class="m-aide">Connues de la Fondation seule.</p><p>[e-mail]</p><p>[téléphone]</p>{btn('Modifier',small=True)}</section>
</aside></div>''', 960), 960)

INT['IntMobile.dc.html'] = ('Accueil intervenant (mobile)', mobile('Accueil mobile', f'''
<header style="display:flex;align-items:center;justify-content:space-between;padding:4px 0 16px"><span style="display:flex;align-items:center;gap:10px;font:800 17px 'Schibsted Grotesk',sans-serif">{STAR(20,'#c9400c')}Fondation M</span><button class="m-btn m-btn--petit" aria-label="Notifications" style="height:40px;width:40px;padding:0;justify-content:center">{ic(I['cloche'],18)}</button></header>
<main style="flex:1;display:flex;flex-direction:column;gap:14px">
<h1 style="font:800 28px/32px 'Schibsted Grotesk',sans-serif">Bonjour Aïssatou</h1>
<section class="m-card" style="padding:18px;display:flex;flex-direction:column;gap:12px;border:2px solid var(--accent)">
<div class="m-hd" style="margin:0"><p class="m-lab">Nouvelle proposition</p>{st('Sous 36 h','alerte')}</div>
<b style="font-size:17px">Droit du travail, UCAD</b><p class="m-aide" style="font-size:14px">Jeudi 18 décembre, 10 h. 60 étudiants de master 1.</p>
<button class="m-btn m-btn--accent" style="height:48px;justify-content:center">Voir et répondre</button></section>
<section class="m-card" style="padding:18px;display:flex;flex-direction:column;gap:8px"><p class="m-lab">Prochaine session</p><b>Droit et insertion</b><p class="m-aide" style="font-size:14px">Mer. 3 déc., 15 h, UGB</p></section>
<section class="m-card" style="padding:18px;display:flex;justify-content:space-between"><div><p class="m-lab">Étudiants rencontrés</p><p class="m-big" style="font-size:28px">312</p></div><div><p class="m-lab">Note</p><p class="m-big" style="font-size:28px">4,6</p></div></section>
</main>
<nav class="m-tabbar" aria-label="Navigation"><a href="#" aria-current="page">{ic(I['accueil'],22)}Accueil</a><a href="#">{ic(I['propo'],22)}Propositions</a><a href="#">{ic(I['sessions'],22)}Sessions</a><a href="#">{ic(I['profil'],22)}Profil</a></nav>'''), 844)

# ---------- Etudiant ----------
ET = {}
ET['EtuMerci.dc.html'] = ('Merci (après l\'avis)', mobile('Merci', f'''
<header style="display:flex;align-items:center;gap:10px;font:800 17px/22px 'Schibsted Grotesk',sans-serif;padding:4px 4px 20px">{STAR(20,'#c9400c')}Fondation M</header>
<main style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:20px;text-align:center;align-items:center">
<span class="m-ico" style="width:72px;height:72px;background:#fbe9e1">{ic(I['check'],32,'#c9400c',2.2)}</span>
<h1 style="font:800 30px/34px 'Schibsted Grotesk',sans-serif">Merci pour ton avis</h1>
<p style="color:var(--ink2);font-size:16px;line-height:24px;max-width:300px">Il aide la Fondation à choisir les prochains intervenants. Il reste anonyme.</p>
<div class="m-card" style="padding:18px;text-align:left;width:100%;display:flex;flex-direction:column;gap:6px"><p class="m-lab">Envie d'aller plus loin ?</p><p>Parle de ton projet avec le service d'orientation de ton université.</p></div>
</main>
<p class="m-aide" style="text-align:center">Tu peux fermer cette page.</p>'''), 844)

ET['EtuFerme.dc.html'] = ('Lien d\'évaluation fermé', mobile('Lien fermé', f'''
<header style="display:flex;align-items:center;gap:10px;font:800 17px/22px 'Schibsted Grotesk',sans-serif;padding:4px 4px 20px">{STAR(20,'#c9400c')}Fondation M</header>
<main style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:20px;text-align:center;align-items:center">
<span class="m-ico" style="width:72px;height:72px">{ic(I['horloge'],32)}</span>
<h1 style="font:800 28px/32px 'Schibsted Grotesk',sans-serif">Les avis sont fermés pour cette session</h1>
<p style="color:var(--ink2);font-size:16px;line-height:24px;max-width:300px">On recueille les avis pendant 7 jours après la session. Celle du 3 décembre est terminée.</p>
<p class="m-aide">Une question ? Demande au service d'orientation de ton université.</p>
</main>'''), 844)

# ---------- Acces ----------
AC = {}
side = lambda t, p: f'''<aside class="m-auth-side"><span style="display:flex;align-items:center;gap:10px;font:800 20px 'Schibsted Grotesk',sans-serif">{STAR(24)}Fondation M</span>
<div style="display:flex;flex-direction:column;gap:16px"><h2>{t}</h2><p>{p}</p></div><p style="font-size:13px">Plateforme pilote 2026, universités du Sénégal.</p></aside>'''

AC['Connexion.dc.html'] = ('Connexion', doc('Connexion', f'''<div class="m-auth">{side('Chaque jeune est une étoile à révéler.', 'Des professionnels engagés accompagnent les étudiants dans leurs choix. La Fondation fait le lien.')}
<main class="m-auth-main"><form class="m-auth-card" aria-label="Connexion">
<div><h1 class="m-h1">Se connecter</h1><p class="m-sous">Universités, intervenants et équipe de la Fondation.</p></div>
<div class="m-champ"><label for="em">Adresse e-mail</label><input class="m-in" id="em" type="email" autocomplete="email"></div>
<div class="m-champ"><label for="pw">Mot de passe</label><input class="m-in" id="pw" type="password" autocomplete="current-password"><a href="#" class="m-aide" style="align-self:flex-end;border-bottom:1px solid currentColor">Mot de passe oublié</a></div>
<button class="m-btn m-btn--accent" type="submit" style="height:48px;justify-content:center">Se connecter</button>
<hr class="m-sep"><p style="text-align:center">Pas encore de compte ? <a href="#" style="font-weight:700;border-bottom:1px solid currentColor">Créer un compte</a></p>
<p class="m-aide" style="text-align:center">Étudiant ? Tu n'as pas besoin de compte : scanne le QR code en fin de session.</p>
</form></main></div>''', 1440, 900), 900)

AC['InscriptionChoix.dc.html'] = ('Inscription : choisir son profil', doc('Inscription', f'''<div class="m-auth">{side('Rejoindre la plateforme', 'Chaque compte est vérifié par la Fondation avant d\'être activé.')}
<main class="m-auth-main"><form class="m-auth-card" aria-label="Choix du profil">
<div><h1 class="m-h1">Créer un compte</h1><p class="m-sous">Vous êtes :</p></div>
<label class="m-choice"><input type="radio" name="p" checked><span><b>Une université</b><p>Vous demandez des intervenants pour vos étudiants et suivez les sessions.</p></span></label>
<label class="m-choice"><input type="radio" name="p"><span><b>Un professionnel</b><p>Vous partagez votre expérience bénévolement lors de sessions organisées par la Fondation.</p></span></label>
<button class="m-btn m-btn--accent" type="button" style="height:48px;justify-content:center">Continuer</button>
<p style="text-align:center">Déjà inscrit ? <a href="#" style="font-weight:700;border-bottom:1px solid currentColor">Se connecter</a></p>
</form></main></div>''', 1440, 900), 900)

AC['InscriptionIntervenant.dc.html'] = ('Inscription intervenant, étape 2', doc('Inscription intervenant', f'''<div class="m-auth">{side('Partagez votre parcours', 'Une heure de votre temps peut changer la trajectoire d\'un étudiant.')}
<main class="m-auth-main"><form class="m-auth-card m-form" style="max-width:520px" aria-label="Inscription intervenant">
<div><p class="m-lab" style="margin-bottom:10px">Étape 2 sur 3</p><ol class="m-steps" aria-label="Progression"><li data-e="fait">Compte</li><li data-e="cours" aria-current="step">Parcours</li><li>Engagement</li></ol></div>
<h1 class="m-h1">Votre parcours</h1>
<div class="m-champ"><label for="mt">Métier actuel</label><input class="m-in" id="mt" placeholder="Exemple : pharmacienne d'officine"></div>
<div class="m-champ"><label for="ex">Années d'expérience</label><select class="m-in" id="ex"><option>5 à 10 ans</option></select></div>
<div class="m-champ"><span class="m-l2">Thèmes que vous pouvez aborder</span><div class="m-pills" role="group" aria-label="Thèmes"><button type="button" aria-pressed="true">Santé</button><button type="button" aria-pressed="false">Numérique</button><button type="button" aria-pressed="true">Entrepreneuriat</button><button type="button" aria-pressed="false">Droit</button><button type="button" aria-pressed="false">Insertion</button></div></div>
<div class="m-champ"><label for="mo">Pourquoi voulez-vous intervenir ?</label><textarea class="m-in" id="mo"></textarea></div>
<div style="display:flex;justify-content:space-between;gap:12px">{btn('Retour')}{btn('Continuer','accent')}</div>
</form></main></div>''', 1440, 960), 960)

AC['CompteAttente.dc.html'] = ('Compte en attente de validation', doc('Compte en attente', f'''<div class="m-auth">{side('Merci de nous rejoindre', 'La Fondation vérifie chaque profil pour garantir la qualité des sessions.')}
<main class="m-auth-main"><div class="m-auth-card" style="text-align:center;align-items:center">
<span class="m-ico" style="width:72px;height:72px;background:#fbe9e1">{ic(I['horloge'],32,'#c9400c',2)}</span>
<h1 class="m-h1">Votre profil est en cours de vérification</h1>
<p class="m-sous" style="margin:0">La Fondation vous répond sous 48 à 72 h. Elle peut vous proposer un court entretien avant de valider votre profil.</p>
<div class="m-card" style="width:100%;text-align:left"><ol class="m-frise"><li data-e="fait"><b>Inscription reçue</b><small>Aujourd'hui</small></li><li data-e="cours"><b>Vérification par la Fondation</b><small>Sous 48 à 72 h</small></li><li data-e="avenir"><b>Profil activé</b><small>Vous recevez un e-mail</small></li></ol></div>
{btn('Compléter mon profil en attendant')}
</div></main></div>''', 1440, 900), 900)
