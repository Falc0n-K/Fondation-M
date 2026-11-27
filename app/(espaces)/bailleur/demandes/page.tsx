import type { Metadata } from "next";
import Link from "next/link";
import { DemandesBailleur } from "@/components/beta/bailleur";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Demandes bailleur" };

// Maquette de référence : design/screens/beta__BailleurDemandes.jpg
export default function BailleurDemandes() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos échanges avec la Fondation</p>
          <h1 className="m-h1">Mes demandes</h1>
          <p className="m-sous">Vos questions à la Fondation. Réponse sous 72 h.</p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/demandes/nouvelle" className="m-btn m-btn--accent">
            <Icon name="plus" size={16} />
            Écrire à la Fondation
          </Link>
        </div>
      </header>
      <DemandesBailleur />
    </>
  );
}
