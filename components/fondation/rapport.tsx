"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Dialogue, VisageTisseur } from "@/components/demo";
import { AidePdf, BoutonPdf } from "@/components/exports";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateCourte, MAINTENANT, nombre } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { BAILLEUR_DEMO } from "@/components/beta/bailleur";

// Maquette de référence : design/screens/fondation__RapportGenerer.jpg
// Parcours : générer depuis les chiffres calculés, relire, puis publier dans l'espace du partenaire.
export function GenererRapport({ beta }: { beta: boolean }) {
  const m = useMonde();
  const decider = useDecider();
  const { role } = useRole();
  const idChoix = useId();
  const actifs = M.bailleurs(m).filter((b) => b.statut === "actif");
  const [destinataire, setDestinataire] = useState(actifs[0]?.id ?? "");
  // Le rapport se calcule sur les seuls programmes du destinataire : chacun voit l'effet de son propre soutien.
  const st = M.statsBailleur(m, destinataire);
  const POUR = st.b.type === "individuel" ? `M. ${st.b.contact.prenom} ${st.b.contact.nom}` : st.b.nom;
  const idRapport = `r-2026-t4-${st.b.id}`;
  const i = { jeunes: st.jeunes, presence: st.presence, note: st.note };
  const tisseurPhare = st.phare?.tisseur ? { t: st.phare.tisseur, s: { jeunes: st.phare.jeunes } } : undefined;
  const phrase = st.phrase;
  const texteAuto = `Grâce à votre soutien, ${nombre(st.jeunes)} jeunes ont rencontré un professionnel, au fil de ${st.tenues.length} sessions dans ${st.etablissements} établissement${st.etablissements > 1 ? "s" : ""}. ${M.pct(st.presence)} des inscrits étaient bien là, et ils ont donné ${M.note1(st.note)} sur 5 à leurs tisseurs. Derrière chaque chiffre, une question posée et une porte qui s'entrouvre. Merci de tisser avec nous.`;
  const [texte, setTexte] = useState("");
  const [genere, setGenere] = useState(false);
  const [relu, setRelu] = useState(false);
  const [confirmer, setConfirmer] = useState(false);
  const deja = m.rapports.some((r) => r.id === idRapport);
  const peut = peutModifier(role, "impact");

  return (
    <div className="x-2">
      <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
        <section className="x-sec">
          <h2>1. Générer</h2>
          <div className="m-champ" style={{ maxWidth: 420 }}>
            <label htmlFor={idChoix}>Pour qui</label>
            <select
              id={idChoix}
              className="m-in"
              value={destinataire}
              onChange={(e) => {
                setDestinataire(e.target.value);
                setGenere(false);
                setRelu(false);
              }}
            >
              {actifs.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.type === "individuel" ? `M. ${b.contact.prenom} ${b.contact.nom}, mécène` : b.nom}
                </option>
              ))}
            </select>
          </div>
          <p>Trimestre 4, 2026, sur les programmes de {POUR} : {st.b.programmes.map((x) => x.nom).join(", ")}. Les chiffres viennent des émargements et des avis : rien n&apos;est saisi à la main.</p>
          <button type="button" className={`m-btn${genere ? "" : " m-btn--accent"}`} disabled={!peut || deja} onClick={() => { setGenere(true); setTexte(texteAuto); }} style={{ alignSelf: "flex-start" }}>
            {genere ? "Régénérer depuis les chiffres" : "Générer le rapport"}
          </button>
        </section>
        {genere ? (
          <section className="x-sec">
            <h2>2. Relire le mot de la Fondation</h2>
            <label className="m-vh" htmlFor="mot-fondation">
              Le mot de la Fondation
            </label>
            <textarea id="mot-fondation" className="m-in" style={{ minHeight: 150 }} value={texte} onChange={(e) => setTexte(e.target.value)} />
            <label style={{ display: "flex", gap: 10, alignItems: "center", minHeight: 44 }}>
              <input type="checkbox" checked={relu} onChange={(e) => setRelu(e.target.checked)} style={{ width: 20, height: 20 }} />
              J&apos;ai relu les chiffres, les visages et le texte
            </label>
          </section>
        ) : null}
        {genere ? (
          <section className="x-sec">
            <h2>3. Publier</h2>
            {beta ? (
              <button type="button" className="m-btn m-btn--accent" disabled={!relu || deja} onClick={() => setConfirmer(true)} style={{ alignSelf: "flex-start" }} title={!relu ? "Cochez la relecture avant de publier." : undefined}>
                Publier pour {POUR}
              </button>
            ) : (
              <p className="m-note">La publication vers les partenaires est en bêta : elle sera ouverte en production après validation.</p>
            )}
          </section>
        ) : null}
        {deja ? (
          <div className="m-card" role="status">
            <b>Rapport publié. Merci.</b>
            <p className="m-note">{POUR} le retrouve dans son espace.</p>
            {beta ? (
              <Link href="/fondation/bailleurs" className="m-btn m-btn--petit" style={{ marginTop: 8 }}>
                Voir les partenaires
              </Link>
            ) : null}
          </div>
        ) : null}
        <div className="m-card">
          <p className="m-lab" style={{ marginBottom: 8 }}>
            Rapports déjà publiés
          </p>
          {m.rapports.map((r) => (
            <div className="m-ligne" key={r.id}>
              <p className="m-n">{r.titre}</p>
              <p className="m-t">
                {r.pour}, {r.perimetre}
              </p>
              <p className="m-t m-ok">Publié le {dateCourte(r.publieLe, false)}</p>
            </div>
          ))}
        </div>
      </div>
      <aside className="x-aside">
        <p className="m-lab">Aperçu</p>
        <div className="rp-prev" data-zone-pdf="rapport">
          <div className="rp-cov" style={{ backgroundImage: "url(/images/photos/mer3.jpg)", backgroundPosition: "center 60%" }}>
            <small style={{ color: "#fffdb4", fontWeight: 700 }}>Fondation M · Trimestre 4, 2026</small>
            <b>Ce que votre soutien a fait naître</b>
          </div>
          <div className="rp-body">
            <div className="rp-k">
              <div>
                <b>{nombre(i.jeunes)}</b>jeunes
              </div>
              <div>
                <b>{M.pct(i.presence)}</b>présence
              </div>
              <div>
                <b>{M.note1(i.note)}</b>sur 5
              </div>
            </div>
            {tisseurPhare ? (
              <div className="x-who">
                <VisageTisseur t={tisseurPhare.t} decoratif />
                <span>
                  <b>{M.nomComplet(tisseurPhare.t)}</b>
                  <small>
                    {tisseurPhare.t.metier}, {tisseurPhare.s.jeunes} jeunes rencontrés
                  </small>
                </span>
              </div>
            ) : null}
            {phrase ? <p className="m-quote">« {phrase.texte} »</p> : null}
            <p className="m-note">{nombre(Math.round(st.heures))} heures données par {st.tisseurs} tisseurs.</p>
            <p className="f-seul-impression">{texte || texteAuto}</p>
            <p className="f-seul-impression m-note">Fondation M, Les tisseurs de destins. Rapport établi le {dateCourte(MAINTENANT, false)} pour {POUR}, à partir des émargements et des avis anonymes.</p>
          </div>
        </div>
        <BoutonPdf zone="rapport" />
        <AidePdf />
      </aside>
      <Dialogue
        ouvert={confirmer}
        titre={`Publier le rapport du trimestre 4 pour ${POUR} ?`}
        onFermer={() => setConfirmer(false)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setConfirmer(false)}>
              Relire encore
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              onClick={() => {
                decider(
                  { type: "publierRapport", rapport: { id: idRapport, titre: "Trimestre 4, 2026", perimetre: st.b.programmes.map((x) => x.nom).join(", "), texte, publieLe: MAINTENANT, pour: POUR, bailleurId: st.b.id, jeunes: i.jeunes, presence: i.presence, note: i.note } },
                  `Rapport publié pour ${POUR}. Merci d'avoir rendu compte avec soin.`,
                );
                setConfirmer(false);
              }}
            >
              Publier le rapport
            </button>
          </>
        }
      >
        <div className="m-recap">
          <p className="m-lab">Envoyé à {POUR}</p>
          <p>{texte}</p>
        </div>
      </Dialogue>
    </div>
  );
}

