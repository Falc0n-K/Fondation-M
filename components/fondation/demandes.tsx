"use client";

import Link from "next/link";
import { StatutDemande, VisageEtab } from "@/components/demo";
import { BarreFiltres, Choix, EffacerFiltres, EnTete, Recherche, trier, useTri } from "@/components/filtres";
import { BoutonCsv } from "@/components/exports";
import { nomFichier } from "@/lib/export";
import { useMonde } from "@/lib/demo/etat";
import { dateCourte, echeance } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { STATUTS, statut as defStatut, statutDepuisSlug } from "@/lib/statuts";
import { paginer, useFiltresUrl } from "@/lib/useFiltresUrl";
import type { Demande } from "@/lib/demo/monde";

const ORIGINES: { slug: string; libelle: string; code?: Demande["origine"] }[] = [
  { slug: "", libelle: "Tous les types" },
  { slug: "universites", libelle: "Universités", code: "universite" },
  { slug: "ecoles", libelle: "Collèges et lycées", code: "ecole" },
  { slug: "tisseurs", libelle: "Tisseurs", code: "tisseur" },
  { slug: "fondation", libelle: "Fondation", code: "fondation" },
];

const libelleOrigine: Record<Demande["origine"], string> = {
  universite: "Université vers Fondation",
  ecole: "Collège ou lycée vers Fondation",
  tisseur: "Tisseur vers Fondation",
  fondation: "Session de la Fondation",
};

const PAR_PAGE = 10;

