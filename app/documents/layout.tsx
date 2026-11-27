import type { Metadata } from "next";

// Documents imprimables du volet protection des mineurs : jamais indexés.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function LayoutDocuments({ children }: { children: React.ReactNode }) {
  return <main id="contenu">{children}</main>;
}
