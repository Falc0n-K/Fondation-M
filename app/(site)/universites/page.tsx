import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { SiteEntete, SitePied } from "@/components/site";
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";

export const metadata: Metadata = metaSite({
  titre: "Universités",
  description:
    "Ouvrez vos amphis à des parcours réels : la Fondation M amène à vos étudiants des professionnels validés, de la demande au bilan.",
  chemin: "/universites",
});

// Maquette de référence : design/screens/site__SiteUniversites.jpg
export default async function SiteUniversites() {
  const d = await getEcran("SiteUniversites");
  return (
    <>
      <section className="s-hero">
        <FondHero src="/images/photos/foule1.jpg" position="center 40%" />
        <SiteEntete />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Pour les universités</p>
            <h1 className="s-h1">Ouvrez vos amphis à des parcours réels.</h1>
            <p className="s-lead">
              Vos étudiants ont des questions que les cours ne couvrent pas. Les tisseurs de destin leur
              amènent des professionnels qui y répondent avec leur propre histoire.
            </p>
            <div className="s-btns">
              <Link href="/inscription/universite" className="s-btn s-btn--a">
                Inscrire mon université
              </Link>
              <Link href="/contact" className="s-btn s-btn--w">
                Parler à la Fondation
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="s-sec " style={{}}>
        <div className="s-wrap">
          <div
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "32px" }}
          >
            <div className="s-stack" style={{ gap: "12px" }}>
              <p className="s-eyebrow">Ce que vous offrez à vos étudiants</p>
              <h2 className="s-h2">Des rencontres qui donnent du sens aux études</h2>
            </div>
          </div>
          <div className="s-grid3">
            {d.cards.map((x, i) => (
              <article key={i} className="s-card">
                <h3 className="s-h3">{x.h3}</h3>
                <p className="s-p">{x.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="s-sec s-white" style={{}}>
        <div className="s-wrap">
          <div className="s-split s-split--photo">
            <Photo
              className="s-img"
              sizes={TAILLES.colonne}
              src="/images/photos/foule2.jpg"
              alt="Des centaines d'étudiants réunis lors d'une cérémonie"
              style={{ height: "620px", objectPosition: "center 45%", borderRadius: "24px" }}
            />{" "}
            <div className="s-stack">
              <p className="s-eyebrow">Le déroulé</p>
              <h2 className="s-h2">De la demande au bilan, en quatre étapes</h2>
              <div>
                {d.threads.map((x, i) => (
                  <div key={i} className="s-thread">
                    <b>{x.titre}</b>
                    <div>
                      <h3>{x.titre2}</h3>
                      <p>{x.texte}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="s-sec s-terra" style={{}}>
        <div className="s-wrap">
          <div className="s-split">
            <div className="s-stack" style={{ gap: "24px" }}>
              <blockquote className="s-quote">
                « Ce jour-là, nos étudiants ont découvert des métiers qu'aucun cours ne leur avait montrés.
                Certains en parlent encore. »
              </blockquote>
              <div className="s-who">
                <span className="m-av m-av--t ">R</span>
                <span>
                  <b>Moussa Sarr</b>
                  <small>Université partenaire du pilote</small>
                </span>
              </div>
              
            </div>
            <div className="s-stack" style={{ alignItems: "flex-start" }}>
              <h2 className="s-h2" style={{ fontSize: "34px", lineHeight: "40px" }}>
                Votre université peut rejoindre le programme dès cette année.
              </h2>
              <Link href="/inscription/universite" className="s-btn s-btn--w">
                Inscrire mon université
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="s-sec " style={{}}>
        <div className="s-wrap">
          <div className="s-split" style={{ alignItems: "flex-start" }}>
            <div className="s-stack">
              <p className="s-eyebrow">Avant de vous lancer</p>
              <h2 className="s-h2">Questions fréquentes</h2>
              <Link className="s-more" href="/questions">
                Toutes les questions
              </Link>
            </div>
            <div className="s-faq">
              {d.detailss.map((x, i) => (
                <details key={i} open={x.open}>
                  <summary>{x.summary}</summary>
                  <p>{x.texte}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SitePied />
    </>
  );
}
