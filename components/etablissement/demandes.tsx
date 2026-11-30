"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ContactFondation, DecisionMotivee, Dialogue, StatutDemande, VisageTisseur } from "@/components/demo";
import { FilPartie } from "@/components/messages";
import { FriseDemande } from "@/components/frise";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte, dateLongue, echeance, heure, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { libelleProprietaire, statut as defStatut } from "@/lib/statuts";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import type { Session } from "@/lib/demo/monde";
import { useEtablissement } from "@/lib/demo/etablissement";

const VUES = [
  { slug: "", libelle: "En cours", codes: ["envoyee", "en_recherche", "proposee", "a_confirmer", "planifiee"] },
  { slug: "passees", libelle: "Passées", codes: ["tenue", "evaluee"] },
  { slug: "annulees", libelle: "Annulées", codes: ["annulee"] },
];

/** Liste des demandes d'un établissement (même moteur pour l'Université et l'École). */
export function MesDemandes({ base = "/etablissement/demandes" }: { base?: string }) {
  const etablissementId = useEtablissement().id;
  const m = useMonde();
  const { lire, lien } = useFiltresUrl();
  const vue = VUES.find((v) => v.slug === lire("vue")) ?? VUES[0];
  const toutes = m.demandes.filter((d) => d.etablissementId === etablissementId && d.origine !== "tisseur");
  const liste = toutes.filter((d) => vue.codes.includes(d.statut)).sort((a, b) => (vue.slug ? versMs(b.date) - versMs(a.date) : versMs(a.date) - versMs(b.date)));
  return (
    <>
      <div className="m-filtres" data-gere role="group" aria-label="Filtrer mes demandes">
        {VUES.map((v) => (
          <Link key={v.slug} href={lien({ vue: v.slug || null })} aria-current={vue.slug === v.slug ? "true" : undefined} replace scroll={false}>
            {v.libelle} <i>{toutes.filter((d) => v.codes.includes(d.statut)).length}</i>
          </Link>
        ))}
      </div>
      {liste.length === 0 ? (
        <div className="m-card m-vide">
          <b>{vue.slug ? "Rien ici pour l'instant" : "Aucune demande en cours"}</b>
          <p>Une idée de rencontre pour vos étudiants ? La Fondation s&apos;occupe de trouver le bon tisseur.</p>
          <Link href={`${base}/nouvelle`} className="m-btn m-btn--accent">
            Demander une session
          </Link>
        </div>
      ) : (
        <div className="m-card m-table-wrap">
          <table className="m-table">
            <caption>{liste.length} demandes</caption>
            <thead>
              <tr>
                <th scope="col">Thème</th>
                <th scope="col">Date</th>
                <th scope="col">Tisseur</th>
                <th scope="col">Statut</th>
                <th scope="col">
                  <span className="m-vh">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {liste.map((d) => {
                const t = M.tisseur(m, d.tisseurId);
                return (
                  <tr className="carte-cliquable" key={d.id}>
                    <td>
                      {d.theme}
                      <span className="m-sub">
                        Demande {d.id} · {d.places} places
                      </span>
                    </td>
                    <td data-label="Date">{dateCourte(d.date)}</td>
                    <td data-label="Tisseur">
                      {t && ["a_confirmer", "planifiee", "tenue", "evaluee"].includes(d.statut) ? (
                        <span className="m-who">
                          <VisageTisseur t={t} decoratif />
                          {M.nomComplet(t)}
                        </span>
                      ) : (
                        <span className="m-doux">La Fondation cherche</span>
                      )}
                    </td>
                    <td>
                      <StatutDemande code={d.statut} />
                    </td>
                    <td>
                      <Link href={`${base}/${d.id}`} className={`m-btn m-btn--petit${d.statut === "a_confirmer" ? " m-btn--accent" : ""}`} aria-label={`${d.statut === "a_confirmer" ? "Confirmer" : "Suivre"} la demande ${d.id}`}>
                        {d.statut === "a_confirmer" ? "Confirmer" : d.statut === "tenue" || d.statut === "evaluee" ? "Voir le bilan" : "Suivre"}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/** Mot de remerciement au tisseur, relayé par la Fondation. */
export function Remercier({ s, de, principal = true }: { s: Session; de: string; principal?: boolean }) {
  const m = useMonde();
  const decider = useDecider();
  const t = M.tisseur(m, s.tisseurId);
  const [ouvert, setOuvert] = useState(false);
  const [texte, setTexte] = useState("");
  const id = useId();
  if (!t) return null;
  return (
    <section className="m-card" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <VisageTisseur t={t} taille="xl" decoratif />
      <div style={{ flex: "1 1 240px" }}>
        <p className="m-lab">Venu{t.civilite === "Madame" ? "e" : ""} chez vous le {dateCourte(s.debut, false)}</p>
        <b style={{ fontSize: 18 }}>{M.nomComplet(t)}</b>
        <p className="m-note">{t.metierLong}</p>
        {s.remerciement ? <p className="m-merci" style={{ marginTop: 8 }}>Votre mot : « {s.remerciement} »</p> : null}
      </div>
      {!s.remerciement ? (
        <button type="button" className={principal ? "m-btn m-btn--accent" : "m-btn"} onClick={() => setOuvert(true)}>
          Laisser un mot à {t.prenom.split(" ")[0]}
        </button>
      ) : null}
      <Dialogue
        ouvert={ouvert}
        titre={`Un mot pour ${M.nomComplet(t)}`}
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
                decider({ type: "remercierTisseur", sessionId: s.id, texte: texte.trim(), de }, `Merci. La Fondation transmet votre mot à ${t.prenom.split(" ")[0]}.`);
                setOuvert(false);
              }}
            >
              Envoyer par la Fondation
            </button>
          </>
        }
      >
        <div className="m-champ">
          <label htmlFor={id}>Votre mot de remerciement</label>
          <textarea id={id} className="m-in" rows={4} value={texte} onChange={(x) => setTexte(x.target.value)} />
          <p className="m-aide">La Fondation le relaie tel quel. Aucune coordonnée n&apos;est échangée.</p>
        </div>
      </Dialogue>
    </section>
  );
}

// Maquettes de référence : design/screens/universite__UnivDemandeDetail.jpg et UnivBilan.jpg
export function SuiviDemande({ id, base = "/etablissement/demandes" }: { id: string; base?: string }) {
  const m = useMonde();
  const decider = useDecider();
  // Chaque établissement ne voit que ses propres demandes.
  const proprietaire = useEtablissement().id;
  const trouvee = M.demande(m, id);
  const d = trouvee?.etablissementId === proprietaire ? trouvee : undefined;
  if (!d)
    return (
      <div className="m-vide">
        <b>Cette demande est introuvable</b>
        <Link href={base} className="m-btn">
          Revenir à mes demandes
        </Link>
      </div>
    );
  const e = M.etablissement(m, d.etablissementId);
  const ref = M.referentDe(m, e.id);
  const t = M.tisseur(m, d.tisseurId);
  const s = M.sessionDe(m, d.id);
  const st = defStatut(d.statut);
  const ech = M.echeanceDemande(d);
  const visible = t && ["a_confirmer", "planifiee", "tenue", "evaluee"].includes(d.statut);
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href={base}>Mes demandes</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Demande {d.id}</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Le suivi de votre demande</p>
          <h1 className="m-h1">{d.theme}</h1>
          <p className="m-sous">
            {dateLongue(d.date)} à {heure(d.fin)}, {d.lieu}. <StatutDemande code={d.statut} />
          </p>
        </div>
        <div className="m-btns m-actions-fixes">
          {["envoyee", "en_recherche", "proposee", "a_confirmer", "planifiee"].includes(d.statut) ? (
            <DecisionMotivee
              titre={`Annuler la demande ${d.id} ?`}
              bouton={d.statut === "planifiee" ? "Annuler la session" : "Annuler la demande"}
              destinataire={`${M.nomComplet(M.contactFondation(m))}, Fondation M`}
              confirmer="Annuler et prévenir la Fondation"
              message={(motif) => `Bonjour Awa, nous devons annuler « ${d.theme} » du ${dateCourte(d.date)}. Motif : ${motif} Merci de prévenir le tisseur. ${ref.affichage}.`}
              onConfirmer={(motif) => decider({ type: "annulerDemande", demandeId: d.id, motif, acteur: { nom: `${ref.affichage}, ${e.sigle}`, espace: "etablissement" } }, `Demande ${d.id} annulée. La Fondation prévient le tisseur.`)}
            />
          ) : null}
          {d.statut === "a_confirmer" ? (
            <button
              type="button"
              className="m-btn m-btn--accent"
              onClick={() => decider({ type: "confirmerCreneau", demandeId: d.id }, `C'est confirmé : ${t ? M.nomComplet(t) : "le tisseur"} vient le ${dateCourte(d.date)}. Merci pour vos étudiants.`)}
            >
              Confirmer le créneau
            </button>
          ) : null}
          {d.statut === "planifiee" && e.type === "universite" ? (
            <Link href="/etablissement/sessions" className="m-btn m-btn--accent">
              Partager le lien aux étudiants
            </Link>
          ) : null}
        </div>
      </header>
      {ech ? (
        <div className="m-delai" style={{ alignSelf: "flex-start", background: "#ece6f3" }}>
          {st.proprietaire === "etablissement" ? "À vous d'agir" : `${libelleProprietaire[st.proprietaire]} s'en occupe`} : {st.action.toLowerCase()}, {echeance(ech)}.
        </div>
      ) : null}
      {d.statut === "annulee" && d.motifAnnulation ? (
        <div className="m-card">
          <p className="m-lab">Pourquoi cette demande est annulée</p>
          <p style={{ marginTop: 6 }}>{d.motifAnnulation}</p>
          {d.historique.at(-1)?.motif?.includes("Suite proposée") ? <p className="m-note">{d.historique.at(-1)?.motif}</p> : null}
          <Link href={`${base}/nouvelle`} className="m-btn m-btn--petit" style={{ marginTop: 10 }}>
            Faire une nouvelle demande
          </Link>
        </div>
      ) : null}
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div style={{ flex: "2 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          {visible && s && s.presents > 0 ? (
            <>
              <Remercier s={s} de={`${ref.affichage}, ${e.sigle}`} />
              <section className="m-card">
                <p className="m-lab">Le bilan</p>
                <div className="m-stats" style={{ marginTop: 10 }}>
                  <div>
                    <span>{e.type === "universite" ? "Étudiants" : "Élèves"} émargés</span>
                    <b>{s.presents}</b>
                  </div>
                  <div>
                    <span>Avis anonymes</span>
                    <b>{M.nbAvis(s)}</b>
                  </div>
                  <div>
                    <span>Note</span>
                    <b>{M.nbAvis(s) >= 5 ? `${M.note1(M.noteMoyenne([s]))} sur 5` : "Moins de 5 avis : synthèse protégée"}</b>
                  </div>
                  {M.nbAvis(s) >= 5 ? (
                    <div>
                      <span>Recommandent la session</span>
                      <b>{M.pct(s.recommandent / M.nbAvis(s))}</b>
                    </div>
                  ) : null}
                </div>
                {m.phrases.filter((p) => p.sessionId === s.id).map((p) => (
                  <blockquote key={p.texte} className="m-quote" style={{ margin: "12px 0 0" }}>
                    « {p.texte} » <small style={{ display: "block", color: "var(--ink2)" }}>Anonyme</small>
                  </blockquote>
                ))}
              </section>
            </>
          ) : visible && t ? (
            <section className="m-card" style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <VisageTisseur t={t} taille="l" decoratif />
              <div style={{ flex: 1 }}>
                <p className="m-lab">{d.statut === "a_confirmer" ? "Le tisseur a dit oui" : "Votre tisseur"}</p>
                <b>{M.nomComplet(t)}</b>
                <p className="m-note">
                  {t.metierLong}. {t.presentation}
                </p>
              </div>
            </section>
          ) : (
            <section className="m-card">
              <p className="m-lab">Où en est-on ?</p>
              <p style={{ marginTop: 8 }}>
                {d.statut === "envoyee"
                  ? "Votre demande est bien arrivée. Awa la prend en charge sous 24 h."
                  : d.statut === "annulee"
                    ? "Cette demande ne donnera pas lieu à une session."
                    : "La Fondation cherche le tisseur le plus juste pour vos étudiants. Vous découvrirez son visage dès qu'il aura dit oui."}
              </p>
            </section>
          )}
          <section className="m-card">
            <p className="m-lab">Votre demande</p>
            <dl className="m-dl" style={{ marginTop: 10 }}>
              <dt>Public</dt>
              <dd>{d.public}</dd>
              <dt>Places</dt>
              <dd>{d.places}</dd>
              <dt>Choix du tisseur</dt>
              <dd>{d.choix === "fondation" ? "La Fondation choisit" : `Souhaité : ${M.tisseur(m, d.tisseurSouhaiteId) ? M.nomComplet(M.tisseur(m, d.tisseurSouhaiteId)!) : "à préciser"}`}</dd>
              {d.precisions ? (
                <>
                  <dt>Précisions</dt>
                  <dd>{d.precisions}</dd>
                </>
              ) : null}
            </dl>
          </section>
        </div>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="m-card">
            <p className="m-lab" style={{ marginBottom: 16 }}>
              Les étapes
            </p>
            <FriseDemande d={d} vue="etablissement" />
          </section>
          <FilPartie demandeId={d.id} vue={{ cote: "etablissement", id: e.id }} />
          <ContactFondation de={`${ref.affichage}, ${e.sigle}`} demandeId={d.id} auteurId={e.id} />
        </aside>
      </div>
    </>
  );
}
