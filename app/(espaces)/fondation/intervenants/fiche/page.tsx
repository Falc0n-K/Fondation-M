import { redirect } from "next/navigation";

// Ancienne route : la fiche de candidature de référence, par identifiant.
export default function AncienneFiche() {
  redirect("/fondation/intervenants/fatou-sow");
}
