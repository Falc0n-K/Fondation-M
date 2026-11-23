import os
ROOT='/home/claude/ds/project/components'
HEAD='<!DOCTYPE html>\n<html lang="fr"><head><meta charset="utf-8"><style>\nbody{padding:24px;%s}\n%s</style></head><body>\n'
def w(name,group,h,sub,body,readme,css='',bodystyle='display:flex;flex-direction:column;gap:24px'):
    d=os.path.join(ROOT,name); os.makedirs(d,exist_ok=True)
    open(d+'/preview.html','w').write('<!-- @dsCard group="%s" height=%d subtitle="%s" -->\n'%(group,h,sub)+HEAD%(bodystyle,css)+body.strip()+'\n</body></html>\n')
    open(d+'/README.md','w').write(readme.strip()+'\n')

QR='<svg viewBox="0 0 29 29" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect width="29" height="29" fill="#fff"/><g fill="#23003f"><path d="M0 0h7v7H0zM22 0h7v7h-7zM0 22h7v7H0z"/></g><g fill="#fff"><path d="M1 1h5v5H1zM23 1h5v5h-5zM1 23h5v5H1z"/></g><g fill="#23003f"><path d="M2 2h3v3H2zM24 2h3v3h-3zM2 24h3v3H2zM9 1h2v2H9zM12 0h2v3h-2zM15 2h3v2h-3zM9 5h3v2H9zM14 5h2v3h-2zM18 5h2v2h-2zM0 9h2v2H0zM3 9h3v2H3zM8 9h2v3H8zM12 9h3v2h-3zM17 8h3v3h-3zM21 9h2v2h-2zM25 9h4v2h-4zM1 13h3v2H1zM6 12h2v3H6zM10 13h2v2h-2zM13 12h3v3h-3zM18 13h2v2h-2zM22 12h3v3h-3zM26 13h3v2h-3zM0 17h2v3H0zM4 17h3v2H4zM9 16h3v3H9zM14 17h2v2h-2zM17 16h3v3h-3zM21 17h2v3h-2zM25 16h2v2h-2zM9 21h2v3H9zM12 22h3v2h-3zM17 21h3v2h-3zM21 22h2v3h-2zM24 21h3v2h-3zM11 26h3v3h-3zM16 25h2v4h-2zM20 26h3v2h-3zM25 25h4v2h-4zM26 28h3v1h-3z"/></g></svg>'

# ---------- SAISIE ----------
w('Liste','Saisie',220,'Liste déroulante native stylée',
'''<div class="ast-champ" style="max-width:360px"><label class="ast-label" for="u">Ton université</label>
<select class="ast-input ast-select" id="u"><option>Choisis ton université</option><option>Université Cheikh Anta Diop</option><option>Université Gaston Berger</option></select>
<p class="ast-aide">Tu ne trouves pas ton établissement ? Écris à la Fondation.</p></div>
<div class="ast-champ" style="max-width:360px"><label class="ast-label" for="t">Thème</label>
<select class="ast-input ast-select" id="t" aria-invalid="true"><option>Choisis un thème</option></select>
<p class="ast-erreur"><span class="ast-etoile"></span>Choisis un thème pour continuer.</p></div>''',
'''Une liste déroulante pour choisir une valeur parmi 5 à 15 options (université, thème, créneau).

- `ast-champ` autour, `ast-label` au-dessus, `ast-input ast-select` sur le `<select>` natif, pour garder le clavier et les lecteurs d'écran gratuitement.
- Erreur : `aria-invalid="true"` et un `ast-erreur` sous le champ, avec une phrase qui dit quoi faire.
- Première option : un verbe d'invitation ("Choisis...") qui sert de valeur vide.

À faire : un libellé visible toujours. À éviter : une liste de plus de 15 options (passe à la recherche), un libellé qui ne vit que dans le placeholder.''')

w('CaseEtRadio','Saisie',360,'Cases à cocher et boutons radio',
'''<fieldset class="ast-groupe"><legend>Thèmes qui t'intéressent</legend>
<label class="ast-choix"><input type="checkbox" checked><span>Entrepreneuriat</span></label>
<label class="ast-choix"><input type="checkbox"><span>Santé et sciences</span></label>
<label class="ast-choix"><input type="checkbox" disabled><span>Droit (complet pour l'instant)</span></label></fieldset>
<fieldset class="ast-groupe"><legend>Format de la session</legend>
<label class="ast-choix"><input type="radio" name="f" checked><span>Sur place</span></label>
<label class="ast-choix"><input type="radio" name="f"><span>À distance</span></label></fieldset>''',
'''Cases à cocher pour plusieurs réponses possibles, radios pour une seule.

- `ast-groupe` (un `<fieldset>`) avec un `<legend>` en capitales, puis des `ast-choix` contenant l'`<input>` natif et un `<span>`.
- Case cochée : aplat indigo avec coche jaune pâle. Radio sélectionné : disque indigo dans un cercle (le seul rond du système, par convention).
- Désactivé : bordure pointillée, texte prune. Dis pourquoi dans le libellé.

Zone cliquable de 44 px minimum : tout le libellé est cliquable. À éviter : une case seule pour un choix oui ou non qui a des conséquences (utilise l'interrupteur ou deux radios).''')

