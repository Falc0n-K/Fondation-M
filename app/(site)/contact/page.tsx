import type { Metadata } from "next";
import Link from "next/link";
import { SiteEntete, SitePied } from "@/components/site";

export const metadata: Metadata = { title: "Site : contact" };

// Maquettes de référence : design/screens/site__SiteContactMobile.jpg (mobile) et design/screens/site__SiteContact.jpg
export default async function SiteContact() {
  return (
    <>
      <div className="s-vue-desk">
        <section
          className="s-hero"
          style={{ backgroundImage: "url(/images/photos/stlouis.jpg)", backgroundPosition: "center 40%" }}
        >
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
                  [Adresse de la Fondation], Dakar
                </p>
              </div>
              <form
                className="s-card"
                style={{ gap: "18px", padding: "40px" }}
                aria-label="Formulaire de contact"
              >
                <div className="s-field">
                  <label htmlFor="q">Vous êtes</label>
                  <select className="s-in" id="q">
                    <option>Une université</option>
                    <option>Un professionnel</option>
                    <option>Une entreprise</option>
                    <option>Un partenaire financier</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div className="s-grid2" style={{ gap: "16px" }}>
                  <div className="s-field">
                    <label htmlFor="n">Nom</label>
                    <input className="s-in" id="n" />
                  </div>
                  <div className="s-field">
                    <label htmlFor="e">E-mail</label>
                    <input className="s-in" id="e" type="email" />
                  </div>
                </div>
                <div className="s-field">
                  <label htmlFor="m">Message</label>
                  <textarea className="s-in" id="m" />
                </div>
                <Link href="/contact/merci" className="s-btn s-btn--a" style={{ alignSelf: "flex-start" }}>
                  Envoyer le message
                </Link>
                <p className="s-note">Vos données servent uniquement à vous répondre.</p>
              </form>
            </div>
          </div>
        </section>
        <SitePied />
      </div>
      {/* Version mobile : textes courts de la maquette SiteContactMobile */}
      <div className="s-vue-mob">
        <section
          className="s-hero"
          style={{ backgroundImage: "url(/images/photos/stlouis.jpg)", backgroundPosition: "center 40%" }}
        >
          <SiteEntete />
          <div className="s-hero-body">
            <div className="s-wrap">
              <p className="s-eyebrow">Contact</p>
              <h1 className="s-h1">Parlons de votre projet.</h1>
              <p className="s-lead">La Fondation répond sous 48 à 72 h.</p>
            </div>
          </div>
        </section>
        <section className="s-sec s-white" style={{}}>
          <div className="s-wrap">
            <form
              className="s-card"
              style={{ gap: "14px", padding: "22px" }}
              aria-label="Formulaire de contact"
            >
              <div className="s-field">
                <label htmlFor="q-mobile">Vous êtes</label>
                <select className="s-in" id="q-mobile">
                  <option>Une université</option>
                  <option>Un professionnel</option>
                  <option>Une entreprise</option>
                  <option>Un partenaire financier</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="s-stack" style={{ gap: "14px" }}>
                <div className="s-field">
                  <label htmlFor="n-mobile">Nom</label>
                  <input className="s-in" id="n-mobile" />
                </div>
                <div className="s-field">
                  <label htmlFor="e-mobile">E-mail</label>
                  <input className="s-in" id="e-mobile" type="email" />
                </div>
              </div>
              <div className="s-field">
                <label htmlFor="m-mobile">Message</label>
                <textarea className="s-in" id="m-mobile" />
              </div>
              <Link href="/contact/merci" className="s-btn s-btn--a">
                Envoyer le message
              </Link>
            </form>
          </div>
        </section>
        <SitePied />
      </div>
    </>
  );
}
