import type { Metadata } from "next";
import Link from "next/link";
import { SessionsEcole } from "@/components/ecole/sessions";

export const metadata: Metadata = { title: "Sessions et convocations" };

// Maquette de référence : design/screens/ecole__EcoleRendezVous.jpg
export default function PageSessionsEcole() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Préparer la rencontre</p>
          <h1 className="m-h1">Vos sessions à venir</h1>
          <p className="m-sous">La Fondation valide chaque session et choisit le tisseur avec vous. Vous remettez la convocation aux élèves.</p>
        </div>
        <div className="m-btns">
          <Link href="/ecole/demander" className="m-btn m-btn--accent">
            Demander une session
          </Link>
        </div>
      </header>
      <SessionsEcole />
    </>
  );
}
