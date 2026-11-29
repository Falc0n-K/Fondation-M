import { redirect } from "next/navigation";

// Ancienne route : l'annulation motivée se fait depuis la liste des sessions (fenêtre de confirmation).
export default function AncienneAnnulation() {
  redirect("/ecole/sessions");
}
