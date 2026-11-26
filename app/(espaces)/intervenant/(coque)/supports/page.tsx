import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Préparer la session et déposer un support" };

// Maquette de référence : design/screens/intervenant__IntSupport.jpg
export default async function IntSupport() {
  const d = await getEcran("IntSupport");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Préparer votre rencontre</p>
          <h1 className="m-h1">Droit et insertion, mercredi 2 décembre</h1>
          <p className="m-sous">
            45 étudiants de l'UGB vous attendent. Un support, même court, les aide à venir avec les bonnes
            questions.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/etudiant/session" className="m-btn">
            Voir la page étudiant
          </Link>
          <Link href="/intervenant/sessions" className="m-btn m-btn--accent">
            Enregistrer
          </Link>
        </div>
      </header>
      <div className="s2-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="s2-drop">
            <i>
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
                <path d="M12 21V9M7 14l5-5 5 5M4 3h16" />
              </svg>
            </i>
            <b style={{ fontSize: "16px" }}>Déposez votre support ici</b>
            <p style={{ color: "var(--ink2)" }}>PDF, présentation ou image, 20 Mo maximum. Facultatif.</p>
            <button className="m-btn m-btn--plein" type="button">
              Choisir un fichier
            </button>
          </div>
          <div className="s2-f">
            <i>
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
                <path d="M14 3H6v18h12V7zM14 3v4h4" />
              </svg>
            </i>
            <span>
              <b>support-droit-social.pdf</b>
              <small>2,4 Mo · déposé le 26 novembre</small>
            </span>
            <label className="m-sel" style={{ flexDirection: "row", alignItems: "center", gap: "8px" }}>
              Visible
              <select>
                <option>2 jours avant</option>
                <option>Dès maintenant</option>
                <option>Après la session</option>
              </select>
            </label>
          </div>
          <div className="s2-f">
            <i>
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
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
            </i>
            <span>
              <b>Code du travail, articles clés</b>
              <small>Lien externe</small>
            </span>
            <label className="m-sel" style={{ flexDirection: "row", alignItems: "center", gap: "8px" }}>
              Visible
              <select>
                <option>Après la session</option>
                <option>Dès maintenant</option>
              </select>
            </label>
          </div>
          <div className="m-champ">
            <label htmlFor="un-mot-pour-les-etudiants-avan">Un mot pour les étudiants avant la session</label>
            <textarea id="un-mot-pour-les-etudiants-avan"
              className="m-in"
              defaultValue="Venez avec vos questions sur vos contrats de stage. Pas besoin de connaître le droit."
            />
          </div>
        </div>
        <aside style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="m-card">
            <p className="m-lab" style={{ marginBottom: "6px" }}>
              Leurs questions à l'avance
            </p>
            {d.lignes.map((x, i) => (
              <div key={i} className="m-ligne">
                <p className="m-n" style={{ fontWeight: "500" }}>
                  {x.n}
                </p>
                <p className="m-s m-doux">{x.s}</p>
              </div>
            ))}
          </div>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {d.labs.map((x, i) => (
              <p key={i} className={x.classe} style={x.style}>
                {x.lab}
              </p>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
