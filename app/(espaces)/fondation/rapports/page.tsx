import type { Metadata } from "next";
import { Onglets } from "@/components/onglets";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Générer et publier un rapport" };

// Maquette de référence : design/screens/fondation__RapportGenerer.jpg
export default async function RapportGenerer() {
  const d = await getEcran("RapportGenerer");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Rendre compte</p>
          <h1 className="m-h1">Générer un rapport d'impact</h1>
          <p className="m-sous">
            Choisissez une période et un programme. Le rapport se publie dans l'espace du donateur, qui est
            prévenu.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/rapports" className="m-btn">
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
              <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
            </svg>
            Télécharger en PDF
          </Link>
          <Link href="/bailleur/rapports" className="m-btn m-btn--accent m-btn--petit">
            Publier dans l'espace donateur
          </Link>
        </div>
      </header>
      <Onglets groupe="impact" />
      <div className="x-2" style={{ gridTemplateColumns: "1fr 420px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section className="x-sec">
            <h2>Le périmètre</h2>
            <div className="x-r3">
              <div className="m-champ">
                <label>Période</label>
                <select className="m-in">
                  <option>Trimestre 4, 2026</option>
                  <option>Trimestre 3, 2026</option>
                  <option>Année 2026</option>
                  <option>Personnalisée</option>
                </select>
              </div>
              <div className="m-champ">
                <label>Programme</label>
                <select className="m-in">
                  <option>Santé et orientation</option>
                  <option>Numérique pour tous</option>
                  <option>Tous les programmes</option>
                </select>
              </div>
              <div className="m-champ">
                <label>Donateur</label>
                <select className="m-in">
                  <option>Fonds Teranga</option>
                  <option>Tous</option>
                </select>
              </div>
            </div>
          </section>
          <section className="x-sec">
            <h2>Ce que contient le rapport</h2>{" "}
            {d.checks.map((x, i) => (
              <label key={i} className="m-check">
                <input type="checkbox" defaultChecked={x.checked} />
                <span>{x.texte}</span>
              </label>
            ))}
          </section>
          <section className="x-sec">
            <h2>Le mot de la Fondation</h2>
            <textarea
              className="m-in"
              style={{ minHeight: "110px" }}
              defaultValue="Ce trimestre, 640 jeunes ont rencontré un professionnel grâce à votre soutien. Derrière chaque chiffre, une question posée et une porte qui s'entrouvre. Merci de tisser avec nous."
            />
          </section>
          <div className="m-card">
            <p className="m-lab" style={{ marginBottom: "8px" }}>
              Rapports déjà publiés
            </p>
            <div className="m-ligne">
              {d.ns.map((x, i) => (
                <p key={i} className={x.classe}>
                  {x.n}
                </p>
              ))}
            </div>
            <div className="m-ligne">
              {d.ns2.map((x, i) => (
                <p key={i} className={x.classe}>
                  {x.n}
                </p>
              ))}
            </div>
          </div>
        </div>
        <aside className="x-aside">
          <p className="m-lab">Aperçu</p>
          <div className="rp-prev">
            <div
              className="rp-cov"
              style={{ backgroundImage: "url(/images/photos/mer3.jpg)", backgroundPosition: "center 60%" }}
            >
              <small style={{ color: "#fffdb4", fontWeight: "700" }}>Fondation M · Trimestre 4, 2026</small>
              <b>Santé et orientation : ce que votre soutien a fait naître</b>
            </div>
            <div className="rp-body">
              <div className="rp-k">
                {d.divs.map((x, i) => (
                  <div key={i}>
                    <b>{x.titre}</b>
                    {x.texte}
                  </div>
                ))}
              </div>
              <div className="x-who">
                <img
                  src="/images/intervenants/mame.jpg"
                  alt="Mame Diarra Fall"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    objectPosition: "center 20%",
                    flex: "none",
                  }}
                />
                <span>
                  <b>Mame Diarra Fall</b>
                  <small>Sage-femme, 3 rencontres</small>
                </span>
              </div>
              <p style={{ color: "var(--ink2)" }}>
                « Je suis venue parler de mon métier. Je suis repartie avec l'envie d'en faire plus. »
              </p>
              <p className="m-note">12 pages · prêt à publier</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
