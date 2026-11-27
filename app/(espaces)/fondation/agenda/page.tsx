import type { Metadata } from "next";
import Link from "next/link";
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
          <p className="m-sous">Jour, semaine ou mois : cliquez sur une session pour ouvrir sa carte et voir tous ses détails.</p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/agenda/nouvelle" className="m-btn m-btn--accent">
            Créer une session
          </Link>
        </div>
      </header>
      <Suspense>
        <Agenda />
      </Suspense>
    </>
  );
}
