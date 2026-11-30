import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ListeEleves } from "@/components/etablissement/eleves";
import { Reserve } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Mes élèves" };

// Maquette de référence : design/screens/ecole__EcoleEleves.jpg
export default function PageEleves() {
  return (
    <Reserve pour="scolaire">
      <header className="m-head">
        <div>
          <p className="m-eye">Vos élèves</p>
          <h1 className="m-h1">Chaque élève a un fil à tirer</h1>
          <p className="m-sous">Vous seule voyez les noms. Les tisseurs voient la classe et l&apos;effectif, la Fondation des chiffres agrégés.</p>
        </div>
        <div className="m-btns">
          <Link href="/documents/lettre-parents" className="m-btn">
            Télécharger le modèle de lettre aux parents
          </Link>
          <Link href="/etablissement/eleves/import" className="m-btn m-btn--accent">
            Enregistrer des élèves
          </Link>
        </div>
      </header>
      <Suspense>
        <ListeEleves />
      </Suspense>
    </Reserve>
  );
}
