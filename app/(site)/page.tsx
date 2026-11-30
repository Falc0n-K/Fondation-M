import type { Metadata } from "next";
import Link from "next/link";
import { getChiffresPilote, getEcran, getPartenairesSite } from "@/lib/data";
import { nombre } from "@/lib/dates";
import { recits } from "@/lib/site/recits";
import { CarteRecit } from "@/components/site/carte-recit";
import { JsonLd, organisation, siteWeb } from "@/components/site/json-ld";
import { FondHero, Photo, TAILLES } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";

export const metadata: Metadata = metaSite({
  titre: "Fondation M · Les tisseurs de destins",
  description:
    "Des professionnels engagés rencontrent des jeunes du Sénégal pour les aider à choisir leur voie. Parfois, une seule rencontre suffit à tout changer.",
  chemin: "/",
  titreAbsolu: true,
});

// Maquettes de référence : design/screens/site__SiteAccueilMobile.jpg (mobile, même structure responsive) et design/screens/site__SiteAccueil.jpg
export default async function SiteAccueil() {
  const d = await getEcran("SiteAccueil");
  const c = await getChiffresPilote();
  const partenaires = await getPartenairesSite();
  const chiffres = [
    { valeur: nombre(c.jeunes), texte: "jeunes ont rencontré un professionnel" },
    { valeur: String(c.sessions), texte: `sessions dans ${c.etablissements} établissements` },
    { valeur: String(c.tisseurs), texte: "tisseurs de destins engagés" },
    { valeur: `${c.surDix} / 10`, texte: "étudiants satisfaits de leur rencontre" },
  ];
  return (
    <>
      <JsonLd donnees={[organisation(), siteWeb()]} />
      <div>
        <section className="s-hero">
          <FondHero src="/images/photos/mer3.jpg" position="center 70%" />
          <div className="s-hero-body">
            <div className="s-wrap">
              <p className="s-eyebrow">Les tisseurs de destins</p>
              <h1 className="s-h1">Aucun destin ne se tisse seul.</h1>
              <p className="s-lead">
                Nous relions des jeunes qui cherchent leur voie à des professionnels prêts à partager leur
                parcours. Parfois, une seule rencontre suffit à tout changer.
              </p>
              <div className="s-btns">
                <Link href="/devenir-tisseur" className="s-btn s-btn--a">
                  Devenir tisseur de destins
                </Link>
                <Link href="/universites" className="s-btn s-btn--w">
                  Inscrire mon université
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec s-white">
          <div className="s-wrap" style={{ position: "relative" }}>
            <div
              style={{
                maxWidth: "52%",
                display: "flex",
                flexDirection: "column",
                gap: "28px",
                position: "relative",
                zIndex: "1",
              }}
            >
              {d.eyebrows.map((x, i) => (
                <p key={i} className={x.classe}>
                  {x.eyebrow}
                </p>
              ))}{" "}
              <Link className="s-more" href="/la-fondation">
                Découvrir la Fondation
              </Link>
            </div>
          </div>
          <svg
            className="s-weave"
            viewBox="0 0 800 640"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M0 60 C 160 -10, 260 130, 420 60 S 640 -10, 800 60"
              fill="none"
              stroke="#c9400c"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".9"
            />
            <path
              d="M0 155 C 160 85, 260 225, 420 155 S 640 85, 800 155"
              fill="none"
              stroke="#23003f"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".9"
            />
            <path
              d="M0 250 C 160 180, 260 320, 420 250 S 640 180, 800 250"
              fill="none"
              stroke="#fffdb4"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".9"
            />
            <path
              d="M0 345 C 160 275, 260 415, 420 345 S 640 275, 800 345"
              fill="none"
              stroke="#c9400c"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".9"
            />
            <path
              d="M0 440 C 160 370, 260 510, 420 440 S 640 370, 800 440"
              fill="none"
              stroke="#bcacce"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".9"
            />
            <path
              d="M0 535 C 160 465, 260 605, 420 535 S 640 465, 800 535"
              fill="none"
              stroke="#23003f"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".9"
            />
            <path
              d="M60 0 C 10 200, 110 420, 60 640"
              fill="none"
              stroke="#23003f"
              strokeWidth="2"
              opacity=".25"
            />
            <path
              d="M170 0 C 120 200, 220 420, 170 640"
              fill="none"
              stroke="#23003f"
              strokeWidth="2"
              opacity=".25"
            />
            <path
              d="M280 0 C 230 200, 330 420, 280 640"
              fill="none"
              stroke="#23003f"
              strokeWidth="2"
              opacity=".25"
            />
            <path
              d="M390 0 C 340 200, 440 420, 390 640"
              fill="none"
              stroke="#23003f"
              strokeWidth="2"
              opacity=".25"
            />
            <path
              d="M500 0 C 450 200, 550 420, 500 640"
              fill="none"
              stroke="#23003f"
              strokeWidth="2"
              opacity=".25"
            />
            <path
              d="M610 0 C 560 200, 660 420, 610 640"
              fill="none"
              stroke="#23003f"
              strokeWidth="2"
              opacity=".25"
            />
            <path
              d="M720 0 C 670 200, 770 420, 720 640"
              fill="none"
              stroke="#23003f"
              strokeWidth="2"
              opacity=".25"
            />
          </svg>
        </section>
        <section className="s-sec">
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <Photo
                className="s-img"
                sizes={TAILLES.colonne}
                src="/images/photos/mer1.jpg"
                alt="Un intervenant explique son métier à un groupe d'étudiants, face à la mer"
                style={{ height: "620px", objectPosition: "center 55%", borderRadius: "24px" }}
              />{" "}
              <div className="s-stack">
                <p className="s-eyebrow">Un programme de mécénat de compétences</p>
                <h2 className="s-h2">Les tisseurs de destins</h2>
                <p className="s-p">
                  Un pont entre le monde éducatif et le monde économique. Créateurs, entrepreneurs, professionnels
                  rencontrent élèves, étudiants et enseignants pour partager leurs expériences et une vision
                  concrète des métiers. Comme un pagne tissé à la main, un parcours se construit fil après fil.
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
            </div>
          </div>
        </section>
        <section className="s-sec s-terra">
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <Photo
                className="s-img"
                sizes={TAILLES.colonne}
                src="/images/photos/etu_coach.jpg"
                alt="Portrait d'une étudiante souriante en tenue de cérémonie"
                style={{ height: "620px", objectPosition: "center 30%", borderRadius: "24px" }}
              />{" "}
              <div className="s-stack" style={{ gap: "26px" }}>
                <p className="s-eyebrow">Un fil, une histoire</p>
                <blockquote className="s-quote">
                  « Je voulais faire comme tout le monde. Une heure avec une cheffe d'entreprise m'a donné le
                  courage de choisir ma propre voie. »
                </blockquote>
                <div className="s-who">
                  <span className="m-av  ">A</span>
                  <span>
                    <b>Aïssatou, 22 ans</b>
                    <small>Étudiante en master, promotion 2026</small>
                  </span>
                </div>{" "}
                <Link href="/recits/aissatou-choisir-sa-voie" className="s-btn s-btn--w" style={{ alignSelf: "flex-start" }}>
                  Lire son histoire
                </Link>{" "}
                
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec s-dark">
          <div className="s-wrap">
            <div className="s-split" style={{ gridTemplateColumns: "1fr 1.1fr" }}>
              <div className="s-stack">
                <p className="s-eyebrow">Pilote 2026</p>
                <h2 className="s-h2">Fil après fil, les premiers résultats</h2>
                <p className="s-p">
                  Derrière chaque chiffre, il y a un visage, une question posée, une porte entrouverte.
                </p>
                
              </div>
              <div className="s-stats">
                {chiffres.map((x) => (
                  <div key={x.texte} className="s-stat">
                    <b>{x.valeur}</b>
                    <span>{x.texte}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec s-white">
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <Photo
                className="s-img"
                sizes={TAILLES.colonne}
                src="/images/photos/diaw.jpg"
                alt="Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M"
                style={{ height: "620px", objectPosition: "center 30%", borderRadius: "24px" }}
              />{" "}
              <div className="s-stack" style={{ gap: "24px" }}>
                <p className="s-eyebrow">Notre ambition</p>
                <blockquote className="s-quote" style={{ fontSize: "30px", lineHeight: "40px" }}>
                  « Par cette initiative, nous tissons ensemble des liens solides qui façonnent des destins prometteurs pour l'Afrique. »
                </blockquote>
                <div>
                  <p className="s-name">Amadou Diaw</p>
                  <p className="s-role">Président fondateur du Groupe ISM et de la Fondation M</p>
                </div>{" "}
                <Link className="s-more" href="/la-fondation">
                  Notre histoire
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
                <p className="s-eyebrow">Agir avec nous</p>
                <h2 className="s-h2">Il y a une place pour vous dans ce tissage</h2>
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
        <section className="s-sec s-white">
          <div className="s-wrap">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: "16px 32px",
              }}
            >
              <div className="s-stack" style={{ gap: "12px" }}>
                <p className="s-eyebrow">Récits et actualités</p>
                <h2 className="s-h2">Des rencontres qui comptent</h2>
              </div>
              <div>
                <Link className="s-more" href="/recits">
                  Tous les récits
                </Link>
              </div>
            </div>
            <div className="s-grid3">
              {recits()
                .slice(0, 3)
                .map((r) => (
                  <CarteRecit key={r.slug} r={r} />
                ))}
            </div>
            
          </div>
        </section>
        <section className="s-sec">
          <div className="s-wrap">
            <div className="s-stack" style={{ gap: "20px" }}>
              <p className="s-eyebrow">Ils tissent avec nous</p>
              <div className="s-logos">
                {partenaires.map((nom) => (
                  <span key={nom}>{nom}</span>
                ))}
              </div>
            </div>
            <div className="s-band">
              <div className="s-stack" style={{ gap: "12px" }}>
                <h2 className="s-h2" style={{ fontSize: "38px", lineHeight: "42px" }}>
                  Le prochain destin commence peut-être avec vous
                </h2>
                <p className="s-lead">
                  Université, professionnel ou partenaire : rejoignez celles et ceux qui tissent l'avenir des
                  jeunes du Sénégal.
                </p>
              </div>
              <div className="s-btns">
                <Link href="/contact" className="s-btn s-btn--a">
                  Rejoindre le programme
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
