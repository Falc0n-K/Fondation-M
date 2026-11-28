"use client";

// Assistant (bêta) : des réponses scriptées, mais tous les chiffres sont calculés par le moteur
// sur l'état courant de la démo. Une question tapée est rapprochée de la question connue la plus proche.
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { useMonde } from "@/lib/demo/etat";
import { dateLongue, echeance, MAINTENANT, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DOMAINES, type Demande, type Monde } from "@/lib/demo/monde";
import { statut } from "@/lib/statuts";

type Reponse = { texte: React.ReactNode; points?: string[]; liens?: { href: string; libelle: string }[]; source?: string };
type Question = { id: string; titre: string; question: string; mots: string[]; repondre: (m: Monde) => Reponse };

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
        <span className="c-big">{nombre(jeunes)} étudiants</span> émargés à {e.type === "universite" ? "l'" : ""}
        {e.sigle} {periode ? "en novembre" : "depuis septembre"}, sur {nombre(inscrits)} inscrits, soit un taux de présence de {M.pct(inscrits ? jeunes / inscrits : 0)}.
      </>
    ),
    points: [
      `${pluriel(tenues.length, "session")}${phare ? `, la plus suivie : « ${phare.theme} », ${phare.presents} présents sur ${phare.inscrits}` : ""}.`,
      M.avisRecus(tenues) >= M.SEUIL_AVIS ? `Note moyenne des tisseurs : ${M.note1(M.noteMoyenne(tenues))} sur 5, sur ${nombre(M.avisRecus(tenues))} avis.` : "Moins de 5 avis : la note reste masquée.",
    ],
    source: SOURCE,
  };
}

