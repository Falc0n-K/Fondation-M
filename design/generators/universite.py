from base import *
R = 'universite'
B = {}
PRE = [('Demande.dc.html', 'Demande, étape 2 : le besoin', 1440, 1100)]

def steps(n):
    labs = ['Votre université', 'Le besoin', "L'intervenant", 'Envoi']
    li = []
    for i, l in enumerate(labs, 1):
        e = ' data-e="fait"' if i < n else (' data-e="cours" aria-current="step"' if i == n else '')
        li.append(f'<li{e}>{l}</li>')
    return f'<div><p class="m-lab" style="margin-bottom:10px">Étape {n} sur 4</p><ol class="m-steps" aria-label="Progression">{"".join(li)}</ol></div>'

def aside_next():
    return f'''<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<div class="m-card" style="display:flex;flex-direction:column;gap:16px"><p class="m-lab">Ce qui se passe ensuite</p>
<ol class="m-ol"><li>La Fondation étudie votre demande.</li><li>Elle vous propose un intervenant adapté.</li><li>Vous confirmez, la session est planifiée.</li></ol>
<div class="m-delai">{ic(I['horloge'],18,'#c9400c',2)}Réponse sous 48 à 72 h</div></div>
<div class="m-info" role="note">{STAR(20,'#c9400c')}<div><b>Un seul interlocuteur</b><p>Vous n'êtes jamais en contact direct avec l'intervenant. La Fondation relaie tous les échanges.</p></div></div>
</aside>'''

def form_page(n, form, title='Demander un intervenant'):
    return f'''{ariane('Mes demandes','Nouvelle demande')}
<header><h1 class="m-h1">{title}</h1><p class="m-sous">Décrivez votre besoin. La Fondation étudie votre demande et vous propose l'intervenant le plus adapté.</p></header>
{steps(n)}
<div class="m-grid" style="align-items:flex-start">
<form class="m-card m-form" style="flex:2 1 560px;min-width:0;padding:28px" aria-label="Formulaire de demande">{form}</form>
{aside_next()}
</div>'''

nav = lambda nxt: f'<hr class="m-sep"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px">{btn("Retour")}{btn(nxt,"accent")}</div>'

# U1 Accueil
B['UnivAccueil.dc.html'] = ('Accueil de l\'université', desk('Accueil université', R, 'Accueil', f'''
{head('Bonjour Moussa', 'Université Gaston Berger, Saint-Louis.', btn('Voir les intervenants')+btn('Demander un intervenant','accent',icon='plus'))}
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Demandes en cours</p><div class="m-kpi" style="margin-top:4px"><span>{ic(I['demandes'])}En cours</span><b>2</b></div></div>
<div class="m-card m-kpi2"><p class="m-lab">Sessions cette année</p><p class="m-big">6</p><p class="m-evol">Exemple de valeur</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Étudiants présents</p><p class="m-big">284</p><p class="m-evol">Note moyenne 4,6 sur 5</p></div>
</div>
<div class="m-grid">
<section class="m-card" style="flex:2 1 520px;min-width:0"><div class="m-hd"><p class="m-lab">Mes demandes</p>{btn('Tout voir',small=True)}</div>
<div class="m-ligne">{av('MS',0)}<p class="m-n">Métiers de la santé</p><p class="m-t">4 déc., 14 h</p><p class="m-s m-doux">La Fondation choisit</p>{btn('Suivre',small=True)}</div>
<div class="m-ligne">{av('DR',1)}<p class="m-n">Droit et insertion</p><p class="m-t">3 déc., 15 h</p><p class="m-s m-ok">Confirmée</p>{btn('Voir',small=True)}</div>
<div class="m-ligne">{av('CV',2)}<p class="m-n">Atelier CV</p><p class="m-t">Janvier</p><p class="m-s m-alerte">À confirmer</p>{btn('Répondre',small=True)}</div>
</section>
<section class="m-card m-insight" style="flex:1 1 320px"><p class="m-lab">Prochaine session</p>
<div class="m-rows" style="display:flex;flex-direction:column;gap:12px;padding-top:16px">
<b style="font:800 20px/26px 'Schibsted Grotesk',sans-serif">Droit et insertion</b>
<div class="m-meta" style="flex-direction:column;gap:8px"><span>{ic(I['cal'],16)}Mercredi 3 décembre, 15 h</span><span>{ic(I['lieu'],16)}Amphithéâtre A</span><span>{ic(I['profil'],16)}Aïssatou Ndiaye, juriste</span></div>
<div class="m-btns">{btn('Afficher le QR code',small=True,icon='qr')}{btn('Feuille de présence',small=True)}</div>
</div></section>
</div>''', 900), 900)

