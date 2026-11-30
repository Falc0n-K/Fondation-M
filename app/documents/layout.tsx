import type { Metadata } from "next";
import { FournisseursDemo } from "@/components/fournisseurs-demo";

// Documents imprimables du volet protection des mineurs : jamais indexés.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LayoutDocuments({ children }: { children: React.ReactNode }) {
  return (
    <FournisseursDemo>
      <main id="contenu">{children}</main>
    </FournisseursDemo>
  );
}
