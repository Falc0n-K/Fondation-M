"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte } from "@/lib/dates";
import { Vide } from "@/components/etats";

const TYPES = [
  { v: "lycee", l: "Lycée" },
  { v: "college", l: "Collège" },
  { v: "universite", l: "Université" },
] as const;

// Maquette de référence : design/screens/fondation__InviterEcole.jpg
export function InviterEtablissement() {
  const m = useMonde();
  const decider = useDecider();
  const ids = { nom: useId(), sigle: useId(), type: useId(), ville: useId(), ref: useId(), email: useId(), msg: useId() };
  const [f, setF] = useState({ nom: "", sigle: "", type: "lycee" as (typeof TYPES)[number]["v"], ville: "", referent: "", email: "" });
  const [touche, setTouche] = useState(false);
  const [lien, setLien] = useState("");
  const maj = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const erreurs = {
    nom: f.nom.trim() ? "" : "Le nom de l'établissement est nécessaire.",
    ville: f.ville.trim() ? "" : "Indiquez la ville.",
    referent: f.referent.trim() ? "" : "Qui recevra l'invitation ?",
    email: /^\S+@\S+\.\S+$/.test(f.email) ? "" : "Une adresse e-mail complète, comme prenom@etablissement.sn.",
  };
  const ok = Object.values(erreurs).every((x) => !x);
  const enCours = m.etablissements.filter((e) => e.statutCompte === "invite" || e.statutCompte === "a_valider");
  const err = (k: keyof typeof erreurs) => (touche && erreurs[k] ? <p className="m-erreur">{erreurs[k]}</p> : null);
  const sigle = f.sigle.trim() || f.nom.trim().split(/\s+/).slice(-2).join(" ");

  return (
    <div className="m-grid" style={{ alignItems: "flex-start" }}>
      {lien ? (
        <section className="m-card" role="status" style={{ flex: "2 1 520px", display: "flex", flexDirection: "column", gap: 12 }}>
          <p className="m-lab">Invitation envoyée</p>
          <h2 style={{ font: "800 22px/28px var(--font-schibsted),sans-serif" }}>Merci, {f.nom} est invité</h2>
          <p>
            {f.referent} reçoit un e-mail avec son lien d&apos;activation, valable 7 jours. Dès que le compte est activé, il apparaît dans les validations.
          </p>
          <div className="m-recap">
            <p className="m-lab">En démonstration, ouvrez le lien comme le ferait {f.referent}</p>
            <Link href={lien} className="m-btn m-btn--petit" style={{ alignSelf: "flex-start" }}>
              Ouvrir le lien d&apos;activation
            </Link>
          </div>
          <button type="button" className="m-btn" style={{ alignSelf: "flex-start" }} onClick={() => { setLien(""); setF({ nom: "", sigle: "", type: "lycee", ville: "", referent: "", email: "" }); setTouche(false); }}>
            Inviter un autre établissement
          </button>
        </section>
      ) : (
        <form
          className="m-card m-form"
          style={{ flex: "2 1 520px", minWidth: 0, padding: 28 }}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setTouche(true);
            if (!ok) return;
            const id = sigle.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, "-");
            decider({ type: "inviterEtablissement", nom: f.nom.trim(), sigle, nature: f.type, ville: f.ville.trim(), referent: f.referent.trim(), email: f.email.trim() }, `Invitation envoyée à ${f.referent.trim()}.`);
            setLien(`/activer/ecole?e=${id}`);
          }}
        >
          <p className="m-lab">L&apos;établissement</p>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "2 1 260px" }}>
              <label htmlFor={ids.nom}>Nom</label>
              <input id={ids.nom} className="m-in" value={f.nom} onChange={maj("nom")} aria-invalid={touche && !!erreurs.nom} />
              {err("nom")}
            </div>
            <div className="m-champ" style={{ flex: "1 1 160px" }}>
              <label htmlFor={ids.type}>Type</label>
              <select id={ids.type} className="m-in" value={f.type} onChange={maj("type")}>
                {TYPES.map((t) => (
                  <option key={t.v} value={t.v}>
                    {t.l}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor={ids.sigle}>Nom court (facultatif)</label>
              <input id={ids.sigle} className="m-in" value={f.sigle} onChange={maj("sigle")} />
            </div>
            <div className="m-champ" style={{ flex: "1 1 200px" }}>
              <label htmlFor={ids.ville}>Ville</label>
              <input id={ids.ville} className="m-in" value={f.ville} onChange={maj("ville")} aria-invalid={touche && !!erreurs.ville} />
              {err("ville")}
            </div>
          </div>
          <p className="m-lab">Le ou la référente</p>
          <div className="m-row">
            <div className="m-champ" style={{ flex: "1 1 220px" }}>
              <label htmlFor={ids.ref}>Civilité et nom</label>
              <input id={ids.ref} className="m-in" value={f.referent} onChange={maj("referent")} aria-invalid={touche && !!erreurs.referent} />
              {err("referent")}
            </div>
            <div className="m-champ" style={{ flex: "1 1 220px" }}>
              <label htmlFor={ids.email}>E-mail</label>
              <input id={ids.email} className="m-in" type="email" value={f.email} onChange={maj("email")} aria-invalid={touche && !!erreurs.email} />
              {err("email")}
            </div>
          </div>
          <div className="m-champ">
            <label htmlFor={ids.msg}>Message d&apos;accompagnement</label>
            <textarea id={ids.msg} className="m-in" defaultValue="Bonjour, nous serions heureux d'accueillir vos élèves dans le programme Les tisseurs de destin. Ce lien vous permet d'activer votre compte en quelques minutes." />
          </div>
          <div className="m-actions-fixes">
            <Link href="/fondation/etablissements" className="m-btn">
              Revenir aux établissements
            </Link>
            <button type="submit" className="m-btn m-btn--accent">
              Envoyer l&apos;invitation
            </button>
          </div>
        </form>
      )}
      <aside className="x-aside" style={{ flex: "1 1 300px" }}>
        <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p className="m-lab">Les étapes</p>
          <ol className="m-frise">
            <li data-e="cours">
              <b>Invitation</b>
              <small>La Fondation envoie un lien personnel</small>
            </li>
            <li data-e="avenir">
              <b>Activation</b>
              <small>Mot de passe et profil de l&apos;établissement</small>
            </li>
            <li data-e="avenir">
              <b>Validation</b>
              <small>La Fondation vérifie le rôle du référent</small>
            </li>
          </ol>
        </div>
        <div className="m-card">
          <p className="m-lab" style={{ marginBottom: 8 }}>
            Invitations en cours
          </p>
          {enCours.length === 0 ? <Vide titre="Aucune invitation en attente" texte="Toutes les invitations envoyées ont trouvé réponse. Merci !" /> : null}
          {enCours.map((e) => (
            <div className="m-ligne" key={e.id}>
              <p className="m-n">{e.nom}</p>
              <p className={`m-t ${e.statutCompte === "a_valider" ? "m-alerte" : "m-doux"}`}>
                {e.statutCompte === "a_valider" ? "À valider" : `Invité le ${dateCourte(e.inviteLe, false)}`}
              </p>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

/** Mémorise l'établissement en cours d'activation (lien ?e=) pour la dernière étape. */
export function MemoriserActivation() {
  useEffect(() => {
    const e = new URLSearchParams(window.location.search).get("e");
    try {
      if (e) sessionStorage.setItem("fm-activation", e);
    } catch {}
  }, []);
  return null;
}
