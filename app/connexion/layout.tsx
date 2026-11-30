import { FournisseursDemo } from "@/components/fournisseurs-demo";

// Parcours relié à la démonstration (comptes, invitations) : il partage l'état des espaces connectés.
export default function LayoutConnexion({ children }: { children: React.ReactNode }) {
  return <FournisseursDemo>{children}</FournisseursDemo>;
}