# U2 Mes demandes vide
B['UnivDemandesVide.dc.html'] = ('Mes demandes (état vide)', desk('Mes demandes vide', R, 'Mes demandes', f'''
{head('Mes demandes')}
<div class="m-tabs" role="tablist"><button role="tab" aria-selected="true">En cours <i>0</i></button><button role="tab" aria-selected="false">Passées <i>0</i></button></div>
<section class="m-card m-vide"><span class="m-ico">{ic(I['demandes'],26)}</span><h2 class="m-h2">Aucune demande pour l'instant</h2>
<p>Dites à la Fondation de quoi vos étudiants ont besoin. Elle vous propose un professionnel sous 48 à 72 h.</p>{btn('Demander un intervenant','accent',icon='plus')}</section>''', 900), 900)

# U3 Etape 1
B['UnivDemande1.dc.html'] = ('Demande, étape 1 : votre université', desk('Demande étape 1', R, 'Mes demandes', form_page(1, f'''
<div class="m-champ"><label for="etab">Établissement</label><input class="m-in" id="etab" value="Université Gaston Berger" readonly><p class="m-aide">Rattaché à votre compte, validé par la Fondation.</p></div>
<div class="m-row"><div class="m-champ" style="flex:1 1 240px"><label for="ufr">UFR ou département</label><input class="m-in" id="ufr" value="UFR Sciences de la santé"></div>
<div class="m-champ" style="flex:1 1 240px"><label for="camp">Campus</label><select class="m-in" id="camp"><option>Saint-Louis, campus principal</option></select></div></div>
<div class="m-champ"><label for="ref">Personne qui suit la demande</label><input class="m-in" id="ref" value="Moussa Sarr, chargé de l'orientation"><p class="m-aide">La Fondation vous écrit sur la plateforme et par e-mail.</p></div>
{nav('Continuer')}'''), 1000), 1000)

# U4 Etape 3
cat = [('FS','Fatou Sow','Médecin urgentiste','Santé','Orientation',0),('KB','Khady Ba','Pharmacienne','Pharmacie','Entrepreneuriat',1)]
B['UnivDemande3.dc.html'] = ('Demande, étape 3 : l\'intervenant', desk('Demande étape 3', R, 'Mes demandes', form_page(3, f'''
<fieldset class="m-fs"><legend>Qui choisit l'intervenant ?</legend>
<label class="m-choice"><input type="radio" name="qui"><span><b>La Fondation</b><p>Elle choisit le profil le plus adapté parmi ses intervenants validés.</p></span></label>
<label class="m-choice"><input type="radio" name="qui" checked><span><b>Je choisis dans le catalogue</b><p>La Fondation vérifie sa disponibilité et vous propose une autre personne si besoin.</p></span></label>
</fieldset>
<div class="m-champ"><span class="m-l2">Votre choix</span>
<label class="m-search" style="min-width:0">{ic(I['recherche'],16)}<input type="search" aria-label="Rechercher un intervenant" placeholder="Métier, thème"></label></div>
<div class="m-cards" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">
{''.join(f'<label class="m-choice" style="flex-direction:column"><span style="display:flex;gap:12px;align-items:center;width:100%"><input type="radio" name="int"{" checked" if i==0 else ""}>{av(a,n,"m-av--l")}<span><b>{b}</b><p>{c}</p></span></span>{tags(d,e)}</label>' for i,(a,b,c,d,e,n) in enumerate(cat))}
</div>
<p class="m-aide">Aucune coordonnée n'est affichée : la Fondation organise tout.</p>
{nav('Continuer')}'''), 1060), 1060)

# U5 Etape 4 recap
B['UnivDemande4.dc.html'] = ('Demande, étape 4 : envoi', desk('Demande étape 4', R, 'Mes demandes', form_page(4, f'''
<p class="m-lab">Vérifiez avant d'envoyer</p>
<dl class="m-dl"><dt>Établissement</dt><dd>Université Gaston Berger, UFR Sciences de la santé</dd><dt>Thème</dt><dd>Métiers de la santé</dd><dt>Public</dt><dd>Une promotion entière, 40 places</dd><dt>Date souhaitée</dt><dd>Jeudi 4 décembre, 14 h</dd><dt>Intervenant</dt><dd>Fatou Sow, médecin urgentiste (souhait)</dd><dt>Documents</dt><dd>programme-promotion.pdf</dd></dl>
<div class="m-btns">{btn('Modifier le besoin',small=True)}{btn("Modifier l'intervenant",small=True)}</div>
<label class="m-check" style="border-top:1px solid var(--line)"><input type="checkbox" checked><span style="font-weight:500">J'accepte que la Fondation relaie tous les échanges avec l'intervenant.</span></label>
<hr class="m-sep"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px">{btn('Retour')}{btn('Envoyer la demande','accent',icon='propo')}</div>'''), 1000), 1000)

