import { redirect } from "next/navigation";

// Ancienne route : renvoie vers la proposition de la demande de référence.
export default function AncienneProposition() {
  redirect("/fondation/demandes/0142/proposer");
}
