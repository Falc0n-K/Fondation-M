import type { Metadata } from "next";
import Link from "next/link";
import { CoteA, ETAPES_UNIV } from "@/components/inscription/cote";
import { Progression } from "@/components/inscription/formulaire";
import { SuiviValidation, TitreValidation } from "@/components/inscription/universite";

export const metadata: Metadata = { title: "Université 4/5 : validation" };

// Maquette de référence : design/screens/onboarding__InscUniv4.jpg
export default function InscUniv4() {
  return (
    <div className="a">
      <CoteA photo="/images/photos/mer2.jpg" position="center 60%" sur="Merci" titre="Votre université rejoint le tissage.">
        Pendant que nous vérifions votre profil, vous pouvez déjà préparer votre première demande.
      </CoteA>
      <main className="a-main">
        <div className="a-top">
          <span>Inscription université</span>
          <Link href="/">Revenir au site</Link>
        </div>
        <Progression etapes={ETAPES_UNIV} courante={3} note="Étape 4 sur 5 · environ 4 minutes en tout" />
        <div className="a-head">
          <TitreValidation />
          <p>La Fondation vous répond sous 48 à 72 h, par e-mail.</p>
        </div>
        <div className="a-form">
          <SuiviValidation />
          <div className="a-box" style={{ flexDirection: "row", gap: "12px" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v6M12 7.5v.01" />
            </svg>
            <p style={{ color: "var(--ink2)" }}>
              Vous connaissez un professionnel qui aimerait intervenir ? Vous pourrez le proposer depuis votre espace.
            </p>
          </div>
          <div className="a-actions">
            <span />
            <Link href="/inscription/universite/premiers-pas" className="a-btn a-btn--i">
              Voir la suite (compte validé)
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