w('Interrupteur','Saisie',200,'Activer ou désactiver, avec le mot affiché',
'''<label class="ast-interrupteur"><input type="checkbox" role="switch" checked><span>Me prévenir par e-mail <span class="ast-interrupteur__etat">Activé</span></span></label>
<label class="ast-interrupteur"><input type="checkbox" role="switch"><span>Rappel 48 h avant la session <span class="ast-interrupteur__etat">Désactivé</span></span></label>
<label class="ast-interrupteur"><input type="checkbox" role="switch" disabled><span>Notification obligatoire <span class="ast-interrupteur__etat">Activé</span></span></label>''',
'''Un réglage qui prend effet tout de suite (notifications, disponibilité d'un intervenant).

- `ast-interrupteur` autour d'un `<input type="checkbox" role="switch">`. Piste carrée, curseur carré : indigo sur piste vide, jaune pâle sur piste indigo.
- Toujours écrire l'état en toutes lettres (`ast-interrupteur__etat`), la position seule ne suffit pas.

À faire : un effet immédiat, sans bouton d'enregistrement. À éviter : un interrupteur dans un formulaire qu'on valide ensuite (utilise une case).''')

w('DateHeure','Saisie',200,'Choix de date et d\'heure',
'''<div class="ast-champ" style="max-width:440px"><span class="ast-label">Date et heure de la session</span>
<div class="ast-datetime"><input class="ast-input" type="date" aria-label="Date" value="2026-12-04"><input class="ast-input" type="time" aria-label="Heure" value="14:00"></div>
<p class="ast-aide">Heure de Dakar. La Fondation confirme sous 48 à 72 h.</p></div>''',
'''Un sélecteur de date et d'heure, basé sur les champs natifs du navigateur (calendrier et roue adaptés au téléphone).

- `ast-datetime` met deux `ast-input` côte à côte (empilés sous 480 px). Chaque champ garde un `aria-label`, le libellé de groupe est un `ast-label`.
- Précise toujours le fuseau et le délai de confirmation dans l'aide.

À éviter : un calendrier maison, des dates passées sélectionnables sans le dire, un format de date ambigu.''')

w('EnvoiFichier','Saisie',320,'Dépôt de documents de session',
'''<div class="ast-depot" style="max-width:520px"><span class="ast-label">Documents de la session</span>
<p class="ast-aide">PDF, Word ou image. 10 Mo maximum par fichier.</p>
<button class="ast-btn ast-btn--secondaire">Choisir un fichier</button></div>
<ul class="ast-fichiers" style="max-width:520px"><li class="ast-fichier"><span class="ast-etoile"></span><span class="ast-fichier__nom">programme-session.pdf</span><span>1,2 Mo</span><button aria-label="Retirer programme-session.pdf">Retirer</button></li>
<li class="ast-fichier"><span class="ast-etoile"></span><span class="ast-fichier__nom">liste-presence.xlsx</span><span>84 Ko</span><button aria-label="Retirer liste-presence.xlsx">Retirer</button></li></ul>''',
'''Dépôt de fichiers : une zone en pointillés, un bouton, puis la liste des fichiers ajoutés.

- `ast-depot` (bordure pointillée, `ast-depot--actif` quand on glisse un fichier dessus) contient le bouton `ast-btn--secondaire`. Le bouton reste la voie principale, le glisser-déposer est un bonus.
- `ast-fichiers` / `ast-fichier` : nom, taille, bouton "Retirer" de 44 px.
- Dis les formats et la taille maximale avant le choix, pas dans l'erreur.

Si un envoi échoue : une `ast-alerte--erreur` sous la liste, avec le nom du fichier et la marche à suivre.''')

w('Recherche','Saisie',140,'Champ de recherche avec bouton',
'''<form class="ast-recherche" role="search"><label class="ast-label" for="q" style="position:absolute;left:-9999px">Rechercher</label>
<input class="ast-input" id="q" type="search" placeholder="Un métier, un thème, un nom">
<button class="ast-btn ast-btn--secondaire" type="submit">Chercher</button></form>''',
'''Recherche d'un intervenant, d'un thème ou d'une demande.

- `ast-recherche` fusionne un `ast-input` et un bouton `ast-btn--secondaire`. Le libellé existe (masqué visuellement) pour les lecteurs d'écran, le placeholder donne des exemples.
- Pour filtrer plutôt que chercher, ajoute des `ast-etiquettes` ou les `ast-filtres` sous le champ.

Aucun résultat : l'état vide avec une seule action ("Effacer la recherche").''')

