import type { Metadata } from "next";
import Link from "next/link";
import { ChoixProfil } from "@/components/inscription/choix";

export const metadata: Metadata = { title: "Choisir son profil" };

// Maquette de référence : design/screens/onboarding__InscChoix.jpg
export default function InscChoix() {
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/foule2.jpg)", backgroundPosition: "center 45%" }}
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
          <small>Rejoindre le tissage</small>
          <h2>Il y a une place pour vous dans ce tissage.</h2>
          <p>Chaque compte est vérifié par la Fondation, pour que chaque rencontre se fasse en confiance.</p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Déjà inscrit&nbsp;?</span>
          <Link href="/connexion">Se connecter</Link>
        </div>
        <div
          style={{
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          <div className="a-head">
            <h1>Créer votre compte</h1>
            <p>Dites-nous qui vous êtes, nous adaptons la suite.</p>
          </div>
          <ChoixProfil />
        </div>
      </main>
    </div>
  );
}
