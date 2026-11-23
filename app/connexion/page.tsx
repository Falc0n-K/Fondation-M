import type { Metadata } from "next";
import Link from "next/link";
import { Etoile, Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Se connecter" };

// Maquette de référence : design/screens/onboarding__Connexion.jpg
// L'authentification réelle arrivera avec Supabase. En attendant, le mode démonstration
// permet d'entrer dans chaque espace.
export default function Connexion() {
  return (
    <div className="a">
      <div className="a-photo" style={{ backgroundImage: "url(/images/photos/mer3.jpg)" }}>
        <Link href="/" className="a-logo">
          <Etoile />
          Fondation M
        </Link>
        <div className="a-say">
          <small>Les tisseurs de destin</small>
          <h2>Bon retour parmi nous.</h2>
          <p>Chaque connexion, c&apos;est une rencontre de plus qui se prépare pour un jeune.</p>
        </div>
      </div>

      <main className="a-main">
        <div className="a-top">
          <span>Pas encore de compte&nbsp;?</span>
          <Link href="/inscription">Créer un compte</Link>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 26, maxWidth: 460 }}>
          <div className="a-head">
            <h1>Se connecter</h1>
            <p>Universités, tisseurs de destin et équipe de la Fondation.</p>
          </div>
          <div className="a-form" style={{ flex: "none" }}>
            <div className="a-f">
              <label htmlFor="email">Adresse e-mail</label>
              <input id="email" name="email" className="a-in" type="email" autoComplete="email" />
            </div>
            <div className="a-f">
              <label htmlFor="motdepasse">Mot de passe</label>
              <input
                id="motdepasse"
                name="motdepasse"
                className="a-in"
                type="password"
                autoComplete="current-password"
              />
            </div>
            <Link
              href="/mot-de-passe-oublie"
              style={{ fontWeight: 700, fontSize: 14, borderBottom: "1.5px solid currentColor", alignSelf: "flex-start" }}
            >
              Mot de passe oublié
            </Link>
            <button type="button" className="a-btn a-btn--a" style={{ marginTop: 8 }} disabled aria-disabled="true">
              Se connecter
            </button>
            <p id="demo-info" style={{ fontSize: 13, color: "var(--ink2)" }}>
              La connexion sera active dès que la base de données sera branchée. En attendant, ouvrez un espace
              de démonstration :
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/fondation" className="a-btn a-btn--i">
                Espace Fondation
              </Link>
              <Link href="/ecole" className="a-btn">
                Espace École
              </Link>
            </div>
          </div>
          <div className="a-box" style={{ flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
            <Icon name="info" size={20} />
            <p style={{ color: "var(--ink2)", fontSize: 14 }}>
              Étudiant ? Pas besoin de compte. Ton université te partage un lien vers la session, et tu scannes
              le QR code le jour J.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
