"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Petites interactions des maquettes, sans état serveur (données de démo) :
// onglets, filtres en pilule, choix exclusifs, notes, dépôt de photo, tiroir de l'agenda.
export function Vivant() {
  const chemin = usePathname();

  // Bannière cookies : masquée au rendu, affichée à chaque page tant qu'aucun choix n'est mémorisé
  useEffect(() => {
    let choix: string | null = null;
    try {
      choix = localStorage.getItem("fm-cookies");
    } catch {}
    if (!choix) document.querySelectorAll(".s-cookie").forEach((b) => b.removeAttribute("hidden"));
  }, [chemin]);

  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const cible = e.target as HTMLElement;
      // Les composants React gèrent eux-mêmes leur état : on ne touche pas à leurs éléments.
      if (cible.closest("[data-gere]")) return;

      // Bannière cookies : le choix ferme la bannière et reste mémorisé sur cet appareil
      const cookie = cible.closest<HTMLElement>(".s-cookie button");
      if (cookie) {
        e.preventDefault();
        cookie.closest<HTMLElement>(".s-cookie")?.setAttribute("hidden", "");
        try {
          localStorage.setItem("fm-cookies", cookie.textContent?.trim() ?? "");
        } catch {}
        return;
      }

      // Onglets : un seul aria-selected=true par groupe
      const onglet = cible.closest<HTMLElement>('[role="tab"]');
      if (onglet?.parentElement) {
        onglet.parentElement.querySelectorAll('[role="tab"]').forEach((t) => t.setAttribute("aria-selected", "false"));
        onglet.setAttribute("aria-selected", "true");
        return;
      }

      // Agenda : un créneau remplit le tiroir de détail
      const creneau = cible.closest<HTMLElement>(".g-ev");
      if (creneau) {
        const tiroir = document.getElementById("dr");
        document.querySelectorAll(".g-ev").forEach((b) => b.setAttribute("aria-pressed", "false"));
        creneau.setAttribute("aria-pressed", "true");
        if (tiroir) {
          for (const k of ["t", "u", "i", "j", "h1", "h2", "l", "n"]) {
            const champ = tiroir.querySelector<HTMLInputElement>(`[name="${k}"]`);
            if (champ && creneau.dataset[k] !== undefined) champ.value = creneau.dataset[k] as string;
          }
        }
        return;
      }

      // Boutons bascule : exclusifs dans les groupes de pilules, notes et échelles
      const bascule = cible.closest<HTMLElement>("button[aria-pressed], button[aria-checked]");
      if (bascule) {
        const attr = bascule.hasAttribute("aria-pressed") ? "aria-pressed" : "aria-checked";
        const groupe = bascule.closest('[role="group"], [role="radiogroup"], .m-pills, .note');
        if (groupe) {
          groupe.querySelectorAll(`button[${attr}]`).forEach((b) => b.setAttribute(attr, "false"));
          bascule.setAttribute(attr, "true");
        } else {
          bascule.setAttribute(attr, bascule.getAttribute(attr) === "true" ? "false" : "true");
        }
        return;
      }

      // Étoiles et échelles des évaluations mobiles
      const etoile = cible.closest<HTMLElement>(".x-stars label");
      if (etoile?.parentElement) {
        const toutes = Array.from(etoile.parentElement.children);
        const rang = toutes.indexOf(etoile);
        toutes.forEach((l, i) => l.classList.toggle("on", i <= rang));
        return;
      }
      const degre = cible.closest<HTMLElement>(".x-scale span");
      if (degre?.parentElement) {
        Array.from(degre.parentElement.children).forEach((s) => s.classList.toggle("on", s === degre));
      }
    };

    // Dépôt de photo : aperçu immédiat dans le cadre
    const change = (e: Event) => {
      const champ = e.target as HTMLInputElement;
      if (champ.type !== "file" || !champ.files?.[0]) return;
      const cadre = champ.parentElement;
      const img = cadre?.querySelector("img");
      if (!img) return;
      img.src = URL.createObjectURL(champ.files[0]);
      img.style.display = "block";
      const lab = cadre?.querySelector<HTMLElement>(".ph-lab");
      if (lab) lab.style.display = "none";
    };

    document.addEventListener("click", clic);
    document.addEventListener("change", change);
    return () => {
      document.removeEventListener("click", clic);
      document.removeEventListener("change", change);
    };
  }, []);
  return null;
}
