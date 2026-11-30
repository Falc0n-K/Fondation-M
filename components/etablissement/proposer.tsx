"use client";

// Maquette de référence : design/screens/universite__ProposerIntervenant.jpg
// L'université propose un professionnel de son réseau : la proposition devient une candidature de
// tisseur, que la Fondation valide comme toutes les autres (échange, charte).
import Link from "next/link";
import { useState } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { DOMAINES, type Domaine } from "@/lib/demo/monde";
import * as M from "@/lib/moteur";
import { useEtablissement } from "@/lib/demo/etablissement";
const LIENS = ["Ancien élève ou étudiant", "Partenaire de l'établissement", "Enseignant vacataire", "Autre"];
const STATUT: Record<string, { libelle: string; classe: string }> = {
  candidature: { libelle: "En échange", classe: "m-doux" },
  valide: { libelle: "Validé", classe: "m-ok" },
  suspendu: { libelle: "En pause", classe: "m-doux" },
  refuse: { libelle: "Non retenu", classe: "m-doux" },
};

type Champs = { civilite: string; prenom: string; nom: string; metier: string; email: string; telephone: string; ville: string; lien: string; apport: string };
const VIDE: Champs = { civilite: "", prenom: "", nom: "", metier: "", email: "", telephone: "", ville: "", lien: "", apport: "" };