# ---------- RETOURS ----------
w('Alerte','Retours',560,'Bannières d\'information, succès, attention, erreur',
'''<div class="ast-alerte" role="status"><span class="ast-etoile"></span><div><p class="ast-alerte__titre">Information</p><p class="ast-alerte__texte">La Fondation répond sous 48 à 72 h.</p></div><button class="ast-alerte__fermer" aria-label="Fermer">Fermer</button></div>
<div class="ast-alerte ast-alerte--succes" role="status"><span class="ast-etoile"></span><div><p class="ast-alerte__titre">C'est envoyé</p><p class="ast-alerte__texte">Ta demande est dans la file de la Fondation.</p></div><span></span></div>
<div class="ast-alerte ast-alerte--attention" role="alert"><span class="ast-etoile"></span><div><p class="ast-alerte__titre">Attention</p><p class="ast-alerte__texte">Cette session est complète à 90 %. <a class="ast-lien" href="#">Voir les créneaux restants</a></p></div><span></span></div>
<div class="ast-alerte ast-alerte--erreur" role="alert"><span class="ast-etoile"></span><div><p class="ast-alerte__titre">Envoi impossible</p><p class="ast-alerte__texte">Ta connexion a été coupée. <a class="ast-lien" href="#">Réessayer</a></p></div><span></span></div>''',
'''Une bannière pour informer, confirmer, prévenir ou signaler une erreur, placée en haut du contenu concerné.

- `ast-alerte` (information, lilas), `--succes` (jaune pâle), `--attention` (blanc, bordure terracotta de 4 px), `--erreur` (terracotta, texte blanc).
- Structure : astérisque, `ast-alerte__titre` en un ou deux mots (le type ne repose jamais sur la couleur), `ast-alerte__texte`, `ast-alerte__fermer` si on peut la fermer.
- `role="status"` pour l'information et le succès, `role="alert"` pour l'attention et l'erreur.

Une erreur dit ce qui s'est passé et ce qu'on peut faire, jamais "Erreur 500". Pas plus d'une alerte à la fois par zone.''')

w('Confirmation','Retours',380,'Écran après un envoi réussi',
'''<div class="ast-confirmation"><span class="ast-etoile"></span><h2 class="ast-confirmation__titre">Demande envoyée</h2>
<p class="ast-confirmation__texte">Ta demande est bien arrivée à la Fondation. Elle la traite et te propose un intervenant.</p>
<p class="ast-confirmation__delai">Réponse sous 48 à 72 h. Tu reçois un e-mail dès qu'elle arrive.</p>
<button class="ast-btn ast-btn--primaire">Voir ma demande</button></div>''',
'''L'écran ou le bloc qui suit un envoi (dépôt de demande, réservation, évaluation).

- `ast-confirmation` : grande étoile terracotta, `ast-confirmation__titre` (ce qui vient d'arriver), un texte (ce qui se passe ensuite), `ast-confirmation__delai` (le délai de 48 à 72 h, toujours présent), une seule action.
- Après une évaluation anonyme : "Merci, ton avis est enregistré, il reste anonyme".

À éviter : un simple toast pour un envoi qui engage la Fondation, plusieurs boutons de même poids.''')

w('Toast','Retours',140,'Message bref qui disparaît',
'''<div class="ast-toast" role="status"><span class="ast-etoile"></span>Disponibilités enregistrées<button>Annuler</button></div>''',
'''Un retour rapide après une action réversible (enregistrement, retrait d'un fichier).

- `ast-toast` : fond indigo, texte jaune pâle, un verbe d'annulation optionnel. Placé en bas de l'écran sur mobile.
- Reste affiché 6 secondes, plus long s'il contient une action. Ne porte jamais seul une information critique.

Pour une erreur ou une décision, utilise l'alerte ou la fenêtre de confirmation.''')

w('Fenetre','Retours',420,'Fenêtre de confirmation avec action nommée',
'''<div class="ast-fenetre-fond" style="min-height:340px"><div class="ast-fenetre" role="dialog" aria-modal="true" aria-labelledby="ft">
<h2 class="ast-fenetre__titre" id="ft">Suspendre cet intervenant ?</h2>
<p class="ast-fenetre__texte">Il ne sera plus proposé aux universités. Ses sessions à venir restent inchangées.</p>
<div class="ast-fenetre__actions"><button class="ast-btn ast-btn--tertiaire">Garder actif</button><button class="ast-btn ast-btn--primaire">Suspendre l'intervenant</button></div></div></div>''',
'''Une fenêtre qui interrompt pour confirmer une action lourde (annuler une session, suspendre un intervenant, supprimer).

- `ast-fenetre-fond` (voile indigo) et `ast-fenetre` (bloc blanc, bordure 2 px). Titre en question, texte avec la conséquence, deux boutons.
- Le bouton de confirmation reprend le verbe de l'action ("Suspendre l'intervenant"), jamais "Oui" ou "OK". Le bouton de sortie décrit l'état conservé ("Garder actif").
- Accessibilité : `role="dialog"`, `aria-modal`, le focus entre dans la fenêtre, reste piégé dedans, revient au déclencheur à la fermeture, Échap ferme.

À éviter : une fenêtre pour une simple information, une fenêtre sur une fenêtre.''')

