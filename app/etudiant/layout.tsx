import type { Metadata } from "next";
import { FournisseursDemo } from "@/components/fournisseurs-demo";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LayoutEtudiant({ children }: { children: React.ReactNode }) {
  return <FournisseursDemo>{children}</FournisseursDemo>;
}
