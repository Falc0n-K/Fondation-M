import type { Metadata } from "next";
import { PartagerLien } from "@/components/liens-utiles";
import Link from "next/link";
import { getEcran, getStatsTisseur } from "@/lib/data";
import { nombre } from "@/lib/dates";
import { note1 } from "@/lib/moteur";

export const metadata: Metadata = { title: "Partager mon impact" };

// Maquette de référence : design/screens/intervenant__IntPartager.jpg
export default async function IntPartager() {
  const d = await getEcran("IntPartager");
  const st = await getStatsTisseur("baila");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Inspirez d'autres tisseurs</p>
          <h1 className="m-h1">Partagez votre impact sur les réseaux</h1>
          <p className="m-sous">
            Un visuel prêt à publier avec vos chiffres, et un texte que vous pouvez modifier. Aucun nom
            d'étudiant n'apparaît.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/intervenant" className="m-btn">
            Retour à l'accueil
          </Link>
        </div>
      </header>
      <div className="sh-wrap">
        <div className="sh-col">
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">1. Choisissez un modèle</p>
            <div className="sh-tpl">
              {d.choix.map((x, i) => (
                <label key={i}>
                  <input type="radio" name="t" defaultChecked={x.checked} />
                  <i style={x.styleI} />
                  <b>{x.titre}</b>
                  <small>{x.detail}</small>
                </label>
              ))}
            </div>
          </div>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">2. Le format</p>
            <div className="m-pills">
              {d.boutons.map((x, i) => (
                <button key={i} aria-pressed={x.presse}>
                  {x.bouton}
                </button>
              ))}
            </div>
            <div className="m-pills">
              {d.boutons2.map((x, i) => (
                <button key={i} aria-pressed={x.presse}>
                  {x.bouton}
                </button>
              ))}
            </div>
          </div>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p className="m-lab">3. Le texte qui accompagne le visuel</p>{" "}
            <textarea
              className="m-in"
              style={{ minHeight: "170px" }}
              aria-label="Le texte qui accompagne le visuel"
              defaultValue={
                `Cette année, j'ai rencontré ${nombre(st.jeunes)} jeunes grâce au programme Les tisseurs de destin de la Fondation M. ${st.sessions} rencontres, des dizaines de questions, et autant de jeunes qui repartent avec une idée plus claire de leur avenir.\n\nQuelqu'un m'a ouvert une porte un jour. À mon tour. Et vous, quel fil allez-vous tisser ?\n\n#TisseursDeDestin #FondationM #Orientation #Sénégal`
              }
            />{" "}
            <p className="m-aide">Texte proposé par la Fondation. Vous pouvez le modifier librement.</p>
          </div>
        </div>
        <div className="sh-col">
          <div
            className="sh-post"
            style={{ backgroundImage: "url(/images/photos/mer2.jpg)", backgroundPosition: "center 60%" }}
          >
            <div className="sh-top">
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "none",
                  color: "#fff",
                  padding: "0",
                  font: "800 16px Schibsted Grotesk,sans-serif",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
                  <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
                  </g>
                </svg>
                Fondation M
              </span>
              <span>Les tisseurs de destin</span>
            </div>
            <div>
              <p className="sh-big">{nombre(st.jeunes)}</p>
              <p className="sh-lab">jeunes inspirés cette année</p>
              <div className="sh-row">
                <span>
                  <b>{st.sessions}</b>rencontres
                </span>
                <span>
                  <b>{st.etablissements}</b>établissements
                </span>
                <span>
                  <b>{note1(st.note)}</b>sur 5
                </span>
              </div>
              <div className="sh-who">
                <img
                  src="/images/intervenants/baila.jpg"
                  alt="Baïla Diallo"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    objectPosition: "center 20%",
                    border: "2px solid #fff",
                  }}
                />
                <span>
                  <b>Baïla Diallo</b>
                  <br />
                  <small style={{ color: "#f1ecf6" }}>Juriste en droit social</small>
                </span>
                <em>#TisseursDeDestin</em>
              </div>
            </div>
          </div>
          <div className="sh-act">
            <Link href="/intervenant/partager" className="m-btn m-btn--accent">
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
              Télécharger l'image
            </Link>
            <Link href="/intervenant/partager" className="m-btn">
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
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
              </svg>
              Copier le texte
            </Link>
          </div>
          <div className="sh-act">
            <PartagerLien texte="Cette année, j'ai rencontré des jeunes avec la Fondation M, les tisseurs de destin." url="https://fondation-m.vercel.app/devenir-tisseur" canaux={["LinkedIn", "Facebook", "WhatsApp", "X"]} />
          </div>
          <p className="m-note">La Fondation voit combien de partages ont été faits, pas leur contenu. Les visuels ne montrent jamais d'élève : seulement vous et vos chiffres.</p>
        </div>
      </div>
    </>
  );
}
