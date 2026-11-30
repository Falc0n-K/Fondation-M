"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { statutDemandeBailleur } from "@/components/beta/partenaires";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte, nombre, quand } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { SUJETS_BAILLEUR } from "@/lib/demo/actions";
import type { SujetDemandeBailleur } from "@/lib/demo/monde";

/** Le partenaire connecté dans la démo : M. Amadou Diaw, mécène (persona de la note de cadrage). */
export const BAILLEUR_DEMO = "diaw";

const fcfa = (n: number) => `${nombre(n / 1_000_000, n % 1_000_000 ? 1 : 0)} M FCFA`;

/** Un programme financé : sessions des domaines qu'il soutient, budget et paroles des jeunes. */
export function ProgrammeBailleur({ programmeId }: { programmeId?: string }) {
  const m = useMonde();
  const b = M.bailleur(m, BAILLEUR_DEMO);
  const p = b?.programmes.find((x) => x.id === programmeId) ?? b?.programmes[0];
  if (!b || !p) return null;
  const sessions = M.sessionsProgramme(m, p);
  const st = M.statsProgramme(m, p);
  const parole = M.parolesProgramme(m, p)[0];
  const sParole = parole ? M.session(m, parole.sessionId) : undefined;
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/bailleur">Accueil</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{p.nom}</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Votre programme</p>
          <h1 className="m-h1">{p.nom}</h1>
          <p className="m-sous">
            Programme {p.annee}, financé par {b.nom}. Suivi par la Fondation M.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/rapports" className="m-btn">
            Lire les rapports
          </Link>
        </div>
      </header>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Sessions</p>
          <p className="m-big">
            {st.sessions} <span style={{ fontSize: 16, color: "var(--ink2)" }}>sur {p.objectifSessions} prévues</span>
          </p>
          <div className="m-bar">
            <span style={{ width: `${Math.min(100, (st.sessions / p.objectifSessions) * 100)}%` }} />
          </div>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Jeunes touchés</p>
          <p className="m-big">{nombre(st.jeunes)}</p>
          <p className="m-evol">{st.avis >= M.SEUIL_AVIS ? `Note des jeunes : ${M.note1(st.note)} sur 5` : "Note affichée à partir de 5 avis"}</p>
        </div>
      </div>
      <section className="m-card m-table-wrap">
        <table className="m-table">
          <caption>Sessions du programme</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Établissement</th>
              <th scope="col">Présents</th>
              <th scope="col">Note</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.id}>
                <td>{dateCourte(s.debut, false)}</td>
                <td data-label="Établissement">{M.etablissement(m, s.etablissementId).nom}</td>
                <td data-label="Présents">{M.sessionTenue(s) ? s.presents : "À venir"}</td>
                <td data-label="Note" className={M.nbAvis(s) >= M.SEUIL_AVIS ? undefined : "m-doux"}>
                  {M.nbAvis(s) >= M.SEUIL_AVIS ? M.note1(M.noteMoyenne([s])) : "Pas encore notée"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {sessions.length === 0 ? <p className="fb-vide">Aucune session encore pour ce programme.</p> : null}
      </section>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section className="m-card m-kpi2" style={{ flex: "2 1 420px" }}>
          <p className="m-lab">Budget utilisé</p>
          <p className="m-big">{fcfa(p.utilise)}</p>
          <p className="m-evol">
            Sur {fcfa(p.engage)} engagés, soit {M.pct(p.engage ? p.utilise / p.engage : 0)}
          </p>
        </section>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          {parole ? (
            <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <p className="m-lab">Paroles de jeunes</p>
              <p className="m-quote">
                {parole.texte}
                <small>Anonyme, {sParole ? M.etablissement(m, sParole.etablissementId).sigle : ""}</small>
              </p>
            </section>
          ) : null}
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p className="m-lab">Répartition des fonds</p>
            {p.repartition.map((r, k) => (
              <div key={r.poste} className="m-hbar">
                <span>{r.poste}</span>
                <div className={`m-bar${k === 0 ? " m-bar--a" : ""}`}>
                  <span style={{ width: M.pct(r.part).replace(" ", "") }} />
                </div>
                <b>{M.pct(r.part)}</b>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </>
  );
}

const initialesTitre = (t: string) =>
  t
    .split(/\s+/)
    .filter((x) => x.length > 2)
    .slice(0, 2)
    .map((x) => x[0].toUpperCase())
    .join("");

/** Les demandes du partenaire à la Fondation, avec la réponse quand elle existe. */
export function DemandesBailleur() {
  const m = useMonde();
  const liste = M.demandesDuBailleur(m, BAILLEUR_DEMO);
  return (
    <section className="m-card" aria-label="Vos demandes">
      {liste.length === 0 ? <p className="fb-vide">Aucune demande pour l&apos;instant. La Fondation vous répond sous 72 h.</p> : null}
      {liste.map((d) => {
        const st = statutDemandeBailleur(d);
        return (
          <div key={d.id} className="fb-ligne">
            <span className="m-av m-av--t" aria-hidden="true">
              {initialesTitre(d.titre)}
            </span>
            <div>
              <p className="m-n">
                {d.titre} · {d.programme}
              </p>
              <p className="m-t">
                Envoyée {quand(d.recueLe).toLowerCase()} · <span className={st.couleur}>{st.libelle}</span>
              </p>
              <p className="m-t">« {d.message} »</p>
              {d.reponse ? (
                <p className="fb-reponse">
                  <b>Réponse de la Fondation, le {dateCourte(d.reponduLe ?? d.recueLe, false)} :</b> {d.reponse}
                </p>
              ) : null}
            </div>
          </div>
        );
      })}
    </section>
  );
}

/** Écrire à la Fondation : la demande est ajoutée à l'état et arrive côté Fondation, Partenaires. */
export function NouvelleDemandeBailleur({ choix }: { choix: readonly { sujet: SujetDemandeBailleur; texte: string }[] }) {
  const m = useMonde();
  const decider = useDecider();
  const router = useRouter();
  const id = useId();
  const [sujet, setSujet] = useState<SujetDemandeBailleur>("fonds");
  const [programme, setProgramme] = useState("");
  const [nouveau, setNouveau] = useState("");
  const [message, setMessage] = useState("");
  const [touches, setTouches] = useState<Set<string>>(new Set());
  const [envoye, setEnvoye] = useState(false);
  // Lien « Je viendrai » de l'accueil : sujet et session choisis d'avance (/bailleur/demandes/nouvelle?sujet=visite&session=…).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get("sujet");
    const session = M.session(m, q.get("session") ?? "");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture de l'adresse après hydratation
    if (s && choix.some((c) => c.sujet === s)) setSujet(s as SujetDemandeBailleur);
    if (session)
      setMessage(`Je souhaite passer saluer les jeunes lors de la rencontre « ${session.theme} », ${dateCourte(session.debut)}, à ${M.etablissement(m, session.etablissementId).nom}.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une seule lecture, à l'arrivée sur la page
  }, []);
  const b = M.bailleur(m, BAILLEUR_DEMO);
  if (!b) return null;
  const programmes = b.programmes.filter((p) => p.statut === "en_cours").map((p) => p.nom);
  const prog = programme || programmes[0] || "";
  const autre = sujet === "financer";
  const erreurs = {
    nouveau: autre && nouveau.trim().length < 3 ? "Donnez un nom, même provisoire, au programme envisagé." : "",
    message: message.trim().length < 10 ? "Quelques phrases suffisent pour que la Fondation prépare sa réponse." : "",
  };
  const voir = (k: keyof typeof erreurs) => (envoye || touches.has(k)) && !!erreurs[k];
  const toucher = (k: string) => () => setTouches((t) => new Set(t).add(k));

  return (
    <div className="m-grid" style={{ alignItems: "flex-start" }}>
      <form
        className="m-card m-form"
        style={{ flex: "2 1 520px", padding: 28, minWidth: 0 }}
        aria-label="Demande à la Fondation"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setEnvoye(true);
          if (erreurs.nouveau || erreurs.message) {
            document.getElementById(`${id}-${erreurs.nouveau ? "nouveau" : "message"}`)?.focus();
            return;
          }
          decider(
            { type: "creerDemandeBailleur", bailleurId: b.id, sujet, programme: autre ? nouveau.trim() : prog, message: message.trim() },
            `Merci ${b.contact.prenom}, votre demande est envoyée. La Fondation vous répond sous ${M.DELAI_PARTENAIRE_H} h.`,
          );
          router.push("/bailleur/demandes");
        }}
      >
        <fieldset className="m-fs">
          <legend>Votre demande porte sur</legend>
          {choix.map((c) => (
            <label key={c.sujet} className="m-choice">
              <input type="radio" name="sujet" checked={sujet === c.sujet} onChange={() => setSujet(c.sujet)} />
              <span>
                <b>{SUJETS_BAILLEUR[c.sujet]}</b>
                <p>{c.texte}</p>
              </span>
            </label>
          ))}
        </fieldset>
        {autre ? (
          <div className="m-champ">
            <label htmlFor={`${id}-nouveau`}>Programme envisagé</label>
            <input
              id={`${id}-nouveau`}
              className="m-in"
              value={nouveau}
              onChange={(e) => setNouveau(e.target.value)}
              onBlur={toucher("nouveau")}
              aria-invalid={voir("nouveau") || undefined}
              aria-describedby={voir("nouveau") ? `${id}-nouveau-e` : undefined}
            />
            {voir("nouveau") ? (
              <p className="m-erreur" id={`${id}-nouveau-e`}>
                {erreurs.nouveau}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="m-champ">
            <label htmlFor={`${id}-pg`}>Programme concerné</label>
            <select id={`${id}-pg`} className="m-in" value={prog} onChange={(e) => setProgramme(e.target.value)}>
              {programmes.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
        )}
        <div className="m-champ">
          <label htmlFor={`${id}-message`}>Votre message</label>
          <textarea
            id={`${id}-message`}
            className="m-in"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onBlur={toucher("message")}
            aria-invalid={voir("message") || undefined}
            aria-describedby={voir("message") ? `${id}-message-e` : undefined}
          />
          {voir("message") ? (
            <p className="m-erreur" id={`${id}-message-e`}>
              {erreurs.message}
            </p>
          ) : null}
        </div>
        <div className="m-actions-fixes">
          <Link href="/bailleur/demandes" className="m-btn">
            Revenir à mes échanges
          </Link>
          <button type="submit" className="m-btn m-btn--accent">
            Envoyer à la Fondation
          </button>
        </div>
      </form>
      <aside style={{ flex: "1 1 300px" }}>
        <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p className="m-lab">Délai</p>
          <div className="m-delai">Réponse sous {M.DELAI_PARTENAIRE_H} h</div>
          <p className="m-aide">Une visite se cale au moins deux semaines à l&apos;avance avec l&apos;établissement.</p>
        </div>
      </aside>
    </div>
  );
}

