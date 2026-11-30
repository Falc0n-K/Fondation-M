"use client";

// Candidature de tisseur : chaque étape d'inscription garde ses réponses dans un brouillon
// (sessionStorage), vérifie les champs obligatoires avant de continuer, et la dernière
// étape crée la candidature dans l'état de démo. La Fondation la retrouve dans ses validations.
import { useEffect, useRef, useState } from "react";
import { useDecider } from "@/lib/demo/etat";
import type { Domaine } from "@/lib/demo/monde";

const CLE = "fm-candidature";
const CLE_ENVOI = "fm-candidature-envoyee";
type Brouillon = Record<string, string>;

const lire = (): Brouillon => {
  try {
    return JSON.parse(sessionStorage.getItem(CLE) ?? "{}") as Brouillon;
  } catch {
    return {};
  }
};
const ecrire = (b: Brouillon) => {
  try {
    sessionStorage.setItem(CLE, JSON.stringify(b));
  } catch {}
};

const SECTEURS: Record<string, Domaine> = {
  "Juridique et conseil": "droit",
  Santé: "sante",
  Numérique: "numerique",
  Industrie: "entrepreneuriat",
  Commerce: "entrepreneuriat",
  Administration: "rh",
  "Arts et culture": "arts",
};

/**
 * À placer dans une étape : restaure les champs (par id), mémorise chaque saisie,
 * et bloque le bouton « continuer » (lien .a-btn--a) tant qu'un champ obligatoire est vide.
 */
export function EtapeCandidature({ requis, libelles }: { requis: string[]; libelles: Record<string, string> }) {
  const [manque, setManque] = useState<string[]>([]);
  useEffect(() => {
    const b = lire();
    for (const [id, v] of Object.entries(b)) {
      const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
      if (el && el.type !== "checkbox" && el.type !== "password") el.value = v;
    }
    const saisie = (e: Event) => {
      const el = e.target as HTMLInputElement;
      if (!el.id || el.type === "password") return;
      ecrire({ ...lire(), [el.id]: el.type === "checkbox" ? String(el.checked) : el.value });
      if (requis.includes(el.id) && (el.type === "checkbox" ? el.checked : el.value.trim())) {
        el.removeAttribute("aria-invalid");
        setManque((x) => x.filter((k) => k !== el.id));
      }
    };
    const clic = (e: MouseEvent) => {
      const lien = (e.target as HTMLElement).closest("a.a-btn--a");
      if (!lien) return;
      const vides = requis.filter((id) => {
        const el = document.getElementById(id) as HTMLInputElement | null;
        return !el || (el.type === "checkbox" ? !el.checked : !el.value.trim());
      });
      if (!vides.length) return;
      e.preventDefault();
      vides.forEach((id) => document.getElementById(id)?.setAttribute("aria-invalid", "true"));
      document.getElementById(vides[0])?.focus();
      setManque(vides);
    };
    document.addEventListener("input", saisie);
    document.addEventListener("change", saisie);
    document.addEventListener("click", clic, true);
    return () => {
      document.removeEventListener("input", saisie);
      document.removeEventListener("change", saisie);
      document.removeEventListener("click", clic, true);
    };
  }, [requis]);
  if (!manque.length) return null;
  return (
    <p role="alert" style={{ color: "#a93409", fontWeight: 600, fontSize: 14 }}>
      Il manque encore : {manque.map((k) => libelles[k] ?? k).join(", ")}. Quelques mots suffisent.
    </p>
  );
}

/** Dernière étape : la candidature arrive à la Fondation. */
export function FinaliserCandidature() {
  const decider = useDecider();
  const fait = useRef(false);
  const [prenom, setPrenom] = useState("");
  useEffect(() => {
    if (fait.current) return;
    const b = lire();
    if (!b.prenom || !b.nom || !b["metier-actuel"]) return;
    fait.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- prénom repris du brouillon pour le remerciement
    setPrenom(b.prenom);
    decider(
      {
        type: "creerCandidature",
        prenom: b.prenom.trim(),
        nom: b.nom.trim(),
        civilite: b.civilite === "Madame" ? "Madame" : "Monsieur",
        metier: b["metier-actuel"].trim(),
        employeur: (b.entreprise ?? "").trim(),
        domaine: SECTEURS[b["secteur-d-activite"] ?? ""] ?? "rh",
        ville: (b.ville ?? "Dakar").trim(),
        presentation: (b["pourquoi-voulez-vous-interveni"] ?? "").trim(),
        charte: b.charte !== "false",
        acteur: { nom: `${b.prenom} ${b.nom}`, espace: "intervenant" },
      },
      "Merci, votre candidature est arrivée à la Fondation. Pape Lo vous appelle sous une semaine.",
    );
    try {
      sessionStorage.setItem(CLE_ENVOI, JSON.stringify({ prenom: b.prenom.trim(), nom: b.nom.trim(), civilite: b.civilite ?? "" }));
      sessionStorage.removeItem(CLE);
    } catch {}
  }, [decider]);
  return prenom ? <p className="a-merci-prenom">Merci {prenom}.</p> : null;
}

/**
 * Accueil des premiers pas : personnalisé depuis la candidature envoyée sur ce navigateur
 * (« Bienvenue, Madame Sow »), sinon une formule neutre et chaleureuse.
 */
export function BienvenueTisseur() {
  const [nom, setNom] = useState<string | null>(null);
  useEffect(() => {
    try {
      const e = JSON.parse(sessionStorage.getItem(CLE_ENVOI) ?? "null") as { prenom: string; nom: string; civilite: string } | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- candidature relue après l'hydratation
      if (e?.nom) setNom(e.civilite === "Madame" || e.civilite === "Monsieur" ? `${e.civilite} ${e.nom}` : `${e.prenom} ${e.nom}`);
    } catch {}
  }, []);
  return <>{nom ? `Bienvenue, ${nom}. Merci pour votre engagement.` : "Bienvenue parmi les tisseurs de destins. Merci pour votre engagement."}</>;
}
