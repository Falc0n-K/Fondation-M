"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { VisageTisseur } from "@/components/demo";
import { Vide } from "@/components/etats";
import { Icon } from "@/components/icons";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DOMAINES } from "@/lib/demo/monde";

// Carte simplifiée du Sénégal : projection rectangulaire de la boîte 12,3° à 16,7° N, 17,6° à 11,3° O.
const projeter = (lat: number, lng: number) => ({ x: ((lng + 17.6) / 6.3) * 100, y: ((16.7 - lat) / 4.4) * 100 });

// Maquette de référence : design/screens/fondation__DemandeProposer.jpg
// Liste triée par thème correspondant d'abord, puis par distance ; la carte est une vue secondaire.
export function ProposerTisseur({ id }: { id: string }) {
  const m = useMonde();
  const decider = useDecider();
  const router = useRouter();
  const d = M.demande(m, id);
  const candidats = d ? M.candidatsPour(m, d) : [];
  const [choix, setChoisi] = useState("");
  // Par défaut, le premier profil libre (calculé à chaque rendu : l'état de démo se charge après l'hydratation).
  const choisi = choix || (candidats.find((c) => !c.occupe)?.tisseur.id ?? "");
  const [vue, setVue] = useState<"liste" | "carte">("liste");
  const [message, setMessage] = useState("");
  const idMsg = useId();
  if (!d) return <p>Demande introuvable.</p>;
  const e = M.etablissement(m, d.etablissementId);
  const t = M.tisseur(m, choisi);
  const pe = projeter(e.lat, e.lng);

  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/fondation/demandes">Demandes</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/fondation/demandes/${d.id}`}>Demande {d.id}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Proposer un tisseur</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Trouver le bon fil</p>
          <h1 className="m-h1">Qui pour « {d.theme} » à {e.sigle} ?</h1>
          <p className="m-sous">
            Demande {d.id}, {d.places} places, {dateCourte(d.date)}. Les profils du domaine « {DOMAINES[d.domaine]} » passent en premier, puis les plus proches de {e.ville}.
          </p>
        </div>
      </header>
      <div className="m-filtres" data-gere role="group" aria-label="Affichage">
        <button type="button" aria-pressed={vue === "liste"} onClick={() => setVue("liste")}>
          Liste
        </button>
        <button type="button" aria-pressed={vue === "carte"} onClick={() => setVue("carte")}>
          <Icon name="carte" size={16} />
          Carte
        </button>
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <fieldset className="k-list" style={{ flex: "1 1 440px", border: 0, padding: 0, margin: 0, minWidth: 0 }}>
          <legend className="m-vh">Choisir le tisseur à proposer</legend>
          {vue === "carte" ? (
            <div className="k-map" style={{ minHeight: 420 }}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`Carte : ${e.sigle} et les tisseurs proposés`}>
                <rect width="100" height="100" fill="#efe9df" />
                <circle cx={pe.x} cy={pe.y} r="2.4" fill="#23003f" />
                {candidats.map((c, i) => {
                  const p = projeter(c.tisseur.lat, c.tisseur.lng);
                  return <circle key={c.tisseur.id} cx={p.x + i * 0.4} cy={p.y} r="1.6" fill={c.correspond ? "#c9400c" : "#bcacce"} />;
                })}
              </svg>
              <div className="k-legend">
                <span>
                  <i style={{ background: "#23003f" }} /> {e.sigle}
                </span>
                <span>
                  <i style={{ background: "#c9400c" }} /> Même domaine
                </span>
                <span>
                  <i style={{ background: "#bcacce" }} /> Autre domaine
                </span>
              </div>
            </div>
          ) : null}
          {candidats.length === 0 ? (
            <Vide carte titre="Aucun tisseur ne correspond encore" texte="Le réseau grandit chaque semaine. Invitez un professionnel du domaine ou revenez à la demande pour ajuster le thème." action={{ libelle: "Inviter un professionnel", href: "/fondation/intervenants" }} />
          ) : null}
          {candidats.map((c, i) => (
            <label key={c.tisseur.id} className="k-card" aria-current={choisi === c.tisseur.id ? "true" : undefined} style={{ cursor: "pointer" }}>
              <span style={{ position: "relative", display: "block" }}>
                <VisageTisseur t={c.tisseur} taille="l" decoratif />
                <span className="k-n" style={{ position: "absolute", right: -6, bottom: -4, width: 22, height: 22, fontSize: 11, border: "2px solid #fff" }}>
                  {i + 1}
                </span>
              </span>
              <span>
                <input type="radio" name="tisseur" className="m-vh" checked={choisi === c.tisseur.id} onChange={() => setChoisi(c.tisseur.id)} />
                <b>{M.nomComplet(c.tisseur)}</b>
                <small>
                  {c.tisseur.metierLong} · {c.tisseur.domaines.map((x) => DOMAINES[x]).join(", ")}
                </small>
                <small>
                  {c.correspond ? "Correspond au thème" : "Autre domaine"}
                  {c.occupe ? " · déjà en session ce jour-là" : ""} · {c.tisseur.disponibilite}
                </small>
              </span>
              <span className="k-km">
                {c.distance}
                <small> km</small>
              </span>
            </label>
          ))}
        </fieldset>
        <aside className="m-card" style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 14, position: "sticky", top: 16 }}>
          <p className="m-lab">Votre proposition</p>
          {t ? (
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <VisageTisseur t={t} taille="l" decoratif />
              <div>
                <b>{M.nomComplet(t)}</b>
                <p className="m-note">{t.metierLong}</p>
              </div>
            </div>
          ) : null}
          <div className="m-champ">
            <label htmlFor={idMsg}>Un mot pour {t?.prenom ?? "le tisseur"} (facultatif)</label>
            <textarea id={idMsg} className="m-in" rows={3} value={message} onChange={(x) => setMessage(x.target.value)} />
          </div>
          <div className="m-recap">
            <p className="m-lab">Message envoyé à {t ? M.nomComplet(t) : "…"}</p>
            <p>
              Bonjour {t?.prenom}, {e.nom} cherche un tisseur pour « {d.theme} », {dateCourte(d.date)}, {d.places} jeunes. Pouvez-vous venir ? {message}
            </p>
          </div>
          <div className="m-actions-fixes">
            <Link href={`/fondation/demandes/${d.id}`} className="m-btn">
              Revenir à la demande
            </Link>
            <button
              type="button"
              className="m-btn m-btn--accent"
              disabled={!t}
              onClick={() => {
                if (!t) return;
                decider({ type: "proposerTisseur", demandeId: d.id, tisseurId: t.id, message }, `${M.nomComplet(t)} a reçu la proposition. Réponse attendue sous 48 h.`);
                router.push(`/fondation/demandes/${d.id}`);
              }}
            >
              Proposer {t ? t.prenom.split(" ")[0] : "ce tisseur"}
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
