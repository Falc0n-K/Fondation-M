import type { Metadata } from "next";
import { ProposerCollaborateur } from "@/components/beta/entreprise";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Proposer un collaborateur" };

// Maquette de référence : design/screens/entreprise__EntrepriseProposer.jpg
export default async function EntrepriseProposer() {
  const d = await getEcran("EntrepriseProposer");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Mettre vos talents au service des jeunes</p>
          <h1 className="m-h1">Proposer un collaborateur</h1>
          <p className="m-sous">
            Vos collaborateurs ont des métiers qui font rêver. Proposez ceux qui ont envie de transmettre.
          </p>
        </div>
      </header>
      <ProposerCollaborateur etapes={d.elements} />
    </>
  );
}
