"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { VisageTisseur } from "@/components/demo";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { ajouterHeures, dateLongue, heure } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DOMAINES, type Domaine } from "@/lib/demo/monde";
import { Vide } from "@/components/etats";
import { useEtablissement } from "@/lib/demo/etablissement";

const THEMES: { theme: string; domaine: Domaine }[] = [
  { theme: "Métiers de la santé", domaine: "sante" },
  { theme: "Droit et insertion", domaine: "droit" },
  { theme: "Atelier CV et entretien", domaine: "rh" },
  { theme: "Métiers du numérique", domaine: "numerique" },
  { theme: "Vivre d'un métier artistique", domaine: "arts" },
  { theme: "Créer son entreprise", domaine: "entrepreneuriat" },
];


// Maquettes de référence : design/screens/universite__Demande.jpg, UnivDemande3.jpg et UnivDemande4.jpg
// Demande en 2 étapes : le besoin, puis le tisseur et l'envoi. L'établissement et le référent viennent du compte.
export function DemandeUniversite({ base = "/etablissement/demandes" }: { base?: string }) {
  const etablissementId = useEtablissement().id;
  const ETAB = etablissementId;
  const m = useMonde();
  const decider = useDecider();
  const router = useRouter();
  const params = useSearchParams();
  const ids = { theme: useId(), places: useId(), date: useId(), debut: useId(), duree: useId(), prec: useId(), doc: useId(), niveau: useId() };
  const e = M.etablissement(m, ETAB);
  const ref = M.referentDe(m, ETAB);
  const souhaite = params.get("tisseur");
  const [etape, setEtape] = useState(souhaite ? 1 : 1);
  const [theme, setTheme] = useState(souhaite ? THEMES.find((t) => M.tisseur(m, souhaite)?.domaines.includes(t.domaine))?.theme ?? "" : "");
  const ecole = M.etablissement(m, etablissementId).type !== "universite";
  const [publicType, setPublicType] = useState(ecole ? "Une classe entière" : "Une promotion entière");
  const [niveau, setNiveau] = useState(ecole ? "Terminale S1" : "Licence 2");
  const [places, setPlaces] = useState(ecole ? "30" : "40");
  const [date, setDate] = useState("2026-12-17");
  const [debut, setDebut] = useState("15:00");
  const [duree, setDuree] = useState("1.5");
  const [precisions, setPrecisions] = useState("");
  const [doc, setDoc] = useState("");
  const [choix, setChoix] = useState<"fondation" | "etablissement">(souhaite ? "etablissement" : "fondation");
  const [tisseurId, setTisseurId] = useState(souhaite ?? "");
  const [accord, setAccord] = useState(false);
  const [touche, setTouche] = useState(false);

  const domaine = THEMES.find((t) => t.theme === theme)?.domaine ?? "rh";
  const erreurs = {
    theme: !theme ? "Choisissez un thème : il aide la Fondation à trouver le bon tisseur." : "",
    places: !(Number(places) > 0) ? "Indiquez un nombre de places, même approximatif." : "",
    date: !date || date <= "2026-11-27" ? "Choisissez une date à partir du 28 novembre, pour laisser le temps de préparer." : "",
  };
  const etape1Ok = !erreurs.theme && !erreurs.places && !erreurs.date;
  const iso = `${date}T${debut}`;
  const catalogue = M.tisseursValides(m)
    .map((t) => ({ t, d: M.distanceKm(e, t), ok: t.domaines.includes(domaine) }))
    .sort((a, b) => Number(b.ok) - Number(a.ok) || a.d - b.d);
  const choisi = M.tisseur(m, tisseurId);
  const pret = etape1Ok && accord && (choix === "fondation" || !!choisi);

  const envoyer = () => {
    const max = Math.max(...m.demandes.map((d) => Number(d.id)).filter((n) => !Number.isNaN(n)));
    const id = String(max + 1).padStart(4, "0");
    decider(
      {
        type: "creerDemande",
        acteur: { nom: `${ref.affichage}, ${e.sigle}`, espace: "etablissement" },
        demande: {
          origine: ecole ? "ecole" : "universite", etablissementId: ETAB, theme, domaine, public: `${publicType}, ${niveau}`, places: Number(places),
          date: iso, fin: ajouterHeures(iso, Number(duree)), lieu: e.lieuHabituel, precisions, documents: doc ? [doc] : [],
          choix, tisseurSouhaiteId: choix === "etablissement" ? tisseurId : undefined,
        },
      },
      `Merci, votre demande est entre de bonnes mains. ${M.contactFondation(m).prenom} vous répond sous 48 h.`,
    );
    router.push(ecole ? `/etablissement/demandes/${id}` : `/etablissement/demandes/nouvelle/envoyee?id=${id}`);
  };

  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href={base}>{ecole ? "Sessions" : "Mes demandes"}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nouvelle demande</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">
            {e.nom}, {ref.affichage}
          </p>
          <h1 className="m-h1">Demander une session</h1>
          <p className="m-sous">{ecole ? "Les élèves restent sous votre responsabilité : la Fondation ne reçoit ni leurs noms ni leurs coordonnées. " : ""}Deux étapes, cinq minutes. La Fondation étudie votre demande et trouve le tisseur le plus juste.</p>
        </div>
      </header>
      <div>
        <p className="m-lab" style={{ marginBottom: 10 }}>
          Étape {etape} sur 2
        </p>
        <ol className="m-steps" aria-label="Progression">
          <li data-e={etape === 1 ? "cours" : "fait"} aria-current={etape === 1 ? "step" : undefined}>
            Le besoin
          </li>
          <li data-e={etape === 2 ? "cours" : "avenir"} aria-current={etape === 2 ? "step" : undefined}>
            Le tisseur et l&apos;envoi
          </li>
        </ol>
      </div>

      {etape === 1 ? (
        <form
          className="m-card m-form"
          style={{ padding: 28, maxWidth: 820 }}
          noValidate
          onSubmit={(ev) => {
            ev.preventDefault();
            setTouche(true);
            if (etape1Ok) {
              setTouche(false);
              setEtape(2);
              window.scrollTo({ top: 0 });
            }
          }}
        >
          <div className="m-champ">
            <label htmlFor={ids.theme}>Thème de la session</label>
            <select id={ids.theme} className="m-in" value={theme} onChange={(x) => setTheme(x.target.value)} aria-invalid={touche && !!erreurs.theme} aria-describedby={`${ids.theme}-e`}>
              <option value="">Choisissez un thème</option>
              {THEMES.map((t) => (
                <option key={t.theme}>{t.theme}</option>
              ))}
            </select>
            {touche && erreurs.theme ? <p className="m-erreur" id={`${ids.theme}-e`}>{erreurs.theme}</p> : <p className="m-aide" id={`${ids.theme}-e`}>Votre thème n&apos;y est pas ? Choisissez le plus proche et précisez plus bas.</p>}
          </div>
          <fieldset className="m-fs">
            <legend>Public concerné</legend>
            <div className="m-row">
              {(ecole ? ["Une classe entière", "Un groupe d'élèves volontaires"] : ["Une promotion entière", "Un petit groupe d'étudiants"]).map((p) => (
                <label key={p} className="m-radio" style={{ flex: "1 1 220px" }}>
                  <input type="radio" name="public" checked={publicType === p} onChange={() => setPublicType(p)} />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor={ids.niveau}>{ecole ? "Classe" : "Niveau ou filière"}</label>
              <input id={ids.niveau} className="m-in" value={niveau} onChange={(x) => setNiveau(x.target.value)} />
            </div>
            <div className="m-champ" style={{ flex: "1 1 120px" }}>
              <label htmlFor={ids.places}>{ecole ? "Nombre d'élèves" : "Places"}</label>
              <input id={ids.places} className="m-in" inputMode="numeric" value={places} onChange={(x) => setPlaces(x.target.value.replace(/\D/g, ""))} aria-invalid={touche && !!erreurs.places} />
              {touche && erreurs.places ? <p className="m-erreur">{erreurs.places}</p> : null}
            </div>
          </div>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor={ids.date}>Date souhaitée</label>
              <input id={ids.date} className="m-in" type="date" value={date} min="2026-11-28" onChange={(x) => setDate(x.target.value)} aria-invalid={touche && !!erreurs.date} />
              {touche && erreurs.date ? <p className="m-erreur">{erreurs.date}</p> : null}
            </div>
            <div className="m-champ" style={{ flex: "1 1 140px" }}>
              <label htmlFor={ids.debut}>Heure de début</label>
              <input id={ids.debut} className="m-in" type="time" value={debut} onChange={(x) => setDebut(x.target.value)} />
            </div>
            <div className="m-champ" style={{ flex: "1 1 140px" }}>
              <label htmlFor={ids.duree}>Durée</label>
              <select id={ids.duree} className="m-in" value={duree} onChange={(x) => setDuree(x.target.value)}>
                <option value="1">1 h</option>
                <option value="1.5">1 h 30</option>
                <option value="2">2 h</option>
              </select>
            </div>
          </div>
          <p className="m-aide" style={{ marginTop: -12 }}>
            Heure de Dakar. Lieu habituel : {e.lieuHabituel}.
          </p>
          <div className="m-champ">
            <label htmlFor={ids.prec}>Précisions pour la Fondation (facultatif)</label>
            <textarea id={ids.prec} className="m-in" rows={4} value={precisions} onChange={(x) => setPrecisions(x.target.value)} />
            <p className="m-aide">Ce que vivent vos étudiants, leurs questions, ce que vous aimeriez qu&apos;ils retiennent.</p>
          </div>
          <div className="m-champ">
            <label htmlFor={ids.doc}>Document utile (facultatif)</label>
            <input id={ids.doc} className="m-in" type="file" accept=".pdf,.doc,.docx" onChange={(x) => setDoc(x.target.files?.[0]?.name ?? "")} style={{ paddingTop: 10 }} />
          </div>
          <div className="m-actions-fixes">
            <Link href={base} className="m-btn">
              Revenir {ecole ? "aux sessions" : "à mes demandes"}
            </Link>
            <button type="submit" className="m-btn m-btn--accent">
              Continuer vers le tisseur
            </button>
          </div>
        </form>
      ) : (
        <div className="m-grid" style={{ alignItems: "flex-start" }}>
          <div style={{ flex: "2 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <fieldset className="m-card m-fs" style={{ display: "flex", flexDirection: "column", gap: 12, margin: 0 }}>
              <legend className="m-lab" style={{ float: "left", marginBottom: 8 }}>
                Qui viendra parler à vos {ecole ? "élèves" : "étudiants"} ?
              </legend>
              <label className="m-radio">
                <input type="radio" name="choix" checked={choix === "fondation"} onChange={() => setChoix("fondation")} />
                <span>
                  <b>Laisser la Fondation choisir</b>
                  <span className="m-note" style={{ display: "block" }}>
                    Recommandé : Awa choisit un tisseur de {DOMAINES[domaine].toLowerCase()} disponible et proche de {e.ville}.
                  </span>
                </span>
              </label>
              <label className="m-radio">
                <input type="radio" name="choix" checked={choix === "etablissement"} onChange={() => setChoix("etablissement")} />
                <span>
                  <b>Choisir dans le catalogue</b>
                  <span className="m-note" style={{ display: "block" }}>
                    La Fondation vérifie ses disponibilités et le sollicite pour vous.
                  </span>
                </span>
              </label>
            </fieldset>
            {choix === "etablissement" ? (
              <fieldset className="k-list" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend className="m-vh">Choisir un tisseur</legend>
                {catalogue.length === 0 ? (
                  <Vide titre="Aucun tisseur disponible pour l'instant" texte="Laissez la Fondation choisir pour vous : elle trouvera le bon profil." />
                ) : null}
                {catalogue.map(({ t, d, ok }) => (
                  <label key={t.id} className="k-card" aria-current={tisseurId === t.id ? "true" : undefined} style={{ cursor: "pointer" }}>
                    <VisageTisseur t={t} taille="l" decoratif />
                    <span>
                      <input type="radio" name="tisseur" className="m-vh" checked={tisseurId === t.id} onChange={() => setTisseurId(t.id)} />
                      <b>{M.nomComplet(t)}</b>
                      <small>
                        {t.metierLong} · {ok ? "Correspond au thème" : "Autre domaine"}
                      </small>
                      <small>Créneaux ouverts : {t.disponibilite}</small>
                    </span>
                    <span className="k-km">
                      {d}
                      <small> km</small>
                    </span>
                  </label>
                ))}
              </fieldset>
            ) : null}
          </div>
          <aside className="m-card" style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="m-lab">Récapitulatif</p>
            <dl className="m-dl">
              <dt>Établissement</dt>
              <dd>{e.nom}</dd>
              <dt>Thème</dt>
              <dd>{theme}</dd>
              <dt>Public</dt>
              <dd>
                {publicType}, {niveau}, {places} places
              </dd>
              <dt>Date</dt>
              <dd>
                {dateLongue(iso)} à {heure(ajouterHeures(iso, Number(duree)))}
              </dd>
              <dt>Tisseur</dt>
              <dd>{choix === "fondation" ? "La Fondation choisit" : choisi ? M.nomComplet(choisi) : "À choisir"}</dd>
            </dl>
            <label className="m-check" style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <input type="checkbox" checked={accord} onChange={(x) => setAccord(x.target.checked)} style={{ width: 20, height: 20, marginTop: 2 }} />
              <span>J&apos;accepte que la Fondation relaie les échanges avec le tisseur. Aucune coordonnée n&apos;est partagée avant la validation de la session.</span>
            </label>
            <div className="m-actions-fixes">
              <button type="button" className="m-btn" onClick={() => setEtape(1)}>
                Modifier le besoin
              </button>
              <button type="button" className="m-btn m-btn--accent" disabled={!pret} onClick={envoyer} title={!pret ? (!accord ? "Cochez l'accord de relais pour envoyer." : "Choisissez un tisseur ou laissez la Fondation choisir.") : undefined}>
                Envoyer la demande à la Fondation
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

// Maquette de référence : design/screens/universite__UnivConfirmation.jpg
export function DemandeEnvoyee() {
  const m = useMonde();
  const params = useSearchParams();
  const d = M.demande(m, params.get("id") ?? "") ?? [...m.demandes].reverse()[0];
  const awa = M.contactFondation(m);
  return (
    <section className="m-card m-vide" style={{ maxWidth: 640, margin: "40px auto 0", padding: "48px 40px" }}>
      <h1 className="m-h1">Merci, votre demande est entre de bonnes mains</h1>
      <p style={{ fontSize: 16, lineHeight: "24px" }}>
        {M.nomComplet(awa)} l&apos;étudie et vous répond sous 48 h, sur la plateforme et par e-mail. Demande n° {d.id}, « {d.theme} ».
      </p>
      <div className="m-delai">Réponse au plus tard le {dateLongue(ajouterHeures(d.recueLe, 48))}</div>
      <Link href={`/etablissement/demandes/${d.id}`} className="m-btn m-btn--accent">
        Suivre ma demande
      </Link>
    </section>
  );
}
