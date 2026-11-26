"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDispatch, useMonde } from "@/lib/demo/etat";
import * as M from "@/lib/moteur";

export const SESSION_ETUDIANT = "s0135";

function Echelle({ nom, legende, valeur, onChange }: { nom: string; legende: string; valeur: number; onChange: (v: number) => void }) {
  return (
    <fieldset className="x-q" style={{ border: 0, padding: 0, margin: 0 }}>
      <legend>
        <b>{legende}</b>
      </legend>
      <small>1 : pas du tout · 5 : tout à fait</small>
      <div className="x-scale">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={valeur === n ? "on" : ""} style={{ cursor: "pointer" }}>
            <input type="radio" name={nom} className="m-vh" checked={valeur === n} onChange={() => onChange(n)} />
            {n}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// Maquette de référence : design/screens/etudiant__Evaluation.jpg
// Aucune réponse n'est présélectionnée : l'avis appartient à l'étudiant.
export function EvaluationEtudiant() {
  const m = useMonde();
  const dispatch = useDispatch();
  const router = useRouter();
  const params = useSearchParams();
  const s = M.session(m, params.get("s") ?? SESSION_ETUDIANT) ?? M.session(m, SESSION_ETUDIANT)!;
  const t = M.tisseur(m, s.tisseurId);
  const [note, setNote] = useState(0);
  const [clair, setClair] = useState(0);
  const [questions, setQuestions] = useState(0);
  const [reco, setReco] = useState("");
  const pronom = t?.civilite === "Madame" ? "Elle" : "Il";
  return (
    <div className="e m" data-gere style={{ flexWrap: "nowrap", padding: 0 }}>
      <div className="x">
        <div className="x-top">
          <div className="x-prog" aria-hidden="true">
            <span className="on" />
            <span />
          </div>
          <small>Ton avis, anonyme · 1 sur 2</small>
          <h1>Comment était {t ? M.nomComplet(t) : "le tisseur"}&nbsp;?</h1>
          <p>{s.theme}. Personne ne saura qui a répondu.</p>
        </div>
        <div className="x-body">
          <fieldset className="x-q" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend>
              <b>Ta note pour le tisseur</b>
            </legend>
            <div className="x-stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className={n <= note ? "on" : ""}>
                  <input type="radio" name="note" className="m-vh" checked={note === n} onChange={() => setNote(n)} aria-label={`${n} sur 5`} />
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                  </svg>
                </label>
              ))}
            </div>
          </fieldset>
          <Echelle nom="clair" legende="Ses explications étaient claires" valeur={clair} onChange={setClair} />
          <Echelle nom="questions" legende={`${pronom} a répondu à tes questions`} valeur={questions} onChange={setQuestions} />
          <fieldset className="x-q" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend>
              <b>Tu {t?.civilite === "Madame" ? "la" : "le"} recommanderais à un ami&nbsp;?</b>
            </legend>
            <div className="x-chips">
              {["Oui, sans hésiter", "Peut-être", "Non"].map((r) => (
                <label key={r} className={reco === r ? "on" : ""} style={{ cursor: "pointer" }}>
                  <input type="radio" name="reco" className="m-vh" checked={reco === r} onChange={() => setReco(r)} />
                  {r}
                </label>
              ))}
            </div>
          </fieldset>
          {note ? (
            <button
              type="button"
              className="x-btn"
              style={{ border: 0, width: "100%" }}
              onClick={() => {
                dispatch({ type: "donnerAvis", sessionId: s.id, note, recommande: reco === "Oui, sans hésiter" });
                router.push("/etudiant/evaluation/appris");
              }}
            >
              Continuer
            </button>
          ) : (
            <button type="button" className="x-btn" disabled style={{ border: 0, opacity: 0.55 }}>
              Choisis une note pour continuer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