# U6 Confirmation
B['UnivConfirmation.dc.html'] = ('Demande envoyée', desk('Demande envoyée', R, 'Mes demandes', f'''
<section class="m-card m-vide" style="max-width:640px;margin:40px auto 0;padding:48px 40px">
<span class="m-ico" style="background:#fbe9e1">{ic(I['check'],28,'#c9400c',2.2)}</span>
<h1 class="m-h1">Votre demande est envoyée</h1>
<p style="font-size:16px;line-height:24px">La Fondation l'étudie et vous répond sous 48 à 72 h, sur la plateforme et par e-mail. Demande n° 0142.</p>
<div class="m-delai">{ic(I['horloge'],18,'#c9400c',2)}Réponse au plus tard le vendredi 14 novembre</div>
{btn('Suivre ma demande','accent')}
</section>''', 900), 900)

# U7 Catalogue
people = [('FS','Fatou Sow','Médecin urgentiste','Santé','Orientation','Dakar',0),('MD','Mamadou Diallo','Infirmier chef','Soins','Métiers du soin','Saint-Louis',2),
          ('IN','Ibrahima Ndoye','Développeur, fondateur','Numérique','Entrepreneuriat','Dakar',1),('AN','Aïssatou Ndiaye','Juriste d\'entreprise','Droit','Insertion','Saint-Louis',0),
          ('OF','Omar Fall','Ingénieur agronome','Agronomie','Environnement','Kaolack',2),('RG','Rokhaya Gueye','DRH','CV et entretien','Insertion','Thiès',1)]
cards = ''.join(f'<article class="m-card m-pc"><div class="m-pc-top">{av(a,n,"m-av--l")}<div><b>{b}</b><span>{c}</span></div></div>{tags(d,e)}<div class="m-meta"><span>{ic(I["lieu"],14)}{f}</span></div>{btn("Demander cet intervenant",small=True)}</article>' for a,b,c,d,e,f,n in people)
B['UnivCatalogue.dc.html'] = ('Catalogue des intervenants', desk('Catalogue', R, 'Intervenants', f'''
{head('Intervenants', 'Des professionnels validés par la Fondation. Vous choisissez un profil, la Fondation organise tout.')}
<div class="m-toolbar"><label class="m-search">{ic(I['recherche'],16)}<input type="search" aria-label="Rechercher" placeholder="Métier, thème, ville"></label>
<div class="m-pills" role="group" aria-label="Thème"><button aria-pressed="true">Tous</button><button aria-pressed="false">Santé</button><button aria-pressed="false">Numérique</button><button aria-pressed="false">Insertion</button><button aria-pressed="false">Droit</button></div></div>
<div class="m-cards">{cards}</div>
<div class="m-info">{ic(I['info'],20)}<div><b>Pourquoi pas de téléphone ?</b><p>Pour garantir le cadre de chaque intervention, la Fondation reste votre seul interlocuteur.</p></div></div>''', 960), 960)

