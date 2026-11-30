"use client";

// Université, avant et pendant la session (étudiants majeurs) : lien de la session, émargement
// sur place, feuille de présence mobile. Tout vient de la session de référence et du moteur :
// inscrits, questions à l'avance, émargés réels de l'état.
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Visage } from "@/components/demo";
import { PartagerLien } from "@/components/liens-utiles";
import { useSessionJourJ } from "./session-jour-j";
import { MotifQR } from "@/components/etablissement/qr";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { dateLongue, heure, jourCourt } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { useEtablissement } from "@/lib/demo/etablissement";

/** Le référent de l'établissement représenté, auteur des décisions du jour J. */
function useActeur() {
  const { referent, etab } = useEtablissement();
  return { nom: `${referent.affichage}, ${etab.sigle}`, espace: "etablissement" as const };
}


/** Code de secours à saisir à l'entrée, tiré de la session (stable). */
function codeSession(id: string) {
  const alpha = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let h = [...id].reduce((a, c) => (a * 33 + c.charCodeAt(0)) >>> 0, 5381);
  let s = "";
  for (let i = 0; i < 4; i++) {
    s += alpha[h % alpha.length];
    h = Math.floor(h / alpha.length) + 17 * (i + 1);
  }
  return `${s.slice(0, 2)} ${s.slice(2)}`;
}

function useSession() {
  const m = useMonde();
  const id = useSessionJourJ();
  const s = M.session(m, id)!;
  const d = M.demande(m, s.demandeId)!;
  return { m, s, d, t: M.tisseur(m, s.tisseurId), e: M.etablissement(m, s.etablissementId) };
}

/* -------------------------- Lien de la session -------------------------- */

// Maquette de référence : design/screens/universite__UnivLienSession.jpg
export function LienSession() {
  const { s, d, t, e } = useSession();
  const [copie, setCopie] = useState(false);
  const chemin = `/etudiant/session?s=${s.id}`;
  const lien = `https://fondation-m.vercel.app${chemin}`;
  const questions = s.questions ?? [];
  const support = s.supports?.[0];
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Avant le jour J</p>
          <h1 className="m-h1">Partagez la session avec vos étudiants</h1>
          <p className="m-sous">
            « {s.theme} », {dateLongue(s.debut)}, {s.lieu}. Les étudiants découvrent le tisseur, posent leurs questions et s&apos;inscrivent.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/etablissement/sessions/emargement" className="m-btn m-btn--accent">
            Lancer l&apos;émargement
          </Link>
        </div>
      </header>
      <div className="l-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <div className="m-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p className="m-lab">Le lien de la session</p>
            <div className="l-link">
              <span style={{ overflowWrap: "anywhere", minWidth: 0 }}>{lien.replace("https://", "")}</span>
              <button
                className="m-btn"
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(lien).catch(() => {});
                  setCopie(true);
                }}
              >
                {copie ? "Lien copié" : "Copier le lien"}
              </button>
            </div>
            <p className="m-vh" role="status">
              {copie ? "Le lien de la session est copié." : ""}
            </p>
            <div className="l-share">
              <PartagerLien texte={`Votre session avec la Fondation M, « ${s.theme} » : inscrivez-vous et venez avec vos questions.`} url={lien} canaux={["WhatsApp", "E-mail", "SMS"]} />
              <Link href="/etablissement/sessions/qr" className="m-btn">
                QR code à afficher
              </Link>
            </div>
          </div>
          <div className="m-kpis">
            <div className="m-card m-kpi2">
              <p className="m-lab">Inscrits</p>
              <p className="m-big">{s.inscrits}</p>
              <p className="m-evol">Places : {d.places}</p>
            </div>
            <div className="m-card m-kpi2">
              <p className="m-lab">Questions à l&apos;avance</p>
              <p className="m-big">{questions.length}</p>
              <p className="m-evol">Transmises au tisseur, sans nom</p>
            </div>
            <div className="m-card m-kpi2">
              <p className="m-lab">Présents émargés</p>
              <p className="m-big">{s.presents}</p>
              <p className="m-evol">{s.phase === "avis" ? "Émargement clos" : "Le jour J, avec le QR code"}</p>
            </div>
          </div>
          <div className="m-card">
            <p className="m-lab" style={{ marginBottom: 6 }}>
              Les questions des étudiants
            </p>
            {questions.length === 0 ? <p className="m-note">Aucune question pour l&apos;instant. Elles arrivent ici dès qu&apos;un étudiant s&apos;inscrit avec une question.</p> : null}
            {questions.map((q, i) => (
              <div key={`${i}-${q}`} className="l-q">
                {q}
              </div>
            ))}
          </div>
        </div>
        <div style={{ minWidth: 0 }}>
          <p className="m-lab" style={{ marginBottom: 10 }}>
            Ce que voient les étudiants
          </p>
          <div className="l-phone" aria-hidden="true">
            <div className="x" style={{ height: 760, minHeight: 0 }}>
              <div className="x-top">
                <small>{e.nom} · Fondation M</small>
                <p className="x-titre">{s.theme}</p>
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
                  <small>{t?.presentation ?? d.precisions}</small>
                </div>
                {support ? (
                  <div className="m-fichier">
                    <b>{support}</b>
                    <span style={{ fontSize: 12, color: "#5b4a73" }}>Disponible</span>
                  </div>
                ) : null}
                <span className="x-btn">Je participe</span>
              </div>
            </div>
          </div>
          <Link href={chemin} className="m-btn m-btn--petit" style={{ marginTop: 12 }}>
            Ouvrir la page étudiant
          </Link>
        </div>
      </div>
    </>
  );
}

