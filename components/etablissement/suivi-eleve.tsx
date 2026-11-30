"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { VisageTisseur } from "@/components/demo";
import { useMonde } from "@/lib/demo/etat";
import { dateCourte } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useEtablissement } from "@/lib/demo/etablissement";

// Maquette de référence : design/screens/ecole__EcoleSuiviEleve.jpg
// Les sessions suivies et la présence ; ce que l'élève écrit dans ses avis reste anonyme et n'est jamais relié à son nom.
export function SuiviEleve() {
  const etab = useEtablissement().id;
  const m = useMonde();
  const params = useSearchParams();
  const e = m.eleves.find((x) => x.id === params.get("eleve")) ?? m.eleves[0];
  const sessions = M.sessionsTenues(m, { etablissementId: etab }).slice(0, e.sessions);
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Suivre chaque fil</p>
          <h1 className="m-h1">
            Le parcours de {e.prenom} {e.nom}
          </h1>
          <p className="m-sous">Les sessions suivies et la présence. Ce que l&apos;élève écrit dans ses avis reste anonyme.</p>
        </div>
        <div className="m-btns">
          <Link href="/etablissement/eleves" className="m-btn">
            Revenir aux élèves
          </Link>
          <Link href="/etablissement/demandes/nouvelle" className="m-btn m-btn--accent">
            Demander une session pour sa classe
          </Link>
        </div>
      </header>
      <div className="su-head">
        <span className="su-ini" aria-hidden="true">
          {e.prenom[0]}
          {e.nom[0]}
        </span>
        <div>
          <b style={{ font: "800 22px/26px var(--font-schibsted),sans-serif" }}>
            {e.prenom} {e.nom}
          </b>
          <p className="m-note">
            {e.classe} · filière visée : {e.filiere.toLowerCase()} · autorisation parentale {e.autorisation ? "reçue" : "à recueillir"} · photos {e.photos ? "autorisées" : "non autorisées"}
          </p>
        </div>
        <div className="su-k">
          <span>
            <b>{e.sessions}</b>sessions suivies
          </span>
        </div>
      </div>
      {!e.autorisation ? (
        <div className="m-info" role="note">
          Sans autorisation parentale, {e.prenom} participe aux sessions mais n&apos;est compté{e.prenom.endsWith("a") ? "e" : ""} que dans l&apos;effectif, sans son nom.
        </div>
      ) : null}
      <section className="m-card">
        <p className="m-lab">Sessions suivies</p>
        {sessions.length === 0 ? (
          <div className="m-vide">
            <b>Pas encore de session</b>
            <p>La prochaine rencontre de sa classe sera la première. Un beau début.</p>
          </div>
        ) : null}
        {sessions.map((s) => {
          const t = M.tisseur(m, s.tisseurId);
          return (
            <div className="m-ligne" key={s.id}>
              {t ? <VisageTisseur t={t} decoratif /> : null}
              <p className="m-n" style={{ flex: "2 1 0" }}>
                {s.theme}
              </p>
              <p className="m-t">{t ? M.nomComplet(t) : ""}</p>
              <p className="m-t">{dateCourte(s.debut, false)}</p>
              <p className="m-t m-ok">Présent{e.prenom.endsWith("a") ? "e" : ""}</p>
            </div>
          );
        })}
      </section>
    </>
  );
}
