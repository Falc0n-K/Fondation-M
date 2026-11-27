import type { Metadata } from "next";
import { BandeauLecture, Onglets } from "@/components/onglets";
import { ParametresPlateforme } from "@/components/fondation/administration";

export const metadata: Metadata = { title: "Administration, paramètres" };

// Maquette de référence : design/screens/fondation__AdminParametres.jpg
export default function AdminParametres() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les coulisses de la plateforme</p>
          <h1 className="m-h1">Administration</h1>
          <p className="m-sous">
            Les règles qui font tourner la plateforme. Chaque modification est tracée dans le journal.
          </p>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <BandeauLecture entree="reglages" />
      <ParametresPlateforme />
    </>
  );
}
