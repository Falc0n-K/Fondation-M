import type { Metadata } from "next";
import { Validations } from "@/components/fondation/reseau";
import { BandeauLecture, Onglets } from "@/components/onglets";

export const metadata: Metadata = { title: "Validations" };

// Maquette de référence : design/screens/fondation__AdminValidations.jpg
export default function PageValidations() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Le réseau</p>
          <h1 className="m-h1">Ce qui attend votre feu vert</h1>
          <p className="m-sous">Chaque validation ouvre la porte à des jeunes. Les vérifications garantissent leur sécurité.</p>
        </div>
      </header>
      <Onglets groupe="reseau" />
      <BandeauLecture entree="reseau" />
      <Validations />
    </>
  );
}
