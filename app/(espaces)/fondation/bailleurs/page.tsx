import type { Metadata } from "next";
import { Suspense } from "react";
import { BandeauLecture } from "@/components/onglets";
import { Partenaires } from "@/components/beta/partenaires";

export const metadata: Metadata = { title: "Partenaires" };

// Maquette de référence : design/screens/fondation__FondationBailleurs.jpg
export default function FondationBailleurs() {
  return (
    <>
      <BandeauLecture entree="partenaires" />
      <Suspense>
        <Partenaires />
      </Suspense>
    </>
  );
}
