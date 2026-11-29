import type { Metadata } from "next";
import Link from "next/link";
import { CoteA } from "@/components/inscription/cote";
import { InvitationMembre } from "@/components/inscription/invitations";

export const metadata: Metadata = { title: "Membre de la Fondation : accepter l'invitation" };

// Maquette de référence : design/screens/fondation__OnbFondation.jpg
// Accès sur invitation seulement : les noms viennent de l'invitation enregistrée dans le monde.
export default function OnbFondation() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/mer1.jpg" position="center 55%" sur="Rejoindre l'équipe" titre="Bienvenue dans l'équipe qui tient le métier à tisser.">
        Votre rôle détermine ce que vous voyez. Merci de prendre soin, avec nous, de chaque rencontre.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Invitation de la Fondation M</span>
          <Link href="/connexion">Besoin d&apos;aide&nbsp;?</Link>
        </div>
        <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", gap: "22px", maxWidth: "480px" }}>
          <InvitationMembre />
        </div>
      </main>
    </div>
  );
}
