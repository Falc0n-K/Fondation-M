import type { Metadata } from "next";
import { MemoriserActivation } from "@/components/fondation/inviter";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Activer son compte 1/3" };

// Maquette de référence : design/screens/onboarding__EcoleActiv1.jpg
export default async function EcoleActiv1() {
  const d = await getEcran("EcoleActiv1");
  return (
    <div className="a">
      <MemoriserActivation />
      <aside
        className="a-photo"
        style={{ backgroundImage: "url(/images/photos/enfants.jpg)", backgroundPosition: "center" }}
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
          <small>Invitation de la Fondation M</small>
          <h2>Bienvenue, Madame Lemare. Vos élèves vont rencontrer des parcours réels.</h2>
          <p>
            La Fondation M vous a invitée à rejoindre Les tisseurs de destin. Trois minutes suffisent pour
            activer votre compte.
          </p>
        </div>
      </aside>
      <main className="a-main">
        <div className="a-top">
          <span>Invitation reçue le 12 novembre</span>
          <Link href="/connexion">Besoin d'aide&nbsp;?</Link>
        </div>
        <div className="a-prog" aria-label="Progression">
          <ol>
            {d.elements.map((x, i) => (
              <li key={i} data-e={x.dE}>
                {x.texte}
              </li>
            ))}
          </ol>
          <p>Étape 1 sur 3</p>
        </div>
        <div className="a-head">
          <h1>Choisissez votre mot de passe</h1>
          <p>Votre adresse est déjà renseignée par la Fondation.</p>
        </div>
        <div className="a-form">
          <div className="a-f">
            <label htmlFor="adresse-e-mail">Adresse e-mail</label>
            <input id="adresse-e-mail" className="a-in" type="email" defaultValue="i.sene@filaos.demo.sn" placeholder="" />
            <small>Invitation envoyée par Awa Diop, coordination.</small>
          </div>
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
            <span>J'accepte la charte des établissements partenaires.</span>
          </label>
          <div className="a-actions">
            <span />
            <Link href="/activer/ecole/profil" className="a-btn a-btn--a">
              Continuer
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
