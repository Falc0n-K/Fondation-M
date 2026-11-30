"use client";

import Link from "next/link";
import { useState } from "react";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateLongue, heure } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useSessionJourJ } from "./session-jour-j";
import { useEtablissement } from "@/lib/demo/etablissement";

/** Motif de QR code de démonstration, déterministe (la vraie génération viendra avec la base). */
export function MotifQR({ graine, libelle }: { graine: string; libelle: string }) {
  const n = 25;
  let h = [...graine].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const cases: [number, number][] = [];
  const repere = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      h = (h * 1103515245 + 12345) >>> 0;
      if (!repere(x, y) && h % 3 === 0) cases.push([x, y]);
    }
  const oeil = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#23003f" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#23003f" />
    </g>
  );
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} width="280" height="280" role="img" aria-label={libelle} style={{ background: "#fff", borderRadius: 16 }}>
      {cases.map(([x, y]) => (
        <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" fill="#23003f" />
      ))}
      {oeil(0, 0)}
      {oeil(n - 7, 0)}
      {oeil(0, n - 7)}
    </svg>
  );
}

// Maquette de référence : design/screens/universite__UnivQR.jpg
// Un seul QR code par session : il émarge à l'entrée, puis ouvre l'avis quand le référent clôt l'émargement.
export function QRSession() {
  const m = useMonde();
  const sessionId = useSessionJourJ();
  const { referent, etab } = useEtablissement();
  const decider = useDecider();
  const [secours, setSecours] = useState(false);
  const s = M.session(m, sessionId)!;
  const t = M.tisseur(m, s.tisseurId);
  const d = M.demande(m, s.demandeId)!;
  const avis = s.phase === "avis";
  const lien = `/etudiant/emargement?s=${s.id}`;
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/etablissement/sessions">Sessions</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{s.theme}</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Le jour J</p>
          <h1 className="m-h1">{s.theme}</h1>
          <p className="m-sous">
            {dateLongue(s.debut)} à {heure(s.fin)}, {s.lieu}
            {t ? `, avec ${M.nomComplet(t)}` : ""}.
          </p>
        </div>
        <div className="m-btns m-actions-fixes">
          {!avis ? (
            <button
              type="button"
              className="m-btn m-btn--accent"
              onClick={() => decider({ type: "cloreEmargement", sessionId: s.id, acteur: { nom: `${referent.affichage}, ${etab.sigle}`, espace: "etablissement" } }, `Émargement clos : ${s.presents} présents. Le même QR code ouvre maintenant l'avis.`)}
            >
              Clore l&apos;émargement et ouvrir les avis
            </button>
          ) : (
            <Link href={`/etablissement/demandes/${d.id}`} className="m-btn m-btn--accent">
              Voir le bilan
            </Link>
          )}
        </div>
      </header>
      <div className="m-grid" style={{ alignItems: "stretch" }}>
        <section className="m-card" style={{ flex: "2 1 480px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: 32 }}>
          <p className="m-lab">{avis ? "À projeter : le QR code ouvre l'avis anonyme" : "À projeter à l'entrée : le QR code sert à émarger"}</p>
          <MotifQR graine={secours ? `${s.id}-avis` : s.id} libelle={`QR code de la session ${s.theme}${secours ? ", avis de secours" : ""}`} />
          <p className="m-aide" style={{ fontSize: 14, textAlign: "center", maxWidth: 440 }}>
            {secours
              ? "QR d'avis de secours : à utiliser seulement si des étudiants n'ont pas gardé la page ouverte."
              : "Un seul QR code pour toute la session. Les étudiants le scannent en arrivant, et la même page leur propose l'avis à la fin."}
          </p>
          <Link href={secours ? `/etudiant/evaluation?s=${s.id}` : lien} className="m-btn m-btn--petit">
            Ouvrir la page étudiant
          </Link>
        </section>
        <aside style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 16 }}>
          <section className="m-card m-kpi2">
            <p className="m-lab">Présents émargés</p>
            <p className="m-big">{s.presents}</p>
            <p className="m-evol">Sur {d.places} places</p>
          </section>
          <section className="m-card m-kpi2">
            <p className="m-lab">Avis reçus</p>
            <p className="m-big">{M.nbAvis(s)}</p>
            <p className="m-evol">{M.nbAvis(s) >= 5 ? "La synthèse est disponible" : "Synthèse à partir de 5 avis"}</p>
          </section>
          {avis ? (
            <button type="button" className="m-btn" onClick={() => setSecours((x) => !x)}>
              {secours ? "Revenir au QR de la session" : "Afficher le QR d'avis de secours"}
            </button>
          ) : null}
        </aside>
      </div>
    </>
  );
}