/** Côté mécène et partenaire : les rapports publiés par la Fondation. */
export function RapportsPublies({ lienDetail }: { lienDetail?: string } = {}) {
  const m = useMonde();
  const miens = m.rapports.filter((r) => r.bailleurId === BAILLEUR_DEMO);
  return (
    <section className="m-card">
      <p className="m-lab" style={{ marginBottom: 8 }}>
        Rapports publiés par la Fondation
      </p>
      {miens.length === 0 ? (
        <p className="m-note">Votre premier rapport arrive à la fin du trimestre. D&apos;ici là, votre tableau de bord se met à jour à chaque rencontre.</p>
      ) : null}
      {miens.map((r) => (
        <div className="m-ligne carte-cliquable" key={r.id}>
          <p className="m-n">{r.titre}</p>
          <p className="m-t">
            {nombre(r.jeunes)} jeunes, {M.pct(r.presence)} de présence, {M.note1(r.note)} sur 5
          </p>
          <p className="m-t m-ok">Publié le {dateCourte(r.publieLe, false)}</p>
          {lienDetail ? (
            <Link href={`${lienDetail}/${r.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Ouvrir le rapport ${r.titre}`}>
              Ouvrir le rapport
            </Link>
          ) : null}
        </div>
      ))}
    </section>
  );
}

/** Un rapport publié, en page imprimable (le PDF passe par la fenêtre d'impression). */
export function RapportDetail({ id }: { id: string }) {
  const m = useMonde();
  const r = m.rapports.find((x) => x.id === id && x.bailleurId === BAILLEUR_DEMO);
  if (!r)
    return (
      <div className="m-card m-vide">
        <b>Ce rapport n&apos;est pas encore publié</b>
        <Link href="/bailleur/rapports" className="m-btn m-btn--petit">
          Revenir aux rapports
        </Link>
      </div>
    );
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Rapport publié le {dateCourte(r.publieLe, false)}</p>
          <h1 className="m-h1">{r.titre}</h1>
          <p className="m-sous">
            {r.perimetre}, pour {r.pour}.
          </p>
        </div>
        <div className="m-btns">
          <button type="button" className="m-btn m-btn--accent" onClick={() => window.print()}>
            Télécharger en PDF
          </button>
        </div>
      </header>
      <p className="m-aide">Le PDF s&apos;enregistre depuis la fenêtre d&apos;impression de votre navigateur : choisissez « Enregistrer au format PDF ».</p>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Jeunes émargés</p>
          <p className="m-big">{nombre(r.jeunes)}</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Présence réelle</p>
          <p className="m-big">{M.pct(r.presence)}</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Note des jeunes</p>
          <p className="m-big">{M.note1(r.note)} sur 5</p>
        </div>
      </div>
      <section className="m-card">
        <p className="m-lab">Le mot de la Fondation</p>
        <p style={{ marginTop: 8 }}>{r.texte}</p>
      </section>
    </>
  );
}
