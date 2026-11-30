import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";
import { JsonLd, filAriane } from "@/components/site/json-ld";

export const metadata: Metadata = metaSite({
  titre: "Devenir tisseur de destins",
  description:
    "Médecin, juriste, artisane, ingénieur : donnez une heure pour raconter votre parcours à des jeunes qui hésitent encore. La Fondation gère le reste.",
  chemin: "/devenir-tisseur",
});

// Maquettes de référence : design/screens/site__SiteIntervenantMobile.jpg (mobile, même structure responsive) et design/screens/site__SiteIntervenant.jpg
export default async function SiteIntervenant() {
  const d = await getEcran("SiteIntervenant");
  return (
    <>
      <JsonLd donnees={filAriane([["Devenir tisseur de destins", "/devenir-tisseur"]])} />
      <div>
        <section className="s-hero">
          <FondHero src="/images/photos/mer2.jpg" position="center 60%" />
          <div className="s-hero-body">
            <div className="s-wrap">
              <p className="s-eyebrow">Devenir tisseur de destins</p>
              <h1 className="s-h1">Quelqu'un vous a ouvert une porte. À votre tour.</h1>
              <p className="s-lead">
                Médecin, juriste, artisane, ingénieur, entrepreneur : votre parcours, avec ses réussites et
                ses détours, peut éclairer des années de vie d'un jeune qui hésite encore.
              </p>
              <div className="s-btns">
                <Link href="/inscription/intervenant" className="s-btn s-btn--a">
                  Devenir tisseur de destins
                </Link>
                <Link href="/questions" className="s-btn s-btn--w">
                  Lire les questions fréquentes
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec">
          <div className="s-wrap">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "32px",
              }}
            >
              <div className="s-stack" style={{ gap: "12px" }}>
                <p className="s-eyebrow">Ce que vous y trouvez</p>
                <h2 className="s-h2">Donner une heure, recevoir bien plus</h2>
              </div>
            </div>
            <div className="s-grid3">
              {d.cards.map((x, i) => (
                <article key={i} className="s-card">
                  <svg width="32" height="32" viewBox="0 0 22 22" aria-hidden="true">
                    <g stroke={x.stroke} strokeWidth="2.4" strokeLinecap="round">
                      <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
                    </g>
                  </svg>
                  <h3 className="s-h3">{x.h3}</h3>
                  <p className="s-p">{x.p}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="s-sec s-white">
          <div className="s-wrap">
            <div className="s-split s-split--photo-r">
              <div className="s-stack">
                <p className="s-eyebrow">Comment ça se passe</p>
                <h2 className="s-h2">Quatre étapes, et la Fondation gère le reste</h2>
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
              <Photo
                className="s-img"
                sizes={TAILLES.colonne}
                src="/images/photos/mer1.jpg"
                alt="Un intervenant explique son métier devant des étudiants"
                style={{ height: "620px", objectPosition: "center 55%", borderRadius: "24px" }}
              />
            </div>
          </div>
        </section>
        <section className="s-sec s-terra">
          <div className="s-wrap">
            <div className="s-split">
              <div className="s-stack" style={{ gap: "24px" }}>
                <blockquote className="s-quote">
                  « Je suis venue raconter mon métier. Je suis repartie avec vingt questions qui m'ont fait
                  repenser le mien. »
                </blockquote>
                <div className="s-who">
                  <span className="m-av m-av--j ">F</span>
                  <span>
                    <b>Rokhaya Gueye</b>
                    <small>Directrice des ressources humaines, tisseuse depuis 2025</small>
                  </span>
                </div>
                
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
        <section className="s-sec">
          <div className="s-wrap">
            <div className="s-band">
              <div className="s-stack" style={{ gap: "12px" }}>
                <h2 className="s-h2" style={{ fontSize: "38px", lineHeight: "42px" }}>
                  Votre histoire peut en écrire une autre
                </h2>
                <p className="s-lead">
                  La candidature prend dix minutes. La rencontre, elle, peut compter pour toute une vie.
                </p>
              </div>
              <div className="s-btns">
                <Link href="/inscription/intervenant" className="s-btn s-btn--a">
                  Devenir tisseur de destins
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
