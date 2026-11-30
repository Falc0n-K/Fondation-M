"use client";

// Réponses de l'assistant : chaque réponse est calculée à l'instant par le moteur sur l'état de la démo,
// avec les liens vers les vraies pages. Une question tapée est rapprochée de la question connue la plus proche.
// Ce n'est pas un modèle de langage : il répond à ce qu'il sait calculer, et le dit quand il ne sait pas.
import { dateLongue, echeance, MAINTENANT, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DOMAINES, TRANCHES_AGE, type Demande, type Monde } from "@/lib/demo/monde";
import { statut } from "@/lib/statuts";

export type Reponse = { texte: React.ReactNode; points?: string[]; liens?: { href: string; libelle: string }[]; source?: string };
export type Ctx = { etabId: string; bailleurId: string; tisseurId: string; entrepriseId: string };
export type Question = { id: string; titre: string; question: string; mots: string[]; repondre: (m: Monde, c: Ctx) => Reponse };


const SOURCE = "Source : émargements, avis et demandes de la plateforme, calculés à l'instant.";
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;

function bilanEtab(m: Monde, etabId: string, periode?: string): Reponse {
  const e = M.etablissement(m, etabId);
  const tenues = M.sessionsTenues(m, { etablissementId: etabId }).filter((s) => !periode || s.debut.startsWith(periode));
  const jeunes = M.jeunesEmarges(tenues);
  const inscrits = tenues.reduce((a, s) => a + s.inscrits, 0);
  const phare = [...tenues].sort((a, b) => b.presents - a.presents)[0];
  return {
    texte: (
      <>
        <span className="c-big">{nombre(jeunes)} {e.type === "universite" ? "étudiants" : "élèves"}</span> présents à {e.nom} {periode ? "en novembre" : "depuis septembre"}, sur {nombre(inscrits)} inscrits, soit un taux de présence de {M.pct(inscrits ? jeunes / inscrits : 0)}.
      </>
    ),
    points: [
      `${pluriel(tenues.length, "session")}${phare ? `, la plus suivie : « ${phare.theme} », ${phare.presents} présents sur ${phare.inscrits}` : ""}.`,
      M.avisRecus(tenues) >= M.SEUIL_AVIS ? `Note moyenne des tisseurs : ${M.note1(M.noteMoyenne(tenues))} sur 5, sur ${nombre(M.avisRecus(tenues))} avis.` : "Moins de 5 avis : la note reste masquée.",
    ],
    source: SOURCE,
  };
}

