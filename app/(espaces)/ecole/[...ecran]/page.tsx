import { EcranAVenir } from "@/components/ecran-a-venir";
import { maquettes } from "@/lib/navigation";

export default async function EcranAVenirEcole({
  params,
}: {
  params: Promise<{ ecran: string[] }>;
}) {
  const { ecran } = await params;
  const chemin = "/ecole/" + ecran.join("/");
  return <EcranAVenir accueil="/ecole" chemin={chemin} maquette={maquettes[chemin]} />;
}
