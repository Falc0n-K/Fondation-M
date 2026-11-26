"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { StatutDemande, VisageTisseur } from "@/components/demo";
import { useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { depuisMs, heure, jourCourt, MAINTENANT, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";

const JOUR = 86_400_000;
const lundiDe = (iso: string) => {
  const ms = versMs(iso.slice(0, 10));
  const j = new Date(ms).getUTCDay();
  return ms - ((j + 6) % 7) * JOUR;
};

// Maquette de référence : design/screens/fondation__Sessions.jpg
// Semaine par semaine, toutes les sessions planifiées ou tenues ; un créneau sans tisseur est signalé.
export function Agenda() {
  const m = useMonde();
  const { role } = useRole();
  const { lire, lien } = useFiltresUrl();
  const lundi = lire("semaine") ? versMs(lire("semaine")) : lundiDe(MAINTENANT);
  const jours = [0, 1, 2, 3, 4, 5].map((k) => depuisMs(lundi + k * JOUR).slice(0, 10));
  const semaine = (delta: number) => depuisMs(lundi + delta * 7 * JOUR).slice(0, 10);
  const sessions = m.sessions.filter((s) => M.demande(m, s.demandeId)?.statut !== "annulee");
  const orphelines = M.sessionsAVenir(m).filter((s) => !s.tisseurId);
  const lecture = !peutModifier(role, "agenda");
  return (
    <>
      <div className="g-bar" style={{ flexWrap: "wrap" }}>
        <Link href={lien({ semaine: semaine(-1) })} className="g-ico" aria-label="Semaine précédente" replace scroll={false}>
          <span aria-hidden="true">‹</span>
        </Link>
        <Link href={lien({ semaine: semaine(1) })} className="g-ico" aria-label="Semaine suivante" replace scroll={false}>
          <span aria-hidden="true">›</span>
        </Link>
        <h2>
          Semaine du {jourCourt(jours[0])} au {jourCourt(jours[5])}
        </h2>
        <Link href={lien({ semaine: null })} className="m-btn m-btn--petit" replace scroll={false}>
          Cette semaine
        </Link>
      </div>
      {orphelines.length ? (
        <div className="m-delai" role="alert">
          <Icon name="alertes" />
          {orphelines.length} session{orphelines.length > 1 ? "s" : ""} à venir sans tisseur :{" "}
          {orphelines.map((s) => (
            <Link key={s.id} href={`/fondation/demandes/${s.demandeId}`} style={{ textDecoration: "underline" }}>
              {M.etablissement(m, s.etablissementId).sigle}, {jourCourt(s.debut)}
            </Link>
          ))}
        </div>
      ) : null}
      <div className="m-semaine">
        {jours.map((j) => {
          const duJour = sessions.filter((s) => s.debut.startsWith(j)).sort((a, b) => a.debut.localeCompare(b.debut));
          const aujourdHui = j === MAINTENANT.slice(0, 10);
          return (
            <section key={j} className="m-jour" aria-label={jourCourt(j)}>
              <h3 className={aujourdHui ? "m-alerte" : undefined}>
                {jourCourt(j)}
                {aujourdHui ? " · aujourd'hui" : ""}
              </h3>
              {duJour.length === 0 ? <p className="m-note">Aucune session</p> : null}
              {duJour.map((s) => {
                const t = M.tisseur(m, s.tisseurId);
                const d = M.demande(m, s.demandeId)!;
                return (
                  <Link key={s.id} href={`/fondation/demandes/${d.id}`} className={`m-creneau${t ? "" : " m-creneau--vide"}`}>
                    <span className="m-note">
                      {heure(s.debut)} à {heure(s.fin)} · {M.etablissement(m, s.etablissementId).sigle}
                    </span>
                    <b>{s.theme}</b>
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {t ? <VisageTisseur t={t} decoratif /> : null}
                      <span className="m-note">{t ? M.nomComplet(t) : "Sans tisseur, à réaffecter"}</span>
                    </span>
                    <StatutDemande code={d.statut} />
                  </Link>
                );
              })}
            </section>
          );
        })}
      </div>
      {lecture ? <p className="m-aide">Agenda en lecture pour votre rôle : la coordination planifie et réaffecte.</p> : null}
    </>
  );
}
