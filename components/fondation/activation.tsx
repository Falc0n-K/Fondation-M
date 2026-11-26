"use client";

import { useEffect, useRef } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";

/** Dernière étape de l'activation : le compte passe « à valider » côté Fondation. */
export function FinaliserActivation() {
  const m = useMonde();
  const decider = useDecider();
  const fait = useRef(false);
  useEffect(() => {
    if (fait.current) return;
    let id: string | null = null;
    try {
      id = sessionStorage.getItem("fm-activation");
    } catch {}
    const e = m.etablissements.find((x) => x.id === id);
    if (e && e.statutCompte === "invite") {
      fait.current = true;
      decider({ type: "activerEtablissement", etablissementId: e.id }, `Compte de ${e.nom} activé. La Fondation le valide sous 48 h.`);
      try {
        sessionStorage.removeItem("fm-activation");
      } catch {}
    }
  }, [m, decider]);
  return null;
}
