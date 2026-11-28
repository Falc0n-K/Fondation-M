"use client";

import { DerriereCeChiffre } from "@/components/demo";
import { useMonde } from "@/lib/demo/etat";
import { nombre } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { Vide } from "@/components/etats";

// Bêta bailleurs : les chiffres du trimestre et l'historique des rapports publiés, calculés depuis le monde.
export function ChiffresBailleur() {
  const m = useMonde();
  const i = M.indicateurs(m);
  const serie = [
    ...[...m.rapports].reverse().map((r) => ({ libelle: r.titre.replace("Trimestre ", "T").replace(", 2026", " 2026"), valeur: r.jeunes })),
    ...(m.rapports.some((r) => r.id === "r-2026-t4") ? [] : [{ libelle: "T4 2026", valeur: i.jeunes }]),
  ];
  const max = Math.ceil(Math.max(...serie.map((s) => s.valeur)) / 300) * 300;
  const pas = 500 / Math.max(1, serie.length - 1);
  const pts = serie.map((s, k) => ({ ...s, x: 70 + k * pas, y: 170 - (s.valeur / max) * 150 }));
  const ligne = pts.map((p, k) => `${k ? "L" : "M"}${p.x.toFixed(0)} ${p.y.toFixed(1)}`).join("");
  return (
    <>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Jeunes touchés</p>
          <p className="m-big">{nombre(i.jeunes)}</p>
          <p className="m-evol">Ce trimestre, émargés</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Sessions soutenues</p>
          <p className="m-big">{i.sessionsTenues}</p>
          <p className="m-evol">Dans {i.etablissements} établissements</p>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Présence réelle</p>
          <p className="m-big">{M.pct(i.presence)}</p>
          <div className="m-bar m-bar--a" style={{ marginTop: 4 }}>
            <span style={{ width: M.pct(i.presence).replace(" ", "") }} />
          </div>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Note des jeunes</p>
          <p className="m-big">{M.note1(i.note)}</p>
          <p className="m-evol">{nombre(i.avis)} avis anonymes</p>
        </div>
      </div>
      <div className="m-grid">
        <section className="m-card m-chart" style={{ flex: "2 1 560px" }}>
          <h3>Jeunes touchés, rapport après rapport</h3>
          <svg viewBox="0 0 600 200" role="img" aria-label={"Jeunes touchés : " + serie.map((s) => `${s.libelle} ${s.valeur}`).join(", ")}>
            <g stroke="#ece8f0">
              <path d="M40 170H590M40 95H590M40 20H590" />
            </g>
            <g textAnchor="end">
              <text x="32" y="173">0</text>
              <text x="32" y="98">{max / 2}</text>
              <text x="32" y="23">{max}</text>
            </g>
            <path d={`${ligne}V170H${pts[0].x}Z`} fill="#c9400c" fillOpacity=".1" />
            <path d={ligne} fill="none" stroke="#c9400c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {pts.map((p) => (
              <g key={p.libelle}>
                <circle cx={p.x} cy={p.y} r="4" fill="#fff" stroke="#c9400c" strokeWidth="2" />
                <text x={p.x} y="190" textAnchor="middle">
                  {p.libelle}
                </text>
              </g>
            ))}
          </svg>
        </section>
        <div style={{ flex: "1 1 320px" }}>
          <DerriereCeChiffre index={3} />
        </div>
      </div>
    </>
  );
}

/** Programme « Santé et orientation » : les sessions du domaine santé, calculées. */
export function ProgrammeSante() {
  const m = useMonde();
  const sessions = m.sessions
    .filter((s) => M.demande(m, s.demandeId)?.domaine === "sante" && M.demande(m, s.demandeId)?.statut !== "annulee")
    .sort((a, b) => b.debut.localeCompare(a.debut));
  const tenues = sessions.filter(M.sessionTenue);
  const objectif = 20;
  return (
    <>
      <div className="m-kpis">
        <div className="m-card m-kpi2">
          <p className="m-lab">Sessions</p>
          <p className="m-big">
            {sessions.length} <span style={{ fontSize: 16, color: "var(--ink2)" }}>sur {objectif} prévues</span>
          </p>
          <div className="m-bar">
            <span style={{ width: `${Math.min(100, (sessions.length / objectif) * 100)}%` }} />
          </div>
        </div>
        <div className="m-card m-kpi2">
          <p className="m-lab">Jeunes touchés</p>
          <p className="m-big">{nombre(M.jeunesEmarges(tenues))}</p>
          <p className="m-evol">Note des jeunes : {M.note1(M.noteMoyenne(tenues))} sur 5</p>
        </div>
      </div>
      {sessions.length === 0 ? (
        <Vide carte titre="Les premières sessions du programme se préparent" texte="Dès qu'une rencontre financée par votre soutien est planifiée, elle apparaît ici avec son bilan." />
      ) : (
      <section className="m-card m-table-wrap">
        <table className="m-table">
          <caption>Sessions du programme</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Établissement</th>
              <th scope="col">Présents</th>
              <th scope="col">Note</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.id}>
                <td>{s.debut.slice(8, 10)}/{s.debut.slice(5, 7)}</td>
                <td data-label="Établissement">{M.etablissement(m, s.etablissementId).nom}</td>
                <td data-label="Présents">{M.sessionTenue(s) ? s.presents : "À venir"}</td>
                <td data-label="Note" className={M.nbAvis(s) >= 5 ? undefined : "m-doux"}>
                  {M.nbAvis(s) >= 5 ? M.note1(M.noteMoyenne([s])) : "Pas encore notée"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      )}
    </>
  );
}
