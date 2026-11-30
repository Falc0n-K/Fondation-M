"use client";

// Briques partagées des espaces : visages, statut d'une demande, message de succès,
// fenêtre de confirmation, bouton gardé, contact nommé à la Fondation, pastille de démo.
import Link from "next/link";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./icons";
import { useDecider, useMonde, useToast } from "@/lib/demo/etat";
import type { Etablissement, MembreFondation, Teinte, Tisseur } from "@/lib/demo/monde";
import * as M from "@/lib/moteur";
import { statut as defStatut, type StatutDemande as CodeStatut } from "@/lib/statuts";
import type { Compteur } from "@/lib/types";
import { A_TRAITER } from "@/lib/statuts";
import { useEtablissement } from "@/lib/demo/etablissement";

/* ------------------------------- Visages ------------------------------- */

type Taille = "" | "l" | "xl";
const tailles: Record<Taille, number> = { "": 32, l: 48, xl: 72 };

export function Visage({
  photo, texte, nom, teinte = "", taille = "", decoratif = false,
}: { photo?: string; texte: string; nom: string; teinte?: Teinte; taille?: Taille; decoratif?: boolean }) {
  const cls = `m-av${teinte ? ` m-av--${teinte}` : ""}${taille ? ` m-av--${taille}` : ""}`;
  if (photo)
    return (
      <Image
        className={cls}
        src={photo}
        alt={decoratif ? "" : nom}
        width={tailles[taille]}
        height={tailles[taille]}
        sizes={`${tailles[taille]}px`}
      />
    );
  return (
    <span className={`${cls} m-av--chaleur`} role={decoratif ? undefined : "img"} aria-label={decoratif ? undefined : nom} aria-hidden={decoratif || undefined}>
      {texte}
    </span>
  );
}

export const VisageTisseur = ({ t, taille = "", decoratif }: { t: Tisseur; taille?: Taille; decoratif?: boolean }) => (
  <Visage photo={t.photo} texte={M.initiales(t)} nom={M.nomComplet(t)} teinte={t.teinte} taille={taille} decoratif={decoratif} />
);

export const VisageMembre = ({ p, taille = "", decoratif }: { p: MembreFondation; taille?: Taille; decoratif?: boolean }) => (
  <Visage texte={M.initiales(p)} nom={M.nomComplet(p)} teinte={p.teinte} taille={taille} decoratif={decoratif} />
);

export const VisageEtab = ({ e, taille = "", decoratif }: { e: Etablissement; taille?: Taille; decoratif?: boolean }) => (
  <Visage texte={M.initialesEtab(e)} nom={e.nom} teinte={e.teinte} taille={taille} decoratif={decoratif} />
);

/* ------------------------------ Statut ------------------------------ */

export function StatutDemande({ code }: { code: CodeStatut }) {
  const s = defStatut(code);
  return <span className={`m-st ${s.couleur}`}>{s.libelle}</span>;
}

/* ----------------------------- Compteurs ----------------------------- */

export function useCompteur(c?: Compteur): number {
  const m = useMonde();
  const { id: etabId } = useEtablissement();
  if (!c) return 0;
  switch (c) {
    case "aTraiter":
      return m.demandes.filter((d) => A_TRAITER.includes(d.statut)).length;
    case "aValider":
      return M.aValider(m);
    case "alertes":
      return M.alertesOuvertes(m).length;
    case "propositions":
      return m.demandes.filter((d) => d.statut === "proposee" && d.tisseurId === "baila").length;
    case "aConfirmerEtab":
      return m.demandes.filter((d) => d.etablissementId === etabId && d.statut === "a_confirmer").length;
  }
}

export function Pastille({ compteur, libelle }: { compteur?: Compteur; libelle?: string }) {
  const n = useCompteur(compteur);
  if (!n) return null;
  return <i aria-label={libelle ? `${n} ${libelle}` : undefined}>{n}</i>;
}

/* --------------------------- Message de succès --------------------------- */

