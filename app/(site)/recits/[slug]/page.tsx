import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Partager } from "@/components/partager";
import { CarteRecit } from "@/components/site/carte-recit";
import { BandeAppel } from "@/components/site/bande-appel";
import { JsonLd, filAriane } from "@/components/site/json-ld";
import { FondHero } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";
import { autresRecits, dateRecit, lecture, recit, recits } from "@/lib/site/recits";
import { SITE_URL, urlAbsolue } from "@/lib/site/url";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => recits().map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = recit((await params).slug);
  if (!r) return {};
  const meta = metaSite({ titre: r.titre, description: r.chapo, chemin: `/recits/${r.slug}` });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: r.date, section: r.categorie } };
}

// Maquette de référence : design/screens/site__SiteArticle.jpg
export default async function SiteRecit({ params }: Props) {
  const r = recit((await params).slug);
  if (!r) notFound();
  const fond = r.photo?.src.startsWith("/images/photos/") ? r.photo : { src: "/images/photos/mer3.jpg", position: "center 60%" };
  return (
    <>
      <JsonLd
        donnees={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: r.titre,
            description: r.chapo,
            datePublished: r.date,
            inLanguage: "fr-SN",
            articleSection: r.categorie,
            image: r.photo ? urlAbsolue(r.photo.src) : undefined,
            mainEntityOfPage: urlAbsolue(`/recits/${r.slug}`),
            author: { "@id": `${SITE_URL}/#organisation` },
            publisher: { "@id": `${SITE_URL}/#organisation` },
          },
          filAriane([
            ["Récits", "/recits"],
            [r.titre, `/recits/${r.slug}`],
          ]),
        ]}
      />
      <section className="s-hero s-hero--recit">
        <FondHero src={fond.src} position={fond.position} />
        <div className="s-hero-body">
          <div className="s-wrap">
            <nav aria-label="Fil d'Ariane" className="s-ariane">
              <Link href="/recits">Récits et actualités</Link>
            </nav>
            <p className="s-eyebrow">
              {r.categorie} · <time dateTime={r.date}>{dateRecit(r.date)}</time> · Lecture : {lecture(r)} min
            </p>
            <h1 className="s-h1">{r.titre}</h1>
            <p className="s-lead">{r.chapo}</p>
          </div>
        </div>
      </section>
      <section className="s-sec s-white">
        <div className="s-wrap">
          <article className="s-prose">
            {r.corps.map((b, i) =>
              b.type === "h2" ? <h2 key={i}>{b.texte}</h2> : b.type === "citation" ? <blockquote key={i}>{b.texte}</blockquote> : <p key={i}>{b.texte}</p>,
            )}
          </article>
          <div className="s-partage">
            <b>Partager</b>
            <Partager titre={r.titre} />
          </div>
        </div>
      </section>
      <section className="s-sec">
        <div className="s-wrap s-stack" style={{ gap: 32 }}>
          <div className="s-stack" style={{ gap: "12px" }}>
            <p className="s-eyebrow">À lire aussi</p>
            <h2 className="s-h2">D&apos;autres fils, d&apos;autres histoires</h2>
          </div>
          <div className="s-grid3">
            {autresRecits(r.slug).map((x) => (
              <CarteRecit key={x.slug} r={x} />
            ))}
          </div>
          <BandeAppel />
        </div>
      </section>
    </>
  );
}
