import type { Metadata } from "next";
import { BoutonImprimer } from "@/components/liens-utiles";
import Link from "next/link";

export const metadata: Metadata = { title: "Sessions et convocations" };

// Maquette de référence : design/screens/ecole__EcoleRendezVous.jpg
export default async function EcoleRendezVous() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Préparer la rencontre</p>
          <h1 className="m-h1">Vos sessions à venir</h1>
          <p className="m-sous">
            Rappel J-2 : transmettez la convocation à vos élèves. Ils arrivent avec deux questions prêtes.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/ecole/demander" className="m-btn m-btn--accent m-btn--petit">
            Demander une session
          </Link>
        </div>
      </header>
      <div className="rv-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="m-info" style={{ background: "#fbe9e1" }}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0" />
            </svg>
            <div>
              <b>Rappel J-2 : session avec Baïla Diallo, jeudi 3 décembre</b>
              <p>La convocation est prête. Envoyez-la aux 32 élèves de la 1re S2.</p>
            </div>
          </div>
          <div className="rv-it" aria-current="true">
            <img
              src="/images/intervenants/baila.jpg"
              alt="Baïla Diallo"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center 20%",
                flex: "none",
              }}
            />
            <div>
              <b>Le droit, un métier pour qui&nbsp;?</b>
              <small>Jeudi 3 décembre, 10 h · 1re S2, 32 élèves · salle polyvalente</small>
            </div>
            <div className="m-btns">
              <span className="x-chip x-chip--ok">Confirmé</span>
              <Link href="/ecole/sessions/annuler" className="m-btn m-btn--petit">
                Annuler ou reprogrammer
              </Link>
            </div>
          </div>
          <div className="rv-it">
            <img
              src="/images/intervenants/rokhaya.jpg"
              alt="Rokhaya Gueye"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center 20%",
                flex: "none",
              }}
            />
            <div>
              <b>Réussir son premier entretien</b>
              <small>Vendredi 4 décembre, 11 h · Terminale G, 24 élèves</small>
            </div>
            <div className="m-btns">
              <span className="x-chip x-chip--ok">Confirmé</span>
              <Link href="/ecole/sessions/annuler" className="m-btn m-btn--petit">
                Annuler ou reprogrammer
              </Link>
            </div>
          </div>
          <div className="rv-it">
            <img
              src="/images/intervenants/ibrahima.jpg"
              alt="Ibrahima Ndoye"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center 20%",
                flex: "none",
              }}
            />
            <div>
              <b>Coder, créer, entreprendre</b>
              <small>Mercredi 9 décembre, 16 h · visio · groupe numérique, 14 élèves</small>
            </div>
            <div className="m-btns">
              <span className="x-chip x-chip--a">Intervenant à trouver</span>
            </div>
          </div>
          <div className="rv-it">
            <img
              src="/images/intervenants/mame.jpg"
              alt="Mame Diarra Fall"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center 20%",
                flex: "none",
              }}
            />
            <div>
              <b>Les métiers de la naissance</b>
              <small>Mardi 8 décembre, 10 h · Terminale S1, 30 élèves</small>
            </div>
            <div className="m-btns">
              <span className="x-chip">En validation à la Fondation</span>
            </div>
          </div>
        </div>
        <aside className="x-aside">
          <p className="m-lab">La convocation envoyée aux élèves</p>
          <div className="rv-conv">
            <div className="rv-conv-h">
              <small>Convocation · Lycée Les Manguiers</small>
              <b>Jeudi 3 décembre, 10 h, salle polyvalente</b>
            </div>
            <div className="rv-conv-b">
              <div className="x-who">
                <img
                  src="/images/intervenants/baila.jpg"
                  alt="Baïla Diallo"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    objectPosition: "center 20%",
                    flex: "none",
                  }}
                />
                <span>
                  <b>Baïla Diallo</b>
                  <small>Juriste en droit social</small>
                </span>
              </div>
              <p>Prépare deux questions pour cette rencontre :</p>
              <div className="rv-q">
                1. Qu'est-ce qui t'attire, ou t'inquiète, dans les métiers du droit ?
              </div>
              <div className="rv-q">2. Quelle question n'as-tu jamais osé poser sur ton orientation&nbsp;?</div>
              <p className="m-note">Lien de la rencontre : fondation-m.sn/r/lycee-droit-3dec</p>
            </div>
          </div>
          <div className="m-btns">
            <Link href="/ecole/sessions" className="m-btn m-btn--accent">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
              </svg>
              Télécharger la convocation
            </Link>
            <BoutonImprimer>Imprimer pour la classe</BoutonImprimer>
          </div>
          <p className="m-note">
            La convocation est remise aux élèves par l'école. Le jour J, vous faites l'émargement sur la feuille de
            présence : les élèves mineurs ne scannent pas de QR code pour signer.
          </p>
        </aside>
      </div>
    </>
  );
}
