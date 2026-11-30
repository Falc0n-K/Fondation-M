import Link from "next/link";
import { Logo } from "@/components/logo";

// Étapes des parcours, partagées entre les pages (serveur) et les formulaires (client).
export const ETAPES_UNIV = ["Établissement", "Référent", "Justificatif", "Validation", "Premiers pas"];
export const ETAPES_ACTIV = ["Mot de passe", "Profil de l'école", "Validation"];
export const ETAPES_TISSEUR = ["Compte", "Parcours", "Engagement", "Validation", "Premiers pas"];

/** Panneau photo des écrans d'inscription, d'activation et d'invitation (photos Falcon, non recadrées). */
export function CoteA({ photo, position = "center", sur, titre, children }: { photo: string; position?: string; sur: string; titre: React.ReactNode; children?: React.ReactNode }) {
  return (
    <aside className="a-photo" style={{ backgroundImage: `url(${photo})`, backgroundPosition: position }}>
      <Link href="/" className="a-logo">
          <Logo hauteur={20} />
        </Link>
      <div className="a-say">
        <small>{sur}</small>
        <h2>{titre}</h2>
        {children ? <p>{children}</p> : null}
      </div>
    </aside>
  );
}
