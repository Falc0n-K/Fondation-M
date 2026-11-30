import type { Metadata } from "next";
import Link from "next/link";
import { BandeauLecture, Onglets, SiDroit } from "@/components/onglets";
import { PageParametres } from "@/components/compte";
import { ParametresPlateforme } from "@/components/fondation/administration";
import { MENTION_PROJET, documentsConformite } from "@/lib/documents";

export const metadata: Metadata = { title: "Réglages et paramètres" };

// Maquette de référence : design/screens/fondation__AdminParametres.jpg
// Écart (30 novembre) : les préférences personnelles et les paramètres de la plateforme sont réunis sur un seul écran.
export default function Parametres() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Réglages</p>
          <h1 className="m-h1">Paramètres</h1>
          <p className="m-sous">
            Vos préférences personnelles, puis les règles qui font tourner la
            plateforme. Chaque modification des règles est tracée dans le
            journal.
          </p>
        </div>
      </header>
      <Onglets groupe="reglages" />
      <PageParametres espace="fondation" enTete={false} />
      <SiDroit entree="reglages">
        <h2 className="m-h2" id="plateforme">
          Les règles de la plateforme
        </h2>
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
                <small style={{ color: "var(--ink2)" }}>
                  {d.lien ? d.pour : `${d.pour}, dans le dépôt : ${d.fichier}`}
                </small>
              </span>
              {d.lien ? (
                <Link
                  href={d.lien}
                  className="m-btn m-btn--petit"
                  aria-label={`Ouvrir le document : ${d.titre}`}
                >
                  Ouvrir le document
                </Link>
              ) : (
                <b>Interne</b>
              )}
            </div>
          ))}
        </section>
      </SiDroit>
    </>
  );
}
