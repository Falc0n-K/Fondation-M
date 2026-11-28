"use client";

// Partenaires financiers (bêta), côté Fondation : sur invitation uniquement (décision du 27 novembre 2026).
// Demandes des partenaires, liste des partenaires invités ou actifs, rapports publiés.
import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { Dialogue, Visage } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateCourte, echeance, nombre, quand } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import type { DemandeBailleur } from "@/lib/demo/monde";

const ONGLETS = [
  { cle: "demandes", libelle: "Demandes" },
  { cle: "partenaires", libelle: "Partenaires" },
  { cle: "rapports", libelle: "Rapports" },
] as const;
type Onglet = (typeof ONGLETS)[number]["cle"];

const initialesNom = (nom: string) =>
  nom
    .split(/\s+/)
    .filter((x) => x.length > 2 || /^[A-Z]/.test(x))
    .slice(0, 2)
    .map((x) => x[0].toUpperCase())
    .join("") || nom.slice(0, 2).toUpperCase();

export function statutDemandeBailleur(d: DemandeBailleur) {
  if (d.statut === "repondue") return { libelle: "Répondue", couleur: "m-ok" };
  if (d.statut === "en_cours") return { libelle: "En cours", couleur: "m-doux" };
  return { libelle: `Réponse ${echeance(M.echeanceDemandeBailleur(d))}`, couleur: "m-alerte" };
}