export function ProposerProfil() {
  const courant = useEtablissement();
  const MOI = courant.id;
  const acteur = { nom: `${courant.referent.affichage}, ${courant.etab.sigle}`, espace: "etablissement" as const };
  const m = useMonde();
  const decider = useDecider();
  const [c, setC] = useState<Champs>(VIDE);
  const [themes, setThemes] = useState<Domaine[]>([]);
  const [accord, setAccord] = useState(false);
  const [tente, setTente] = useState(false);
  const maj = (k: keyof Champs) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setC((x) => ({ ...x, [k]: e.target.value }));
  const erreurs: Record<string, string | null> = {
    "p-civilite": c.civilite ? null : "Choisissez une civilité.",
    "p-prenom": c.prenom.trim() ? null : "Indiquez son prénom.",
    "p-nom": c.nom.trim() ? null : "Indiquez son nom.",
    "p-metier": c.metier.trim() ? null : "Indiquez son métier.",
    "p-email": /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim()) ? null : "Indiquez une adresse e-mail complète.",
    "p-themes": themes.length ? null : "Choisissez au moins un thème.",
    "p-accord": accord ? null : "La Fondation ne contacte que les personnes qui ont donné leur accord.",
  };
  const err = (k: string) => (tente ? erreurs[k] : null);
  const champ = (id: string, libelle: string, k: keyof Champs, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="m-champ">
      <label htmlFor={id}>{libelle}</label>
      <input id={id} className="m-in" value={c[k]} onChange={maj(k)} aria-invalid={err(id) ? true : undefined} aria-describedby={err(id) ? `${id}-err` : undefined} {...props} />
      {err(id) ? (
        <p className="m-erreur" id={`${id}-err`}>
          {err(id)}
        </p>
      ) : null}
    </div>
  );
  const proposes = m.tisseurs.filter((t) => t.proposePar === MOI);
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Agrandir le tissage</p>
          <h1 className="m-h1">Proposer un intervenant de votre réseau</h1>
          <p className="m-sous">Un ancien étudiant, un partenaire, un enseignant vacataire : vous connaissez des parcours qui inspireront vos étudiants.</p>
        </div>
      </header>
      <div className="f-wrap">
        <form
          id="proposer-profil"
          noValidate
          style={{ display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}
          onSubmit={(e) => {
            e.preventDefault();
            setTente(true);
            const premier = Object.keys(erreurs).find((k) => erreurs[k]);
            if (premier) return document.getElementById(premier)?.focus();
            decider(
              {
                type: "creerCandidature",
                civilite: c.civilite === "Madame" ? "Madame" : "Monsieur",
                prenom: c.prenom.trim(), nom: c.nom.trim(), metier: c.metier.trim(), employeur: "",
                domaine: themes[0], ville: c.ville.trim() || M.etablissement(m, MOI).ville,
                presentation: [c.lien, c.apport.trim()].filter(Boolean).join(". "),
                charte: false, proposePar: MOI, email: c.email.trim(), telephone: c.telephone.trim() || undefined,
                acteur,
              },
              `Merci, la Fondation a reçu le profil de ${c.prenom.trim()} ${c.nom.trim()}. Elle l'invite à candidater.`,
            );
            setC(VIDE);
            setThemes([]);
            setAccord(false);
            setTente(false);
          }}
        >
          <section className="f-sec">
            <h2>Qui proposez-vous&nbsp;?</h2>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor="p-civilite">Civilité</label>
                <select id="p-civilite" className="m-in" value={c.civilite} onChange={maj("civilite")} aria-invalid={err("p-civilite") ? true : undefined} aria-describedby={err("p-civilite") ? "p-civilite-err" : undefined}>
                  <option value="">Choisir</option>
                  <option>Madame</option>
                  <option>Monsieur</option>
                </select>
                {err("p-civilite") ? <p className="m-erreur" id="p-civilite-err">{err("p-civilite")}</p> : null}
              </div>
              {champ("p-metier", "Métier", "metier")}
            </div>
            <div className="f-2">
              {champ("p-prenom", "Prénom", "prenom", { autoComplete: "off" })}
              {champ("p-nom", "Nom", "nom", { autoComplete: "off" })}
            </div>
            <div className="f-2">
              {champ("p-email", "E-mail", "email", { type: "email", autoComplete: "off" })}
              {champ("p-tel", "Téléphone (facultatif)", "telephone", { type: "tel", inputMode: "tel" })}
            </div>
            {champ("p-ville", "Ville (facultatif)", "ville")}
          </section>
          <section className="f-sec">
            <h2>Pourquoi cette personne&nbsp;?</h2>
            <div className="m-champ">
              <label htmlFor="p-lien">Son lien avec vous (facultatif)</label>
              <select id="p-lien" className="m-in" value={c.lien} onChange={maj("lien")}>
                <option value="">Choisir</option>
                {LIENS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <fieldset className="m-champ" style={{ border: 0, padding: 0, margin: 0 }} aria-describedby={err("p-themes") ? "p-themes-err" : undefined}>
              <legend className="m-l2">Thèmes qu&apos;elle peut aborder</legend>
              <div className="m-pills" id="p-themes" tabIndex={-1}>
                {(Object.keys(DOMAINES) as Domaine[]).map((d) => (
                  <button key={d} type="button" aria-pressed={themes.includes(d)} onClick={() => setThemes((l) => (l.includes(d) ? l.filter((x) => x !== d) : [...l, d]))}>
                    {DOMAINES[d]}
                  </button>
                ))}
              </div>
              {err("p-themes") ? <p className="m-erreur" id="p-themes-err">{err("p-themes")}</p> : null}
            </fieldset>
            <div className="m-champ">
              <label htmlFor="p-apport">Ce qu&apos;elle apporterait aux étudiants (facultatif)</label>
              <textarea id="p-apport" className="m-in" value={c.apport} onChange={maj("apport")} />
            </div>
          </section>
          <section className="f-sec">
            <h2>Son accord</h2>
            <label className="m-check" style={{ border: 0 }} htmlFor="p-accord">
              <input id="p-accord" type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} aria-invalid={err("p-accord") ? true : undefined} aria-describedby={err("p-accord") ? "p-accord-err" : undefined} />
              <span>Cette personne a accepté d&apos;être contactée par la Fondation M.</span>
            </label>
            {err("p-accord") ? <p className="m-erreur" id="p-accord-err">{err("p-accord")}</p> : null}
            <p className="m-aide">La Fondation valide chaque profil avant toute intervention, même lorsqu&apos;il est proposé par une université.</p>
          </section>
          <div className="m-btns" style={{ justifyContent: "flex-end" }}>
            <Link href="/etablissement" className="m-btn">
              Annuler
            </Link>
            <button type="submit" className="m-btn m-btn--accent">
              Envoyer à la Fondation
            </button>
          </div>
        </form>
        <aside className="f-aside">
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p className="m-lab">Ce qui se passe ensuite</p>
            <ol className="p-tl">
              <li>
                <b>La Fondation reçoit votre proposition</b>
                <small>Aujourd&apos;hui</small>
              </li>
              <li>
                <b>Elle invite la personne à candidater</b>
                <small>Un lien d&apos;inscription simplifié</small>
              </li>
              <li>
                <b>Échange et charte</b>
                <small>Comme pour chaque tisseur de destins</small>
              </li>
              <li>
                <b>Vous êtes prévenu</b>
                <small>Dès que le profil est validé</small>
              </li>
            </ol>
          </div>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className="m-lab">Vos propositions</p>
            {proposes.length === 0 ? <p className="m-note">Aucune pour l&apos;instant. Chaque profil proposé élargit le tissage.</p> : null}
            {proposes.map((t) => (
              <div className="m-ligne" key={t.id}>
                <p className="m-n">{M.nomComplet(t)}</p>
                <p className={`m-s ${STATUT[t.statut].classe}`}>{STATUT[t.statut].libelle}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
