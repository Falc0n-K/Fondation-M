"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useDispatch, useMonde } from "@/lib/demo/etat";
import { dateLongue, heure } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { SESSION_ETUDIANT } from "./evaluation";

// Maquettes de référence : design/screens/etudiant__EtuEmargement.jpg et EtuEmargementOk.jpg
// Université (étudiants majeurs) : un seul QR code par session. Le scan à l'entrée émarge ;
// une fois l'émargement clos par le référent, la même page passe à l'avis anonyme.
export function EmargementEtudiant() {
  const m = useMonde();
  const dispatch = useDispatch();
  const params = useSearchParams();
  const s = M.session(m, params.get("s") ?? SESSION_ETUDIANT) ?? M.session(m, SESSION_ETUDIANT)!;
  const t = M.tisseur(m, s.tisseurId);
  const e = M.etablissement(m, s.etablissementId);
  const cle = `fm-emarge-${s.id}`;
  const [emarge, setEmarge] = useState(false);
  const [nom, setNom] = useState("");
  const [numero, setNumero] = useState("");
  const [filiere, setFiliere] = useState("");
  const [touche, setTouche] = useState(false);
  const ids = { nom: useId(), num: useId(), fil: useId() };
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- présence mémorisée sur ce téléphone
      setEmarge(localStorage.getItem(cle) === "1");
    } catch {}
  }, [cle]);

  const entete = (
    <div className="x-top">
      <small>
        {e.sigle} · Fondation M
      </small>
      <h1>{s.theme}</h1>
      <p>
        {dateLongue(s.debut)} à {heure(s.fin)}, {s.lieu}
        {t ? `, avec ${M.nomComplet(t)}` : ""}.
      </p>
    </div>
  );

  if (s.mineurs)
    return (
      <div className="e m" data-gere style={{ flexWrap: "nowrap", padding: 0 }}>
        <div className="x">
          {entete}
          <div className="x-body">
            <p style={{ fontWeight: 600 }}>Ici, c&apos;est ton école qui note les présents sur la feuille de la classe. Tu n&apos;as rien à faire, profite de la rencontre.</p>
          </div>
        </div>
      </div>
    );

  if (s.phase === "avis")
    return (
      <div className="e m" data-gere style={{ flexWrap: "nowrap", padding: 0 }}>
        <div className="x">
          {entete}
          <div className="x-body">
            <p style={{ fontWeight: 600 }}>La session se termine. Deux minutes pour dire ce que tu en retiens ? C&apos;est anonyme : personne ne saura qui a répondu.</p>
            <Link href={`/etudiant/evaluation?s=${s.id}`} className="x-btn">
              Donner mon avis
            </Link>
          </div>
        </div>
      </div>
    );

  if (emarge)
    return (
      <div className="e m" data-gere style={{ flexWrap: "nowrap", padding: 0 }}>
        <div className="x">
          {entete}
          <div className="x-body" role="status">
            <p style={{ fontSize: 20, fontWeight: 800 }}>Ta présence est enregistrée. Bonne rencontre.</p>
            <p>Garde cette page ouverte : à la fin de la session, elle te proposera de donner ton avis, avec le même QR code.</p>
          </div>
        </div>
      </div>
    );

  const vide = !nom.trim() || !numero.trim();
  return (
    <div className="e m" data-gere style={{ flexWrap: "nowrap", padding: 0 }}>
      <div className="x">
        {entete}
        <form
          className="x-body"
          noValidate
          onSubmit={(ev) => {
            ev.preventDefault();
            setTouche(true);
            if (vide) return;
            dispatch({ type: "emarger", sessionId: s.id, nom, numero, filiere: filiere || s.public });
            try {
              localStorage.setItem(cle, "1");
            } catch {}
            setEmarge(true);
          }}
        >
          <p style={{ fontWeight: 600 }}>Indique ta présence en 20 secondes. Ça nous aide à savoir combien de jeunes ont vraiment été touchés.</p>
          <div className="m-champ">
            <label htmlFor={ids.nom}>Prénom et nom</label>
            <input id={ids.nom} className="m-in" autoComplete="name" value={nom} onChange={(x) => setNom(x.target.value)} aria-invalid={touche && !nom.trim()} />
          </div>
          <div className="m-champ">
            <label htmlFor={ids.num}>Numéro étudiant</label>
            <input id={ids.num} className="m-in" value={numero} onChange={(x) => setNumero(x.target.value)} aria-invalid={touche && !numero.trim()} aria-describedby={`${ids.num}-a`} />
            <p className="m-aide" id={`${ids.num}-a`}>
              Il reste connu de ton université et de la Fondation seulement.
            </p>
          </div>
          <div className="m-champ">
            <label htmlFor={ids.fil}>Filière et année</label>
            <select id={ids.fil} className="m-in" value={filiere} onChange={(x) => setFiliere(x.target.value)}>
              <option value="">Choisis ta filière</option>
              <option>{s.public}</option>
              <option>Autre filière</option>
            </select>
          </div>
          {touche && vide ? <p className="m-erreur">Il manque ton nom ou ton numéro étudiant.</p> : null}
          <button type="submit" className="x-btn" style={{ border: 0, width: "100%" }}>
            Je suis présent
          </button>
        </form>
      </div>
    </div>
  );
}
