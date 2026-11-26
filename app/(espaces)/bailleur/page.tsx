import type { Metadata } from "next";
import { ChiffresBailleur } from "@/components/beta/bailleur";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Tableau de bord bailleur" };

// Maquette de référence : design/screens/beta__BailleurAccueil.jpg
export default async function BailleurAccueil() {
  const d = await getEcran("BailleurAccueil");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bonjour Binta, voici ce que votre soutien fait naître</h1>
          <p className="m-sous">L'impact des programmes financés par Fonds Teranga, en temps réel.</p>
        </div>
        <div className="m-btns">
          <Link href="/bailleur/demandes/nouvelle" className="m-btn">
            Demander une visite
          </Link>
          <Link href="/bailleur/demandes/nouvelle" className="m-btn m-btn--accent">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Nouvelle demande
          </Link>
        </div>
      </header>
      <h2 className="m-sec-t">
        Ce que votre soutien a rendu possible
        <small>Derrière ces chiffres, des jeunes qui ont rencontré un métier.</small>
      </h2>
      <ChiffresBailleur />
      <div className="m-grid">
        <section className="m-card" style={{ flex: "1 1 320px" }}>
          <p className="m-lab" style={{ marginBottom: "8px" }}>
            Vos programmes
          </p>
          {d.lignes.map((x, i) => (
            <div key={i} className="m-ligne">
              <p className="m-n">{x.n}</p>
              <p className={x.classeP}>{x.s}</p>
              <Link href={x.lien} className="m-btn m-btn--petit">
                {x.btn}
              </Link>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
