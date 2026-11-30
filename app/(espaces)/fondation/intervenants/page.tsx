import type { Metadata } from "next";
import { Suspense } from "react";
import { ListeIntervenants } from "@/components/fondation/reseau";
import { BandeauLecture, Onglets } from "@/components/onglets";

export const metadata: Metadata = { title: "Réseau des tisseurs" };

// Maquette de référence : design/screens/fondation__Intervenants.jpg
export default function Intervenants() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Le réseau</p>
          <h1 className="m-h1">Les tisseurs de destins</h1>
          <p className="m-sous">Des professionnels qui donnent de leur temps pour ouvrir des portes aux jeunes.</p>
        </div>
      </header>
      <Onglets groupe="reseau" />
      <BandeauLecture entree="reseau" />
      <Suspense>
        <ListeIntervenants />
      </Suspense>
    </>
  );
}