// Maquette de référence : design/screens/fondation__Demandes.jpg
export function FileDemandes() {
  const m = useMonde();
  const { lire, lien } = useFiltresUrl();
  const slugStatut = lire("statut", "a-traiter");
  const origine = ORIGINES.find((o) => o.slug === lire("type")) ?? ORIGINES[0];
  const q = lire("q");
  const code = statutDepuisSlug(slugStatut)?.code;
  const filtreStatut = slugStatut === "toutes" || slugStatut === "a-traiter" || slugStatut === "en-attente" ? slugStatut : code;
  const base = { origine: origine.code ?? "tous", q } as const;
  const tri = useTri();
  const liste = trier(M.demandesFiltrees(m, { ...base, statut: filtreStatut ?? "toutes" }), tri, {
    demandeur: (d) => M.etablissement(m, d.etablissementId).sigle,
    theme: (d) => d.theme,
    date: (d) => d.date,
    statut: (d) => defStatut(d.statut).libelle,
    echeance: (d) => M.echeanceDemande(d) ?? "9999",
  });
  const c = M.compteursDemandes(m, base);
  const { items, page, pages, de, a, total } = paginer(liste, Number(lire("page", "1")), PAR_PAGE);
  const nonLus = (id: string) => M.messagesNonLus(m, id).length;

  const filtres = [
    { slug: "a-traiter", libelle: "À traiter", n: c.aTraiter },
    { slug: "en-attente", libelle: "En attente d'un tiers", n: c.enAttente },
    ...STATUTS.filter((s) => !["envoyee", "en_recherche", "proposee", "a_confirmer"].includes(s.code)).map((s) => ({ slug: s.slug, libelle: s.libelle, n: c.par[s.code] })),
    { slug: "toutes", libelle: "Toutes", n: c.toutes },
  ];

  const optionsStatut = filtres.map((f) => ({ valeur: f.slug, libelle: f.libelle, n: f.n }));
  const optionsType = ORIGINES.map((o) => ({ valeur: o.slug, libelle: o.libelle }));
  const csv = (
    <BoutonCsv
      nom={nomFichier(["demandes", slugStatut, origine.slug, q].filter(Boolean).join("-"))}
      entetes={["Numéro", "Établissement", "Demandeur", "Thème", "Type", "Public", "Places", "Date souhaitée", "Statut", "Tisseur", "Échéance"]}
      lignes={() =>
        liste.map((d) => {
          const e = M.etablissement(m, d.etablissementId);
          const t = M.tisseur(m, d.tisseurId);
          const demandeur = d.origine === "tisseur" ? M.tisseur(m, d.tisseurSouhaiteId) : undefined;
          const ech = M.echeanceDemande(d);
          return [
            d.id, e.nom, demandeur ? M.nomComplet(demandeur) : M.referentDe(m, e.id).affichage, d.theme, libelleOrigine[d.origine],
            d.public, d.places, d.date.replace("T", " "), defStatut(d.statut).libelle, t ? M.nomComplet(t) : "", ech ? ech.replace("T", " ") : "",
          ];
        })
      }
    />
  );

  return (
    <>
      <div className="m-filtres" data-gere role="group" aria-label="Raccourcis">
        {filtres.slice(0, 2).concat(filtres.slice(-1)).map((f) => (
          <Link key={f.slug} href={lien({ statut: f.slug === "a-traiter" ? null : f.slug })} aria-current={slugStatut === f.slug ? "true" : undefined} replace scroll={false}>
            {f.libelle}
            <i>{f.n}</i>
          </Link>
        ))}
      </div>
      <BarreFiltres actions={csv}>
        <Recherche id="q-demandes" libelle="Rechercher une demande" placeholder="Établissement, thème, tisseur, numéro" />
        <Choix cle="statut" libelle="Statut" options={optionsStatut} defaut="a-traiter" mobile />
        <Choix cle="type" libelle="Type" options={optionsType} mobile />
        <EffacerFiltres cles={["statut", "type", "q", "tri"]} />
      </BarreFiltres>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>
            {total} demande{total > 1 ? "s" : ""}
            {slugStatut !== "toutes" ? ` · ${filtres.find((f) => f.slug === slugStatut)?.libelle.toLowerCase()}` : ""}
          </caption>
          <thead>
            <tr>
              <EnTete cle="demandeur" filtre={{ cle: "type", libelle: "Filtrer par type de demande", options: optionsType }}>
                Demandeur
              </EnTete>
              <EnTete cle="theme">Thème</EnTete>
              <EnTete cle="date">Date souhaitée</EnTete>
              <EnTete cle="statut" filtre={{ cle: "statut", libelle: "Filtrer par statut", options: optionsStatut, defaut: "a-traiter" }}>
                Statut
              </EnTete>
              <EnTete cle="echeance">Échéance</EnTete>
              <th scope="col">
                <span className="m-vh">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((d) => {
              const e = M.etablissement(m, d.etablissementId);
              const ech = M.echeanceDemande(d);
              const t = d.origine === "tisseur" ? M.tisseur(m, d.tisseurSouhaiteId) : undefined;
              return (
                <tr className="carte-cliquable" key={d.id}>
                  <td>
                    <span className="m-who">
                      <VisageEtab e={e} decoratif />
                      <span>
                        {t ? M.nomComplet(t) : e.sigle}
                        <span className="m-sub">{t ? `Pour ${e.sigle}` : `${M.referentDe(m, e.id).affichage}, ${e.ville}`}</span>
                      </span>
                    </span>
                  </td>
                  <td>
                    {d.theme}
                    <span className="m-sub">Demande {d.id} · {d.places} places</span>
                    {nonLus(d.id) ? (
                      <span className="f-pastille-msg">
                        {nonLus(d.id)} message{nonLus(d.id) > 1 ? "s" : ""} non lu{nonLus(d.id) > 1 ? "s" : ""}
                      </span>
                    ) : null}
                  </td>
                  <td data-label="Date">{dateCourte(d.date)}</td>
                  <td>
                    <StatutDemande code={d.statut} />
                  </td>
                  <td className={ech && M.echeanceEnRetardOuProche(d) ? "m-alerte" : "m-doux"} data-label="Échéance">
                    {ech ? `${defStatut(d.statut).proprietaire === "fondation" ? "Nous, " : ""}${echeance(ech)}` : "Aucune"}
                  </td>
                  <td>
                    <Link href={`/fondation/demandes/${d.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Ouvrir la demande ${d.id}, ${d.theme}, ${e.sigle}`}>
                      Ouvrir
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {total === 0 ? (
          <div className="m-vide">
            <b>Aucune demande ici</b>
            <p>{q ? "Essayez un autre mot, ou retirez un filtre." : "Tout est traité. Les établissements comptent sur vous, et vous êtes à jour."}</p>
          </div>
        ) : null}
        <div className="m-pag">
          <span>
            {de} à {a} sur {total}
          </span>
          <div>
            <Link className="m-btn m-btn--petit" href={lien({ page: String(page - 1) })} aria-disabled={page <= 1} tabIndex={page <= 1 ? -1 : undefined} style={page <= 1 ? { pointerEvents: "none", opacity: 0.5 } : undefined}>
              Précédente
            </Link>
            <Link className="m-btn m-btn--petit" href={lien({ page: String(page + 1) })} aria-disabled={page >= pages} tabIndex={page >= pages ? -1 : undefined} style={page >= pages ? { pointerEvents: "none", opacity: 0.5 } : undefined}>
              Suivante
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
