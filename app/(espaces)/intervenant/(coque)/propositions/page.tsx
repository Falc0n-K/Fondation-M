import type { Metadata } from "next";
import { Suspense } from "react";
import { Propositions } from "@/components/intervenant/propositions";

export const metadata: Metadata = { title: "Propositions" };

// Maquette de référence : design/screens/intervenant__IntProposition.jpg
export default function IntProposition() {
  return (
    <Suspense>
      <Propositions />
    </Suspense>
  );
}
