import { redirect } from "next/navigation";

// Les paramètres de la plateforme ont rejoint les préférences personnelles sur un seul écran (30 novembre).
export default function AdminParametres() {
  redirect("/fondation/parametres");
}
