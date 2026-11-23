import { redirect } from "next/navigation";

// Le site vitrine viendra ici. Pour l'instant, l'entrée mène à la connexion.
export default function Home() {
  redirect("/connexion");
}
