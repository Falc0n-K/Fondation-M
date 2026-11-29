import type { Metadata } from "next";
import Link from "next/link";
import { CoteA } from "@/components/inscription/cote";
import { InvitationBailleur } from "@/components/inscription/invitations";

export const metadata: Metadata = { title: "Invitation et premier accès (bêta)" };

// Maquette de référence : design/screens/onboarding__OnbBailleur.jpg
// Accès sur invitation seulement : les noms viennent de l'invitation enregistrée dans le monde.
export default function OnbBailleur() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/remise.jpg" position="center 40%" sur="Bêta · partenaires financiers" titre="Voyez ce que votre soutien fait naître.">
        Les bailleurs accèdent à la plateforme sur invitation de la Fondation, pour suivre l&apos;impact des programmes qu&apos;ils financent.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Invitation de la Fondation M</span>
          <Link href="/connexion">Besoin d&apos;aide&nbsp;?</Link>
        </div>
        <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", gap: "22px", maxWidth: "520px" }}>
          <InvitationBailleur />
        </div>
      </main>
    </div>
  );
}
