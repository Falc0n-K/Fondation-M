"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Visage } from "@/components/demo";
import { AjouterAgenda } from "@/components/liens-utiles";
import { useDispatch, useMonde } from "@/lib/demo/etat";
import { dateLongue, heure } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { SESSION_ETUDIANT } from "./evaluation";

// Maquette de référence : design/screens/etudiant__EtuSession.jpg
// Page de la session partagée par l'université : l'étudiant s'inscrit, avec une question s'il le souhaite.
// La question arrive au tisseur sans aucun nom.
export function PageSessionEtudiant() {
  const m = useMonde();
  const dispatch = useDispatch();
  const params = useSearchParams();
  const s = M.session(m, params.get("s") ?? SESSION_ETUDIANT) ?? M.session(m, SESSION_ETUDIANT)!;
  const t = M.tisseur(m, s.tisseurId);
  const e = M.etablissement(m, s.etablissementId);
  const cle = `fm-inscrit-${s.id}`;
  const [inscrit, setInscrit] = useState(false);
  const [question, setQuestion] = useState("");
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- inscription mémorisée sur ce téléphone
      setInscrit(localStorage.getItem(cle) === "1");
    } catch {}
  }, [cle]);
  return (
    <div className="e m" data-gere style={{ flexWrap: "nowrap", padding: 0 }}>
      <div className="x">
        <div className="x-top">
          <small>{e.nom} · Fondation M</small>
          <h1>{s.theme}</h1>
          <p>
            {dateLongue(s.debut)} à {heure(s.fin)}, {s.lieu}.
          </p>
        </div>
        <div className="x-body">
          {t ? (
            <div style={{ display: "flex", gap: 12, alignItems: "center", background: "#fff", borderRadius: 16, padding: 14 }}>
              {t.photo ? <Image className="m-av m-av--l" src={t.photo} alt="" width={48} height={48} /> : <Visage texte={M.initiales(t)} nom={M.nomComplet(t)} taille="l" decoratif />}
              <div>
                <b>{M.nomComplet(t)}</b>
                <p style={{ color: "#5b4a73", fontSize: 13, margin: 0 }}>{t.metierLong}</p>
              </div>
            </div>
          ) : null}
          <div className="x-q">
            <b>Ce que tu vas découvrir</b>
            <small>{t?.presentation}</small>
          </div>
          {s.supports?.map((f) => (
            <div className="m-fichier" key={f}>
              <b>{f}</b>
              <span style={{ fontSize: 12, color: "#5b4a73" }}>Disponible</span>
            </div>
          ))}
          {inscrit ? (
            <div role="status" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <p style={{ fontWeight: 800, fontSize: 18 }}>Tu es inscrit. À bientôt, et merci de venir avec tes questions.</p>
              <Link href={`/etudiant/emargement?s=${s.id}`} className="lien-btn" style={{ alignSelf: "flex-start" }}>
                Le jour J, émarger ici
              </Link>
            </div>
          ) : (
            <form
              noValidate
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
              onSubmit={(ev) => {
                ev.preventDefault();
                dispatch({ type: "participerSession", sessionId: s.id, question });
                try {
                  localStorage.setItem(cle, "1");
                } catch {}
                setInscrit(true);
              }}
            >
              <div className="m-champ">
                <label htmlFor="question-avance">Une question à lui poser à l&apos;avance&nbsp;? (facultatif)</label>
                <input id="question-avance" className="m-in" value={question} onChange={(x) => setQuestion(x.target.value)} aria-describedby="question-aide" />
                <p className="m-aide" id="question-aide">
                  Elle lui est transmise sans ton nom.
                </p>
              </div>
              <button type="submit" className="x-btn" style={{ border: 0, width: "100%" }}>
                Je participe
              </button>
            </form>
          )}
          <AjouterAgenda titre={s.theme} debut={s.debut} fin={s.fin} lieu={s.lieu} style={{ textAlign: "center", fontWeight: 700, fontSize: 14 }} />
        </div>
      </div>
    </div>
  );
}
