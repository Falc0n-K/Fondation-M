import type { Metadata } from "next";
import { Suspense } from "react";
import { FileDemandes } from "@/components/fondation/demandes";
import { BandeauLecture, Onglets } from "@/components/onglets";

export const metadata: Metadata = { title: "File des demandes" };

// Maquette de référence : design/screens/fondation__Demandes.jpg
export default function Demandes() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les besoins des établissements</p>
          <h1 className="m-h1">Chaque demande est une promesse faite à des jeunes</h1>
          <p className="m-sous">Toutes les demandes qui passent par la Fondation. Prise en charge sous 24 h, réponse sous 72 h.</p>
        </div>
      </header>
      <Onglets groupe="demandes" />
      <BandeauLecture entree="demandes" />
      <Suspense>
        <FileDemandes />
      </Suspense>
    </>
  );
}
