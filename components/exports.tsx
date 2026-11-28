"use client";

// Boutons d'export : CSV généré dans le navigateur, PDF par la fenêtre d'impression
// (feuille de style d'impression dédiée, app/styles/fonctions.css).
import { useEffect } from "react";
import { Icon } from "@/components/icons";
import { useMessage } from "@/lib/demo/etat";
import { telechargerCsv } from "@/lib/export";

type Cellule = string | number | boolean | null | undefined;

export function BoutonCsv({
  nom, entetes, lignes, libelle = "Exporter en CSV", message, className = "m-btn",
}: { nom: string; entetes: string[]; lignes: () => Cellule[][]; libelle?: string; message?: string; className?: string }) {
  const montrer = useMessage();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const l = lignes();
        telechargerCsv(nom, entetes, l);
        montrer(message ?? `Fichier « ${nom} » téléchargé : ${l.length} ligne${l.length > 1 ? "s" : ""}, prêt pour Excel.`);
      }}
    >
      <Icon name="telecharger" size={16} />
      {libelle}
    </button>
  );
}

/**
 * Télécharger en PDF : ouvre la fenêtre d'impression du navigateur sur la seule zone `zone`
 * (élément portant data-zone-pdf), sans menus. L'utilisateur choisit « Enregistrer au format PDF ».
 */
export function BoutonPdf({ zone, children = "Télécharger en PDF", className = "m-btn" }: { zone: string; children?: React.ReactNode; className?: string }) {
  const montrer = useMessage();
  useEffect(() => {
    const fin = () => {
      delete document.body.dataset.impression;
      document.querySelectorAll("[data-imprime]").forEach((el) => el.removeAttribute("data-imprime"));
    };
    window.addEventListener("afterprint", fin);
    return () => window.removeEventListener("afterprint", fin);
  }, []);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const cible = document.querySelector(`[data-zone-pdf="${zone}"]`);
        if (cible) {
          cible.setAttribute("data-imprime", "");
          document.body.dataset.impression = zone;
        }
        montrer("La fenêtre d'impression s'ouvre : choisissez « Enregistrer au format PDF » comme destination.");
        window.print();
      }}
    >
      <Icon name="telecharger" size={16} />
      {children}
    </button>
  );
}

/** Phrase qui dit clairement comment le PDF est fabriqué. */
export function AidePdf() {
  return <p className="m-aide">Le PDF passe par la fenêtre d&apos;impression de votre navigateur : choisissez « Enregistrer au format PDF ». Les menus ne sont pas imprimés.</p>;
}
