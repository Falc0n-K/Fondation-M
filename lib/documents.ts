// Documents du volet protection des mineurs et conformité, rendus en pages imprimables sous /documents.
// Source unique des trois documents destinés aux établissements et aux tisseurs ; les fichiers
// docs/conformite/*.md en sont la version lisible dans le dépôt (même texte).
// Les deux documents internes (déclaration CDP, registre des traitements) restent dans docs/conformite/.

export const MENTION_PROJET = "Projet, à faire valider par un juriste ou la CDP avant usage";
export const A_COMPLETER = "À compléter par la Fondation";
export const VERSION = "Version de travail du 27 novembre 2026";

export type Bloc =
  | { t: "p"; texte: string }
  | { t: "liste"; items: string[] }
  | { t: "cases"; items: string[] }
  | { t: "champs"; items: string[] }
  | { t: "tableau"; entetes: [string, string]; lignes: [string, string][] }
  | { t: "note"; texte: string }
  | { t: "signatures"; items: string[] };

/** coupon : encadré à remplir et signer ; nouvellePage : commence une nouvelle feuille à l'impression. */
export type Section = { titre: string; blocs: Bloc[]; coupon?: boolean; nouvellePage?: boolean };

export type DocumentConformite = {
  slug: string;
  fichier: string;
  titre: string;
  pour: string;
  chapo: string;
  sections: Section[];
};

