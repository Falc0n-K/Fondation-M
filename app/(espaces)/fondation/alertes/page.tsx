import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : alertes de supervision" };

// Maquette de référence : design/screens/fondation__Alertes.jpg
export default async function Alertes() {
  const d = await getEcran("Alertes");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Veiller sur chaque rencontre</p>
          <h1 className="m-h1">Ce qui demande votre attention</h1>
          <p className="m-sous">
            Annulations tardives, absences et créneaux sans intervenant. Chaque alerte propose une action.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/agenda" className="m-btn">
            Voir l'agenda
          </Link>
        </div>
      </header>
      <div className="m-kpis">
        {d.cards.map((x, i) => (
          <div key={i} className="m-card m-kpi2">
            <p className="m-lab">{x.lab}</p>
            <p className="m-big" style={x.styleP}>
              {x.big}
            </p>
            <p className="m-evol">{x.evol}</p>
          </div>
        ))}
      </div>
      <div className="m-pills">
        {d.boutons.map((x, i) => (
          <button key={i} aria-pressed={x.presse}>
            {x.bouton}
          </button>
        ))}
      </div>
      <div className="al-it ">
        <span className="al-ic">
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
            <path d="M12 3l10 18H2z" />
            <path d="M12 10v5M12 18v.01" />
          </svg>
        </span>
        <div>
          <p>
            <b>Annulation tardive</b> : Mame Diarra Fall annule la rencontre « Métiers de la santé » du
            vendredi 4 décembre à l'UGB. Motif : urgence à la maternité.
          </p>
          <small>Il y a 35 min · 150 étudiants inscrits · 29 h avant la session</small>
        </div>
        <div className="m-btns">
          <Link href="/fondation/demandes/proposer" className="m-btn m-btn--accent m-btn--petit">
            Réaffecter
          </Link>
          <Link href="/fondation/notifications" className="m-btn m-btn--petit">
            Prévenir l'université
          </Link>
        </div>
      </div>
      <div className="al-it lv-m">
        <span className="al-ic">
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
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        </span>
        <div>
          <p>
            <b>Créneau orphelin</b> : la session du Lycée [exemple] du mardi 8 décembre, 10 h, « Métiers du
            numérique ». L'intervenant s'est retiré.
          </p>
          <small>Depuis 2 jours · 24 élèves assignés</small>
        </div>
        <div className="m-btns">
          <Link href="/fondation/demandes/proposer" className="m-btn m-btn--accent m-btn--petit">
            Réaffecter
          </Link>
          <Link href="/fondation/notifications" className="m-btn m-btn--petit">
            Relancer Ibrahima Ndoye
          </Link>
        </div>
      </div>
      <div className="al-it lv-l">
        <span className="al-ic">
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
            <circle cx="9" cy="9" r="3" />
            <circle cx="17" cy="9" r="2.5" />
            <path d="M3 20c.6-3 3-5 6-5s5.4 2 6 5M15 15.5c2.6 0 4.6 1.6 5.2 4.5" />
          </svg>
        </span>
        <div>
          <p>
            <b>Absence</b> : Ousmane Sy n'a pas émargé à la session « Atelier CV » de l'UASZ, lundi 30
            novembre.
          </p>
          <small>Session tenue par le référent · à vérifier avec l'intervenant</small>
        </div>
        <div className="m-btns">
          <Link href="/fondation/notifications" className="m-btn m-btn--plein m-btn--petit">
            Relancer
          </Link>
          <Link href="/fondation/alertes" className="m-btn m-btn--petit">
            Clore
          </Link>
        </div>
      </div>
      <div className="al-it lv-l">
        <span className="al-ic">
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
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
            <path d="M17 11h5M19.5 8.5v5" />
          </svg>
        </span>
        <div>
          <p>
            <b>Élèves absents</b> : 6 élèves assignés n'ont pas émargé à la session de Rokhaya Gueye, Lycée
            [exemple].
          </p>
          <small>Hier · l'école est prévenue</small>
        </div>
        <div className="m-btns">
          <Link href="/ecole/suivi" className="m-btn m-btn--petit">
            Voir le suivi
          </Link>
        </div>
      </div>
    </>
  );
}
