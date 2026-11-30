import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogueTisseurs } from "@/components/etablissement/catalogue";

export const metadata: Metadata = { title: "Catalogue des tisseurs" };

// Maquette de référence : design/screens/universite__UnivCatalogue.jpg
export default function Catalogue() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les tisseurs de destins</p>
          <h1 className="m-h1">Des parcours prêts à inspirer vos étudiants</h1>
          <p className="m-sous">Choisissez un visage ou laissez la Fondation choisir. Dans les deux cas, la Fondation sollicite le tisseur pour vous.</p>
        </div>
      </header>
      <Suspense>
        <CatalogueTisseurs />
      </Suspense>
    </>
  );
}
