import { EspaceLayout } from "@/components/espace-layout";

// Espace Établissement : un seul persona (Mme Lemare, Groupe ISM) pour les universités, collèges et lycées.
// Les fonctions s'adaptent au type (élèves mineurs et autorisations pour un collège ou un lycée).
// La feuille de présence projetée vit à côté de ce groupe, sans menu.
export default function LayoutEtablissement({ children }: { children: React.ReactNode }) {
  return <EspaceLayout espace="etablissement">{children}</EspaceLayout>;
}
