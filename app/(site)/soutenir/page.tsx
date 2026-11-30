import type { Metadata } from "next";
import Link from "next/link";
import { getChiffresPilote, getEcran } from "@/lib/data";
import { ApercuPartenaire } from "@/components/site/blocs";
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";
import { JsonLd, filAriane } from "@/components/site/json-ld";

export const metadata: Metadata = metaSite({
  titre: "Soutenir la Fondation",
  description:
    "Financez des sessions, parrainez une promotion ou engagez vos équipes : chaque soutien offre un fil de plus à un destin, avec des résultats visibles.",
  chemin: "/soutenir",
});

// Maquette de référence : design/screens/site__SiteSoutenir.jpg
export default async function SiteSoutenir() {
  const d = await getEcran("SiteSoutenir");
  const c = await getChiffresPilote();
  return (
    <>
      <JsonLd donnees={filAriane([["Soutenir la Fondation", "/soutenir"]])} />
      <section className="s-hero">
        <FondHero src="/images/photos/remise.jpg" position="center 40%" />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Soutenir la Fondation</p>
            <h1 className="s-h1">Offrez un fil de plus à un destin.</h1>
            <p className="s-lead">
              Chaque session financée, c'est une salle entière de jeunes qui repartent avec une idée plus
              claire de leur avenir, et l'envie d'y croire.
            </p>
            <div className="s-btns">
              <Link href="/contact?profil=partenaire" className="s-btn s-btn--a">
                Devenir partenaire
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="s-sec">
        <div className="s-wrap">
          <div
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "32px" }}
          >
            <div className="s-stack" style={{ gap: "12px" }}>
              <p className="s-eyebrow">Trois façons d'agir</p>
              <h2 className="s-h2">Choisissez votre manière de tisser</h2>
            </div>
          </div>
          <div className="s-grid3">
            {d.ways.map((x, i) => (
              <article key={i} className="s-way">
                <Photo src={x.photo} alt={x.alt} style={x.styleImg} sizes={TAILLES.carte} />
                <div>
                  <span className="s-cat">{x.cat}</span>
                  <h3 className="s-h3">{x.h3}</h3>
                  <p className="s-p" style={{ fontSize: "16px", lineHeight: "25px" }}>
                    {x.p}
                  </p>
                  <Link href={x.lien} className="s-btn s-btn--a s-btn--sm">
                    {x.btn}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="s-sec s-dark">
        <div className="s-wrap">
          <div className="s-split">
            <div className="s-stack">
              <p className="s-eyebrow">Transparence</p>
              <h2 className="s-h2">Voyez ce que votre soutien fait naître</h2>
              <p className="s-p">
                Sessions financées, jeunes rencontrés, avis recueillis : tout est visible depuis votre espace
                partenaire, avec des rapports à télécharger. L&apos;espace s&apos;ouvre sur invitation de la Fondation.
              </p>
              <Link href="/connexion" prefetch={false} className="s-btn s-btn--w" style={{ alignSelf: "flex-start" }}>
                Accéder à mon espace
              </Link>
            </div>{" "}
            <ApercuPartenaire c={c} />
          </div>
        </div>
      </section>
      <section className="s-sec s-white">
        <div className="s-wrap">
          <div className="s-split s-split--photo">
            <Photo
              className="s-img"
              sizes={TAILLES.colonne}
              src="/images/photos/remise.jpg"
              alt="Une remise de cadeau lors d'une cérémonie"
              style={{ height: "520px", objectPosition: "center 40%", borderRadius: "24px" }}
            />{" "}
            <div className="s-stack" style={{ gap: "24px" }}>
              <blockquote className="s-quote">
                « Nous voulions un engagement dont on voit les effets. Ici, on voit des visages. »
              </blockquote>
              <div className="s-who">
                <span className="m-av  ">P</span>
                <span>
                  <b>Binta Sall</b>
                  <small>Fonds Teranga, partenaire du programme</small>
                </span>
              </div>
              
              <div className="s-band">
                <div className="s-stack" style={{ gap: "12px" }}>
                  <h2 className="s-h2" style={{ fontSize: "28px", lineHeight: "32px" }}>
                    Parlons de votre engagement
                  </h2>
                  <p className="s-lead">Notre équipe vous répond sous 48 à 72 h.</p>
                </div>
                <div className="s-btns">
                  <Link href="/contact?profil=partenaire" className="s-btn s-btn--a">
                    Nous écrire
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