// Maquette de référence : design/screens/fondation__FondationBailleurs.jpg
export function Partenaires() {
  const m = useMonde();
  const { role } = useRole();
  const peut = peutModifier(role, "partenaires");
  const { lire, ecrire } = useFiltresUrl();
  const onglet = (ONGLETS.find((o) => o.cle === lire("onglet"))?.cle ?? "demandes") as Onglet;
  const id = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [inviter, setInviter] = useState(false);
  const fermerInvitation = useCallback(() => setInviter(false), []);
  const compte: Record<Onglet, number> = {
    demandes: M.demandesBailleursOuvertes(m).length,
    partenaires: m.bailleurs.length,
    rapports: m.rapports.length,
  };

  const aller = (cle: Onglet, focus = false) => {
    ecrire({ onglet: cle === "demandes" ? null : cle });
    if (focus) refs.current[cle]?.focus();
  };

  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Nos soutiens</p>
          <h1 className="m-h1">Les partenaires qui rendent les rencontres possibles</h1>
          <p className="m-sous">
            Les partenaires financiers rejoignent la plateforme sur invitation de la Fondation. Visible par la direction et le rôle Impact et
            partenariats.
          </p>
        </div>
        {peut ? (
          <div className="m-btns">
            <button className="m-btn m-btn--accent" type="button" onClick={() => setInviter(true)}>
              <Icon name="plus" size={16} />
              Inviter un partenaire
            </button>
          </div>
        ) : null}
      </header>
      <div className="m-tabs" role="tablist" aria-label="Partenaires">
        {ONGLETS.map((o, k) => (
          <button
            key={o.cle}
            ref={(el) => {
              refs.current[o.cle] = el;
            }}
            role="tab"
            type="button"
            id={`${id}-tab-${o.cle}`}
            aria-selected={onglet === o.cle}
            aria-controls={`${id}-panneau`}
            tabIndex={onglet === o.cle ? 0 : -1}
            onClick={() => aller(o.cle)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              const n = ONGLETS[(k + (e.key === "ArrowRight" ? 1 : ONGLETS.length - 1)) % ONGLETS.length];
              aller(n.cle, true);
            }}
          >
            {o.libelle} <i>{compte[o.cle]}</i>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panneau`} aria-labelledby={`${id}-tab-${onglet}`}>
        {onglet === "demandes" ? <DemandesPartenaires peut={peut} /> : null}
        {onglet === "partenaires" ? <ListePartenaires /> : null}
        {onglet === "rapports" ? <RapportsPartenaires /> : null}
      </div>
      <div className="m-info">
        <Icon name="info" size={20} />
        <div>
          <b>Bêta</b>
          <p>Ces écrans arrivent après le pilote. Aucun partenaire ne s&apos;inscrit seul : la Fondation invite, puis ouvre l&apos;espace.</p>
        </div>
      </div>
      <InviterPartenaire ouvert={inviter} onFermer={fermerInvitation} onInvite={() => aller("partenaires")} />
    </>
  );
}

function DemandesPartenaires({ peut }: { peut: boolean }) {
  const m = useMonde();
  const decider = useDecider();
  const [enCours, setEnCours] = useState<DemandeBailleur | null>(null);
  const [reponse, setReponse] = useState("");
  const [touche, setTouche] = useState(false);
  const idR = useId();
  const liste = [...m.demandesBailleurs].sort((a, b) => Number(a.statut === "repondue") - Number(b.statut === "repondue") || b.recueLe.localeCompare(a.recueLe));
  const court = reponse.trim().length < 10;
  const b = enCours ? M.bailleur(m, enCours.bailleurId) : undefined;
  // Fonction stable : la fenêtre ne redonne pas le focus au premier champ à chaque frappe.
  const fermer = useCallback(() => {
    setEnCours(null);
    setReponse("");
    setTouche(false);
  }, []);

  return (
    <section className="m-card" aria-label="Demandes des partenaires">
      <p className="m-lab">
        {liste.length} demande{liste.length > 1 ? "s" : ""}, dont {M.demandesBailleursOuvertes(m).length} à traiter
      </p>
      {liste.length === 0 ? <p className="fb-vide">Aucune demande pour l&apos;instant. Les partenaires écrivent depuis leur espace.</p> : null}
      {liste.map((d) => {
        const p = M.bailleur(m, d.bailleurId);
        const st = statutDemandeBailleur(d);
        return (
          <div key={d.id} className="fb-ligne">
            <Visage texte={initialesNom(p?.nom ?? "")} nom={p?.nom ?? ""} decoratif />
            <div>
              <p className="m-n">
                {d.titre} · {d.programme}
              </p>
              <p className="m-t">
                {p?.nom}, {quand(d.recueLe).toLowerCase()} · <span className={st.couleur}>{st.libelle}</span>
              </p>
              <p className="m-t">« {d.message} »</p>
              {d.reponse ? (
                <p className="fb-reponse">
                  <b>Notre réponse, le {dateCourte(d.reponduLe ?? d.recueLe, false)} :</b> {d.reponse}
                </p>
              ) : null}
            </div>
            <div className="fb-actions">
              {d.statut !== "repondue" && peut ? (
                <button type="button" className="m-btn m-btn--petit" onClick={() => setEnCours(d)} aria-label={`Répondre à ${p?.nom} : ${d.titre}`}>
                  Répondre
                </button>
              ) : null}
            </div>
          </div>
        );
      })}
      <Dialogue
        ouvert={!!enCours}
        titre={enCours ? `Répondre à ${b?.nom} : ${enCours.titre.toLowerCase()}` : ""}
        onFermer={fermer}
        pied={
          <>
            <button type="button" className="m-btn" onClick={fermer}>
              Revenir sans répondre
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              aria-disabled={court}
              onClick={() => {
                setTouche(true);
                if (court || !enCours) return;
                decider({ type: "repondreDemandeBailleur", demandeId: enCours.id, reponse: reponse.trim() }, `Réponse envoyée à ${b?.contact.prenom} ${b?.contact.nom}. Merci de prendre soin de nos partenaires.`);
                fermer();
              }}
            >
              Envoyer la réponse
            </button>
          </>
        }
      >
        {enCours ? (
          <>
            <div className="m-recap">
              <p className="m-lab">
                {b?.contact.prenom} {b?.contact.nom}, {b?.nom}
              </p>
              <p>« {enCours.message} »</p>
            </div>
            <div className="m-champ">
              <label htmlFor={idR}>Votre réponse</label>
              <textarea
                id={idR}
                className="m-in"
                rows={4}
                value={reponse}
                onChange={(e) => setReponse(e.target.value)}
                onBlur={() => setTouche(true)}
                aria-invalid={touche && court}
                aria-describedby={touche && court ? `${idR}-e` : undefined}
              />
              {touche && court ? (
                <p className="m-erreur" id={`${idR}-e`}>
                  Quelques phrases suffisent : elles montrent au partenaire que sa question a été entendue.
                </p>
              ) : null}
            </div>
          </>
        ) : null}
      </Dialogue>
    </section>
  );
}

function ListePartenaires() {
  const m = useMonde();
  return (
    <section className="m-card" aria-label="Partenaires invités et actifs">
      {m.bailleurs.map((b) => {
        const stats = b.programmes.map((p) => M.statsProgramme(m, p));
        const jeunes = stats.reduce((a, s) => a + s.jeunes, 0);
        return (
          <div key={b.id} className="fb-ligne">
            <Visage texte={initialesNom(b.nom)} nom={b.nom} teinte="j" decoratif />
            <div>
              <p className="m-n">{b.nom}</p>
              <p className="m-t">
                {b.contact.prenom} {b.contact.nom}
                {b.contact.fonction ? `, ${b.contact.fonction.toLowerCase()}` : ""} · {b.contact.email}
              </p>
              <p className="m-t">
                {b.programmes.length
                  ? `${b.programmes.length} programme${b.programmes.length > 1 ? "s" : ""} soutenu${b.programmes.length > 1 ? "s" : ""}, ${nombre(jeunes)} jeunes émargés`
                  : "Aucun programme pour l'instant"}
              </p>
            </div>
            <span className={`m-st ${b.statut === "actif" ? "m-ok" : "m-doux"}`}>
              {b.statut === "actif" ? `Actif depuis le ${dateCourte(b.activeLe ?? b.inviteLe, false)}` : `Invité le ${dateCourte(b.inviteLe, false)}`}
            </span>
          </div>
        );
      })}
    </section>
  );
}

function RapportsPartenaires() {
  const m = useMonde();
  return (
    <section className="m-card" aria-label="Rapports publiés">
      {m.rapports.length === 0 ? <p className="fb-vide">Aucun rapport publié pour l&apos;instant.</p> : null}
      {m.rapports.map((r) => (
        <div key={r.id} className="fb-ligne">
          <span className="m-ico" aria-hidden="true">
            <Icon name="rapports" size={18} />
          </span>
          <div>
            <p className="m-n">
              {r.titre} · {r.perimetre}
            </p>
            <p className="m-t">
              Pour {r.pour} : {nombre(r.jeunes)} jeunes, {M.pct(r.presence)} de présence, {M.note1(r.note)} sur 5
            </p>
          </div>
          <span className="m-st m-ok">Publié le {dateCourte(r.publieLe, false)}</span>
        </div>
      ))}
      <Link href="/fondation/rapports" className="m-btn m-btn--petit" style={{ marginTop: 12 }}>
        Préparer un rapport
      </Link>
    </section>
  );
}

const VIDE_INVITATION = { nom: "", prenom: "", nomContact: "", fonction: "", email: "" };

type ChampInvit = "nom" | "prenom" | "nomContact" | "email";

function InviterPartenaire({ ouvert, onFermer, onInvite }: { ouvert: boolean; onFermer: () => void; onInvite: () => void }) {
  const m = useMonde();
  const decider = useDecider();
  const id = useId();
  const vide = VIDE_INVITATION;
  const [f, setF] = useState(vide);
  const [touches, setTouches] = useState<Set<ChampInvit>>(new Set());
  const [envoye, setEnvoye] = useState(false);
  const existe = m.bailleurs.some((b) => b.nom.trim().toLowerCase() === f.nom.trim().toLowerCase());
  const erreurs: Record<ChampInvit, string> = {
    nom: !f.nom.trim() ? "Le nom de l'organisation est nécessaire." : existe ? "Ce partenaire est déjà invité : retrouvez-le dans l'onglet Partenaires." : "",
    prenom: f.prenom.trim() ? "" : "Le prénom de la personne invitée.",
    nomContact: f.nomContact.trim() ? "" : "Son nom de famille.",
    email: /^\S+@\S+\.\S+$/.test(f.email.trim()) ? "" : "Une adresse e-mail complète, comme prenom@organisation.sn.",
  };
  const ok = Object.values(erreurs).every((x) => !x);
  const voir = (k: ChampInvit) => (envoye || touches.has(k)) && !!erreurs[k];
  const champ = (k: ChampInvit | "fonction", libelle: string, type = "text") => {
    const err = k !== "fonction" && voir(k);
    return (
      <div className="m-champ">
        <label htmlFor={`${id}-${k}`}>{libelle}</label>
        <input
          id={`${id}-${k}`}
          className="m-in"
          type={type}
          value={f[k]}
          onChange={(e) => setF({ ...f, [k]: e.target.value })}
          onBlur={() => k !== "fonction" && setTouches((t) => new Set(t).add(k))}
          aria-invalid={err || undefined}
          aria-describedby={err ? `${id}-${k}-e` : undefined}
        />
        {err ? (
          <p className="m-erreur" id={`${id}-${k}-e`}>
            {erreurs[k as ChampInvit]}
          </p>
        ) : null}
      </div>
    );
  };
  // Fonction stable : la fenêtre ne redonne pas le focus au premier champ à chaque frappe.
  const fermer = useCallback(() => {
    setF(VIDE_INVITATION);
    setTouches(new Set());
    setEnvoye(false);
    onFermer();
  }, [onFermer]);

  return (
    <Dialogue
      ouvert={ouvert}
      titre="Inviter un partenaire"
      onFermer={fermer}
      pied={
        <>
          <button type="button" className="m-btn" onClick={fermer}>
            Revenir sans inviter
          </button>
          <button
            type="button"
            className="m-btn m-btn--accent"
            aria-disabled={!ok}
            onClick={() => {
              setEnvoye(true);
              if (!ok) return;
              decider(
                { type: "inviterBailleur", nom: f.nom, prenom: f.prenom, nomContact: f.nomContact, fonction: f.fonction, email: f.email },
                `Invitation envoyée à ${f.prenom.trim()} ${f.nomContact.trim()}, ${f.nom.trim()}. Merci de faire grandir le cercle.`,
              );
              onInvite();
              fermer();
            }}
          >
            Envoyer l&apos;invitation
          </button>
        </>
      }
    >
      <p className="m-note">
        La personne reçoit un lien personnel, valable 7 jours. Son espace ne montre que des chiffres agrégés : jamais le nom d&apos;un élève.
      </p>
      {champ("nom", "Organisation")}
      <div className="m-row">
        <div style={{ flex: "1 1 180px" }}>{champ("prenom", "Prénom")}</div>
        <div style={{ flex: "1 1 180px" }}>{champ("nomContact", "Nom")}</div>
      </div>
      {champ("fonction", "Fonction (facultatif)")}
      {champ("email", "E-mail", "email")}
    </Dialogue>
  );
}
