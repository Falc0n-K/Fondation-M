"use client";

import { EcranErreur, type PropsErreur } from "@/components/etats";

export default function Erreur(props: PropsErreur) {
  return <EcranErreur {...props} accueil="/universite" libelleAccueil="Revenir à l'accueil de l'université" />;
}
