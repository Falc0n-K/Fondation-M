"use client";

// Administration de la Fondation : la liste des comptes et les paramètres, calculés depuis le monde.
import Link from "next/link";
import { useId, useState } from "react";
import { Visage } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateCourte, joursEntre, MAINTENANT } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { paginer, useFiltresUrl } from "@/lib/useFiltresUrl";
import { BarreFiltres, Choix, EffacerFiltres, EnTete, Recherche, trier, useTri } from "@/components/filtres";
import { DOMAINES, type Parametres } from "@/lib/demo/monde";
import { statut } from "@/lib/statuts";

const FAMILLES: { slug: string; libelle: string; code: M.FamilleUtilisateur | "tous" }[] = [
  { slug: "", libelle: "Tous les rôles", code: "tous" },
  { slug: "fondation", libelle: "Fondation", code: "fondation" },
  { slug: "etablissements", libelle: "Établissements", code: "etablissement" },
  { slug: "tisseurs", libelle: "Tisseurs", code: "tisseur" },
  { slug: "partenaires", libelle: "Partenaires", code: "partenaire" },
];

const PAR_PAGE = 10;

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;

// Maquette de référence : design/screens/fondation__AdminUtilisateurs.jpg
export function Utilisateurs() {
  const m = useMonde();
  const { lire, lien } = useFiltresUrl();
  const famille = FAMILLES.find((f) => f.slug === lire("role")) ?? FAMILLES[0];
  const q = lire("q");
  const statutFiltre = lire("statut");
  const tri = useTri();
  const tous = M.utilisateurs(m);
  const liste = trier(
    M.utilisateursFiltres(m, { famille: famille.code, q }).filter((u) => !statutFiltre || u.statut === statutFiltre),
    tri,
    {
      nom: (u) => `${u.nom} ${u.prenom}`,
      role: (u) => u.role,
      statut: (u) => M.LIBELLES_STATUT_UTILISATEUR[u.statut].libelle,
      activite: (u) => u.depuis.quand,
    },
  );
  const optionsRole = FAMILLES.map((f) => ({ valeur: f.slug, libelle: f.libelle }));
  const optionsStatut = [
    { valeur: "", libelle: "Tous les statuts" },
    ...(Object.entries(M.LIBELLES_STATUT_UTILISATEUR) as [string, { libelle: string }][]).map(([k, v]) => ({ valeur: k, libelle: v.libelle })),
  ];
  const { items, page, pages, de, a, total } = paginer(liste, Number(lire("page", "1")), PAR_PAGE);

  const actifs = tous.filter((u) => u.statut === "actif");
  const compte = (f: M.FamilleUtilisateur) => actifs.filter((u) => u.famille === f).length;
  const attente = tous.filter((u) => u.statut === "a_valider");
  const plusAncien = attente.map((u) => u.depuis.quand).sort()[0];
  const invites = tous.filter((u) => u.statut === "invite");

  const exporter = () => {
    const lignes = [
      ["Prénom", "Nom", "Structure", "Rôle", "Statut", "Dernière activité"],
      ...liste.map((u) => [u.prenom, u.nom, u.structure, u.role, M.LIBELLES_STATUT_UTILISATEUR[u.statut].libelle, `${u.depuis.libelle} ${dateCourte(u.depuis.quand, false)}`]),
    ];
    const csv = lignes.map((l) => l.map((c) => `"${c.replace(/"/g, '""')}"`).join(";")).join("\n");
    const url = URL.createObjectURL(new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8" }));
    const lienTelechargement = document.createElement("a");
    lienTelechargement.href = url;
    lienTelechargement.download = "utilisateurs-fondation-m.csv";
    lienTelechargement.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="ad-sys">
        <div className="m-card">
          <p className="m-lab">Comptes actifs</p>
          <p className="m-big">{actifs.length}</p>
          <p className="m-note">
            {pluriel(compte("etablissement"), "référent")}, {pluriel(compte("tisseur"), "tisseur")}, {pluriel(compte("fondation"), "membre")} de l&apos;équipe,{" "}
            {pluriel(compte("partenaire"), "partenaire")}
          </p>
        </div>
        <div className="m-card">
          <p className="m-lab">En validation</p>
          <p className="m-big" style={attente.length ? { color: "var(--accent)" } : undefined}>
            {attente.length}
          </p>
          <p className="m-note">
            {plusAncien ? `Le plus ancien attend depuis ${pluriel(Math.max(1, joursEntre(plusAncien, MAINTENANT)), "jour")}` : "Personne n'attend"}
          </p>
        </div>
        <div className="m-card">
          <p className="m-lab">Invitations envoyées</p>
          <p className="m-big">{invites.length}</p>
          <p className="m-note">{invites.length ? "En attente d'activation du compte" : "Toutes les invitations ont été acceptées"}</p>
        </div>
      </div>
      <div className="m-card">
        <BarreFiltres
          actions={
            <button type="button" className="m-btn m-btn--petit" onClick={exporter} disabled={!total}>
              <Icon name="telecharger" size={16} />
              Exporter la liste
            </button>
          }
        >
          <Recherche id="q-utilisateurs" libelle="Rechercher un nom, une structure" placeholder="Nom, structure" />
          <Choix cle="role" libelle="Rôle" options={optionsRole} mobile />
          <Choix cle="statut" libelle="Statut" options={optionsStatut} mobile />
          <EffacerFiltres cles={["role", "statut", "q", "tri"]} />
        </BarreFiltres>
        <div className="m-table-wrap">
          <table className="m-table ad-t">
            <caption className="m-vh">
              {pluriel(total, "utilisateur")}
            </caption>
            <thead>
              <tr>
                <EnTete cle="nom">Utilisateur</EnTete>
                <EnTete cle="role" filtre={{ cle: "role", libelle: "Filtrer par rôle", options: optionsRole }}>
                  Rôle
                </EnTete>
                <EnTete cle="statut" filtre={{ cle: "statut", libelle: "Filtrer par statut", options: optionsStatut }}>
                  Statut
                </EnTete>
                <EnTete cle="activite">Dernière activité</EnTete>
                <th scope="col">
                  <span className="m-vh">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((u) => {
                const st = M.LIBELLES_STATUT_UTILISATEUR[u.statut];
                return (
                  <tr className="carte-cliquable" key={u.id}>
                    <td>
                      <span className="m-who">
                        <Visage photo={u.photo} texte={M.initiales(u)} nom={`${u.prenom} ${u.nom}`} teinte={u.teinte} decoratif />
                        <span>
                          {u.prenom} {u.nom}
                          <span className="m-sub">{u.structure}</span>
                        </span>
                      </span>
                    </td>
                    <td data-label="Rôle">{u.role}</td>
                    <td>
                      <span className={`m-st ${st.couleur}`}>{st.libelle}</span>
                    </td>
                    <td data-label="Dernière activité">
                      {u.depuis.libelle} {dateCourte(u.depuis.quand, false)}
                    </td>
                    <td>
                      <Link href={u.lien} className="m-btn m-btn--petit lien-carte" aria-label={`Gérer le compte de ${u.prenom} ${u.nom}`}>
                        Gérer
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {total === 0 ? (
          <div className="m-vide">
            <b>Aucun compte ne correspond</b>
            <p>Essayez un autre mot, ou retirez le filtre de rôle.</p>
            <Link href={lien({ q: null, role: null, statut: null })} className="m-btn m-btn--petit" replace scroll={false}>
              Voir tous les comptes
            </Link>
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

/* ------------------------------- Paramètres ------------------------------- */

const MESSAGES = [
  { titre: "Proposition envoyée à un tisseur", texte: "Bonjour, la Fondation vous propose une session. Vous avez 48 h pour répondre, et nous restons joignables pour toute question." },
  { titre: "Rappel de session J-2", texte: "Votre session a lieu dans deux jours. Le lieu, l'heure et le référent présent sur place sont rappelés." },
  { titre: "Lien d'avis aux étudiants", texte: "Merci d'être venu. Deux écrans, une minute : votre avis anonyme aide le tisseur et la Fondation." },
  { titre: "Remerciement après la session", texte: "Merci pour votre engagement. Les jeunes vous ont laissé leurs mots, ils vous attendent dans votre espace." },
];

const CANAUX: { cle: keyof Parametres["canaux"]; titre: string; detail: string }[] = [
  { cle: "email", titre: "E-mail", detail: "Invitations, propositions, convocations des étudiants majeurs" },
  { cle: "sms", titre: "SMS", detail: "Rappels aux étudiants majeurs. Jamais pour les élèves mineurs : l'école les prévient." },
  { cle: "whatsapp", titre: "WhatsApp", detail: "Rappels de session aux tisseurs et aux référents" },
  { cle: "assistant", titre: "Assistant de la plateforme", detail: "Répond à partir des données de la plateforme" },
];

// Maquette de référence : design/screens/fondation__AdminParametres.jpg
export function ParametresPlateforme() {
  const m = useMonde();
  const decider = useDecider();
  const { role } = useRole();
  const peut = peutModifier(role, "reglages");
  const id = useId();
  // Brouillon des seuls interrupteurs touchés : le reste suit l'état enregistré.
  const [brouillon, setBrouillon] = useState<Partial<Parametres["canaux"]>>({});
  const canaux = { ...m.parametres.canaux, ...brouillon };
  const modifies = CANAUX.filter((c) => canaux[c.cle] !== m.parametres.canaux[c.cle]);
  const etabs = m.etablissements;
  const valides = etabs.filter((e) => e.statutCompte === "valide");
  const nb = (t: string) => valides.filter((e) => (t === "universite" ? e.type === "universite" : e.type !== "universite")).length;
  const enAttente = etabs.filter((e) => e.statutCompte === "invite" || e.statutCompte === "a_valider").length;
  const domaines = Object.values(DOMAINES);
  const delai = (code: Parameters<typeof statut>[0]) => statut(code).delaiHeures ?? 0;

  const regles = [
    { titre: "Prise en charge d'une demande", valeur: `${delai("envoyee")} h`, detail: "Après réception, par la coordination" },
    { titre: "Réponse promise à l'établissement", valeur: `${delai("en_recherche")} h`, detail: "Un tisseur proposé, depuis la réception" },
    { titre: "Réponse du tisseur à une proposition", valeur: `${delai("proposee")} h`, detail: "Puis relance par la Fondation" },
    { titre: "Seuil d'anonymat des avis", valeur: `${M.SEUIL_AVIS} réponses`, detail: "En dessous, la synthèse reste masquée" },
    { titre: "Réponse aux partenaires", valeur: `${M.DELAI_PARTENAIRE_H} h`, detail: "Demandes des mécènes et partenaires financiers" },
  ];

  return (
    <div className="ad-2">
      <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
        <section className="ad-sec">
          <h2>Règles du programme</h2>
          <p className="m-note">Fixées par les décisions de cadrage. Le moteur de la plateforme les applique partout.</p>
          {regles.map((r) => (
            <div key={r.titre} className="fb-regle">
              <span>
                {r.titre}
                <small>{r.detail}</small>
              </span>
              <b>{r.valeur}</b>
            </div>
          ))}
        </section>
        <section className="ad-sec">
          <h2>Référentiels</h2>
          <div className="ad-row">
            <span>
              <b>Thèmes</b>
              <br />
              <small style={{ color: "var(--ink2)" }}>
                {domaines.length} thèmes : {domaines.join(", ")}
              </small>
            </span>
          </div>
          <div className="ad-row">
            <span>
              <b>Établissements</b>
              <br />
              <small style={{ color: "var(--ink2)" }}>
                {pluriel(nb("universite"), "université")} et {pluriel(nb("ecole"), "école")} partenaires, {enAttente} en attente
              </small>
            </span>
            <Link href="/fondation/etablissements" className="m-btn m-btn--petit">
              Voir les établissements
            </Link>
          </div>
          <div className="ad-row">
            <span>
              <b>Tisseurs</b>
              <br />
              <small style={{ color: "var(--ink2)" }}>
                {pluriel(M.tisseursValides(m).length, "tisseur")} validés, {pluriel(M.candidatures(m).length, "candidature")} en cours
              </small>
            </span>
            <Link href="/fondation/intervenants" className="m-btn m-btn--petit">
              Voir les tisseurs
            </Link>
          </div>
          <div className="ad-row">
            <span>
              <b>Chartes</b>
              <br />
              <small style={{ color: "var(--ink2)" }}>Tisseur, établissement, partenaire</small>
            </span>
          </div>
        </section>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
        <section className="ad-sec">
          <h2>Messages automatiques</h2>
          {MESSAGES.map((x) => (
            <details key={x.titre} className="fb-details">
              <summary>{x.titre}</summary>
              <p>{x.texte}</p>
            </details>
          ))}
        </section>
        <form
          className="ad-sec"
          aria-labelledby={`${id}-canaux`}
          onSubmit={(e) => {
            e.preventDefault();
            if (!peut || !modifies.length) return;
            const resume = modifies.map((c) => `${c.titre} ${canaux[c.cle] ? "activé" : "désactivé"}`).join(", ");
            decider({ type: "enregistrerParametres", parametres: { ...m.parametres, canaux }, resume }, `Paramètres enregistrés : ${resume}. La modification est tracée dans le journal.`);
            setBrouillon({});
          }}
        >
          <h2 id={`${id}-canaux`}>Canaux et intégrations</h2>
          {CANAUX.map((c) => (
            <label key={c.cle} className="m-switch">
              <span style={{ fontWeight: 600 }}>
                {c.titre}
                <small style={{ display: "block", color: "var(--ink2)", fontSize: 12, fontWeight: 400 }}>{c.detail}</small>
              </span>
              <input type="checkbox" role="switch" checked={canaux[c.cle]} disabled={!peut} onChange={(e) => setBrouillon({ ...brouillon, [c.cle]: e.target.checked })} />
            </label>
          ))}
          <button type="submit" className="m-btn m-btn--accent" disabled={!peut || !modifies.length} style={{ alignSelf: "flex-start" }}>
            Enregistrer les paramètres
          </button>
          {!peut ? <p className="m-note">Seule la direction modifie ces paramètres.</p> : null}
        </form>
        <section className="ad-sec">
          <h2>Données personnelles</h2>
          <div className="ad-row">
            <span>Exporter les données d&apos;un utilisateur</span>
            <Link href="/fondation/administration" className="m-btn m-btn--petit">
              Ouvrir les utilisateurs
            </Link>
          </div>
          <div className="ad-row">
            <span>Conservation des émargements, élèves mineurs</span>
            <b>1 an, puis anonymisés</b>
          </div>
          <div className="ad-row">
            <span>Conservation des émargements, étudiants majeurs</span>
            <b>3 ans</b>
          </div>
          <div className="ad-row">
            <span>Identité des élèves mineurs</span>
            <b>Fin d&apos;année scolaire + 1 an</b>
          </div>
        </section>
      </div>
    </div>
  );
}
