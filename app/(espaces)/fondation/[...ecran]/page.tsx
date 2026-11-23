import { EcranAVenir } from "@/components/ecran-a-venir";
import { maquettes } from "@/lib/navigation";

export default async function EcranAVenirFondation({
  params,
}: {
  params: Promise<{ ecran: string[] }>;
}) {
  const { ecran } = await params;
  const chemin = "/fondation/" + ecran.join("/");
  return <EcranAVenir accueil="/fondation" chemin={chemin} maquette={maquettes[chemin]} />;
}
