import { redirect } from "next/navigation";

// Ancienne étape : la classe et l'effectif se choisissent désormais dans la demande en 2 étapes.
export default function AncienneEtapeEleves() {
  redirect("/ecole/demander");
}
