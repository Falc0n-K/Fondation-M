import Link from "next/link";
import { Icon } from "./icons";
import { Sidebar } from "./sidebar";
import { menus } from "@/lib/navigation";
import type { Espace, Utilisateur } from "@/lib/types";

type Props = {
  espace: Espace;
  utilisateur: Utilisateur;
  notifications: number;
  children: React.ReactNode;
};

export function AppShell({ espace, utilisateur, notifications, children }: Props) {
  const accueil = `/${espace}`;
  return (
    <div className="m">
      <Sidebar accueil={accueil} liens={menus[espace]} utilisateur={utilisateur} />
      <main className="m-main">
        <div className="m-topbar">
          <Link href={`${accueil}/assistant`} className="m-ask">
            <Icon name="assistant" size={16} />
            <span>Une question ? Demandez à l&apos;assistant</span>
            <kbd>Ctrl K</kbd>
          </Link>
          <Link
            href={`${accueil}/notifications`}
            className="m-bell"
            aria-label={`Notifications, ${notifications} non lues`}
          >
            <Icon name="cloche" size={20} />
            {notifications > 0 ? <i>{notifications}</i> : null}
          </Link>
        </div>
        {children}
      </main>
    </div>
  );
}
