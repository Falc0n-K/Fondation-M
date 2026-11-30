"use client";

import { DerriereCeChiffre } from "@/components/demo";
import { useMonde } from "@/lib/demo/etat";
import { nombre } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DOMAINES } from "@/lib/demo/monde";

const Barre = ({ part, accent = true }: { part: number; accent?: boolean }) => (
  <div className={`m-bar${accent ? " m-bar--a" : ""}`}>
    <span style={{ width: `${Math.round(part * 100)}%` }} />
  </div>
);

// Maquette de référence : design/screens/fondation__Impact.jpg. Tous les chiffres sont calculés.
export function IndicateursImpact() {
  const m = useMonde();
  const i = M.indicateurs(m);
  const d = M.indicateursDetail(m);
  const inscrits = M.sessionsDuTrimestre(m).filter(M.sessionTenue).reduce((a, s) => a + s.inscrits, 0);
  const maxEtab = d.parEtab[0]?.n ?? 1;
  const maxDom = d.parDomaine[0]?.n ?? 1;
  return (
    <>
      <div className="im-h">
        <h2>Combien de jeunes avons-nous touchés&nbsp;?</h2>
        <span>La portée, ce trimestre</span>
      </div>
      <div className="im-g">
        <div className="m-card">
          <p className="m-lab">Jeunes émargés</p>
          <p className="m-big">{nombre(i.jeunes)}</p>
          <small>Présents réels, dont {nombre(i.mineurs)} élèves mineurs émargés par leur école</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Taux de présence</p>
          <p className="m-big">{M.pct(i.presence)}</p>
          <Barre part={i.presence} />
          <small>
            {nombre(i.jeunes)} présents sur {nombre(inscrits)} inscrits
          </small>
        </div>
        <div className="m-card">
          <p className="m-lab">Sessions</p>
          <p className="m-big">{i.sessions}</p>
          <small>
            {i.sessionsTenues} tenues et {i.sessionsAVenir} à venir, dans {i.etablissements} établissements et {d.regions} villes
          </small>
        </div>
        <div className="m-card">
          <p className="m-lab">Heures données</p>
          <p className="m-big">{nombre(d.heures)} h</p>
          <small>Par {i.tisseursActifs} tisseurs de destins</small>
        </div>
      </div>
      <DerriereCeChiffre index={0} />
      <div className="im-h">
        <h2>Les rencontres ont-elles compté&nbsp;?</h2>
        <span>La qualité</span>
      </div>
      <div className="im-g">
        <div className="m-card">
          <p className="m-lab">Note des tisseurs</p>
          <p className="m-big">{M.note1(i.note)} / 5</p>
          <small>Sur {nombre(i.avis)} avis anonymes</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Gain de connaissance</p>
          <p className="m-big">+{M.note1(d.apres - d.avant)} pt</p>
          <small>
            De {M.note1(d.avant)} avant à {M.note1(d.apres)} après, sur 5
          </small>
        </div>
        <div className="m-card">
          <p className="m-lab">Prochaine étape définie</p>
          <p className="m-big">{M.pct(d.etape)}</p>
          <Barre part={d.etape} />
          <small>Stage, filière ou contact choisi</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Recommandation</p>
          <p className="m-big">{M.pct(d.recommandation)}</p>
          <Barre part={d.recommandation} />
          <small>Recommanderaient la session à un ami</small>
        </div>
      </div>
      <DerriereCeChiffre index={5} />
      <div className="im-h">
        <h2>Le dispositif fonctionne-t-il bien&nbsp;?</h2>
        <span>Le fonctionnement</span>
      </div>
      <div className="im-g">
        <div className="m-card">
          <p className="m-lab">Délai de prise en charge</p>
          <p className="m-big">{nombre(d.delaiPriseEnCharge)} h</p>
          <small>Objectif : moins de 24 h. Réponse promise sous 72 h.</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Taux d&apos;acceptation</p>
          <p className="m-big">{M.pct(d.acceptation)}</p>
          <Barre part={d.acceptation} />
          <small>Des propositions faites aux tisseurs</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Fidélité des tisseurs</p>
          <p className="m-big">{M.pct(d.fidelite)}</p>
          <Barre part={d.fidelite} />
          <small>Sont venus au moins deux fois ce trimestre</small>
        </div>
        <div className="m-card">
          <p className="m-lab">Passage à l&apos;action à 3 mois</p>
          <p className="m-big" style={{ fontSize: 22 }}>
            Mars 2027
          </p>
          <small>Première mesure auprès des étudiants majeurs. Pas de relance pour les mineurs.</small>
        </div>
      </div>
      <div className="im-h">
        <h2>Où le tissage a-t-il lieu&nbsp;?</h2>
        <span>La répartition par établissement et par domaine</span>
      </div>
      <div className="m-grid">
        <div className="m-card" style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 10 }}>
          <p className="m-lab">Jeunes émargés par établissement</p>
          {d.parEtab.map((x) => (
            <div key={x.etab.id} className="m-hbar" style={{ gridTemplateColumns: "150px 1fr 48px" }}>
              <span>{x.etab.sigle}</span>
              <Barre part={x.n / maxEtab} accent={false} />
              <b>{x.n}</b>
            </div>
          ))}
        </div>
        <div className="m-card" style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 10 }}>
          <p className="m-lab">Sessions par domaine</p>
          {d.parDomaine.map((x) => (
            <div key={x.domaine} className="m-hbar" style={{ gridTemplateColumns: "150px 1fr 48px" }}>
              <span>{DOMAINES[x.domaine]}</span>
              <Barre part={x.n / maxDom} />
              <b>{x.n}</b>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
