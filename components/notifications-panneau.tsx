"use client";

// Cloche de notifications : un panneau qui descend sous l'icône, sans changer de page.
// Chaque nouvelle mène à la page concernée ; l'historique complet reste accessible en bas du panneau.
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./icons";
import { useDispatch, useMonde } from "@/lib/demo/etat";
import { useEtablissement } from "@/lib/demo/etablissement";
import { quand } from "@/lib/dates";
import * as M from "@/lib/moteur";
import type { EspaceNotif } from "@/lib/demo/monde";

export function ClocheNotifications({ espace, historique }: { espace: EspaceNotif; historique: string }) {
  const m = useMonde();
  const dispatch = useDispatch();
  const { id: etabId } = useEtablissement();
  const [ouvert, setOuvert] = useState(false);
  const id = useId();
  const zone = useRef<HTMLDivElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);
  const etab = espace === "etablissement" ? etabId : undefined;
  const liste = M.notificationsDe(m, espace, etab);
  const n = liste.filter((x) => !x.lue).length;

  // Clic en dehors : le panneau se referme.
  useEffect(() => {
    if (!ouvert) return;
    const clic = (e: MouseEvent) => {
      if (!zone.current?.contains(e.target as Node)) setOuvert(false);
    };
    document.addEventListener("mousedown", clic);
    return () => document.removeEventListener("mousedown", clic);
  }, [ouvert]);

  const fermer = (rendreFocus = true) => {
    setOuvert(false);
    if (rendreFocus) bouton.current?.focus();
  };

  return (
    <div className="np" ref={zone} onKeyDown={(e) => e.key === "Escape" && ouvert && fermer()}>
      <button
        ref={bouton}
        type="button"
        className="m-bell"
        aria-label={`Notifications, ${n} non lue${n > 1 ? "s" : ""}`}
        aria-expanded={ouvert}
        aria-controls={id}
        onClick={() => setOuvert((v) => !v)}
      >
        <Icon name="cloche" size={20} />
        {n > 0 ? <i aria-hidden="true">{n}</i> : null}
      </button>
      {ouvert ? (
        <div className="np-panneau" id={id} role="region" aria-label="Vos notifications">
          <div className="np-tete">
            <b>Notifications</b>
            <button
              type="button"
              className="bot-lien"
              disabled={!n}
              onClick={() => dispatch({ type: "toutMarquerLu", espace, etablissementId: etab })}
            >
              Tout marquer comme lu
            </button>
          </div>
          {liste.length ? (
            <ul className="np-liste">
              {liste.slice(0, 8).map((x) => (
                <li key={x.id}>
                  <Link
                    href={x.lien}
                    className={x.lue ? undefined : "np-nouvelle"}
                    onClick={() => {
                      if (!x.lue) dispatch({ type: "marquerLue", notificationId: x.id });
                      fermer(false);
                    }}
                  >
                    {x.lue ? null : <span className="m-vh">Nouveau : </span>}
                    <span className="np-texte">
                      {M.notificationAvecGras(x).map((morceau, i) => (i % 2 ? <b key={i}>{morceau}</b> : morceau))}
                    </span>
                    <small>{quand(x.quand)}</small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="np-vide">Rien de neuf pour l&apos;instant. Vous serez prévenu ici dès qu&apos;une demande ou une session bouge.</p>
          )}
          <Link href={historique} className="np-tout" onClick={() => fermer(false)}>
            Voir tout l&apos;historique
          </Link>
        </div>
      ) : null}
    </div>
  );
}
