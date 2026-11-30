"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { Sidebar, usePersonne } from "./sidebar";
import { Chatbot } from "./assistant/chatbot";
import { ClocheNotifications } from "./notifications-panneau";
import { PastilleDemo } from "./demo";
import { BarreBas } from "./barre-bas";
import { notificationsPage } from "@/lib/navigation";
import type { Espace, Utilisateur } from "@/lib/types";

type Props = { espace: Espace; utilisateur: Utilisateur; beta: boolean; children: React.ReactNode };

export function AppShell({ espace, utilisateur, beta, children }: Props) {
  const pageNotifs = notificationsPage[espace];
  const personne = usePersonne(espace, utilisateur);
  const [assistant, setAssistant] = useState(false);
  const declencheur = useRef<HTMLButtonElement>(null);

  // Ctrl K (Cmd K sur Mac) ouvre ou ferme l'assistant depuis n'importe quelle page de l'espace.
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAssistant((v) => !v);
      }
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, []);

  const fermerAssistant = () => {
    setAssistant(false);
    declencheur.current?.focus();
  };

  return (
    <div className="m">
      <a href="#contenu" className="m-evitement">
        Aller au contenu
      </a>
      <Sidebar espace={espace} utilisateur={utilisateur} beta={beta} />
      <main className="m-main" id="contenu" tabIndex={-1}>
        <div className="m-topbar">
          <button
            ref={declencheur}
            type="button"
            className="m-ask"
            aria-expanded={assistant}
            aria-haspopup="dialog"
            onClick={() => setAssistant((v) => !v)}
          >
            <Icon name="assistant" size={16} />
            <span>Une question ? Demandez à l&apos;assistant</span>
            <kbd>Ctrl K</kbd>
          </button>
          <PastilleDemo />
          {pageNotifs && espace !== "bailleur" && espace !== "entreprise" ? <ClocheNotifications espace={espace} historique={pageNotifs} /> : null}
        </div>
        {children}
      </main>
      <Chatbot espace={espace} prenom={personne.prenom} ouvert={assistant} fermer={fermerAssistant} />
      <BarreBas espace={espace} utilisateur={utilisateur} beta={beta} />
    </div>
  );
}