# U8 Detail demande universite
B['UnivDemandeDetail.dc.html'] = ('Suivi d\'une demande', desk('Suivi de demande', R, 'Mes demandes', f'''
{ariane('Mes demandes','Atelier CV et entretien')}
{head('Atelier CV et entretien', 'Demande 0151, envoyée le 6 novembre.', btn('Annuler la demande'))}
<div class="m-grid" style="align-items:flex-start">
<div style="flex:2 1 560px;display:flex;flex-direction:column;gap:20px">
<section class="m-card" style="display:flex;flex-direction:column;gap:16px;border:2px solid var(--accent)">
<div class="m-hd"><p class="m-lab">La Fondation vous propose</p>{st('À confirmer','alerte')}</div>
<div class="m-pc-top">{av('RG',1,'m-av--l')}<div><b>Rokhaya Gueye</b><span>Directrice des ressources humaines, 15 sessions, note 4,9 sur 5</span></div></div>
{tags('CV et entretien','Insertion')}
<dl class="m-dl"><dt>Date proposée</dt><dd>Mercredi 14 janvier, 10 h</dd><dt>Format</dt><dd>Atelier, 25 étudiants</dd></dl>
<div class="m-btns">{btn('Demander un autre créneau')}{btn('Confirmer la session','accent',icon='check')}</div>
<p class="m-aide">Merci de répondre avant le 15 novembre, 18 h.</p></section>
<section class="m-card"><p class="m-lab" style="margin-bottom:12px">Votre demande</p>
<dl class="m-dl"><dt>Thème</dt><dd>Atelier CV et entretien</dd><dt>Public</dt><dd>Petit groupe, 25 places</dd><dt>Souhait</dt><dd>Janvier, en matinée</dd></dl></section>
</div>
<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="m-card"><p class="m-lab" style="margin-bottom:16px">Historique</p>
<ol class="m-frise"><li data-e="fait"><b>Demande envoyée</b><small>6 nov., 11 h</small></li><li data-e="fait"><b>Prise en charge</b><small>Coordination de la Fondation, 7 nov.</small></li><li data-e="fait"><b>Intervenante confirmée</b><small>Rokhaya Gueye, 12 nov.</small></li><li data-e="cours"><b>Votre confirmation</b><small>En attente</small></li><li data-e="avenir"><b>Session planifiée</b><small>À venir</small></li></ol></section>
<section class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">Écrire à la Fondation</p><textarea class="m-in" aria-label="Message à la Fondation" placeholder="Une question sur cette demande"></textarea>{btn('Envoyer le message',small=True)}</section>
</aside></div>''', 960), 960)

# U9 QR a projeter
B['UnivQR.dc.html'] = ('QR code à projeter', desk('QR code', R, 'Sessions', f'''
{ariane('Sessions','Droit et insertion')}
{head('Droit et insertion', 'Mercredi 3 décembre, 15 h, amphithéâtre A, avec Aïssatou Ndiaye.', btn('Plein écran',icon='qr')+btn('Télécharger',icon='dl'))}
<div class="m-tabs" role="tablist"><button role="tab" aria-selected="false">Détails</button><button role="tab" aria-selected="false">Présence</button><button role="tab" aria-selected="true">Évaluation</button></div>
<div class="m-grid" style="align-items:stretch">
<section class="m-card" style="flex:1 1 520px;display:flex;flex-direction:column;align-items:center;gap:20px;padding:40px">
<p class="m-lab">À projeter en fin de session</p>
<h2 style="font:800 34px/40px 'Schibsted Grotesk',sans-serif;text-align:center">Donne ton avis en 1 minute</h2>
<div class="m-qr" style="border:1px solid var(--line)"><svg width="220" height="220" viewBox="0 0 29 29" role="img" aria-label="QR code de l'évaluation"><rect width="29" height="29" fill="#fff"/><g fill="#23003f"><rect x="1" y="1" width="7" height="7"/><rect x="21" y="1" width="7" height="7"/><rect x="1" y="21" width="7" height="7"/></g><g fill="#fff"><rect x="2" y="2" width="5" height="5"/><rect x="22" y="2" width="5" height="5"/><rect x="2" y="22" width="5" height="5"/></g><g fill="#23003f"><rect x="3" y="3" width="3" height="3"/><rect x="23" y="3" width="3" height="3"/><rect x="3" y="23" width="3" height="3"/><path d="M10 1h2v2h-2zM13 2h2v3h-2zM10 5h3v2h-3zM16 1h3v2h-3zM17 4h2v3h-2zM10 9h2v2h-2zM13 8h3v2h-3zM18 9h2v3h-2zM21 10h3v2h-3zM25 9h3v2h-3zM1 10h3v2H1zM5 11h3v2H5zM9 13h3v3H9zM14 12h2v2h-2zM17 13h3v2h-3zM22 14h2v3h-2zM26 13h2v2h-2zM2 15h2v3H2zM6 16h2v2H6zM12 17h3v2h-3zM16 16h2v3h-2zM20 18h3v2h-3zM25 17h3v3h-3zM10 20h2v3h-2zM13 21h3v2h-3zM18 21h2v2h-2zM21 22h3v3h-3zM26 22h2v2h-2zM10 25h3v3h-3zM15 24h2v4h-2zM19 25h2v2h-2zM23 26h3v2h-3z"/></g></svg></div>
<p style="font-weight:700;font-size:18px">fondation-m.sn/avis/K7P2</p>
<p class="m-aide" style="font-size:14px;text-align:center;max-width:420px">L'avis est anonyme. Le lien ferme 7 jours après la session.</p>
</section>
<aside style="flex:0 1 340px;display:flex;flex-direction:column;gap:20px">
<section class="m-card m-kpi2"><p class="m-lab">Avis reçus</p><p class="m-big">23</p><p class="m-evol">Sur 41 présents</p><div class="m-bar m-bar--a" style="margin-top:6px"><span style="width:56%"></span></div></section>
<section class="m-card" style="display:flex;flex-direction:column;gap:8px"><p class="m-lab">Fermeture</p><p>Mercredi 10 décembre, 15 h</p>{btn('Fermer maintenant',small=True)}</section>
</aside></div>''', 900), 900)

