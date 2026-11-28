import type { Metadata } from "next";
import Link from "next/link";
import { SiteEntete, SitePied } from "@/components/site";
import { FondHero } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";

export const metadata: Metadata = metaSite({
  titre: "Message envoyé",
  description:
    "Merci de vouloir tisser avec nous : la Fondation M vous répond sous 48 à 72 h.",
  chemin: "/contact/merci",
  indexer: false,
});

// Maquette de référence : design/screens/site__SiteContactMerci.jpg
export default async function SiteContactMerci() {
  return (
    <>
      <section className="s-hero">
        <FondHero src="/images/photos/stlouis.jpg" position="center 40%" />
        <SiteEntete />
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
      <section className="s-sec " style={{}}>
        <div className="s-wrap">
          <div className="s-split" style={{ alignItems: "start" }}>
            <div className="s-stack">
              <p className="s-eyebrow">Contact</p>
              <h2 className="s-h2">Écrivons la suite ensemble</h2>
              <p className="s-p">
                Une université à inscrire, un parcours à partager, un soutien à proposer ? La Fondation vous
                répond sous 48 à 72 h.
              </p>
              <label
                className="ph"
                aria-label="la façade des locaux de la Fondation à Dakar"
                style={{ height: "260px", borderRadius: "22px" }}
              >
                <img alt="la façade des locaux de la Fondation à Dakar" />
                <span className="ph-lab">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 3H6v18h12V7zM14 3v4h4" />
                  </svg>
                  la façade des locaux de la Fondation à Dakar
                  <br />
                  <small>Cliquer pour ajouter votre photo</small>
                </span>
                <input type="file" accept="image/*" style={{ display: "none" }} />
              </label>
              <p className="s-p">
                <b>Adresse</b>
                <br />
                Dakar, Sénégal
              </p>
            </div>
            <div className="s-card" style={{ gap: "20px", padding: "40px" }}>
              <div className="s-ok" role="status">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <div>
                  <b>Message bien reçu</b>
                  <p className="s-p" style={{ fontSize: "15px" }}>
                    Merci de vouloir tisser avec nous. La Fondation vous répond sous 48 à 72 h à l'adresse
                    indiquée.
                  </p>
                </div>
              </div>
              <div className="s-btns">
                <Link href="/" className="s-btn s-btn--a">
                  Retour à l'accueil
                </Link>
                <Link href="/recits" className="s-btn">
                  Lire les récits
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SitePied />
    </>
  );
}
