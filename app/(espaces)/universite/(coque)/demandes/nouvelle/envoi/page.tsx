import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Demande étape 4" };

// Maquette de référence : design/screens/universite__UnivDemande4.jpg
export default async function UnivDemande4() {
  const d = await getEcran("UnivDemande4");
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/universite">Mes demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nouvelle demande</span>
      </nav>
      <header>
        <h1 className="m-h1">Demander un intervenant</h1>
        <p className="m-sous">
          Décrivez votre besoin. La Fondation étudie votre demande et vous propose l'intervenant le plus
          adapté.
        </p>
      </header>
      <div>
        <p className="m-lab" style={{ marginBottom: "10px" }}>
          Étape 4 sur 4
        </p>
        <ol className="m-steps" aria-label="Progression">
          {d.elements.map((x, i) => (
            <li key={i} data-e={x.dE} aria-current={x.courant}>
              {x.texte}
            </li>
          ))}
        </ol>
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <form
          className="m-card m-form"
          style={{ flex: "2 1 560px", minWidth: "0", padding: "28px" }}
          aria-label="Formulaire de demande"
        >
          <p className="m-lab">Vérifiez avant d'envoyer</p>
          <dl className="m-dl">
            <dt>Établissement</dt>
            <dd>Université Gaston Berger, UFR Sciences de la santé</dd>
            <dt>Thème</dt>
            <dd>Métiers de la santé</dd>
            <dt>Public</dt>
            <dd>Une promotion entière, 40 places</dd>
            <dt>Date souhaitée</dt>
            <dd>Vendredi 4 décembre, 15 h</dd>
            <dt>Intervenant</dt>
            <dd>Fatou Sow, médecin urgentiste (souhait)</dd>
            <dt>Documents</dt>
            <dd>programme-promotion.pdf</dd>
          </dl>
          <div className="m-btns">
            <Link href="/universite/demandes/nouvelle" className="m-btn m-btn--petit">
              Modifier le besoin
            </Link>
            <Link href="/universite/demandes/nouvelle/intervenant" className="m-btn m-btn--petit">
              Modifier l'intervenant
            </Link>
          </div>{" "}
          <label className="m-check" style={{ borderTop: "1px solid var(--line)" }}>
            <input type="checkbox" defaultChecked />
            <span style={{ fontWeight: "500" }}>
              J'accepte que la Fondation relaie tous les échanges avec l'intervenant.
            </span>
          </label>{" "}
          <hr className="m-sep" />
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/universite/demandes/nouvelle/intervenant" className="m-btn">
              Retour
            </Link>
            <Link href="/universite/demandes/nouvelle/envoyee" className="m-btn m-btn--accent">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
              </svg>
              Envoyer la demande
            </Link>
          </div>
        </form>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p className="m-lab">Ce qui se passe ensuite</p>
            <ol className="m-ol">
              {d.elements2.map((x, i) => (
                <li key={i}>{x.texte}</li>
              ))}
            </ol>
            <div className="m-delai">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c9400c"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Réponse sous 48 à 72 h
            </div>
          </div>
          <div className="m-info" role="note">
            <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
              <g stroke="#c9400c" strokeWidth="2.4" strokeLinecap="round">
                <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
              </g>
            </svg>
            <div>
              <b>Un seul interlocuteur</b>
              <p>
                Vous n'êtes jamais en contact direct avec l'intervenant. La Fondation relaie tous les
                échanges.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