const lettreParents: DocumentConformite = {
  slug: "lettre-parents",
  fichier: "docs/conformite/lettre-autorisation-parentale.md",
  titre: "Autorisation parentale, programme Les tisseurs de destins",
  pour: "Lettre annuelle de l'établissement aux parents ou représentants légaux",
  chapo:
    "L'établissement remet cette lettre au début de chaque année scolaire, recueille le coupon signé, le conserve, puis coche la réponse de chaque famille sur la plateforme.",
  sections: [
    {
      titre: "Établissement",
      blocs: [
        {
          t: "champs",
          items: ["Nom de l'établissement", "Adresse de l'établissement", "Référent·e du programme dans l'établissement", "Année scolaire"],
        },
      ],
    },
    {
      titre: "Madame, Monsieur,",
      blocs: [
        {
          t: "p",
          texte:
            "Cette année, notre établissement participe au programme « Les tisseurs de destins » de la Fondation M. Des professionnels bénévoles, les tisseurs de destins, viennent raconter leur métier et leur parcours à nos élèves pour les aider à choisir leur voie. Une juriste, une sage-femme, un développeur, un pharmacien : chacun explique simplement ce qu'il fait, comment il y est arrivé, et répond aux questions des jeunes.",
        },
        {
          t: "p",
          texte:
            "Ces rencontres ont lieu pendant le temps scolaire, dans l'établissement ou en visioconférence, toujours en présence d'un adulte de l'établissement. Elles sont gratuites pour les familles.",
        },
        {
          t: "p",
          texte:
            "Pour que votre enfant y participe en étant inscrit à son nom, nous avons besoin de votre autorisation écrite. Elle vaut pour l'année scolaire en cours et vous pouvez la retirer à tout moment.",
        },
      ],
    },
    {
      titre: "Ce que nous enregistrons",
      blocs: [
        { t: "p", texte: "L'établissement inscrit votre enfant sur la plateforme de la Fondation M avec quatre informations seulement :" },
        { t: "liste", items: ["son prénom ;", "son nom ;", "sa classe ;", "la filière qu'il vise, ou « pas encore décidé »."] },
        {
          t: "p",
          texte:
            "S'y ajoutent votre réponse à cette lettre et sa présence aux sessions, notée par l'établissement sur la feuille de présence. Votre enfant n'a pas de compte et n'a rien à scanner pour signer.",
        },
      ],
    },
    {
      titre: "Ce que nous ne collectons jamais",
      blocs: [
        {
          t: "liste",
          items: [
            "Aucun numéro de téléphone, ni celui de votre enfant, ni le vôtre.",
            "Aucune adresse postale ni adresse électronique de votre enfant.",
            "Aucune date de naissance, aucune information sur sa santé, sa religion ou sa famille.",
            "Aucun lien entre le nom de votre enfant et ce qu'il écrit dans son avis.",
          ],
        },
        { t: "p", texte: "Les convocations et les rappels passent par l'établissement, comme pour toute activité scolaire. Votre enfant ne reçoit aucun SMS de la Fondation." },
      ],
    },
    {
      titre: "Qui voit quoi",
      blocs: [
        {
          t: "liste",
          items: [
            "L'établissement voit le nom de ses élèves.",
            "Le tisseur de destins voit seulement la classe et le nombre d'élèves, jamais leurs noms.",
            "La Fondation M voit des chiffres d'ensemble : nombre d'élèves, de sessions, d'avis. Elle n'accède au nom d'un élève qu'en cas d'incident, et cet accès est enregistré.",
            "Aucune information n'est vendue ni utilisée à des fins commerciales.",
          ],
        },
      ],
    },
    {
      titre: "L'avis de votre enfant",
      blocs: [
        {
          t: "p",
          texte:
            "Après une session, votre enfant peut dire ce qu'il en a pensé et ce qu'il a appris, sans donner son nom. La synthèse des avis ne s'affiche qu'à partir de cinq réponses, pour que personne ne puisse être reconnu.",
        },
      ],
    },
    {
      titre: "Les photos, un accord à part",
      blocs: [
        {
          t: "p",
          texte:
            "Des photos peuvent être prises pendant certaines sessions pour raconter le programme. Votre enfant n'apparaît sur aucune photo partagée sans votre accord. Si vous ne cochez rien, la réponse est non. Vous pouvez dire oui à la participation et non aux photos.",
        },
      ],
    },
    {
      titre: "Sans autorisation, votre enfant participe quand même",
      blocs: [
        {
          t: "p",
          texte:
            "Si vous n'autorisez pas l'inscription à son nom, votre enfant assiste aux sessions avec sa classe. Il est simplement compté dans l'effectif, sans son nom. Aucun élève n'est mis à l'écart.",
        },
      ],
    },
    {
      titre: "Combien de temps nous gardons ces informations",
      blocs: [
        {
          t: "tableau",
          entetes: ["Information", "Durée de conservation"],
          lignes: [
            ["Prénom, nom, classe, filière visée", "Jusqu'à la fin de l'année scolaire, puis un an"],
            ["Présence nominative aux sessions", "Un an, puis la présence est anonymisée"],
            ["Avis de votre enfant", "Anonyme dès le départ, conservé sous forme de chiffres d'ensemble"],
            ["Photos, si vous les avez acceptées", A_COMPLETER],
            ["Coupon signé, gardé par l'établissement", A_COMPLETER],
          ],
        },
      ],
    },
    {
      titre: "Vos droits",
      blocs: [
        {
          t: "p",
          texte:
            "La loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel vous permet de consulter, corriger ou faire effacer les informations de votre enfant, et de vous opposer à leur enregistrement. Vous pouvez retirer votre autorisation ou votre accord photos à tout moment, sans avoir à vous justifier.",
        },
        {
          t: "liste",
          items: [
            "Auprès de l'établissement : le ou la référent·e indiqué en haut de cette lettre.",
            `Auprès de la Fondation M : ${A_COMPLETER} (adresse électronique et adresse postale).`,
            "Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la Commission de protection des données personnelles (CDP) du Sénégal.",
          ],
        },
        { t: "p", texte: "Merci de votre confiance. Ensemble, nous aidons vos enfants à imaginer leur avenir." },
        { t: "signatures", items: ["Pour l'établissement, nom, fonction et signature", "Cachet de l'établissement"] },
      ],
    },
    {
      titre: "Coupon-réponse, à rendre à l'établissement",
      coupon: true,
      nouvellePage: true,
      blocs: [
        {
          t: "champs",
          items: ["Prénom et nom de l'élève", "Classe", "Filière visée, si votre enfant en a une", "Prénom et nom du parent ou représentant légal"],
        },
        { t: "p", texte: "Participation aux sessions, avec le nom de mon enfant :" },
        { t: "cases", items: ["J'autorise", "Je n'autorise pas : mon enfant participe et compte dans l'effectif, sans son nom"] },
        { t: "p", texte: "Photos de mon enfant pour raconter le programme :" },
        { t: "cases", items: ["J'accepte", "Je refuse, réponse retenue si aucune case n'est cochée"] },
        {
          t: "p",
          texte:
            "J'ai lu les informations de cette lettre. Je sais que je peux retirer mon autorisation ou mon accord photos à tout moment auprès de l'établissement.",
        },
        { t: "signatures", items: ["Fait à, le", "Signature du parent ou représentant légal"] },
      ],
    },
  ],
};

