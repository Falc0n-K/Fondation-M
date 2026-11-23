import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Université : assistant" };

// Maquette de référence : design/screens/universite__AssistantUniv.jpg
export default async function AssistantUniv() {
  const d = await getEcran("AssistantUniv");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Votre assistant</p>
          <h1 className="m-h1">Trouvez une information en une question</h1>
          <p className="m-sous">
            L'assistant répond à partir des données de la plateforme et vous donne le lien vers la page
            concernée.
          </p>
        </div>
      </header>
      <div className="c-wrap">
        <aside className="c-hist">
          <a
            href="#"
            className="m-btn m-btn--plein"
            style={{ justifyContent: "center", marginBottom: "10px", color: "#fff" }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Nouvelle question
          </a>
          <p className="m-lab" style={{ padding: "4px 10px" }}>
            Récemment
          </p>
          {d.liens.map((x, i) => (
            <a key={i} href="#" aria-current={x.courant}>
              {x.lien}
            </a>
          ))}
        </aside>
        <section className="c-main">
          <div className="c-thread">
            <div className="c-me">Quand a lieu ma prochaine session, et avec qui&nbsp;?</div>
            <div className="c-bot">
              <span className="c-av">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
                  <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                </svg>
              </span>
              <div className="c-msg">
                <p>
                  Votre prochaine rencontre est <b>mercredi 2 décembre à 15 h</b>, amphi A du campus de Sanar,
                  avec <b>Baïla Diallo</b>, juriste en droit social.
                </p>
                <ul>
                  <li>45 étudiants inscrits via le lien de session.</li>
                  <li>Un support est déjà disponible pour les étudiants.</li>
                </ul>
                <div className="c-links">
                  <Link href="/universite/sessions">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                    </svg>
                    Ouvrir la session
                  </Link>
                  <Link href="/universite/sessions/emargement">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                    </svg>
                    Lancer l'émargement
                  </Link>
                </div>
              </div>
            </div>
            <div className="c-me">Comment proposer un intervenant de mon réseau&nbsp;?</div>
            <div className="c-bot">
              <span className="c-av">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
                  <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                </svg>
              </span>
              <div className="c-msg">
                <p>
                  Depuis le menu <b>Proposer un intervenant</b>. Renseignez son métier, ses thèmes et son
                  accord pour être contacté. La Fondation le rencontre puis vous prévient dès qu'il est
                  validé, en général sous une semaine.
                </p>
                <div className="c-links">
                  <Link href="/universite/proposer">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
                    </svg>
                    Proposer un profil
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="c-sug">
            {d.boutons.map((x, i) => (
              <button key={i} type="button">
                {x.bouton}
              </button>
            ))}
          </div>
          <label className="c-in">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
              <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
            </svg>
            <input placeholder="Posez votre question, par exemple : qui intervient vendredi ?" />
            <button className="m-btn m-btn--accent" type="button">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
              </svg>
              Envoyer
            </button>
          </label>
        </section>
      </div>
    </>
  );
}
