import Link from "next/link";

// Étapes des parcours, partagées entre les pages (serveur) et les formulaires (client).
export const ETAPES_UNIV = ["Établissement", "Référent", "Justificatif", "Validation", "Premiers pas"];
export const ETAPES_ACTIV = ["Mot de passe", "Profil de l'école", "Validation"];
export const ETAPES_TISSEUR = ["Compte", "Parcours", "Engagement", "Validation", "Premiers pas"];

/** Panneau photo des écrans d'inscription, d'activation et d'invitation (photos Falcon, non recadrées). */
export function CoteA({ photo, position = "center", sur, titre, children }: { photo: string; position?: string; sur: string; titre: React.ReactNode; children?: React.ReactNode }) {
  return (
    <aside className="a-photo" style={{ backgroundImage: `url(${photo})`, backgroundPosition: position }}>
      <Link href="/" className="a-logo">
        <svg width="24" height="24" viewBox="0 0 22 22" aria-hidden="true">
          <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
            <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
          </g>
        </svg>
        Fondation M
      </Link>
      <div className="a-say">
        <small>{sur}</small>
        <h2>{titre}</h2>
        {children ? <p>{children}</p> : null}
      </div>
    </aside>
  );
}
