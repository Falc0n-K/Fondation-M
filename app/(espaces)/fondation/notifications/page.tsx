import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : notifications" };

// Maquette de référence : design/screens/fondation__NotifFondation.jpg
export default async function NotifFondation() {
  const d = await getEcran("NotifFondation");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Ce qui bouge dans le tissage</p>
          <h1 className="m-h1">Vos notifications</h1>
          <p className="m-sous">5 nouvelles depuis votre dernière visite.</p>
        </div>
        <div className="m-btns">
          <button className="m-btn" type="button">
            Tout marquer comme lu
          </button>
        </div>
      </header>
      <div className="m-pills">
        {d.boutons.map((x, i) => (
          <button key={i} aria-pressed={x.presse}>
            {x.bouton}
          </button>
        ))}
      </div>
      <div className="n-wrap">
        <div className="n-list">
          <p className="n-g">Aujourd'hui</p>
          <div className="n-it u">
            <span className="n-ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 4h16v12H8l-4 4z" />
              </svg>
            </span>
            <div>
              <p>
                <b>UGB</b> a envoyé une demande : métiers de la santé, 150 étudiants, 4 décembre.
              </p>
              <small>Il y a 12 min · réponse attendue sous 48 h</small>
              <Link href="/fondation/demandes/detail" className="m-btn m-btn--petit">
                Traiter la demande
              </Link>
            </div>
            <span className="n-dot" aria-label="Non lue" />
          </div>
          <div className="n-it u">
            <span className="n-ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .8 3.2 2.6 3.5 5.2" />
              </svg>
            </span>
            <div>
              <p>
                L'<b>UGB</b> propose un intervenant de son réseau : Dr Aminata Sow, médecin généraliste.
              </p>
              <small>Il y a 1 h</small>
              <Link href="/fondation/intervenants/fiche" className="m-btn m-btn--petit">
                Voir la proposition
              </Link>
            </div>
            <span className="n-dot" aria-label="Non lue" />
          </div>
          <div className="n-it u">
            <span className="n-ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <div>
              <p>
                <b>Baïla Diallo</b> a accepté la session du 2 décembre à l'UGB.
              </p>
              <small>Il y a 2 h</small>
            </div>
            <span className="n-dot" aria-label="Non lue" />
          </div>
          <div className="n-it u">
            <span className="n-ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="9" r="3" />
                <circle cx="17" cy="9" r="2.5" />
                <path d="M3 20c.6-3 3-5 6-5s5.4 2 6 5M15 15.5c2.6 0 4.6 1.6 5.2 4.5" />
              </svg>
            </span>
            <div>
              <p>
                Émargement clos à l'UCAD : <b>112 présents</b> sur 120 inscrits.
              </p>
              <small>Il y a 3 h</small>
              <Link href="/fondation/evaluations" className="m-btn m-btn--petit">
                Voir le bilan
              </Link>
            </div>
            <span className="n-dot" aria-label="Non lue" />
          </div>
          <p className="n-g">Cette semaine</p>
          <div className="n-it u">
            <span className="n-ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
            </span>
            <div>
              <p>Nouvelle synthèse d'avis disponible pour « Panel entrepreneuriat » : 4,7 sur 5.</p>
              <small>Mardi</small>
              <Link href="/fondation/evaluations" className="m-btn m-btn--petit">
                Lire les avis
              </Link>
            </div>
            <span className="n-dot" aria-label="Non lue" />
          </div>
          <div className="n-it">
            <span className="n-ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 9l9-5 9 5-9 5zM7 11.5V16c1.5 1.5 3 2 5 2s3.5-.5 5-2v-4.5" />
              </svg>
            </span>
            <div>
              <p>
                L'<b>Université Iba Der Thiam</b> attend la validation de son compte.
              </p>
              <small>Lundi</small>
              <Link href="/fondation/administration" className="m-btn m-btn--petit">
                Valider le compte
              </Link>
            </div>
            <span />
          </div>
          <div className="n-it">
            <span className="n-ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <div>
              <p>La demande 0139 de l'UASZ dépasse 72 h sans réponse.</p>
              <small>Lundi</small>
              <Link href="/fondation/demandes/detail" className="m-btn m-btn--petit">
                Ouvrir la demande
              </Link>
            </div>
            <span />
          </div>
        </div>
        <aside className="m-card" style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <p className="m-lab" style={{ marginBottom: "6px" }}>
            Comment être prévenu
          </p>
          {d.switchs.map((x, i) => (
            <label key={i} className="m-switch">
              <span style={{ fontWeight: "600" }}>{x.texte}</span>
              <input type="checkbox" defaultChecked={x.checked} />
            </label>
          ))}
          <label className="m-switch">
            <span style={{ fontWeight: "600" }}>
              Par WhatsApp
              <small style={{ display: "block", color: "var(--ink2)", fontSize: "12px", fontWeight: "400" }}>
                Rappels de session uniquement
              </small>
            </span>
            <input type="checkbox" defaultChecked />
          </label>
          <hr className="m-sep" style={{ margin: "10px 0" }} />
          <p className="m-lab" style={{ marginBottom: "6px" }}>
            Résumé
          </p>
          <label className="m-switch">
            <span style={{ fontWeight: "600" }}>Un résumé chaque matin</span>
            <input type="checkbox" defaultChecked />
          </label>
        </aside>
      </div>
    </>
  );
}
