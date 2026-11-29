import type { Metadata } from "next";
import { Onglets } from "@/components/onglets";
import { Journal } from "@/components/fondation/reglages";

export const metadata: Metadata = { title: "Journal d'activité" };

// Pas de maquette : journal des décisions de l'équipe, alimenté par chaque action.
export default function PageJournal() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Réglages</p>
          <h1 className="m-h1">Journal d&apos;activité</h1>
          <p className="m-sous">Chaque décision de l&apos;équipe laisse une trace, pour que personne ne travaille à l&apos;aveugle.</p>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <Journal />
    </>
  );
}
