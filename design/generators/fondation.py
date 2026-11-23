from base import *
R = 'fondation'
B = {}

# F2 File des demandes
rows = [
 ('UG','UGB','Université Gaston Berger','Métiers de la santé','Université vers Fondation','4 déc., 14 h',st('Dans 6 h','alerte'),0),
 ('UA','UASZ','Université Assane Seck','Atelier CV et entretien','Université vers Fondation','10 déc., 9 h',st('À traiter','alerte'),2),
 ('AN','A. Ndiaye','Intervenante','Proposer un atelier à l\'UCAD','Intervenant vers université','Janvier',st('En attente','doux'),1),
 ('UC','UCAD','Université Cheikh Anta Diop','Panel entrepreneuriat','Panel de la Fondation','12 déc., 15 h',st('En attente de l\'université','doux'),1),
 ('UB','UADB','Université Alioune Diop','Orientation après la licence','Université vers Fondation','28 nov., 10 h',st('Confirmée','ok'),0),
 ('UT','UT','Université de Thiès','Conférence numérique','Université vers Fondation','26 nov., 16 h',st('Confirmée','ok'),2),
 ('US','USSEIN','Univ. du Sine Saloum','Métiers de l\'agronomie','Université vers Fondation','2 déc., 11 h',st('Annulée','alerte'),1),
]
tr = ''.join(f'''<tr><td><span class="m-who">{av(a,n)}<span>{b}<span class="m-sub">{c}</span></span></span></td><td>{d}</td><td class="m-doux">{e}</td><td>{f}</td><td>{g}</td><td>{btn("Ouvrir",small=True)}</td></tr>''' for a,b,c,d,e,f,g,n in rows)
B['Demandes.dc.html'] = ('File des demandes', desk('File des demandes', R, 'Demandes', f'''
{head('Demandes', 'Toutes les demandes qui passent par la Fondation. Réponse attendue sous 48 à 72 h.', btn('Exporter',icon='dl')+btn('Créer un panel','accent',icon='plus'))}
<div class="m-tabs" role="tablist" aria-label="Statut">
<button role="tab" aria-selected="true">Toutes <i>42</i></button><button role="tab" aria-selected="false">À traiter <i>7</i></button><button role="tab" aria-selected="false">En attente <i>9</i></button><button role="tab" aria-selected="false">Confirmées <i>23</i></button><button role="tab" aria-selected="false">Annulées <i>3</i></button>
</div>
<div class="m-toolbar">
<label class="m-search">{ic(I['recherche'],16)}<input type="search" aria-label="Rechercher une demande" placeholder="Université, thème, intervenant"></label>
<div class="m-pills" role="group" aria-label="Type de demande"><button aria-pressed="true">Tous les types</button><button aria-pressed="false">Universités</button><button aria-pressed="false">Intervenants</button><button aria-pressed="false">Panels</button></div>
</div>
<div class="m-card m-table-wrap">
<table class="m-table"><caption>42 demandes</caption>
<thead><tr><th scope="col">Demandeur</th><th scope="col">Thème</th><th scope="col">Type</th><th scope="col">Date souhaitée</th><th scope="col">Statut</th><th scope="col"><span class="m-doux">Action</span></th></tr></thead>
<tbody>{tr}</tbody></table>
<div class="m-pag"><span>1 à 7 sur 42</span><div>{btn("Précédente",small=True)}{btn("Suivante",small=True)}</div></div>
</div>''', 900), 900)

# F3 Détail demande
cands = [('FS','Fatou Sow','Médecin urgentiste, Dakar','Santé publique','Orientation',0,'12 sessions, note 4,7'),
         ('MD','Mamadou Diallo','Infirmier chef, Saint-Louis','Soins infirmiers','Métiers du soin',2,'5 sessions, note 4,5'),
         ('KB','Khady Ba','Pharmacienne','Pharmacie','Entrepreneuriat',1,'Nouvelle intervenante')]
