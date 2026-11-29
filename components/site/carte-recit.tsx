import Link from "next/link";
import { Photo, TAILLES } from "@/components/photo";
import { Etoile } from "@/components/icons";
import { dateRecit, type Recit } from "@/lib/site/recit-type";

/** Carte d'un récit (accueil, page Récits, « À lire aussi »). Sans photo, un motif tissé aux couleurs Astre. */
export function CarteRecit({ r, niveau = "h3" }: { r: Recit; niveau?: "h2" | "h3" }) {
  const Titre = niveau;
  return (
    <article className="s-news">
      {r.photo ? (
        <Photo src={r.photo.src} alt={r.photo.alt} style={{ objectPosition: r.photo.position }} sizes={TAILLES.carte} />
      ) : (
        <div className="s-news-motif" aria-hidden="true">
          <Etoile size={40} color="#fffdb4" />
        </div>
      )}
      <div>
        <span className="s-cat">{r.categorie}</span>
        <Titre className="s-h3">
          <Link href={`/recits/${r.slug}`} className="s-news-lien">
            {r.titre}
          </Link>
        </Titre>
        <time className="s-date" dateTime={r.date}>
          {dateRecit(r.date)}
        </time>
      </div>
    </article>
  );
}
