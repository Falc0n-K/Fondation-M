import { redirect } from "next/navigation";

// Ancienne étape de la demande en 4 temps : la demande tient désormais en 2 étapes.
export default function AncienneEtape() {
  redirect("/universite/demandes/nouvelle");
}