cc = ''.join(f'''<label class="m-choice"><input type="radio" name="int"{' checked' if i==0 else ''}><span style="flex:1;display:flex;gap:12px;align-items:flex-start">{av(a,n,'m-av--l')}<span style="flex:1"><b>{b}</b><p>{c}</p><span class="m-meta" style="margin-top:6px"><span>{g}</span></span></span></span>{tags(d,e)}</label>''' for i,(a,b,c,d,e,n,g) in enumerate(cands))
detail_main = f'''
{ariane('Demandes','Demande 0142')}
{head('Métiers de la santé', 'Université Gaston Berger, demande 0142, reçue le 11 novembre à 8 h.', btn('Décliner la demande')+btn('Proposer l\'intervenant','accent',icon='propo'))}
<div class="m-delai" style="align-self:flex-start">{ic(I['horloge'],18,'#c9400c',2)}Échéance dans 6 h : réponse promise sous 72 h</div>
<div class="m-grid" style="align-items:flex-start">
<div style="flex:2 1 560px;min-width:0;display:flex;flex-direction:column;gap:20px">
<section class="m-card" style="display:flex;flex-direction:column;gap:16px">
<p class="m-lab">La demande</p>
<dl class="m-dl"><dt>Thème</dt><dd>Métiers de la santé</dd><dt>Public</dt><dd>Une promotion entière, licence 2</dd><dt>Places</dt><dd>40</dd><dt>Date souhaitée</dt><dd>Jeudi 4 décembre, 14 h (heure de Dakar)</dd><dt>Lieu</dt><dd>Amphithéâtre B, campus de Saint-Louis</dd><dt>Documents</dt><dd>programme-promotion.pdf</dd></dl>
<hr class="m-sep"><p class="m-lab">Précisions de l'université</p>
<p class="m-quote">Nos étudiants hésitent entre médecine, soins infirmiers et pharmacie. Nous aimerions un regard concret sur le quotidien de ces métiers.</p>
</section>
<section class="m-card" style="display:flex;flex-direction:column;gap:14px">
<div class="m-hd"><p class="m-lab">Intervenants compatibles</p>{btn("Voir tout le catalogue",small=True)}</div>
{cc}
</section>
</div>
<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="m-card"><p class="m-lab" style="margin-bottom:16px">Historique</p>
<ol class="m-frise">
<li data-e="fait"><b>Demande envoyée</b><small>Université Gaston Berger, 11 nov., 8 h</small></li>
<li data-e="fait"><b>Prise en charge</b><small>Awa Diop, coordination, 11 nov., 10 h</small></li>
<li data-e="cours"><b>Choix de l'intervenant</b><small>En cours</small></li>
<li data-e="avenir"><b>Confirmation de l'intervenant</b><small>À venir</small></li>
<li data-e="avenir"><b>Session planifiée</b><small>À venir</small></li>
</ol></section>
<section class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">Note interne</p>
<textarea class="m-in" aria-label="Note interne" placeholder="Visible par l'équipe de la Fondation seulement"></textarea>{btn("Ajouter la note",small=True)}</section>
</aside>
</div>'''
B['DemandeDetail.dc.html'] = ('Détail d\'une demande', desk('Détail d\'une demande', R, 'Demandes', detail_main, 1080), 1080)

# F4 Fenetre de confirmation
modal = f'''<div style="position:relative">
<div class="m" style="min-height:1080px;filter:none">{sidebar(R,'Demandes')}<main class="m-main">{detail_main}</main></div>
<div class="m-overlay" role="presentation">
<div class="m-modal" role="dialog" aria-modal="true" aria-labelledby="mt">
<h2 class="m-h2" id="mt">Proposer Fatou Sow à l'intervention ?</h2>
<p style="color:var(--ink2)">Fatou Sow reçoit la proposition pour la session « Métiers de la santé » du 4 décembre à l'Université Gaston Berger. Elle a 48 h pour répondre. L'université n'est prévenue qu'après sa confirmation.</p>
<div class="m-champ"><label for="msg">Message pour l'intervenante (facultatif)</label><textarea class="m-in" id="msg">Bonjour Fatou, une promotion de L2 aimerait découvrir les métiers de la santé.</textarea></div>
<div style="display:flex;justify-content:flex-end;gap:10px">{btn('Annuler')}{btn('Envoyer la proposition','accent')}</div>
</div></div></div>'''
B['DemandeProposer.dc.html'] = ('Fenêtre : proposer un intervenant', doc('Proposer un intervenant', modal, 1440, 1080), 1080)

