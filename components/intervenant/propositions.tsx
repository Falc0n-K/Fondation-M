"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ContactFondation, DecisionMotivee, Dialogue, VisageEtab } from "@/components/demo";
import { FilPartie } from "@/components/messages";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte, dateLongue, echeance, heure, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import { MOI } from "./accueil";

// Maquette de référence : design/screens/intervenant__IntProposition.jpg
// Le tisseur voit l'établissement, la classe et l'effectif, jamais les noms des élèves ni les coordonnées du référent.
export function Propositions() {
  const m = useMonde();
  const decider = useDecider();
  const { lire, ecrire } = useFiltresUrl();
  const props = m.demandes.filter((d) => d.statut === "proposee" && d.tisseurId === MOI).sort((a, b) => versMs(a.date) - versMs(b.date));
  const d = props.find((x) => x.id === lire("d")) ?? props[0];
  const [autre, setAutre] = useState(false);
  const [date, setDate] = useState("");
  const idDate = useId();
  const moi = M.tisseur(m, MOI)!;

  if (!d)
    return (
      <>
        <header className="m-head">
          <div>
            <p className="m-eye">Vos propositions</p>
            <h1 className="m-h1">Vous êtes à jour</h1>
            <p className="m-sous">Merci d&apos;avoir répondu. La Fondation vous écrit dès qu&apos;un établissement a besoin de vous.</p>
          </div>
        </header>
        <div className="m-card m-vide">
          <b>Aucune proposition en attente</b>
          <p>Vos sessions confirmées vous attendent dans « Mes sessions ».</p>
          <Link href="/intervenant/sessions" className="m-btn">
            Voir mes sessions
          </Link>
        </div>
      </>
    );
  const e = M.etablissement(m, d.etablissementId);
  const ech = M.echeanceDemande(d);
  const ouverture = d.historique.find((h) => h.statut === "proposee");
  return (
    <>
      {props.length > 1 ? (
        <div className="m-filtres" data-gere role="group" aria-label="Choisir une proposition">
          {props.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === d.id} onClick={() => ecrire({ d: x.id })}>
              {M.etablissement(m, x.etablissementId).sigle}, {dateCourte(x.date, false)}
            </button>
          ))}
        </div>
      ) : null}
      <header className="m-head">
        <div>
          <p className="m-eye">{e.type === "universite" ? "Une université" : "Une école"} a besoin de vous</p>
          <h1 className="m-h1">{d.theme}</h1>
          <p className="m-sous">Proposition de la Fondation, reçue le {ouverture ? dateCourte(ouverture.quand) : dateCourte(d.recueLe)}.</p>
        </div>
      </header>
      {ech ? <div className="m-delai" style={{ alignSelf: "flex-start" }}>Merci de répondre {echeance(ech)}. Un oui ou un non nous aide autant.</div> : null}
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section className="m-card" style={{ flex: "2 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <VisageEtab e={e} taille="l" decoratif />
            <div>
              <b>{e.nom}</b>
              <p className="m-note">{e.ville}</p>
            </div>
          </div>
          <dl className="m-dl">
            <dt>Date</dt>
            <dd>
              {dateLongue(d.date)} à {heure(d.fin)}
            </dd>
            <dt>Lieu</dt>
            <dd>{d.lieu}</dd>
            <dt>Public</dt>
            <dd>
              {d.public}, {d.places} {e.type === "universite" ? "places" : "élèves"}
            </dd>
            {d.precisions ? (
              <>
                <dt>Ce que l&apos;établissement attend</dt>
                <dd>{d.precisions}</dd>
              </>
            ) : null}
          </dl>
          <p className="m-aide">Les échanges passent par la Fondation. Les coordonnées du référent vous sont transmises une fois la session confirmée.</p>
        </section>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 16 }}>
          <FilPartie demandeId={d.id} vue={{ cote: "tisseur", id: MOI }} />
          <ContactFondation de={M.nomComplet(moi)} demandeId={d.id} cote="tisseur" auteurId={MOI} />
        </aside>
      </div>
      <div className="m-btns m-actions-fixes">
        <DecisionMotivee
          titre={`Décliner la proposition de ${e.sigle} ?`}
          bouton="Décliner"
          destinataire="Awa Diop, Fondation M"
          confirmer="Décliner et prévenir la Fondation"
          message={(motif) => `Bonjour Awa, je ne pourrai pas venir pour « ${d.theme} » le ${dateCourte(d.date)}. ${motif} Je reste disponible pour une prochaine fois. ${moi.prenom}.`}
          onConfirmer={(motif) => decider({ type: "repondreProposition", demandeId: d.id, accepte: false, motif }, "Merci d'avoir répondu vite. La Fondation propose un autre tisseur.")}
        />
        <button type="button" className="m-btn" onClick={() => setAutre(true)}>
          Proposer une autre date
        </button>
        <button type="button" className="m-btn m-btn--accent" onClick={() => decider({ type: "repondreProposition", demandeId: d.id, accepte: true }, `Merci ${moi.prenom} ! ${e.sigle} confirme le créneau, puis la session apparaît dans « Mes sessions ».`)}>
          Accepter la session
        </button>
      </div>
      <Dialogue
        ouvert={autre}
        titre="Proposer une autre date"
        onFermer={() => setAutre(false)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setAutre(false)}>
              Revenir
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              disabled={!date}
              onClick={() => {
                decider({ type: "repondreProposition", demandeId: d.id, accepte: false, autreDate: dateCourte(`${date}T${d.date.slice(11)}`), motif: "Pas disponible à la date demandée." }, "Merci. La Fondation transmet votre date à l'établissement.");
                setAutre(false);
              }}
            >
              Envoyer à la Fondation
            </button>
          </>
        }
      >
        <div className="m-champ">
          <label htmlFor={idDate}>La date qui vous conviendrait</label>
          <input id={idDate} type="date" className="m-in" min="2026-11-28" value={date} onChange={(x) => setDate(x.target.value)} />
          <p className="m-aide">Même heure, même lieu. La Fondation demande l&apos;accord de l&apos;établissement.</p>
        </div>
      </Dialogue>
    </>
  );
}
