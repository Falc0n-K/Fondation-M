import type { Metadata } from "next";
import Link from "next/link";
import { ValidationEcole } from "@/components/inscription/activation-ecole";
import { CoteA, ETAPES_ACTIV } from "@/components/inscription/cote";
import { Progression } from "@/components/inscription/formulaire";

export const metadata: Metadata = { title: "Activer son compte 3/3, validation" };

// Maquette de référence : design/screens/onboarding__EcoleActiv3.jpg
export default function EcoleActiv3() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/foule1.jpg" position="center 40%" sur="Merci" titre="Votre établissement rejoint le tissage.">
        La Fondation vérifie votre profil. En attendant, vous pouvez déjà enregistrer vos élèves.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Activation du compte</span>
          <Link href="/">Revenir au site</Link>
        </div>
        <Progression etapes={ETAPES_ACTIV} courante={2} note="Étape 3 sur 3" />
        <ValidationEcole />
      </main>
    </div>
  );
}