const QUESTIONS_FONDATION: Question[] = [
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

const QUESTIONS_UNIVERSITE: Question[] = [
  {
    id: "prochaine", titre: "Ma prochaine session", question: "Quand a lieu ma prochaine session, et avec qui ?", mots: ["prochaine", "quand", "session", "qui"],
    repondre: (m) => {
      const s = M.sessionsAVenir(m, { etablissementId: "ugb" })[0];
      if (!s) return { texte: <>Aucune session n&apos;est planifiée pour l&apos;instant.</>, liens: [{ href: "/universite/demandes/nouvelle", libelle: "Demander une session" }] };
      const t = M.tisseur(m, s.tisseurId);
      return {
        texte: (
          <>
            Votre prochaine rencontre est <b>{dateLongue(s.debut).toLowerCase()}</b>, {s.lieu}
            {t ? (
              <>
                , avec <b>{M.nomComplet(t)}</b>, {t.metierLong.toLowerCase()}
              </>
            ) : null}
            .
          </>
        ),
        points: [
          `« ${s.theme} », ${s.public}.`,
          s.supports?.length ? `${pluriel(s.supports.length, "support")} déjà disponible pour les étudiants.` : "Le tisseur n'a pas encore déposé de support.",
        ],
        liens: [{ href: "/universite/sessions", libelle: "Ouvrir mes sessions" }, { href: "/universite/sessions/emargement", libelle: "Préparer l'émargement" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "proposer", titre: "Proposer un intervenant", question: "Comment proposer un intervenant de mon réseau ?", mots: ["proposer", "reseau", "intervenant"],
    repondre: () => ({
      texte: (
        <>
          Depuis le menu <b>Proposer un intervenant</b>. Renseignez son métier, ses thèmes et son accord pour être contacté. La Fondation le rencontre puis vous
          prévient dès qu&apos;il est validé.
        </>
      ),
      liens: [{ href: "/universite/proposer", libelle: "Proposer un profil" }],
    }),
  },
  {
    id: "novembre", titre: "Présents en novembre", question: "Combien d'étudiants étaient présents en novembre ?", mots: ["novembre", "present", "combien"],
    repondre: (m) => ({ ...bilanEtab(m, "ugb", "2026-11"), liens: [{ href: "/universite/suivi", libelle: "Ouvrir le suivi" }] }),
  },
  {
    id: "demande", titre: "Ma demande du 4 décembre", question: "Où en est ma demande du 4 décembre ?", mots: ["demande", "4", "decembre", "ou en est"],
    repondre: (m) => {
      const d = M.demande(m, "0142") as Demande;
      const e = M.echeanceDemande(d);
      return {
        texte: (
          <>
            Votre demande 0142, « {d.theme} », est au statut <b>{statut(d.statut).libelle.toLowerCase()}</b>.
          </>
        ),
        points: [statut(d.statut).etape + ".", ...(e ? [`Prochaine réponse attendue ${echeance(e)}.`] : [])],
        liens: [{ href: "/universite/demandes/0142", libelle: "Suivre la demande 0142" }],
        source: SOURCE,
      };
    },
  },
  {
    id: "trimestre", titre: "Bilan du trimestre", question: "Quel est le bilan du trimestre ?", mots: ["bilan", "trimestre"],
    repondre: (m) => ({ ...bilanEtab(m, "ugb"), liens: [{ href: "/universite/suivi", libelle: "Ouvrir le suivi" }] }),
  },
];

const normaliser = (t: string) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function rapprocher(questions: Question[], texte: string) {
  const t = normaliser(texte);
  const scores = questions.map((q) => ({ q, n: q.mots.filter((mot) => t.includes(mot)).length }));
  const meilleur = scores.sort((a, b) => b.n - a.n)[0];
  return meilleur && meilleur.n > 0 ? meilleur.q : null;
}

type Echange = { cle: number; question: string; q: Question | null };

export function Assistant({ espace }: { espace: "fondation" | "universite" }) {
  const m = useMonde();
  const questions = espace === "fondation" ? QUESTIONS_FONDATION : QUESTIONS_UNIVERSITE;
  const id = useId();
  const [fil, setFil] = useState<Echange[]>(() => questions.slice(0, 2).map((q, k) => ({ cle: k, question: q.question, q })));
  const [saisie, setSaisie] = useState("");
  const [focusCle, setFocusCle] = useState<number | null>(null);
  const champ = useRef<HTMLInputElement>(null);
  const dernier = fil[fil.length - 1];

  useEffect(() => {
    if (focusCle === null) return;
    document.getElementById(`${id}-r-${focusCle}`)?.focus();
  }, [focusCle, id]);

  const demander = (question: string, q: Question | null) => {
    const cle = (fil[fil.length - 1]?.cle ?? 0) + 1;
    setFil([...fil, { cle, question, q }]);
    setFocusCle(cle);
  };
  const suggestions = questions.filter((q) => !fil.some((e) => e.q?.id === q.id));

  return (
    <div className="c-wrap">
      <aside className="c-hist" aria-label="Questions de cette conversation">
        <button
          type="button"
          className="m-btn"
          style={{ justifyContent: "center", marginBottom: 10 }}
          onClick={() => {
            setFil([]);
            setFocusCle(null);
            champ.current?.focus();
          }}
        >
          <Icon name="plus" size={14} />
          Nouvelle question
        </button>
        <p className="m-lab" style={{ padding: "4px 10px" }}>
          Dans cette conversation
        </p>
        {fil.length === 0 ? <p className="m-note" style={{ padding: "4px 10px" }}>Posez votre première question.</p> : null}
        {fil.map((e) => (
          <button key={e.cle} type="button" className="m-conv" aria-current={e === dernier ? "true" : undefined} onClick={() => setFocusCle(e.cle)}>
            {e.q?.titre ?? e.question}
          </button>
        ))}
      </aside>
      <section className="c-main" aria-label="Conversation avec l'assistant">
        <div className="c-thread" aria-live="polite">
          {fil.map((e) => {
            const r: Reponse = e.q
              ? e.q.repondre(m)
              : {
                  texte: <>Je ne sais pas encore répondre à cette question. Essayez une des suggestions, ou reformulez avec un nom d&apos;établissement, de tisseur ou un mois.</>,
                  liens: [espace === "fondation" ? { href: "/fondation/demandes", libelle: "Ouvrir les demandes" } : { href: "/universite/demandes", libelle: "Ouvrir mes demandes" }],
                };
            return (
              <div key={e.cle} style={{ display: "contents" }}>
                <div className="c-me">{e.question}</div>
                <div className="c-bot" id={`${id}-r-${e.cle}`} tabIndex={-1}>
                  <span className="c-av" aria-hidden="true">
                    <Icon name="assistant" size={18} />
                  </span>
                  <div className="c-msg">
                    <p>{r.texte}</p>
                    {r.points?.length ? (
                      <ul>
                        {r.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : null}
                    {r.liens?.length ? (
                      <div className="c-links">
                        {r.liens.map((l) => (
                          <Link key={l.href + l.libelle} href={l.href}>
                            {l.libelle}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                    {r.source ? <p className="c-src">{r.source}</p> : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {suggestions.length ? (
          <div className="c-sug" role="group" aria-label="Suggestions de questions">
            {suggestions.map((q) => (
              <button key={q.id} type="button" onClick={() => demander(q.question, q)}>
                {q.question}
              </button>
            ))}
          </div>
        ) : null}
        <form
          className="c-in"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            const texte = saisie.trim();
            if (!texte) {
              champ.current?.focus();
              return;
            }
            demander(texte, rapprocher(questions, texte));
            setSaisie("");
          }}
        >
          <Icon name="assistant" size={18} />
          <label htmlFor={`${id}-q`} className="m-vh">
            Votre question
          </label>
          <input id={`${id}-q`} ref={champ} value={saisie} onChange={(e) => setSaisie(e.target.value)} placeholder={espace === "fondation" ? "Qui intervient vendredi ?" : "Quand a lieu ma prochaine session ?"} />
          <button className="m-btn m-btn--accent" type="submit">
            Poser la question
          </button>
        </form>
      </section>
    </div>
  );
}