const charte: DocumentConformite = {
  slug: "charte",
  fichier: "docs/conformite/charte-intervenant.md",
  titre: "Charte du tisseur de destins",
  pour: "Engagement signé par chaque intervenant avant sa première session",
  chapo:
    "Vous offrez votre temps et votre parcours à des jeunes qui cherchent leur voie. Merci. Cette charte protège les jeunes, les établissements et vous-même. Elle est courte, et chaque point compte.",
  sections: [
    {
      titre: "1. Je m'engage bénévolement",
      blocs: [
        {
          t: "p",
          texte:
            "J'interviens à titre bénévole, sans rémunération ni contrepartie. Je respecte le programme convenu avec la Fondation et l'établissement. Je ne fais la promotion d'aucun produit, service, employeur, parti ou culte.",
        },
      ],
    },
    {
      titre: "2. Je passe toujours par la Fondation",
      blocs: [
        {
          t: "p",
          texte:
            "Tous mes échanges avec un établissement passent par la Fondation M, avant comme après la session. La Fondation relaie les messages, les changements d'horaire et les supports. Je ne cherche pas à joindre directement un établissement, un enseignant ou un élève.",
        },
      ],
    },
    {
      titre: "3. Aucun échange de coordonnées, aucun contact hors session",
      blocs: [
        {
          t: "liste",
          items: [
            "Je ne donne ni ne demande de numéro de téléphone, d'adresse électronique, d'adresse postale ou de compte de réseau social.",
            "Je ne contacte aucun jeune en dehors des sessions, ni avant ni après, y compris en ligne.",
            "Si un jeune souhaite garder le lien, je l'oriente vers son établissement ou vers la Fondation.",
            "Je ne photographie, ne filme et n'enregistre aucun jeune.",
          ],
        },
      ],
    },
    {
      titre: "4. Un adulte de l'établissement est toujours là",
      blocs: [
        {
          t: "p",
          texte:
            "Je n'interviens jamais seul avec des élèves. Un adulte de l'établissement est présent du début à la fin de chaque session. S'il doit s'absenter, je fais une pause jusqu'à son retour.",
        },
        {
          t: "p",
          texte:
            "En visioconférence, j'utilise uniquement le lien fourni par l'établissement. Je ne crée pas d'autre salle, je n'enregistre pas la séance et je n'utilise pas la messagerie privée avec les élèves.",
        },
      ],
    },
    {
      titre: "5. Je respecte chaque jeune",
      blocs: [
        {
          t: "p",
          texte:
            "J'écoute avec bienveillance, sans jugement, moquerie ni pression. Je respecte les convictions, l'origine, le genre et la situation de chacun. Mes propos, mes supports et ma tenue sont adaptés à un public jeune. Aucun geste ni propos déplacé n'est acceptable.",
        },
      ],
    },
    {
      titre: "6. Je respecte la confidentialité",
      blocs: [
        {
          t: "p",
          texte:
            "Je vois la classe et l'effectif, jamais le nom des élèves mineurs. Les avis des jeunes sont anonymes : je ne cherche pas à savoir qui a écrit quoi et je n'en diffuse pas le contenu. Je garde pour moi ce qu'un jeune confie pendant une session, sauf s'il est en danger.",
        },
      ],
    },
    {
      titre: "7. Je signale tout incident",
      blocs: [
        {
          t: "p",
          texte:
            "Si je suis témoin ou informé d'une situation inquiétante, un jeune en danger, un comportement déplacé ou un incident pendant la session, je préviens aussitôt l'adulte de l'établissement présent, puis la Fondation le jour même. Je ne mène pas d'enquête seul et je ne contacte pas la famille.",
        },
        { t: "note", texte: `Contact de la Fondation pour les incidents : ${A_COMPLETER}.` },
      ],
    },
    {
      titre: "8. En cas de manquement",
      blocs: [
        {
          t: "p",
          texte:
            "Selon la gravité, la Fondation peut me demander des explications, suspendre mes sessions à venir ou mettre fin à ma participation au programme. Un manquement grave peut être signalé à l'établissement et aux autorités compétentes. De mon côté, je peux quitter le programme à tout moment en prévenant la Fondation.",
        },
      ],
    },
    {
      titre: "9. La confiance, et mes données",
      blocs: [
        {
          t: "p",
          texte:
            "La Fondation M valide chaque tisseur : vérification du métier et entretien. Aucun extrait de casier judiciaire n'est demandé. La confiance repose sur mon parcours professionnel, sur la validation de la Fondation et sur mon engagement à cette charte.",
        },
        {
          t: "p",
          texte: `Mon profil, mes disponibilités et l'historique de mes sessions sont gérés par la Fondation. Je peux les consulter, les corriger ou demander leur suppression auprès de la Fondation : ${A_COMPLETER}.`,
        },
      ],
    },
    {
      titre: "Mon engagement",
      coupon: true,
      blocs: [
        { t: "champs", items: ["Prénom et nom", "Métier"] },
        { t: "p", texte: "J'ai lu la charte du tisseur de destins et je m'engage à la respecter à chaque session." },
        { t: "signatures", items: ["Fait à, le", "Signature, précédée de la mention « Lu et approuvé »"] },
      ],
    },
  ],
};