w('Chargement','Retours',340,'Indicateur et squelette de chargement',
'''<span class="ast-chargement" role="status"><span class="ast-etoile"></span>Envoi en cours...</span>
<div class="ast-squelette" style="max-width:420px" aria-busy="true" aria-label="Chargement des demandes"><i></i><i></i><i></i></div>''',
'''Deux niveaux : un astérisque qui tourne pour une action courte, un squelette pour une zone qui se charge.

- `ast-chargement` : astérisque terracotta qui tourne, suivi d'un mot ("Envoi en cours..."). Entre 1 et 3 secondes.
- `ast-squelette` : blocs lilas qui reprennent la forme du contenu à venir. Au-delà de 3 secondes, dis ce qui se passe.
- Rien en dessous de 100 ms. L'animation s'arrête si l'utilisateur demande moins de mouvement.''')

w('ErreurReseau','Retours',320,'Connexion perdue ou service indisponible',
'''<div class="ast-vide ast-vide--erreur"><span class="ast-etoile"></span><h2 class="ast-vide__titre">Pas de connexion</h2>
<p class="ast-vide__texte">Ce que tu as saisi est gardé sur ton téléphone. Dès que le réseau revient, tu peux réessayer.</p>
<button class="ast-btn ast-btn--primaire">Réessayer</button></div>''',
'''L'état vide en variante erreur, pour une coupure réseau ou un service indisponible.

- `ast-vide ast-vide--erreur` : fond jaune pâle, bordure indigo, astérisque terracotta. Un titre court, une phrase qui rassure sur les données saisies, une action ("Réessayer").
- Pour un échec partiel (un seul bloc), préfère une `ast-alerte--erreur` à cet écran complet.

Sur mobile, le réseau est faible : garde les saisies en local et réessaie sans les perdre.''')

# ---------- NAVIGATION ----------
w('EnTete','Navigation',200,'En-tête de page',
'''<header class="ast-entete"><a class="ast-entete__marque" href="#"><span class="ast-etoile"></span>Fondation M</a><span class="ast-entete__espace"></span>
<div class="ast-entete__utilisateur"><span class="ast-avatar ast-avatar--petit">AD</span><span>Awa Diop</span></div><button class="ast-btn">Déconnexion</button></header>''',
'''L'en-tête fixe en haut de chaque écran : la marque à gauche, le compte à droite.

- `ast-entete` (fond indigo, 64 px), `ast-entete__marque` (astérisque terracotta + nom en capitales), `ast-entete__espace` pousse le compte à droite, `ast-entete__utilisateur` avec un avatar.
- Sur mobile : la marque et un bouton de menu seulement, le compte passe dans le menu.

La marque est un lien vers l'accueil. Le logo officiel de la Fondation, quand on l'aura, remplace l'astérisque et le nom.''',css='.ast-entete .ast-btn{min-height:44px}')

w('MenuLateral','Navigation',480,'Menu du tableau de bord (grand écran)',
'''<nav class="ast-menu" aria-label="Menu principal" style="height:400px">
<p class="ast-menu__titre">Coordination</p>
<a href="#" aria-current="page"><span class="ast-etoile"></span>File des demandes<span class="ast-menu__compte">7</span></a>
<a href="#">Intervenants</a><a href="#">Universités</a><a href="#">Sessions</a>
<p class="ast-menu__titre">Pilotage</p>
<a href="#">Impact</a><a href="#">Évaluations</a></nav>''',
'''Le menu vertical du tableau de bord de la Fondation, à partir de 1024 px. Sous cette largeur, il devient la barre de navigation du bas ou un menu dans l'en-tête.

- `ast-menu` (fond indigo, 264 px), `ast-menu__titre` pour grouper, liens de 48 px. Page courante : `aria-current="page"`, fond jaune pâle, astérisque devant.
- `ast-menu__compte` : le nombre de demandes en attente (fond terracotta).
- Les entrées visibles dépendent du rôle : Modération voit "Évaluations", Partenariats voit "Universités", Administration voit tout.''')

w('Onglets','Navigation',200,'Onglets pour changer de vue',
'''<div class="ast-onglets" role="tablist"><button role="tab" aria-selected="true">À traiter</button><button role="tab" aria-selected="false">En cours</button><button role="tab" aria-selected="false">Terminées</button><button role="tab" aria-selected="false">Archivées</button></div>
<p class="ast-aide">Les onglets découpent une même liste. Pour changer de section du produit, utilise le menu.</p>''',
'''Des onglets pour passer d'une vue à une autre d'un même contenu (états d'une demande, profil et historique).

- `ast-onglets` avec des boutons `role="tab"`. Onglet actif : fond indigo, texte jaune pâle, filet terracotta de 6 px dessous. Défilement horizontal si ça déborde.
- Clavier : flèches gauche et droite pour changer d'onglet, Tab pour entrer dans le panneau.

Pas plus de 5 onglets. Pour 2 ou 3 options courtes, les `ast-filtres` suffisent.''')

