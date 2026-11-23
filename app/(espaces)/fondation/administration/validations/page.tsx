import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : administration, validations" };

// Maquette de référence : design/screens/fondation__AdminValidations.jpg
export default async function AdminValidations() {
  const d = await getEcran("AdminValidations");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les coulisses de la plateforme</p>
          <h1 className="m-h1">Administration</h1>
          <p className="m-sous">Chaque établissement et chaque intervenant est vérifié avant d'être actif.</p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/etablissements/inviter" className="m-btn m-btn--accent m-btn--petit">
            Inviter un établissement
          </Link>
        </div>
      </header>
      <div className="m-tabs" role="tablist">
        <Link href="/fondation/administration" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Utilisateurs
          </button>
        </Link>
        <Link href="/fondation/administration/validations" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="true">
            Validations <i>4</i>
          </button>
        </Link>
        <Link href="/fondation/administration/parametres" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Paramètres
          </button>
        </Link>
        <Link href="/fondation/administration/parametres" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Journal d'activité
          </button>
        </Link>
      </div>
      <div className="m-pills">
        {d.boutons.map((x, i) => (
          <button key={i} aria-pressed={x.presse}>
            {x.bouton}
          </button>
        ))}
      </div>
      <div className="v-it">
        <span className="v-ic">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5" />
          </svg>
        </span>
        <div className="x-who">
          <span>
            <b>Lycée [exemple], Dakar</b>
            <small>Mme Lemare, référente orientation · profil complété hier</small>
          </span>
        </div>
        <div className="v-chk">
          {d.oks.map((x, i) => (
            <span key={i} className={x.classe}>
              {x.ok}
            </span>
          ))}
        </div>
        <div className="m-btns">
          <Link href="/activer/ecole/profil" className="m-btn m-btn--petit">
            Voir le profil
          </Link>
          <Link href="/fondation/administration/validations" className="m-btn m-btn--accent m-btn--petit">
            Valider l'établissement
          </Link>
        </div>
      </div>
      <div className="v-it">
        <img
          src="/images/intervenants/khady.jpg"
          alt="Khady Ba"
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            objectFit: "cover",
            objectPosition: "center 20%",
            flex: "none",
          }}
        />
        <div className="x-who">
          <span>
            <b>Khady Ba</b>
            <small>Pharmacienne d'officine · candidature · secteur santé</small>
          </span>
        </div>
        <div className="v-chk">
          {d.oks2.map((x, i) => (
            <span key={i} className={x.classe}>
              {x.ok}
            </span>
          ))}
        </div>
        <div className="m-btns">
          <Link href="/fondation/intervenants/fiche" className="m-btn m-btn--petit">
            Ouvrir la fiche
          </Link>
          <Link href="/fondation/administration/validations" className="m-btn m-btn--accent m-btn--petit">
            Valider
          </Link>
        </div>
      </div>
      <div className="v-it">
        <span className="v-ic">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .8 3.2 2.6 3.5 5.2" />
          </svg>
        </span>
        <div className="x-who">
          <span>
            <b>Dr Aminata Sow</b>
            <small>Médecin généraliste · proposée par l'UGB · secteur santé</small>
          </span>
        </div>
        <div className="v-chk">
          {d.oks3.map((x, i) => (
            <span key={i} className="ok">
              {x.ok}
            </span>
          ))}
        </div>
        <div className="m-btns">
          <Link href="/fondation/intervenants/fiche" className="m-btn m-btn--petit">
            Ouvrir la fiche
          </Link>
          <Link href="/fondation/administration/validations" className="m-btn m-btn--accent m-btn--petit">
            Activer le profil
          </Link>
        </div>
      </div>
      <div className="v-it">
        <span className="v-ic">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 9l9-5 9 5-9 5zM7 11.5V16c1.5 1.5 3 2 5 2s3.5-.5 5-2v-4.5" />
          </svg>
        </span>
        <div className="x-who">
          <span>
            <b>Université Iba Der Thiam</b>
            <small>Ibou Thiam, référent · inscription à son initiative</small>
          </span>
        </div>
        <div className="v-chk">
          {d.oks4.map((x, i) => (
            <span key={i} className={x.classe}>
              {x.ok}
            </span>
          ))}
        </div>
        <div className="m-btns">
          <Link href="/fondation/administration/validations" className="m-btn m-btn--petit">
            Relancer
          </Link>
          <Link href="/fondation/administration/validations" className="m-btn m-btn--petit">
            Voir le dossier
          </Link>
        </div>
      </div>
    </>
  );
}
