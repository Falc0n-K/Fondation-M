"use client";

import { EcranErreur, type PropsErreur } from "@/components/etats";

export default function Erreur(props: PropsErreur) {
  return <EcranErreur {...props} accueil="/fondation" libelleAccueil="Revenir à l'accueil de la Fondation" />;
}
