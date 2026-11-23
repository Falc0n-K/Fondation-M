import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "École : demander une session" };

// Maquette de référence : design/screens/ecole__EcoleReserver.jpg
export default async function EcoleReserver() {
  const d = await getEcran("EcoleReserver");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Ouvrir une porte</p>
          <h1 className="m-h1">Trouver le bon tisseur pour vos élèves</h1>
          <p className="m-sous">
            Cherchez par métier, secteur ou format, puis choisissez le tisseur et le créneau qui vous
            conviennent. La Fondation valide chaque demande avant de vous mettre en relation.
          </p>
        </div>
      </header>
      <div className="rs-f">
        <div className="m-champ">
          <label>Métier</label>
          <input className="m-in" type="text" defaultValue="Juriste, sage-femme, développeur…" />
        </div>
        <div className="m-champ">
          <label>Secteur</label>
          <select className="m-in">
            <option>Tous les secteurs</option>
            <option>Santé</option>
            <option>Juridique</option>
            <option>Numérique</option>
            <option>Insertion</option>
            <option>Arts et culture</option>
          </select>
        </div>
        <div className="m-champ">
          <label>Format</label>
          <select className="m-in">
            <option>Présentiel ou visio</option>
            <option>Présentiel</option>
            <option>Visio</option>
          </select>
        </div>
        <div className="m-champ">
          <label>Période</label>
          <select className="m-in">
            <option>Les 3 prochaines semaines</option>
            <option>Ce mois-ci</option>
            <option>Le trimestre</option>
          </select>
        </div>
      </div>
      <p className="m-note">
        12 tisseurs disponibles. Les créneaux affichés sont ceux que les intervenants ont ouverts.
      </p>
      <div className="rs-list">
        <div className="rs-c">
          <img
            src="/images/intervenants/mame.jpg"
            alt="Mame Diarra Fall"
            style={{
              width: "84px",
              height: "84px",
              borderRadius: "16px",
              objectFit: "cover",
              objectPosition: "center 20%",
              flex: "none",
            }}
          />
          <div>
            <b>Mame Diarra Fall</b>
            <small>Sage-femme, Rao</small>
            <small>Santé · présentiel ou visio</small>
            <div className="rs-slots">
              {d.liens.map((x, i) => (
                <Link key={i} href="/ecole/demander/eleves" className="">
                  {x.lien}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="rs-c" aria-current="true">
          <img
            src="/images/intervenants/baila.jpg"
            alt="Baïla Diallo"
            style={{
              width: "84px",
              height: "84px",
              borderRadius: "16px",
              objectFit: "cover",
              objectPosition: "center 20%",
              flex: "none",
            }}
          />
          <div>
            <b>Baïla Diallo</b>
            <small>Juriste en droit social, Saint-Louis</small>
            <small>Juridique · présentiel</small>
            <div className="rs-slots">
              <Link href="/ecole/demander/eleves" className="on">
                Jeu 3 déc. 10 h
              </Link>
              <Link href="/ecole/demander/eleves" className="">
                Sam 5 déc. 9 h
              </Link>
            </div>
          </div>
        </div>
        <div className="rs-c">
          <img
            src="/images/intervenants/ibrahima.jpg"
            alt="Ibrahima Ndoye"
            style={{
              width: "84px",
              height: "84px",
              borderRadius: "16px",
              objectFit: "cover",
              objectPosition: "center 20%",
              flex: "none",
            }}
          />
          <div>
            <b>Ibrahima Ndoye</b>
            <small>Développeur, fondateur de jeune pousse</small>
            <small>Numérique · visio</small>
            <div className="rs-slots">
              {d.liens2.map((x, i) => (
                <Link key={i} href="/ecole/demander/eleves" className="">
                  {x.lien}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="rs-c">
          <img
            src="/images/intervenants/rokhaya.jpg"
            alt="Rokhaya Gueye"
            style={{
              width: "84px",
              height: "84px",
              borderRadius: "16px",
              objectFit: "cover",
              objectPosition: "center 20%",
              flex: "none",
            }}
          />
          <div>
            <b>Rokhaya Gueye</b>
            <small>Directrice des ressources humaines</small>
            <small>Insertion · présentiel</small>
            <div className="rs-slots">
              <Link href="/ecole/demander/eleves" className="">
                Ven 4 déc. 11 h
              </Link>
              <Link href="/ecole/demander/eleves" className="">
                Ven 11 déc. 11 h
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