w('FilAriane','Navigation',140,'Fil d\'Ariane',
'''<nav class="ast-ariane" aria-label="Fil d'Ariane"><ol><li><a href="#">Demandes</a></li><li><a href="#">Université Gaston Berger</a></li><li aria-current="page">Demande 0142</li></ol></nav>''',
'''Montre où l'on se trouve dans la hiérarchie, surtout sur le tableau de bord (liste, fiche, détail).

- `ast-ariane` autour d'une liste ordonnée. Les parents sont des liens, la page courante porte `aria-current="page"`. Le séparateur "/" est ajouté en CSS.
- Sur mobile, ne garde que le parent direct avec un lien "Retour".''')

w('FilProgression','Navigation',260,'Étapes d\'un formulaire',
'''<p class="ast-etapes__compte">Étape 2 sur 4 : Le besoin</p>
<ol class="ast-etapes" aria-label="Progression"><li data-etat="fait">Qui</li><li data-etat="courant" aria-current="step">Besoin</li><li>Créneau</li><li>Envoi</li></ol>''',
'''La progression d'un parcours en plusieurs étapes (dépôt de demande, onboarding d'un intervenant).

- `ast-etapes` : chaque `<li>` prend un `data-etat` (`fait` avec coche, `courant` en terracotta, sinon à venir). Écris toujours "Étape 2 sur 4" au-dessus avec `ast-etapes__compte`.
- Entre 3 et 6 étapes. Au-delà, regroupe. L'étape faite reste cliquable pour revenir.''')

w('Pagination','Navigation',160,'Pages d\'une liste',
'''<nav class="ast-pagination" aria-label="Pagination"><a href="#">Précédent</a><a href="#">1</a><a href="#" aria-current="page">2</a><a href="#">3</a><span>...</span><a href="#">12</a><a href="#">Suivant</a><span class="ast-pagination__info">21 à 40 sur 231</span></nav>
<nav class="ast-pagination" aria-label="Pagination"><span aria-disabled="true">Précédent</span><a href="#" aria-current="page">1</a><a href="#">2</a><a href="#">Suivant</a></nav>''',
'''La navigation entre les pages d'une longue liste (demandes, intervenants).

- `ast-pagination` : blocs carrés de 44 px, page courante en indigo avec `aria-current="page"`, bouton désactivé en pointillés (`aria-disabled="true"`).
- Ajoute "21 à 40 sur 231" (`ast-pagination__info`). Sur mobile, ne garde que Précédent, la page courante et Suivant.

Sous 20 éléments, pas de pagination.''')

# ---------- DONNEES ----------
w('Tableau','Données',420,'Tableau triable (intervenants, présences)',
'''<div class="ast-tableau-defile"><table class="ast-tableau"><caption>Intervenants validés</caption>
<thead><tr><th scope="col" aria-sort="ascending">Nom</th><th scope="col">Domaine</th><th scope="col">Statut</th><th scope="col" class="ast-num" aria-sort="none">Sessions</th></tr></thead>
<tbody><tr><td>Awa Diop</td><td>Santé publique</td><td><span class="ast-badge ast-badge--confirme">Actif</span></td><td class="ast-num">12</td></tr>
<tr><td>Moussa Ba</td><td>Entrepreneuriat</td><td><span class="ast-badge ast-badge--attente">En validation</span></td><td class="ast-num">0</td></tr>
<tr><td>Fatou Sy</td><td>Informatique</td><td><span class="ast-badge ast-badge--annule">Suspendu</span></td><td class="ast-num">5</td></tr></tbody></table></div>''',
'''Un tableau pour comparer des lignes sur plusieurs colonnes, réservé au tableau de bord sur grand écran. Sur mobile, passe à la `ast-demande` ou à la carte.

- `ast-tableau` dans `ast-tableau-defile` (défilement horizontal si ça déborde). En-tête indigo, texte jaune pâle. Colonne triée : `aria-sort`, avec une flèche.
- `ast-num` pour aligner les nombres à droite. Statuts en `ast-badge` avec un mot.
- Les colonnes de contact (téléphone, e-mail) n'existent pas dans les vues des universités et des intervenants.

Toujours un `<caption>` et des `<th scope="col">`.''')

