"use client";

// Profil du tisseur, lu et modifié dans l'état de démo, et proposition d'intervention à la Fondation.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { VisageTisseur } from "@/components/demo";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { DOMAINES } from "@/lib/demo/monde";
import * as M from "@/lib/moteur";
import { MOI } from "./accueil";

const MAX = 300;
const JOURS_COURTS: Record<string, string> = { lundi: "Lun", mardi: "Mar", mercredi: "Mer", jeudi: "Jeu", vendredi: "Ven", samedi: "Sam" };

/** « Libre le mardi et le vendredi » à partir des jours cochés. */
function phraseJours(jours: string[]) {
  const l = M.JOURS_SEMAINE.filter((j) => jours.includes(j));
  if (!l.length) return "À préciser avec la Fondation";
  return `Libre le ${l.length === 1 ? l[0] : `${l.slice(0, -1).join(", le ")} et le ${l[l.length - 1]}`}`;
}

// Maquette de référence : design/screens/intervenant__IntProfil.jpg
export function ProfilTisseur() {
  const m = useMonde();
  const decider = useDecider();
  const t = M.tisseur(m, MOI)!;
  const pape = M.membreParRole(m, "fondation_intervenants") ?? M.contactFondation(m);
  const [metier, setMetier] = useState(t.metierLong);
  const [bio, setBio] = useState(t.presentation);
  const [jours, setJours] = useState<string[]>(M.joursDe(t));
  const [dispo, setDispo] = useState(t.disponibilite);
  const [prefs, setPrefs] = useState(t.preferences ?? { propositionsEmail: true, visible: true, pause: false });
  // L'état restauré après l'hydratation remplace les valeurs initiales.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- formulaire resynchronisé avec l'état restauré */
    setMetier(t.metierLong);
    setBio(t.presentation);
    setJours(M.joursDe(t));
    setDispo(t.disponibilite);
    setPrefs(t.preferences ?? { propositionsEmail: true, visible: true, pause: false });
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [t]);
  const trop = bio.length > MAX;
  const vide = !bio.trim();
  const erreur = vide ? "Quelques mots suffisent pour donner envie aux jeunes." : trop ? `${bio.length - MAX} caractères de trop.` : null;
  const PREFS = [
    { cle: "propositionsEmail" as const, texte: "Recevoir les propositions par e-mail" },
    { cle: "visible" as const, texte: "Visible dans le catalogue" },
    { cle: "pause" as const, texte: "Je fais une pause" },
  ];
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Votre fil</p>
          <h1 className="m-h1">Votre profil de tisseur de destin</h1>
          <p className="m-sous">Ce que voient les universités dans le catalogue. Vos coordonnées restent connues de la Fondation seule.</p>
        </div>
        <div className="m-btns">
          <Link href="/universite/intervenants" className="m-btn">
            Voir comme une université
          </Link>
          <button type="submit" form="profil-tisseur" className="m-btn m-btn--accent">
            Enregistrer mon profil
          </button>
        </div>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <form
          id="profil-tisseur"
          className="m-card m-form"
          style={{ flex: "2 1 520px", padding: 28, minWidth: 0 }}
          aria-label="Profil"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (erreur) return document.getElementById("pr-bio")?.focus();
            decider(
              { type: "majProfilTisseur", tisseurId: t.id, metierLong: metier.trim(), presentation: bio.trim(), disponibilite: dispo.trim() || phraseJours(jours), jours, preferences: prefs, acteur: { nom: M.nomComplet(t), espace: "intervenant" } },
              `Merci ${t.prenom}, votre profil est à jour.`,
            );
          }}
        >
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <VisageTisseur t={t} taille="xl" />
            <p className="m-aide">Pour changer de photo, envoyez-la à {M.nomComplet(pape)}, qui la met en ligne.</p>
          </div>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 240px" }}>
              <label htmlFor="pr-nom">Prénom et nom</label>
              <input className="m-in" id="pr-nom" value={M.nomComplet(t)} readOnly aria-describedby="pr-nom-aide" />
              <p className="m-aide" id="pr-nom-aide">
                Vérifié par la Fondation.
              </p>
            </div>
            <div className="m-champ" style={{ flex: "1 1 240px" }}>
              <label htmlFor="pr-metier">Métier</label>
              <input className="m-in" id="pr-metier" value={metier} onChange={(e) => setMetier(e.target.value)} />
            </div>
          </div>
          <div className="m-champ">
            <label htmlFor="pr-bio">Présentation</label>
            <textarea className="m-in" id="pr-bio" value={bio} onChange={(e) => setBio(e.target.value)} aria-invalid={erreur ? true : undefined} aria-describedby={`pr-bio-aide${erreur ? " pr-bio-err" : ""}`} />
            <p className="m-aide" id="pr-bio-aide">
              {bio.length} sur {MAX} caractères.
            </p>
            {erreur ? (
              <p className="m-erreur" id="pr-bio-err">
                {erreur}
              </p>
            ) : null}
          </div>
          <div className="m-champ">
            <span className="m-l2">Thèmes</span>
            <div className="m-tags">
              {t.domaines.map((d) => (
                <span key={d} className="m-tag">
                  {DOMAINES[d]}
                </span>
              ))}
            </div>
            <p className="m-aide">Les thèmes sont fixés avec la Fondation, d&apos;après votre métier.</p>
          </div>
          <fieldset className="m-champ" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="m-l2">Disponibilités</legend>
            <div className="m-pills" role="group" aria-label="Jours">
              {M.JOURS_SEMAINE.map((j) => (
                <button
                  key={j}
                  type="button"
                  aria-pressed={jours.includes(j)}
                  aria-label={j}
                  onClick={() => {
                    const n = jours.includes(j) ? jours.filter((x) => x !== j) : [...jours, j];
                    setJours(n);
                    setDispo(phraseJours(n));
                  }}
                >
                  {JOURS_COURTS[j]}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="m-champ">
            <label htmlFor="pr-dispo">Vos disponibilités, en une phrase</label>
            <input className="m-in" id="pr-dispo" value={dispo} onChange={(e) => setDispo(e.target.value)} aria-describedby="pr-dispo-aide" />
            <p className="m-aide" id="pr-dispo-aide">
              La Fondation la lit avant de vous proposer une session.
            </p>
          </div>
        </form>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <p className="m-lab" style={{ marginBottom: 8 }}>
              Préférences
            </p>
            {PREFS.map((x) => (
              <label key={x.cle} className="m-switch">
                <span>{x.texte}</span>
                <input type="checkbox" form="profil-tisseur" checked={prefs[x.cle]} onChange={(e) => setPrefs((p) => ({ ...p, [x.cle]: e.target.checked }))} />
              </label>
            ))}
            <p className="m-aide">Enregistrées avec votre profil.</p>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className="m-lab">Coordonnées</p>
            <p className="m-aide">Connues de la Fondation seule, jamais transmises aux établissements ni aux jeunes.</p>
            <p>Pour les changer, écrivez à {M.nomComplet(pape)}, qui suit les tisseurs.</p>
          </section>
        </aside>
      </div>
    </>
  );
}

const FORMATS = ["Conférence", "Atelier", "Panel"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin"];
const PERIODES = MOIS.map((mois, i) => ({ code: `2027-${String(i + 1).padStart(2, "0")}`, libelle: `${mois[0].toUpperCase()}${mois.slice(1)} 2027` }));
const CLE = "fm-proposition-tisseur";

// Maquette de référence : design/screens/intervenant__IntProposer.jpg
export function ProposerIntervention() {
  const m = useMonde();
  const router = useRouter();
  const decider = useDecider();
  const t = M.tisseur(m, MOI)!;
  const univs = m.etablissements.filter((e) => e.type === "universite" && e.statutCompte === "valide");
  const [f, setF] = useState({ etab: "", sujet: "", format: "", periode: "", places: "", objectif: "" });
  const [tente, setTente] = useState(false);
  const [garde, setGarde] = useState(false);
  useEffect(() => {
    try {
      const b = sessionStorage.getItem(CLE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- brouillon relu après l'hydratation
      if (b) setF(JSON.parse(b));
    } catch {}
  }, []);
  const maj = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((x) => ({ ...x, [k]: e.target.value }));
  const n = Number(f.places);
  const erreurs: Record<string, string | null> = {
    "ip-sujet": f.sujet.trim() ? null : "Donnez un titre à votre intervention.",
    "ip-format": f.format ? null : "Choisissez un format.",
    "ip-periode": f.periode ? null : "Choisissez une période.",
    "ip-places": Number.isInteger(n) && n >= 5 && n <= 300 ? null : "Indiquez un nombre entre 5 et 300.",
  };
  const err = (k: string) => (tente ? erreurs[k] : null);
  const decrit = (k: string) => (err(k) ? `${k}-err` : undefined);
  const errEl = (k: string) => (err(k) ? <p className="m-erreur" id={`${k}-err`}>{err(k)}</p> : null);
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/intervenant/propositions">Propositions</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Proposer une intervention</span>
      </nav>
      <header>
        <h1 className="m-h1">Proposer une intervention</h1>
        <p className="m-sous">Vous souhaitez intervenir dans une université ? La Fondation étudie votre idée et vous répond sous 48 à 72 h. Merci de donner encore de votre temps.</p>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <form
          className="m-card m-form"
          style={{ flex: "2 1 520px", padding: 28, minWidth: 0 }}
          aria-label="Proposition d'intervention"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setTente(true);
            const premier = Object.keys(erreurs).find((k) => erreurs[k]);
            if (premier) return document.getElementById(premier === "ip-format" ? "ip-format-0" : premier)?.focus();
            decider(
              { type: "proposerIntervention", tisseurId: t.id, etablissementId: f.etab || undefined, theme: f.sujet.trim(), format: f.format, periode: f.periode, places: n, objectif: f.objectif.trim(), acteur: { nom: M.nomComplet(t), espace: "intervenant" } },
              `Merci ${t.prenom}, votre proposition est arrivée à la Fondation.`,
            );
            try {
              sessionStorage.removeItem(CLE);
            } catch {}
            router.push("/intervenant/propositions");
          }}
        >
          <div className="m-champ">
            <label htmlFor="ip-etab">Université souhaitée</label>
            <select className="m-in" id="ip-etab" value={f.etab} onChange={maj("etab")}>
              <option value="">Peu importe, la Fondation choisit</option>
              {univs.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nom}
                </option>
              ))}
            </select>
          </div>
          <div className="m-champ">
            <label htmlFor="ip-sujet">Sujet</label>
            <input className="m-in" id="ip-sujet" value={f.sujet} onChange={maj("sujet")} aria-invalid={err("ip-sujet") ? true : undefined} aria-describedby={decrit("ip-sujet")} />
            {errEl("ip-sujet")}
          </div>
          <fieldset className="m-fs" aria-describedby={decrit("ip-format")}>
            <legend>Format</legend>
            <div className="m-row">
              {FORMATS.map((x, i) => (
                <label key={x} className="m-radio" style={{ flex: "1 1 160px" }}>
                  <input type="radio" id={`ip-format-${i}`} name="ip-format" checked={f.format === x} onChange={() => setF((y) => ({ ...y, format: x }))} />
                  {x}
                </label>
              ))}
            </div>
            {errEl("ip-format")}
          </fieldset>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor="ip-periode">Période</label>
              <select className="m-in" id="ip-periode" value={f.periode} onChange={maj("periode")} aria-invalid={err("ip-periode") ? true : undefined} aria-describedby={decrit("ip-periode")}>
                <option value="">Choisir</option>
                {PERIODES.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.libelle}
                  </option>
                ))}
              </select>
              {errEl("ip-periode")}
            </div>
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor="ip-places">Nombre d&apos;étudiants idéal</label>
              <input className="m-in" id="ip-places" inputMode="numeric" value={f.places} onChange={maj("places")} aria-invalid={err("ip-places") ? true : undefined} aria-describedby={decrit("ip-places")} />
              {errEl("ip-places")}
            </div>
          </div>
          <div className="m-champ">
            <label htmlFor="ip-objectif">Ce que les étudiants vont en retirer (facultatif)</label>
            <textarea className="m-in" id="ip-objectif" value={f.objectif} onChange={maj("objectif")} />
          </div>
          <hr className="m-sep" />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, flexWrap: "wrap" }}>
            <button
              type="button"
              className="m-btn"
              onClick={() => {
                try {
                  sessionStorage.setItem(CLE, JSON.stringify(f));
                } catch {}
                setGarde(true);
              }}
            >
              Enregistrer le brouillon
            </button>
            <button type="submit" className="m-btn m-btn--accent">
              Envoyer à la Fondation
            </button>
          </div>
          <p className="m-vh" role="status">
            {garde ? "Brouillon enregistré sur cet appareil." : ""}
          </p>
          {garde ? <p className="m-aide">Brouillon enregistré sur cet appareil.</p> : null}
        </form>
        <aside style={{ flex: "1 1 300px" }}>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <p className="m-lab">Ce qui se passe ensuite</p>
            <ol className="m-ol">
              <li>La Fondation étudie votre proposition.</li>
              <li>Elle la présente à l&apos;université.</li>
              <li>Vous recevez la date confirmée.</li>
            </ol>
            <div className="m-delai">Réponse sous 48 à 72 h</div>
          </div>
        </aside>
      </div>
    </>
  );
}
