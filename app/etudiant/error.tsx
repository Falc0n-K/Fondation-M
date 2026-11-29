"use client";

import { EcranErreur, type PropsErreur } from "@/components/etats";

export default function Erreur(props: PropsErreur) {
  return <EcranErreur {...props} accueil="/etudiant/session" libelleAccueil="Revenir à la session" mobile />;
}
