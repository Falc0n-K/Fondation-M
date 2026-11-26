import type { Metadata } from "next";
import { Suspense } from "react";
import { Agenda } from "@/components/fondation/agenda";

export const metadata: Metadata = { title: "Agenda des sessions" };

// Maquette de référence : design/screens/fondation__Sessions.jpg
export default function PageAgenda() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">L&apos;agenda des rencontres</p>
          <h1 className="m-h1">Toutes les rencontres, au même endroit</h1>
          <p className="m-sous">Ouvrez une session pour voir sa demande, son tisseur et son historique.</p>
        </div>
      </header>
      <Suspense>
        <Agenda />
      </Suspense>
    </>
  );
}
