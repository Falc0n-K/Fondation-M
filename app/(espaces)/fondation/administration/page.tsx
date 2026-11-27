import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BandeauLecture, Onglets } from "@/components/onglets";
import { Utilisateurs } from "@/components/fondation/administration";

export const metadata: Metadata = { title: "Administration, utilisateurs" };

// Maquette de référence : design/screens/fondation__AdminUtilisateurs.jpg
export default function AdminUtilisateurs() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les coulisses de la plateforme</p>
          <h1 className="m-h1">Administration</h1>
          <p className="m-sous">
            Les comptes de la plateforme, leur rôle et leur statut. Réservé aux administrateurs de la Fondation.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/etablissements/inviter" className="m-btn m-btn--accent">
            Inviter un établissement
          </Link>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <BandeauLecture entree="reglages" />
      <Suspense>
        <Utilisateurs />
      </Suspense>
    </>
  );
}
