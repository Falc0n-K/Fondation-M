import type { Metadata } from "next";
import Link from "next/link";
import { MENTION_PROJET, documents } from "@/lib/documents";

export const metadata: Metadata = { title: "Documents de conformité" };

// Pas de maquette : sommaire des documents imprimables du volet protection des mineurs.
export default function SommaireDocuments() {
  return (
    <div className="doc">
      <article className="doc-feuille">
        <p className="doc-projet" role="note">
          {MENTION_PROJET}
        </p>
        <header className="doc-tete">
          <p className="doc-marque">Fondation M · Les tisseurs de destins</p>
          <h1>Documents de conformité</h1>
          <p className="doc-chapo">
            Les documents qui protègent les jeunes, les établissements et les tisseurs. Ouvrez-les pour les lire ou les imprimer.
          </p>
        </header>
        <ul className="doc-sommaire">
          {documents.map((d) => (
            <li key={d.slug}>
              <Link href={`/documents/${d.slug}`}>{d.titre}</Link>
              <span>{d.pour}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
