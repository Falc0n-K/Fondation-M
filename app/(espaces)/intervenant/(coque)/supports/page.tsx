import type { Metadata } from "next";
import { Suspense } from "react";
import { SupportsTisseur } from "@/components/intervenant/sessions";

export const metadata: Metadata = { title: "Préparer une session" };

// Maquette de référence : design/screens/intervenant__IntSupport.jpg
export default function IntSupport() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Préparer la rencontre</p>
          <h1 className="m-h1">Vos supports de session</h1>
          <p className="m-sous">Un support aide, votre histoire compte davantage. Merci de prendre ce temps pour les jeunes.</p>
        </div>
      </header>
      <Suspense>
        <SupportsTisseur />
      </Suspense>
    </>
  );
}