const convention: DocumentConformite = {
  slug: "convention",
  fichier: "docs/conformite/convention-fondation-ecole.md",
  titre: "Convention entre la Fondation M et l'établissement",
  pour: "Convention type sur l'organisation des sessions et la responsabilité des données des élèves",
  chapo:
    "Cette convention fixe ce que fait chacun pour que les sessions « Les tisseurs de destins » se déroulent bien et que les données des élèves, souvent mineurs, soient protégées.",
  sections: [
    {
      titre: "Entre les soussignés",
      blocs: [
        {
          t: "p",
          texte: `La Fondation M, ${A_COMPLETER} (forme juridique, siège, numéro d'enregistrement), représentée par ${A_COMPLETER}, ci-après « la Fondation ».`,
        },
        { t: "p", texte: "Et l'établissement :" },
        {
          t: "champs",
          items: ["Nom de l'établissement", "Adresse", "Représenté par, nom et fonction", "Référent·e désigné·e pour le programme, nom et fonction"],
        },
        { t: "p", texte: "ci-après « l'établissement »." },
      ],
    },
    {
      titre: "Article 1. Objet",
      blocs: [
        {
          t: "p",
          texte:
            "La présente convention organise la venue de professionnels bénévoles, les tisseurs de destins, auprès des élèves de l'établissement dans le cadre du programme « Les tisseurs de destins », et répartit les responsabilités des parties pour les données personnelles traitées sur la plateforme de la Fondation.",
        },
      ],
    },
    {
      titre: "Article 2. Rôle de la Fondation",
      blocs: [
        {
          t: "liste",
          items: [
            "Elle valide chaque tisseur avant sa première session : vérification du métier, entretien et signature de la charte du tisseur de destins.",
            "Elle reçoit les demandes de l'établissement, propose et attribue un tisseur, et peut aussi proposer des sessions à l'établissement.",
            "Elle relaie tous les échanges entre l'établissement et le tisseur. Aucune coordonnée n'est communiquée de part et d'autre avant qu'une session soit validée, et les échanges restent relayés par la Fondation.",
            "Elle fournit la plateforme, le modèle de lettre aux parents, la feuille de présence et la charte du tisseur.",
            "Elle prévient l'établissement de toute annulation ou de tout remplacement de tisseur.",
            "Elle mesure l'impact du programme à partir de chiffres d'ensemble.",
          ],
        },
      ],
    },
    {
      titre: "Article 3. Rôle de l'établissement",
      blocs: [
        {
          t: "liste",
          items: [
            "Il désigne un ou une référent·e, interlocuteur unique de la Fondation.",
            "Il demande ses sessions par la plateforme. Il peut demander le tisseur de son choix ; la Fondation valide ou non la demande.",
            "Il informe et convoque ses élèves, prépare la salle ou, pour une visioconférence, fournit le lien de connexion.",
            "Il garantit la présence d'un adulte de l'établissement du début à la fin de chaque session.",
            "Il tient la feuille de présence et l'enregistre sur la plateforme après la session.",
            "Il recueille chaque année l'autorisation des parents des élèves mineurs, dans les conditions de l'article 4.",
          ],
        },
      ],
    },
    {
      titre: "Article 4. Consentement des parents",
      blocs: [
        {
          t: "p",
          texte:
            "Au début de chaque année scolaire, l'établissement remet aux parents ou représentants légaux de chaque élève mineur le modèle de lettre fourni par la Fondation. Il recueille les coupons signés, les conserve et coche sur la plateforme la réponse de chaque famille.",
        },
        {
          t: "liste",
          items: [
            "Sans autorisation, l'élève participe aux sessions mais n'est compté que dans l'effectif, sans son nom.",
            "L'accord pour les photos et leur partage est distinct de l'autorisation de participation. Il est refusé par défaut. Aucune photo d'élève n'est diffusée sans accord coché.",
            "Quand une famille retire son autorisation ou son accord photos, l'établissement met la plateforme à jour sans délai.",
          ],
        },
      ],
    },
    {
      titre: "Article 5. Données des élèves",
      blocs: [
        {
          t: "p",
          texte:
            "Pour un élève mineur, seuls sont enregistrés le prénom, le nom, la classe et la filière visée, ainsi que l'autorisation parentale, l'accord photos et la présence aux sessions. Aucun numéro de téléphone, ni de l'élève ni de ses parents, aucune adresse et aucune date de naissance ne sont collectés. Les convocations et les rappels passent par l'établissement.",
        },
        {
          t: "liste",
          items: [
            "L'établissement voit ses élèves nominativement.",
            "Le tisseur voit la classe et l'effectif, jamais les noms.",
            "La Fondation voit des chiffres agrégés. Elle n'accède aux données nominatives qu'en cas d'incident, et chaque accès est enregistré dans le journal.",
            "Les avis des élèves sont anonymes et leur synthèse n'est affichée qu'à partir de cinq réponses. Les phrases « ce que j'ai appris » ne sont jamais reliées au nom d'un élève.",
            "Aucune relance par SMS n'est faite auprès des élèves mineurs.",
          ],
        },
      ],
    },
    {
      titre: "Article 6. Responsabilité des données",
      blocs: [
        {
          t: "p",
          texte:
            "Les parties retiennent, sous réserve de l'avis du juriste ou de la CDP, la répartition suivante. La Fondation est responsable du traitement réalisé sur la plateforme : sécurité, accès par rôle, durées de conservation, réponses aux demandes de droits qui lui parviennent. L'établissement est responsable de l'information des familles, du recueil et de la conservation des coupons signés, et de l'exactitude des données qu'il saisit.",
        },
        {
          t: "liste",
          items: [
            "Chaque partie garde confidentielles les données auxquelles elle accède et ne les utilise que pour le programme.",
            "Les comptes sont personnels : un identifiant ne se prête pas.",
            "Chaque partie prévient l'autre sans délai de toute perte, fuite ou accès non autorisé aux données des élèves.",
            "Une demande d'accès, de correction ou d'effacement reçue par une partie est transmise à l'autre si elle la concerne.",
          ],
        },
      ],
    },
    {
      titre: "Article 7. Déroulement et émargement",
      blocs: [
        {
          t: "p",
          texte:
            "Les élèves mineurs n'ont pas de QR code à scanner : l'établissement les émarge sur la feuille de présence. Les étudiants majeurs, quand il y en a, peuvent signer par QR code. En cas d'annulation, la partie qui annule prévient l'autre par la plateforme en indiquant le motif.",
        },
      ],
    },
    {
      titre: "Article 8. Sécurité des élèves et incidents",
      blocs: [
        {
          t: "p",
          texte:
            "Chaque tisseur a signé la charte du tisseur de destins : aucun échange de coordonnées, aucun contact hors session, visioconférence uniquement par le lien de l'établissement. En cas d'incident, l'adulte présent prend les mesures immédiates et prévient la Fondation le jour même. La Fondation peut suspendre le tisseur concerné et informe l'établissement des suites données.",
        },
      ],
    },
    {
      titre: "Article 9. Durées de conservation",
      blocs: [
        {
          t: "tableau",
          entetes: ["Donnée", "Durée"],
          lignes: [
            ["Identité des élèves mineurs", "Fin de l'année scolaire, puis un an"],
            ["Émargements nominatifs des mineurs", "Un an, puis anonymisés"],
            ["Données des étudiants majeurs", "Trois ans"],
            ["Avis", "Anonymes dès la saisie"],
            ["Coupons signés, gardés par l'établissement", A_COMPLETER],
          ],
        },
      ],
    },
    {
      titre: "Article 10. Gratuité",
      blocs: [
        {
          t: "p",
          texte:
            "Les sessions sont proposées sans frais pour l'établissement et les familles. Les tisseurs interviennent bénévolement. La présente convention n'entraîne aucun flux financier entre les parties.",
        },
      ],
    },
    {
      titre: "Article 11. Durée",
      blocs: [
        {
          t: "p",
          texte:
            "La convention prend effet à sa signature, pour l'année scolaire en cours. Elle est renouvelée chaque année scolaire par tacite reconduction, sauf résiliation. L'autorisation des parents, elle, est recueillie à nouveau chaque année.",
        },
      ],
    },
    {
      titre: "Article 12. Résiliation",
      blocs: [
        {
          t: "liste",
          items: [
            "Chaque partie peut mettre fin à la convention par écrit, avec un préavis d'un mois.",
            "En cas de manquement grave touchant la sécurité des élèves ou la protection de leurs données, la résiliation peut être immédiate.",
            "À la fin de la convention, les sessions à venir sont annulées. La Fondation supprime ou anonymise les données nominatives des élèves de l'établissement, dans le respect des durées de l'article 9, et ne garde que des chiffres d'ensemble.",
          ],
        },
      ],
    },
    {
      titre: "Article 13. Litiges",
      blocs: [
        {
          t: "p",
          texte: `La convention est soumise au droit sénégalais. Les parties cherchent d'abord une solution amiable. À défaut, le litige est porté devant la juridiction compétente : ${A_COMPLETER}.`,
        },
      ],
    },
    {
      titre: "Signatures",
      coupon: true,
      blocs: [
        { t: "champs", items: ["Fait à", "Le"] },
        { t: "p", texte: "En deux exemplaires originaux, un pour chaque partie." },
        { t: "signatures", items: ["Pour la Fondation M, nom, fonction et signature", "Pour l'établissement, nom, fonction, signature et cachet"] },
      ],
    },
  ],
};

export const documents: DocumentConformite[] = [lettreParents, charte, convention];

export function documentConformite(slug: string): DocumentConformite | undefined {
  return documents.find((d) => d.slug === slug);
}

/** Les cinq documents du volet conformité, pour la page Réglages de la Fondation. */
export const documentsConformite: { titre: string; pour: string; lien?: string; fichier: string }[] = [
  { titre: lettreParents.titre, pour: "Remise aux familles par l'établissement, chaque année", lien: "/documents/lettre-parents", fichier: lettreParents.fichier },
  { titre: charte.titre, pour: "Signée par chaque tisseur avant sa première session", lien: "/documents/charte", fichier: charte.fichier },
  { titre: convention.titre, pour: "Signée avec chaque établissement partenaire", lien: "/documents/convention", fichier: convention.fichier },
  { titre: "Dossier de déclaration à la CDP", pour: "Document interne, à préparer avec le juriste", fichier: "docs/conformite/declaration-cdp.md" },
  { titre: "Registre des traitements", pour: "Document interne, tenu à jour par la Fondation", fichier: "docs/conformite/registre-traitements.md" },
];
