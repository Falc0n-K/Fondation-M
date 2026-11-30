"use client";

// Accueil d'un établissement (Université ou École) : un seul moteur, deux tons.
// Spotlight du tisseur du mois, fil d'activité avec visages, prochaines rencontres,
// contact nommé à la Fondation et chiffres calculés, avec la parole des jeunes.
import Link from "next/link";
import Image from "next/image";
import { ContactFondation, DerriereCeChiffre, StatutDemande, Visage, VisageTisseur } from "@/components/demo";
import { useMonde } from "@/lib/demo/etat";
import { dateCourte, jourCourt, heure, quand, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { Vide } from "@/components/etats";
import { useEtablissement } from "@/lib/demo/etablissement";

const base = "/etablissement";
const lienDemander = "/etablissement/demandes/nouvelle";

// Maquettes de référence : design/screens/universite__UnivAccueil.jpg et ecole__EcoleAccueil.jpg
export function AccueilEtablissement() {
  const m = useMonde();
  const courant = useEtablissement();
  const etablissementId = courant.id;
  const libelleJeunes = courant.jeunes;
  const titre = `Bonjour ${M.salutation(courant.referent)}, merci d'ouvrir des portes à vos ${libelleJeunes}`;
  const e = M.etablissement(m, etablissementId);
  const ref = M.referentDe(m, etablissementId);
  const st = M.statsEtablissement(m, etablissementId);
  const tenues = M.sessionsTenues(m, { etablissementId });
  const ceMois = tenues.filter((s) => s.debut.startsWith("2026-11"));
  const trimestre = M.sessionsDuTrimestre(m).filter((s) => s.etablissementId === etablissementId);

  // Tisseur du mois : celui qui a rencontré le plus de jeunes chez vous ce trimestre.
  const parTisseur = new Map<string, number>();
  for (const s of tenues) if (s.tisseurId) parTisseur.set(s.tisseurId, (parTisseur.get(s.tisseurId) ?? 0) + s.presents);
  const [idDuMois] = [...parTisseur.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];
  const duMois = M.tisseur(m, idDuMois);
  const chezVous = tenues.filter((s) => s.tisseurId === idDuMois);
  const phrase = m.phrases.find((p) => chezVous.some((s) => s.id === p.sessionId));

  const aVenir = M.sessionsAVenir(m, { etablissementId }).slice(0, 3);
  const enCours = m.demandes
    .filter((d) => d.etablissementId === etablissementId && ["envoyee", "en_recherche", "proposee", "a_confirmer"].includes(d.statut))
    .sort((a, b) => versMs(a.date) - versMs(b.date));

  const fil = M.notificationsDe(m, "etablissement", etablissementId).slice(0, 5).map((n) => {
    const morceaux = M.notificationAvecGras(n);
    const nomGras = morceaux[1] ?? "";
    const t = m.tisseurs.find((x) => nomGras.includes(M.nomComplet(x)));
    const p = m.equipe.find((x) => nomGras.includes(x.prenom));
    return { n, morceaux, t, p };
  });

  const proches = M.tisseursValides(m)
    .map((t) => ({ t, d: M.distanceKm(e, t) }))
    .sort((a, b) => a.d - b.d);

  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">{titre}</h1>
          <p className="m-sous">
            {e.nom}, {e.ville}.{" "}
            {ceMois.length
              ? `Ce mois-ci, ${M.jeunesEmarges(ceMois)} de vos ${libelleJeunes} ont rencontré un professionnel.`
              : `Votre première rencontre se prépare.`}
          </p>
        </div>
        <div className="m-btns">
          <Link href={lienDemander} className="m-btn m-btn--accent">
            Demander une session
          </Link>
        </div>
      </header>

      <div className="ea-top">
        {duMois ? (
          <div className="ea-spot">
            {duMois.photo ? <Image src={duMois.photo} alt={M.nomComplet(duMois)} width={260} height={330} sizes="(max-width: 700px) 100vw, 260px" /> : null}
            <div>
              <small>Le tisseur du mois</small>
              <h2>
                {M.nomComplet(duMois)}, {duMois.metierLong.charAt(0).toLowerCase() + duMois.metierLong.slice(1)}
              </h2>
              <blockquote>« {phrase?.texte ?? duMois.presentation} »</blockquote>
              <p style={{ fontSize: 12, color: "#ddd4e8" }}>Un jeune de chez vous, après sa venue</p>
              <div className="row">
                <span>
                  <b>{chezVous.length}</b>
                  {chezVous.length > 1 ? "rencontres" : "rencontre"} chez vous
                </span>
                <span>
                  <b>{M.jeunesEmarges(chezVous)}</b>
                  {libelleJeunes}
                </span>
                <span>
                  <b>{M.note1(M.noteMoyenne(chezVous))}</b>sur 5
                </span>
              </div>
              <Link href={`${lienDemander}?tisseur=${duMois.id}`} className="m-btn" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
                Demander une rencontre avec {duMois.civilite === "Madame" ? "elle" : "lui"}
              </Link>
            </div>
          </div>
        ) : null}

        <div className="ea-feed">
          <div className="m-hd">
            <p className="m-lab">Ce qui se passe en ce moment</p>
            <Link href={`${base}/notifications`} className="m-btn m-btn--petit">
              Tout voir
            </Link>
          </div>
          {fil.length === 0 ? (
            <Vide titre="Rien de neuf pour l'instant" texte="Les nouvelles de vos demandes et de vos sessions s'afficheront ici dès qu'il y en aura." />
          ) : null}
          {fil.map(({ n, morceaux, t, p }) => (
            <div className="ea-f" key={n.id}>
              {t ? (
                <VisageTisseur t={t} decoratif />
              ) : p ? (
                <Visage texte={M.initiales(p)} nom={M.nomComplet(p)} teinte={p.teinte} decoratif />
              ) : (
                <span className="ea-ini" aria-hidden="true">FM</span>
              )}
              <p>
                {morceaux.map((x, i) => (i % 2 ? <b key={i}>{x}</b> : <span key={i}>{x}</span>))}
                <small>{quand(n.quand)}</small>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="m-grid" style={{ alignItems: "stretch" }}>
        <section className="m-card" style={{ flex: "2 1 420px", display: "flex", flexDirection: "column", gap: 4 }}>
          <div className="m-hd">
            <p className="m-lab">Vos prochaines rencontres</p>
            <Link href={`${base}/sessions`} className="m-btn m-btn--petit">
              Toutes les sessions
            </Link>
          </div>
          {aVenir.length === 0 && enCours.length === 0 ? (
            <div className="m-vide">
              <b>Aucune rencontre prévue pour l&apos;instant</b>
              <p>Dites-nous ce dont vos {libelleJeunes} ont besoin, la Fondation s&apos;occupe du reste.</p>
            </div>
          ) : null}
          {aVenir.map((s) => {
            const t = M.tisseur(m, s.tisseurId);
            return (
              <div className="m-ligne" key={s.id}>
                {t ? <VisageTisseur t={t} decoratif /> : <span className="m-av" aria-hidden="true">?</span>}
                <p className="m-n" style={{ flex: "2 1 0" }}>
                  {s.theme}
                  <span className="m-sub" style={{ display: "block", fontWeight: 400 }}>
                    {t ? `Avec ${M.nomComplet(t)}` : "La Fondation trouve un tisseur"} · {s.public}
                  </span>
                </p>
                <p className="m-t">
                  {jourCourt(s.debut)}, {heure(s.debut)}
                </p>
                <p style={{ flex: "0 0 140px" }}>
                  <StatutDemande code={M.demande(m, s.demandeId)!.statut} />
                </p>
              </div>
            );
          })}
          {enCours.map((d) => (
            <div className="m-ligne" key={d.id}>
              <span className="m-av m-av--j" aria-hidden="true">
                {d.id.slice(-2)}
              </span>
              <p className="m-n" style={{ flex: "2 1 0" }}>
                {d.theme}
                <span className="m-sub" style={{ display: "block", fontWeight: 400 }}>
                  Demande {d.id} · {d.places} places
                </span>
              </p>
              <p className="m-t">{dateCourte(d.date)}</p>
              <p style={{ flex: "0 0 140px" }}>
                <StatutDemande code={d.statut} />
              </p>
              <Link href={`/etablissement/demandes/${d.id}`} className="m-btn m-btn--petit" aria-label={`Suivre la demande ${d.id}`}>
                {d.statut === "a_confirmer" ? "Confirmer" : "Suivre"}
              </Link>
            </div>
          ))}
        </section>
        <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 16 }}>
          <ContactFondation de={`${ref.affichage}, ${e.sigle}`} auteurId={e.id} />
          <DerriereCeChiffre etablissementId={etablissementId} index={2} />
        </div>
      </div>

      <div className="ea-faces">
        <div className="m-hd">
          <p className="m-lab">Les tisseurs de destin près de chez vous</p>
          <Link href={lienDemander} className="m-btn m-btn--petit">
            Voir tous les profils
          </Link>
        </div>
        {proches.length === 0 ? (
          <Vide titre="Les premiers tisseurs arrivent bientôt" texte="La Fondation valide de nouveaux profils chaque semaine. Vous pouvez déjà décrire votre besoin : elle trouvera la bonne personne." action={{ libelle: "Décrire mon besoin", href: lienDemander }} />
        ) : null}
        <div className="ea-row">
          {proches.map(({ t, d }) => (
            <Link href={`${lienDemander}?tisseur=${t.id}`} className="ea-p" key={t.id}>
              {t.photo ? <Image src={t.photo} alt="" width={78} height={78} sizes="78px" /> : null}
              <b>{M.nomComplet(t)}</b>
              <span>{t.metier}</span>
              <i>{d < 15 ? "Tout près" : `${d} km`}</i>
            </Link>
          ))}
        </div>
      </div>

      <div className="ea-k">
        <Link href="/etablissement/evaluations" className="carte-lien">
          <b>{st.jeunes}</b>
          <span>{libelleJeunes} émargés depuis la rentrée</span>
        </Link>
        <Link href="/etablissement/demandes" className="carte-lien">
          <b>{trimestre.length}</b>
          <span>sessions ce trimestre</span>
        </Link>
        <Link href="/etablissement/evaluations" className="carte-lien">
          <b>{M.pct(st.presence)}</b>
          <span>de présence réelle</span>
        </Link>
        <Link href="/etablissement/evaluations" className="carte-lien">
          <b>{M.note1(st.note)}</b>
          <span>sur 5, la note de vos {libelleJeunes}</span>
        </Link>
      </div>
    </>
  );
}