# F5 Intervenants
people = [('FS','Fatou Sow','Médecin urgentiste','Santé','Orientation','12 sessions','4,7'),('MD','Mamadou Diallo','Infirmier chef','Soins','Métiers du soin','5 sessions','4,5'),
          ('IN','Ibrahima Ndoye','Développeur, fondateur de startup','Numérique','Entrepreneuriat','9 sessions','4,8'),('AN','Aïssatou Ndiaye','Juriste d\'entreprise','Droit','Insertion','7 sessions','4,6'),
          ('OF','Omar Fall','Ingénieur agronome','Agronomie','Environnement','3 sessions','4,4'),('RG','Rokhaya Gueye','Directrice des ressources humaines','CV et entretien','Insertion','15 sessions','4,9')]
cards = ''.join(f'''<article class="m-card m-pc"><div class="m-pc-top">{av(a,i,'m-av--l')}<div><b>{b}</b><span>{c}</span></div></div>{tags(d,e)}<div class="m-meta"><span>{ic(I['sessions'],14)}{f}</span><span>{ic(I['eval'],14)}{g} sur 5</span></div>{btn('Voir la fiche',small=True)}</article>''' for i,(a,b,c,d,e,f,g) in enumerate(people))
B['Intervenants.dc.html'] = ('Intervenants', desk('Intervenants', R, 'Intervenants', f'''
{head('Intervenants', '38 professionnels validés par la Fondation.', btn('Inviter un intervenant','accent',icon='plus'))}
<div class="m-tabs" role="tablist"><button role="tab" aria-selected="true">Validés <i>38</i></button><button role="tab" aria-selected="false">Candidatures <i>4</i></button><button role="tab" aria-selected="false">Suspendus <i>1</i></button></div>
<div class="m-toolbar"><label class="m-search">{ic(I['recherche'],16)}<input type="search" aria-label="Rechercher un intervenant" placeholder="Nom, métier, thème"></label>
<label class="m-sel" style="flex-direction:row;align-items:center;gap:10px">Thème<select><option>Tous les thèmes</option><option>Santé</option><option>Numérique</option></select></label></div>
<div class="m-cards">{cards}</div>''', 960), 960)

