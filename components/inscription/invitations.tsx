"use client";

// Invitations : bailleur (bêta, jamais d'inscription libre) et membre de l'équipe de la Fondation.
// Les noms viennent du monde : l'invitation porte l'identifiant (?b= ou ?m=), à défaut la première en cours.
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { nomRole, ROLES } from "@/lib/roles";
import { CaseA, ChampA, erreurMotDePasse, ResumeErreurs, useGarde } from "./formulaire";

function useParam(nom: string) {
  const [v, setV] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- paramètre lu après l'hydratation
    setV(new URLSearchParams(window.location.search).get(nom));
  }, [nom]);
  return v;
}

const INTERETS = ["Les chiffres d'impact", "Les rapports trimestriels", "Les visites de terrain"];

export function InvitationBailleur() {
  const m = useMonde();
  const router = useRouter();
  const decider = useDecider();
  const b = M.bailleur(m, useParam("b") ?? undefined);
  const [mdp, setMdp] = useState("");
  const [interets, setInterets] = useState<string[]>([]);
  const g = useGarde({ "b-mdp": erreurMotDePasse(mdp) });
  if (!b)
    return (
      <div className="a-head">
        <h1>Cette invitation n&apos;est plus valable</h1>
        <p>Écrivez à la Fondation : elle vous enverra un nouveau lien.</p>
      </div>
    );
  const par = M.membre(m, b.invitePar) ?? m.equipe.find((x) => M.nomComplet(x) === b.invitePar) ?? M.contactFondation(m);
  const individuel = b.type === "individuel";
  return (
    <>
      <div className="a-head">
        <h1>{individuel ? `Bienvenue, Monsieur ${b.contact.nom}` : `Bienvenue sur votre espace, ${b.contact.prenom}`}</h1>
        <p>
          {M.nomComplet(par)} vous invite, au nom de la Fondation M, à suivre {individuel ? "les rencontres que vous soutenez" : `les programmes que ${b.nom} finance`}. Merci de croire en ces jeunes.
        </p>
      </div>
      <form
        className="a-form"
        style={{ flex: "none" }}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!g.valider()) return;
          decider({ type: "activerBailleur", bailleurId: b.id, interets, acteur: { nom: `${b.contact.prenom} ${b.contact.nom}`, espace: "systeme" } }, `Bienvenue ${b.contact.prenom}, l'espace de ${b.nom} est ouvert.`);
          router.push("/bailleur");
        }}
      >
        <div className="a-row">
          {individuel ? null : <ChampA id="b-org" libelle="Organisation" valeur={b.nom} onChange={() => {}} lecture aide="Renseignée par la Fondation." />}
          <ChampA id="b-nom" libelle="Votre nom" valeur={`${b.contact.prenom} ${b.contact.nom}`} onChange={() => {}} lecture aide={`Invitation du ${dateCourte(b.inviteLe, false)}.`} />
        </div>
        <ChampA id="b-mdp" libelle="Choisissez un mot de passe" type="password" valeur={mdp} onChange={setMdp} onBlur={() => g.quitter("b-mdp")} erreur={g.visible("b-mdp")} requis autoComplete="new-password" aide="10 caractères au moins." />
        <fieldset className="a-f" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="l" style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
            Ce qui vous intéresse le plus (facultatif)
          </legend>
          <div className="a-chips">
            {INTERETS.map((x) => (
              <label key={x}>
                <input type="checkbox" checked={interets.includes(x)} onChange={(e) => setInterets((l) => (e.target.checked ? [...l, x] : l.filter((y) => y !== x)))} />
                {x}
              </label>
            ))}
          </div>
        </fieldset>
        <ResumeErreurs visible={g.tente} reste={g.reste} />
        <button type="submit" className="a-btn a-btn--a" style={{ marginTop: "6px" }}>
          Accéder à mon espace
        </button>
      </form>
    </>
  );
}

export function InvitationMembre() {
  const m = useMonde();
  const router = useRouter();
  const decider = useDecider();
  const id = useParam("m");
  const p = M.membre(m, id ?? "pape") ?? m.equipe[0];
  const admin = M.membreParRole(m, "fondation_admin") ?? M.contactFondation(m);
  const [mdp, setMdp] = useState("");
  const [mdp2, setMdp2] = useState("");
  const [charte, setCharte] = useState(false);
  const g = useGarde({
    "f-mdp": erreurMotDePasse(mdp),
    "f-mdp2": mdp2 && mdp2 === mdp ? null : "Les deux mots de passe doivent être identiques.",
    "f-charte": charte ? null : "Cet engagement est demandé à chaque membre de l'équipe.",
  });
  const role = ROLES.find((r) => r.code === p.role);
  return (
    <>
      <div className="a-head">
        <h1>Activer votre compte, {p.prenom}</h1>
        <p>
          {admin.id === p.id ? "Votre" : `${M.nomComplet(admin)} vous invite. Votre`} rôle détermine ce que vous voyez. Choisissez un mot de passe, et c&apos;est parti.
        </p>
      </div>
      <div className="a-box" style={{ flexDirection: "row", alignItems: "center", gap: "14px" }}>
        <span aria-hidden="true" style={{ width: 44, height: 44, borderRadius: "50%", background: "#fffdb4", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>
          {M.initiales(p)}
        </span>
        <span>
          <b>{M.nomComplet(p)}</b>
          <br />
          <small style={{ color: "var(--ink2)" }}>
            Rôle : {nomRole(p.role).toLowerCase()}. {role?.mission}
          </small>
        </span>
      </div>
      <form
        className="a-form"
        style={{ flex: "none" }}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!g.valider()) return;
          decider({ type: "activerMembre", membreId: p.id, acteur: { nom: M.nomComplet(p), espace: "fondation" } }, `Bienvenue dans l'équipe, ${p.prenom}.`);
          router.push("/fondation");
        }}
      >
        <ChampA id="f-mdp" libelle="Mot de passe" type="password" valeur={mdp} onChange={setMdp} onBlur={() => g.quitter("f-mdp")} erreur={g.visible("f-mdp")} requis autoComplete="new-password" aide="10 caractères au moins." />
        <ChampA id="f-mdp2" libelle="Confirmer le mot de passe" type="password" valeur={mdp2} onChange={setMdp2} onBlur={() => g.quitter("f-mdp2")} erreur={g.visible("f-mdp2")} requis autoComplete="new-password" />
        <CaseA id="f-charte" coche={charte} onChange={setCharte} erreur={g.visible("f-charte")}>
          Je m&apos;engage à ne jamais partager les coordonnées des intervenants ni des jeunes hors de la Fondation.
        </CaseA>
        <ResumeErreurs visible={g.tente} reste={g.reste} />
        <button type="submit" className="a-btn a-btn--a" style={{ marginTop: "6px" }}>
          Activer mon compte
        </button>
      </form>
    </>
  );
}
