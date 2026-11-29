"use client";

// Agenda de la Fondation, à la manière d'un calendrier classique : vues jour, semaine et mois,
// mini-calendrier, filtre par établissement, et une carte qui s'ouvre au clic sur une session
// avec tous ses détails (demande, tisseur, public, lieu, bilan, alerte).
import Link from "next/link";
import { useState } from "react";
import { Dialogue, StatutDemande, VisageEtab, VisageTisseur } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateLongue, depuisMs, heure, jourLong, MAINTENANT, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import type { Session } from "@/lib/demo/monde";

const JOUR = 86_400_000;
const H_DEBUT = 8;
const H_FIN = 19;
const PX_HEURE = 52;
const JOURS = ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam.", "Dim."];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

// Une couleur par établissement, dans la palette Astre (fond clair, trait foncé, texte indigo).
const COULEURS: Record<string, { fond: string; trait: string }> = {
  ugb: { fond: "#fbe9e1", trait: "#c9400c" },
  ucad: { fond: "#ece6f3", trait: "#23003f" },
  uasz: { fond: "#e9f4ea", trait: "#2e7d32" },
  uadb: { fond: "#fffdb4", trait: "#8a6d00" },
  uidt: { fond: "#e3eef8", trait: "#1f5f99" },
  manguiers: { fond: "#f6e3ee", trait: "#9c2a6b" },
  filaos: { fond: "#eef0e2", trait: "#5b6b1f" },
};
const couleur = (id: string) => COULEURS[id] ?? { fond: "#ece6f3", trait: "#5b4a73" };

const jourIso = (ms: number) => depuisMs(ms).slice(0, 10);
const lundiDe = (ms: number) => {
  const j = new Date(ms).getUTCDay();
  return ms - ((j + 6) % 7) * JOUR;
};
const debutMois = (ms: number) => {
  const d = new Date(ms);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
};
const aujourdHui = versMs(MAINTENANT.slice(0, 10));

type Vue = "jour" | "semaine" | "mois";

export function Agenda() {
  const m = useMonde();
  const { role } = useRole();
  const { lire, ecrire, lien } = useFiltresUrl();
  const vue = (["jour", "semaine", "mois"].includes(lire("vue")) ? lire("vue") : "semaine") as Vue;
  // Ancien paramètre ?semaine= toujours accepté.
  const ref = versMs(lire("date") || lire("semaine") || MAINTENANT.slice(0, 10));
  const masques = new Set(lire("masques").split(",").filter(Boolean));
  const [ouverte, setOuverte] = useState<Session | null>(null);
  const lecture = !peutModifier(role, "agenda");

  const sessions = m.sessions.filter((s) => M.demande(m, s.demandeId)?.statut !== "annulee" && !masques.has(s.etablissementId));
  const duJour = (iso: string) => sessions.filter((s) => s.debut.startsWith(iso)).sort((a, b) => a.debut.localeCompare(b.debut));
  const orphelines = M.sessionsAVenir(m).filter((s) => !s.tisseurId);

  // Période affichée
  const lundi = lundiDe(ref);
  const jours = vue === "jour" ? [jourIso(ref)] : Array.from({ length: 7 }, (_, k) => jourIso(lundi + k * JOUR));
  const pas = vue === "mois" ? null : vue === "jour" ? JOUR : 7 * JOUR;
  const precedent = () => {
    if (pas) return jourIso(ref - pas);
    const d = new Date(debutMois(ref));
    return jourIso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1));
  };
  const suivant = () => {
    if (pas) return jourIso(ref + pas);
    const d = new Date(debutMois(ref));
    return jourIso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1));
  };
  const dRef = new Date(ref);
  const titre =
    vue === "mois"
      ? `${MOIS[dRef.getUTCMonth()]} ${dRef.getUTCFullYear()}`
      : vue === "jour"
        ? jourLong(jourIso(ref))
        : `Semaine du ${jourLong(jours[0]).replace(/^\S+ /, "")} au ${jourLong(jours[6]).replace(/^\S+ /, "")}`;

  const basculer = (id: string) => {
    const n = new Set(masques);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    ecrire({ masques: [...n].join(",") || null });
  };

  return (
    <>
      {orphelines.length ? (
        <div className="m-delai" role="alert">
          <Icon name="alertes" />
          {orphelines.length} session{orphelines.length > 1 ? "s" : ""} à venir sans tisseur :{" "}
          {orphelines.map((s) => (
            <button key={s.id} type="button" className="s-lien-bouton" onClick={() => setOuverte(s)}>
              {M.etablissement(m, s.etablissementId).sigle}, {jourLong(s.debut)}
            </button>
          ))}
        </div>
      ) : null}

      <div className="ag">
        <aside className="ag-cote">
          <MiniCalendrier refMs={ref} vue={vue} lien={lien} sessions={sessions} />
          <section className="ag-legende" aria-label="Établissements affichés">
            <p className="m-lab">Établissements</p>
            {m.etablissements
              .filter((e) => m.sessions.some((s) => s.etablissementId === e.id))
              .map((e) => (
                <label key={e.id}>
                  <input type="checkbox" checked={!masques.has(e.id)} onChange={() => basculer(e.id)} style={{ accentColor: couleur(e.id).trait }} />
                  <span className="ag-pastille" style={{ background: couleur(e.id).trait }} aria-hidden="true" />
                  {e.sigle}
                </label>
              ))}
          </section>
        </aside>

        <section className="ag-principal" aria-label={`Agenda, ${titre}`}>
          <div className="ag-barre">
            <Link href={lien({ date: null, semaine: null })} className="m-btn m-btn--petit" replace scroll={false}>
              Aujourd&apos;hui
            </Link>
            <Link href={lien({ date: precedent(), semaine: null })} className="g-ico" aria-label="Période précédente" replace scroll={false}>
              <span aria-hidden="true">‹</span>
            </Link>
            <Link href={lien({ date: suivant(), semaine: null })} className="g-ico" aria-label="Période suivante" replace scroll={false}>
              <span aria-hidden="true">›</span>
            </Link>
            <h2>{titre.charAt(0).toUpperCase() + titre.slice(1)}</h2>
            <div className="g-seg" role="group" aria-label="Vue" data-gere>
              {(["jour", "semaine", "mois"] as Vue[]).map((v) => (
                <Link key={v} href={lien({ vue: v === "semaine" ? null : v })} aria-current={vue === v ? "true" : undefined} replace scroll={false}>
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </Link>
              ))}
            </div>
          </div>

          {vue === "mois" ? (
            <VueMois refMs={ref} duJour={duJour} ouvrir={setOuverte} lien={lien} />
          ) : (
            <VueGrille jours={jours} duJour={duJour} ouvrir={setOuverte} />
          )}
        </section>
      </div>
      {lecture ? <p className="m-aide">Agenda en lecture pour votre rôle : la coordination planifie et réaffecte.</p> : null}

      <CarteSession s={ouverte} onFermer={() => setOuverte(null)} lecture={lecture} />
    </>
  );
}

