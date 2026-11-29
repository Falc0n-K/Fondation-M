import type { Metadata } from "next";
import { Partager } from "@/components/partager";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { SiteEntete, SitePied } from "@/components/site";
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";

export const metadata: Metadata = metaSite({
  titre: "Au bord de la mer, une classe pas comme les autres",
  description:
    "Un tableau blanc, quelques chaises et l'océan pour horizon : récit d'une rencontre où des étudiants ont osé poser les questions qui comptent.",
  chemin: "/recits/article",
});

// Maquette de référence : design/screens/site__SiteArticle.jpg
export default async function SiteArticle() {
  const d = await getEcran("SiteArticle");
  return (
    <>
      <section className="s-hero">
        <FondHero src="/images/photos/mer3.jpg" position="center 60%" />
        <SiteEntete />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Récit · 12 novembre 2026 · Lecture : 4 min</p>
            <h1 className="s-h1">Au bord de la mer, une classe pas comme les autres</h1>
            <p className="s-lead">
              Un tableau blanc, quelques chaises, un banc de bois. Et devant, l'océan. Ce matin-là, la salle
              de classe n'avait pas de murs.
            </p>
            <div className="s-btns">
              <Link href="/recits" className="s-btn s-btn--g">
                Retour aux récits
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="s-sec s-white" style={{}}>
        <div className="s-wrap">
          <div className="s-prose">
            <p>
              Ils étaient une dizaine, en chemise blanche, carnet sur les genoux. Face à eux, un professionnel
              venu raconter son métier. Pas un cours, pas une conférence : une conversation. Le genre de
              conversation que beaucoup d'entre eux n'avaient jamais eue.
            </p>
            <h2>Les questions qu'on n'ose pas poser</h2>
            <p>
              Au début, le silence. Puis une main se lève. « Est-ce que vous avez déjà eu peur de vous tromper
              ? » La réponse vient sans détour : oui, souvent. Il raconte une première orientation ratée, un
              changement de cap, des années de doute avant de trouver sa place. Les regards changent. Ce n'est
              plus un expert qui parle, c'est quelqu'un qui leur ressemble.
            </p>
            <p>
              C'est tout l'esprit des tisseurs de destin. Personne ne vient avec un parcours parfait. Chacun
              apporte un fil : une expérience, un échec surmonté, un conseil qu'il aurait aimé recevoir à
              vingt ans.
            </p>
            <blockquote>
              « Je croyais être la seule à ne pas savoir quoi faire. En fait, lui non plus ne savait pas, à
              mon âge. »
            </blockquote>
            <h2>Repartir avec une prochaine étape</h2>
            {d.ps.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.texte}
              </p>
            ))}
          </div>
          <div className="s-partage">
            <b>Partager</b>
            <Partager titre="Au bord de la mer, une classe pas comme les autres" />
          </div>
        </div>
      </section>
      <section className="s-sec " style={{}}>
        <div className="s-wrap">
          <div
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "32px" }}
          >
            <div className="s-stack" style={{ gap: "12px" }}>
              <p className="s-eyebrow">À lire aussi</p>
              <h2 className="s-h2">D'autres fils, d'autres histoires</h2>
            </div>
          </div>
          <div className="s-grid3">
            {d.newss.map((x, i) => (
              <article key={i} className="s-news">
                <Photo src={x.photo} alt={x.alt} style={x.styleImg} sizes={TAILLES.carte} />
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
