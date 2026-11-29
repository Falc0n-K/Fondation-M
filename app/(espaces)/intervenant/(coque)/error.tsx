"use client";

import { EcranErreur, type PropsErreur } from "@/components/etats";

export default function Erreur(props: PropsErreur) {
  return <EcranErreur {...props} accueil="/intervenant" libelleAccueil="Revenir à mon accueil" />;
}
