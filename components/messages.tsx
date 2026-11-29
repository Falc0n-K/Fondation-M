"use client";

// Fil de messages d'une demande. La Fondation est au milieu : l'établissement et le tisseur
// lui écrivent, elle relaie si besoin vers l'autre partie. Jamais de coordonnées échangées,
// et chacun ne voit que ses propres échanges avec la Fondation (décisions 1 et 3).
import { useEffect, useId, useState } from "react";
import { Dialogue, Visage, VisageMembre } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useDecider, useDispatch, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { quand } from "@/lib/dates";
import * as M from "@/lib/moteur";
import type { Cote, Message, Monde } from "@/lib/demo/monde";

const ERREUR_COORDONNEES = "Retirez le numéro de téléphone ou l'adresse e-mail : la Fondation ne transmet jamais de coordonnées entre l'établissement et le tisseur.";

/** Le membre de l'équipe qui porte le rôle de démonstration choisi. */
export function useMembreCourant() {
  const m = useMonde();
  const { role } = useRole();
  return m.equipe.find((p) => p.role === role) ?? M.contactFondation(m);
}

function VisageAuteur({ m, x, vue }: { m: Monde; x: Message; vue: M.VueFil }) {
  if (x.auteur === "fondation") {
    const p = m.equipe.find((e) => x.de.startsWith(M.nomComplet(e))) ?? M.contactFondation(m);
    return <VisageMembre p={p} decoratif />;
  }
  if (x.auteur === "etablissement") {
    const e = m.etablissements.find((y) => y.id === x.auteurId);
    return <Visage texte={e ? M.initialesEtab(e) : "É"} nom={x.de} teinte={e?.teinte} decoratif />;
  }
  const t = M.tisseur(m, x.auteurId);
  // Côté Fondation et côté tisseur, le visage du tisseur ; jamais montré à l'établissement par ce biais.
  if (t && vue.cote !== "etablissement") return <Visage photo={t.photo} texte={M.initiales(t)} nom={M.nomComplet(t)} teinte={t.teinte} decoratif />;
  return <Visage texte="T" nom={x.de} decoratif />;
}

const versLibelle: Record<Cote, string> = { fondation: "à la Fondation", etablissement: "à l'établissement", tisseur: "au tisseur" };

function UnMessage({ m, x, vue, actions }: { m: Monde; x: Message; vue: M.VueFil; actions?: React.ReactNode }) {
  const nonLu = !x.lu && x.destinataire === vue.cote;
  const relaiPour = x.relaye ? (vue.cote === "fondation" ? `Relayé par ${x.relaye.par}, message de ${x.relaye.deNom}` : `Relayé par la Fondation, message de ${x.relaye.deNom}`) : null;
  return (
    <li className={`f-msg${x.auteur === vue.cote ? " f-msg--moi" : ""}`} data-non-lu={nonLu || undefined}>
      <VisageAuteur m={m} x={x} vue={vue} />
      <div className="f-msg-corps">
        <p className="f-msg-hd">
          <b>{x.auteur === vue.cote && vue.cote !== "fondation" ? "Vous" : x.de}</b>
          <span className="m-doux">{vue.cote === "fondation" ? versLibelle[x.destinataire] : x.auteur === vue.cote ? "à la Fondation" : ""}</span>
          <time dateTime={x.quand} className="m-doux">
            {quand(x.quand)}
          </time>
        </p>
        {relaiPour ? <p className="f-tag f-tag--relai">{relaiPour}</p> : null}
        {nonLu ? <p className="f-tag f-tag--neuf">Non lu</p> : null}
        <p className="f-msg-texte">{x.texte}</p>
        {x.relayeVers?.length && vue.cote === "fondation" ? (
          <p className="m-note">Déjà relayé {x.relayeVers.map((v) => versLibelle[v]).join(" et ")}.</p>
        ) : null}
        {actions ? <div className="f-msg-actions">{actions}</div> : null}
      </div>
    </li>
  );
}

