import type { Metadata } from "next";
import Link from "next/link";
import { CoteA } from "@/components/inscription/cote";
import { EtapeJustificatif } from "@/components/inscription/universite";

export const metadata: Metadata = { title: "Université 3/5 : justificatif" };

const CHARTE = [
  "La Fondation reste l'intermédiaire avec les intervenants.",
  "Vous partagez le lien de session avec les étudiants avant le jour J.",
  "Vous faites émarger les étudiants présents.",
];

// Maquette de référence : design/screens/onboarding__InscUniv3.jpg
// Preuve du rôle : lettre de désignation signée, en PDF, obligatoire pour envoyer l'inscription.
export default function InscUniv3() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/etu_homme.jpg" position="center 30%" sur="Pour les universités" titre="La confiance se tisse dès le premier jour.">
        Un document suffit pour que la Fondation confirme votre rôle au sein de l&apos;université.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Inscription université</span>
          <Link href="/connexion">Enregistrer et finir plus tard</Link>
        </div>
        <EtapeJustificatif charte={CHARTE} />
      </main>
    </div>
  );
}
