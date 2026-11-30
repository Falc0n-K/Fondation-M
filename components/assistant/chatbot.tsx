"use client";

// Assistant de la plateforme : une vraie conversation dans un panneau, ouverte depuis la barre du haut
// ou avec Ctrl K (Cmd K sur Mac), dans tous les espaces. Les réponses sont calculées à l'instant par le moteur
// (components/assistant/reponses.tsx) et mènent aux vraies pages. La conversation suit l'utilisateur
// de page en page pendant la session du navigateur.
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { useMonde } from "@/lib/demo/etat";
import { useEtablissement } from "@/lib/demo/etablissement";
import type { Espace } from "@/lib/types";
import { BAILLEUR_DEMO } from "@/components/beta/bailleur";
import { ENTREPRISE_DEMO } from "@/components/beta/entreprise";
import {
  QUESTIONS_BAILLEUR,
  QUESTIONS_ENTREPRISE,
  QUESTIONS_ETABLISSEMENT,
  QUESTIONS_FONDATION,
  QUESTIONS_INTERVENANT,
  type Ctx,
  type Question,
  type Reponse,
} from "./reponses";

const BANQUES: Record<Espace, Question[]> = {
  fondation: QUESTIONS_FONDATION,
  etablissement: QUESTIONS_ETABLISSEMENT,
  intervenant: QUESTIONS_INTERVENANT,
  bailleur: QUESTIONS_BAILLEUR,
  entreprise: QUESTIONS_ENTREPRISE,
};

const ECRIRE: Record<Espace, { href: string; libelle: string }> = {
  fondation: { href: "/fondation/aide", libelle: "Ouvrir l'aide" },
  etablissement: { href: "/etablissement/aide", libelle: "Écrire à la Fondation" },
  intervenant: { href: "/intervenant/aide", libelle: "Écrire à la Fondation" },
  bailleur: { href: "/bailleur/demandes/nouvelle", libelle: "Écrire à la Fondation" },
  entreprise: { href: "/entreprise", libelle: "Revenir à l'accueil" },
};

type Message = { cle: number; de: "moi" | "bot"; texte?: string; questionId?: string; type?: "salut" | "merci" | "inconnu" };

const normaliser = (t: string) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Question connue la plus proche du texte tapé (mots-clés), ou rien si aucun mot ne correspond. */
export function rapprocher(questions: Question[], texte: string) {
  const t = normaliser(texte);
  const scores = questions.map((q) => ({ q, n: q.mots.filter((mot) => t.includes(mot)).length }));
  const meilleur = scores.sort((a, b) => b.n - a.n)[0];
  return meilleur && meilleur.n > 0 ? meilleur.q : null;
}

function interpreter(questions: Question[], texte: string): Omit<Message, "cle" | "de"> {
  const t = normaliser(texte).trim();
  const q = rapprocher(questions, texte);
  if (q) return { questionId: q.id };
  if (/^(bonjour|salut|bonsoir|hello|coucou)\b/.test(t)) return { type: "salut" };
  if (/\bmerci\b/.test(t)) return { type: "merci" };
  return { type: "inconnu" };
}