w('Historique','Données',420,'Frise d\'une demande : qui a fait quoi',
'''<ol class="ast-frise" style="max-width:520px">
<li data-etat="fait"><span class="ast-frise__date">12 nov. 2026, 09:14</span><p class="ast-frise__titre">Demande déposée</p><p class="ast-frise__acteur">Par l'Université Gaston Berger</p></li>
<li data-etat="fait"><span class="ast-frise__date">12 nov. 2026, 15:40</span><p class="ast-frise__titre">Prise en charge</p><p class="ast-frise__acteur">Par la Coordination de la Fondation</p></li>
<li data-etat="courant"><span class="ast-frise__date">13 nov. 2026, 10:05</span><p class="ast-frise__titre">Intervenant proposé</p><p class="ast-frise__acteur">En attente de l'accord de l'intervenant</p></li>
<li data-etat="a-venir"><span class="ast-frise__date">Prévu sous 72 h</span><p class="ast-frise__titre">Confirmation de la session</p></li></ol>''',
'''La trace d'une demande, de son dépôt à la confirmation. C'est la réponse à "où en est ma demande ?" et le journal de la Fondation.

- `ast-frise` : chaque `<li>` porte un `data-etat` (`fait` carré indigo, `courant` carré terracotta plus grand, `a-venir` carré vide avec trait pointillé).
- Chaque étape : date et heure, ce qui s'est passé, qui l'a fait (un rôle ou un compte de la Fondation, pas un nom de personne côté université).
- L'université et l'intervenant voient une version simplifiée, la Fondation voit les acteurs précis.''')

w('Etiquette','Données',200,'Thèmes et compétences, avec retrait',
'''<div class="ast-etiquettes"><span class="ast-etiquette">Entrepreneuriat</span><span class="ast-etiquette">Santé</span><span class="ast-etiquette ast-etiquette--active">Numérique</span></div>
<div class="ast-etiquettes"><span class="ast-etiquette ast-etiquette--active">Droit<button aria-label="Retirer Droit">&times;</button></span><span class="ast-etiquette ast-etiquette--active">Finance<button aria-label="Retirer Finance">&times;</button></span></div>''',
'''Une étiquette nomme un thème, une compétence ou un secteur. Elle ne remplace pas le badge : le badge dit un statut, l'étiquette dit un sujet.

- `ast-etiquette` (contour indigo, capitales), `ast-etiquette--active` (fond lilas) quand elle est sélectionnée. Avec un bouton "×" quand on peut la retirer (zone de 24 px, laisse de l'air autour).
- Groupe-les dans `ast-etiquettes`. Sur les cartes d'intervenant, 3 étiquettes au maximum puis "+2".''')

w('Progression','Données',200,'Barre de progression',
'''<div class="ast-progression" style="max-width:420px"><div class="ast-progression__info"><span>Onboarding de l'intervenant</span><span>3 étapes sur 5</span></div><div class="ast-progression__piste" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Onboarding"><span class="ast-progression__remplissage" style="--p:60"></span></div></div>
<div class="ast-progression ast-progression--terracotta" style="max-width:420px"><div class="ast-progression__info"><span>Places réservées</span><span>18 sur 20</span></div><div class="ast-progression__piste" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100" aria-label="Places"><span class="ast-progression__remplissage" style="--p:90"></span></div></div>''',
'''Montre l'avancement d'une tâche (profil à compléter, onboarding) ou le remplissage d'une capacité.

- `ast-progression__piste` (blanc, bordure 2 px) et `ast-progression__remplissage` dont la largeur vient de la variable `--p` (0 à 100). Le texte "3 étapes sur 5" est toujours écrit.
- `--terracotta` pour une alerte de remplissage ou une échéance proche.
- `role="progressbar"` avec `aria-valuenow`.''')

w('Graphiques','Données',760,'Barres, colonnes et anneau pour l\'impact',
'''<div class="ast-barres" style="max-width:560px"><h3 class="ast-barres__titre">Demandes par université</h3>
<div class="ast-barre"><span>UCAD</span><span class="ast-barre__piste"><span class="ast-barre__remplissage" style="--p:90"></span></span><span class="ast-barre__valeur">27</span></div>
<div class="ast-barre ast-barre--accent"><span>UGB</span><span class="ast-barre__piste"><span class="ast-barre__remplissage" style="--p:60"></span></span><span class="ast-barre__valeur">18</span></div>
<div class="ast-barre"><span>UASZ</span><span class="ast-barre__piste"><span class="ast-barre__remplissage" style="--p:30"></span></span><span class="ast-barre__valeur">9</span></div></div>
<div class="ast-colonnes" style="max-width:560px" role="img" aria-label="Sessions par mois : sept 6, oct 11, nov 15, déc 9"><div class="ast-colonne"><span class="ast-colonne__valeur">6</span><span class="ast-colonne__barre" style="--p:40"></span><span class="ast-colonne__label">Sept</span></div><div class="ast-colonne"><span class="ast-colonne__valeur">11</span><span class="ast-colonne__barre" style="--p:73"></span><span class="ast-colonne__label">Oct</span></div><div class="ast-colonne ast-colonne--accent"><span class="ast-colonne__valeur">15</span><span class="ast-colonne__barre" style="--p:100"></span><span class="ast-colonne__label">Nov</span></div><div class="ast-colonne"><span class="ast-colonne__valeur">9</span><span class="ast-colonne__barre" style="--p:60"></span><span class="ast-colonne__label">Déc</span></div></div>
<div class="ast-anneau" style="max-width:560px"><div class="ast-anneau__cercle" data-centre="42" style="--a:60%;--b:85%" role="img" aria-label="42 sessions : 25 réalisées, 11 à venir, 6 annulées"></div><ul class="ast-anneau__legende"><li><b>25</b> réalisées</li><li><b>11</b> à venir</li><li><b>6</b> annulées</li></ul></div>''',
'''Trois graphiques simples pour les indicateurs d'impact de la Fondation, sans bibliothèque.

- `ast-barres` : comparer des catégories. Chaque ligne a un libellé, une barre (`--p` de 0 à 100) et la valeur en chiffres. `ast-barre--accent` met en avant une ligne.
- `ast-colonnes` : une évolution dans le temps (6 à 12 points). Valeur au-dessus de chaque colonne.
- `ast-anneau` : une répartition en 3 parts maximum, avec la légende en chiffres à côté (`--a` et `--b` sont les seuils en %).
- Règles : la valeur est toujours écrite, la couleur ne porte jamais seule l'information, un `aria-label` résume le graphique pour les lecteurs d'écran. Les agrégats d'évaluation ne s'affichent qu'à partir de 5 réponses.''')