export function ZoneToast() {
  const { toast, annuler, fermerToast } = useToast();
  return (
    <div className="m-toast-zone" role="status" aria-live="polite">
      {toast ? (
        <div className="m-toast" key={toast.id}>
          <span>{toast.texte}</span>
          {toast.precedent ? (
            <button type="button" className="m-toast-annuler" onClick={annuler}>
              Annuler
            </button>
          ) : null}
          <button type="button" className="m-toast-x" onClick={fermerToast} aria-label="Fermer le message">
            <Icon name="fermer" size={16} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* --------------------------- Fenêtre de dialogue --------------------------- */

const FOCUSABLES = 'a[href],button:not([disabled]),textarea,input:not([disabled]),select,[tabindex]:not([tabindex="-1"])';

/** Fenêtre modale : garde le focus tant qu'elle est ouverte et le rend à sa fermeture. */
export function Dialogue({
  ouvert, titre, onFermer, children, pied,
}: { ouvert: boolean; titre: string; onFermer: () => void; children: React.ReactNode; pied?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const retour = useRef<HTMLElement | null>(null);
  const id = useId();

  useEffect(() => {
    if (!ouvert) return;
    retour.current = document.activeElement as HTMLElement;
    const boite = ref.current;
    const premier = boite?.querySelector<HTMLElement>("textarea,input,select") ?? boite?.querySelector<HTMLElement>(FOCUSABLES);
    premier?.focus();
    const clavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onFermer();
      }
      if (e.key === "Tab" && boite) {
        const f = Array.from(boite.querySelectorAll<HTMLElement>(FOCUSABLES));
        if (!f.length) return;
        const [a, z] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", clavier);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", clavier);
      document.body.style.overflow = "";
      retour.current?.focus?.();
    };
  }, [ouvert, onFermer]);

  if (!ouvert) return null;
  return (
    <div className="m-voile" data-gere onMouseDown={(e) => e.target === e.currentTarget && onFermer()}>
      <div className="m-dialogue" role="dialog" aria-modal="true" aria-labelledby={id} ref={ref}>
        <div className="m-dialogue-hd">
          <h2 id={id}>{titre}</h2>
          <button type="button" className="m-icone" onClick={onFermer} aria-label="Fermer la fenêtre">
            <Icon name="fermer" />
          </button>
        </div>
        <div className="m-dialogue-corps">{children}</div>
        {pied ? <div className="m-dialogue-pied">{pied}</div> : null}
      </div>
    </div>
  );
}

/**
 * Décision avec motif obligatoire : fenêtre nommée, champ motif, récapitulatif du message
 * envoyé et de son destinataire, puis message de succès annulable.
 */
export function DecisionMotivee({
  titre, bouton, destinataire, message, confirmer, onConfirmer, suites, classeBouton = "m-btn", desactive, aide,
}: {
  titre: string;
  bouton: string;
  destinataire: string;
  message: (motif: string, suite: string) => string;
  confirmer: string;
  onConfirmer: (motif: string, suite: string) => void;
  suites?: string[];
  classeBouton?: string;
  desactive?: boolean;
  aide?: string;
}) {
  const [ouvert, setOuvert] = useState(false);
  const [motif, setMotif] = useState("");
  const [suite, setSuite] = useState(suites?.[0] ?? "");
  const [touche, setTouche] = useState(false);
  const idMotif = useId();
  const idSuite = useId();
  const idErr = useId();
  const vide = motif.trim().length < 5;
  return (
    <>
      <button type="button" className={classeBouton} onClick={() => setOuvert(true)} disabled={desactive} title={desactive ? aide : undefined}>
        {bouton}
      </button>
      <Dialogue
        ouvert={ouvert}
        titre={titre}
        onFermer={() => setOuvert(false)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setOuvert(false)}>
              Revenir sans rien changer
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              aria-disabled={vide}
              onClick={() => {
                setTouche(true);
                if (vide) return;
                onConfirmer(motif.trim(), suite);
                setOuvert(false);
                setMotif("");
                setTouche(false);
              }}
            >
              {confirmer}
            </button>
          </>
        }
      >
        <div className="m-champ">
          <label htmlFor={idMotif}>Motif, expliqué simplement</label>
          <textarea
            id={idMotif}
            className="m-in"
            rows={3}
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
            onBlur={() => setTouche(true)}
            aria-invalid={touche && vide}
            aria-describedby={touche && vide ? idErr : undefined}
          />
          {touche && vide ? (
            <p className="m-erreur" id={idErr}>
              Quelques mots suffisent : ils aident la personne à comprendre et à rebondir.
            </p>
          ) : null}
        </div>
        {suites ? (
          <div className="m-champ">
            <label htmlFor={idSuite}>Ce que nous proposons à la place</label>
            <select id={idSuite} className="m-in" value={suite} onChange={(e) => setSuite(e.target.value)}>
              {suites.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        ) : null}
        <div className="m-recap">
          <p className="m-lab">Message envoyé à {destinataire}</p>
          <p>{message(motif.trim() || "…", suite)}</p>
        </div>
      </Dialogue>
    </>
  );
}

/** Bouton désactivé tant que des vérifications manquent ; l'info-bulle dit ce qui manque. */
export function BoutonGarde({
  manque, onClick, children, className = "m-btn m-btn--accent",
}: { manque: string; onClick: () => void; children: React.ReactNode; className?: string }) {
  const id = useId();
  return (
    <span className="m-garde">
      <button type="button" className={className} disabled={!!manque} onClick={onClick} aria-describedby={manque ? id : undefined}>
        {children}
      </button>
      {manque ? (
        <span role="tooltip" id={id} className="m-bulle">
          {manque}
        </span>
      ) : null}
    </span>
  );
}

/* ------------------------ Contact nommé à la Fondation ------------------------ */

/**
 * Contact nommé à la Fondation. Ouvert depuis une demande, le message rejoint le fil de cette demande ;
 * `cote` dit qui écrit (l'établissement ou le tisseur), `auteurId` lequel.
 */
export function ContactFondation({
  de, demandeId, delai = "48 h", cote = "etablissement", auteurId,
}: { de: string; demandeId?: string; delai?: string; cote?: "etablissement" | "tisseur"; auteurId?: string }) {
  const m = useMonde();
  const decider = useDecider();
  const awa = M.contactFondation(m);
  const d = demandeId ? M.demande(m, demandeId) : undefined;
  const [ouvert, setOuvert] = useState(false);
  const [texte, setTexte] = useState("");
  const idT = useId();
  return (
    <section className="m-card m-contact" aria-label="Votre contact à la Fondation">
      <VisageMembre p={awa} taille="l" decoratif />
      <div>
        <p className="m-lab">Votre contact à la Fondation</p>
        <b>{M.nomComplet(awa)}</b>
        <p className="m-note">Coordination des sessions. Elle vous répond sous {delai}, en semaine.</p>
      </div>
      <button type="button" className="m-btn m-btn--petit" onClick={() => setOuvert(true)}>
        <Icon name="message" size={16} />
        Écrire à {awa.prenom}
      </button>
      <Dialogue
        ouvert={ouvert}
        titre={`Écrire à ${M.nomComplet(awa)}`}
        onFermer={() => setOuvert(false)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setOuvert(false)}>
              Revenir
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              disabled={!texte.trim()}
              onClick={() => {
                decider(
                  {
                    type: "envoyerMessage", de, a: M.nomComplet(awa), texte: texte.trim(), demandeId, auteur: cote,
                    auteurId: auteurId ?? (cote === "etablissement" ? d?.etablissementId : d?.tisseurId), destinataire: "fondation",
                  },
                  `Merci, votre message est entre de bonnes mains. ${awa.prenom} vous répond sous ${delai}.`,
                );
                setTexte("");
                setOuvert(false);
              }}
            >
              Envoyer à {awa.prenom}
            </button>
          </>
        }
      >
        {d ? (
          <p className="m-note">
            À propos de la demande {d.id}, « {d.theme} ». Votre message rejoint le fil de cette demande.
          </p>
        ) : null}
        <div className="m-champ">
          <label htmlFor={idT}>Votre message</label>
          <textarea id={idT} className="m-in" rows={5} value={texte} onChange={(e) => setTexte(e.target.value)} />
          <p className="m-aide">Le message passe par la Fondation, qui le relaie si besoin. Aucune coordonnée n&apos;est partagée.</p>
        </div>
      </Dialogue>
    </section>
  );
}

/* ------------------------- La parole derrière les chiffres ------------------------- */

export function DerriereCeChiffre({ index = 0, etablissementId, tisseurId }: { index?: number; etablissementId?: string; tisseurId?: string }) {
  const m = useMonde();
  const liste = m.phrases.filter((p) => {
    const s = M.session(m, p.sessionId);
    return s && (!etablissementId || s.etablissementId === etablissementId) && (!tisseurId || s.tisseurId === tisseurId);
  });
  if (!liste.length) return null;
  const p = liste[index % liste.length];
  const s = M.session(m, p.sessionId) as NonNullable<ReturnType<typeof M.session>>;
  const t = M.tisseur(m, s.tisseurId);
  return (
    <figure className="m-derriere">
      <p className="m-lab">Derrière ce chiffre</p>
      <blockquote>« {p.texte} »</blockquote>
      <figcaption>
        {t ? <VisageTisseur t={t} decoratif /> : null}
        <span>
          Un jeune, après la session de {t ? M.nomComplet(t) : "la Fondation"}, {M.etablissement(m, s.etablissementId).sigle}
        </span>
      </figcaption>
    </figure>
  );
}

/* ------------------------------ Pastille de démo ------------------------------ */

export function PastilleDemo() {
  return (
    <span className="m-demo" title="Les noms, les chiffres et les décisions de cette démonstration sont fictifs.">
      Démo, données fictives
    </span>
  );
}

export function LienRetour({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="m-btn m-btn--petit">
      {children}
    </Link>
  );
}
