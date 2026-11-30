import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ListeEtablissements } from "@/components/fondation/reseau";
import { BandeauLecture, Onglets } from "@/components/onglets";

export const metadata: Metadata = { title: "Établissements" };

// Maquette de référence : design/screens/fondation__Universites.jpg
export default function Etablissements() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Le réseau</p>
          <h1 className="m-h1">Universités, lycées et collèges</h1>
          <p className="m-sous">Les établissements qui ouvrent leurs portes aux tisseurs de destins.</p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/etablissements/inviter" className="m-btn m-btn--accent">
            Inviter un établissement
          </Link>
        </div>
      </header>
      <Onglets groupe="reseau" />
      <BandeauLecture entree="reseau" />
      <Suspense>
        <ListeEtablissements />
      </Suspense>
    </>
  );
}
