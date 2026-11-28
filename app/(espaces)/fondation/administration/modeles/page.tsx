import type { Metadata } from "next";
import { Suspense } from "react";
import { Onglets } from "@/components/onglets";
import { ModelesMessages } from "@/components/fondation/modeles";

export const metadata: Metadata = { title: "Modèles de messages" };

// Pas de maquette : les e-mails, SMS et WhatsApp envoyés à chaque étape du parcours.
export default function PageModeles() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Réglages</p>
          <h1 className="m-h1">Les mots qui accompagnent chaque étape</h1>
          <p className="m-sous">
            Les messages automatiques envoyés aux établissements, aux tisseurs et aux partenaires. Chaque texte se relit avec une vraie session avant de partir.
          </p>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <Suspense>
        <ModelesMessages />
      </Suspense>
    </>
  );
}
