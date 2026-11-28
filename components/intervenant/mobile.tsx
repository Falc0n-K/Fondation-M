"use client";

// Maquette de référence : design/screens/intervenant__IntMobile.jpg
// Accueil mobile du tisseur, calculé depuis le monde : proposition à traiter, prochaine session, impact.
import Link from "next/link";
import { useMonde } from "@/lib/demo/etat";
import { dateCourte, echeance, jourCourt, heure, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { MOI } from "./accueil";

export function AccueilMobileTisseur() {
  const m = useMonde();
  const t = M.tisseur(m, MOI)!;
  const st = M.statsTisseur(m, MOI);
  const props = m.demandes.filter((d) => d.statut === "proposee" && d.tisseurId === MOI).sort((a, b) => versMs(a.date) - versMs(b.date));
  const p = props[0];
  const ech = p ? M.echeanceDemande(p) : null;
  const prochaine = M.sessionsAVenir(m, { tisseurId: MOI })[0];
  const nl = M.nonLues(m, "intervenant");
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ font: "800 28px/32px 'Schibsted Grotesk',sans-serif" }}>
          Bienvenue {t.civilite} {t.nom}
        </h1>
        <Link href="/intervenant/notifications" className="m-btn m-btn--petit" aria-label={nl ? `Notifications, ${nl} non lues` : "Notifications"} style={{ height: 44, width: 44, padding: 0, justifyContent: "center", flex: "none" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </Link>
      </div>
      <p style={{ color: "var(--ink2)" }}>Merci pour votre engagement au quotidien.</p>
      {p ? (
        <section className="m-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 12, border: "2px solid var(--accent)" }}>
          <div className="m-hd" style={{ margin: 0 }}>
            <p className="m-lab">{props.length > 1 ? `${props.length} propositions à traiter` : "Nouvelle proposition"}</p>
            {ech ? <span className="m-st m-alerte">Réponse {echeance(ech)}</span> : null}
          </div>
          <b style={{ fontSize: 17 }}>
            {p.theme}, {M.etablissement(m, p.etablissementId).sigle}
          </b>
          <p className="m-aide" style={{ fontSize: 14 }}>
            {jourCourt(p.date)}, {heure(p.date)}. {p.places} {M.etablissement(m, p.etablissementId).type === "universite" ? "étudiants" : "élèves"}, {p.public.toLowerCase()}.
          </p>
          <Link href={`/intervenant/propositions?d=${p.id}`} className="m-btn m-btn--accent" style={{ height: 48, justifyContent: "center" }}>
            Voir et répondre
          </Link>
        </section>
      ) : (
        <section className="m-card" style={{ padding: 18 }}>
          <p className="m-lab">Propositions</p>
          <p>Aucune proposition en attente. La Fondation vous écrit dès qu&apos;une session vous correspond.</p>
        </section>
      )}
      <section className="m-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8 }}>
        <p className="m-lab">Prochaine session</p>
        {prochaine ? (
          <>
            <b>{prochaine.theme}</b>
            <p className="m-aide" style={{ fontSize: 14 }}>
              {dateCourte(prochaine.debut)}, {M.etablissement(m, prochaine.etablissementId).sigle}
            </p>
          </>
        ) : (
          <p className="m-aide">Aucune session planifiée pour l&apos;instant.</p>
        )}
      </section>
      <section className="m-card" style={{ padding: 18, display: "flex", justifyContent: "space-between", gap: 12 }}>
        <div>
          <p className="m-lab">Jeunes rencontrés</p>
          <p className="m-big" style={{ fontSize: 28 }}>
            {nombre(st.jeunes)}
          </p>
        </div>
        <div>
          <p className="m-lab">Note</p>
          <p className="m-big" style={{ fontSize: 28 }}>
            {st.avis ? M.note1(st.note) : "Aucune"}
          </p>
        </div>
      </section>
    </>
  );
}