# U11 Bilan de session
B['UnivBilan.dc.html'] = ('Bilan d\'une session', desk('Bilan de session', R, 'Évaluations', f'''
{ariane('Évaluations','Droit et insertion')}
{head('Bilan : droit et insertion', 'Session du 3 décembre avec Aïssatou Ndiaye. Synthèse anonyme des avis.', btn('Télécharger le bilan',icon='dl'))}
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Présents</p><p class="m-big">41</p><p class="m-evol">Sur 45 inscrits</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Avis</p><p class="m-big">23</p><p class="m-evol">Taux de réponse 56 %</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Note moyenne</p><p class="m-big">4,6</p><p class="m-evol">« Y voir plus clair »</p></div>
</div>
<div class="m-grid" style="align-items:flex-start">
<section class="m-card" style="flex:1 1 400px;display:flex;flex-direction:column;gap:10px"><p class="m-lab" style="margin-bottom:6px">Répartition des notes</p>
<div class="m-hbar"><span>5</span><div class="m-bar"><span style="width:65%"></span></div><b>15</b></div>
<div class="m-hbar"><span>4</span><div class="m-bar"><span style="width:26%"></span></div><b>6</b></div>
<div class="m-hbar"><span>3</span><div class="m-bar"><span style="width:9%"></span></div><b>2</b></div>
<div class="m-hbar"><span>2</span><div class="m-bar"><span style="width:0"></span></div><b>0</b></div>
<div class="m-hbar"><span>1</span><div class="m-bar"><span style="width:0"></span></div><b>0</b></div></section>
<section class="m-card" style="flex:1 1 400px;display:flex;flex-direction:column;gap:10px"><p class="m-lab" style="margin-bottom:6px">Ce que les étudiants ont dit</p>
<p class="m-quote">Je ne savais pas qu'un juriste pouvait travailler en entreprise.<small>Anonyme</small></p>
<p class="m-quote">Les exemples de contrats étaient utiles.<small>Anonyme</small></p>
<p class="m-aide">Les commentaires sont relus par la Fondation avant d'être partagés.</p></section>
</div>''', 900), 900)

# U10 Feuille de presence (mobile)
names = ['Awa Ba','Babacar Cissé','Coumba Diop','Daouda Faye','Fanta Gaye','Ibou Kane','Mariama Ly','Ndèye Mbaye']
absent = {3, 6}
rows = ''.join(f'<label class="m-check"><input type="checkbox"{"" if i in absent else " checked"}><span>{n}</span><small class="m-aide">{"Absent" if i in absent else "Présent"}</small></label>' for i,n in enumerate(names))
B['UnivPresence.dc.html'] = ('Feuille de présence (mobile)', mobile('Feuille de présence', f'''
<header style="display:flex;align-items:center;gap:12px;padding:4px 0 16px">{btn('',small=True,icon='retour').replace('type="button">','type="button" aria-label="Retour">')}<div><p class="m-lab">Droit et insertion</p><b>Mercredi 3 déc., 15 h</b></div></header>
<main style="flex:1;display:flex;flex-direction:column;gap:14px;min-height:0">
<div class="m-card" style="padding:16px;display:flex;justify-content:space-between;align-items:center"><div><p class="m-lab">Présents</p><p class="m-big" style="font-size:28px">43 <span style="font-size:15px;color:var(--ink2)">sur 45</span></p></div>{st('2 absents','doux')}</div>
<p class="m-aide">Tout le monde est coché par défaut. Décochez seulement les absents.</p>
<label class="m-search" style="min-width:0">{ic(I['recherche'],16)}<input type="search" aria-label="Chercher un étudiant" placeholder="Chercher un nom"></label>
<div class="m-card" style="padding:4px 16px;overflow:hidden;flex:1">{rows}</div>
<button class="m-btn m-btn--accent" style="height:52px;justify-content:center;width:100%;font-size:15px">Enregistrer la présence</button>
</main>'''), 844)
