"use client";

import Link from "next/link";
import { Vide } from "@/components/etats";
import { VisageTisseur } from "@/components/demo";
import { ENTREPRISE_DEMO } from "@/components/beta/entreprise";
import { useMonde } from "@/lib/demo/etat";
import { nombre } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DOMAINES } from "@/lib/demo/monde";

const STATUTS: Record<string, [string, string]> = {
  valide: ["Actif", "m-ok"],
  candidature: ["En validation à la Fondation", "m-doux"],
  suspendu: ["En pause", "m-neutre"],
  refuse: ["Non retenu", "m-neutre"],
};

// Maquette de référence : design/screens/entreprise__EntrepriseAccueil.jpg
// Les collaborateurs viennent de l'état de démo : ceux que l'entreprise a proposés à la Fondation.
export function AccueilEntreprise() {
  const m = useMonde();
  const collaborateurs = m.tisseurs.filter((t) => t.proposePar === ENTREPRISE_DEMO);
  const stats = collaborateurs.map((t) => ({ t, s: M.statsTisseur(m, t.id) }));
  const actifs = collaborateurs.filter((t) => t.statut === "valide");
  const sessions = stats.reduce((a, x) => a + x.s.sessions, 0);
  const jeunes = stats.reduce((a, x) => a + x.s.jeunes, 0);
  const cartes = [
    { lab: "Collaborateurs engagés", big: String(actifs.length), evol: `${collaborateurs.length - actifs.length} en cours de validation` },
    { lab: "Rencontres animées", big: String(sessions), evol: "Organisées par la Fondation" },
    { lab: "Jeunes inspirés", big: nombre(jeunes), evol: "Émargés sur place" },
    { lab: "Heures données", big: `${nombre(sessions * 1.5)} h`, evol: "Une heure trente par rencontre" },
  ];
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour Fatou, merci de mettre vos talents au service des jeunes</h1>
          <p className="m-sous">
            {ENTREPRISE_DEMO}.{" "}
            {jeunes ? `Vos collaborateurs ont déjà inspiré ${nombre(jeunes)} jeunes.` : "Vos premiers collaborateurs sont en route vers leur première rencontre."}
          </p>
        </div>
        <div className="m-btns">
          <Link href="/entreprise/proposer" className="m-btn m-btn--accent">
            Proposer un collaborateur
          </Link>
        </div>
      </header>
      <h2 className="m-sec-t">
        Ce que vos équipes ont semé<small>Chaque heure donnée ouvre une porte à un jeune.</small>
      </h2>
      <div className="m-kpis">
        {cartes.map((x) => (
          <Link key={x.lab} href="#collaborateurs" className="m-card m-kpi2 carte-lien">
            <p className="m-lab">{x.lab}</p>
            <p className="m-big">{x.big}</p>
            <p className="m-evol">{x.evol}</p>
          </Link>
        ))}
      </div>
      <section className="m-card" id="collaborateurs">
        <p className="m-lab" style={{ marginBottom: 8 }}>
          Vos collaborateurs tisseurs de destins
        </p>
        {collaborateurs.length === 0 ? (
          <Vide titre="Aucun collaborateur pour l'instant" texte="Proposez un collaborateur : la Fondation le rencontre avant sa première session." />
        ) : (
          <div className="m-table-wrap">
            <table className="m-table">
              <caption className="m-vh">Vos collaborateurs</caption>
              <thead>
                <tr>
                  <th scope="col">Collaborateur</th>
                  <th scope="col">Thèmes</th>
                  <th scope="col">Statut</th>
                  <th scope="col">Sessions</th>
                  <th scope="col">Jeunes</th>
                </tr>
              </thead>
              <tbody>
                {stats.map(({ t, s }) => {
                  const [lib, cls] = STATUTS[t.statut] ?? ["", ""];
                  return (
                    <tr key={t.id}>
                      <td>
                        <span className="m-who">
                          <VisageTisseur t={t} decoratif />
                          <span>
                            {M.nomComplet(t)}
                            <span className="m-sub">{t.metier}</span>
                          </span>
                        </span>
                      </td>
                      <td data-label="Thèmes">{t.domaines.map((d) => DOMAINES[d]).join(", ")}</td>
                      <td>
                        <span className={`m-st ${cls}`}>{lib}</span>
                      </td>
                      <td data-label="Sessions">{s.sessions}</td>
                      <td data-label="Jeunes">{s.jeunes}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
