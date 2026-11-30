import type { Metadata } from "next";
import Link from "next/link";
import { AsideBienvenue, EtapeMotDePasse, InvitationRecue } from "@/components/inscription/activation-ecole";
import { CoteA } from "@/components/inscription/cote";

export const metadata: Metadata = { title: "Activer son compte 1/3" };

// Maquette de référence : design/screens/onboarding__EcoleActiv1.jpg
export default function EcoleActiv1() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/enfants.jpg" sur="Invitation de la Fondation M" titre={<AsideBienvenue />}>
        La Fondation M vous a invité à rejoindre Les tisseurs de destins. Trois minutes suffisent pour activer votre compte.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <InvitationRecue />
          <Link href="/connexion">Besoin d&apos;aide&nbsp;?</Link>
        </div>
        <EtapeMotDePasse />
      </main>
    </div>
  );
}
