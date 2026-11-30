import type { Metadata } from "next";
import Link from "next/link";
import { LienSession } from "@/components/etablissement/jour-j";
import { SessionsEcole } from "@/components/etablissement/sessions-scolaires";
import { SelonType } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "Sessions" };

// Maquettes de référence : design/screens/universite__UnivLienSession.jpg (enseignement supérieur)
// et design/screens/ecole__EcoleRendezVous.jpg (collège ou lycée : convocation et feuille de présence par l'école).
export default function PageSessions() {
  return (
    <SelonType
      superieur={<LienSession />}
      scolaire={
        <>
          <header className="m-head">
            <div>
              <p className="m-eye">Préparer la rencontre</p>
              <h1 className="m-h1">Vos sessions à venir</h1>
              <p className="m-sous">La Fondation valide chaque session et choisit le tisseur avec vous. Vous remettez la convocation aux élèves.</p>
            </div>
            <div className="m-btns">
              <Link href="/etablissement/demandes/nouvelle" className="m-btn m-btn--accent">
                Demander une session
              </Link>
            </div>
          </header>
          <SessionsEcole />
        </>
      }
    />
  );
}
