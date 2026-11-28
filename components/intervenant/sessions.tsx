"use client";

import Link from "next/link";
import { useId } from "react";
import { ContactFondation, StatutDemande, VisageEtab } from "@/components/demo";
import { FilPartie } from "@/components/messages";
import { Gratitude, MOI } from "@/components/intervenant/accueil";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte, dateLongue, heure, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import type { Session } from "@/lib/demo/monde";

/** Public vu par le tisseur : la classe et l'effectif, jamais les noms des élèves. */
const publicTisseur = (s: Session, places?: number) => (s.mineurs ? `${s.public}, ${s.inscrits} élèves (un adulte de l'école présent)` : `${s.public}${places ? `, ${places} places` : ""}`);

// Maquette de référence : design/screens/intervenant__IntSessions.jpg
export function SessionsTisseur() {
  const m = useMonde();
  const { lire, lien } = useFiltresUrl();
  const vue = lire("vue") === "passees" ? "passees" : "avenir";
  const aVenir = M.sessionsAVenir(m, { tisseurId: MOI });
  const passees = M.sessionsTenues(m, { tisseurId: MOI }).sort((a, b) => versMs(b.debut) - versMs(a.debut));
  const s = M.statsTisseur(m, MOI);
  const liste = vue === "avenir" ? aVenir : passees;
  return (
    <>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Sessions animées</p>
          <p className="m-big">{s.sessions}</p>
          <p className="m-evol">Dans {s.etablissements} établissements</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Jeunes rencontrés</p>
          <p className="m-big">{nombre(s.jeunes)}</p>
          <p className="m-evol">Émargés, pas seulement inscrits</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Leur note</p>
          <p className="m-big">{M.note1(s.note)}</p>
          <p className="m-evol">Sur {s.avis} avis anonymes</p>
        </div>
      </div>
      <div className="m-filtres" data-gere role="group" aria-label="Période">
        <Link href={lien({ vue: null })} aria-current={vue === "avenir" ? "true" : undefined} replace scroll={false}>
          À venir <i>{aVenir.length}</i>
        </Link>
        <Link href={lien({ vue: "passees" })} aria-current={vue === "passees" ? "true" : undefined} replace scroll={false}>
          Passées <i>{passees.length}</i>
        </Link>
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section className="m-card" style={{ flex: "2 1 520px", minWidth: 0 }}>
          {liste.length === 0 ? (
            <div className="m-vide">
              <b>{vue === "avenir" ? "Aucune session prévue" : "Pas encore de session passée"}</b>
              <p>{vue === "avenir" ? "Dès qu'un établissement confirme, la session apparaît ici." : "Votre première rencontre sera la plus belle."}</p>
            </div>
          ) : null}
          {liste.map((x) => {
            const e = M.etablissement(m, x.etablissementId);
            const d = M.demande(m, x.demandeId)!;
            return (
              <div className="m-ligne" key={x.id}>
                <VisageEtab e={e} decoratif />
                <p className="m-n" style={{ flex: "2 1 0" }}>
                  {x.theme}
                  <span className="m-sub" style={{ display: "block", fontWeight: 400 }}>
                    {e.sigle} · {vue === "avenir" ? publicTisseur(x, d.places) : `${x.presents} jeunes présents${M.nbAvis(x) >= 5 ? `, ${M.note1(M.noteMoyenne([x]))} sur 5` : ""}`}
                  </span>
                </p>
                <p className="m-t">
                  {dateCourte(x.debut, false)}, {heure(x.debut)}
                </p>
                <p style={{ flex: "0 0 120px" }}>
                  <StatutDemande code={d.statut} />
                </p>
                {vue === "avenir" ? (
                  <Link href={`/intervenant/supports?s=${x.id}`} className="m-btn m-btn--petit" aria-label={`Préparer la session ${x.theme}`}>
                    Préparer
                  </Link>
                ) : null}
              </div>
            );
          })}
        </section>
        <div style={{ flex: "1 1 320px" }}>
          <Gratitude tisseurId={MOI} />
        </div>
      </div>
      <MessagesDesSessions />
    </>
  );
}

