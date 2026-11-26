import type { Metadata } from "next";
import Link from "next/link";
import { Etoile } from "@/components/icons";
import { FormulaireOubli } from "./formulaire";

export const metadata: Metadata = { title: "Mot de passe oublié" };

// Pas de maquette : même gabarit que la connexion (design/screens/onboarding__Connexion.jpg).
export default function MotDePasseOublie() {
  return (
    <div className="a">
      <div className="a-photo" style={{ backgroundImage: "url(/images/photos/mer3.jpg)" }}>
        <Link href="/" className="a-logo">
          <Etoile />
          Fondation M
        </Link>
        <div className="a-say">
          <small>Les tisseurs de destin</small>
          <h2>Cela arrive à tout le monde.</h2>
          <p>Un nouveau mot de passe, et vous retrouvez les jeunes qui comptent sur vous.</p>
        </div>
      </div>
      <main className="a-main">
        <div className="a-top">
          <span>Vous l&apos;avez retrouvé ?</span>
          <Link href="/connexion">Se connecter</Link>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 26, maxWidth: 460 }}>
          <FormulaireOubli />
        </div>
      </main>
    </div>
  );
}
