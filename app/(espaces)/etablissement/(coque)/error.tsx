"use client";

import { EcranErreur, type PropsErreur } from "@/components/etats";

export default function Erreur(props: PropsErreur) {
  return <EcranErreur {...props} accueil="/etablissement" libelleAccueil="Revenir à l'accueil de votre établissement" />;
}