/** Fil d'une demande, tel que le voit l'établissement ou le tisseur : lecture, puis écriture par « Écrire à Awa ». */
export function FilPartie({
  demandeId, vue, titre = "Vos échanges avec la Fondation", ancre = true,
}: { demandeId: string; vue: Exclude<M.VueFil, { cote: "fondation" }>; titre?: string; ancre?: boolean }) {
  const m = useMonde();
  const dispatch = useDispatch();
  const fil = M.filDe(m, demandeId, vue);
  const nonLus = fil.filter((x) => x.destinataire === vue.cote && !x.lu).length;
  // Ouvrir le fil, c'est le lire.
  useEffect(() => {
    if (nonLus) dispatch({ type: "marquerMessagesLus", demandeId, lecteur: vue.cote, lecteurId: vue.id });
  }, [nonLus, demandeId, vue.cote, vue.id, dispatch]);
  const autre = vue.cote === "etablissement" ? "au tisseur" : "à l'établissement";
  return (
    <section className="m-card f-fil" id={ancre ? "messages" : undefined} aria-label={titre}>
      <p className="m-lab">{titre}</p>
      {fil.length === 0 ? (
        <p className="m-note">Aucun message pour l&apos;instant. Une question ? Écrivez à la Fondation : elle relaie {autre} si besoin, sans jamais partager de coordonnées.</p>
      ) : (
        <ol className="f-liste">
          {fil.map((x) => (
            <UnMessage key={x.id} m={m} x={x} vue={vue} />
          ))}
        </ol>
      )}
    </section>
  );
}

