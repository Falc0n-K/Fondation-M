"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icons";
import { Dialogue } from "@/components/demo";
import { BoutonCsv } from "@/components/exports";
import { nomFichier } from "@/lib/export";
import { useMonde } from "@/lib/demo/etat";
import { paginer, useFiltresUrl } from "@/lib/useFiltresUrl";

const NIVEAUX = [
  { slug: "", libelle: "Toutes les classes" },
  { slug: "seconde", libelle: "Seconde" },
  { slug: "premiere", libelle: "Première" },
  { slug: "terminale", libelle: "Terminale" },
];

// Maquette de référence : design/screens/ecole__EcoleEleves.jpg
// Données minimales des mineurs : prénom, nom, classe, filière visée, autorisation parentale. Aucun téléphone.
export function ListeEleves() {
  const m = useMonde();
  const { lire, ecrire, lien } = useFiltresUrl();
  const niveau = lire("classe");
  const [saisie, setSaisie] = useState(lire("q"));
  const [exportOuvert, setExport] = useState(false);
  const q = lire("q").toLowerCase();
  const autorisation = lire("autorisation");
  const liste = m.eleves.filter(
    (e) =>
      (autorisation !== "non" || !e.autorisation) &&
      (!niveau || e.classe.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").startsWith(niveau)) &&
      (!q || `${e.prenom} ${e.nom} ${e.classe} ${e.filiere}`.toLowerCase().includes(q)),
  );
  const { items, page, pages, de, a, total } = paginer(liste, Number(lire("page", "1")), 12);
  const sansAutorisation = m.eleves.filter((e) => !e.autorisation).length;
  return (
    <>
      <div className="m-info" role="note">
        {m.eleves.length} élèves enregistrés. {sansAutorisation} n&apos;ont pas encore d&apos;autorisation parentale : ils participent, mais ne sont comptés que dans l&apos;effectif, sans leur nom.
      </div>
      <div className="m-toolbar">
        <div className="m-search">
          <Icon name="recherche" size={16} />
          <label htmlFor="q-eleves" className="m-vh">
            Rechercher un élève
          </label>
          <input id="q-eleves" type="search" placeholder="Nom, classe, filière" value={saisie} onChange={(e) => { setSaisie(e.target.value); ecrire({ q: e.target.value || null }); }} />
        </div>
        <div className="m-filtres" data-gere role="group" aria-label="Classe">
          {NIVEAUX.map((n) => (
            <Link key={n.slug} href={lien({ classe: n.slug || null })} aria-current={niveau === n.slug ? "true" : undefined} replace scroll={false}>
              {n.libelle}
            </Link>
          ))}
        </div>
        <button type="button" className="m-btn" onClick={() => setExport(true)}>
          <Icon name="telecharger" size={16} />
          Exporter en CSV
        </button>
        <Dialogue
        ouvert={exportOuvert}
        titre="Exporter la liste des élèves"
        onFermer={() => setExport(false)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setExport(false)}>
              Revenir sans exporter
            </button>
            <span onClickCapture={() => setExport(false)}>
              <BoutonCsv
                className="m-btn m-btn--accent"
                libelle={`Télécharger ${liste.length} élève${liste.length > 1 ? "s" : ""}`}
                nom={nomFichier(["eleves", niveau, q].filter(Boolean).join("-"))}
                entetes={["Prénom", "Nom", "Classe", "Filière visée", "Autorisation parentale", "Photos et partage", "Sessions suivies"]}
                lignes={() => liste.map((e) => [e.prenom, e.nom, e.classe, e.filiere, e.autorisation ? "Reçue" : "À recueillir", e.photos ? "Accord donné" : "Refusé", e.sessions])}
                message="Fichier des élèves téléchargé. Il contient des données de mineurs : rangez-le selon les règles de l'école."
              />
            </span>
          </>
        }
      >
        <div className="m-info" role="note">
          <b>Données de mineurs.</b> Ce fichier contient les noms de vos élèves. Conservez-le selon les règles de l&apos;école, ne le partagez pas hors de l&apos;équipe éducative et supprimez-le quand il ne sert plus.
        </div>
        <p className="m-note">
          Le fichier reprend les filtres actifs : {liste.length} élève{liste.length > 1 ? "s" : ""}. Il ne contient aucun téléphone ni aucune adresse, la plateforme n&apos;en garde pas.
        </p>
        </Dialogue>
      </div>
      <div className="m-card m-table-wrap">
        <table className="m-table">
          <caption>{total} élèves</caption>
          <thead>
            <tr>
              <th scope="col">Élève</th>
              <th scope="col">Classe</th>
              <th scope="col">Filière visée</th>
              <th scope="col">Autorisation parentale</th>
              <th scope="col">Sessions</th>
              <th scope="col">
                <span className="m-vh">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((e) => (
              <tr className="carte-cliquable" key={e.id}>
                <td>
                  {e.prenom} {e.nom}
                </td>
                <td data-label="Classe">{e.classe}</td>
                <td data-label="Filière visée">{e.filiere}</td>
                <td data-label="Autorisation">
                  <span className={`m-st ${e.autorisation ? "m-ok" : "m-alerte"}`}>{e.autorisation ? "Reçue" : "À recueillir"}</span>
                </td>
                <td data-label="Sessions">{e.sessions}</td>
                <td>
                  <Link href={`/etablissement/suivi?eleve=${e.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Voir le suivi de ${e.prenom} ${e.nom}`}>
                    Voir le suivi
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {total === 0 ? (
          <div className="m-vide">
            <b>Aucun élève ne correspond</b>
            <p>Essayez un autre nom ou une autre classe.</p>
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
