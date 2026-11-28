"use client";

import { useState } from "react";
import { VisageTisseur } from "@/components/demo";
import { useMonde } from "@/lib/demo/etat";
import { dateCourte, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { Vide } from "@/components/etats";

const SEUIL = 5;

// Maquette de référence : design/screens/fondation__Evaluations.jpg
// Avis anonymes : la synthèse d'une session ne s'affiche qu'à partir de 5 réponses.
export function Evaluations({ etablissementId, tisseurId }: { etablissementId?: string; tisseurId?: string }) {
  const m = useMonde();
  const i = M.indicateurs(m);
  const tenues = M.sessionsTenues(m, { etablissementId, tisseurId }).sort((a, b) => versMs(b.debut) - versMs(a.debut));
  const [choisie, setChoisie] = useState(tenues[0]?.id);
  const s = tenues.find((x) => x.id === choisie) ?? tenues[0];
  const avisPerimetre = M.avisRecus(tenues);
  return (
    <>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Note moyenne</p>
          <p className="m-big">
            {M.note1(M.noteMoyenne(tenues))} <span style={{ fontSize: 18, color: "var(--ink2)" }}>sur 5</span>
          </p>
          <p className="m-evol">Sur {tenues.length} sessions tenues</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Avis anonymes</p>
          <p className="m-big">{nombre(avisPerimetre)}</p>
          <p className="m-evol">{etablissementId || tisseurId ? "Pour ce périmètre" : `${i.sessions} sessions ce trimestre, tenues ou à venir`}</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Avis à 4 ou 5 étoiles</p>
          <p className="m-big">{M.pct(M.partSatisfaits(tenues))}</p>
          <p className="m-evol">Taux de réponse : {M.pct(M.jeunesEmarges(tenues) ? avisPerimetre / M.jeunesEmarges(tenues) : 0)} des présents</p>
        </div>
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section className="m-card" style={{ flex: "1 1 340px", minWidth: 0 }}>
          <p className="m-lab" style={{ marginBottom: 8 }}>
            Sessions tenues
          </p>
          <div role="listbox" aria-label="Choisir une session" style={{ display: "flex", flexDirection: "column" }}>
            {tenues.length === 0 ? (
              <Vide titre="Aucune session tenue pour ce filtre" texte="Les avis des jeunes arrivent après chaque session. Essayez un autre établissement ou un autre tisseur." />
            ) : null}
            {tenues.map((x) => {
              const t = M.tisseur(m, x.tisseurId);
              return (
                <button
                  type="button"
                  key={x.id}
                  role="option"
                  aria-selected={x.id === s?.id}
                  className="m-ligne m-option"
                  onClick={() => setChoisie(x.id)}
                >
                  {t ? <VisageTisseur t={t} decoratif /> : null}
                  <span className="m-n" style={{ flex: "2 1 0", textAlign: "left" }}>
                    {x.theme}
                    <span className="m-sub" style={{ display: "block", fontWeight: 400 }}>
                      {M.etablissement(m, x.etablissementId).sigle}, {dateCourte(x.debut, false)}
                    </span>
                  </span>
                  <span className="m-t">{M.nbAvis(x)} avis</span>
                </button>
              );
            })}
          </div>
        </section>
        {s ? (
          <section className="m-card" style={{ flex: "2 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="m-hd">
              <p className="m-lab">
                {s.theme}, {M.etablissement(m, s.etablissementId).sigle}, {dateCourte(s.debut, false)}
              </p>
              <span className="m-st m-ok">{M.nbAvis(s)} avis</span>
            </div>
            {M.nbAvis(s) >= SEUIL ? (
              <>
                <div className="m-stats">
                  <div>
                    <span>Note</span>
                    <b>{M.note1(M.noteMoyenne([s]))} sur 5</b>
                  </div>
                  <div>
                    <span>Jeunes émargés</span>
                    <b>{s.presents}</b>
                  </div>
                  <div>
                    <span>Recommandent</span>
                    <b>{M.pct(s.recommandent / M.nbAvis(s))}</b>
                  </div>
                  <div>
                    <span>Connaissance du métier</span>
                    <b>
                      {M.note1(s.avant)} → {M.note1(s.apres)}
                    </b>
                  </div>
                </div>
                <p className="m-lab">Répartition des notes</p>
                {[5, 4, 3, 2, 1].map((n) => (
                  <div key={n} className="m-hbar" style={{ gridTemplateColumns: "80px 1fr 40px" }}>
                    <span>
                      {n} étoile{n > 1 ? "s" : ""}
                    </span>
                    <div className="m-bar m-bar--a">
                      <span style={{ width: `${(s.notes[n - 1] / M.nbAvis(s)) * 100}%` }} />
                    </div>
                    <b>{s.notes[n - 1]}</b>
                  </div>
                ))}
                {m.phrases.filter((p) => p.sessionId === s.id).map((p) => (
                  <blockquote key={p.texte} className="m-quote" style={{ margin: 0 }}>
                    « {p.texte} » <small style={{ display: "block", color: "var(--ink2)" }}>Anonyme</small>
                  </blockquote>
                ))}
              </>
            ) : (
              <div className="m-vide">
                <b>Synthèse protégée</b>
                <p>
                  {M.nbAvis(s)} avis sur {SEUIL} nécessaires. La synthèse s&apos;affichera dès le cinquième, pour protéger l&apos;anonymat des jeunes.
                </p>
              </div>
            )}
          </section>
        ) : (
          <div className="m-card m-vide" style={{ flex: "2 1 480px" }}>
            <b>Pas encore d&apos;avis</b>
            <p>Les avis arrivent juste après la première session.</p>
          </div>
        )}
      </div>
    </>
  );
}
