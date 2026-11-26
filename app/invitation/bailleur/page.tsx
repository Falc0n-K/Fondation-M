import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Invitation et premier accès (bêta)" };

// Maquette de référence : design/screens/onboarding__OnbBailleur.jpg
export default async function OnbBailleur() {
  const d = await getEcran("OnbBailleur");
  return (
    <div className="a">
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/remise.jpg)", backgroundPosition: "center 40%" }}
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
          <small>Bêta · partenaires financiers</small>
          <h2>Voyez ce que votre soutien fait naître.</h2>
          <p>
            Les bailleurs accèdent à la plateforme sur invitation de la Fondation, pour suivre l'impact des
            programmes qu'ils financent.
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
            gap: "22px",
            maxWidth: "520px",
          }}
        >
          <div className="a-head">
            <h1>Bienvenue sur votre espace</h1>
            <p>La Fondation M vous invite à suivre les programmes que vous financez.</p>
          </div>
          <div className="a-form" style={{ flex: "none" }}>
            <div className="a-row">
              <div className="a-f">
                <label htmlFor="organisation">Organisation</label>
                <input id="organisation" className="a-in" type="text" defaultValue="Fonds Teranga" placeholder="" />
              </div>
              <div className="a-f">
                <label htmlFor="votre-nom">Votre nom</label>
                <input id="votre-nom" className="a-in" type="text" defaultValue="Binta Sall" placeholder="" />
              </div>
            </div>
            <div className="a-f">
              <label htmlFor="choisissez-un-mot-de-passe">Choisissez un mot de passe</label>
              <input id="choisissez-un-mot-de-passe" className="a-in" type="password" defaultValue="motdepasse" placeholder="" />
              <small>10 caractères au moins.</small>
            </div>
            <div className="a-f">
              <span className="l">Ce qui vous intéresse le plus</span>
              <div className="a-chips">
                {d.choix.map((x, i) => (
                  <label key={i}>
                    <input type="checkbox" defaultChecked={x.checked} />
                    {x.libelle}
                  </label>
                ))}
              </div>
            </div>
            <Link href="/bailleur" className="a-btn a-btn--a" style={{ marginTop: "6px" }}>
              Accéder à mon espace
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
