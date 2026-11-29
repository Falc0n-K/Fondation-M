import type { Metadata } from "next";
import { FondHero } from "@/components/photo";
import { Coordonnees } from "@/components/site/blocs";
import { FormulaireContact } from "@/components/site/formulaire-contact";
import { metaSite } from "@/lib/site-meta";
import { JsonLd, filAriane } from "@/components/site/json-ld";

export const metadata: Metadata = metaSite({
  titre: "Contact",
  description:
    "Université, professionnel, entreprise ou partenaire : écrivez à la Fondation M, elle vous répond sous 48 à 72 h.",
  chemin: "/contact",
});

// Maquettes de référence : design/screens/site__SiteContactMobile.jpg (mobile, même structure responsive) et design/screens/site__SiteContact.jpg
export default async function SiteContact() {
  return (
    <>
      <JsonLd donnees={filAriane([["Contact", "/contact"]])} />
      <div>
        <section className="s-hero">
          <FondHero src="/images/photos/stlouis.jpg" position="center 40%" />
          <div className="s-hero-body">
            <div className="s-wrap">
              <p className="s-eyebrow">Contact</p>
              <h1 className="s-h1">Parlons de votre projet.</h1>
              <p className="s-lead">
                Université, professionnel, entreprise ou partenaire : il y a toujours quelqu'un pour vous
                répondre.
              </p>
            </div>
          </div>
        </section>
        <section className="s-sec">
          <div className="s-wrap">
            <div className="s-split" style={{ alignItems: "start" }}>
              <div className="s-stack">
                <p className="s-eyebrow">Contact</p>
                <h2 className="s-h2">Écrivons la suite ensemble</h2>
                <p className="s-p">
                  Une université à inscrire, un parcours à partager, un soutien à proposer ? La Fondation vous
                  répond sous 48 à 72 h.
                </p>
                <Coordonnees />
              </div>
              <FormulaireContact />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