/* ------------------------- Émargement sur place ------------------------- */

// Maquette de référence : design/screens/universite__UnivEmargement.jpg
export function EmargementSurPlace() {
  const acteur = useActeur();
  const { s, d } = useSession();
  const decider = useDecider();
  const router = useRouter();
  const [ajout, setAjout] = useState(false);
  const [nom, setNom] = useState("");
  const [numero, setNumero] = useState("");
  const [touche, setTouche] = useState(false);
  const emarges = M.emargementsDe(s);
  const aLaMain = emarges.filter((x) => x.main).length;
  const ouvert = s.phase !== "avis";
  const base = s.inscrits || d.places;
  const part = base ? Math.min(1, s.presents / base) : 0;
  return (
    <>
      <nav className="m-ariane" aria-label="Fil d'Ariane">
        <Link href="/etablissement/sessions">Sessions</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Émargement</span>
      </nav>
      <header className="m-head">
        <div>
          <p className="m-eye">Le jour J</p>
          <h1 className="m-h1">Émargement : {s.theme}</h1>
          <p className="m-sous">
            {dateLongue(s.debut)}, {s.lieu}. Les étudiants scannent le QR code ou saisissent le code à l&apos;entrée.
          </p>
        </div>
        <div className="m-btns m-actions-fixes">
          {ouvert ? (
            <>
              <button type="button" className="m-btn" onClick={() => setAjout((x) => !x)} aria-expanded={ajout} aria-controls="ajout-main">
                Ajouter un étudiant à la main
              </button>
              <button
                type="button"
                className="m-btn m-btn--accent"
                onClick={() => {
                  decider({ type: "cloreEmargement", sessionId: s.id, acteur }, `Émargement clos : ${s.presents} présents. Le même QR code ouvre maintenant l'avis.`);
                  router.push("/etablissement/sessions/qr");
                }}
              >
                Clore l&apos;émargement
              </button>
            </>
          ) : (
            <Link href="/etablissement/sessions/qr" className="m-btn m-btn--accent">
              Afficher le QR des avis
            </Link>
          )}
        </div>
      </header>
      {ajout && ouvert ? (
        <form
          id="ajout-main"
          className="m-card"
          style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}
          noValidate
          onSubmit={(ev) => {
            ev.preventDefault();
            setTouche(true);
            if (!nom.trim()) return;
            decider({ type: "emarger", sessionId: s.id, nom, numero, main: true, acteur }, `${nom.trim()} est noté présent.`);
            setNom("");
            setNumero("");
            setTouche(false);
          }}
        >
          <div className="m-champ" style={{ flex: "1 1 220px" }}>
            <label htmlFor="em-nom">Prénom et nom</label>
            <input id="em-nom" className="m-in" value={nom} onChange={(x) => setNom(x.target.value)} aria-invalid={touche && !nom.trim() ? true : undefined} aria-describedby={touche && !nom.trim() ? "em-nom-err" : undefined} />
            {touche && !nom.trim() ? (
              <p id="em-nom-err" className="m-erreur">
                Indiquez le nom de l&apos;étudiant.
              </p>
            ) : null}
          </div>
          <div className="m-champ" style={{ flex: "1 1 180px" }}>
            <label htmlFor="em-num">Numéro étudiant (facultatif)</label>
            <input id="em-num" className="m-in" value={numero} onChange={(x) => setNumero(x.target.value)} />
          </div>
          <button type="submit" className="m-btn">
            Noter présent
          </button>
        </form>
      ) : null}
      <div className="em-wrap">
        <div className="em-qr">
          <p style={{ fontWeight: 700, color: "#fffdb4" }}>{ouvert ? "À projeter à l'entrée de la salle" : "Émargement clos"}</p>
          <MotifQR graine={s.id} libelle={`QR code d'émargement de la session ${s.theme}`} />
          <p>Ou saisir le code sur la page d&apos;émargement</p>
          <p className="em-code">{codeSession(s.id)}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
          <div className="m-kpis">
            <div className="m-card em-count">
              <p className="m-lab">Présents</p>
              <b>{s.presents}</b>
              <div className="m-bar m-bar--a" aria-hidden="true">
                <span style={{ width: `${Math.round(part * 100)}%` }} />
              </div>
              <p className="m-note">
                sur {base} {s.inscrits ? "inscrits" : "places"}, soit {M.pct(part)}
              </p>
            </div>
            <div className="m-card em-count">
              <p className="m-lab">Saisis à la main</p>
              <b>{aLaMain}</b>
              <p className="m-note">Sans téléphone ou venus sans s&apos;inscrire</p>
            </div>
          </div>
          <section className="m-card em-arr" aria-labelledby="arrivees">
            <div className="m-hd">
              <p className="m-lab" id="arrivees">
                Dernières arrivées
              </p>
              <span className={`m-st ${ouvert ? "m-ok" : "m-doux"}`}>{ouvert ? "Émargement ouvert" : "Émargement clos"}</span>
            </div>
            {emarges.length === 0 ? <p className="m-note">Personne n&apos;a encore émargé. Les arrivées s&apos;affichent ici au fil du scan.</p> : null}
            {emarges.slice(0, 12).map((x, i) => (
              <div key={`${i}-${x.nom}`} className="m-ligne">
                <Visage texte={M.initiales({ prenom: x.nom.split(" ")[0], nom: x.nom.split(" ").slice(-1)[0] })} nom={x.nom} decoratif />
                <p className="m-n">
                  {x.nom}
                  <span style={{ display: "block", fontWeight: 400, fontSize: 12, color: "var(--ink2)" }}>{x.main ? "Saisi à la main" : x.numero ?? "QR code"}</span>
                </p>
                <p className="m-t">{x.filiere}</p>
                <p className="m-s m-ok">{heure(x.quand)}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </>
  );
}

/* ------------------------ Feuille de présence mobile ------------------------ */

// Maquette de référence : design/screens/universite__UnivPresence.jpg
export function FeuillePresence() {
  const acteur = useActeur();
  const { s } = useSession();
  const decider = useDecider();
  const router = useRouter();
  const liste = s.emargements ?? [];
  const [absents, setAbsents] = useState<number[]>([]);
  const [q, setQ] = useState("");
  const presents = liste.length - absents.length;
  const filtre = q.trim().toLowerCase();
  return (
    <div className="e m" style={{ flexWrap: "nowrap" }}>
      <header style={{ display: "flex", alignItems: "center", gap: 12, padding: "4px 0 16px" }}>
        <Link href="/etablissement/sessions" className="m-btn m-btn--petit" aria-label="Revenir aux sessions" style={{ minWidth: 44, minHeight: 44, justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </Link>
        <div style={{ minWidth: 0 }}>
          <p className="m-lab">{s.theme}</p>
          <h1 style={{ font: "inherit", fontWeight: 700, margin: 0 }}>
            Feuille de présence, {jourCourt(s.debut).toLowerCase()}, {heure(s.debut)}
          </h1>
        </div>
      </header>
      <main style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, minHeight: 0 }}>
        <div className="m-card" style={{ padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p className="m-lab">Présents</p>
            <p className="m-big" style={{ fontSize: 28 }} aria-live="polite">
              {presents} <span style={{ fontSize: 15, color: "var(--ink2)" }}>sur {liste.length} émargés</span>
            </p>
          </div>
          <span className="m-st m-doux">{absents.length} retiré{absents.length > 1 ? "s" : ""}</span>
        </div>
        <p className="m-aide">Chaque étudiant qui a émargé est coché. Décochez seulement ceux qui sont repartis ou ont émargé par erreur.</p>
        <label className="m-search" style={{ minWidth: 0 }}>
          <input type="search" aria-label="Chercher un étudiant" placeholder="Chercher un nom" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="m-card" style={{ padding: "4px 16px", flex: 1 }}>
          {liste.length === 0 ? <p className="m-note" style={{ padding: "12px 0" }}>Personne n&apos;a encore émargé pour cette session.</p> : null}
          {liste.map((x, i) =>
            filtre && !x.nom.toLowerCase().includes(filtre) ? null : (
              <label key={`${i}-${x.nom}`} className="m-check">
                <input type="checkbox" checked={!absents.includes(i)} onChange={(e) => setAbsents((a) => (e.target.checked ? a.filter((k) => k !== i) : [...a, i]))} />
                <span>{x.nom}</span>
                <small className="m-aide">{absents.includes(i) ? "Retiré" : "Présent"}</small>
              </label>
            ),
          )}
        </div>
        <button
          type="button"
          className="m-btn m-btn--accent"
          style={{ height: 52, justifyContent: "center", width: "100%", fontSize: 15 }}
          onClick={() => {
            decider(
              { type: "enregistrerPresence", sessionId: s.id, garder: liste.map((_, i) => i).filter((i) => !absents.includes(i)), acteur },
              `Présence enregistrée : ${presents} étudiants. Merci.`,
            );
            setAbsents([]);
            router.push("/etablissement/sessions/emargement");
          }}
        >
          Enregistrer la présence
        </button>
      </main>
    </div>
  );
}