# F6 Fiche intervenant + candidature
B['IntervenantFiche.dc.html'] = ('Fiche d\'un intervenant (candidature)', desk('Fiche intervenant', R, 'Intervenants', f'''
{ariane('Intervenants','Candidatures','Khady Ba')}
<header class="m-head"><div style="display:flex;gap:16px;align-items:center">{av('KB',1,'m-av--xl')}<div><h1 class="m-h1">Khady Ba</h1><p class="m-sous">Pharmacienne d'officine, Thiès. Candidature reçue le 9 novembre.</p></div></div>
<div class="m-btns">{btn('Refuser')}{btn('Demander un complément')}{btn('Valider le profil','accent',icon='check')}</div></header>
<div class="m-grid" style="align-items:flex-start">
<div style="flex:2 1 560px;display:flex;flex-direction:column;gap:20px">
<section class="m-card" style="display:flex;flex-direction:column;gap:14px"><p class="m-lab">Présentation</p>
<p>Pharmacienne depuis 8 ans, j'ai ouvert ma propre officine en 2021. Je veux montrer aux étudiants qu'on peut allier santé et entrepreneuriat, et parler des débouchés hors de l'hôpital.</p>
<p class="m-lab">Thèmes proposés</p>{tags('Pharmacie','Entrepreneuriat','Métiers de la santé')}
<p class="m-lab">Formats</p>{tags('Conférence','Atelier en petit groupe','Panel')}</section>
<section class="m-card" style="display:flex;flex-direction:column;gap:14px"><p class="m-lab">Parcours</p>
<ol class="m-frise"><li data-e="fait"><b>Pharmacie Ba, Thiès</b><small>Fondatrice, depuis 2021</small></li><li data-e="fait"><b>Pharmacie du Plateau, Dakar</b><small>Pharmacienne adjointe, 2016 à 2021</small></li><li data-e="fait"><b>Université Cheikh Anta Diop</b><small>Doctorat en pharmacie, 2016</small></li></ol></section>
</div>
<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">Coordonnées</p>
<p class="m-aide">Visibles par l'équipe de la Fondation seulement. Jamais transmises aux universités ni aux étudiants.</p>
<dl class="m-dl" style="grid-template-columns:90px 1fr"><dt>E-mail</dt><dd>[e-mail de l'intervenant]</dd><dt>Téléphone</dt><dd>[numéro]</dd><dt>Ville</dt><dd>Thiès</dd></dl></section>
<section class="m-card" style="display:flex;flex-direction:column;gap:12px"><p class="m-lab">Vérifications</p>
<label class="m-check"><input type="checkbox" checked><span>Identité vérifiée</span></label>
<label class="m-check"><input type="checkbox" checked><span>Expérience confirmée</span></label>
<label class="m-check"><input type="checkbox"><span>Entretien avec la Fondation</span></label>
<label class="m-check"><input type="checkbox"><span>Charte de l'intervenant signée</span></label></section>
<section class="m-card" style="display:flex;flex-direction:column;gap:8px"><p class="m-lab">Disponibilités</p><p>Mercredi et samedi, plutôt le matin</p><p class="m-aide">Peut se déplacer à Thiès, Dakar et Saint-Louis.</p></section>
</aside></div>''', 1000), 1000)

# F7 Universites
un = [('UC','Université Cheikh Anta Diop','Dakar','Fatimata Kane','27',st('Validée','ok'),0),('UG','Université Gaston Berger','Saint-Louis','Moussa Sarr','18',st('Validée','ok'),1),
      ('UA','Université Assane Seck','Ziguinchor','Ousmane Badji','9',st('Validée','ok'),2),('UB','Université Alioune Diop','Bambey','Ndèye Faye','6',st('Validée','ok'),0),
      ('UT','Université Iba Der Thiam','Thiès','Cheikh Mbaye','4',st('Validée','ok'),1),('UV','Université virtuelle du Sénégal','Dakar','Adama Sy','0',st('À valider','alerte'),2)]
ut = ''.join(f'<tr><td><span class="m-who">{av(a,n)}{b}</span></td><td>{c}</td><td>{d}<span class="m-sub">Référent</span></td><td>{e}</td><td>{f}</td><td>{btn("Ouvrir",small=True)}</td></tr>' for a,b,c,d,e,f,n in un)
B['Universites.dc.html'] = ('Universités', desk('Universités', R, 'Universités', f'''
{head('Universités', 'Les établissements partenaires et leurs référents. Chaque université est validée par la Fondation.', btn('Ajouter une université','accent',icon='plus'))}
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Universités actives</p><p class="m-big">5</p><p class="m-evol">Pilote 2026</p></div>
<div class="m-card m-kpi2"><p class="m-lab">À valider</p><p class="m-big m-alerte">1</p><p class="m-evol">Inscription reçue hier</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Demandes cette année</p><p class="m-big">64</p><p class="m-evol">Exemple de valeur</p></div>
</div>
<div class="m-card m-table-wrap"><table class="m-table"><caption>6 universités</caption>
<thead><tr><th scope="col">Université</th><th scope="col">Ville</th><th scope="col">Référent</th><th scope="col">Demandes</th><th scope="col">Statut</th><th scope="col"><span class="m-doux">Action</span></th></tr></thead>
<tbody>{ut}</tbody></table></div>''', 900), 900)

