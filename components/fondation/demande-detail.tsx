"use client";

import Link from "next/link";
import { useState } from "react";
import { DecisionMotivee, StatutDemande, VisageTisseur } from "@/components/demo";
import { FriseDemande } from "@/components/frise";
import { FilFondation } from "@/components/messages";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateCourte, dateLongue, echeance, heure } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { libelleProprietaire, statut as defStatut } from "@/lib/statuts";
import { DOMAINES } from "@/lib/demo/monde";
import { Vide } from "@/components/etats";

const SUITES = [
  "Une autre date, la semaine suivante",
  "Un autre format : un atelier en petit groupe",
  "Un tisseur d'un domaine proche",
  "Nous recontacter au prochain trimestre",
];

// Maquette de référence : design/screens/fondation__DemandeDetail.jpg
export function DetailDemandeFondation({ id }: { id: string }) {
  const m = useMonde();
  const decider = useDecider();
  const { role } = useRole();
  const [note, setNote] = useState("");
  const d = M.demande(m, id);
  if (!d)
    return (
      <div className="m-vide">
        <b>Cette demande n&apos;existe pas ou plus</b>
        <Link href="/fondation/demandes" className="m-btn">
          Revenir à la file
        </Link>
      </div>
    );
  const e = M.etablissement(m, d.etablissementId);
  const ref = M.referentDe(m, e.id);
  const s = defStatut(d.statut);
  const ech = M.echeanceDemande(d);
  const t = M.tisseur(m, d.tisseurId);
  const souhaite = M.tisseur(m, d.tisseurSouhaiteId);
  const session = M.sessionDe(m, d.id);
  const alerte = m.alertes.find((a) => a.demandeId === d.id && !a.resolueLe);
  const peut = peutModifier(role, "demandes");
  const candidats = M.candidatsPour(m, d).slice(0, 3);
  const actif = !["tenue", "evaluee", "annulee"].includes(d.statut);
  const nonLus = M.messagesNonLus(m, d.id).length;

  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/fondation/demandes">Demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Demande {d.id}</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Une demande à tisser</p>
          <h1 className="m-h1">{d.theme}</h1>
          <p className="m-sous">
            {e.nom}, demande {d.id}, {d.origine === "fondation" ? "organisée par la Fondation le" : "reçue le"} {dateCourte(d.recueLe)}. <StatutDemande code={d.statut} />
            {nonLus ? (
              <>
                {" "}
                <a href="#messages" className="f-pastille-msg">
                  {nonLus} message{nonLus > 1 ? "s" : ""} non lu{nonLus > 1 ? "s" : ""}
                </a>
              </>
            ) : null}
          </p>
        </div>
        {peut && actif ? (
          <div className="m-btns m-actions-fixes">
            {d.statut !== "planifiee" ? (
              <DecisionMotivee
                titre={`Décliner la demande ${d.id} de ${e.sigle} ?`}
                bouton="Décliner la demande"
                destinataire={`${ref.affichage}, ${e.sigle}`}
                suites={SUITES}
                confirmer="Décliner et prévenir l'établissement"
                message={(motif, suite) =>
                  `Bonjour ${ref.affichage}, merci pour votre demande « ${d.theme} ». Nous ne pouvons pas y donner suite telle quelle : ${motif} Ce que nous vous proposons : ${suite.toLowerCase()}. Awa Diop, Fondation M.`
                }
                onConfirmer={(motif, suite) =>
                  decider({ type: "declinerDemande", demandeId: d.id, motif, suite }, `Demande ${d.id} déclinée. ${ref.affichage} a reçu votre explication et une autre piste.`)
                }
              />
            ) : (
              <DecisionMotivee
                titre={`Annuler la session ${d.id} de ${e.sigle} ?`}
                bouton="Annuler la session"
                destinataire={`${ref.affichage} et ${t ? M.nomComplet(t) : "le tisseur"}`}
                confirmer="Annuler et prévenir"
                message={(motif) => `La session « ${d.theme} » du ${dateCourte(d.date)} est annulée. Motif : ${motif} La Fondation vous recontacte pour une nouvelle date.`}
                onConfirmer={(motif) => decider({ type: "annulerDemande", demandeId: d.id, motif }, `Session ${d.id} annulée. Les personnes concernées sont prévenues.`)}
              />
            )}
            {d.statut === "envoyee" ? (
              <button type="button" className="m-btn m-btn--accent" onClick={() => decider({ type: "prendreEnCharge", demandeId: d.id }, `Demande ${d.id} prise en charge. ${ref.affichage} est prévenu que vous cherchez un tisseur.`)}>
                Prendre en charge
              </button>
            ) : null}
            {d.statut === "en_recherche" || d.statut === "proposee" ? (
              <Link href={`/fondation/demandes/${d.id}/proposer`} className={`m-btn ${d.statut === "en_recherche" ? "m-btn--accent" : ""}`}>
                {d.statut === "proposee" ? "Proposer un autre tisseur" : "Proposer un tisseur"}
              </Link>
            ) : null}
            {d.statut === "planifiee" ? (
              <Link href={`/fondation/agenda?date=${d.date.slice(0, 10)}`} className="m-btn m-btn--accent">
                Voir dans l&apos;agenda
              </Link>
            ) : null}
          </div>
        ) : null}
      </header>

      {alerte || ech ? (
        // Un seul encadré : l'alerte éventuelle, puis qui doit agir et pour quand.
        <div className="m-delai" role={alerte ? "alert" : undefined} style={{ alignSelf: "stretch", background: alerte ? "#fbe9e1" : "#ece6f3" }}>
          {alerte ? (
            <>
              <b>{M.TYPES_ALERTE[alerte.type].libelle}.</b> {alerte.detail}{" "}
            </>
          ) : null}
          {ech ? (
            <>
              {libelleProprietaire[s.proprietaire]} doit agir : « {s.action} », échéance {echeance(ech)}.
            </>
          ) : null}
        </div>
      ) : null}

      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div style={{ flex: "2 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="m-hd">
              <p className="m-lab">La demande</p>
              <Link href={`/fondation/etablissements/${e.id}`} className="m-btn m-btn--petit">
                Fiche de {e.sigle}
              </Link>
            </div>
            <dl className="m-dl">
              <dt>Établissement</dt>
              <dd>
                {e.nom}, {ref.affichage}
              </dd>
              <dt>Thème</dt>
              <dd>
                {d.theme} ({DOMAINES[d.domaine]})
              </dd>
              <dt>Public</dt>
              <dd>{d.public}</dd>
              <dt>Places</dt>
              <dd>{d.places}</dd>
              <dt>Date souhaitée</dt>
              <dd>
                {dateLongue(d.date)} à {heure(d.fin)} (heure de Dakar)
              </dd>
              <dt>Lieu</dt>
              <dd>{d.lieu}</dd>
              {d.documents.length ? (
                <>
                  <dt>Documents</dt>
                  <dd>{d.documents.join(", ")}</dd>
                </>
              ) : null}
              <dt>Choix du tisseur</dt>
              <dd>{d.choix === "fondation" ? "L'établissement laisse la Fondation choisir" : `Souhaité : ${souhaite ? M.nomComplet(souhaite) : "à préciser"}`}</dd>
            </dl>
            {d.precisions ? (
              <>
                <hr className="m-sep" />
                <p className="m-lab">Précisions de l&apos;établissement</p>
                <p className="m-quote">{d.precisions}</p>
              </>
            ) : null}
            {d.motifAnnulation ? (
              <>
                <hr className="m-sep" />
                <p className="m-lab">Motif de l&apos;annulation</p>
                <p className="m-quote">{d.motifAnnulation}</p>
              </>
            ) : null}
          </section>

          <FilFondation demandeId={d.id} />

          {t ? (
            <section className="m-card" style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <VisageTisseur t={t} taille="l" decoratif />
              <div style={{ flex: "1 1 200px" }}>
                <p className="m-lab">Tisseur {d.statut === "proposee" ? "sollicité" : "retenu"}</p>
                <b>{M.nomComplet(t)}</b>
                <p className="m-note">
                  {t.metierLong}, {t.ville}. {M.distanceKm(e, t)} km de {e.sigle}.
                </p>
              </div>
              <Link href={`/fondation/intervenants/${t.id}`} className="m-btn m-btn--petit">
                Voir sa fiche
              </Link>
            </section>
          ) : null}

          {peut && (d.statut === "en_recherche" || d.statut === "envoyee") ? (
            <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="m-hd">
                <p className="m-lab">Tisseurs qui correspondent au thème</p>
                <Link href={`/fondation/demandes/${d.id}/proposer`} className="m-btn m-btn--petit">
                  Voir tous les profils
                </Link>
              </div>
              {candidats.length === 0 ? (
                <Vide titre="Pas encore de tisseur pour ce thème" texte="Élargissez la recherche à d'autres domaines ou à d'autres villes, ou invitez un professionnel à rejoindre le réseau." action={{ libelle: "Voir tous les profils", href: `/fondation/demandes/${d.id}/proposer` }} />
              ) : null}
              {candidats.map((c) => (
                <div className="m-choice" key={c.tisseur.id}>
                  <span style={{ flex: 1, display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <VisageTisseur t={c.tisseur} taille="l" decoratif />
                    <span style={{ flex: 1 }}>
                      <b>{M.nomComplet(c.tisseur)}</b>
                      <p>
                        {c.tisseur.metierLong}, {c.tisseur.ville} · {c.distance} km
                      </p>
                      <span className="m-meta" style={{ marginTop: 6 }}>
                        <span>
                          {M.statsTisseur(m, c.tisseur.id).sessions} sessions, note {M.note1(M.statsTisseur(m, c.tisseur.id).note)}
                          {c.occupe ? " · déjà pris ce jour-là" : ""}
                        </span>
                      </span>
                    </span>
                  </span>
                  <button
                    type="button"
                    className="m-btn m-btn--petit"
                    onClick={() => decider({ type: "proposerTisseur", demandeId: d.id, tisseurId: c.tisseur.id }, `${M.nomComplet(c.tisseur)} a reçu la proposition. Réponse attendue sous 48 h.`)}
                  >
                    Proposer {c.tisseur.prenom.split(" ")[0]}
                  </button>
                </div>
              ))}
            </section>
          ) : null}

          {session && session.presents > 0 ? (
            <section className="m-card">
              <p className="m-lab">Bilan de la session</p>
              <div className="m-stats" style={{ marginTop: 12 }}>
                <div>
                  <span>Jeunes émargés</span>
                  <b>{session.presents}</b>
                </div>
                <div>
                  <span>Avis anonymes</span>
                  <b>{M.nbAvis(session)}</b>
                </div>
                <div>
                  <span>Note</span>
                  <b>{M.nbAvis(session) >= 5 ? M.note1(M.noteMoyenne([session])) : "Moins de 5 avis"}</b>
                </div>
              </div>
            </section>
          ) : null}
        </div>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="m-card">
            <p className="m-lab" style={{ marginBottom: 16 }}>
              Historique
            </p>
            <FriseDemande d={d} />
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <label className="m-lab" htmlFor="note-interne">
              Note interne
            </label>
            <textarea id="note-interne" className="m-in" placeholder="Visible par l'équipe de la Fondation seulement" value={note} onChange={(x) => setNote(x.target.value)} />
            <button type="button" className="m-btn m-btn--petit" disabled={!note.trim()} onClick={() => setNote("")}>
              Ajouter la note
            </button>
          </section>
        </aside>
      </div>
    </>
  );
}
