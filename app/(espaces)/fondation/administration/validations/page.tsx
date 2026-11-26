import { redirect } from "next/navigation";

// Ancienne route : les validations vivent désormais dans Réseau.
export default function AnciennesValidations() {
  redirect("/fondation/reseau/validations");
}