export const QUESTIONS_FONDATION: Question[] = [
  {
    id: "ugb", titre: "Étudiants émargés à l'UGB", question: "Combien d'étudiants ont été émargés à l'UGB ce trimestre ?", mots: ["emarge", "ugb", "etudiant", "presence"],
    repondre: (m) => ({ ...bilanEtab(m, "ugb"), liens: [{ href: "/fondation/etablissements/ugb", libelle: "Ouvrir la fiche de l'UGB" }, { href: "/fondation/agenda", libelle: "Voir les sessions dans l'agenda" }] }),
  },
  {
    id: "libres", titre: "Tisseurs libres le 4 déc.", question: "Quels tisseurs sont libres près de Saint-Louis le 4 décembre ?", mots: ["libre", "disponible", "saint-louis", "tisseur", "4"],
    repondre: (m) => {
      const d = M.demande(m, "0142") as Demande;
      const libres = M.candidatsPour(m, d).filter((c) => !c.occupe && c.distance <= 100).slice(0, 3);
      return {
        texte: <>Pour la demande 0142 de l&apos;UGB, {pluriel(libres.length, "tisseur")} sans autre session ce jour-là, triés par métier puis distance :</>,
        points: libres.map((c) => `${M.nomComplet(c.tisseur)}, ${c.tisseur.metier.toLowerCase()}, ${c.distance} km${c.correspond ? "" : ", autre domaine"}`),
        liens: [{ href: "/fondation/demandes/0142/proposer", libelle: "Proposer un tisseur pour la 0142" }, { href: "/fondation/demandes/0142", libelle: "Ouvrir la demande 0142" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "retard", titre: "Demandes en retard", question: "Quelles demandes dépassent leur échéance ?", mots: ["retard", "depasse", "72", "echeance"],
    repondre: (m) => {
      const enRetard = m.demandes.filter((d) => {
        const e = M.echeanceDemande(d);
        return e && versMs(e) < versMs(MAINTENANT);
      });
      const proches = m.demandes.filter((d) => !enRetard.includes(d) && M.echeanceDemande(d) && M.echeanceEnRetardOuProche(d));
      return {
        texte: enRetard.length ? <>{pluriel(enRetard.length, "demande")} dépasse{enRetard.length > 1 ? "nt" : ""} son échéance :</> : <>Aucune demande ne dépasse son échéance. Merci, l&apos;équipe tient ses promesses.</>,
        points: [
          ...enRetard.map((d) => `${d.id}, « ${d.theme} », ${M.etablissement(m, d.etablissementId).sigle} : ${statut(d.statut).libelle.toLowerCase()}, échéance ${echeance(M.echeanceDemande(d) as string)}`),
          ...(proches.length ? [`À surveiller dans les 24 h : ${proches.map((d) => d.id).join(", ")}.`] : []),
        ],
        liens: [{ href: "/fondation/demandes", libelle: "Ouvrir la file à traiter" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "themes", titre: "Note moyenne par thème", question: "Quelle est la note moyenne par thème ?", mots: ["note", "theme", "moyenne"],
    repondre: (m) => {
      const tenues = M.sessionsTenues(m);
      const lignes = (Object.keys(DOMAINES) as (keyof typeof DOMAINES)[])
        .map((dom) => {
          const s = tenues.filter((x) => M.demande(m, x.demandeId)?.domaine === dom);
          return { dom, s, n: M.avisRecus(s) };
        })
        .filter((x) => x.n >= M.SEUIL_AVIS)
        .sort((a, b) => M.noteMoyenne(b.s) - M.noteMoyenne(a.s));
      return {
        texte: <>Sur les sessions tenues, thème par thème :</>,
        points: lignes.map((x) => `${DOMAINES[x.dom]} : ${M.note1(M.noteMoyenne(x.s))} sur 5, ${nombre(x.n)} avis`),
        liens: [{ href: "/fondation/evaluations", libelle: "Ouvrir les évaluations" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "baila", titre: "Prochaine session de Baïla Diallo", question: "Quelle est la prochaine session de Baïla Diallo ?", mots: ["baila", "diallo", "prochaine"],
    repondre: (m) => {
      const s = M.sessionsAVenir(m, { tisseurId: "baila" })[0];
      return s
        ? {
            texte: <>La prochaine session de Baïla Diallo est <b>{dateLongue(s.debut).toLowerCase()}</b>, {M.etablissement(m, s.etablissementId).nom}, {s.lieu}.</>,
            points: [`« ${s.theme} », ${s.public}.`, `${pluriel(M.sessionsAVenir(m, { tisseurId: "baila" }).length, "session")} à venir en tout.`],
            liens: [{ href: `/fondation/demandes/${s.demandeId}`, libelle: `Ouvrir la demande ${s.demandeId}` }],
            source: SOURCE,
          }
        : { texte: <>Baïla Diallo n&apos;a pas de session à venir.</>, liens: [{ href: "/fondation/intervenants/baila", libelle: "Ouvrir sa fiche" }] };
    },
  },
  {
    id: "presence", titre: "Présence par université", question: "Quel est le taux de présence par université ?", mots: ["taux", "presence", "universite"],
    repondre: (m) => {
      const lignes = m.etablissements
        .filter((e) => e.type === "universite")
        .map((e) => ({ e, s: M.statsEtablissement(m, e.id) }))
        .filter((x) => x.s.sessions)
        .sort((a, b) => b.s.presence - a.s.presence);
      return {
        texte: <>Émargés divisés par inscrits, sur les sessions tenues :</>,
        points: lignes.map((x) => `${x.e.sigle} : ${M.pct(x.s.presence)}, ${nombre(x.s.jeunes)} étudiants sur ${pluriel(x.s.sessions, "session")}`),
        liens: [{ href: "/fondation/impact", libelle: "Ouvrir l'impact" }],
        source: SOURCE,
      };
    },
  },
];


export const QUESTIONS_ETABLISSEMENT: Question[] = [
  {
    id: "prochaine", titre: "Ma prochaine session", question: "Quand a lieu ma prochaine session, et avec qui ?", mots: ["prochaine", "quand", "session", "qui", "vient"],
    repondre: (m, c) => {
      const s = M.sessionsAVenir(m, { etablissementId: c.etabId }).sort((a, b) => a.debut.localeCompare(b.debut))[0];
      if (!s) return { texte: <>Aucune session n&apos;est planifiée pour l&apos;instant. Dites-nous ce dont vos jeunes ont besoin, la Fondation s&apos;occupe du reste.</>, liens: [{ href: "/etablissement/demandes/nouvelle", libelle: "Demander une session" }] };
      const t = M.tisseur(m, s.tisseurId);
      return {
        texte: (
          <>
            Votre prochaine rencontre est <b>{dateLongue(s.debut).toLowerCase()}</b>, {s.lieu}
            {t ? <>, avec <b>{M.nomComplet(t)}</b>, {t.metierLong.toLowerCase()}</> : null}.
          </>
        ),
        points: [`« ${s.theme} », ${s.public}.`, s.supports?.length ? `${pluriel(s.supports.length, "support")} déjà disponible.` : "Le tisseur n'a pas encore déposé de support."],
        liens: [{ href: "/etablissement/sessions", libelle: "Ouvrir mes sessions" }, { href: `/etablissement/demandes/${s.demandeId}`, libelle: "Voir le détail" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "demande", titre: "Où en est ma demande", question: "Où en est ma demande en cours ?", mots: ["demande", "ou en est", "statut", "attente", "confirmer"],
    repondre: (m, c) => {
      const enCours = m.demandes
        .filter((d) => d.etablissementId === c.etabId && ["envoyee", "en_recherche", "proposee", "a_confirmer"].includes(d.statut))
        .sort((a, b) => versMs(a.date) - versMs(b.date));
      if (!enCours.length) return { texte: <>Vous n&apos;avez aucune demande en cours. Toutes vos rencontres sont planifiées ou passées.</>, liens: [{ href: "/etablissement/demandes", libelle: "Ouvrir mes demandes" }] };
      return {
        texte: <>{pluriel(enCours.length, "demande")} en cours :</>,
        points: enCours.map((d) => {
          const e = M.echeanceDemande(d);
          return `${d.id}, « ${d.theme} » : ${statut(d.statut).libelle.toLowerCase()}${d.statut === "a_confirmer" ? ", c'est à vous de confirmer le créneau" : ""}${e ? `, réponse attendue ${echeance(e)}` : ""}.`;
        }),
        liens: enCours.slice(0, 2).map((d) => ({ href: `/etablissement/demandes/${d.id}`, libelle: d.statut === "a_confirmer" ? `Confirmer la demande ${d.id}` : `Suivre la demande ${d.id}` })),
        source: SOURCE,
      };
    },
  },
  {
    id: "trimestre", titre: "Bilan depuis la rentrée", question: "Quel est notre bilan depuis la rentrée ?", mots: ["bilan", "trimestre", "rentree", "combien", "present"],
    repondre: (m, c) => ({ ...bilanEtab(m, c.etabId), liens: [{ href: "/etablissement/evaluations", libelle: "Ouvrir les évaluations" }] }),
  },
  {
    id: "autorisations", titre: "Autorisations parentales", question: "Combien d'élèves n'ont pas encore d'autorisation parentale ?", mots: ["autorisation", "parent", "eleve", "consentement"],
    repondre: (m, c) => {
      if (M.etablissement(m, c.etabId).type === "universite")
        return { texte: <>Vos étudiants sont majeurs : aucune autorisation parentale n&apos;est demandée. Ils s&apos;inscrivent eux-mêmes par le lien de la session.</>, liens: [{ href: "/etablissement/sessions", libelle: "Ouvrir mes sessions" }] };
      const sans = m.eleves.filter((e) => !e.autorisation).length;
      return {
        texte: <><b>{sans} élèves</b> sur {m.eleves.length} n&apos;ont pas encore d&apos;autorisation : ils participent, mais ne sont comptés que dans l&apos;effectif, sans leur nom.</>,
        liens: [{ href: "/etablissement/eleves?autorisation=non", libelle: "Voir ces élèves" }, { href: "/documents/lettre-parents", libelle: "Télécharger la lettre aux parents" }],
        source: "Source : la liste de vos élèves, que vous seule voyez.",
      };
    },
  },
  {
    id: "proposer", titre: "Proposer un profil", question: "Comment proposer un professionnel de mon réseau ?", mots: ["proposer", "reseau", "professionnel", "intervenant", "profil"],
    repondre: () => ({
      texte: <>Depuis <b>Proposer un profil</b> : son métier, ses thèmes et son accord pour être contacté. La Fondation le rencontre, puis vous prévient dès qu&apos;il devient tisseur de destins.</>,
      liens: [{ href: "/etablissement/proposer", libelle: "Proposer un profil" }],
    }),
  },
  {
    id: "demander", titre: "Demander une session", question: "Comment demander une session ?", mots: ["demander", "comment", "nouvelle", "organiser"],
    repondre: () => ({
      texte: <>En deux étapes : le besoin (thème, public, date), puis le tisseur. Vous pouvez en souhaiter un ou laisser la Fondation choisir ; dans les deux cas, elle valide et sollicite le tisseur pour vous.</>,
      liens: [{ href: "/etablissement/demandes/nouvelle", libelle: "Demander une session" }, { href: "/etablissement/tisseurs", libelle: "Voir les tisseurs" }],
    }),
  },
];

export const QUESTIONS_INTERVENANT: Question[] = [
  {
    id: "prochaine", titre: "Ma prochaine session", question: "Quelle est ma prochaine session ?", mots: ["prochaine", "session", "quand", "ou"],
    repondre: (m, c) => {
      const s = M.sessionsAVenir(m, { tisseurId: c.tisseurId }).sort((a, b) => a.debut.localeCompare(b.debut))[0];
      if (!s) return { texte: <>Vous n&apos;avez pas de session à venir. La Fondation vous écrit dès qu&apos;un établissement a besoin de vous.</>, liens: [{ href: "/intervenant/propositions", libelle: "Voir les propositions" }] };
      const e = M.etablissement(m, s.etablissementId);
      return {
        texte: <>Votre prochaine rencontre est <b>{dateLongue(s.debut).toLowerCase()}</b>, {e.nom}, {s.lieu}.</>,
        points: [`« ${s.theme} », ${s.public}${s.mineurs ? `, ${s.inscrits} élèves (vous voyez la classe et l'effectif, jamais les noms)` : ""}.`, `${pluriel(M.sessionsAVenir(m, { tisseurId: c.tisseurId }).length, "session")} à venir en tout.`],
        liens: [{ href: "/intervenant/sessions", libelle: "Ouvrir mes sessions" }, { href: "/intervenant/supports", libelle: "Déposer un support" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "propositions", titre: "Propositions en attente", question: "Ai-je des propositions en attente ?", mots: ["proposition", "attente", "repondre", "demande"],
    repondre: (m, c) => {
      const liste = m.demandes.filter((d) => d.statut === "proposee" && d.tisseurId === c.tisseurId);
      return liste.length
        ? {
            texte: <>{pluriel(liste.length, "proposition")} vous attend{liste.length > 1 ? "ent" : ""}. Un oui ou un non nous aide autant :</>,
            points: liste.map((d) => `« ${d.theme} », ${M.etablissement(m, d.etablissementId).nom}, ${dateLongue(d.date).toLowerCase()}.`),
            liens: [{ href: "/intervenant/propositions", libelle: "Répondre aux propositions" }],
            source: SOURCE,
          }
        : { texte: <>Aucune proposition en attente. Merci, vous avez répondu à tout.</>, liens: [{ href: "/intervenant/sessions", libelle: "Ouvrir mes sessions" }] };
    },
  },
  {
    id: "impact", titre: "Mon impact", question: "Combien de jeunes ai-je rencontrés ?", mots: ["impact", "jeunes", "combien", "rencontre", "note"],
    repondre: (m, c) => {
      const st = M.statsTisseur(m, c.tisseurId);
      return {
        texte: <>Vous avez rencontré <span className="c-big">{nombre(st.jeunes)} jeunes</span> en {pluriel(st.sessions, "session")}, dans {pluriel(st.etablissements, "établissement")}.</>,
        points: st.avis >= M.SEUIL_AVIS ? [`Ils vous donnent ${M.note1(st.note)} sur 5, sur ${nombre(st.avis)} avis anonymes.`] : ["Moins de 5 avis : la note reste masquée."],
        liens: [{ href: "/intervenant/partager", libelle: "Voir et partager mon impact" }],
        source: SOURCE,
      };
    },
  },
];

const fcfa = (n: number) => `${nombre(n)} FCFA`;

export const QUESTIONS_BAILLEUR: Question[] = [
  {
    id: "jeunes", titre: "Jeunes touchés", question: "Combien de jeunes mon soutien a-t-il touchés ?", mots: ["jeunes", "combien", "touche", "impact", "soutien"],
    repondre: (m, c) => {
      const b = M.bailleur(m, c.bailleurId);
      const sessions = b.programmes.flatMap((p) => M.sessionsProgramme(m, p)).filter(M.sessionTenue);
      const etabs = new Set(sessions.map((s) => s.etablissementId));
      return {
        texte: <>Votre soutien a permis à <span className="c-big">{nombre(M.jeunesEmarges(sessions))} jeunes</span> de rencontrer un professionnel, en {pluriel(sessions.length, "session")} dans {pluriel(etabs.size, "établissement")}.</>,
        points: b.programmes.map((p) => {
          const st = M.statsProgramme(m, p);
          return `${p.nom} : ${nombre(st.jeunes)} jeunes, ${st.tenues} sessions tenues sur ${p.objectifSessions} prévues.`;
        }),
        liens: [{ href: "/bailleur", libelle: "Ouvrir mon tableau de bord" }, { href: "/bailleur/programmes", libelle: "Voir mes programmes" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "parite", titre: "Filles et garçons", question: "Quelle est la part de filles parmi les jeunes ?", mots: ["fille", "femme", "parite", "genre", "garcon"],
    repondre: (m, c) => {
      const b = M.bailleur(m, c.bailleurId);
      const p = M.profilJeunes(b.programmes.flatMap((x) => M.sessionsProgramme(m, x)).filter(M.sessionTenue));
      return {
        texte: <><span className="c-big">{M.pct(p.partFemmes)}</span> des jeunes rencontrés grâce à vous sont des filles et des jeunes femmes, soit {nombre(p.femmes)} sur {nombre(p.total)}.</>,
        liens: [{ href: "/bailleur#profil", libelle: "Voir le profil des jeunes" }],
        source: "Source : feuilles d'émargement, comptées sans aucun nom.",
      };
    },
  },
  {
    id: "ages", titre: "Tranches d'âge", question: "Quel âge ont les jeunes rencontrés ?", mots: ["age", "tranche", "ans", "mineur"],
    repondre: (m, c) => {
      const b = M.bailleur(m, c.bailleurId);
      const p = M.profilJeunes(b.programmes.flatMap((x) => M.sessionsProgramme(m, x)).filter(M.sessionTenue));
      return {
        texte: <>Répartition par âge des {nombre(p.total)} jeunes rencontrés :</>,
        points: TRANCHES_AGE.filter((t) => p.ages[t]).map((t) => `${t === "26+" ? "26 ans et plus" : `${t.replace("-", " à ")} ans`} : ${nombre(p.ages[t])} (${M.pct(p.total ? p.ages[t] / p.total : 0)})`),
        liens: [{ href: "/bailleur#profil", libelle: "Voir le profil des jeunes" }],
        source: "Source : feuilles d'émargement, comptées sans aucun nom.",
      };
    },
  },
  {
    id: "argent", titre: "Où va mon soutien", question: "Où est allé mon argent ?", mots: ["argent", "fonds", "depense", "budget", "ou", "utilise"],
    repondre: (m, c) => {
      const b = M.bailleur(m, c.bailleurId);
      return {
        texte: <>Voici, programme par programme, ce qui a été engagé et utilisé :</>,
        points: b.programmes.map((p) => `${p.nom} : ${fcfa(p.utilise)} utilisés sur ${fcfa(p.engage)} (${p.repartition.map((r) => `${r.poste.toLowerCase()} ${M.pct(r.part)}`).join(", ")}).`),
        liens: b.programmes.slice(0, 2).map((p) => ({ href: `/bailleur/programmes?p=${p.id}`, libelle: `Ouvrir « ${p.nom} »` })),
        source: "Source : comptabilité de la Fondation, mise à jour chaque mois.",
      };
    },
  },
  {
    id: "visite", titre: "Passer saluer les jeunes", question: "Quand puis-je passer saluer les jeunes ?", mots: ["visite", "passer", "saluer", "venir", "rencontrer"],
    repondre: (m, c) => {
      const b = M.bailleur(m, c.bailleurId);
      const prochaines = b.programmes.flatMap((p) => M.sessionsProgramme(m, p)).filter((s) => !M.sessionTenue(s) && versMs(s.debut) > versMs(MAINTENANT)).sort((a, b2) => a.debut.localeCompare(b2.debut)).slice(0, 3);
      return prochaines.length
        ? {
            texte: <>Les jeunes seront heureux de vous voir. Prochaines rencontres que vous soutenez :</>,
            points: prochaines.map((s) => `${dateLongue(s.debut)}, ${M.etablissement(m, s.etablissementId).nom} : « ${s.theme} ».`),
            liens: [{ href: "/bailleur/demandes", libelle: "Prévenir la Fondation de ma visite" }],
            source: SOURCE,
          }
        : { texte: <>Aucune rencontre n&apos;est encore planifiée sur vos programmes. La Fondation vous prévient dès qu&apos;une date est fixée.</>, liens: [{ href: "/bailleur/demandes", libelle: "Écrire à la Fondation" }] };
    },
  },
  {
    id: "histoire", titre: "Une histoire de terrain", question: "Racontez-moi une rencontre que j'ai soutenue", mots: ["histoire", "terrain", "raconte", "concret", "temoignage", "rencontre"],
    repondre: (m, c) => {
      const b = M.bailleur(m, c.bailleurId);
      const tenues = b.programmes.flatMap((p) => M.sessionsProgramme(m, p)).filter(M.sessionTenue);
      const s = tenues.find((x) => m.phrases.some((ph) => ph.sessionId === x.id)) ?? tenues[0];
      if (!s) return { texte: <>Les premières rencontres de vos programmes arrivent bientôt.</> };
      const t = M.tisseur(m, s.tisseurId);
      const ph = m.phrases.find((x) => x.sessionId === s.id);
      return {
        texte: <>{dateLongue(s.debut)}, à {M.etablissement(m, s.etablissementId).nom}, {M.etablissement(m, s.etablissementId).ville} : {t ? M.nomComplet(t) : "un tisseur"} a rencontré {s.presents} jeunes sur « {s.theme} ».</>,
        points: ph ? [`Un jeune a écrit, sans son nom : « ${ph.texte} »`] : [],
        liens: [{ href: `/bailleur#terrain`, libelle: "Voir les fiches de terrain" }],
        source: SOURCE,
      };
    },
  },
];

export const QUESTIONS_ENTREPRISE: Question[] = [
  {
    id: "collaborateurs", titre: "Mes collaborateurs", question: "Où en sont mes collaborateurs ?", mots: ["collaborateur", "equipe", "salarie", "statut"],
    repondre: (m, c) => {
      const liste = m.tisseurs.filter((t) => t.proposePar === c.entrepriseId);
      return {
        texte: <>{pluriel(liste.length, "collaborateur")} proposé{liste.length > 1 ? "s" : ""} à la Fondation :</>,
        points: liste.map((t) => `${M.nomComplet(t)}, ${t.metier.toLowerCase()} : ${t.statut === "valide" ? "tisseur de destins actif" : "en validation à la Fondation"}.`),
        liens: [{ href: "/entreprise", libelle: "Ouvrir mon accueil" }, { href: "/entreprise/proposer", libelle: "Proposer un collaborateur" }],
        source: SOURCE,
      };
    },
  },
];