/** Fil complet d'une demande, côté Fondation : non lus, relais vers l'autre partie et réponse. */
export function FilFondation({ demandeId }: { demandeId: string }) {
  const m = useMonde();
  const decider = useDecider();
  const dispatch = useDispatch();
  const { role } = useRole();
  const moi = useMembreCourant();
  const d = M.demande(m, demandeId);
  const [relai, setRelai] = useState<{ x: Message; vers: "etablissement" | "tisseur" } | null>(null);
  const [texteRelai, setTexteRelai] = useState("");
  const [vers, setVers] = useState<"etablissement" | "tisseur">("etablissement");
  const [reponse, setReponse] = useState("");
  const [touche, setTouche] = useState(false);
  const idRelai = useId();
  const idVers = useId();
  const idRep = useId();
  const idErr = useId();
  const idErrRelai = useId();
  if (!d) return null;
  const e = M.etablissement(m, d.etablissementId);
  const t = M.tisseur(m, d.tisseurId);
  const fil = M.filDe(m, d.id, { cote: "fondation" });
  const nonLus = M.messagesNonLus(m, d.id).length;
  const peut = peutModifier(role, "demandes");
  const acteur = { nom: M.nomComplet(moi), espace: "fondation" as const };
  const coordRep = M.contientCoordonnees(reponse);
  const coordRelai = M.contientCoordonnees(texteRelai);
  const versEffectif = vers === "tisseur" && !t ? "etablissement" : vers;
  const nomVers = (v: "etablissement" | "tisseur") => (v === "tisseur" ? (t ? M.nomComplet(t) : "le tisseur") : `${M.referentDe(m, e.id).affichage}, ${e.sigle}`);

  return (
    <section className="m-card f-fil" id="messages" aria-labelledby={`${idRep}-titre`}>
      <div className="m-hd">
        <p className="m-lab" id={`${idRep}-titre`}>
          Messages de la demande
          {nonLus ? <span className="f-compte"> · {nonLus} non lu{nonLus > 1 ? "s" : ""}</span> : null}
        </p>
        {nonLus && peut ? (
          <button type="button" className="m-btn m-btn--petit" onClick={() => dispatch({ type: "marquerMessagesLus", demandeId: d.id, lecteur: "fondation" })}>
            Marquer comme lus
          </button>
        ) : null}
      </div>
      <p className="m-note">
        L&apos;établissement et le tisseur vous écrivent. Vous relayez à l&apos;autre partie ce qui l&apos;aide, sans jamais transmettre de coordonnées.
      </p>
      {fil.length === 0 ? (
        <p className="m-note">Aucun message sur cette demande pour l&apos;instant.</p>
      ) : (
        <ol className="f-liste">
          {fil.map((x) => {
            const peutRelayer = peut && x.destinataire === "fondation" && x.auteur !== "fondation";
            const cible: "etablissement" | "tisseur" = x.auteur === "etablissement" ? "tisseur" : "etablissement";
            const deja = x.relayeVers?.includes(cible);
            return (
              <UnMessage
                key={x.id}
                m={m}
                x={x}
                vue={{ cote: "fondation" }}
                actions={
                  peutRelayer && !deja && (cible === "etablissement" || t) ? (
                    <button
                      type="button"
                      className="m-btn m-btn--petit"
                      onClick={() => {
                        setRelai({ x, vers: cible });
                        setTexteRelai(x.texte);
                      }}
                    >
                      <Icon name="message" size={16} />
                      {cible === "tisseur" ? "Relayer au tisseur" : "Relayer à l'établissement"}
                    </button>
                  ) : peutRelayer && cible === "tisseur" && !t ? (
                    <span className="m-note">Relais possible dès qu&apos;un tisseur est proposé.</span>
                  ) : null
                }
              />
            );
          })}
        </ol>
      )}
      {peut ? (
        <form
          className="f-repondre"
          onSubmit={(ev) => {
            ev.preventDefault();
            setTouche(true);
            if (!reponse.trim() || coordRep) return;
            decider(
              { type: "envoyerMessage", de: `${acteur.nom}, Fondation M`, a: nomVers(versEffectif), texte: reponse.trim(), demandeId: d.id, auteur: "fondation", destinataire: versEffectif, acteur },
              `Message envoyé à ${nomVers(versEffectif)}. Merci de garder le lien vivant.`,
            );
            setReponse("");
            setTouche(false);
          }}
        >
          <div className="m-champ">
            <label htmlFor={idVers}>Écrire à</label>
            <select id={idVers} className="m-in" value={versEffectif} onChange={(ev) => setVers(ev.target.value as "etablissement" | "tisseur")}>
              <option value="etablissement">{nomVers("etablissement")}</option>
              {t ? <option value="tisseur">{nomVers("tisseur")}, tisseur</option> : null}
            </select>
          </div>
          <div className="m-champ">
            <label htmlFor={idRep}>Votre message</label>
            <textarea
              id={idRep}
              className="m-in"
              rows={3}
              value={reponse}
              onChange={(ev) => setReponse(ev.target.value)}
              onBlur={() => setTouche(true)}
              aria-invalid={(touche && !reponse.trim()) || coordRep}
              aria-describedby={coordRep || (touche && !reponse.trim()) ? idErr : undefined}
            />
            {coordRep ? (
              <p className="m-erreur" id={idErr}>
                {ERREUR_COORDONNEES}
              </p>
            ) : touche && !reponse.trim() ? (
              <p className="m-erreur" id={idErr}>
                Quelques mots suffisent pour garder le lien.
              </p>
            ) : null}
          </div>
          <button type="submit" className="m-btn" style={{ alignSelf: "flex-start" }}>
            Envoyer le message
          </button>
        </form>
      ) : (
        <p className="m-note">Vous consultez ce fil en lecture : la coordination y répond.</p>
      )}
      <Dialogue
        ouvert={!!relai}
        titre={relai?.vers === "tisseur" ? `Relayer au tisseur, ${t ? M.nomComplet(t) : ""}` : `Relayer à ${e.nom}`}
        onFermer={() => setRelai(null)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setRelai(null)}>
              Revenir sans relayer
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              aria-disabled={coordRelai || !texteRelai.trim()}
              onClick={() => {
                if (!relai || coordRelai || !texteRelai.trim()) return;
                decider(
                  { type: "relayerMessage", messageId: relai.x.id, vers: relai.vers, texte: texteRelai.trim(), acteur },
                  relai.vers === "tisseur" ? `Message relayé à ${t ? M.nomComplet(t) : "au tisseur"}, sans aucune coordonnée.` : `Message relayé à ${e.sigle}, sans aucune coordonnée.`,
                );
                setRelai(null);
              }}
            >
              {relai?.vers === "tisseur" ? "Relayer au tisseur" : "Relayer à l'établissement"}
            </button>
          </>
        }
      >
        <div className="m-champ">
          <label htmlFor={idRelai}>Le message tel qu&apos;il sera relayé</label>
          <textarea
            id={idRelai}
            className="m-in"
            rows={5}
            value={texteRelai}
            onChange={(ev) => setTexteRelai(ev.target.value)}
            aria-invalid={coordRelai}
            aria-describedby={coordRelai ? idErrRelai : undefined}
          />
          {coordRelai ? (
            <p className="m-erreur" id={idErrRelai}>
              {ERREUR_COORDONNEES}
            </p>
          ) : (
            <p className="m-aide">Vous pouvez reformuler. Le message sera marqué « relayé par la Fondation ».</p>
          )}
        </div>
        <div className="m-recap">
          <p className="m-lab">Ce que verra {relai?.vers === "tisseur" ? (t ? M.nomComplet(t) : "le tisseur") : `${M.referentDe(m, e.id).affichage}`}</p>
          <p>
            Relayé par la Fondation, message de{" "}
            {relai?.x.auteur === "etablissement" ? e.nom : t && M.tisseurVisiblePourEtab(d) ? M.nomComplet(t) : "le tisseur sollicité"}.
          </p>
        </div>
      </Dialogue>
    </section>
  );
}
