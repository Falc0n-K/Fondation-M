"use client";

import Link from "next/link";
import { BoutonGarde, DecisionMotivee, StatutDemande, VisageEtab, VisageTisseur } from "@/components/demo";
import { Icon } from "@/components/icons";
import { BoutonCsv } from "@/components/exports";
import { nomFichier } from "@/lib/export";
import { useDecider, useDispatch, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateCourte, nombre } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import { BarreFiltres, Choix, EffacerFiltres, EnTete, Recherche, trier, useTri } from "@/components/filtres";
import { DOMAINES, type Etablissement, type Tisseur } from "@/lib/demo/monde";
import { Vide } from "@/components/etats";

/** « 1 université », « 6 universités » ; pluriel irrégulier possible. */
const pluriel = (n: number, un: string, plusieurs = `${un}s`) => `${n} ${n > 1 ? plusieurs : un}`;

const ONGLETS_T = [
  { slug: "", libelle: "Validés", statut: "valide" },
  { slug: "candidatures", libelle: "Candidatures", statut: "candidature" },
  { slug: "suspendus", libelle: "Suspendus", statut: "suspendu" },
  { slug: "refuses", libelle: "Refusés", statut: "refuse" },
] as const;

// Maquette de référence : design/screens/fondation__Intervenants.jpg
export function ListeIntervenants() {
  const m = useMonde();
  const { lire } = useFiltresUrl();
  const onglet = ONGLETS_T.find((o) => o.slug === lire("vue")) ?? ONGLETS_T[0];
  const q = lire("q").toLowerCase();
  const domaine = lire("domaine");
  const tri = useTri();
  const filtres = m.tisseurs.filter(
    (t) =>
      t.statut === onglet.statut &&
      (!domaine || t.domaines.includes(domaine as Tisseur["domaines"][number])) &&
      (!q || `${M.nomComplet(t)} ${t.metierLong} ${t.ville}`.toLowerCase().includes(q)),
  );
  const liste = trier(filtres, tri, {
    sessions: (t) => M.statsTisseur(m, t.id).sessions,
    note: (t) => M.statsTisseur(m, t.id).note,
    ville: (t) => t.ville,
  });
  return (
    <>
      <BarreFiltres
        actions={
          <BoutonCsv
            nom={nomFichier(["tisseurs", onglet.slug || "valides", domaine, q].filter(Boolean).join("-"))}
            entetes={["Prénom", "Nom", "Métier", "Domaines", "Ville", "Statut", "Engagé depuis", "Sessions animées", "Jeunes rencontrés", "Note moyenne"]}
            lignes={() =>
              liste.map((t) => {
                const s = M.statsTisseur(m, t.id);
                return [
                  t.prenom, t.nom, t.metierLong, t.domaines.map((d) => DOMAINES[d]).join(", "), t.ville, onglet.libelle,
                  t.engageDepuis ?? "", s.sessions, s.jeunes, s.avis ? M.note1(s.note) : "",
                ];
              })
            }
          />
        }
      >
        <Recherche id="q-tisseurs" libelle="Rechercher un tisseur" placeholder="Nom, métier, ville" />
        <Choix
          cle="vue"
          libelle="Statut"
          options={ONGLETS_T.map((o) => ({ valeur: o.slug, libelle: o.libelle, n: m.tisseurs.filter((t) => t.statut === o.statut).length }))}
        />
        <Choix cle="domaine" libelle="Domaine" options={[{ valeur: "", libelle: "Tous" }, ...Object.entries(DOMAINES).map(([k, v]) => ({ valeur: k, libelle: v }))]} />
        <Choix
          cle="tri"
          libelle="Trier par"
          options={[
            { valeur: "", libelle: "Par défaut" },
            { valeur: "-sessions", libelle: "Sessions animées" },
            { valeur: "-note", libelle: "Note des jeunes" },
            { valeur: "ville", libelle: "Ville" },
          ]}
        />
        <EffacerFiltres cles={["vue", "domaine", "q", "tri"]} />
      </BarreFiltres>
      <p className="m-note" aria-live="polite">
        {liste.length} {liste.length > 1 ? "profils" : "profil"}
      </p>
      {liste.length === 0 ? (
        <div className="m-card m-vide">
          <b>Personne ici pour l&apos;instant</b>
          <p>{onglet.statut === "candidature" ? "Aucune candidature en attente. Les prochaines arriveront depuis le site." : "Essayez un autre filtre."}</p>
        </div>
      ) : null}
      <div className="m-cards">
        {liste.map((t) => {
          const s = M.statsTisseur(m, t.id);
          return (
            <article key={t.id} className="m-card m-pc carte-cliquable">
              <div className="m-pc-top">
                <VisageTisseur t={t} taille="l" decoratif />
                <div>
                  <b>{M.nomComplet(t)}</b>
                  <span>{t.metierLong}</span>
                </div>
              </div>
              <div className="m-tags">
                {t.domaines.map((d) => (
                  <span key={d} className="m-tag">
                    {DOMAINES[d]}
                  </span>
                ))}
              </div>
              <div className="m-meta">
                {t.statut === "candidature" ? (
                  <span>Candidature du {dateCourte(t.candidatureLe, false)}</span>
                ) : (
                  <>
                    <span>
                      <Icon name="agenda" size={14} />
                      {s.sessions} sessions
                    </span>
                    <span>
                      <Icon name="evaluations" size={14} />
                      {s.avis ? `${M.note1(s.note)} sur 5` : "Pas encore d'avis"}
                    </span>
                  </>
                )}
              </div>
              <Link href={`/fondation/intervenants/${t.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Voir la fiche de ${M.nomComplet(t)}`}>
                Voir la fiche
              </Link>
            </article>
          );
        })}
      </div>
    </>
  );
}

