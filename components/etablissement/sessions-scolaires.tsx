"use client";

import Link from "next/link";
import { useState } from "react";
import { ContactFondation, DecisionMotivee, StatutDemande, VisageTisseur } from "@/components/demo";
import { FilPartie } from "@/components/messages";
import { AidePdf, BoutonPdf } from "@/components/exports";
import { Remercier } from "@/components/etablissement/demandes";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateCourte, dateLongue, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useEtablissement } from "@/lib/demo/etablissement";


// Maquettes de référence : design/screens/ecole__EcoleRendezVous.jpg et ecole__EcoleAnnuler.jpg
// Élèves mineurs : convocation remise par l'école, émargement sur feuille de présence, pas de QR code.
export function SessionsEcole() {
  const ETAB = useEtablissement().id;
  const m = useMonde();
  const decider = useDecider();
  const ref = M.referentDe(m, ETAB);
  const aVenir = M.sessionsAVenir(m, { etablissementId: ETAB });
  const enCours = m.demandes.filter((d) => d.etablissementId === ETAB && ["envoyee", "en_recherche", "proposee", "a_confirmer"].includes(d.statut));
  const passees = M.sessionsTenues(m, { etablissementId: ETAB }).sort((a, b) => versMs(b.debut) - versMs(a.debut));
  const [choisie, setChoisie] = useState(aVenir[0]?.id);
  const s = aVenir.find((x) => x.id === choisie) ?? aVenir[0];
  const t = s ? M.tisseur(m, s.tisseurId) : undefined;
  const sansMot = passees.find((x) => !x.remerciement);

  return (
    <>
      <div className="rv-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
          <p className="m-lab">À venir</p>
          {aVenir.length === 0 ? (
            <div className="m-card m-vide">
              <b>Aucune session prévue</b>
              <Link href="/etablissement/demandes/nouvelle" className="m-btn m-btn--accent">
                Demander une session
              </Link>
            </div>
          ) : null}
          {aVenir.map((x) => {
            const tx = M.tisseur(m, x.tisseurId);
            const d = M.demande(m, x.demandeId)!;
            return (
              <div key={x.id} className="rv-it" aria-current={x.id === s?.id ? "true" : undefined}>
                {tx ? <VisageTisseur t={tx} taille="l" decoratif /> : <span className="m-av m-av--l" aria-hidden="true">?</span>}
                <div>
                  <b>{x.theme}</b>
                  <small style={{ display: "block", color: "var(--ink2)" }}>
                    {dateLongue(x.debut)} · {x.public}, {x.inscrits} élèves
                  </small>
                  <StatutDemande code={d.statut} />
                </div>
                <div className="m-btns">
                  <button type="button" className="m-btn m-btn--petit" onClick={() => setChoisie(x.id)} aria-pressed={x.id === s?.id}>
                    Voir la convocation
                  </button>
                  <DecisionMotivee
                    titre={`Annuler la session du ${dateCourte(x.debut)} ?`}
                    bouton="Annuler"
                    classeBouton="m-btn m-btn--petit"
                    destinataire="Awa Diop, Fondation M"
                    suites={["Reprogrammer la semaine suivante", "Reprogrammer après les examens", "Ne pas reprogrammer pour l'instant"]}
                    confirmer="Annuler et prévenir la Fondation"
                    message={(motif, suite) => `Bonjour Awa, nous devons annuler « ${x.theme} » du ${dateCourte(x.debut)}. Motif : ${motif} Notre souhait : ${suite.toLowerCase()}. Merci de prévenir ${tx ? M.nomComplet(tx) : "le tisseur"}. ${ref.affichage}.`}
                    onConfirmer={(motif, suite) => decider({ type: "annulerDemande", demandeId: x.demandeId, motif: `${motif} Souhait : ${suite.toLowerCase()}.`, acteur: { nom: `${ref.affichage}, Les Manguiers`, espace: "etablissement" } }, "Session annulée. La Fondation prévient le tisseur et revient vers vous pour une nouvelle date.")}
                  />
                </div>
              </div>
            );
          })}
          {enCours.length ? <p className="m-lab" style={{ marginTop: 12 }}>En préparation à la Fondation</p> : null}
          {enCours.map((d) => (
            <div key={d.id} className="rv-it">
              <span className="m-av m-av--j m-av--l" aria-hidden="true">
                {d.id.slice(-2)}
              </span>
              <div>
                <b>{d.theme}</b>
                <small style={{ display: "block", color: "var(--ink2)" }}>
                  {dateLongue(d.date)} · {d.public}, {d.places} élèves
                </small>
              </div>
              <StatutDemande code={d.statut} />
            </div>
          ))}
          {sansMot ? (
            <>
              <p className="m-lab" style={{ marginTop: 12 }}>
                Dire merci
              </p>
              <Remercier s={sansMot} de={`${ref.affichage}, Les Manguiers`} principal={false} />
            </>
          ) : null}
        </div>
        <aside className="x-aside">
          {s && t ? (
            <>
              <p className="m-lab">La convocation à remettre aux élèves</p>
              <div className="rv-conv" data-zone-pdf="convocation">
                <div className="rv-conv-h">
                  <small>Convocation · {M.etablissement(m, ETAB).nom}</small>
                  <b>
                    {dateLongue(s.debut)}, {s.lieu.toLowerCase()}
                  </b>
                </div>
                <div className="rv-conv-b">
                  <div className="x-who">
                    <VisageTisseur t={t} decoratif />
                    <span>
                      <b>{M.nomComplet(t)}</b>
                      <small>{t.metierLong}</small>
                    </span>
                  </div>
                  <p>Prépare deux questions pour cette rencontre :</p>
                  <div className="rv-q">1. Qu&apos;est-ce qui t&apos;attire, ou t&apos;inquiète, dans ce métier ?</div>
                  <div className="rv-q">2. Quelle question n&apos;as-tu jamais osé poser sur ton orientation ?</div>
                  <p className="f-seul-impression">Rencontre organisée avec la Fondation M, Les tisseurs de destins. Un adulte de l&apos;école reste présent pendant toute la session.</p>
                </div>
              </div>
              <div className="m-btns">
                <BoutonPdf zone="convocation">Télécharger en PDF</BoutonPdf>
              </div>
              <AidePdf />
              <p className="m-note">
                La convocation est remise par l&apos;école. Le jour J, vous émargez sur la feuille de présence : les élèves mineurs ne scannent pas de QR code. Un adulte de l&apos;école reste présent.
              </p>
            </>
          ) : null}
          {s ? <FilPartie demandeId={s.demandeId} vue={{ cote: "etablissement", id: ETAB }} titre="Vos échanges sur cette session" /> : null}
          <ContactFondation de={`${ref.affichage}, Les Manguiers`} demandeId={s?.demandeId} auteurId={ETAB} />
        </aside>
      </div>
    </>
  );
}