# F8 Sessions (semaine)
B['Sessions.dc.html'] = ('Sessions', desk('Sessions', R, 'Sessions', f'''
{head('Sessions', 'Semaine du 1er au 5 décembre 2026.', btn('Liste',icon='liste')+btn('Semaine','plein',icon='cal'))}
<div class="m-toolbar"><div class="m-btns">{btn('Semaine précédente',small=True)}{btn('Aujourd\'hui',small=True)}{btn('Semaine suivante',small=True)}</div>
<div class="m-pills" role="group" aria-label="Filtrer"><button aria-pressed="true">Toutes</button><button aria-pressed="false">À confirmer</button><button aria-pressed="false">Présence à saisir</button></div></div>
<div class="m-card"><div class="m-week">
<div class="m-day"><p>Lundi<b>1</b></p><div class="m-ev"><b>Orientation après la licence</b>UADB, 10 h<br>Rokhaya Gueye</div></div>
<div class="m-day"><p>Mardi<b>2</b></p><div class="m-ev m-ev--a"><b>Métiers de l'agronomie</b>USSEIN, 11 h<br>Annulée</div></div>
<div class="m-day"><p>Mercredi<b>3</b></p><div class="m-ev"><b>Atelier CV</b>UCAD, 9 h<br>Rokhaya Gueye</div><div class="m-ev"><b>Droit et insertion</b>UGB, 15 h<br>Aïssatou Ndiaye</div></div>
<div class="m-day"><p>Jeudi<b>4</b></p><div class="m-ev m-ev--i"><b>Métiers de la santé</b>UGB, 14 h<br>Intervenant à confirmer</div></div>
<div class="m-day"><p>Vendredi<b>5</b></p><div class="m-ev"><b>Créer sa startup</b>UCAD, 16 h<br>Ibrahima Ndoye</div></div>
</div></div>
<div class="m-grid">
<section class="m-card" style="flex:1 1 400px"><p class="m-lab" style="margin-bottom:8px">Présence à saisir</p>
<div class="m-ligne"><p class="m-n">UT, conférence numérique</p><p class="m-s m-alerte">Depuis 3 j</p>{btn('Relancer',small=True)}</div>
<div class="m-ligne"><p class="m-n">UADB, orientation</p><p class="m-s m-doux">Aujourd'hui</p>{btn('Relancer',small=True)}</div></section>
<section class="m-card" style="flex:1 1 400px"><p class="m-lab" style="margin-bottom:8px">Évaluations ouvertes</p>
<div class="m-ligne"><p class="m-n">UCAD, panel numérique</p><p class="m-s m-ok">31 avis</p>{btn('Voir',small=True)}</div>
<div class="m-ligne"><p class="m-n">UT, conférence numérique</p><p class="m-s m-doux">3 avis</p>{btn('Voir',small=True)}</div></section>
</div>''', 900), 900)

