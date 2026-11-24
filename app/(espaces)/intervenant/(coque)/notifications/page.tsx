import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Intervenant : notifications" };

// Maquette de référence : design/screens/intervenant__NotifInt.jpg
export default async function NotifInt() {
  const d = await getEcran("NotifInt");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Des nouvelles de vos rencontres</p>
          <h1 className="m-h1">Vos notifications</h1>
          <p className="m-sous">2 nouvelles. Merci pour votre engagement.</p>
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
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
              </svg>
            </span>
            <div>
              <p>
                L'<b>UCAD</b> aimerait vous recevoir : droit du travail, 18 décembre, 10 h.
              </p>
              <small>Il y a 30 min · réponse souhaitée sous 36 h</small>
              <Link href="/intervenant/propositions" className="m-btn m-btn--petit">
                Répondre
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
                <circle cx="9" cy="9" r="3" />
                <circle cx="17" cy="9" r="2.5" />
                <path d="M3 20c.6-3 3-5 6-5s5.4 2 6 5M15 15.5c2.6 0 4.6 1.6 5.2 4.5" />
              </svg>
            </span>
            <div>
              <p>45 étudiants sont inscrits à votre session du 2 décembre, 9 ont posé une question.</p>
              <small>Il y a 2 h</small>
              <Link href="/intervenant/supports" className="m-btn m-btn--petit">
                Préparer la session
              </Link>
            </div>
            <span className="n-dot" aria-label="Non lue" />
          </div>
          <p className="n-g">Cette semaine</p>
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
                <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
            </span>
            <div>
              <p>Les étudiants vous ont donné 4,8 sur 5. « Il nous a parlé vrai. »</p>
              <small>Mardi</small>
              <Link href="/intervenant/sessions" className="m-btn m-btn--petit">
                Lire les avis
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
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
            </span>
            <div>
              <p>Rappel : votre session du 2 décembre est dans 5 jours.</p>
              <small>Lundi</small>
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
