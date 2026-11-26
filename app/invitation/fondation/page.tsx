import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Membre de la Fondation : accepter l'invitation" };

// Maquette de référence : design/screens/fondation__OnbFondation.jpg
export default async function OnbFondation() {
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/mer1.jpg)", backgroundPosition: "center 55%" }}
      >
        <Link href="/" className="a-logo">
          <svg width="24" height="24" viewBox="0 0 22 22" aria-hidden="true">
            <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
              <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
            </g>
          </svg>
          Fondation M
        </Link>
        <div className="a-say">
          <small>Rejoindre l'équipe</small>
          <h2>Bienvenue dans l'équipe qui tient le métier à tisser.</h2>
          <p>
            Samirath N. vous invite sur la plateforme de la Fondation M. Votre rôle détermine ce que vous
            voyez.
          </p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Invitation de la Fondation M</span>
          <Link href="/connexion">Besoin d'aide&nbsp;?</Link>
        </div>
        <div
          style={{
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "24px",
            maxWidth: "480px",
          }}
        >
          <div className="a-head">
            <h1>Activer votre compte</h1>
            <p>Choisissez un mot de passe, et c'est parti.</p>
          </div>
          <div className="a-box" style={{ flexDirection: "row", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "#fffdb4",
                display: "grid",
                placeItems: "center",
                fontWeight: "800",
              }}
            >
              PL
            </span>
            <span>
              <b>Pape Lo</b>
              <br />
              <small style={{ color: "var(--ink2)" }}>
                Rôle : relation avec les tisseurs. Valider les candidatures, suivre les intervenants.
              </small>
            </span>
          </div>
          <div className="a-form" style={{ flex: "none" }}>
            <div className="a-f">
              <label htmlFor="mot-de-passe">Mot de passe</label>
              <input id="mot-de-passe" className="a-in" type="password" defaultValue="motdepasse" placeholder="" />
              <small>10 caractères au moins.</small>
            </div>
            <div className="a-f">
              <label htmlFor="confirmer-le-mot-de-passe">Confirmer le mot de passe</label>
              <input id="confirmer-le-mot-de-passe" className="a-in" type="password" defaultValue="motdepasse" placeholder="" />
            </div>
            <label className="a-check">
              <input type="checkbox" defaultChecked />
              <span>
                Je m'engage à ne jamais partager les coordonnées des intervenants hors de la Fondation.
              </span>
            </label>
            <Link href="/fondation" className="a-btn a-btn--a" style={{ marginTop: "6px" }}>
              Activer mon compte
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
