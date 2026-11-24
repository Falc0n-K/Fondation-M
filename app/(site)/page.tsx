import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { SiteEntete, SitePied } from "@/components/site";

export const metadata: Metadata = { title: "Site : accueil" };

// Maquettes de référence : design/screens/site__SiteAccueilMobile.jpg (mobile) et design/screens/site__SiteAccueil.jpg
export default async function SiteAccueil() {
  const d = await getEcran("SiteAccueil");
  const m = await getEcran("SiteAccueilMobile");
  return (
    <>
      <div className="s-vue-desk">
        <section
          className="s-hero"
          style={{ backgroundImage: "url(/images/photos/mer3.jpg)", backgroundPosition: "center 70%" }}
        >
          <SiteEntete />
          <div className="s-hero-body">
            <div className="s-wrap">
              <p className="s-eyebrow">Les tisseurs de destin</p>
              <h1 className="s-h1">Aucun destin ne se tisse seul.</h1>
              <p className="s-lead">
                Nous relions des jeunes qui cherchent leur voie à des professionnels prêts à partager leur
                parcours. Parfois, une seule rencontre suffit à tout changer.
              </p>
              <div className="s-btns">
                <Link href="/devenir-tisseur" className="s-btn s-btn--a">
                  Devenir tisseur de destin
                </Link>
                <Link href="/universites" className="s-btn s-btn--w">
                  Inscrire mon université
                </Link>
              </div>
            </div>
          </div>
          <div className="s-cookie">
            <div className="s-wrap">
              <div role="dialog" aria-label="Cookies">
                <p>
                  <b>Vos données, votre choix.</b> Nous utilisons uniquement les cookies nécessaires au site
                  et une mesure d'audience anonyme si vous l'acceptez.
                </p>
                <a href="#" className="s-btn s-btn--sm">
                  Refuser
                </a>
                <a href="#" className="s-btn s-btn--i s-btn--sm">
                  Accepter
                </a>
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
        <section className="s-sec " style={{}}>
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <img
                className="s-img"
                src="/images/photos/mer1.jpg"
                alt="Un intervenant explique son métier à un groupe d'étudiants, face à la mer"
                style={{ height: "620px", objectPosition: "center 55%", borderRadius: "24px" }}
              />{" "}
              <div className="s-stack">
                <p className="s-eyebrow">Le programme</p>
                <h2 className="s-h2">Les tisseurs de destin</h2>
                <p className="s-p">
                  Comme un pagne tissé à la main, un parcours se construit fil après fil. Le programme réunit
                  trois fils que l'école seule ne peut pas toujours offrir.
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
        <section className="s-sec s-terra" style={{}}>
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <img
                className="s-img"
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
                    <b>[Prénom], 22 ans</b>
                    <small>Étudiante en master, promotion 2026</small>
                  </span>
                </div>{" "}
                <Link href="/recits/article" className="s-btn s-btn--w" style={{ alignSelf: "flex-start" }}>
                  Lire son histoire
                </Link>{" "}
                <p className="s-note">
                  Témoignage d'exemple, à remplacer par un vrai récit recueilli avec accord.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec s-dark" style={{}}>
          <div className="s-wrap">
            <div className="s-split" style={{ gridTemplateColumns: "1fr 1.1fr" }}>
              <div className="s-stack">
                <p className="s-eyebrow">Pilote 2026</p>
                <h2 className="s-h2">Fil après fil, les premiers résultats</h2>
                <p className="s-p">
                  Derrière chaque chiffre, il y a un visage, une question posée, une porte entrouverte.
                </p>
                <p className="s-note">Chiffres d'exemple, à remplacer par les données réelles du pilote.</p>
              </div>
              <div className="s-stats">
                {d.stats.map((x, i) => (
                  <div key={i} className="s-stat">
                    <b>{x.titre}</b>
                    <span>{x.texte}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec s-white" style={{}}>
          <div className="s-wrap">
            <div className="s-split s-split--photo">
              <img
                className="s-img"
                src="/images/photos/diaw.jpg"
                alt="Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M"
                style={{ height: "620px", objectPosition: "center 30%", borderRadius: "24px" }}
              />{" "}
              <div className="s-stack" style={{ gap: "24px" }}>
                <p className="s-eyebrow">Le fondateur</p>
                <blockquote className="s-quote" style={{ fontSize: "30px", lineHeight: "40px" }}>
                  « Éduquer, ce n'est pas seulement transmettre un savoir. C'est aider chaque jeune à trouver
                  la place qui lui revient, et lui montrer qu'il n'est pas seul pour y arriver. »
                </blockquote>
                <div>
                  <p className="s-name">Amadou Diaw</p>
                  <p className="s-role">Président fondateur du Groupe ISM et de la Fondation M</p>
                </div>{" "}
                <Link className="s-more" href="/la-fondation">
                  Notre histoire
                </Link>
                <p className="s-note">Proposition de citation, à valider avec M. Diaw.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec " style={{}}>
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
                  <img src={x.photo} alt={x.alt} style={x.styleImg} />
                  <div>
                    <span className="s-cat">{x.cat}</span>
                    <h3 className="s-h3">{x.h3}</h3>
                    <p className="s-p" style={{ fontSize: "16px", lineHeight: "25px" }}>
                      {x.p}
                    </p>
                    <Link href={x.lien ?? "#"} className="s-btn s-btn--a s-btn--sm">
                      {x.btn}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="s-sec s-white" style={{}}>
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
            <p className="s-note">Titres d'exemple, à remplacer par de vrais contenus.</p>
          </div>
        </section>
        <section className="s-sec " style={{}}>
          <div className="s-wrap">
            <div className="s-stack" style={{ gap: "20px" }}>
              <p className="s-eyebrow">Ils tissent avec nous</p>
              <div className="s-logos">
                {d.spans.map((x, i) => (
                  <span key={i}>{x.texte}</span>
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
        <SitePied />
      </div>
      {/* Version mobile : textes courts de la maquette SiteAccueilMobile */}
      <div className="s-vue-mob">
        <section
          className="s-hero"
          style={{ backgroundImage: "url(/images/photos/mer3.jpg)", backgroundPosition: "center 70%" }}
        >
          <SiteEntete />
          <div className="s-hero-body">
            <div className="s-wrap">
              <p className="s-eyebrow">Les tisseurs de destin</p>
              <h1 className="s-h1">Aucun destin ne se tisse seul.</h1>
              <p className="s-lead">
                Nous relions des jeunes qui cherchent leur voie à des professionnels prêts à partager leur
                parcours.
              </p>
              <div className="s-btns">
                <Link href="/devenir-tisseur" className="s-btn s-btn--a">
                  Devenir tisseur de destin
                </Link>
                <Link href="/universites" className="s-btn s-btn--w">
                  Inscrire mon université
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="s-sec s-white" style={{}}>
          <div className="s-wrap">
            {m.eyebrows.map((x, i) => (
              <p key={i} className={x.classe}>
                {x.eyebrow}
              </p>
            ))}
            <Link className="s-more" href="/la-fondation">
              Découvrir la Fondation
            </Link>
          </div>
        </section>
        <section className="s-sec " style={{}}>
          <div className="s-wrap">
            <img
              className="s-img"
              src="/images/photos/mer1.jpg"
              alt="Un intervenant explique son métier à des étudiants"
              style={{ height: "220px", objectPosition: "center 55%", borderRadius: "18px" }}
            />
            <p className="s-eyebrow">Le programme</p>
            <h2 className="s-h2">Les tisseurs de destin</h2>
            <div>
              {m.threads.map((x, i) => (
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
        </section>
        <section className="s-sec s-terra" style={{}}>
          <div className="s-wrap">
            <img
              className="s-img"
              src="/images/photos/etu_coach.jpg"
              alt="Portrait d'une étudiante souriante"
              style={{ height: "300px", objectPosition: "center 30%", borderRadius: "18px" }}
            />
            <blockquote className="s-quote">
              « Une heure avec une cheffe d'entreprise m'a donné le courage de choisir ma propre voie. »
            </blockquote>
            <div className="s-who">
              <span className="m-av  ">A</span>
              <span>
                <b>[Prénom], 22 ans</b>
                <small>Étudiante en master</small>
              </span>
            </div>
            <Link href="/recits/article" className="s-btn s-btn--w">
              Lire son histoire
            </Link>
          </div>
        </section>
        <section className="s-sec s-dark" style={{}}>
          <div className="s-wrap">
            <p className="s-eyebrow">Pilote 2026</p>
            <h2 className="s-h2">Fil après fil, les premiers résultats</h2>
            <div className="s-stats">
              {m.stats.map((x, i) => (
                <div key={i} className="s-stat">
                  <b>{x.titre}</b>
                  <span>{x.texte}</span>
                </div>
              ))}
            </div>
            <p className="s-note">Chiffres d'exemple.</p>
          </div>
        </section>
        <section className="s-sec s-white" style={{}}>
          <div className="s-wrap">
            <img
              className="s-img"
              src="/images/photos/diaw.jpg"
              alt="Amadou Diaw, président fondateur du Groupe ISM et de la Fondation M"
              style={{ height: "330px", objectPosition: "center 25%", borderRadius: "18px" }}
            />
            <p className="s-eyebrow">Le fondateur</p>
            <blockquote className="s-quote" style={{ fontSize: "20px", lineHeight: "28px" }}>
              « Éduquer, ce n'est pas seulement transmettre un savoir. C'est aider chaque jeune à trouver la
              place qui lui revient, et lui montrer qu'il n'est pas seul pour y arriver. »
            </blockquote>
            <div>
              <p className="s-name">Amadou Diaw</p>
              <p className="s-role" style={{ fontSize: "14px" }}>
                Président fondateur du Groupe ISM et de la Fondation M
              </p>
            </div>
          </div>
        </section>
        <section className="s-sec " style={{}}>
          <div className="s-wrap">
            <p className="s-eyebrow">Agir avec nous</p>
            <h2 className="s-h2">Il y a une place pour vous</h2>
            <div className="s-grid3">
              {m.cards.map((x, i) => (
                <article key={i} className="s-card">
                  <span className="s-cat">{x.cat}</span>
                  <h3 className="s-h3">{x.h3}</h3>
                  <Link href={x.lien ?? "#"} className="s-more">
                    {x.more}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="s-sec s-white" style={{}}>
          <div className="s-wrap">
            <p className="s-eyebrow">Récits</p>
            <article className="s-news">
              <img
                src="/images/photos/mer2.jpg"
                alt="Un intervenant face à des étudiants"
                style={{ objectPosition: "center 60%" }}
              />
              <div>
                <span className="s-cat">Récit</span>
                <h3 className="s-h3">
                  <Link href="/recits/article">Au bord de la mer, une classe pas comme les autres</Link>
                </h3>
                <span className="s-date">12 novembre 2026</span>
              </div>
            </article>
            <Link className="s-more" href="/recits">
              Tous les récits
            </Link>
            <div className="s-band">
              <div className="s-stack" style={{ gap: "12px" }}>
                <h2 className="s-h2" style={{ fontSize: "38px", lineHeight: "42px" }}>
                  Le prochain destin commence peut-être avec vous
                </h2>
                <p className="s-lead">Rejoignez celles et ceux qui tissent l'avenir des jeunes.</p>
              </div>
              <div className="s-btns">
                <Link href="/contact" className="s-btn s-btn--a">
                  Rejoindre le programme
                </Link>
              </div>
            </div>
          </div>
        </section>
        <SitePied />
      </div>
    </>
  );
}
