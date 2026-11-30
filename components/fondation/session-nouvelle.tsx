"use client";

// Maquette de référence : design/screens/fondation__SessionNouvelle.jpg
// La Fondation organise elle-même une session dans un établissement (décision 1) :
// la demande naît d'origine « fondation », déjà planifiée, et apparaît dans l'agenda.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { BandeauLecture } from "@/components/onglets";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { peutModifier } from "@/lib/roles";
import { prochainIdDemande } from "@/lib/demo/actions";
import { dateLongue, heure, jourLong, MAINTENANT, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { DOMAINES, type Demande, type Domaine } from "@/lib/demo/monde";

const FORMATS = ["Conférence", "Atelier en petit groupe", "Panel", "En ligne"];
const DEMAIN = new Date(versMs(MAINTENANT) + 86_400_000).toISOString().slice(0, 10);

type Champ = "theme" | "public" | "places" | "date" | "fin" | "lieu" | "tisseur";

export function NouvelleSession() {
  const m = useMonde();
  const decider = useDecider();
  const router = useRouter();
  const { role } = useRole();
  const peut = peutModifier(role, "agenda");
  const id = useId();
  const ids = (k: string) => `${id}-${k}`;

  const etabs = m.etablissements.filter((e) => e.statutCompte === "valide");
  const [etabId, setEtabId] = useState(etabs[0]?.id ?? "");
  const e = M.etablissement(m, etabId);
  const ecole = e?.type !== "universite";
  const [theme, setTheme] = useState("");
  const [domaine, setDomaine] = useState<Domaine>("sante");
  const [format, setFormat] = useState(FORMATS[0]);
  const [publicS, setPublic] = useState("");
  const [places, setPlaces] = useState("");
  const [date, setDate] = useState("2026-12-16");
  const [debut, setDebut] = useState("15:00");
  const [fin, setFin] = useState("16:30");
  const [lieu, setLieu] = useState<string | null>(null);
  const [precisions, setPrecisions] = useState("");
  const [tisseurId, setTisseurId] = useState("");
  const [touches, setTouches] = useState<Set<Champ>>(new Set());
  const [envoye, setEnvoye] = useState(false);

  const lieuEffectif = lieu ?? e?.lieuHabituel ?? "";
  const iso = `${date}T${debut}`;
  const isoFin = `${date}T${fin}`;
  // Le même tri que pour une demande : métier du thème d'abord, puis distance au campus.
  const candidats = e
    ? M.candidatsPour(m, { id: "", etablissementId: e.id, domaine, date: iso } as Demande)
    : [];
  const choisi = candidats.find((c) => c.tisseur.id === tisseurId);

  const erreurs: Record<Champ, string> = {
    theme: theme.trim().length < 4 ? "Donnez un titre à la session : c'est ce que les jeunes liront en premier." : "",
    public: publicS.trim() ? "" : ecole ? "Indiquez la classe concernée." : "Indiquez la promotion ou la filière.",
    places: Number(places) > 0 ? "" : "Indiquez un nombre de places, même approximatif.",
    date: date && date >= DEMAIN ? "" : `Choisissez une date à partir du ${jourLong(DEMAIN)}.`,
    fin: fin > debut ? "" : "La fin doit venir après le début.",
    lieu: lieuEffectif.trim() ? "" : "Indiquez où se tiendra la session.",
    tisseur: !choisi
      ? "Choisissez le tisseur qui viendra."
      : choisi.occupe
        ? `${M.nomComplet(choisi.tisseur)} a déjà une session ce jour-là. Choisissez une autre date ou un autre tisseur.`
        : "",
  };
  const voir = (k: Champ) => (envoye || touches.has(k)) && !!erreurs[k];
  const toucher = (k: Champ) => () => setTouches((t) => new Set(t).add(k));
  const aide = (k: Champ, texte?: string) =>
    voir(k) ? (
      <p className="m-erreur" id={ids(`${k}-msg`)}>
        {erreurs[k]}
      </p>
    ) : texte ? (
      <p className="m-aide" id={ids(`${k}-msg`)}>
        {texte}
      </p>
    ) : null;
  const attrs = (k: Champ, texte?: boolean) => ({
    id: ids(k),
    "aria-invalid": voir(k),
    "aria-describedby": voir(k) || texte ? ids(`${k}-msg`) : undefined,
    onBlur: toucher(k),
  });
  const pret = Object.values(erreurs).every((x) => !x);
  const ref = e ? M.referentDe(m, e.id) : undefined;

  const creer = () => {
    setEnvoye(true);
    if (!pret || !e || !choisi || !peut) {
      const premier = (Object.keys(erreurs) as Champ[]).find((k) => erreurs[k]);
      if (premier) document.getElementById(ids(premier))?.focus();
      return;
    }
    const nouvel = prochainIdDemande(m);
    decider(
      {
        type: "creerSession",
        session: {
          etablissementId: e.id, tisseurId: choisi.tisseur.id, theme: theme.trim(), domaine, format, public: publicS.trim(),
          places: Number(places), date: iso, fin: isoFin, lieu: lieuEffectif.trim(), precisions: precisions.trim(),
        },
      },
      `Session créée. ${ref?.affichage} et ${M.nomComplet(choisi.tisseur)} sont prévenus. Merci d'ouvrir cette porte.`,
    );
    router.push(`/fondation/demandes/${nouvel}`);
  };

  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/fondation/agenda">Agenda</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Créer une session</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Une nouvelle rencontre</p>
          <h1 className="m-h1">Créer une session</h1>
          <p className="m-sous">
            La Fondation organise elle-même une rencontre dans un établissement partenaire. Elle est planifiée tout de suite et
            l&apos;établissement comme le tisseur sont prévenus.
          </p>
        </div>
      </header>
      <BandeauLecture entree="agenda" />
      <form
        className="f-wrap"
        noValidate
        onSubmit={(ev) => {
          ev.preventDefault();
          creer();
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
          <section className="f-sec" aria-labelledby={ids("s1")}>
            <h2 id={ids("s1")}>L&apos;essentiel</h2>
            <div className="m-champ">
              <label htmlFor={ids("theme")}>Titre de la session</label>
              <input className="m-in" value={theme} onChange={(x) => setTheme(x.target.value)} {...attrs("theme", true)} />
              {aide("theme", "Le plus simple : le métier ou la question que la rencontre éclaire.")}
            </div>
            <div className="f-2">
              <div className="m-champ">
                <label htmlFor={ids("domaine")}>Thème</label>
                <select id={ids("domaine")} className="m-in" value={domaine} onChange={(x) => { setDomaine(x.target.value as Domaine); setTisseurId(""); }}>
                  {(Object.keys(DOMAINES) as Domaine[]).map((d) => (
                    <option key={d} value={d}>
                      {DOMAINES[d]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="m-champ">
                <label htmlFor={ids("format")}>Format</label>
                <select id={ids("format")} className="m-in" value={format} onChange={(x) => setFormat(x.target.value)}>
                  {FORMATS.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="f-sec" aria-labelledby={ids("s2")}>
            <h2 id={ids("s2")}>Établissement et public</h2>
            <div className="f-3">
              <div className="m-champ">
                <label htmlFor={ids("etab")}>Établissement</label>
                <select id={ids("etab")} className="m-in" value={etabId} onChange={(x) => { setEtabId(x.target.value); setLieu(null); setTisseurId(""); }}>
                  {etabs.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div className="m-champ">
                <label htmlFor={ids("public")}>{ecole ? "Classe" : "Promotion"}</label>
                <input className="m-in" value={publicS} onChange={(x) => setPublic(x.target.value)} {...attrs("public")} />
                {aide("public")}
              </div>
              <div className="m-champ">
                <label htmlFor={ids("places")}>{ecole ? "Nombre d'élèves" : "Places"}</label>
                <input className="m-in" inputMode="numeric" value={places} onChange={(x) => setPlaces(x.target.value.replace(/\D/g, ""))} {...attrs("places")} />
                {aide("places")}
              </div>
            </div>
            {ecole ? (
              <p className="m-aide">
                Élèves mineurs : l&apos;école reste l&apos;intermédiaire. Elle convoque ses élèves, tient la feuille de présence et
                un adulte de l&apos;établissement est présent.
              </p>
            ) : null}
          </section>

          <section className="f-sec" aria-labelledby={ids("s3")}>
            <h2 id={ids("s3")}>Le tisseur de destins</h2>
            <div className="m-champ">
              <label htmlFor={ids("tisseur")}>Tisseur</label>
              <select className="m-in" value={tisseurId} onChange={(x) => setTisseurId(x.target.value)} {...attrs("tisseur", true)}>
                <option value="">Choisissez un tisseur</option>
                {candidats.map((c) => (
                  <option key={c.tisseur.id} value={c.tisseur.id}>
                    {M.nomComplet(c.tisseur)}, {c.tisseur.metier.toLowerCase()}, {c.distance} km
                    {c.correspond ? "" : ", autre domaine"}
                    {c.occupe ? ", déjà en session ce jour" : ""}
                  </option>
                ))}
              </select>
              {aide("tisseur", `Triés par métier du thème, puis par distance à ${e?.sigle ?? "l'établissement"}.`)}
            </div>
            {choisi && !choisi.occupe ? (
              <p className="m-note">
                {M.nomComplet(choisi.tisseur)} : {choisi.tisseur.disponibilite.toLowerCase()}. Formats : {choisi.tisseur.formats.join(", ").toLowerCase()}.
              </p>
            ) : null}
          </section>

          <section className="f-sec" aria-labelledby={ids("s4")}>
            <h2 id={ids("s4")}>Date et lieu</h2>
            <div className="f-3">
              <div className="m-champ">
                <label htmlFor={ids("date")}>Date</label>
                <input className="m-in" type="date" min={DEMAIN} value={date} onChange={(x) => setDate(x.target.value)} {...attrs("date")} />
                {aide("date")}
              </div>
              <div className="m-champ">
                <label htmlFor={ids("debut")}>Début</label>
                <input id={ids("debut")} className="m-in" type="time" value={debut} onChange={(x) => setDebut(x.target.value)} />
              </div>
              <div className="m-champ">
                <label htmlFor={ids("fin")}>Fin</label>
                <input className="m-in" type="time" value={fin} onChange={(x) => setFin(x.target.value)} {...attrs("fin")} />
                {aide("fin")}
              </div>
            </div>
            <div className="m-champ">
              <label htmlFor={ids("lieu")}>Lieu</label>
              <input className="m-in" value={lieuEffectif} onChange={(x) => setLieu(x.target.value)} {...attrs("lieu", true)} />
              {aide("lieu", "Heure de Dakar. Le lieu habituel de l'établissement est proposé.")}
            </div>
            <div className="m-champ">
              <label htmlFor={ids("prec")}>Précisions pour l&apos;établissement et le tisseur (facultatif)</label>
              <textarea id={ids("prec")} className="m-in" rows={3} value={precisions} onChange={(x) => setPrecisions(x.target.value)} />
            </div>
          </section>

          <div className="m-actions-fixes">
            <Link href="/fondation/agenda" className="m-btn">
              Revenir à l&apos;agenda
            </Link>
            <button type="submit" className="m-btn m-btn--accent" disabled={!peut}>
              Créer et prévenir les participants
            </button>
          </div>
        </div>

        <aside className="f-aside">
          <div className="f-prev" aria-live="polite">
            <small>Aperçu de la session</small>
            <b>{theme.trim() || "Titre de la session"}</b>
            <p>
              {date ? `${dateLongue(iso)} à ${heure(isoFin)}` : "Date à choisir"}, {lieuEffectif || "lieu à préciser"}, {e?.sigle}.
              {choisi ? ` Avec ${M.nomComplet(choisi.tisseur)}, ${choisi.tisseur.metier.toLowerCase()}.` : ""}
            </p>
          </div>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p className="m-lab">Qui sera prévenu</p>
            <p>
              {ref?.affichage}, {ref?.fonction.toLowerCase()}, {e?.sigle}
            </p>
            <p>{choisi ? `${M.nomComplet(choisi.tisseur)}, ${choisi.tisseur.civilite === "Madame" ? "intervenante" : "intervenant"}` : "Le tisseur choisi"}</p>
            <p style={{ color: "var(--ink2)" }}>
              {ecole
                ? "Les élèves, par l'école : la Fondation ne reçoit ni leurs noms ni leurs coordonnées."
                : "Les étudiants, quand le référent partage le lien de session."}
            </p>
          </div>
        </aside>
      </form>
    </>
  );
}