# F9 Evaluations
B['Evaluations.dc.html'] = ('Évaluations', desk('Évaluations', R, 'Évaluations', f'''
{head('Évaluations', 'Avis anonymes des étudiants après chaque session. Une synthèse n\'apparaît qu\'à partir de 5 réponses.', btn('Exporter',icon='dl'))}
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Note moyenne</p><p class="m-big">4,6 <span style="font-size:18px;color:var(--ink2)">sur 5</span></p><p class="m-evol">Sur 18 sessions ce trimestre</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Avis reçus</p><p class="m-big">612</p><p class="m-evol">Taux de réponse 58 %</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Sessions sous 4</p><p class="m-big m-alerte">2</p><p class="m-evol">À regarder avec les intervenants</p></div>
</div>
<div class="m-grid" style="align-items:flex-start">
<section class="m-card" style="flex:2 1 560px;min-width:0">
<div class="m-hd"><p class="m-lab">Panel numérique, UCAD, 21 novembre</p>{st('31 avis','ok')}</div>
<div class="m-grid" style="margin-top:12px">
<div style="flex:0 0 180px;display:flex;flex-direction:column;gap:4px"><p class="m-big">4,8</p><p class="m-aide">Note moyenne</p></div>
<div style="flex:1 1 300px;display:flex;flex-direction:column;gap:10px">
<div class="m-hbar"><span>5</span><div class="m-bar"><span style="width:80%"></span></div><b>25</b></div>
<div class="m-hbar"><span>4</span><div class="m-bar"><span style="width:16%"></span></div><b>5</b></div>
<div class="m-hbar"><span>3</span><div class="m-bar"><span style="width:3%"></span></div><b>1</b></div>
<div class="m-hbar"><span>2</span><div class="m-bar"><span style="width:0"></span></div><b>0</b></div>
<div class="m-hbar"><span>1</span><div class="m-bar"><span style="width:0"></span></div><b>0</b></div>
</div></div>
<p class="m-lab" style="margin:20px 0 10px">Commentaires</p>
<div style="display:flex;flex-direction:column;gap:10px">
<p class="m-quote">J'ai compris qu'on peut lancer un projet sans attendre la fin des études.<small>Anonyme</small></p>
<p class="m-quote">Très concret. J'aurais aimé plus de temps pour les questions.<small>Anonyme</small></p>
</div></section>
<aside style="flex:1 1 300px;display:flex;flex-direction:column;gap:20px">
<section class="m-card"><p class="m-lab" style="margin-bottom:8px">Par session</p>
<div class="m-ligne"><p class="m-n">UCAD, numérique</p><p class="m-s m-ok">4,8</p></div>
<div class="m-ligne"><p class="m-n">UGB, droit</p><p class="m-s m-ok">4,6</p></div>
<div class="m-ligne"><p class="m-n">UADB, orientation</p><p class="m-s m-alerte">3,8</p></div>
<div class="m-ligne"><p class="m-n">UT, numérique</p><p class="m-s m-doux">3 avis</p></div></section>
<section class="m-card m-vide" style="padding:28px 20px"><span class="m-ico">{ic(I['cadenas'],24)}</span><b>UT, conférence numérique</b><p>3 avis sur 5 nécessaires. La synthèse s'affichera dès le cinquième, pour protéger l'anonymat.</p></section>
</aside></div>''', 1000), 1000)

# F10 Impact
B['Impact.dc.html'] = ('Impact', desk('Impact', R, 'Impact', f'''
{head('Impact', 'Ce que la plateforme change pour les jeunes. Les indicateurs restent à valider avec la Fondation.', btn('Exporter le rapport','accent',icon='dl'))}
<div class="m-perf"><label class="m-sel">Période<select><option>Année 2026</option><option>Ce trimestre</option></select></label><label class="m-sel">Université<select><option>Toutes</option></select></label></div>
<div class="m-kpis">
<div class="m-card m-kpi2"><p class="m-lab">Jeunes touchés</p><p class="m-big">1 840</p><p class="m-evol">Présents aux sessions</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Sessions tenues</p><p class="m-big">42</p><p class="m-evol">Dans 5 universités</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Intervenants actifs</p><p class="m-big">38</p><p class="m-evol">Au moins une session</p></div>
<div class="m-card m-kpi2"><p class="m-lab">Note moyenne</p><p class="m-big">4,6</p><p class="m-evol">612 avis anonymes</p></div>
</div>
<div class="m-grid">
<section class="m-card m-chart" style="flex:2 1 560px"><h3>Jeunes touchés par mois</h3>
<svg viewBox="0 0 600 220" role="img" aria-label="Jeunes touchés par mois : juin 60, juillet 0, août 0, septembre 180, octobre 420, novembre 610">
<g stroke="#ece8f0"><path d="M40 190H590M40 140H590M40 90H590M40 40H590"/></g>
<g text-anchor="end"><text x="32" y="193">0</text><text x="32" y="143">200</text><text x="32" y="93">400</text><text x="32" y="43">600</text></g>
<rect x="70" y="175" width="44" height="15" rx="6" fill="#bcacce"/><rect x="160" y="189" width="44" height="1" fill="#bcacce"/><rect x="250" y="189" width="44" height="1" fill="#bcacce"/>
<rect x="340" y="145" width="44" height="45" rx="6" fill="#bcacce"/><rect x="430" y="85" width="44" height="105" rx="6" fill="#23003f"/><rect x="520" y="37" width="44" height="153" rx="6" fill="#c9400c"/>
<g text-anchor="middle"><text x="92" y="210">Juin</text><text x="182" y="210">Juil.</text><text x="272" y="210">Août</text><text x="362" y="210">Sept.</text><text x="452" y="210">Oct.</text><text x="542" y="210">Nov.</text></g></svg>
<p class="m-note">Exemples de valeurs, pas des mesures.</p></section>
<section class="m-card" style="flex:1 1 320px;display:flex;flex-direction:column;gap:12px"><p class="m-lab">Thèmes les plus demandés</p>
<div class="m-hbar"><span>Santé</span><div class="m-bar m-bar--a"><span style="width:90%"></span></div><b>14</b></div>
<div class="m-hbar"><span>Numérique</span><div class="m-bar"><span style="width:70%"></span></div><b>11</b></div>
<div class="m-hbar"><span>CV, entretien</span><div class="m-bar"><span style="width:55%"></span></div><b>9</b></div>
<div class="m-hbar"><span>Entrepreneuriat</span><div class="m-bar"><span style="width:40%"></span></div><b>6</b></div>
<div class="m-hbar"><span>Droit</span><div class="m-bar"><span style="width:20%"></span></div><b>3</b></div>
<p class="m-note">Exemples de valeurs.</p></section>
</div>
<section class="m-card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><span class="m-ico">{ic(I['info'],24)}</span><div style="flex:1 1 400px"><b>Indicateurs à définir</b><p class="m-aide" style="font-size:14px;margin-top:4px">Employabilité, compétences acquises et suivi à 6 mois demandent un questionnaire de suivi. À décider avec la Fondation avant la bêta.</p></div></section>''', 1000), 1000)