/* ------------------------------ Mini-calendrier ------------------------------ */

function MiniCalendrier({ refMs, vue, lien, sessions }: { refMs: number; vue: Vue; lien: (c: Record<string, string | null>) => string; sessions: Session[] }) {
  const debut = debutMois(refMs);
  const d = new Date(debut);
  const premier = lundiDe(debut);
  const cases = Array.from({ length: 42 }, (_, k) => premier + k * JOUR);
  const semaineRef = lundiDe(refMs);
  const moisPrec = jourIso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - 1, 1));
  const moisSuiv = jourIso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1));
  return (
    <section className="ag-mini" aria-label="Mini-calendrier">
      <div className="ag-mini-hd">
        <b>
          {MOIS[d.getUTCMonth()]} {d.getUTCFullYear()}
        </b>
        <Link href={lien({ date: moisPrec, semaine: null })} aria-label="Mois précédent" replace scroll={false}>
          ‹
        </Link>
        <Link href={lien({ date: moisSuiv, semaine: null })} aria-label="Mois suivant" replace scroll={false}>
          ›
        </Link>
      </div>
      <div className="ag-mini-grille">
        {JOURS.map((j) => (
          <span key={j} className="ag-mini-j" aria-hidden="true">
            {j[0]}
          </span>
        ))}
        {cases.map((ms) => {
          const iso = jourIso(ms);
          const dansMois = new Date(ms).getUTCMonth() === d.getUTCMonth();
          const dansSemaine = vue === "semaine" && lundiDe(ms) === semaineRef;
          const choisi = vue === "jour" && iso === jourIso(refMs);
          const occupe = sessions.some((s) => s.debut.startsWith(iso));
          return (
            <Link
              key={iso}
              href={lien({ date: iso, semaine: null })}
              replace
              scroll={false}
              className={[dansMois ? "" : "hors", dansSemaine ? "sem" : "", choisi ? "choisi" : "", ms === aujourdHui ? "auj" : ""].join(" ")}
              aria-label={`${jourLong(iso)}${occupe ? ", sessions prévues" : ""}`}
              aria-current={ms === aujourdHui ? "date" : undefined}
            >
              {new Date(ms).getUTCDate()}
              {occupe ? <i aria-hidden="true" /> : null}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------ Vue semaine / jour ------------------------------ */

function VueGrille({ jours, duJour, ouvrir }: { jours: string[]; duJour: (iso: string) => Session[]; ouvrir: (s: Session) => void }) {
  const m = useMonde();
  const heures = Array.from({ length: H_FIN - H_DEBUT }, (_, k) => H_DEBUT + k);
  const maintenantH = (versMs(MAINTENANT) - versMs(MAINTENANT.slice(0, 10))) / 3600_000;
  return (
    <div className="ag-grille" style={{ ["--cols" as string]: jours.length }}>
      <div className="ag-entetes">
        <span />
        {jours.map((iso) => {
          const ms = versMs(iso);
          const j = new Date(ms);
          return (
            <span key={iso} className={ms === aujourdHui ? "auj" : undefined}>
              <small>{JOURS[(j.getUTCDay() + 6) % 7]}</small>
              <b>{j.getUTCDate()}</b>
            </span>
          );
        })}
      </div>
      <div className="ag-corps" style={{ height: (H_FIN - H_DEBUT) * PX_HEURE }}>
        <div className="ag-heures" aria-hidden="true">
          {heures.map((h) => (
            <span key={h} style={{ top: (h - H_DEBUT) * PX_HEURE }}>
              {h} h
            </span>
          ))}
        </div>
        {jours.map((iso) => (
          <div key={iso} className="ag-col" role="list" aria-label={jourLong(iso)}>
            {heures.map((h) => (
              <span key={h} className="ag-ligne" style={{ top: (h - H_DEBUT) * PX_HEURE }} aria-hidden="true" />
            ))}
            {versMs(iso) === aujourdHui && maintenantH >= H_DEBUT && maintenantH <= H_FIN ? (
              <span className="ag-maintenant" style={{ top: (maintenantH - H_DEBUT) * PX_HEURE }} aria-hidden="true" />
            ) : null}
            {duJour(iso).map((s) => {
              const t = M.tisseur(m, s.tisseurId);
              const e = M.etablissement(m, s.etablissementId);
              const c = couleur(e.id);
              const hd = (versMs(s.debut) - versMs(iso)) / 3600_000;
              const hf = (versMs(s.fin) - versMs(iso)) / 3600_000;
              return (
                <div role="listitem" key={s.id} style={{ display: "contents" }}>
                  <button
                    type="button"
                    className={`ag-ev${t ? "" : " ag-ev--vide"}`}
                    style={{ top: (hd - H_DEBUT) * PX_HEURE + 1, height: Math.max(26, (hf - hd) * PX_HEURE - 3), background: c.fond, borderLeftColor: c.trait }}
                    onClick={() => ouvrir(s)}
                    aria-haspopup="dialog"
                    aria-label={`${s.theme}, ${e.sigle}, ${heure(s.debut)} à ${heure(s.fin)}${t ? `, avec ${M.nomComplet(t)}` : ", sans tisseur"}. Ouvrir le détail.`}
                  >
                    <b>{s.theme}</b>
                    <span>
                      {heure(s.debut)} à {heure(s.fin)} · {e.sigle}
                    </span>
                    <span>{t ? M.nomComplet(t) : "Sans tisseur"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ Vue mois ------------------------------ */

function VueMois({ refMs, duJour, ouvrir, lien }: { refMs: number; duJour: (iso: string) => Session[]; ouvrir: (s: Session) => void; lien: (c: Record<string, string | null>) => string }) {
  const m = useMonde();
  const debut = debutMois(refMs);
  const mois = new Date(debut).getUTCMonth();
  const cases = Array.from({ length: 42 }, (_, k) => lundiDe(debut) + k * JOUR);
  return (
    <div className="ag-mois">
      {JOURS.map((j) => (
        <span key={j} className="ag-mois-j">
          {j}
        </span>
      ))}
      {cases.map((ms) => {
        const iso = jourIso(ms);
        const liste = duJour(iso);
        return (
          <div key={iso} className={`ag-case${new Date(ms).getUTCMonth() === mois ? "" : " hors"}${ms === aujourdHui ? " auj" : ""}`}>
            <Link href={lien({ vue: "jour", date: iso, semaine: null })} className="ag-num" aria-label={`Voir le ${jourLong(iso)}`} replace scroll={false}>
              {new Date(ms).getUTCDate()}
            </Link>
            {liste.slice(0, 3).map((s) => {
              const e = M.etablissement(m, s.etablissementId);
              const c = couleur(e.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`ag-puce${s.tisseurId ? "" : " ag-ev--vide"}`}
                  style={{ background: c.fond, borderLeftColor: c.trait }}
                  onClick={() => ouvrir(s)}
                  aria-haspopup="dialog"
                  aria-label={`${s.theme}, ${e.sigle}, ${heure(s.debut)}. Ouvrir le détail.`}
                >
                  <span>{heure(s.debut)}</span> {e.sigle} · {s.theme}
                </button>
              );
            })}
            {liste.length > 3 ? (
              <Link href={lien({ vue: "jour", date: iso, semaine: null })} className="ag-plus" replace scroll={false}>
                {liste.length - 3} de plus
              </Link>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------ Carte détaillée ------------------------------ */

function CarteSession({ s, onFermer, lecture }: { s: Session | null; onFermer: () => void; lecture: boolean }) {
  const m = useMonde();
  if (!s) return <Dialogue ouvert={false} titre="" onFermer={onFermer}>{null}</Dialogue>;
  // Relit la session dans le monde courant (une décision a pu la changer).
  const x = M.session(m, s.id) ?? s;
  const d = M.demande(m, x.demandeId)!;
  const e = M.etablissement(m, x.etablissementId);
  const ref = M.referentDe(m, e.id);
  const t = M.tisseur(m, x.tisseurId);
  const tenue = M.sessionTenue(x);
  const alerte = m.alertes.find((a) => a.demandeId === d.id && !a.resolueLe);
  const c = couleur(e.id);
  return (
    <Dialogue
      ouvert
      titre={x.theme}
      onFermer={onFermer}
      pied={
        <>
          <button type="button" className="m-btn" onClick={onFermer}>
            Fermer
          </button>
          {!t && !tenue && !lecture ? (
            <Link href={`/fondation/demandes/${d.id}/proposer`} className="m-btn m-btn--accent">
              Réaffecter un tisseur
            </Link>
          ) : (
            <Link href={`/fondation/demandes/${d.id}`} className="m-btn m-btn--accent">
              Ouvrir la demande {d.id}
            </Link>
          )}
        </>
      }
    >
      <div className="ag-carte" style={{ borderTopColor: c.trait }}>
        <p className="ag-carte-quand">
          <Icon name="agenda" size={16} />
          {dateLongue(x.debut)} à {heure(x.fin)}
        </p>
        <p>
          <StatutDemande code={d.statut} />
        </p>
        {alerte ? (
          <p className="m-delai" role="note">
            <b>{M.TYPES_ALERTE[alerte.type].libelle}.</b> {alerte.detail}
          </p>
        ) : null}
        <div className="ag-carte-bloc">
          <VisageEtab e={e} decoratif />
          <div>
            <b>{e.nom}</b>
            <span>{x.lieu}</span>
            <span>Référent : {ref.affichage}</span>
          </div>
        </div>
        <div className="ag-carte-bloc">
          {t ? <VisageTisseur t={t} decoratif /> : <span className="m-av m-av--t" aria-hidden="true">?</span>}
          <div>
            <b>{t ? M.nomComplet(t) : "Sans tisseur"}</b>
            <span>{t ? t.metierLong : "À réaffecter au plus vite"}</span>
          </div>
        </div>
        <dl className="m-dl">
          <dt>Public</dt>
          <dd>{x.public}</dd>
          <dt>{x.mineurs ? "Effectif" : "Places"}</dt>
          <dd>{x.mineurs ? `${x.inscrits} élèves, émargement par l'école` : d.places}</dd>
          <dt>Demande</dt>
          <dd>
            {d.id}, reçue le {jourLong(d.recueLe)}
          </dd>
          {tenue ? (
            <>
              <dt>Présents</dt>
              <dd>
                {x.presents} sur {x.inscrits} inscrits
              </dd>
              <dt>Avis</dt>
              <dd>{M.nbAvis(x) >= 5 ? `${M.nbAvis(x)} avis, ${M.note1(M.noteMoyenne([x]))} sur 5` : `${M.nbAvis(x)} avis, synthèse à partir de 5`}</dd>
            </>
          ) : null}
          {x.supports?.length ? (
            <>
              <dt>Supports</dt>
              <dd>{x.supports.join(", ")}</dd>
            </>
          ) : null}
          {d.precisions ? (
            <>
              <dt>Précisions</dt>
              <dd>{d.precisions}</dd>
            </>
          ) : null}
        </dl>
      </div>
    </Dialogue>
  );
}