/** Les fils de messages des sessions à venir et des propositions : la Fondation relaie, jamais de coordonnées. */
function MessagesDesSessions() {
  const m = useMonde();
  const ids = m.demandes
    .filter((d) => d.tisseurId === MOI && ["a_confirmer", "planifiee"].includes(d.statut))
    .sort((a, b) => versMs(a.date) - versMs(b.date))
    .filter((d) => M.filDe(m, d.id, { cote: "tisseur", id: MOI }).length > 0);
  return (
    <section id="messages" style={{ display: "flex", flexDirection: "column", gap: 16 }} aria-labelledby="titre-messages-tisseur">
      <h2 className="m-lab" id="titre-messages-tisseur">
        Messages de la Fondation sur vos sessions
      </h2>
      {ids.length === 0 ? (
        <p className="m-note">Aucun message pour l&apos;instant. La Fondation vous écrit ici, et vous relaie ce que l&apos;établissement souhaite vous dire.</p>
      ) : null}
      {ids.map((d) => (
        <FilPartie key={d.id} demandeId={d.id} vue={{ cote: "tisseur", id: MOI }} ancre={false} titre={`${d.theme}, ${M.etablissement(m, d.etablissementId).sigle}, ${dateCourte(d.date, false)}`} />
      ))}
      <ContactFondation de={M.nomComplet(M.tisseur(m, MOI)!)} cote="tisseur" auteurId={MOI} />
    </section>
  );
}

// Maquette de référence : design/screens/intervenant__IntSupport.jpg
export function SupportsTisseur() {
  const m = useMonde();
  const decider = useDecider();
  const { lire, ecrire } = useFiltresUrl();
  const idFichier = useId();
  const aVenir = M.sessionsAVenir(m, { tisseurId: MOI });
  const s = aVenir.find((x) => x.id === lire("s")) ?? aVenir[0];
  if (!s)
    return (
      <div className="m-card m-vide">
        <b>Aucune session à préparer</b>
        <p>Vos prochaines sessions apparaîtront ici, avec de quoi les préparer.</p>
      </div>
    );
  const e = M.etablissement(m, s.etablissementId);
  const d = M.demande(m, s.demandeId)!;
  return (
    <>
      {aVenir.length > 1 ? (
        <div className="m-filtres" data-gere role="group" aria-label="Choisir la session">
          {aVenir.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === s.id} onClick={() => ecrire({ s: x.id })}>
              {M.etablissement(m, x.etablissementId).sigle}, {dateCourte(x.debut, false)}
            </button>
          ))}
        </div>
      ) : null}
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section className="m-card m-form" style={{ flex: "2 1 520px", minWidth: 0 }}>
          <div>
            <p className="m-lab">La session</p>
            <h2 style={{ font: "800 22px/28px var(--font-schibsted),sans-serif", margin: "6px 0" }}>{s.theme}</h2>
            <p>
              {dateLongue(s.debut)} à {heure(s.fin)}, {e.nom}, {s.lieu}.
            </p>
            <p className="m-note">{publicTisseur(s, d.places)}</p>
          </div>
          {d.precisions ? <p className="m-quote">{d.precisions}</p> : null}
          <div className="m-champ">
            <label htmlFor={idFichier}>Déposer un support (facultatif)</label>
            <input
              id={idFichier}
              className="m-in"
              type="file"
              accept=".pdf,.ppt,.pptx,.doc,.docx,image/*"
              style={{ paddingTop: 10 }}
              onChange={(x) => {
                const f = x.target.files?.[0];
                if (f) decider({ type: "ajouterSupport", sessionId: s.id, fichier: f.name, acteur: { nom: "Baïla Diallo", espace: "intervenant" } }, `« ${f.name} » est déposé. La Fondation le partage avec ${e.sigle}.`);
                x.target.value = "";
              }}
            />
            <p className="m-aide">Les étudiants le retrouvent sur la page de la session. Pas de coordonnées personnelles dans vos supports.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {(s.supports ?? []).length === 0 ? <p className="m-note">Aucun support déposé pour l&apos;instant. Ce n&apos;est pas obligatoire : votre parcours suffit.</p> : null}
            {(s.supports ?? []).map((f) => (
              <div className="m-fichier" key={f}>
                <b>{f}</b>
                <span className="m-note">Partagé avec {e.sigle}</span>
              </div>
            ))}
          </div>
        </section>
        <aside className="m-card" style={{ flex: "1 1 300px" }}>
          <p className="m-lab">Pour une belle rencontre</p>
          <ul style={{ margin: "10px 0 0", paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8 }}>
            <li>Racontez votre premier pas, et votre premier échec.</li>
            <li>Gardez la moitié du temps pour les questions.</li>
            <li>Une histoire vécue vaut mieux qu&apos;une liste de diplômes.</li>
            <li>Tous les échanges après la session passent par la Fondation.</li>
          </ul>
        </aside>
      </div>
    </>
  );
}
