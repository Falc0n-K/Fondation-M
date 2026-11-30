"use client";

// Accueil du mécène (M. Amadou Diaw, persona de la note de cadrage) : savoir où est allé son soutien,
// combien de jeunes il a touchés, à quelle fréquence, de quels âges, avec quelle part de filles,
// et voir des rencontres concrètes : quelle école, quelle ville, quel tisseur, ce que les jeunes en disent.
// Tous les chiffres viennent du moteur, sur les sessions des programmes qu'il soutient.
import Link from "next/link";
import { VisageTisseur } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useMonde } from "@/lib/demo/etat";
import { dateCourte, dateLongue, MAINTENANT, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { TRANCHES_AGE, type Session } from "@/lib/demo/monde";
import { BAILLEUR_DEMO } from "./bailleur";

const fcfa = (n: number) => `${nombre(n / 1_000_000, n % 1_000_000 ? 1 : 0)} M FCFA`;
const libelleAge = (t: string) => (t === "26+" ? "26 ans et plus" : `${t.replace("-", " à ")} ans`);

export function AccueilMecene() {
  const m = useMonde();
  const b = M.bailleur(m, BAILLEUR_DEMO);
  const toutes = b.programmes.flatMap((p) => M.sessionsProgramme(m, p));
  const tenues = toutes.filter(M.sessionTenue).sort((a, c) => c.debut.localeCompare(a.debut));
  const aVenir = toutes.filter((s) => !M.sessionTenue(s) && versMs(s.debut) > versMs(MAINTENANT)).sort((a, c) => a.debut.localeCompare(c.debut));
  const profil = M.profilJeunes(tenues);
  const jeunes = M.jeunesEmarges(tenues);
  const etabs = new Set(tenues.map((s) => s.etablissementId));
  const objectif = b.programmes.reduce((x, p) => x + p.objectifSessions, 0);
  const engage = b.programmes.reduce((x, p) => x + p.engage, 0);
  const utilise = b.programmes.reduce((x, p) => x + p.utilise, 0);
  const salut = b.type === "individuel" ? `Monsieur ${b.contact.nom}` : b.contact.prenom;
  const maxAge = Math.max(1, ...TRANCHES_AGE.map((t) => profil.ages[t]));

  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour {salut}, voici les portes que votre soutien a ouvertes</h1>
          <p className="m-sous">
            Chaque chiffre vient des feuilles d&apos;émargement et des avis anonymes des jeunes, à l&apos;instant. Aucun nom de jeune n&apos;apparaît ici.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/rapports" className="m-btn">
            Lire les rapports
          </Link>
          <Link href="/bailleur/demandes/nouvelle?sujet=visite" className="m-btn m-btn--accent">
            <Icon name="agenda" size={16} />
            Prévenir la Fondation de ma visite
          </Link>
        </div>
      </header>

      <div className="m-kpis">
        <Link href="#terrain" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Jeunes rencontrés grâce à vous</p>
          <p className="m-big">{nombre(jeunes)}</p>
          <p className="m-evol">Dans {etabs.size} établissement{etabs.size > 1 ? "s" : ""}</p>
        </Link>
        <Link href="/bailleur/programmes" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Rencontres soutenues</p>
          <p className="m-big">
            {tenues.length}
            <small> sur {objectif}</small>
          </p>
          <p className="m-evol">
            Environ {nombre(M.frequenceMensuelle(tenues), 1)} par mois
          </p>
        </Link>
        <Link href="#profil" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Filles et jeunes femmes</p>
          <p className="m-big">{M.pct(profil.partFemmes)}</p>
          <p className="m-evol">
            {nombre(profil.femmes)} sur {nombre(profil.total)} jeunes
          </p>
        </Link>
        <Link href="#soutien" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Soutien utilisé</p>
          <p className="m-big">{M.pct(engage ? utilise / engage : 0)}</p>
          <p className="m-evol">
            {fcfa(utilise)} sur {fcfa(engage)}
          </p>
        </Link>
      </div>

      <section className="m-card" id="terrain" aria-labelledby="terrain-titre">
        <div className="m-hd">
          <h2 className="m-lab" id="terrain-titre">
            Sur le terrain, rencontre après rencontre
          </h2>
          <Link href="/bailleur/programmes" className="m-btn m-btn--petit">
            Voir mes programmes
          </Link>
        </div>
        <div className="mc-fiches">
          {tenues.slice(0, 4).map((s) => (
            <FicheTerrain key={s.id} s={s} />
          ))}
        </div>
      </section>

      <div className="m-grid" style={{ alignItems: "stretch" }}>
        <section className="m-card" id="profil" style={{ flex: "1 1 360px" }} aria-labelledby="profil-titre">
          <h2 className="m-lab" id="profil-titre" style={{ marginBottom: 14 }}>
            Qui sont les jeunes rencontrés
          </h2>
          <p className="mc-sous">Filles et garçons</p>
          <div className="mc-parite" role="img" aria-label={`${M.pct(profil.partFemmes)} de filles et de jeunes femmes`}>
            <span style={{ width: `${Math.round(profil.partFemmes * 100)}%` }} />
          </div>
          <p className="mc-legende">
            <span>
              <i className="mc-f" /> Filles et jeunes femmes {M.pct(profil.partFemmes)}
            </span>
            <span>
              <i className="mc-g" /> Garçons et jeunes hommes {M.pct(1 - profil.partFemmes)}
            </span>
          </p>
          <p className="mc-sous" style={{ marginTop: 18 }}>
            Tranches d&apos;âge
          </p>
          <ul className="mc-ages">
            {TRANCHES_AGE.filter((t) => profil.ages[t]).map((t) => (
              <li key={t}>
                <span>{libelleAge(t)}</span>
                <span className="mc-barre">
                  <i style={{ width: `${Math.round((profil.ages[t] / maxAge) * 100)}%` }} />
                </span>
                <b>{nombre(profil.ages[t])}</b>
              </li>
            ))}
          </ul>
          <p className="m-note" style={{ marginTop: 12 }}>
            Comptés sur les feuilles de présence, sans aucun nom. Pour les élèves mineurs, l&apos;école reste l&apos;intermédiaire.
          </p>
        </section>

        <section className="m-card" id="soutien" style={{ flex: "1 1 360px" }} aria-labelledby="soutien-titre">
          <h2 className="m-lab" id="soutien-titre" style={{ marginBottom: 6 }}>
            Où va votre soutien
          </h2>
          {b.programmes.map((p) => {
            const st = M.statsProgramme(m, p);
            const lieux = (p.etablissements ?? []).map((id) => M.etablissement(m, id).nom).join(", ");
            return (
              <Link key={p.id} href={`/bailleur/programmes?p=${p.id}`} className="mc-prog carte-lien">
                <b>{p.nom}</b>
                <small>{lieux || "Tous les établissements du programme"}</small>
                <span className="m-bar m-bar--a" aria-hidden="true">
                  <span style={{ width: `${Math.round((p.utilise / p.engage) * 100)}%` }} />
                </span>
                <small>
                  {fcfa(p.utilise)} utilisés sur {fcfa(p.engage)} · {st.tenues} rencontres sur {p.objectifSessions} · {nombre(st.jeunes)} jeunes
                </small>
              </Link>
            );
          })}
        </section>
      </div>

      <section className="m-card" aria-labelledby="visites-titre">
        <h2 className="m-lab" id="visites-titre" style={{ marginBottom: 8 }}>
          Passer saluer les jeunes
        </h2>
        <p className="m-note" style={{ marginBottom: 10 }}>
          Les jeunes se souviennent de ceux qui prennent le temps de venir. Voici les prochaines rencontres que vous soutenez.
        </p>
        {aVenir.length ? (
          aVenir.slice(0, 3).map((s) => {
            const t = M.tisseur(m, s.tisseurId);
            const e = M.etablissement(m, s.etablissementId);
            return (
              <div key={s.id} className="m-ligne carte-cliquable">
                {t ? <VisageTisseur t={t} decoratif /> : null}
                <p className="m-n mc-visite">
                  {s.theme}
                  <span>
                    {e.nom}, {e.ville}
                    {t ? ` · avec ${M.nomComplet(t)}` : ""}
                  </span>
                </p>
                <p className="m-t">{dateLongue(s.debut)}</p>
                <Link href={`/bailleur/demandes/nouvelle?sujet=visite&session=${s.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Prévenir de ma visite le ${dateCourte(s.debut)}`}>
                  Je viendrai
                </Link>
              </div>
            );
          })
        ) : (
          <p className="m-note">Aucune rencontre n&apos;est encore planifiée sur vos programmes. La Fondation vous prévient dès qu&apos;une date est fixée.</p>
        )}
      </section>
    </>
  );
}

