import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { SiteEntete, SitePied } from "@/components/site";

export const metadata: Metadata = { title: "Site : récits et actualités" };

// Maquette de référence : design/screens/site__SiteActualites.jpg
export default async function SiteActualites() {
  const d = await getEcran("SiteActualites");
  return (
    <>
      <section
        className="s-hero"
        style={{ backgroundImage: "url(/images/photos/mer1.jpg)", backgroundPosition: "center 55%" }}
      >
        <SiteEntete />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Récits et actualités</p>
            <h1 className="s-h1">Des rencontres qui comptent.</h1>
            <p className="s-lead">
              Les histoires des jeunes, des tisseurs de destin et des universités qui font vivre le programme.
            </p>
            <div className="s-btns">
              {d.chips.map((x, i) => (
                <a key={i} href="#" className="s-chip" aria-current={x.courant}>
                  {x.chip}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="s-sec " style={{}}>
        <div className="s-wrap">
          <article className="s-news" style={{ flexDirection: "row", minHeight: "0" }}>
            <img
              src="/images/photos/mer2.jpg"
              alt="Un intervenant face à des étudiants au bord de la mer"
              style={{ width: "50%", height: "340px", objectPosition: "center 60%" }}
            />
            <div style={{ justifyContent: "center", gap: "14px", padding: "40px", flex: "1" }}>
              <span className="s-cat">À la une · Récit</span>
              <h2 className="s-h2" style={{ fontSize: "34px", lineHeight: "38px" }}>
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
          <div className="s-grid3">
            {d.newss.map((x, i) => (
              <article key={i} className="s-news">
                <img src={x.photo} alt={x.alt} style={x.styleImg} />
                <div>
                  <span className="s-cat">{x.cat}</span>
                  <h3 className="s-h3">
                    <Link href="/recits/article">{x.lien}</Link>
                  </h3>
                  <span className="s-date">{x.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="s-sec s-white" style={{}}>
        <div className="s-wrap">
          <div className="s-grid3">
            {d.newss2.map((x, i) => (
              <article key={i} className="s-news">
                <label className="ph" aria-label={x.libelle} style={{ height: "220px", borderRadius: "0px" }}>
                  <img alt={x.alt} />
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
                    {x.lab}
                    <br />
                    <small>Cliquer pour ajouter votre photo</small>
                  </span>
                  <input type="file" accept="image/*" style={{ display: "none" }} />
                </label>
                <div>
                  <span className="s-cat">{x.cat}</span>
                  <h3 className="s-h3">
                    <Link href="/recits/article">{x.lien}</Link>
                  </h3>
                  <span className="s-date">{x.date}</span>
                </div>
              </article>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
            {d.chips2.map((x, i) => (
              <a key={i} href="#" className="s-chip s-chip--d" aria-current={x.courant}>
                {x.chip}
              </a>
            ))}
          </div>
          <p className="s-note">Titres d'exemple, à remplacer par de vrais contenus.</p>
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
