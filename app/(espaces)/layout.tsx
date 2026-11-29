import type { Metadata } from "next";

// Les espaces connectés ne doivent jamais être indexés par les moteurs de recherche.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LayoutEspaces({ children }: { children: React.ReactNode }) {
  return children;
}