w('Avatar','Données',200,'Pastille de prénom',
'''<div style="display:flex;gap:16px;align-items:center"><span class="ast-avatar ast-avatar--petit">AD</span><span class="ast-avatar">MB</span><span class="ast-avatar ast-avatar--grand">FS</span></div>
<div style="display:flex;gap:16px;align-items:center"><span class="ast-avatar ast-avatar--indigo">AD</span><span class="ast-avatar ast-avatar--terracotta">MB</span><span class="ast-avatar ast-avatar--jaune">FS</span></div>''',
'''Une pastille carrée avec les initiales, à la place d'une photo.

- `ast-avatar` (48 px, lilas), `--petit` (32 px), `--grand` (72 px). Variantes de couleur : `--indigo`, `--terracotta`, `--jaune`.
- Toujours deux lettres en capitales. Les photos d'intervenants ne sont pas affichées côté jeunes tant que la Fondation n'a pas défini la règle.
- Décoratif quand le nom est à côté, sinon ajoute un `aria-label` avec le nom.''')

# ---------- PLATEFORME ----------
w('AffichageQR','Plateforme',520,'QR code de la session pour l\'évaluation anonyme',
'''<div class="ast-qr"><p class="ast-qr__meta">Session du 4 décembre, 14 h</p><div class="ast-qr__code" role="img" aria-label="QR code de l'évaluation de la session">'''+QR+'''</div>
<h3 class="ast-qr__titre">Donne ton avis</h3><p class="ast-qr__texte">Scanne ce code avec ton téléphone. Ton avis est anonyme : on ne garde ni ton nom ni ton numéro.</p></div>''',
'''Le QR code que l'intervenant ou la coordination affiche en fin de session pour recueillir l'évaluation.

- `ast-qr` (fond jaune pâle, bordure indigo) : une ligne de contexte (`ast-qr__meta`), le code sur fond blanc (`ast-qr__code`, quiet zone respectée), un titre, la phrase d'anonymat.
- Le code encode un jeton signé propre à la session, jamais une identité. Affiche-le en 280 px minimum, sur fond blanc, avec le noir indigo (contraste suffisant pour la lecture).
- Prévois aussi un lien court écrit sous le code pour ceux qui ne scannent pas.

Le dessin de cette prévisualisation est un exemple de forme, pas un vrai code.''')

w('FeuilleEmargement','Plateforme',520,'Liste de présence sur mobile',
'''<div class="ast-emargement" style="max-width:420px">
<div class="ast-emargement__ligne"><span class="ast-avatar ast-avatar--petit">AS</span><p class="ast-emargement__nom">Aminata Sow</p><div class="ast-filtres" role="group" aria-label="Présence de Aminata Sow"><button aria-pressed="true">Présent</button><button aria-pressed="false">Absent</button></div></div>
<div class="ast-emargement__ligne"><span class="ast-avatar ast-avatar--petit">IN</span><p class="ast-emargement__nom">Ibrahima Ndiaye</p><div class="ast-filtres" role="group" aria-label="Présence de Ibrahima Ndiaye"><button aria-pressed="true">Présent</button><button aria-pressed="false">Absent</button></div></div>
<div class="ast-emargement__ligne"><span class="ast-avatar ast-avatar--petit">KF</span><p class="ast-emargement__nom">Khady Fall</p><div class="ast-filtres" role="group" aria-label="Présence de Khady Fall"><button aria-pressed="false">Présent</button><button aria-pressed="true">Absent</button></div></div>
<div class="ast-emargement__pied"><span>2 présents sur 3</span><button class="ast-btn ast-btn--primaire">Enregistrer</button></div></div>''',
'''La feuille de présence d'une session, faite pour être remplie debout, au téléphone, en 2 minutes.

- `ast-emargement` : une `ast-emargement__ligne` par participant (initiales, nom, choix Présent ou Absent avec les `ast-filtres`), puis `ast-emargement__pied` collé en bas avec le total et le bouton "Enregistrer".
- Par défaut tout le monde est "Présent" : on ne touche que les absents. Le total se met à jour en direct.
- Cibles de 44 px, un seul bouton principal.''',css='.ast-filtres button{min-height:44px;padding:0 12px;font-size:13px}')

