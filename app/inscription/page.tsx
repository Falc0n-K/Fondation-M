import type { Metadata } from "next";
import Link from "next/link";
import { ChoixProfil } from "@/components/inscription/choix";
import { Logo } from "@/components/logo";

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
            <Logo hauteur={20} />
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
