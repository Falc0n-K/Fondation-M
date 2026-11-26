"use client";

import { useState } from "react";
import { Dialogue, VisageMembre } from "@/components/demo";
import { useMonde, useReinitialiser } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { quand } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DROITS, ENTREES, libelleNiveau, nomRole, ROLES } from "@/lib/roles";

// Maquette de référence : design/screens/fondation__Equipe.jpg
// Rôles et matrice de droits : proposition du 26 novembre 2026 (docs/roadmap.md).
export function EquipeEtRoles() {
  const m = useMonde();
  const { role, choisir } = useRole();
  return (
    <>
      <section className="m-card m-table-wrap">
        <table className="m-table">
          <caption>{m.equipe.length} personnes dans l&apos;équipe</caption>
          <thead>
            <tr>
              <th scope="col">Membre</th>
              <th scope="col">Rôle</th>
              <th scope="col">Dernière connexion</th>
              <th scope="col">
                <span className="m-vh">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {m.equipe.map((p) => (
              <tr key={p.id}>
                <td>
                  <span className="m-who">
                    <VisageMembre p={p} decoratif />
                    <span>
                      {M.nomComplet(p)}
                      <span className="m-sub">{p.email}</span>
                    </span>
                  </span>
                </td>
                <td data-label="Rôle">{nomRole(p.role)}</td>
                <td data-label="Dernière connexion">{quand(p.derniereConnexion)}</td>
                <td>
                  <button type="button" className="m-btn m-btn--petit" disabled={p.role === role} onClick={() => choisir(p.role)}>
                    {p.role === role ? "Votre rôle actuel" : `Voir l'espace comme ${p.prenom}`}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="m-card m-table-wrap">
        <p className="m-lab" style={{ marginBottom: 8 }}>
          Ce que chaque rôle voit et fait
        </p>
        <table className="m-table m-matrice">
          <caption className="m-vh">Matrice des droits par rôle et par entrée du menu</caption>
          <thead>
            <tr>
              <th scope="col">Rôle</th>
              {ENTREES.map((e) => (
                <th scope="col" key={e.code}>
                  {e.libelle}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROLES.map((r) => (
              <tr key={r.code}>
                <th scope="row">
                  {r.nom}
                  <span className="m-sub">{r.mission}</span>
                </th>
                {ENTREES.map((e) => {
                  const n = DROITS[r.code][e.code];
                  return (
                    <td key={e.code} data-label={e.libelle} className={n ? "" : "m-neutre"}>
                      {n ? libelleNiveau[n] : "Non"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="m-aide" style={{ marginTop: 12 }}>
          Proposition du 26 novembre, à valider par la direction. En démonstration, changez de rôle sous votre nom, dans le menu.
        </p>
      </section>
    </>
  );
}

export function Journal() {
  const m = useMonde();
  return (
    <section className="m-card">
      {m.journal.length === 0 ? <p className="m-note">Rien pour l&apos;instant.</p> : null}
      <ol className="m-frise">
        {m.journal.map((j, i) => (
          <li key={i} data-e="fait">
            <b>
              {j.qui} {j.quoi}
            </b>
            <small>{quand(j.quand)}</small>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ReinitialiserDemo() {
  const reinitialiser = useReinitialiser();
  const [ouvert, setOuvert] = useState(false);
  return (
    <section className="m-card" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 280px" }}>
        <p className="m-lab">Démonstration</p>
        <p style={{ marginTop: 6 }}>Les décisions prises dans la démo restent dans ce navigateur. Vous pouvez repartir du jeu de données d&apos;origine à tout moment.</p>
      </div>
      <button type="button" className="m-btn" onClick={() => setOuvert(true)}>
        Réinitialiser la démo
      </button>
      <Dialogue
        ouvert={ouvert}
        titre="Réinitialiser la démonstration ?"
        onFermer={() => setOuvert(false)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setOuvert(false)}>
              Garder mes changements
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              onClick={() => {
                reinitialiser();
                setOuvert(false);
              }}
            >
              Repartir de zéro
            </button>
          </>
        }
      >
        <p>Les demandes, validations et messages créés pendant la démo seront effacés de ce navigateur.</p>
      </Dialogue>
    </section>
  );
}
