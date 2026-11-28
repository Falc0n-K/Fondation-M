import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { SiteEntete, SitePied } from "@/components/site";
import { FiltreRecits, ListeRecits } from "@/components/recits";
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";

export const metadata: Metadata = metaSite({
  titre: "Récits et actualités",
  description:
    "Les histoires des jeunes, des tisseurs de destin et des établissements qui font vivre le programme.",
  chemin: "/recits",
});

// Maquette de référence : design/screens/site__SiteActualites.jpg
export default async function SiteActualites() {
  const d = await getEcran("SiteActualites");
  return (
    <>
      <section className="s-hero">
        <FondHero src="/images/photos/mer1.jpg" position="center 55%" />
        <SiteEntete />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Récits et actualités</p>
            <h1 className="s-h1">Des rencontres qui comptent.</h1>
            <p className="s-lead">
              Les histoires des jeunes, des tisseurs de destin et des universités qui font vivre le programme.
            </p>
            <FiltreRecits />
          </div>
        </div>
      </section>
      <section className="s-sec " style={{}}>
        <div className="s-wrap">
          <article className="s-news s-une">
            <Photo
              sizes={TAILLES.moitie}
              src="/images/photos/mer2.jpg"
              alt="Un intervenant face à des étudiants au bord de la mer"
              style={{ objectPosition: "center 60%" }}
            />
            <div>
              <span className="s-cat">À la une · Récit</span>
              <h2 className="s-h2">
                <Link href="/recits/article">Au bord de la mer, une classe pas comme les autres</Link>
              </h2>
              <p className="s-p">
                Un tableau, des chaises, l'océan pour horizon. Récit d'une rencontre où des étudiants ont osé
                poser les questions qui comptent vraiment.
              </p>
              <span className="s-date">12 novembre 2026</span>
              <Link className="s-more" href="/recits/article">
                Lire le récit
              </Link>
            </div>
          </article>
          <ListeRecits groupe="principal" photos={d.newss} />
        </div>
      </section>
      <section className="s-sec s-white" style={{}}>
        <div className="s-wrap">
          <ListeRecits groupe="appels" sansPhoto={d.newss2} />

          <div className="s-band">
            <div className="s-stack" style={{ gap: "12px" }}>
              <h2 className="s-h2" style={{ fontSize: "38px", lineHeight: "42px" }}>
                Vous aussi, vous avez un fil à transmettre
              </h2>
              <p className="s-lead">
                Rejoignez les tisseurs de destin et partagez votre parcours avec des étudiants.
              </p>
            </div>
            <div className="s-btns">
              <Link href="/devenir-tisseur" className="s-btn s-btn--a">
                Devenir tisseur de destin
              </Link>
            </div>
          </div>
        </div>
      </section>
      <SitePied />
    </>
  );
}
