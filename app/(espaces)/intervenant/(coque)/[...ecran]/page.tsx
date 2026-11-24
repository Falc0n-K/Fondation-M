import { notFound } from "next/navigation";
import { EcranAVenir } from "@/components/ecran-a-venir";
import { maquettes } from "@/lib/navigation";

// Pages prévues dans le menu mais pas encore maquettées (Aide, Paramètres).
const prevues = new Set(["aide", "parametres"]);

export default async function EcranAVenirIntervenant({ params }: { params: Promise<{ ecran: string[] }> }) {
  const { ecran } = await params;
  if (ecran.length !== 1 || !prevues.has(ecran[0])) notFound();
  const chemin = "/intervenant/" + ecran.join("/");
  return <EcranAVenir accueil="/intervenant" chemin={chemin} maquette={maquettes[chemin]} />;
}
