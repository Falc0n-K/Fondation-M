import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : proposer un intervenant (carte)" };

// Maquette de référence : design/screens/fondation__DemandeProposer.jpg
export default async function DemandeProposer() {
  const d = await getEcran("DemandeProposer");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Trouver le bon fil</p>
          <h1 className="m-h1">Les tisseurs les plus proches de l'UGB</h1>
          <p className="m-sous">
            Demande 0142, métiers de la santé, 4 décembre à 15 h. Les profils sont triés par distance au
            campus, puis par thème.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/demandes/detail" className="m-btn">
            Annuler
          </Link>
          <Link href="/fondation/demandes" className="m-btn m-btn--accent">
            Proposer Baïla Diallo
          </Link>
        </div>
      </header>
      <div className="m-toolbar">
        <div className="m-pills">
          {d.boutons.map((x, i) => (
            <button key={i} aria-pressed={x.presse}>
              {x.bouton}
            </button>
          ))}
        </div>
        <label className="m-sel" style={{ flexDirection: "row", alignItems: "center", gap: "10px" }}>
          Rayon
          <select>
            <option>25 km</option>
            <option>50 km</option>
            <option>Tout le Sénégal</option>
            <option>En ligne accepté</option>
          </select>
        </label>
      </div>
      <div className="k-wrap">
        <div className="k-list">
          {d.cards.map((x, i) => (
            <Link key={i} href="/fondation/demandes/detail" className="k-card" aria-current={x.courant}>
              <span style={{ position: "relative", display: "block" }}>
                <img
                  src={x.photo}
                  alt={x.alt}
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    objectPosition: "center 20%",
                  }}
                />
                <span
                  className="k-n"
                  style={{
                    position: "absolute",
                    right: "-6px",
                    bottom: "-4px",
                    width: "22px",
                    height: "22px",
                    fontSize: "11px",
                    border: "2px solid #fff",
                  }}
                >
                  {x.n}
                </span>
              </span>
              <span>
                <b>{x.titre}</b>
                <small>{x.detail}</small>
                <small>{x.detail2}</small>
              </span>
              <span className="k-km">
                {x.km}
                <small> km</small>
              </span>
            </Link>
          ))}
          <Link href="/fondation/demandes/detail" className="k-card">
            <span style={{ position: "relative", display: "block" }}>
              <span className="m-av m-av--l">CN</span>
              <span
                className="k-n"
                style={{
                  position: "absolute",
                  right: "-6px",
                  bottom: "-4px",
                  width: "22px",
                  height: "22px",
                  fontSize: "11px",
                  border: "2px solid #fff",
                }}
              >
                5
              </span>
            </span>
            <span>
              <b>Cheikh Ndao</b>
              <small>Médecin urgentiste, Louga</small>
              <small>Santé · Libre le 4 déc.</small>
            </span>
            <span className="k-km">
              70<small> km</small>
            </span>
          </Link>
          <p className="m-note">
            5 profils dans un rayon de 70 km. 12 autres acceptent d'intervenir en ligne.
          </p>
        </div>
        <div className="k-map">
          <svg
            viewBox="0 0 900 640"
            preserveAspectRatio="xMidYMid slice"
            aria-label="Carte des intervenants autour de l'Université Gaston Berger"
          >
            <rect width="900" height="640" fill="#efe9df" />
            <path d="M0 0 L170 0 C150 120 120 260 140 380 C160 500 120 580 100 640 L0 640Z" fill="#bcd6e6" />
            <path
              d="M170 0 C200 60 260 120 300 140 C380 180 420 230 470 250 C560 290 640 300 760 270 C820 255 870 230 900 220"
              fill="none"
              stroke="#9cc3db"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M0 300 L900 330 M260 0 L330 640 M520 0 L600 640 M0 520 L900 470 M700 0 L780 640"
              stroke="#fff"
              strokeWidth="9"
            />
            <path d="M0 300 L900 330 M520 0 L600 640" stroke="#f2d49b" strokeWidth="5" />
            <g fill="#ddd3c3">
              <rect x="300" y="210" width="90" height="60" rx="6" />
              <rect x="610" y="370" width="70" height="50" rx="6" />
              <rect x="200" y="420" width="60" height="44" rx="6" />
            </g>
            <circle
              cx="470"
              cy="300"
              r="140"
              fill="#c9400c"
              fillOpacity=".06"
              stroke="#c9400c"
              strokeOpacity=".5"
              strokeDasharray="6 6"
            />
            <circle
              cx="470"
              cy="300"
              r="270"
              fill="none"
              stroke="#23003f"
              strokeOpacity=".25"
              strokeDasharray="6 6"
            />{" "}
            <text
              x="470"
              y="148"
              textAnchor="middle"
              fontFamily="Hanken Grotesk"
              fontSize="12"
              fontWeight="700"
              fill="#c9400c"
            >
              25 km
            </text>{" "}
            <text
              x="470"
              y="22"
              textAnchor="middle"
              fontFamily="Hanken Grotesk"
              fontSize="12"
              fontWeight="700"
              fill="#5b4a73"
            >
              50 km
            </text>{" "}
            <g fontFamily="Hanken Grotesk" fontSize="13" fontWeight="700" fill="#5b4a73">
              <text x="306" y="200">
                Saint-Louis
              </text>
              <text x="612" y="362">
                Rao
              </text>
              <text x="196" y="410">
                Gandiol
              </text>
              <text x="690" y="170">
                Ross Béthio
              </text>
              <text x="760" y="500">
                Louga, 70 km
              </text>
            </g>
            <g transform="translate(470 300)">
              <rect
                x="-22"
                y="-22"
                width="44"
                height="44"
                rx="12"
                fill="#fffdb4"
                stroke="#23003f"
                strokeWidth="3"
              />
              <path
                d="M-11 -2 L0 -9 L11 -2 L0 5Z M-6 1 v6 c3 3 9 3 12 0 v-6"
                fill="none"
                stroke="#23003f"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>{" "}
            <text
              x="470"
              y="345"
              textAnchor="middle"
              fontFamily="Hanken Grotesk"
              fontSize="13"
              fontWeight="800"
              fill="#23003f"
            >
              UGB, campus de Sanar
            </text>{" "}
            <g transform="translate(470 262)">
              <circle r="17" fill="#c9400c" stroke="#fff" strokeWidth="3" />
              <text
                y="5"
                textAnchor="middle"
                fontFamily="Schibsted Grotesk"
                fontWeight="800"
                fontSize="14"
                fill="#fff"
              >
                1
              </text>
            </g>
            <g transform="translate(560 330)">
              <circle r="17" fill="#23003f" stroke="#fff" strokeWidth="3" />
              <text
                y="5"
                textAnchor="middle"
                fontFamily="Schibsted Grotesk"
                fontWeight="800"
                fontSize="14"
                fill="#fff"
              >
                2
              </text>
            </g>
            <g transform="translate(390 410)">
              <circle r="17" fill="#23003f" stroke="#fff" strokeWidth="3" />
              <text
                y="5"
                textAnchor="middle"
                fontFamily="Schibsted Grotesk"
                fontWeight="800"
                fontSize="14"
                fill="#fff"
              >
                3
              </text>
            </g>
            <g transform="translate(640 190)">
              <circle r="17" fill="#23003f" stroke="#fff" strokeWidth="3" />
              <text
                y="5"
                textAnchor="middle"
                fontFamily="Schibsted Grotesk"
                fontWeight="800"
                fontSize="14"
                fill="#fff"
              >
                4
              </text>
            </g>
            <g transform="translate(720 460)">
              <circle r="17" fill="#23003f" stroke="#fff" strokeWidth="3" />
              <text
                y="5"
                textAnchor="middle"
                fontFamily="Schibsted Grotesk"
                fontWeight="800"
                fontSize="14"
                fill="#fff"
              >
                5
              </text>
            </g>
            <g transform="translate(300 170)">
              <circle r="17" fill="#23003f" stroke="#fff" strokeWidth="3" />
              <text
                y="5"
                textAnchor="middle"
                fontFamily="Schibsted Grotesk"
                fontWeight="800"
                fontSize="14"
                fill="#fff"
              >
                6
              </text>
            </g>
          </svg>
          <div className="k-tools">
            <button aria-label="Zoom avant">+</button>
            <button aria-label="Zoom arrière">−</button>
          </div>
          <div className="k-pop">
            <span style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <img
                src="/images/intervenants/baila.jpg"
                alt="Baïla Diallo"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  objectPosition: "center 20%",
                }}
              />
              <b>Baïla Diallo</b>
            </span>
            <span style={{ color: "var(--ink2)" }}>8 km du campus · 7 sessions données · 4,8 sur 5</span>
            <Link
              href="/fondation/intervenants/fiche"
              className="m-btn m-btn--petit"
              style={{ alignSelf: "flex-start" }}
            >
              Voir la fiche
            </Link>
          </div>
          <div className="k-legend">
            {d.spans.map((x, i) => (
              <span key={i}>
                <i style={x.styleI} />
                {x.texte}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
