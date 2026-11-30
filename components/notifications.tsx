"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon, type IconName } from "@/components/icons";
import { useDispatch, useMonde } from "@/lib/demo/etat";
import { quand } from "@/lib/dates";
import * as M from "@/lib/moteur";
import type { CategorieNotif, EspaceNotif } from "@/lib/demo/monde";
import { useEtablissement } from "@/lib/demo/etablissement";

const ICONES: Record<CategorieNotif, IconName> = { demandes: "demandes", sessions: "agenda", avis: "evaluations", comptes: "intervenants" };
const FILTRES: { code: "tout" | "non-lues" | CategorieNotif; libelle: string }[] = [
  { code: "tout", libelle: "Tout" },
  { code: "non-lues", libelle: "Non lues" },
  { code: "demandes", libelle: "Demandes" },
  { code: "sessions", libelle: "Sessions" },
  { code: "avis", libelle: "Avis" },
  { code: "comptes", libelle: "Comptes" },
];

// Maquettes de référence : design/screens/fondation__NotifFondation.jpg (et NotifUniv, NotifInt)
export function PageNotifications({ espace, sous }: { espace: EspaceNotif; sous: string }) {
  const m = useMonde();
  const dispatch = useDispatch();
  const [filtre, setFiltre] = useState<(typeof FILTRES)[number]["code"]>("tout");
  const etab = useEtablissement();
  const toutes = M.notificationsDe(m, espace, etab.id);
  const n = toutes.filter((x) => !x.lue).length;
  const filtres = FILTRES.filter((f) => f.code === "tout" || f.code === "non-lues" || toutes.some((x) => x.categorie === f.code));
  const liste = toutes.filter((x) => filtre === "tout" || (filtre === "non-lues" ? !x.lue : x.categorie === filtre));
  const groupes = [
    { titre: "Aujourd'hui", items: liste.filter((x) => quand(x.quand).startsWith("Aujourd")) },
    { titre: "Plus tôt", items: liste.filter((x) => !quand(x.quand).startsWith("Aujourd")) },
  ].filter((g) => g.items.length);

  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Ce qui bouge dans le tissage</p>
          <h1 className="m-h1">Vos notifications</h1>
          <p className="m-sous">{n ? `${n} nouvelle${n > 1 ? "s" : ""} depuis votre dernière visite. ${sous}` : `Vous êtes à jour. ${sous}`}</p>
        </div>
        <div className="m-btns">
          <button className="m-btn" type="button" disabled={!n} onClick={() => dispatch({ type: "toutMarquerLu", espace, etablissementId: espace === "etablissement" ? etab.id : undefined })}>
            Tout marquer comme lu
          </button>
        </div>
      </header>
      <div className="m-filtres" data-gere role="group" aria-label="Filtrer les notifications">
        {filtres.map((f) => (
          <button key={f.code} type="button" aria-pressed={filtre === f.code} onClick={() => setFiltre(f.code)}>
            {f.libelle}
          </button>
        ))}
      </div>
      <div className="n-wrap">
        <div className="n-list">
          {groupes.length === 0 ? (
            <div className="m-vide">
              <b>Rien de neuf ici</b>
              <p>Dès qu&apos;une demande, une session ou un avis bouge, vous le verrez ici.</p>
            </div>
          ) : null}
          {groupes.map((g) => (
            <div key={g.titre}>
              <p className="n-g">{g.titre}</p>
              {g.items.map((x) => (
                <div className={`n-it${x.lue ? "" : " u"}`} key={x.id}>
                  <span className="n-ic">
                    <Icon name={ICONES[x.categorie]} />
                  </span>
                  <div>
                    <p>
                      <Link href={x.lien} className="n-lien" onClick={() => dispatch({ type: "marquerLue", notificationId: x.id })}>
                        {M.notificationAvecGras(x).map((t, i) => (i % 2 ? <b key={i}>{t}</b> : <span key={i}>{t}</span>))}
                      </Link>
                    </p>
                    <small>{quand(x.quand)}</small>
                  </div>
                  {x.lue ? <span /> : <span className="n-dot" role="img" aria-label="Non lue" />}
                </div>
              ))}
            </div>
          ))}
        </div>
        <aside className="m-card" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <p className="m-lab" style={{ marginBottom: 6 }}>
            Comment être prévenu
          </p>
          {[
            ["Dans la plateforme", true],
            ["Par e-mail", true],
            ["Par WhatsApp, rappels de session uniquement", !(espace === "etablissement" && etab.scolaire)],
          ].map(([texte, coche]) => (
            <label key={String(texte)} className="m-switch">
              <span style={{ fontWeight: 600 }}>{texte}</span>
              <input type="checkbox" defaultChecked={Boolean(coche)} />
            </label>
          ))}
          {espace === "etablissement" && etab.scolaire ? (
            <p className="m-aide">Les rappels aux élèves passent par l&apos;école : aucun message n&apos;est envoyé aux mineurs ni à leurs parents.</p>
          ) : null}
        </aside>
      </div>
    </>
  );
}
