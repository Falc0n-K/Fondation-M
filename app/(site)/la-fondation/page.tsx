import type { Metadata } from "next";
import Link from "next/link";
import { getEcran, getMonde } from "@/lib/data";
import type { RoleFondation } from "@/lib/demo/monde";

// Missions de l'équipe, dans l'ordre du métier à tisser (rôles validés le 27 novembre, lib/roles.ts).
const MISSIONS: Record<RoleFondation, string> = {
  fondation_admin: "Direction",
  fondation_coordination: "Coordination du programme",
  fondation_intervenants: "Relation avec les tisseurs",
  fondation_impact: "Impact et partenaires",
};
const ORDRE: RoleFondation[] = ["fondation_admin", "fondation_coordination", "fondation_intervenants", "fondation_impact"];
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";
import { JsonLd, filAriane } from "@/components/site/json-ld";

export const metadata: Metadata = metaSite({
  titre: "La Fondation",
  description:
    "Créée à l'initiative d'Amadou Diaw, la Fondation M relie les jeunes à celles et ceux qui ont déjà fait le chemin, avec le programme Les tisseurs de destins.",
  chemin: "/la-fondation",
});

// Maquettes de référence : design/screens/site__SiteFondationMobile.jpg (mobile, même structure responsive) et design/screens/site__SiteFondation.jpg
export default async function SiteFondation() {
  const d = await getEcran("SiteFondation");
  const equipe = [...(await getMonde()).equipe].sort((a, b) => ORDRE.indexOf(a.role) - ORDRE.indexOf(b.role));
  return (
    <>
      <JsonLd donnees={filAriane([["La Fondation", "/la-fondation"]])} />
      <div>
        <section className="s-hero">
          <FondHero src="/images/photos/foule2.jpg" position="center 45%" />
          <div className="s-hero-body">
            <div className="s-wrap">
              <p className="s-eyebrow">La Fondation M</p>
              <h1 className="s-h1">Nous tissons des destins, fil après fil.</h1>
              <p className="s-lead">
                La Fondation M accompagne les jeunes vers une voie qui leur ressemble, en les reliant à celles
                et ceux qui ont déjà fait le chemin.
              </p>
            </div>
          </div>
        </section>
        <section id="histoire" className="s-sec s-white">
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <Photo
                className="s-img"
                sizes={TAILLES.colonne}
                src="/images/photos/diaw.jpg"
                alt="Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M"
                style={{ height: "640px", objectPosition: "center 30%", borderRadius: "24px" }}
              />{" "}
              <div className="s-stack" style={{ gap: "18px" }}>
                <p className="s-eyebrow">Notre histoire</p>
                <h2 className="s-h2">Une fondation née de l'éducation</h2>
                <p className="s-p">
                  La Fondation M a été créée à l'initiative d'Amadou Diaw, président fondateur du Groupe ISM.
                  Elle prolonge un engagement de toujours envers la jeunesse : avoir un impact concret sur les
                  jeunes, les influencer positivement, les accompagner, leur transmettre des compétences et
                  promouvoir la jeunesse.
                </p>
                <blockquote className="s-quote" style={{ fontSize: "24px", lineHeight: "33px" }}>
                  « Par cette initiative, nous tissons ensemble des liens solides qui façonnent des destins prometteurs pour l'Afrique. »
                </blockquote>
                <div>
                  <p className="s-name" style={{ fontSize: "30px", lineHeight: "34px" }}>
                    Amadou Diaw
                  </p>
                  <p className="s-role">Président fondateur du Groupe ISM et de la Fondation M</p>
                </div>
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
                <p className="s-eyebrow">Ce qui nous guide</p>
                <h2 className="s-h2">Quatre engagements envers chaque jeune</h2>
              </div>
            </div>
            <div className="s-grid4">
              {d.cards.map((x, i) => (
                <article key={i} className="s-card">
                  <svg width="36" height="36" viewBox="0 0 22 22" aria-hidden="true">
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
        <section id="programme" className="s-sec s-terra">
          <div className="s-wrap">
            <div className="s-split s-split--photo-r">
              <div className="s-stack">
                <p className="s-eyebrow">Le programme</p>
                <h2 className="s-h2">Les tisseurs de destins</h2>
                <p className="s-p">
                  Un programme de mécénat de compétences : des rencontres régulières entre acteurs de la société,
                  créateurs, entrepreneurs, élèves, étudiants et enseignants. Elles enrichissent le parcours des
                  jeunes d&apos;une vision concrète des métiers et des compétences attendues, et développent une
                  culture de collaboration qui les prépare à l&apos;avenir. Au Sénégal, le tissage est un art de
                  patience : chaque fil compte, et c&apos;est leur rencontre qui fait la beauté du pagne.
                </p>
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
                src="/images/photos/mer3.jpg"
                alt="Un intervenant face à des étudiants assis au bord de la mer"
                style={{ height: "620px", objectPosition: "center 60%", borderRadius: "24px" }}
              />
            </div>
          </div>
        </section>
        <section className="s-sec s-white">
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <Photo
                className="s-img"
                sizes={TAILLES.colonne}
                src="/images/photos/enfants.jpg"
                alt="Des enfants dans une rue de Saint-Louis"
                style={{ height: "560px", objectPosition: "center", borderRadius: "24px" }}
              />{" "}
              <div className="s-stack">
                <p className="s-eyebrow">Pour tous les âges</p>
                <h2 className="s-h2">De l'amphithéâtre à la cour d'école</h2>
                <p className="s-p">
                  Un destin se prépare tôt. Universités, collèges, écoles primaires : tous les établissements
                  sont concernés. Le programme commence en 2026 avec des universités, des collèges et des lycées du
                  Sénégal, puis s'ouvrira aux plus jeunes avec un accompagnement adapté à chaque âge.
                </p>
                <div>
                  {d.threads2.map((x, i) => (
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
        <section id="equipe" className="s-sec">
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
                <p className="s-eyebrow">L'équipe</p>
                <h2 className="s-h2">Celles et ceux qui tiennent le métier à tisser</h2>
              </div>
            </div>
            <div className="s-grid4">
              {equipe.map((p) => (
                <div key={p.id} className="s-membre">
                  <span className="s-membre-av" aria-hidden="true">
                    {p.prenom[0]}
                    {p.nom[0]}
                  </span>
                  <b>
                    {p.prenom} {p.nom}
                  </b>
                  <span className="s-p">{MISSIONS[p.role]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="s-sec">
          <div className="s-wrap">
            <div className="s-band">
              <div className="s-stack" style={{ gap: "12px" }}>
                <h2 className="s-h2" style={{ fontSize: "38px", lineHeight: "42px" }}>
                  Rejoignez le tissage
                </h2>
                <p className="s-lead">
                  Université, professionnel ou partenaire : il y a un fil qui n'attend que vous.
                </p>
              </div>
              <div className="s-btns">
                <Link href="/contact" className="s-btn s-btn--a">
                  Nous écrire
                </Link>
                <Link href="/soutenir" className="s-btn s-btn--g">
                  Soutenir
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