w('CarteSession','Plateforme',300,'Session à venir ou passée',
'''<article class="ast-session" style="max-width:560px"><div class="ast-session__date"><span class="ast-session__jour">04</span><span class="ast-session__mois">Déc</span></div>
<div class="ast-session__corps"><span class="ast-badge ast-badge--confirme" style="align-self:flex-start"><span class="ast-etoile"></span>Confirmée</span>
<h3 class="ast-session__titre">Les métiers de la santé publique</h3><p class="ast-session__meta">14 h à 16 h, amphi B, Université Gaston Berger. 40 places.</p>
<div class="ast-session__actions"><a class="ast-btn ast-btn--secondaire" href="#">Voir la session</a><a class="ast-lien" href="#">Afficher le QR code</a></div></div></article>''',
'''Résume une session : quand, quoi, où, avec quel statut.

- `ast-session` : un bloc date indigo à gauche (`ast-session__jour`, `ast-session__mois`) et un corps avec le badge de statut, le titre, les infos pratiques et les actions.
- Statuts : Confirmée, En attente de la Fondation, Annulée, Terminée. Une session terminée remplace "Voir la session" par "Voir le bilan".
- Côté université et intervenant, aucune coordonnée personnelle. Le contact passe par la Fondation.''')

# ---------- FONDATIONS ----------
w('Lien','Fondations',160,'Lien dans un texte',
'''<p style="font:400 17px/26px var(--font-sans);margin:0">Lis les <a class="ast-lien" href="#">règles de la plateforme</a> avant de réserver, ou <a class="ast-lien" href="#">écris à la Fondation</a>.</p>''',
'''Un lien dans un texte courant : indigo, gras, souligné de 2 px. Au survol, fond jaune pâle. Au focus, anneau de 3 px.

Un lien mène quelque part, un bouton fait quelque chose. Le texte du lien décrit la destination ("Lire les règles"), jamais "cliquez ici".''')

w('Separateur','Fondations',180,'Filet simple ou avec astérisque',
'''<p style="font:400 17px/26px var(--font-sans);margin:0">Premier bloc.</p><hr class="ast-separateur"><p style="font:400 17px/26px var(--font-sans);margin:0">Deuxième bloc.</p><div class="ast-separateur ast-separateur--etoile" role="separator"><span class="ast-etoile"></span></div>''',
'''Sépare deux blocs de contenu : filet indigo de 2 px, ou filet avec astérisque terracotta au centre pour marquer un temps fort (changement de section, fin d'un parcours).

Un seul séparateur à astérisque par écran.''')

w('Accordeon','Fondations',360,'Questions fréquentes et détails repliables',
'''<div style="max-width:560px"><details class="ast-accordeon" open><summary>Qui choisit l'intervenant ?</summary><div class="ast-accordeon__corps">C'est la Fondation. Tu peux préciser un besoin, elle propose l'intervenant adapté.</div></details>
<details class="ast-accordeon"><summary>Combien de temps pour une réponse ?</summary><div class="ast-accordeon__corps">Entre 48 et 72 h.</div></details>
<details class="ast-accordeon"><summary>Mon avis est-il anonyme ?</summary><div class="ast-accordeon__corps">Oui. On ne garde ni ton nom ni ton numéro.</div></details></div>''',
'''Replie un contenu secondaire : FAQ, conditions, détails d'une session. Basé sur `<details>` et `<summary>` pour garder le clavier et les lecteurs d'écran.

- `ast-accordeon` et `ast-accordeon__corps`. En-tête fermé : blanc, "+" terracotta. Ouvert : fond indigo, "−" jaune pâle.
- Les accordéons s'empilent sans espace entre eux. Mets le titre sous forme de question.

Ne cache jamais une information nécessaire pour agir (le délai de réponse, la règle sur les contacts).''')

w('Infobulle','Fondations',200,'Aide courte au survol ou au focus',
'''<div style="padding-top:48px"><span class="ast-infobulle" data-ouvert="true"><button class="ast-btn ast-btn--tertiaire" aria-describedby="i1">Pourquoi 5 réponses ?</button><span role="tooltip" id="i1">Sous 5 avis, on ne montre rien : ça évite de reconnaître qui a répondu.</span></span></div>''',
'''Une explication d'une ou deux phrases, qui s'ouvre au survol et au focus clavier.

- `ast-infobulle` autour du déclencheur, un `<span role="tooltip">` relié par `aria-describedby`. Fond indigo, texte jaune pâle, 240 px maximum.
- Sur mobile, ne compte pas sur le survol : mets l'information en `ast-aide` sous le champ, ou dans un accordéon.

Jamais d'information indispensable dans une infobulle.''')
print('ok')
