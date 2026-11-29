import type { Metadata } from "next";
import { Suspense } from "react";
import { SessionsTisseur } from "@/components/intervenant/sessions";

export const metadata: Metadata = { title: "Mes sessions" };

// Maquette de référence : design/screens/intervenant__IntSessions.jpg
export default function IntSessions() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos sessions</p>
          <h1 className="m-h1">Les jeunes que vous avez inspirés</h1>
          <p className="m-sous">Vos rencontres à venir et passées. Vous voyez la classe et l&apos;effectif, jamais les noms des élèves.</p>
        </div>
      </header>
      <Suspense>
        <SessionsTisseur />
      </Suspense>
    </>
  );
}
