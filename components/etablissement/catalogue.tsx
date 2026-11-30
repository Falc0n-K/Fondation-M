"use client";

import Link from "next/link";
import { useState } from "react";
import { VisageTisseur } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useMonde } from "@/lib/demo/etat";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import { DOMAINES, type Domaine } from "@/lib/demo/monde";
import { useEtablissement } from "@/lib/demo/etablissement";

// Maquette de référence : design/screens/universite__UnivCatalogue.jpg
// Le catalogue montre les visages, les domaines et les créneaux ouverts, jamais les coordonnées :
// la demande passe toujours par la Fondation.
export function CatalogueTisseurs({ lienDemande = "/etablissement/demandes/nouvelle" }: { lienDemande?: string }) {
  const m = useMonde();
  const etablissementId = useEtablissement().id;
  const { lire, ecrire, lien } = useFiltresUrl();
  const domaine = lire("domaine") as Domaine | "";
  const tri = lire("tri", "proches");
  const [saisie, setSaisie] = useState(lire("q"));
  const q = lire("q").toLowerCase();
  const e = M.etablissement(m, etablissementId);
  const liste = M.tisseursValides(m)
    .filter((t) => (!domaine || t.domaines.includes(domaine)) && (!q || `${M.nomComplet(t)} ${t.metierLong} ${t.ville}`.toLowerCase().includes(q)))
    .map((t) => ({ t, d: M.distanceKm(e, t), s: M.statsTisseur(m, t.id) }))
    .sort((a, b) => (tri === "notes" ? b.s.note - a.s.note : tri === "experience" ? b.s.sessions - a.s.sessions : a.d - b.d));
  return (
    <>
      <div className="m-toolbar">
        <div className="m-search">
          <Icon name="recherche" size={16} />
          <label htmlFor="q-catalogue" className="m-vh">
            Rechercher un tisseur
          </label>
          <input id="q-catalogue" type="search" placeholder="Nom, métier, ville" value={saisie} onChange={(x) => { setSaisie(x.target.value); ecrire({ q: x.target.value || null }); }} />
        </div>
        <label className="m-sel">
          Trier
          <select value={tri} onChange={(x) => ecrire({ tri: x.target.value === "proches" ? null : x.target.value })}>
            <option value="proches">Les plus proches</option>
            <option value="notes">Les mieux notés</option>
            <option value="experience">Les plus expérimentés</option>
          </select>
        </label>
      </div>
      <div className="m-filtres" data-gere role="group" aria-label="Domaine">
        <Link href={lien({ domaine: null })} aria-current={!domaine ? "true" : undefined} replace scroll={false}>
          Tous les domaines
        </Link>
        {(Object.keys(DOMAINES) as Domaine[]).map((d) => (
          <Link key={d} href={lien({ domaine: d })} aria-current={domaine === d ? "true" : undefined} replace scroll={false}>
            {DOMAINES[d]} <i>{M.tisseursValides(m).filter((t) => t.domaines.includes(d)).length}</i>
          </Link>
        ))}
      </div>
      <p className="m-note" aria-live="polite">
        {liste.length} {liste.length > 1 ? "tisseurs" : "tisseur"}
      </p>
      {liste.length === 0 ? (
        <div className="m-card m-vide">
          <b>Personne pour ce filtre</b>
          <p>Laissez la Fondation choisir : elle connaît aussi les tisseurs en cours de validation.</p>
          <Link href={lienDemande} className="m-btn">
            Demander une session
          </Link>
        </div>
      ) : null}
      <div className="m-cards">
        {liste.map(({ t, d, s }) => (
          <article key={t.id} className="m-card m-pc carte-cliquable">
            <div className="m-pc-top">
              <VisageTisseur t={t} taille="l" decoratif />
              <div>
                <b>{M.nomComplet(t)}</b>
                <span>{t.metierLong}</span>
              </div>
            </div>
            <p className="m-note">{t.presentation}</p>
            <div className="m-tags">
              {t.domaines.map((x) => (
                <span key={x} className="m-tag">
                  {DOMAINES[x]}
                </span>
              ))}
            </div>
            <div className="m-meta">
              <span>
                <Icon name="agenda" size={14} />
                {s.sessions} sessions
              </span>
              <span>
                <Icon name="evaluations" size={14} />
                {s.avis ? `${M.note1(s.note)} sur 5` : "Nouveau"}
              </span>
              <span>{d < 15 ? "Tout près" : `${d} km`}</span>
            </div>
            <p className="m-note">Créneaux ouverts : {t.disponibilite}</p>
            <Link href={`${lienDemande}?tisseur=${t.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Demander une session avec ${M.nomComplet(t)}`}>
              Demander {t.civilite === "Madame" ? "cette tisseuse" : "ce tisseur"}
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
