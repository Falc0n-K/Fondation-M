"use client";

import Link from "next/link";
import { DerriereCeChiffre, StatutDemande, VisageEtab } from "@/components/demo";
import { usePersonne } from "@/components/sidebar";
import { useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutVoir } from "@/lib/roles";
import { jourCourt, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import type { Utilisateur } from "@/lib/types";
import { Vide } from "@/components/etats";

// Couleurs des barres : toutes au moins à 3:1 sur le blanc de la carte (check:contraste).
const COULEURS = ["#85779a", "#23003f", "#85779a", "#5b4a73", "#c9400c"];

// Maquette de référence : design/screens/fondation__Minimal.jpg
export function AccueilFondation({ utilisateur }: { utilisateur: Utilisateur }) {
  const m = useMonde();
  const { role } = useRole();
  const moi = usePersonne("fondation", utilisateur);
  const c = M.compteursDemandes(m);
  const ind = M.indicateurs(m);
  const alertes = M.alertesOuvertes(m);
  const dernieres = [...m.demandes].sort((a, b) => versMs(b.recueLe) - versMs(a.recueLe)).slice(0, 5);
  const voitDemandes = peutVoir(role, "demandes");
  const voitImpact = peutVoir(role, "impact");

  const parJour = M.demandesParJour(m);
  const maxJour = Math.max(4, ...parJour.map((d) => d.valeur));
  const echelleJour = Math.ceil(maxJour / 4) * 4;
  const barre = (v: number) => (v / echelleJour) * 160;
  const semaines = M.jeunesParSemaine(m, 6);
  const maxSem = Math.ceil(Math.max(...semaines.map((s) => s.valeur)) / 40) * 40;
  const pas = 350 / Math.max(1, semaines.length - 1);
  const points = semaines.map((p, i) => ({ x: 40 + i * pas, y: 170 - (p.valeur / maxSem) * 160, ...p }));
  const ligne = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");
  const repere = points[points.length - 1];
  const circonference = 2 * Math.PI * 26;
  const pctDelai = Math.round(ind.priseEnChargeDansDelai * 100);

  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Le métier à tisser du jour</p>
          <h1>Bonjour {moi.prenom}, merci de faire le lien chaque jour</h1>
          <p className="m-sous">
            {voitDemandes
              ? `${c.aTraiter} demande${c.aTraiter > 1 ? "s attendent" : " attend"} une réponse. Derrière chacune, une salle de jeunes qui espère une rencontre.`
              : `${nombre(ind.jeunes)} jeunes ont rencontré un tisseur ce trimestre. Merci de veiller sur ce lien.`}
          </p>
        </div>
        <div className="m-btns">
          {peutVoir(role, "reseau") ? (
            <Link href="/fondation/etablissements/inviter" className="m-btn">
              Inviter un établissement
            </Link>
          ) : null}
          {voitDemandes ? (
            <Link href="/fondation/demandes?statut=a-traiter" className="m-btn m-btn--accent">
              Traiter la file
            </Link>
          ) : voitImpact ? (
            <Link href="/fondation/impact" className="m-btn m-btn--accent">
              Voir les indicateurs
            </Link>
          ) : (
            <Link href="/fondation/reseau/validations" className="m-btn m-btn--accent">
              Voir les validations
            </Link>
          )}
        </div>
      </header>

      <div className="m-kpis">
        <Link href="/fondation/demandes?statut=a-traiter" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Demandes à traiter</p>
          <p className="m-big">{c.aTraiter}</p>
          <p className="m-evol">Prise en charge sous 24 h, réponse sous 72 h</p>
        </Link>
        <Link href="/fondation/alertes" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Alertes ouvertes</p>
          <p className="m-big">{alertes.length}</p>
          <p className="m-evol">{alertes.length ? "Des sessions à sécuriser" : "Toutes les sessions ont leur tisseur"}</p>
        </Link>
        <Link href="/fondation/agenda" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Sessions à venir</p>
          <p className="m-big">{ind.sessionsAVenir}</p>
          <p className="m-evol">Ce trimestre, dans l&apos;agenda</p>
        </Link>
        <Link href="/fondation/impact" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Jeunes émargés</p>
          <p className="m-big">{nombre(ind.jeunes)}</p>
          <p className="m-evol">Ce trimestre, {nombre(ind.avis)} avis anonymes</p>
        </Link>
      </div>

      <section className="m-grid">
        <div className="m-col" style={{ flexBasis: 340 }}>
          <div className="m-card m-insight">
            <p className="m-lab">À ne pas laisser filer</p>
            <div className="m-rows">
              {alertes.length === 0 ? (
                <p className="m-note" style={{ padding: 12 }}>
                  Aucune alerte ouverte. Toutes les sessions ont leur tisseur.
                </p>
              ) : (
                alertes.map((a) => {
                  const d = M.demande(m, a.demandeId)!;
                  const e = M.etablissement(m, d.etablissementId);
                  return (
                    <div className="m-ligne carte-cliquable" key={a.id}>
                      <p className="m-n">{e.sigle}</p>
                      <p className="m-t">{M.TYPES_ALERTE[a.type].libelle}</p>
                      <p className="m-t m-alerte" style={{ flex: "0 0 auto" }}>
                        {jourCourt(d.date)}
                      </p>
                      <Link href={`/fondation/demandes/${d.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Voir la demande ${d.id}, ${e.sigle}`}>
                        Voir
                      </Link>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="m-card" style={{ flex: "2 1 480px", minWidth: 0 }}>
          <div className="m-hd">
            <p className="m-lab">Les dernières demandes des établissements</p>
            {voitDemandes ? (
              <Link href="/fondation/demandes" className="m-btn m-btn--petit">
                Ouvrir la file
              </Link>
            ) : null}
          </div>
          {dernieres.length === 0 ? (
            <Vide titre="Aucune demande reçue pour l'instant" texte="Invitez un établissement : chaque nouvelle porte ouverte, ce sont des jeunes qui rencontrent un métier." action={{ libelle: "Inviter un établissement", href: "/fondation/etablissements/inviter" }} />
          ) : null}
          {dernieres.map((d) => {
            const e = M.etablissement(m, d.etablissementId);
            return (
              <div className="m-ligne carte-cliquable" key={d.id}>
                <VisageEtab e={e} decoratif />
                <p className="m-n">{e.sigle}</p>
                <p className="m-t">{d.theme}</p>
                <p style={{ flex: "0 0 150px" }}>
                  <StatutDemande code={d.statut} />
                </p>
                {voitDemandes ? (
                  <Link href={`/fondation/demandes/${d.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Voir la demande ${d.id}, ${d.theme}`}>
                    Voir
                  </Link>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: 16 }} aria-label="Ce que nous tissons ensemble">
        <div className="m-perf">
          <p className="m-lab">Ce que nous tissons ensemble, ce trimestre</p>
        </div>

        <div className="m-grid">
          <Link href="/fondation/demandes" className="m-card m-small carte-lien">
            <div className="m-prog">
              <svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label={`${pctDelai} pour cent des demandes prises en charge sous 24 heures`}>
                <circle cx="32" cy="32" r="26" fill="none" stroke="#ececf0" strokeWidth={6} />
                <circle
                  cx="32" cy="32" r="26" fill="none" stroke="#c9400c" strokeWidth={6} strokeLinecap="round"
                  strokeDasharray={`${((pctDelai / 100) * circonference).toFixed(1)} ${circonference.toFixed(1)}`}
                  transform="rotate(-90 32 32)"
                />
                <text x="32" y="36" textAnchor="middle" style={{ font: "600 13px var(--font-hanken), sans-serif", fill: "#23003f" }}>
                  {pctDelai}%
                </text>
              </svg>
              <p>Demandes prises en charge sous 24 h</p>
            </div>
            <div className="m-stats">
              <div>
                <span>Planifiées</span>
                <b>{c.par.planifiee}</b>
              </div>
              <div>
                <span>En attente</span>
                <b>{c.enAttente}</b>
              </div>
              <div>
                <span>Annulées</span>
                <b>{c.par.annulee}</b>
              </div>
            </div>
          </Link>

          <Link href="/fondation/demandes" className="m-card m-chart carte-lien">
            <h3>Demandes reçues, par jour de la semaine</h3>
            <svg viewBox="0 0 400 200" role="img" aria-label={"Demandes par jour : " + parJour.map((d) => `${d.jour} ${d.valeur}`).join(", ")}>
              <g stroke="#ececf0" strokeWidth={1}>
                <path d="M36 170H392M36 130H392M36 90H392M36 50H392M36 10H392" />
              </g>
              <g textAnchor="end">
                {[0, 1, 2, 3, 4].map((k) => (
                  <text key={k} x="28" y={173 - k * 40}>
                    {(echelleJour / 4) * k}
                  </text>
                ))}
              </g>
              {parJour.map((d, i) => {
                const h = barre(d.valeur);
                return (
                  <rect key={d.jour} x={57 + i * 70.5} y={170 - h} width="28" height={h} rx="6" fill={COULEURS[i]} />
                );
              })}
              <g textAnchor="middle">
                {parJour.map((d, i) => (
                  <text key={d.jour} x={71 + i * 70.5} y="190">
                    {d.jour}
                  </text>
                ))}
              </g>
            </svg>
          </Link>

          <Link href="/fondation/impact" className="m-card m-chart carte-lien">
            <h3>Jeunes émargés par semaine</h3>
            <svg viewBox="0 0 400 200" role="img" aria-label={"Jeunes émargés : " + semaines.map((p) => `${p.valeur} la semaine du ${p.semaine}`).join(", ")}>
              <g stroke="#ececf0" strokeWidth={1}>
                <path d="M40 170H392M40 130H392M40 90H392M40 50H392M40 10H392" />
              </g>
              <g textAnchor="end">
                {[0, 1, 2, 3, 4].map((k) => (
                  <text key={k} x="32" y={173 - k * 40}>
                    {(maxSem / 4) * k}
                  </text>
                ))}
              </g>
              <path d={`${ligne}V170H40Z`} fill="#c9400c" fillOpacity={0.1} />
              <path d={ligne} fill="none" stroke="#c9400c" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
              {repere ? (
                <>
                  <path d={`M${repere.x} ${repere.y}V170`} stroke="#23003f" strokeWidth={1} strokeDasharray="3 3" />
                  <circle cx={repere.x} cy={repere.y} r="4.5" fill="#fff" stroke="#c9400c" strokeWidth={2} />
                  <rect x={repere.x - 72} y={repere.y + 8} width="64" height="24" rx="6" fill="#23003f" />
                  <text x={repere.x - 40} y={repere.y + 24} textAnchor="middle" style={{ fill: "#fff", fontWeight: 600 }}>
                    {repere.valeur} jeunes
                  </text>
                </>
              ) : null}
              <g textAnchor="middle">
                {points.map((p) => (
                  <text key={p.semaine} x={p.x} y="190">
                    {p.semaine}
                  </text>
                ))}
              </g>
            </svg>
          </Link>
        </div>
        <div className="m-grid">
          <div style={{ flex: "1 1 300px" }}>
            <DerriereCeChiffre index={1} />
          </div>
        </div>
      </section>
    </>
  );
}
