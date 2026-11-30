"use client";

import Link from "next/link";
import { Icon } from "./icons";
import { Sidebar } from "./sidebar";
import { PastilleDemo } from "./demo";
import { BarreBas } from "./barre-bas";
import { assistant, notificationsPage } from "@/lib/navigation";
import { useMonde } from "@/lib/demo/etat";
import { useEtablissement } from "@/lib/demo/etablissement";
import { nonLues } from "@/lib/moteur";
import type { Espace, Utilisateur } from "@/lib/types";

type Props = { espace: Espace; utilisateur: Utilisateur; beta: boolean; children: React.ReactNode };

export function AppShell({ espace, utilisateur, beta, children }: Props) {
  const m = useMonde();
  const pageAssistant = assistant[espace];
  const pageNotifs = notificationsPage[espace];
  const { id: etabId } = useEtablissement();
  const n = espace === "bailleur" || espace === "entreprise" ? 0 : nonLues(m, espace, etabId);
  return (
    <div className="m">
      <a href="#contenu" className="m-evitement">
        Aller au contenu
      </a>
      <Sidebar espace={espace} utilisateur={utilisateur} beta={beta} />
      <main className="m-main" id="contenu" tabIndex={-1}>
        <div className="m-topbar">
          {pageAssistant ? (
            <Link href={pageAssistant} className="m-ask">
              <Icon name="assistant" size={16} />
              <span>Une question ? Demandez à l&apos;assistant</span>
              <kbd>Ctrl K</kbd>
            </Link>
          ) : null}
          <PastilleDemo />
          {pageNotifs ? (
            <Link href={pageNotifs} className="m-bell" aria-label={`Notifications, ${n} non lues`}>
              <Icon name="cloche" size={20} />
              {n > 0 ? <i aria-hidden="true">{n}</i> : null}
            </Link>
          ) : null}
        </div>
        {children}
      </main>
      <BarreBas espace={espace} utilisateur={utilisateur} beta={beta} />
    </div>
  );
}
