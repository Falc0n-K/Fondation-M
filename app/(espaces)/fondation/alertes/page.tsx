import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ListeAlertes } from "@/components/fondation/alertes";
import { Onglets } from "@/components/onglets";

export const metadata: Metadata = { title: "Alertes de supervision" };

// Maquette de référence : design/screens/fondation__Alertes.jpg
export default function Alertes() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Veiller sur chaque rencontre</p>
          <h1 className="m-h1">Ce qui demande votre attention</h1>
          <p className="m-sous">Annulations tardives, sessions sans tisseur et réponses attendues. Chaque alerte propose une action.</p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/agenda" className="m-btn">
            Voir l&apos;agenda
          </Link>
        </div>
      </header>
      <Onglets groupe="demandes" />
      <Suspense>
        <ListeAlertes />
      </Suspense>
    </>
  );
}
