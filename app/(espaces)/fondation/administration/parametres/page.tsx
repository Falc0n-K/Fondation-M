import type { Metadata } from "next";
import Link from "next/link";
import { BandeauLecture, Onglets } from "@/components/onglets";
import { ParametresPlateforme } from "@/components/fondation/administration";
import { MENTION_PROJET, documentsConformite } from "@/lib/documents";

export const metadata: Metadata = { title: "Administration, paramètres" };

// Maquette de référence : design/screens/fondation__AdminParametres.jpg
export default function AdminParametres() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les coulisses de la plateforme</p>
          <h1 className="m-h1">Administration</h1>
          <p className="m-sous">Les règles qui font tourner la plateforme. Chaque modification est tracée dans le journal.</p>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <BandeauLecture entree="reglages" />
      <ParametresPlateforme />
      <section className="ad-sec" aria-labelledby="documents-conformite">
        <h2 id="documents-conformite">Documents de conformité</h2>
        <p className="m-aide">{MENTION_PROJET}.</p>
        {documentsConformite.map((d) => (
          <div key={d.fichier} className="ad-row">
            <span>
              <b>{d.titre}</b>
              <br />
              <small style={{ color: "var(--ink2)" }}>{d.lien ? d.pour : `${d.pour}, dans le dépôt : ${d.fichier}`}</small>
            </span>
            {d.lien ? (
              <Link href={d.lien} className="m-btn m-btn--petit" aria-label={`Ouvrir le document : ${d.titre}`}>
                Ouvrir le document
              </Link>
            ) : (
              <b>Interne</b>
            )}
          </div>
        ))}
      </section>
    </>
  );
}