/** Cases de vérification d'un tisseur ou d'un établissement, éditables selon le rôle. */
function Verifications({ items, onChange, lecture }: { items: { cle: string; libelle: string; ok: boolean }[]; onChange: (cle: string, v: boolean) => void; lecture: boolean }) {
  return (
    <ul className="m-verifs">
      {items.map((v) => (
        <li key={v.cle}>
          <label>
            <input type="checkbox" checked={v.ok} disabled={lecture} onChange={(e) => onChange(v.cle, e.target.checked)} />
            {v.libelle}
          </label>
        </li>
      ))}
    </ul>
  );
}

// Maquette de référence : design/screens/fondation__IntervenantFiche.jpg
export function FicheIntervenant({ id }: { id: string }) {
  const m = useMonde();
  const decider = useDecider();
  const dispatch = useDispatch();
  const { role } = useRole();
  const t = M.tisseur(m, id);
  if (!t)
    return (
      <div className="m-vide">
        <b>Ce profil n&apos;existe pas</b>
        <Link href="/fondation/intervenants" className="m-btn">
          Revenir au réseau
        </Link>
      </div>
    );
  const lecture = !peutModifier(role, "reseau");
  const verifs = M.verificationsTisseur(t);
  const s = M.statsTisseur(m, t.id);
  const sessions = m.sessions.filter((x) => x.tisseurId === t.id).sort((a, b) => b.debut.localeCompare(a.debut)).slice(0, 6);
  const etapes = M.etapesTisseur(m, t.id);
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/fondation/intervenants">Réseau</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{M.nomComplet(t)}</span>
      </nav>
      <header className="m-head">
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <VisageTisseur t={t} taille="xl" />
          <div>
            <p className="m-eye">{t.statut === "candidature" ? `Candidature reçue le ${dateCourte(t.candidatureLe, false)}` : t.statut === "valide" ? "Tisseur de destins" : t.statut === "suspendu" ? "Tisseur suspendu" : "Candidature refusée"}</p>
            <h1 className="m-h1">{M.nomComplet(t)}</h1>
            <p className="m-sous">
              {t.metierLong}, {t.ville}
            </p>
          </div>
        </div>
        {!lecture && t.statut === "candidature" ? (
          <div className="m-btns m-actions-fixes">
            <DecisionMotivee
              titre={`Refuser la candidature de ${M.nomComplet(t)} ?`}
              bouton="Refuser la candidature"
              destinataire={M.nomComplet(t)}
              suites={["Repostuler dans six mois", "Proposer un autre format, en atelier", "Rejoindre la liste des soutiens de la Fondation"]}
              confirmer="Refuser et prévenir"
              message={(motif, suite) => `Bonjour ${t.prenom}, merci du fond du cœur pour votre candidature. Nous ne pouvons pas la retenir pour l'instant : ${motif} Ce que nous vous proposons : ${suite.toLowerCase()}. Pape Lo, réseau des tisseurs.`}
              onConfirmer={(motif) => decider({ type: "refuserTisseur", tisseurId: t.id, motif }, `Candidature de ${M.nomComplet(t)} refusée, avec une explication et une suite.`)}
            />
            <BoutonGarde
              manque={M.manque(verifs)}
              onClick={() => decider({ type: "validerTisseur", tisseurId: t.id }, `Bienvenue à ${M.nomComplet(t)} parmi les tisseurs de destins.`)}
            >
              Valider {t.prenom.split(" ")[0]} comme tisseur
            </BoutonGarde>
          </div>
        ) : null}
        {!lecture && t.statut === "valide" ? (
          <div className="m-btns">
            <DecisionMotivee
              titre={`Suspendre ${M.nomComplet(t)} ?`}
              bouton="Suspendre le profil"
              destinataire={M.nomComplet(t)}
              confirmer="Suspendre et prévenir"
              message={(motif) => `Bonjour ${t.prenom}, votre profil est mis en pause : ${motif} Pape Lo vous appelle pour en parler.`}
              onConfirmer={(motif) => decider({ type: "suspendreTisseur", tisseurId: t.id, motif }, `${M.nomComplet(t)} est suspendu. Il ne recevra plus de proposition.`)}
            />
          </div>
        ) : null}
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div style={{ flex: "2 1 520px", display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="m-lab">Présentation</p>
            <p>{t.presentation}</p>
            <p className="m-lab">Domaines</p>
            <div className="m-tags">
              {t.domaines.map((d) => (
                <span key={d} className="m-tag">
                  {DOMAINES[d]}
                </span>
              ))}
            </div>
            <p className="m-lab">Formats</p>
            <div className="m-tags">
              {t.formats.map((f) => (
                <span key={f} className="m-tag">
                  {f}
                </span>
              ))}
            </div>
          </section>
          <section className="m-card">
            <p className="m-lab" style={{ marginBottom: 12 }}>
              Parcours
            </p>
            <ol className="m-frise">
              {t.parcours.map((p) => (
                <li key={p.titre} data-e="fait">
                  <b>{p.titre}</b>
                  <small>{p.detail}</small>
                </li>
              ))}
            </ol>
          </section>
          {sessions.length ? (
            <section className="m-card">
              <p className="m-lab">Sessions</p>
              {sessions.map((x) => (
                <div className="m-ligne" key={x.id}>
                  <p className="m-n" style={{ flex: "2 1 0" }}>
                    {x.theme}
                  </p>
                  <p className="m-t">{M.etablissement(m, x.etablissementId).sigle}</p>
                  <p className="m-t">{dateCourte(x.debut, false)}</p>
                  <p style={{ flex: "0 0 120px" }}>
                    <StatutDemande code={M.demande(m, x.demandeId)!.statut} />
                  </p>
                </div>
              ))}
            </section>
          ) : null}
        </div>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p className="m-lab">Vérifications de la Fondation</p>
            <Verifications items={verifs} lecture={lecture || t.statut !== "candidature"} onChange={(cle, v) => dispatch({ type: "cocherVerifTisseur", tisseurId: t.id, cle: cle as "metier", valeur: v })} />
            {lecture ? <p className="m-aide">Lecture seule pour votre rôle.</p> : null}
          </section>
          {t.statut !== "candidature" ? (
            <section className="m-card">
              <p className="m-lab">Son impact</p>
              <div className="m-stats" style={{ marginTop: 10 }}>
                <div>
                  <span>Sessions tenues</span>
                  <b>{s.sessions}</b>
                </div>
                <div>
                  <span>Jeunes rencontrés</span>
                  <b>{nombre(s.jeunes)}</b>
                </div>
                <div>
                  <span>Note moyenne</span>
                  <b>{s.avis ? M.note1(s.note) : "Aucune"}</b>
                </div>
              </div>
              {etapes.map((e) => (
                <p key={e.titre} className="m-note" style={{ marginTop: 8 }}>
                  <b>{e.titre}.</b> {e.texte}
                </p>
              ))}
            </section>
          ) : null}
          <section className="m-card">
            <p className="m-lab">Disponibilités</p>
            <p style={{ marginTop: 8 }}>{t.disponibilite}</p>
          </section>
        </aside>
      </div>
    </>
  );
}

// Maquette de référence : design/screens/fondation__Universites.jpg
export function ListeEtablissements() {
  const m = useMonde();
  const { lire } = useFiltresUrl();
  const type = lire("type");
  const compte = lire("compte");
  const q = lire("q").toLowerCase();
  const tri = useTri();
  const liste = trier(
    m.etablissements.filter(
      (e) =>
        e.statutCompte !== "refuse" &&
        (!type || (type === "universites" ? e.type === "universite" : e.type !== "universite")) &&
        (!compte || e.statutCompte === compte) &&
        (!q || `${e.nom} ${e.sigle} ${e.ville}`.toLowerCase().includes(q)),
    ),
    tri,
    {
      nom: (e) => e.nom,
      ville: (e) => e.ville,
      referent: (e) => M.referentDe(m, e.id).affichage,
      jeunes: (e) => M.statsEtablissement(m, e.id).jeunes,
      statut: (e) => e.statutCompte,
    },
  );
  const actifs = m.etablissements.filter((e) => e.statutCompte === "valide");
  const libelleCompte: Record<Etablissement["statutCompte"], [string, string]> = {
    valide: ["Validé", "m-ok"],
    a_valider: ["À valider", "m-alerte"],
    invite: ["Invité, pas encore activé", "m-doux"],
    refuse: ["Refusé", "m-neutre"],
  };
  const optionsType = [
    { valeur: "", libelle: "Tous" },
    { valeur: "universites", libelle: "Universités" },
    { valeur: "ecoles", libelle: "Collèges et lycées" },
  ];
  const optionsCompte = [
    { valeur: "", libelle: "Tous" },
    { valeur: "valide", libelle: "Validés" },
    { valeur: "a_valider", libelle: "À valider" },
    { valeur: "invite", libelle: "Invités" },
  ];
  return (
    <>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Établissements actifs</p>
          <p className="m-big">{actifs.length}</p>
          <p className="m-evol">
            {pluriel(actifs.filter((e) => e.type === "universite").length, "université")}, {pluriel(actifs.filter((e) => e.type !== "universite").length, "collège ou lycée", "collèges et lycées")}
          </p>
        </div>
        <Link href="/fondation/reseau/validations" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">À valider</p>
          <p className="m-big m-alerte">{M.etablissementsAValider(m).length}</p>
          <p className="m-evol">Ouvrir les validations</p>
        </Link>
        <div className="m-card m-kpi2">
          <p className="m-lab">Demandes ce trimestre</p>
          <p className="m-big">{M.indicateurs(m).demandes}</p>
          <p className="m-evol">Toutes origines confondues</p>
        </div>
      </div>
      <BarreFiltres
        actions={
          <BoutonCsv
            nom={nomFichier(["etablissements", type, q].filter(Boolean).join("-"))}
            entetes={["Établissement", "Sigle", "Type", "Ville", "Référent", "Fonction du référent", "Statut du compte", "Sessions tenues", "Jeunes émargés"]}
            lignes={() =>
              liste.map((e) => {
                const st = M.statsEtablissement(m, e.id);
                const r = M.referentDe(m, e.id);
                return [
                  e.nom, e.sigle, e.type === "universite" ? "Université" : e.type === "lycee" ? "Lycée" : "Collège", e.ville, r.affichage, r.fonction,
                  libelleCompte[e.statutCompte][0], st.sessions, st.jeunes,
                ];
              })
            }
          />
        }
      >
        <Recherche id="q-etab" libelle="Rechercher un établissement" placeholder="Nom, sigle, ville" />
        <Choix cle="type" libelle="Type" options={optionsType} mobile />
        <Choix cle="compte" libelle="Statut" options={optionsCompte} mobile />
        <EffacerFiltres cles={["type", "compte", "q", "tri"]} />
      </BarreFiltres>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>{liste.length} établissements</caption>
          <thead>
            <tr>
              <EnTete cle="nom" filtre={{ cle: "type", libelle: "Filtrer par type d'établissement", options: optionsType }}>
                Établissement
              </EnTete>
              <EnTete cle="ville">Ville</EnTete>
              <EnTete cle="referent">Référent</EnTete>
              <EnTete cle="jeunes">Jeunes émargés</EnTete>
              <EnTete cle="statut" filtre={{ cle: "compte", libelle: "Filtrer par statut du compte", options: optionsCompte }}>
                Statut
              </EnTete>
              <th scope="col">
                <span className="m-vh">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {liste.map((e) => {
              const st = M.statsEtablissement(m, e.id);
              const [lib, cls] = libelleCompte[e.statutCompte];
              return (
                <tr className="carte-cliquable" key={e.id}>
                  <td>
                    <span className="m-who">
                      <VisageEtab e={e} decoratif />
                      <span>
                        {e.nom}
                        <span className="m-sub">{e.type === "universite" ? "Université" : e.type === "lycee" ? "Lycée" : "Collège"}</span>
                      </span>
                    </span>
                  </td>
                  <td data-label="Ville">{e.ville}</td>
                  <td data-label="Référent">{M.referentDe(m, e.id).affichage}</td>
                  <td data-label="Jeunes émargés">{nombre(st.jeunes)}</td>
                  <td>
                    <span className={`m-st ${cls}`}>{lib}</span>
                  </td>
                  <td>
                    <Link href={`/fondation/etablissements/${e.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Ouvrir la fiche de ${e.nom}`}>
                      Ouvrir la fiche
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

// Nouvelle fiche établissement (pas de maquette dédiée, gabarit de la fiche intervenant)
export function FicheEtablissement({ id }: { id: string }) {
  const m = useMonde();
  const decider = useDecider();
  const dispatch = useDispatch();
  const { role } = useRole();
  const e = m.etablissements.find((x) => x.id === id);
  if (!e)
    return (
      <div className="m-vide">
        <b>Cet établissement n&apos;existe pas</b>
        <Link href="/fondation/etablissements" className="m-btn">
          Revenir au réseau
        </Link>
      </div>
    );
  const ref = M.referentDe(m, e.id);
  const st = M.statsEtablissement(m, e.id);
  const lecture = !peutModifier(role, "reseau");
  const verifs = M.verificationsEtablissement(e);
  const demandes = m.demandes.filter((d) => d.etablissementId === e.id).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/fondation/etablissements">Établissements</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{e.nom}</span>
      </nav>
      <header className="m-head">
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <VisageEtab e={e} taille="xl" />
          <div>
            <p className="m-eye">{e.type === "universite" ? "Université" : e.type === "lycee" ? "Lycée" : "Collège"}, {e.ville}</p>
            <h1 className="m-h1">{e.nom}</h1>
            <p className="m-sous">
              Référent : {ref.affichage}, {ref.fonction.toLowerCase()}. {e.origine === "inscription" ? "Inscription reçue" : "Invité"} le {dateCourte(e.inviteLe, false)}
              {e.activeLe ? `, compte activé le ${dateCourte(e.activeLe, false)}` : ""}.
            </p>
          </div>
        </div>
        {!lecture && e.statutCompte === "a_valider" ? (
          <div className="m-btns m-actions-fixes">
            <DecisionMotivee
              titre={`Refuser l'inscription de ${e.nom} ?`}
              bouton="Refuser l'inscription"
              destinataire={`${ref.affichage}, ${e.sigle}`}
              suites={["Nous envoyer un justificatif signé du chef d'établissement", "Désigner un autre référent", "Nous recontacter à la rentrée"]}
              confirmer="Refuser et prévenir"
              message={(motif, suite) => `Bonjour ${ref.affichage}, merci de votre intérêt pour les tisseurs de destins. Nous ne pouvons pas encore valider votre compte : ${motif} Ce que nous vous proposons : ${suite.toLowerCase()}.`}
              onConfirmer={(motif) => decider({ type: "refuserEtablissement", etablissementId: e.id, motif }, `Inscription de ${e.nom} refusée, avec une explication et une suite.`)}
            />
            <BoutonGarde manque={M.manque(verifs)} onClick={() => decider({ type: "validerEtablissement", etablissementId: e.id }, `${e.nom} est validé. ${ref.affichage} peut demander sa première session.`)}>
              Valider l&apos;établissement
            </BoutonGarde>
          </div>
        ) : null}
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div style={{ flex: "2 1 520px", display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <section className="m-card">
            <p className="m-lab">Ce que nous avons tissé ensemble</p>
            <div className="m-stats" style={{ marginTop: 10 }}>
              <div>
                <span>Sessions tenues</span>
                <b>{st.sessions}</b>
              </div>
              <div>
                <span>Jeunes émargés</span>
                <b>{nombre(st.jeunes)}</b>
              </div>
              <div>
                <span>Note des jeunes</span>
                <b>{st.avis ? M.note1(st.note) : "Aucune"}</b>
              </div>
              <div>
                <span>Présence réelle</span>
                <b>{st.sessions ? M.pct(st.presence) : "Aucune"}</b>
              </div>
            </div>
          </section>
          <section className="m-card">
            <p className="m-lab">Demandes</p>
            {demandes.length === 0 ? <Vide titre="Aucune demande pour l'instant" texte="Quand cet établissement exprimera un besoin, sa demande apparaîtra ici." action={{ libelle: "Organiser une session", href: "/fondation/agenda/nouvelle" }} /> : null}
            {demandes.map((d) => (
              <div className="m-ligne carte-cliquable" key={d.id}>
                <p className="m-n" style={{ flex: "2 1 0" }}>
                  {d.theme}
                </p>
                <p className="m-t">{dateCourte(d.date, false)}</p>
                <p style={{ flex: "0 0 150px" }}>
                  <StatutDemande code={d.statut} />
                </p>
                <Link href={`/fondation/demandes/${d.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Ouvrir la demande ${d.id}`}>
                  Ouvrir
                </Link>
              </div>
            ))}
          </section>
        </div>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 20 }}>
          <PreuveDuRole e={e} />
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p className="m-lab">Vérifications avant validation</p>
            <Verifications items={verifs} lecture={lecture || e.statutCompte !== "a_valider"} onChange={(cle, v) => dispatch({ type: "cocherVerifEtab", etablissementId: e.id, cle: cle as "roleVerifie", valeur: v })} />
            {e.statutCompte === "a_valider" && !e.verifications.roleVerifie ? (
              <p className="m-aide" id={`aide-role-${e.id}`}>
                Appelez le standard de l&apos;université avant de cocher « Rôle du référent vérifié » : demandez si {ref.affichage} est bien {ref.fonction.toLowerCase()}
                {e.justificatif ? ` et si la lettre signée par ${e.justificatif.signataire.toLowerCase()} est authentique` : ""}.
              </p>
            ) : null}
          </section>
          <section className="m-card">
            <p className="m-lab">Lieu habituel</p>
            <p style={{ marginTop: 8 }}>{e.lieuHabituel}</p>
            <p className="m-aide" style={{ marginTop: 8 }}>
              Les coordonnées du référent ne sont jamais transmises aux tisseurs avant la validation d&apos;une session.
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}

/** Preuve du rôle du référent (décision du 27 novembre) : domaine, justificatif signé, signalement. */
function PreuveDuRole({ e }: { e: Etablissement }) {
  const m = useMonde();
  const ref = M.referentDe(m, e.id);
  const auDomaine = e.domaine ? M.emailAuDomaine(ref.email, e.domaine) : null;
  return (
    <section className="m-card m-preuve" aria-labelledby={`preuve-${e.id}`}>
      <p className="m-lab" id={`preuve-${e.id}`}>
        Preuve du rôle du référent
      </p>
      {e.signalement ? (
        <div className="m-signal" role="note">
          <b>Vérification renforcée</b>
          <span>{e.signalement.motif} Confirmez le rôle par un appel au standard avant de valider.</span>
        </div>
      ) : null}
      <dl>
        <dt>Arrivée</dt>
        <dd>{e.origine === "inscription" ? `Inscription depuis le site, le ${dateCourte(e.inviteLe, false)}` : `Invitation de la Fondation, le ${dateCourte(e.inviteLe, false)}`}</dd>
        <dt>Domaine</dt>
        <dd>{e.domaine ?? "Non renseigné"}</dd>
        <dt>E-mail</dt>
        <dd>
          {ref.email}
          {auDomaine === null ? "" : auDomaine ? ", au domaine de l'université" : ", hors domaine"}
        </dd>
        {ref.telephone ? (
          <>
            <dt>Téléphone</dt>
            <dd>{ref.telephone}</dd>
          </>
        ) : null}
        <dt>Justificatif</dt>
        <dd>
          {e.justificatif
            ? `${e.justificatif.fichier}${e.justificatif.taille ? `, ${e.justificatif.taille}` : ""}. Lettre de désignation signée par ${e.justificatif.signataire.toLowerCase()}.`
            : e.origine === "inscription"
              ? "Aucun document déposé"
              : "Non demandé : l'établissement a été invité par la Fondation"}
        </dd>
      </dl>
    </section>
  );
}

// Validations : établissements et tisseurs en attente, un seul compteur.
export function Validations() {
  const m = useMonde();
  const { role } = useRole();
  const lecture = !peutModifier(role, "reseau");
  const etabs = M.etablissementsAValider(m);
  const cands = M.candidatures(m);
  return (
    <>
      {etabs.length + cands.length === 0 ? (
        <div className="m-card m-vide">
          <b>Tout est validé</b>
          <p>Aucun établissement ni tisseur n&apos;attend votre feu vert. Merci de garder la porte ouverte.</p>
        </div>
      ) : null}
      {etabs.map((e) => {
        const v = M.verificationsEtablissement(e);
        return (
          <article key={e.id} className="m-card carte-cliquable" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <VisageEtab e={e} taille="l" decoratif />
            <div style={{ flex: "1 1 260px" }}>
              <p className="m-lab">Établissement</p>
              <b>{e.nom}</b>
              <p className="m-note">
                {M.referentDe(m, e.id).affichage}, {e.ville}. Compte activé le {e.activeLe ? dateCourte(e.activeLe) : "pas encore"}.
              </p>
              <p className="m-note">{M.manque(v) || "Toutes les vérifications sont faites."}</p>
              {e.signalement ? <span className="m-st m-alerte">Vérification renforcée</span> : null}
            </div>
            <Link href={`/fondation/etablissements/${e.id}`} className="m-btn m-btn--petit lien-carte">
              {lecture ? "Consulter la fiche" : "Vérifier et valider"}
            </Link>
          </article>
        );
      })}
      {cands.map((t) => {
        const v = M.verificationsTisseur(t);
        return (
          <article key={t.id} className="m-card carte-cliquable" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <VisageTisseur t={t} taille="l" decoratif />
            <div style={{ flex: "1 1 260px" }}>
              <p className="m-lab">Tisseur</p>
              <b>{M.nomComplet(t)}</b>
              <p className="m-note">
                {t.metierLong}. Candidature du {dateCourte(t.candidatureLe, false)}.
              </p>
              <p className="m-note">{M.manque(v) || "Toutes les vérifications sont faites."}</p>
            </div>
            <Link href={`/fondation/intervenants/${t.id}`} className="m-btn m-btn--petit lien-carte">
              {lecture ? "Consulter la fiche" : "Voir le profil"}
            </Link>
          </article>
        );
      })}
    </>
  );
}