/** Fiche de terrain : l'établissement, la ville, le tisseur, les jeunes et ce qu'ils retiennent. */
function FicheTerrain({ s }: { s: Session }) {
  const m = useMonde();
  const t = M.tisseur(m, s.tisseurId);
  const e = M.etablissement(m, s.etablissementId);
  const phrase = m.phrases.find((p) => p.sessionId === s.id);
  const avis = M.avisRecus([s]);
  return (
    <article className="mc-fiche">
      <div className="mc-fiche-tete">
        {t ? <VisageTisseur t={t} taille="l" decoratif /> : null}
        <div>
          <b>{e.nom}</b>
          <small>
            {e.ville}, {dateCourte(s.debut, false)}
          </small>
        </div>
      </div>
      <p className="mc-theme">« {s.theme} »</p>
      <p className="mc-qui">{t ? `${M.nomComplet(t)}, ${t.metier}` : "Tisseur de destins"}</p>
      <ul className="mc-chiffres">
        <li>
          <b>{s.presents}</b> jeunes
        </li>
        {s.profil ? (
          <li>
            <b>{s.profil.femmes}</b> filles
          </li>
        ) : null}
        {avis >= M.SEUIL_AVIS ? (
          <li>
            <b>{M.note1(M.noteMoyenne([s]))}</b> sur 5
          </li>
        ) : null}
      </ul>
      {phrase && !s.mineurs ? <blockquote className="mc-parole">« {phrase.texte} »</blockquote> : null}
    </article>
  );
}
