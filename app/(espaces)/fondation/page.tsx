import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { getTableauFondation, getUtilisateurCourant } from "@/lib/data";
import type { Statut } from "@/lib/types";

export const metadata: Metadata = { title: "Tableau de bord de la coordination" };

const classeStatut: Record<Statut, string> = { alerte: "m-alerte", doux: "m-doux", ok: "m-ok" };

// Maquette de référence : design/screens/fondation__Minimal.jpg
export default async function AccueilFondation() {
  const [moi, t] = await Promise.all([getUtilisateurCourant("fondation"), getTableauFondation()]);

  // Graphique en barres : échelle 0 à 40 sur 160 px (y = 170 en bas).
  const barre = (v: number) => (v / 40) * 160;
  // Courbe : échelle 0 à 120 sur 160 px, abscisses de 40 à 390.
  const pas = 350 / (t.jeunesParSemaine.length - 1);
  const points = t.jeunesParSemaine.map((p, i) => ({
    x: 40 + i * pas,
    y: 170 - (p.valeur / 120) * 160,
    ...p,
  }));
  const ligne = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y.toFixed(1)}`).join("");
  const repere = points[3];
  const circonference = 2 * Math.PI * 26;

  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Le métier à tisser du jour</p>
          <h1>Bonjour {moi.prenom}, merci de faire le lien chaque jour</h1>
          <p className="m-sous">
            {t.demandesATraiter} demandes attendent une réponse. Derrière chacune, une salle de jeunes qui
            espère une rencontre.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/etablissements" className="m-btn">
            Inviter une université
          </Link>
          <Link href="/fondation/intervenants" className="m-btn m-btn--plein">
            Ajouter un intervenant
          </Link>
          <Link href="/fondation/demandes" className="m-btn m-btn--accent">
            Traiter la file
          </Link>
        </div>
      </header>

      <section className="m-grid">
        <div className="m-col" style={{ flexBasis: 340 }}>
          <div className="m-card">
            <p className="m-lab">Demandes</p>
            <div className="m-kpi">
              <span>
                <Icon name="demandes" />À traiter
              </span>
              <b>{t.demandesATraiter}</b>
            </div>
            <p className="m-note" style={{ marginTop: 10 }}>
              Réponse attendue sous 48 à 72 h
            </p>
          </div>
          <div className="m-card m-insight">
            <p className="m-lab">À ne pas laisser filer</p>
            <div className="m-rows">
              {t.urgences.map((u) => (
                <div className="m-ligne" key={u.libelle}>
                  <p className="m-n">{u.libelle}</p>
                  <p className={`m-s ${classeStatut[u.statut]}`}>{u.detail}</p>
                  <Link href="/fondation/demandes" className="m-btn m-btn--petit">
                    Voir
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="m-card" style={{ flex: "2 1 480px", minWidth: 0 }}>
          <div className="m-hd">
            <p className="m-lab">Les dernières demandes des campus</p>
            <Link href="/fondation/demandes" className="m-btn m-btn--petit">
              Ouvrir la file
            </Link>
          </div>
          {t.dernieresDemandes.map((d) => (
            <div className="m-ligne" key={d.sigle}>
              <span className={`m-av${d.teinte ? ` m-av--${d.teinte}` : ""}`}>{d.initiales}</span>
              <p className="m-n">{d.sigle}</p>
              <p className="m-t">{d.theme}</p>
              <p className={`m-s ${classeStatut[d.statut]}`}>{d.libelleStatut}</p>
              <Link href="/fondation/demandes" className="m-btn m-btn--petit">
                Voir
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="m-perf">
          <p className="m-lab">Ce que nous tissons ensemble</p>
          <label className="m-sel">
            Période
            <select defaultValue="trimestre">
              <option value="trimestre">Ce trimestre</option>
              <option value="annee">Cette année</option>
            </select>
          </label>
          <label className="m-sel">
            Université
            <select defaultValue="toutes">
              <option value="toutes">Toutes</option>
              <option value="ugb">UGB</option>
              <option value="ucad">UCAD</option>
            </select>
          </label>
        </div>

        <div className="m-grid">
          <div className="m-card m-small">
            <div className="m-prog">
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                role="img"
                aria-label={`${t.delai.pourcentage} pour cent des demandes traitées dans le délai`}
              >
                <circle cx="32" cy="32" r="26" fill="none" stroke="#ececf0" strokeWidth={6} />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#c9400c"
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeDasharray={`${((t.delai.pourcentage / 100) * circonference).toFixed(1)} ${circonference.toFixed(1)}`}
                  transform="rotate(-90 32 32)"
                />
                <text
                  x="32"
                  y="36"
                  textAnchor="middle"
                  style={{ font: "600 13px var(--font-hanken), sans-serif", fill: "#23003f" }}
                >
                  {t.delai.pourcentage}%
                </text>
              </svg>
              <p>Demandes traitées dans le délai de 72 h</p>
            </div>
            <div className="m-stats">
              <div>
                <span>Confirmées</span>
                <b>{t.delai.confirmees}</b>
              </div>
              <div>
                <span>En attente</span>
                <b>{t.delai.enAttente}</b>
              </div>
              <div>
                <span>Annulées</span>
                <b>{t.delai.annulees}</b>
              </div>
            </div>
          </div>

          <div className="m-card m-chart">
            <h3>Demandes reçues par jour</h3>
            <svg
              viewBox="0 0 400 200"
              role="img"
              aria-label={
                "Demandes par jour : " + t.demandesParJour.map((d) => `${d.jour} ${d.valeur}`).join(", ")
              }
            >
              <g stroke="#ececf0" strokeWidth={1}>
                <path d="M36 170H392M36 130H392M36 90H392M36 50H392M36 10H392" />
              </g>
              <g textAnchor="end">
                {[0, 10, 20, 30, 40].map((v, i) => (
                  <text key={v} x="28" y={173 - i * 40}>
                    {v}
                  </text>
                ))}
              </g>
              {t.demandesParJour.map((d, i) => {
                const h = barre(d.valeur);
                return (
                  <rect
                    key={d.jour}
                    x={57 + i * 70.5}
                    y={170 - h}
                    width="28"
                    height={h}
                    rx="6"
                    fill={d.couleur}
                    stroke={d.couleur === "#ece6f3" ? "#bcacce" : undefined}
                  />
                );
              })}
              <g textAnchor="middle">
                {t.demandesParJour.map((d, i) => (
                  <text key={d.jour} x={71 + i * 70.5} y="190">
                    {d.jour}
                  </text>
                ))}
              </g>
            </svg>
            <p className="m-note">Exemples de valeurs, pas des mesures.</p>
          </div>

          <div className="m-card m-chart">
            <h3>Jeunes touchés par semaine</h3>
            <svg
              viewBox="0 0 400 200"
              role="img"
              aria-label={
                "Jeunes touchés : " + t.jeunesParSemaine.map((p) => `${p.valeur} le ${p.semaine}`).join(", ")
              }
            >
              <g stroke="#ececf0" strokeWidth={1}>
                <path d="M40 170H392M40 130H392M40 90H392M40 50H392M40 10H392" />
              </g>
              <g textAnchor="end">
                {[0, 30, 60, 90, 120].map((v, i) => (
                  <text key={v} x="32" y={173 - i * 40}>
                    {v}
                  </text>
                ))}
              </g>
              <path d={`${ligne}V170H40Z`} fill="#c9400c" fillOpacity={0.1} />
              <path
                d={ligne}
                fill="none"
                stroke="#c9400c"
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path d={`M${repere.x} ${repere.y}V170`} stroke="#23003f" strokeWidth={1} strokeDasharray="3 3" />
              <circle cx={repere.x} cy={repere.y} r="4.5" fill="#fff" stroke="#c9400c" strokeWidth={2} />
              <rect x={repere.x - 40.5} y={repere.y - 37.3} width="64" height="24" rx="6" fill="#23003f" />
              <text
                x={repere.x - 8.5}
                y={repere.y - 21.3}
                textAnchor="middle"
                style={{ fill: "#fff", fontWeight: 600 }}
              >
                {repere.valeur} jeunes
              </text>
              <g textAnchor="middle">
                {points.map((p) => (
                  <text key={p.semaine} x={p.x} y="190">
                    {p.semaine}
                  </text>
                ))}
              </g>
            </svg>
            <p className="m-note">Exemples de valeurs, pas des mesures.</p>
          </div>
        </div>
      </section>
    </>
  );
}
