import type { Metadata } from "next";
import Link from "next/link";
import { getIntervenants, getTableauEcole, getUtilisateurCourant } from "@/lib/data";

export const metadata: Metadata = { title: "Accueil de l'école" };

const portrait: React.CSSProperties = { objectFit: "cover", objectPosition: "center 20%", flex: "none" };

// Maquette de référence : design/screens/ecole__EcoleAccueil.jpg
export default async function AccueilEcole() {
  const [moi, t, tisseurs] = await Promise.all([
    getUtilisateurCourant("ecole"),
    getTableauEcole(),
    getIntervenants(),
  ]);
  const parId = new Map(tisseurs.map((i) => [i.id, i]));
  const tisseur = parId.get(t.tisseurDuMois.intervenantId);

  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour Madame {moi.nom}, merci d&apos;ouvrir des portes à vos élèves</h1>
          <p className="m-sous">
            {t.etablissement}. Ce mois-ci, {t.elevesCeMois} de vos élèves ont rencontré un professionnel.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/ecole/eleves" className="m-btn">
            Enregistrer des élèves
          </Link>
          <Link href="/ecole/reserver" className="m-btn m-btn--accent m-btn--petit">
            Réserver un rendez-vous
          </Link>
        </div>
      </header>

      <div className="ea-top">
        {tisseur ? (
          <div className="ea-spot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={tisseur.photo} alt={`${tisseur.prenom} ${tisseur.nom}`} />
            <div>
              <small>Le tisseur du mois</small>
              <h2>{t.tisseurDuMois.titre}</h2>
              <blockquote>« {t.tisseurDuMois.citation} »</blockquote>
              <div className="row">
                <span>
                  <b>{t.tisseurDuMois.rencontres}</b>rencontres chez vous
                </span>
                <span>
                  <b>{t.tisseurDuMois.eleves}</b>élèves
                </span>
                <span>
                  <b>{t.tisseurDuMois.note}</b>sur 5
                </span>
              </div>
              <Link href="/ecole/reserver" className="m-btn" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
                Réserver une rencontre avec elle
              </Link>
            </div>
          </div>
        ) : null}

        <div className="ea-feed">
          <div className="m-hd">
            <p className="m-lab">Ce qui se passe en ce moment</p>
            <Link href="/ecole/notifications" className="m-btn m-btn--petit">
              Tout voir
            </Link>
          </div>
          {t.activite.map((a) => {
            const qui = a.intervenantId ? parId.get(a.intervenantId) : undefined;
            return (
              <div className="ea-f" key={a.auteur + a.quand}>
                {qui ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qui.photo}
                    alt={a.auteur}
                    width={40}
                    height={40}
                    style={{ ...portrait, width: 40, height: 40, borderRadius: "50%" }}
                  />
                ) : (
                  <span className="ea-ini">{a.initiales}</span>
                )}
                <p>
                  <b>{a.auteur}</b> {a.texte}
                  <small>{a.quand}</small>
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="ea-faces">
        <div className="m-hd">
          <p className="m-lab">Les tisseurs de destin près de votre école</p>
          <Link href="/ecole/reserver" className="m-btn m-btn--petit">
            Voir tous les profils
          </Link>
        </div>
        <div className="ea-row">
          {tisseurs.map((i) => (
            <Link href="/ecole/reserver" className="ea-p" key={i.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.photo} alt={`${i.prenom} ${i.nom}`} width={78} height={78} style={portrait} />
              <b>{i.nomCourt}</b>
              <span>{i.metier}</span>
              <i>{i.disponibilite}</i>
            </Link>
          ))}
        </div>
      </div>

      <div className="ea-k">
        {t.chiffres.map((c) => (
          <div key={c.libelle}>
            <b>{c.valeur}</b>
            <span>{c.libelle}</span>
          </div>
        ))}
      </div>
    </>
  );
}
