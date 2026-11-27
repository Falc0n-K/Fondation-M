import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageDocument } from "@/components/documents";
import { documentConformite, documents } from "@/lib/documents";

// Pas de maquette : document imprimable du volet protection des mineurs (docs/conformite/).
export const dynamicParams = false;

export function generateStaticParams() {
  return documents.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = documentConformite((await params).slug);
  return { title: doc?.titre ?? "Document" };
}

export default async function PageDocumentConformite({ params }: { params: Promise<{ slug: string }> }) {
  const doc = documentConformite((await params).slug);
  if (!doc) notFound();
  return <PageDocument doc={doc} />;
}
