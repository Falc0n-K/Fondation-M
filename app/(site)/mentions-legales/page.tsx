import type { Metadata } from "next";
import { getEcran } from "@/lib/data";
import { SiteEntete, SitePied } from "@/components/site";
import { FondHero } from "@/components/photo";

export const metadata: Metadata = { title: "Mentions légales et confidentialité" };

// Maquette de référence : design/screens/site__SiteLegal.jpg
const ancre = (t: string) => t.toLowerCase().normalize("NFD").replace(/[^a-z]+/g, "-");

export default async function SiteLegal() {
  const d = await getEcran("SiteLegal");
  return (
    <>
      <section className="s-hero">
        <FondHero src="/images/photos/stlouis.jpg" position="center 40%" />
        <SiteEntete />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Informations légales</p>
            <h1 className="s-h1">Mentions légales et confidentialité.</h1>
            <p className="s-lead">Ce que nous collectons, pourquoi, et vos droits.</p>
          </div>
        </div>
      </section>
      <section className="s-sec s-white" style={{}}>
        <div className="s-wrap">
          <div className="s-split" style={{ gridTemplateColumns: "240px 1fr", alignItems: "start" }}>
            <nav className="s-toc" aria-label="Sommaire">
              {d.liens.map((x, i) => (
                <a key={i} href={`#${ancre(x.lien)}`}>
                  {x.lien}
                </a>
              ))}
            </nav>
            <div className="s-prose" style={{ columns: "1" }}>
              <h2 id={ancre("Mentions légales")}>Mentions légales</h2>
              <p>
                [Dénomination, statut, adresse, responsable de la publication, hébergeur. À fournir par la
                Fondation.]
              </p>
              <h2 id={ancre("Données personnelles")}>Données personnelles</h2>
              <p>[Données collectées, finalités, durées de conservation. À rédiger avec la Fondation.]</p>
              <h2 id={ancre("Anonymat des avis")}>Anonymat des avis</h2>
              <p>
                Les étudiants n'ont pas besoin de compte. Leurs avis sont anonymes et ne sont affichés qu'à
                partir de cinq réponses.
              </p>
              <h2 id={ancre("Cookies")}>Cookies</h2>
              <p>[Cookies nécessaires et mesure d'audience. À préciser.]</p>
              <h2 id={ancre("Vos droits")}>Vos droits</h2>
              <p>[Accès, rectification, suppression : adresse de contact.]</p>
            </div>
          </div>
        </div>
      </section>
      <SitePied />
    </>
  );
}
