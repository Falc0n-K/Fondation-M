import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { SiteEntete, SitePied } from "@/components/site";
import { FondHero } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";

export const metadata: Metadata = metaSite({
  titre: "Questions fréquentes",
  description:
    "Coût, choix de l'intervenant, comptes, anonymat des avis, données : les réponses aux questions sur Les tisseurs de destin.",
  chemin: "/questions",
});

// Maquette de référence : design/screens/site__SiteFaq.jpg
export default async function SiteFaq() {
  const d = await getEcran("SiteFaq");
  return (
    <>
      <section className="s-hero">
        <FondHero src="/images/photos/foule1.jpg" position="center 40%" />
        <SiteEntete />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Aide</p>
            <h1 className="s-h1">Questions fréquentes.</h1>
            <p className="s-lead">
              Tout ce qu'il faut savoir pour rejoindre le programme. Une autre question ? Écrivez-nous.
            </p>
            <div className="s-btns">
              <Link href="/contact" className="s-btn s-btn--w">
                Nous écrire
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="s-sec " style={{}}>
        <div className="s-wrap">
          <div className="s-grid2" style={{ gap: "40px", alignItems: "start" }}>
            {d.stacks.map((x, i) => (
              <div key={i} className="s-stack" style={{ gap: "14px" }}>
                <h2 className="s-h3" style={{ fontSize: "24px" }}>
                  {x.h3}
                </h2>
                <div className="s-faq">
                  <details>
                    <summary>{x.summary}</summary>
                    <p>{x.texte}</p>
                  </details>
                  <details>
                    <summary>{x.summary2}</summary>
                    <p>{x.texte2}</p>
                  </details>
                  <details>
                    <summary>{x.summary3}</summary>
                    <p>{x.texte3}</p>
                  </details>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SitePied />
    </>
  );
}
