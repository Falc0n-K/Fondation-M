import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Étudiant : noter l'intervenant (mobile)" };

// Maquette de référence : design/screens/etudiant__Evaluation.jpg
export default async function Evaluation() {
  const d = await getEcran("Evaluation");
  return (
    <div className="e m" style={{ flexWrap: "nowrap", padding: "0" }}>
      <div className="x">
        <div className="x-top">
          <div className="x-prog">
            <span className="on" />
            <span />
          </div>
          <small>Ton avis, anonyme · 1 sur 2</small>
          <h1>Comment était Baïla Diallo&nbsp;?</h1>
          <p>Droit et insertion, aujourd'hui. Personne ne saura qui a répondu.</p>
        </div>
        <div className="x-body">
          <div className="x-q">
            <b>Ta note pour l'intervenant</b>
            <div className="x-stars">
              <label className="on" aria-label="1 sur 5">
                <svg
                  width="24"
                  height="24"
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
              </label>
              <label className="on" aria-label="2 sur 5">
                <svg
                  width="24"
                  height="24"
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
              </label>
              <label className="on" aria-label="3 sur 5">
                <svg
                  width="24"
                  height="24"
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
              </label>
              <label className="on" aria-label="4 sur 5">
                <svg
                  width="24"
                  height="24"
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
              </label>
              <label className="on" aria-label="5 sur 5">
                <svg
                  width="24"
                  height="24"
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
              </label>
            </div>
          </div>
          <div className="x-q">
            <b>Ses explications étaient claires</b>
            <small>1 : pas du tout · 5 : tout à fait</small>
            <div className="x-scale">
              {d.spans.map((x, i) => (
                <span key={i} className={x.classe}>
                  {x.texte}
                </span>
              ))}
            </div>
          </div>
          <div className="x-q">
            <b>Il a répondu à tes questions</b>
            <div className="x-scale">
              {d.spans2.map((x, i) => (
                <span key={i} className={x.classe}>
                  {x.texte}
                </span>
              ))}
            </div>
          </div>
          <div className="x-q">
            <b>Tu le recommanderais à un ami&nbsp;?</b>
            <div className="x-chips">
              {d.ons.map((x, i) => (
                <span key={i} className={x.classe}>
                  {x.on}
                </span>
              ))}
            </div>
          </div>{" "}
          <Link href="/etudiant/evaluation/appris" className="x-btn">
            Continuer
          </Link>
        </div>
      </div>
    </div>
  );
}
