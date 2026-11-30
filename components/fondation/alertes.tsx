"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialogue } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { dateCourte, echeance, quand } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useFiltresUrl } from "@/lib/useFiltresUrl";
import { BarreFiltres, Choix, EffacerFiltres } from "@/components/filtres";
import type { Alerte } from "@/lib/demo/monde";

const niveau: Record<Alerte["type"], string> = { annulation_tardive: "", sans_tisseur: "lv-m", relance: "lv-l", absence: "lv-l" };

// Maquette de référence : design/screens/fondation__Alertes.jpg
export function ListeAlertes() {
  const m = useMonde();
  const decider = useDecider();
  const { role } = useRole();
  const peut = peutModifier(role, "demandes");
  const { lire, lien } = useFiltresUrl();
  const vue = lire("vue", "ouvertes");
  const [aResoudre, setAResoudre] = useState<Alerte | null>(null);
  const [resolution, setResolution] = useState("");
  const ouvertes = M.alertesOuvertes(m);
  const resolues = M.alertesResolues(m);
  const types = Object.entries(M.TYPES_ALERTE) as [Alerte["type"], { libelle: string; slug: string }][];
  const typeFiltre = types.find(([, v]) => v.slug === vue)?.[0];
  const liste = vue === "resolues" ? resolues : typeFiltre ? ouvertes.filter((a) => a.type === typeFiltre) : ouvertes;

  return (
    <>
      <div className="m-kpis">
        {types.map(([code, v]) => (
          <Link key={code} href={lien({ vue: v.slug })} replace scroll={false} className="m-card m-kpi2 carte-lien" aria-current={vue === v.slug ? "true" : undefined}>
            <p className="m-lab">{v.libelle}</p>
            <p className="m-big" style={code === "annulation_tardive" ? { color: "var(--accent)" } : undefined}>
              {ouvertes.filter((a) => a.type === code).length}
            </p>
            <p className="m-evol">ouvertes</p>
          </Link>
        ))}
        <Link href={lien({ vue: "resolues" })} replace scroll={false} className="m-card m-kpi2 carte-lien" aria-current={vue === "resolues" ? "true" : undefined}>
          <p className="m-lab">Résolues</p>
          <p className="m-big">{resolues.length}</p>
          <p className="m-evol">depuis la rentrée</p>
        </Link>
      </div>
      <BarreFiltres>
        <Choix
          cle="vue"
          libelle="Afficher"
          defaut="ouvertes"
          options={[
            { valeur: "ouvertes", libelle: "Toutes les alertes ouvertes", n: ouvertes.length },
            ...types.map(([code, v]) => ({ valeur: v.slug, libelle: v.libelle, n: ouvertes.filter((a) => a.type === code).length })),
            { valeur: "resolues", libelle: "Résolues", n: resolues.length },
          ]}
        />
        <EffacerFiltres cles={["vue"]} />
      </BarreFiltres>
      {liste.length === 0 ? (
        <div className="m-card m-vide">
          <b>Rien à signaler</b>
          <p>Toutes les sessions de cette catégorie sont entre de bonnes mains.</p>
        </div>
      ) : null}
      {liste.map((a) => {
        const d = M.demande(m, a.demandeId)!;
        const t = M.tisseur(m, d.tisseurId);
        return (
          <div className={`al-it ${a.resolueLe ? "lv-l" : niveau[a.type]} carte-cliquable`} key={a.id}>
            <span className="al-ic">
              <Icon name="alertes" size={20} />
            </span>
            <div>
              <p>
                <b>{M.titreAlerte(m, a)}</b>
              </p>
              <p className="m-note">
                {a.detail} Session prévue le {dateCourte(d.date)}, {d.places} places
                {t ? `, ${M.nomComplet(t)}` : ""}.
              </p>
              <p className="m-note">
                Signalée {quand(a.creeLe).toLowerCase()}
                {a.resolueLe ? ` · Résolue : ${a.resolution}` : ` · Session ${echeance(d.date)}`}
              </p>
            </div>
            {!a.resolueLe ? (
              <div className="m-btns">
                {peut && (a.type === "annulation_tardive" || a.type === "sans_tisseur") ? (
                  <Link href={`/fondation/demandes/${d.id}/proposer`} className="m-btn m-btn--petit">
                    Réaffecter un tisseur
                  </Link>
                ) : null}
                <Link href={`/fondation/demandes/${d.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Voir le suivi de la demande ${d.id}`}>
                  Voir le suivi
                </Link>
                {peut ? (
                  <button type="button" className="bot-lien" onClick={() => setAResoudre(a)}>
                    Marquer comme résolue
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
      <Dialogue
        ouvert={!!aResoudre}
        titre={aResoudre ? `Clore l'alerte de la demande ${aResoudre.demandeId} ?` : ""}
        onFermer={() => setAResoudre(null)}
        pied={
          <>
            <button type="button" className="m-btn" onClick={() => setAResoudre(null)}>
              Revenir
            </button>
            <button
              type="button"
              className="m-btn m-btn--accent"
              disabled={resolution.trim().length < 5}
              onClick={() => {
                if (!aResoudre) return;
                decider({ type: "resoudreAlerte", alerteId: aResoudre.id, resolution: resolution.trim() }, `Alerte de la demande ${aResoudre.demandeId} close. Merci d'avoir veillé.`);
                setAResoudre(null);
                setResolution("");
              }}
            >
              Clore l&apos;alerte
            </button>
          </>
        }
      >
        <div className="m-champ">
          <label htmlFor="resolution">Ce qui a été fait</label>
          <textarea id="resolution" className="m-in" rows={3} value={resolution} onChange={(x) => setResolution(x.target.value)} />
          <p className="m-aide">Ajouté au journal d&apos;activité de l&apos;équipe.</p>
        </div>
      </Dialogue>
    </>
  );
}
