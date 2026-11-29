import { redirect } from "next/navigation";

// Ancienne route : renvoie vers la demande de référence, par son identifiant.
export default function AncienDetail() {
  redirect("/fondation/demandes/0142");
}
