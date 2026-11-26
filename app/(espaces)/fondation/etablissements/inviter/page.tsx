import type { Metadata } from "next";
import { InviterEtablissement } from "@/components/fondation/inviter";
import { Onglets } from "@/components/onglets";

export const metadata: Metadata = { title: "Inviter un établissement" };

// Maquette de référence : design/screens/fondation__InviterEcole.jpg
export default function PageInviter() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Ouvrir une porte</p>
          <h1 className="m-h1">Inviter un établissement</h1>
          <p className="m-sous">Le référent reçoit un lien personnel pour activer son compte. La Fondation valide ensuite son rôle.</p>
        </div>
      </header>
      <Onglets groupe="reseau" />
      <InviterEtablissement />
    </>
  );
}
