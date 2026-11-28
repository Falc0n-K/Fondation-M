"use client";

import { useId, useState } from "react";
import { useMembreCourant } from "@/components/messages";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateCourte } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import type { Canal, ModeleMessage } from "@/lib/demo/monde";

// Pas de maquette : modèles des messages automatiques, par événement du parcours.
// Règle (décision 3) : jamais de SMS ni de WhatsApp vers un mineur ou un parent.
export function ModelesMessages() {
  const m = useMonde();
  const { role } = useRole();
  const { lire, ecrire } = useFiltresUrl();
  const peut = peutModifier(role, "reglages");
  const choisi = m.modeles.find((x) => x.id === lire("modele")) ?? m.modeles[0];
  const evt = M.EVENEMENTS.find((e) => e.code === choisi.evenement)!;
  const duMeme = m.modeles.filter((x) => x.evenement === choisi.evenement);

  return (
    <>
      <section className="m-card" aria-labelledby="regles-modeles">
        <h2 className="m-lab" id="regles-modeles" style={{ marginBottom: 8 }}>
          Les règles qui protègent les jeunes
        </h2>
        <ul className="f-regles">
          <li>Jamais de SMS ni de WhatsApp vers un élève mineur ou un parent : la plateforme ne garde aucun numéro.</li>
          <li>Les rappels aux élèves passent par l&apos;école, qui les transmet à sa façon.</li>
          <li>Pas de relance à trois mois pour les mineurs.</li>
          <li>Aucune coordonnée d&apos;un établissement ou d&apos;un tisseur dans un message destiné à l&apos;autre.</li>
        </ul>
      </section>
      {!peut ? (
        <p className="m-delai" role="note" style={{ alignSelf: "flex-start" }}>
          Vous consultez les modèles en lecture : seule la direction et l&apos;administration les modifient.
        </p>
      ) : null}
      <div className="f-modeles">
        <nav className="f-evts" aria-label="Événements">
          {M.EVENEMENTS.map((e) => {
            const liste = m.modeles.filter((x) => x.evenement === e.code);
            return (
              <button
                key={e.code}
                type="button"
                className="f-evt"
                aria-current={e.code === choisi.evenement ? "true" : undefined}
                onClick={() => ecrire({ modele: liste[0]?.id ?? null })}
              >
                <b>{e.libelle}</b>
                <span className="m-note">{e.quand}</span>
                <span className="f-evt-canaux">
                  {liste.map((x) => (
                    <span key={x.id} className={`f-canal${x.actif ? "" : " f-canal--off"}`}>
                      {M.CANAUX[x.canal]}
                      <span className="m-vh">{x.actif ? ", actif" : ", désactivé"}</span>
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </nav>
        <section className="m-card f-editeur" aria-labelledby="titre-modele">
          <div>
            <p className="m-lab">{evt.quand}</p>
            <h2 id="titre-modele" style={{ font: "800 22px/28px var(--font-schibsted),sans-serif", margin: "6px 0 0" }}>
              {evt.libelle}
            </h2>
          </div>
          {duMeme.length > 1 ? (
            <div className="m-filtres" data-gere role="group" aria-label="Messages envoyés pour cet événement">
              {duMeme.map((x) => (
                <button key={x.id} type="button" aria-pressed={x.id === choisi.id} onClick={() => ecrire({ modele: x.id })}>
                  {M.CANAUX[x.canal]}, {M.DESTINATAIRES[x.destinataire].toLowerCase()}
                </button>
              ))}
            </div>
          ) : null}
          <Editeur key={choisi.id} modele={choisi} peut={peut} />
        </section>
      </div>
    </>
  );
}

function Editeur({ modele, peut }: { modele: ModeleMessage; peut: boolean }) {
  const m = useMonde();
  const decider = useDecider();
  const { role } = useRole();
  const moi = useMembreCourant();
  const [canal, setCanal] = useState<Canal>(modele.canal);
  const [objet, setObjet] = useState(modele.objet ?? "");
  const [texte, setTexte] = useState(modele.texte);
  const [actif, setActif] = useState(modele.actif);
  const idCanal = useId();
  const idObjet = useId();
  const idTexte = useId();
  const idErr = useId();
  const idActif = useId();
  const valeurs = M.variablesApercu(m, modele);
  const inconnues = [...M.variablesInconnues(texte), ...(canal === "email" ? M.variablesInconnues(objet) : [])];
  const vide = !texte.trim();
  const mineurs = modele.destinataire === "eleves_par_ecole";
  const longueur = M.remplir(texte, valeurs).length;
  const change = canal !== modele.canal || texte !== modele.texte || objet !== (modele.objet ?? "") || actif !== modele.actif;

  return (
    <form
      className="f-editeur"
      onSubmit={(e) => {
        e.preventDefault();
        if (!peut || vide || inconnues.length) return;
        decider(
          { type: "majModele", modeleId: modele.id, canal, objet, texte, actif, role, acteur: { nom: M.nomComplet(moi), espace: "fondation" } },
          "Modèle enregistré. Les prochains messages partiront avec ce texte.",
        );
      }}
    >
      <dl className="m-dl">
        <dt>Destinataire</dt>
        <dd>{M.DESTINATAIRES[modele.destinataire]}</dd>
        {modele.modifieLe ? (
          <>
            <dt>Dernière modification</dt>
            <dd>
              {dateCourte(modele.modifieLe)}, par {modele.modifiePar}
            </dd>
          </>
        ) : null}
      </dl>
      <div className="m-champ">
        <label htmlFor={idCanal}>Canal</label>
        <select id={idCanal} className="m-in" value={canal} disabled={!peut} onChange={(e) => setCanal(e.target.value as Canal)} aria-describedby={mineurs ? `${idCanal}-aide` : undefined}>
          {(Object.keys(M.CANAUX) as Canal[]).map((c) => (
            <option key={c} value={c} disabled={!M.canalAutorise(modele.destinataire, c)}>
              {M.CANAUX[c]}
              {!M.canalAutorise(modele.destinataire, c) ? " (interdit pour les mineurs)" : ""}
            </option>
          ))}
        </select>
        {mineurs ? (
          <p className="m-aide" id={`${idCanal}-aide`}>
            Ce rappel concerne des élèves mineurs : il part par e-mail au référent de l&apos;école, qui le transmet. Jamais de SMS ni de WhatsApp.
          </p>
        ) : null}
      </div>
      <label className="m-switch" htmlFor={idActif}>
        <span style={{ fontWeight: 600 }}>
          Message envoyé automatiquement
          <small style={{ display: "block", color: "var(--ink2)", fontSize: 12, fontWeight: 400 }}>Désactivé, il ne part plus, mais reste prêt.</small>
        </span>
        <input id={idActif} type="checkbox" checked={actif} disabled={!peut} onChange={(e) => setActif(e.target.checked)} />
      </label>
      {canal === "email" ? (
        <div className="m-champ">
          <label htmlFor={idObjet}>Objet de l&apos;e-mail</label>
          <input id={idObjet} className="m-in" value={objet} readOnly={!peut} onChange={(e) => setObjet(e.target.value)} />
        </div>
      ) : null}
      <div className="m-champ">
        <label htmlFor={idTexte}>Texte du message</label>
        <textarea
          id={idTexte}
          className="m-in"
          rows={6}
          value={texte}
          readOnly={!peut}
          onChange={(e) => setTexte(e.target.value)}
          aria-invalid={vide || inconnues.length > 0}
          aria-describedby={`${idTexte}-vars${vide || inconnues.length ? ` ${idErr}` : ""}`}
        />
        {vide ? (
          <p className="m-erreur" id={idErr}>
            Le message ne peut pas être vide.
          </p>
        ) : inconnues.length ? (
          <p className="m-erreur" id={idErr}>
            Variable inconnue : {inconnues.map((v) => `{${v}}`).join(", ")}. Choisissez-en une dans la liste ci-dessous.
          </p>
        ) : null}
        {canal === "sms" ? (
          <p className="m-aide" aria-live="polite">
            {longueur} caractères une fois rempli{longueur > 160 ? " : plus de 160, le SMS partira en plusieurs parties." : "."}
          </p>
        ) : null}
      </div>
      <div id={`${idTexte}-vars`}>
        <p className="m-note" style={{ marginBottom: 6 }}>
          Variables disponibles, remplacées à l&apos;envoi :
        </p>
        <ul className="f-vars" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {M.VARIABLES.map((v) => (
            <li key={v.cle}>
              <code title={v.libelle}>{`{${v.cle}}`}</code> <span className="m-vh">{v.libelle}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="m-lab" style={{ marginBottom: 8 }}>
          Aperçu, avec une vraie session
        </p>
        <div className={`f-apercu${canal === "email" ? "" : " f-apercu--sms"}`}>
          {canal === "email" ? <b>{M.remplir(objet, valeurs)}</b> : <small className="m-doux">{M.CANAUX[canal]}, Fondation M</small>}
          <p>{M.remplir(texte, valeurs)}</p>
        </div>
      </div>
      {peut ? (
        <button type="submit" className="m-btn m-btn--accent" style={{ alignSelf: "flex-start" }} disabled={!change} aria-disabled={vide || inconnues.length > 0}>
          Enregistrer le modèle
        </button>
      ) : null}
    </form>
  );
}
