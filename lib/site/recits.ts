// Récits et actualités du site public : source unique pour l'accueil, la page Récits,
// la page de chaque récit, le plan du site et les données structurées.
// Les chiffres cités viennent du moteur (lib/moteur.ts), jamais d'une saisie à la main.
import { mondeInitial } from "@/lib/demo/monde";
import { chiffresPilote } from "@/lib/moteur";
import { nombre } from "@/lib/dates";

import type { Bloc, Categorie, Recit } from "./recit-type";
export type { Bloc, Categorie, Recit };
export { dateRecit } from "./recit-type";

const c = chiffresPilote(mondeInitial());
const DIX = ["Aucun", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix"];
/** Jusqu'à dix, en toutes lettres (« cinq universités ») ; au-delà, en chiffres. */
const enLettres = (n: number) => (n <= 10 ? DIX[n].toLowerCase() : nombre(n));

const RECITS: Recit[] = [
  {
    slug: "au-bord-de-la-mer",
    categorie: "Récit",
    titre: "Au bord de la mer, une classe pas comme les autres",
    chapo:
      "Un tableau blanc, quelques chaises et l'océan pour horizon : récit d'une rencontre où des étudiants ont osé poser les questions qui comptent.",
    date: "2026-11-12",
    photo: { src: "/images/photos/mer2.jpg", alt: "Un intervenant face à des étudiants au bord de la mer", position: "center 60%" },
    corps: [
      {
        type: "p",
        texte:
          "Ils étaient une dizaine, en chemise blanche, carnet sur les genoux. Face à eux, un professionnel venu raconter son métier. Pas un cours, pas une conférence : une conversation. Le genre de conversation que beaucoup d'entre eux n'avaient jamais eue.",
      },
      { type: "h2", texte: "Les questions qu'on n'ose pas poser" },
      {
        type: "p",
        texte:
          "Au début, le silence. Puis une main se lève. « Est-ce que vous avez déjà eu peur de vous tromper ? » La réponse vient sans détour : oui, souvent. Il raconte une première orientation ratée, un changement de cap, des années de doute avant de trouver sa place. Les regards changent. Ce n'est plus un expert qui parle, c'est quelqu'un qui leur ressemble.",
      },
      {
        type: "p",
        texte:
          "C'est tout l'esprit des tisseurs de destins. Personne ne vient avec un parcours parfait. Chacun apporte un fil : une expérience, un échec surmonté, un conseil qu'il aurait aimé recevoir à vingt ans.",
      },
      { type: "citation", texte: "« Je croyais être la seule à ne pas savoir quoi faire. En fait, lui non plus ne savait pas, à mon âge. »" },
      { type: "h2", texte: "Repartir avec une prochaine étape" },
      {
        type: "p",
        texte:
          "À la fin de la rencontre, chaque étudiant a noté une action concrète : contacter une entreprise, se renseigner sur une filière, demander un stage. Puis ils ont scanné un QR code pour donner leur avis, de façon anonyme. Ces retours aident la Fondation à améliorer chaque session.",
      },
      {
        type: "p",
        texte:
          "Quand le soleil a commencé à baisser, personne ne semblait pressé de partir. Les conversations ont continué, par petits groupes, au bord de l'eau.",
      },
    ],
  },
  {
    slug: "les-tisseurs-arrivent-dans-les-universites",
    categorie: "Annonce",
    titre: `Les tisseurs de destins arrivent dans ${enLettres(c.universites)} universités`,
    chapo: `Le pilote du programme s'ouvre dans ${enLettres(c.universites)} universités du Sénégal. Les premières rencontres ont déjà eu lieu, d'autres sont prévues jusqu'à la fin de l'année.`,
    date: "2026-11-05",
    photo: { src: "/images/photos/foule1.jpg", alt: "Étudiants réunis lors d'une cérémonie", position: "center" },
    corps: [
      {
        type: "p",
        texte: `Cette année, la Fondation M lance le pilote des tisseurs de destins : ${enLettres(c.universites)} universités ont rejoint le programme, aux côtés d'un premier lycée à Dakar. Chacune a désigné un référent qui fait le lien avec la Fondation.`,
      },
      { type: "h2", texte: "Comment ça marche" },
      {
        type: "p",
        texte:
          "L'université demande une session sur un thème : les métiers de la santé, le droit du travail, le numérique. La Fondation trouve le professionnel le plus proche, vérifie ses disponibilités et organise la rencontre. L'université n'a aucune logistique à gérer : elle réserve une salle et partage le lien d'inscription avec ses étudiants.",
      },
      {
        type: "p",
        texte: `Depuis le début du pilote, ${c.sessions} sessions ont été organisées ou programmées, et ${nombre(c.jeunes)} jeunes ont déjà rencontré un professionnel.`,
      },
      { type: "h2", texte: "Et ensuite" },
      {
        type: "p",
        texte:
          "Les enseignements du pilote serviront à ouvrir le programme à d'autres universités, collèges et lycées, puis aux écoles primaires. Chaque avis laissé par un étudiant compte dans ces choix.",
      },
    ],
  },
  {
    slug: "ce-que-les-etudiants-nous-ont-appris",
    categorie: "Portrait",
    titre: "Ce que les étudiants nous ont appris cette année",
    chapo:
      "À la fin de chaque session, les étudiants écrivent en une phrase ce qu'ils retiennent. Nous avons relu ces phrases, et elles nous ont beaucoup appris.",
    date: "2026-10-28",
    photo: { src: "/images/photos/portrait.jpg", alt: "Portrait d'une diplômée souriante", position: "center 25%" },
    corps: [
      {
        type: "p",
        texte:
          "Après chaque rencontre, l'étudiant peut laisser un avis anonyme et compléter une phrase : « Ce que j'ai appris aujourd'hui ». Ces phrases ne sont jamais reliées à un nom. Elles disent pourtant beaucoup.",
      },
      { type: "citation", texte: "« Qu'on peut changer de voie sans avoir échoué. »" },
      {
        type: "p",
        texte:
          "Beaucoup parlent du droit à l'erreur. D'autres découvrent qu'un métier qu'ils imaginaient lointain s'exerce à quelques kilomètres de chez eux. Certains repartent simplement avec un mot qu'ils ne connaissaient pas : alternance, stage, reconversion.",
      },
      { type: "citation", texte: "« Que poser une question n'est pas avouer qu'on ne sait rien. »" },
      { type: "h2", texte: "Ce que nous changeons" },
      {
        type: "p",
        texte:
          "Ces retours nous ont conduits à laisser plus de temps aux questions, à proposer des ateliers en petit groupe et à demander aux tisseurs de parler aussi de leurs détours, pas seulement de leurs réussites.",
      },
    ],
  },
  {
    slug: "aissatou-choisir-sa-voie",
    categorie: "Portrait",
    titre: "Aïssatou, 22 ans : « J'ai osé choisir ma propre voie »",
    chapo:
      "Elle voulait faire comme tout le monde. Une heure avec une cheffe d'entreprise lui a donné le courage de choisir autrement.",
    date: "2026-10-24",
    photo: { src: "/images/photos/etu_coach.jpg", alt: "Portrait d'une étudiante souriante en tenue de cérémonie", position: "center 30%" },
    corps: [
      {
        type: "p",
        texte:
          "En deuxième année, Aïssatou suivait la filière que ses amis avaient choisie. « Je me disais que c'était plus sûr. Je n'avais jamais rencontré quelqu'un qui faisait un autre métier que ceux de ma famille. »",
      },
      { type: "h2", texte: "Une heure qui change le regard" },
      {
        type: "p",
        texte:
          "Un après-midi, son université accueille une cheffe d'entreprise venue raconter son parcours : une reconversion à trente ans, une entreprise créée avec presque rien, des erreurs qu'elle ne cache pas. Aïssatou reste après la session pour poser une dernière question.",
      },
      { type: "citation", texte: "« Je voulais faire comme tout le monde. Une heure avec une cheffe d'entreprise m'a donné le courage de choisir ma propre voie. »" },
      { type: "h2", texte: "Et aujourd'hui" },
      {
        type: "p",
        texte:
          "Elle termine un master en gestion et prépare son premier stage dans une jeune entreprise de Dakar. Elle dit qu'elle aimerait, un jour, devenir à son tour tisseuse de destins.",
      },
    ],
  },
  {
    slug: "satisfaits-de-leur-rencontre",
    categorie: "Résultats",
    titre: `${DIX[c.surDix]} étudiants sur dix satisfaits de leur rencontre`,
    chapo: `Sur ${nombre(c.jeunes)} jeunes rencontrés pendant le pilote, ${Math.round(c.satisfaits * 100)} % de ceux qui ont donné leur avis se disent satisfaits de la rencontre.`,
    date: "2026-10-20",
    photo: { src: "/images/photos/etu_homme.jpg", alt: "Portrait d'un étudiant diplômé", position: "center 30%" },
    corps: [
      {
        type: "p",
        texte: `Depuis le début du pilote, ${c.sessionsTenues} sessions ont eu lieu dans ${enLettres(c.etablissements)} établissements. Après chacune, les étudiants donnent leur avis en deux écrans, de façon anonyme.`,
      },
      { type: "h2", texte: "Ce que disent les chiffres" },
      {
        type: "p",
        texte: `${Math.round(c.satisfaits * 100)} % des étudiants qui ont répondu donnent une note de 4 ou 5 sur 5. Ils sont nombreux à dire qu'ils voient plus clair dans leur orientation, ou qu'ils savent désormais quelle prochaine étape franchir.`,
      },
      {
        type: "p",
        texte:
          "Pour les élèves mineurs, nous n'affichons une synthèse qu'à partir de cinq réponses, et aucune phrase n'est jamais reliée à un nom.",
      },
      { type: "h2", texte: "Ce qu'ils ne disent pas encore" },
      {
        type: "p",
        texte:
          "Un avis donné le jour même ne dit pas tout. C'est pourquoi la Fondation suivra aussi, avec l'accord des étudiants majeurs, ce qu'ils deviennent quelques mois plus tard.",
      },
    ],
  },
  {
    slug: "tisseurs-numerique",
    categorie: "Appel",
    titre: "Nous cherchons des tisseurs dans le numérique",
    chapo:
      "Développeuses, data analystes, cheffes de projet : les étudiants posent beaucoup de questions sur les métiers du numérique. Nous cherchons des professionnels pour leur répondre.",
    date: "2026-10-14",
    photo: { src: "/images/intervenants/ibrahima.jpg", alt: "Ibrahima Ndoye, développeur et tisseur de destins", position: "center 25%" },
    corps: [
      {
        type: "p",
        texte:
          "C'est le thème le plus demandé par les universités cette année. Les étudiants veulent savoir à quoi ressemble une journée de travail, quelles études mènent où, et si l'on peut apprendre seul.",
      },
      { type: "h2", texte: "Ce que nous vous demandons" },
      {
        type: "p",
        texte:
          "Une ou deux rencontres par trimestre, près de chez vous ou en visioconférence. Vous racontez votre parcours, vous répondez aux questions. La Fondation s'occupe de tout le reste : elle trouve l'établissement, prépare la session et vous transmet les questions à l'avance.",
      },
      {
        type: "p",
        texte: "Il suffit de quelques minutes pour proposer votre profil. La Fondation vous rappelle pour un court entretien avant de vous présenter aux établissements.",
      },
    ],
  },
  {
    slug: "une-journee-avec-l-equipe",
    categorie: "Coulisses",
    titre: "Une journée avec l'équipe de la Fondation",
    chapo: "Recevoir les demandes, trouver le bon tisseur, rappeler un référent, relire les avis : une journée ordinaire au cœur du programme.",
    date: "2026-10-06",
    corps: [
      {
        type: "p",
        texte:
          "Le matin commence par la file des demandes. Chaque demande d'établissement est prise en charge dans la journée : la coordination vérifie le thème, la date, le nombre de places, puis cherche le tisseur le plus proche.",
      },
      { type: "h2", texte: "Le bon fil au bon endroit" },
      {
        type: "p",
        texte:
          "Trouver le bon professionnel, c'est plus qu'un calendrier. Il faut un métier qui parle aux étudiants, une distance raisonnable, et quelqu'un qui sait raconter ses doutes autant que ses réussites.",
      },
      {
        type: "p",
        texte:
          "L'après-midi, l'équipe relit les avis des sessions passées et remercie chaque tisseur. Parce qu'un destin ne se tisse jamais seul, et que ceux qui donnent de leur temps méritent de savoir ce qu'il a changé.",
      },
    ],
  },
  {
    slug: "nouveaux-partenaires",
    categorie: "Annonce",
    titre: "De nouveaux partenaires rejoignent le tissage",
    chapo: "Fondations, entreprises et institutions s'engagent à nos côtés pour financer des sessions et suivre leur impact.",
    date: "2026-09-30",
    photo: { src: "/images/photos/remise.jpg", alt: "Une remise de cadeau lors d'une cérémonie", position: "center 40%" },
    corps: [
      {
        type: "p",
        texte:
          "Le programme reste gratuit pour les établissements et pour les jeunes. Ce sont nos partenaires qui le rendent possible, en finançant des sessions ou en proposant à leurs collaborateurs de devenir tisseurs.",
      },
      { type: "h2", texte: "Un soutien dont on voit les effets" },
      {
        type: "p",
        texte:
          "Chaque partenaire suit l'impact de son soutien : nombre de jeunes rencontrés, établissements touchés, avis des étudiants. Les rapports sont publiés chaque trimestre.",
      },
      {
        type: "p",
        texte: "Vous souhaitez rejoindre le tissage ? L'équipe de la Fondation vous répond sous 48 à 72 h.",
      },
    ],
  },
];

/** Récits du plus récent au plus ancien. */
export const recits = (): Recit[] => [...RECITS].sort((a, b) => b.date.localeCompare(a.date));
export const recit = (slug: string) => RECITS.find((r) => r.slug === slug);
/** Récits à lire ensuite : les plus récents, sauf celui qu'on lit. */
export const autresRecits = (slug: string, n = 3) => recits().filter((r) => r.slug !== slug).slice(0, n);

/** Temps de lecture arrondi à la minute supérieure (200 mots par minute). */
export function lecture(r: Recit) {
  const mots = [r.chapo, ...r.corps.map((b) => b.texte)].join(" ").split(/\s+/).length;
  return Math.max(1, Math.ceil(mots / 200));
}