# F11 Equipe et roles
mem = [('AD','Awa Diop','Coordination','Aujourd\'hui',0),('SN','Samirath N.','Administration','Hier',1),('PL','Pape Lo','Gestion des intervenants','Il y a 2 j',2),('MT','Marième Touré','Impact et partenaires','Il y a 5 j',0)]
mt = ''.join(f'<tr><td><span class="m-who">{av(a,n)}{b}</span></td><td><span class="m-tag">{c}</span></td><td class="m-doux">{d}</td><td>{st("Actif","ok")}</td><td>{btn("Modifier",small=True)}</td></tr>' for a,b,c,d,n in mem)
Y = f'<span class="m-ok-ico" aria-label="oui">{ic(I["check"],16)}</span>'
N = '<span class="m-no-ico" aria-label="non">–</span>'.replace('–','·')
perm = [('Traiter les demandes',Y,Y,N,N),('Valider les intervenants',Y,N,Y,N),('Valider les universités',Y,Y,N,N),('Voir les coordonnées',Y,Y,Y,N),('Voir les évaluations',Y,Y,Y,Y),('Indicateurs et exports',Y,N,N,Y),('Gérer l\'équipe et les rôles',Y,N,N,N)]
pt = ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a,b,c,d,e in perm)
B['Equipe.dc.html'] = ('Équipe et rôles', desk('Équipe et rôles', 'fondation', 'Équipe et rôles', f'''
{head('Équipe et rôles', 'Chaque membre de la Fondation voit ce dont son rôle a besoin. Noms des rôles à confirmer.', btn('Inviter un membre','accent',icon='plus'))}
<div class="m-card m-table-wrap"><table class="m-table"><caption>4 membres</caption>
<thead><tr><th scope="col">Membre</th><th scope="col">Rôle</th><th scope="col">Dernière connexion</th><th scope="col">Statut</th><th scope="col"><span class="m-doux">Action</span></th></tr></thead><tbody>{mt}</tbody></table></div>
<div class="m-card m-table-wrap"><table class="m-table m-matrix"><caption>Droits par rôle</caption>
<thead><tr><th scope="col">Droit</th><th scope="col">Administration</th><th scope="col">Coordination</th><th scope="col">Gestion des intervenants</th><th scope="col">Impact et partenaires</th></tr></thead><tbody>{pt}</tbody></table></div>''', 960), 960)
PRE = [('Minimal.dc.html','Tableau de bord de la coordination',1440,900)]
