import { EtatDemo } from "@/lib/demo/etat";
import { RoleDemo } from "@/lib/demo/role";
import { EtablissementDemo } from "@/lib/demo/etablissement";
import { ZoneToast } from "@/components/demo";

/**
 * État de la démonstration (monde, décisions annulables, rôle Fondation) pour les espaces connectés,
 * l'inscription, l'activation, l'étudiant et les documents. Le site public ne le charge pas :
 * il reste léger et entièrement statique. L'état est partagé entre ces parties par la sauvegarde locale.
 */
export function FournisseursDemo({ children }: { children: React.ReactNode }) {
  return (
    <EtatDemo>
      <RoleDemo>
        <EtablissementDemo>{children}</EtablissementDemo>
      </RoleDemo>
      <ZoneToast />
    </EtatDemo>
  );
}
