import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CarteRecit } from "@/components/site/carte-recit";
import { ListeRecits } from "@/components/site/liste-recits";
import { BandeAppel } from "@/components/site/bande-appel";
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";
import { dateRecit, recits } from "@/lib/site/recits";
import { JsonLd, filAriane } from "@/components/site/json-ld";

export const metadata: Metadata = metaSite({
  titre: "Récits et actualités",
  description:
    "Les histoires des jeunes, des tisseurs de destins et des établissements qui font vivre le programme.",
  chemin: "/recits",
});

// Maquette de référence : design/screens/site__SiteActualites.jpg
export default function SiteActualites() {
  const [une, ...suite] = recits();
  return (
    <>
      <JsonLd donnees={filAriane([["Récits et actualités", "/recits"]])} />
      <section className="s-hero">
        <FondHero src="/images/photos/mer1.jpg" position="center 55%" />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Récits et actualités</p>
            <h1 className="s-h1">Des rencontres qui comptent.</h1>
            <p className="s-lead">
              Les histoires des jeunes, des tisseurs de destins et des établissements qui font vivre le programme.
            </p>
          </div>
        </div>
      </section>
      <section className="s-sec">
        <div className="s-wrap s-stack" style={{ gap: 40 }}>
          <article className="s-news s-une">
            {une.photo && (
              <Photo sizes={TAILLES.moitie} src={une.photo.src} alt={une.photo.alt} style={{ objectPosition: une.photo.position }} />
            )}
            <div>
              <span className="s-cat">À la une · {une.categorie}</span>
              <h2 className="s-h2">
                <Link href={`/recits/${une.slug}`}>{une.titre}</Link>
              </h2>
              <p className="s-p">{une.chapo}</p>
              <time className="s-date" dateTime={une.date}>
                {dateRecit(une.date)}
              </time>
              <Link className="s-more" href={`/recits/${une.slug}`} aria-label={`Lire le récit : ${une.titre}`}>
                Lire le récit
              </Link>
            </div>
          </article>
          <Suspense
            fallback={
              <div className="s-grid3">
                {suite.map((r) => (
                  <CarteRecit key={r.slug} r={r} niveau="h2" />
                ))}
              </div>
            }
          >
            <ListeRecits recits={suite} />
          </Suspense>
        </div>
      </section>
      <section className="s-sec s-white">
        <div className="s-wrap">
          <BandeAppel />
        </div>
      </section>
    </>
  );
}
