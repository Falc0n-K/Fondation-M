"use client";

// Bêta entreprises : proposer un collaborateur crée une candidature de tisseur (statut « candidature »),
// que la Fondation retrouve dans Réseau, Validations, comme toute candidature.
import Link from "next/link";
import { useId, useState } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte } from "@/lib/dates";
import { DOMAINES, type Domaine, type StatutTisseur } from "@/lib/demo/monde";

/** L'entreprise connectée dans la démo (persona Fatou Kane). */
export const ENTREPRISE_DEMO = "Teranga Digital";

const STATUTS: Record<StatutTisseur, { libelle: string; couleur: string }> = {
  candidature: { libelle: "En validation", couleur: "m-alerte" },
  valide: { libelle: "Validé", couleur: "m-ok" },
  suspendu: { libelle: "Suspendu", couleur: "m-neutre" },
  refuse: { libelle: "Non retenu", couleur: "m-neutre" },
};

type Champ = "prenom" | "nom" | "metier" | "email" | "ville" | "domaines" | "accord";

export function ProposerCollaborateur({ etapes }: { etapes: readonly { titre: string; detail: string }[] }) {
  const m = useMonde();
  const decider = useDecider();
  const id = useId();
  const vide = { civilite: "Madame" as "Madame" | "Monsieur", prenom: "", nom: "", metier: "", email: "", ville: "", apport: "" };
  const [f, setF] = useState(vide);
  const [domaines, setDomaines] = useState<Domaine[]>([]);
  const [accord, setAccord] = useState(false);
  const [touches, setTouches] = useState<Set<Champ>>(new Set());
  const [envoye, setEnvoye] = useState(false);
  const propositions = m.tisseurs.filter((t) => t.proposePar === ENTREPRISE_DEMO);

  const erreurs: Record<Champ, string> = {
    prenom: f.prenom.trim() ? "" : "Son prénom.",
    nom: f.nom.trim() ? "" : "Son nom de famille.",
    metier: f.metier.trim() ? "" : "Le métier qu'elle ou il racontera aux jeunes.",
    email: /^\S+@\S+\.\S+$/.test(f.email.trim()) ? "" : "Une adresse e-mail complète : la Fondation y envoie le lien de candidature.",
    ville: f.ville.trim() ? "" : "La ville, pour proposer des établissements proches.",
    domaines: domaines.length ? "" : "Choisissez au moins un thème.",
    accord: accord ? "" : "Son accord est nécessaire avant que la Fondation la contacte.",
  };
  const voir = (k: Champ) => (envoye || touches.has(k)) && !!erreurs[k];
  const toucher = (k: Champ) => () => setTouches((t) => new Set(t).add(k));
  const err = (k: Champ) =>
    voir(k) ? (
      <p className="m-erreur" id={`${id}-${k}-e`}>
        {erreurs[k]}
      </p>
    ) : null;
  const texte = (k: "prenom" | "nom" | "metier" | "email" | "ville", libelle: string, type = "text") => (
    <div className="m-champ">
      <label htmlFor={`${id}-${k}`}>{libelle}</label>
      <input
        id={`${id}-${k}`}
        className="m-in"
        type={type}
        value={f[k]}
        onChange={(e) => setF({ ...f, [k]: e.target.value })}
        onBlur={toucher(k)}
        aria-invalid={voir(k) || undefined}
        aria-describedby={voir(k) ? `${id}-${k}-e` : undefined}
      />
      {err(k)}
    </div>
  );

  const envoyer = () => {
    setEnvoye(true);
    const premier = (Object.keys(erreurs) as Champ[]).find((k) => erreurs[k]);
    if (premier) {
      document.getElementById(`${id}-${premier}`)?.focus();
      return;
    }
    decider(
      {
        type: "creerCandidature", civilite: f.civilite, prenom: f.prenom.trim(), nom: f.nom.trim(), metier: f.metier.trim(), employeur: ENTREPRISE_DEMO,
        domaine: domaines[0], domaines, ville: f.ville.trim(), presentation: f.apport.trim(), charte: false, proposePar: ENTREPRISE_DEMO, email: f.email.trim(),
      },
      `Merci, ${f.prenom.trim()} ${f.nom.trim()} est proposé à la Fondation. Vous êtes prévenu dès que son profil est validé.`,
    );
    setF(vide);
    setDomaines([]);
    setAccord(false);
    setTouches(new Set());
    setEnvoye(false);
  };

  return (
    <form
      className="f-wrap"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        envoyer();
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
        <section className="f-sec">
          <h2>Qui proposez-vous&nbsp;?</h2>
          <div className="f-3">
            <div className="m-champ">
              <label htmlFor={`${id}-civilite`}>Civilité</label>
              <select id={`${id}-civilite`} className="m-in" value={f.civilite} onChange={(e) => setF({ ...f, civilite: e.target.value as "Madame" | "Monsieur" })}>
                <option>Madame</option>
                <option>Monsieur</option>
              </select>
            </div>
            {texte("prenom", "Prénom")}
            {texte("nom", "Nom")}
          </div>
          <div className="f-2">
            {texte("metier", "Métier")}
            {texte("ville", "Ville")}
          </div>
          {texte("email", "E-mail", "email")}
        </section>
        <section className="f-sec">
          <h2>Pourquoi cette personne&nbsp;?</h2>
          <fieldset className="m-fs" aria-describedby={voir("domaines") ? `${id}-domaines-e` : undefined} style={{ border: 0, padding: 0, margin: 0 }}>
            <legend style={{ fontWeight: 600, marginBottom: 8 }}>Thèmes qu&apos;elle peut aborder</legend>
            <div className="x-chips" id={`${id}-domaines`} tabIndex={-1}>
              {(Object.keys(DOMAINES) as Domaine[]).map((d) => (
                <label key={d} className={domaines.includes(d) ? "on" : ""} style={{ cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    className="m-vh"
                    checked={domaines.includes(d)}
                    onChange={(e) => {
                      setDomaines(e.target.checked ? [...domaines, d] : domaines.filter((x) => x !== d));
                      toucher("domaines")();
                    }}
                  />
                  {DOMAINES[d]}
                </label>
              ))}
            </div>
            {err("domaines")}
          </fieldset>
          <div className="m-champ">
            <label htmlFor={`${id}-apport`}>Ce qu&apos;elle apporterait aux jeunes (facultatif)</label>
            <textarea id={`${id}-apport`} className="m-in" rows={4} value={f.apport} onChange={(e) => setF({ ...f, apport: e.target.value })} />
          </div>
        </section>
        <section className="f-sec">
          <h2>Son accord</h2>
          <label className="m-check" style={{ border: 0, display: "flex", gap: 10, alignItems: "flex-start", minHeight: 44 }}>
            <input
              id={`${id}-accord`}
              type="checkbox"
              checked={accord}
              onChange={(e) => {
                setAccord(e.target.checked);
                toucher("accord")();
              }}
              aria-invalid={voir("accord") || undefined}
              aria-describedby={voir("accord") ? `${id}-accord-e` : undefined}
              style={{ width: 20, height: 20, marginTop: 2 }}
            />
            <span>Cette personne a accepté d&apos;être contactée par la Fondation M.</span>
          </label>
          {err("accord")}
          <p className="m-aide">L&apos;intervention reste bénévole et se fait sur le temps convenu avec votre entreprise.</p>
        </section>
        <div className="m-actions-fixes">
          <Link href="/entreprise" className="m-btn">
            Revenir à l&apos;accueil
          </Link>
          <button type="submit" className="m-btn m-btn--accent">
            Envoyer à la Fondation
          </button>
        </div>
      </div>
      <aside className="f-aside">
        <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p className="m-lab">Ce qui se passe ensuite</p>
          <ol className="p-tl">
            {etapes.map((x) => (
              <li key={x.titre}>
                <b>{x.titre}</b>
                <small>{x.detail}</small>
              </li>
            ))}
          </ol>
        </div>
        <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 8 }} aria-live="polite">
          <p className="m-lab">Vos propositions</p>
          {propositions.length === 0 ? <p className="m-note">Aucune proposition pour l&apos;instant.</p> : null}
          {propositions.map((t) => (
            <div key={t.id} className="m-ligne">
              <p className="m-n">
                {t.prenom} {t.nom}
              </p>
              <p className="m-t">
                {t.metier}, le {dateCourte(t.candidatureLe, false)}
              </p>
              <p className={`m-s ${STATUTS[t.statut].couleur}`}>{STATUTS[t.statut].libelle}</p>
            </div>
          ))}
        </div>
      </aside>
    </form>
  );
}
