import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MesDemandes } from "@/components/etablissement/demandes";
import { ParEtablissement } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Mes demandes" };

// Maquette de référence : design/screens/universite__UnivDemandesVide.jpg (la liste complète restait à maquetter)
export default function PageMesDemandes() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos demandes</p>
          <h1 className="m-h1">Chaque demande, une rencontre qui se prépare</h1>
          <p className="m-sous">Suivez chaque étape. La Fondation vous écrit dès que quelque chose bouge.</p>
        </div>
        <div className="m-btns">
          <Link href="/etablissement/demandes/nouvelle" className="m-btn m-btn--accent">
            Demander une session
          </Link>
        </div>
      </header>
      <ParEtablissement>
        <Suspense>
          <MesDemandes />
        </Suspense>
      </ParEtablissement>
    </>
  );
}