export function Chatbot({ espace, prenom, ouvert, fermer }: { espace: Espace; prenom: string; ouvert: boolean; fermer: () => void }) {
  const m = useMonde();
  const { id: etabId } = useEtablissement();
  const questions = BANQUES[espace];
  const ctx: Ctx = { etabId, bailleurId: BAILLEUR_DEMO, tisseurId: "baila", entrepriseId: ENTREPRISE_DEMO };
  const id = useId();
  const cle = `fm-assistant-${espace}`;
  const [fil, setFil] = useState<Message[]>([]);
  const [saisie, setSaisie] = useState("");
  const [ecrit, setEcrit] = useState(false);
  const champ = useRef<HTMLInputElement>(null);
  const bas = useRef<HTMLDivElement>(null);

  // La conversation suit l'utilisateur de page en page, le temps de la session du navigateur.
  useEffect(() => {
    try {
      const brut = sessionStorage.getItem(cle);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- relecture de la conversation après hydratation
      if (brut) setFil(JSON.parse(brut) as Message[]);
    } catch {}
  }, [cle]);
  useEffect(() => {
    try {
      sessionStorage.setItem(cle, JSON.stringify(fil));
    } catch {}
  }, [cle, fil]);

  useEffect(() => {
    if (ouvert) champ.current?.focus();
  }, [ouvert]);
  useEffect(() => {
    bas.current?.scrollIntoView({ block: "end" });
  }, [fil, ecrit, ouvert]);

  const demander = useCallback(
    (texte: string, questionId?: string) => {
      const suite = questionId ? { questionId } : interpreter(questions, texte);
      const n = (fil[fil.length - 1]?.cle ?? 0) + 1;
      setFil((f) => [...f, { cle: n, de: "moi", texte }]);
      setEcrit(true);
      // Un court temps de réponse, pour que la conversation se lise comme une conversation.
      window.setTimeout(() => {
        setFil((f) => [...f, { cle: n + 1, de: "bot", ...suite }]);
        setEcrit(false);
      }, 450);
    },
    [fil, questions],
  );

  const deja = new Set(fil.map((x) => x.questionId).filter(Boolean));
  const suggestions = questions.filter((q) => !deja.has(q.id)).slice(0, 4);

  const reponse = (msg: Message): Reponse => {
    const q = questions.find((x) => x.id === msg.questionId);
    if (q) return q.repondre(m, ctx);
    if (msg.type === "salut") return { texte: <>Bonjour {prenom}, ravi de vous retrouver. Que puis-je chercher pour vous ?</> };
    if (msg.type === "merci") return { texte: <>Avec plaisir. Merci à vous pour ce que vous faites pour ces jeunes.</> };
    return {
      texte: (
        <>
          Je n&apos;ai pas encore la réponse à cette question. Je réponds à partir des données de la plateforme : essayez une des questions
          ci-dessous, ou écrivez à l&apos;équipe, qui vous répond sous 48 h.
        </>
      ),
      liens: [ECRIRE[espace]],
    };
  };

  if (!ouvert) return null;
  return (
    <div className="bot" role="dialog" aria-labelledby={`${id}-titre`} onKeyDown={(e) => e.key === "Escape" && fermer()}>
      <header className="bot-tete">
        <span className="c-av" aria-hidden="true">
          <Icon name="assistant" size={18} />
        </span>
        <div>
          <h2 id={`${id}-titre`}>Votre assistant</h2>
          <p>Il répond à partir des données de la plateforme, à l&apos;instant.</p>
        </div>
        {fil.length ? (
          <button type="button" className="bot-lien" onClick={() => setFil([])}>
            Nouvelle conversation
          </button>
        ) : null}
        <button type="button" className="bot-fermer" onClick={fermer} aria-label="Fermer l'assistant">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </header>

      <div className="bot-fil" aria-live="polite">
        <div className="c-bot">
          <span className="c-av" aria-hidden="true">
            <Icon name="assistant" size={18} />
          </span>
          <div className="c-msg">
            <p>
              Bonjour {prenom}, je suis l&apos;assistant de la Fondation. Posez-moi une question, je vous réponds avec les chiffres du jour et le
              lien vers la bonne page.
            </p>
          </div>
        </div>
        {fil.map((msg) =>
          msg.de === "moi" ? (
            <div key={msg.cle} className="c-me">
              {msg.texte}
            </div>
          ) : (
            <MessageBot key={msg.cle} r={reponse(msg)} fermer={fermer} />
          ),
        )}
        {ecrit ? (
          <div className="c-bot">
            <span className="c-av" aria-hidden="true">
              <Icon name="assistant" size={18} />
            </span>
            <p className="bot-ecrit">
              <span className="m-vh">L&apos;assistant écrit</span>
              <i />
              <i />
              <i />
            </p>
          </div>
        ) : null}
        <div ref={bas} />
      </div>

      {suggestions.length ? (
        <div className="c-sug bot-sug" role="group" aria-label="Questions suggérées">
          {suggestions.map((q) => (
            <button key={q.id} type="button" onClick={() => demander(q.question, q.id)} disabled={ecrit}>
              {q.question}
            </button>
          ))}
        </div>
      ) : null}

      <form
        className="c-in bot-in"
        onSubmit={(e) => {
          e.preventDefault();
          const texte = saisie.trim();
          if (!texte || ecrit) return champ.current?.focus();
          demander(texte);
          setSaisie("");
        }}
      >
        <label htmlFor={`${id}-q`} className="m-vh">
          Votre question
        </label>
        <input id={`${id}-q`} ref={champ} value={saisie} onChange={(e) => setSaisie(e.target.value)} placeholder="Écrivez votre question" autoComplete="off" />
        <button className="m-btn m-btn--accent" type="submit">
          Envoyer
        </button>
      </form>
    </div>
  );
}

function MessageBot({ r, fermer }: { r: Reponse; fermer: () => void }) {
  return (
    <div className="c-bot">
      <span className="c-av" aria-hidden="true">
        <Icon name="assistant" size={18} />
      </span>
      <div className="c-msg">
        <p>{r.texte}</p>
        {r.points?.length ? (
          <ul>
            {r.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
        {r.liens?.length ? (
          <div className="c-links">
            {r.liens.map((l) => (
              <Link key={l.href + l.libelle} href={l.href} onClick={fermer}>
                {l.libelle}
              </Link>
            ))}
          </div>
        ) : null}
        {r.source ? <p className="c-src">{r.source}</p> : null}
      </div>
    </div>
  );
}
