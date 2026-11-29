import type { Metadata } from "next";
import { Onglets, BandeauLecture } from "@/components/onglets";
import { EquipeEtRoles, ReinitialiserDemo } from "@/components/fondation/reglages";

export const metadata: Metadata = { title: "Équipe et rôles" };

// Maquette de référence : design/screens/fondation__Equipe.jpg
export default function Equipe() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">L&apos;équipe de la Fondation</p>
          <h1 className="m-h1">Celles et ceux qui tiennent le métier à tisser</h1>
          <p className="m-sous">Chaque membre de la Fondation voit ce dont son rôle a besoin.</p>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <BandeauLecture entree="reglages" />
      <EquipeEtRoles />
      <ReinitialiserDemo />
    </>
  );
}
