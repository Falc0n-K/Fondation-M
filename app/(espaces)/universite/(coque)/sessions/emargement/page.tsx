import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Université : émargement sur place" };

// Maquette de référence : design/screens/universite__UnivEmargement.jpg
export default async function UnivEmargement() {
  const d = await getEcran("UnivEmargement");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Le jour J</p>
          <h1 className="m-h1">Émargement : droit et insertion</h1>
          <p className="m-sous">
            Mercredi 2 décembre, 15 h, amphi A. Les étudiants scannent le QR code ou saisissent le code à
            l'entrée.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/universite/sessions/emargement" className="m-btn">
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
            Ajouter un étudiant à la main
          </Link>
          <Link href="/universite/evaluations" className="m-btn m-btn--accent">
            Clore l'émargement
          </Link>
        </div>
      </header>
      <div className="em-wrap">
        <div className="em-qr">
          <p style={{ fontWeight: "700", color: "#fffdb4" }}>À projeter à l'entrée de la salle</p>
          <div className="m-qr">
            <svg
              width="220"
              height="220"
              viewBox="0 0 220 220"
              fill="#23003f"
              aria-label="QR code d'émargement"
            >
              <rect x="61.6" y="0.0" width="8.8" height="8.8" />
              <rect x="70.4" y="0.0" width="8.8" height="8.8" />
              <rect x="88.0" y="0.0" width="8.8" height="8.8" />
              <rect x="105.6" y="0.0" width="8.8" height="8.8" />
              <rect x="114.4" y="0.0" width="8.8" height="8.8" />
              <rect x="132.0" y="0.0" width="8.8" height="8.8" />
              <rect x="140.8" y="0.0" width="8.8" height="8.8" />
              <rect x="149.6" y="0.0" width="8.8" height="8.8" />
              <rect x="61.6" y="8.8" width="8.8" height="8.8" />
              <rect x="70.4" y="8.8" width="8.8" height="8.8" />
              <rect x="88.0" y="8.8" width="8.8" height="8.8" />
              <rect x="96.8" y="8.8" width="8.8" height="8.8" />
              <rect x="132.0" y="8.8" width="8.8" height="8.8" />
              <rect x="149.6" y="8.8" width="8.8" height="8.8" />
              <rect x="70.4" y="17.6" width="8.8" height="8.8" />
              <rect x="79.2" y="17.6" width="8.8" height="8.8" />
              <rect x="88.0" y="17.6" width="8.8" height="8.8" />
              <rect x="96.8" y="17.6" width="8.8" height="8.8" />
              <rect x="114.4" y="17.6" width="8.8" height="8.8" />
              <rect x="140.8" y="17.6" width="8.8" height="8.8" />
              <rect x="61.6" y="26.4" width="8.8" height="8.8" />
              <rect x="70.4" y="26.4" width="8.8" height="8.8" />
              <rect x="79.2" y="26.4" width="8.8" height="8.8" />
              <rect x="96.8" y="26.4" width="8.8" height="8.8" />
              <rect x="105.6" y="26.4" width="8.8" height="8.8" />
              <rect x="123.2" y="26.4" width="8.8" height="8.8" />
              <rect x="132.0" y="26.4" width="8.8" height="8.8" />
              <rect x="61.6" y="35.2" width="8.8" height="8.8" />
              <rect x="105.6" y="35.2" width="8.8" height="8.8" />
              <rect x="123.2" y="35.2" width="8.8" height="8.8" />
              <rect x="132.0" y="35.2" width="8.8" height="8.8" />
              <rect x="149.6" y="35.2" width="8.8" height="8.8" />
              <rect x="70.4" y="44.0" width="8.8" height="8.8" />
              <rect x="114.4" y="44.0" width="8.8" height="8.8" />
              <rect x="149.6" y="44.0" width="8.8" height="8.8" />
              <rect x="79.2" y="52.8" width="8.8" height="8.8" />
              <rect x="96.8" y="52.8" width="8.8" height="8.8" />
              <rect x="140.8" y="52.8" width="8.8" height="8.8" />
              <rect x="149.6" y="52.8" width="8.8" height="8.8" />
              <rect x="8.8" y="61.6" width="8.8" height="8.8" />
              <rect x="17.6" y="61.6" width="8.8" height="8.8" />
              <rect x="26.4" y="61.6" width="8.8" height="8.8" />
              <rect x="35.2" y="61.6" width="8.8" height="8.8" />
              <rect x="44.0" y="61.6" width="8.8" height="8.8" />
              <rect x="61.6" y="61.6" width="8.8" height="8.8" />
              <rect x="70.4" y="61.6" width="8.8" height="8.8" />
              <rect x="79.2" y="61.6" width="8.8" height="8.8" />
              <rect x="96.8" y="61.6" width="8.8" height="8.8" />
              <rect x="105.6" y="61.6" width="8.8" height="8.8" />
              <rect x="149.6" y="61.6" width="8.8" height="8.8" />
              <rect x="158.4" y="61.6" width="8.8" height="8.8" />
              <rect x="167.2" y="61.6" width="8.8" height="8.8" />
              <rect x="193.6" y="61.6" width="8.8" height="8.8" />
              <rect x="202.4" y="61.6" width="8.8" height="8.8" />
              <rect x="211.2" y="61.6" width="8.8" height="8.8" />
              <rect x="0.0" y="70.4" width="8.8" height="8.8" />
              <rect x="26.4" y="70.4" width="8.8" height="8.8" />
              <rect x="35.2" y="70.4" width="8.8" height="8.8" />
              <rect x="44.0" y="70.4" width="8.8" height="8.8" />
              <rect x="52.8" y="70.4" width="8.8" height="8.8" />
              <rect x="114.4" y="70.4" width="8.8" height="8.8" />
              <rect x="158.4" y="70.4" width="8.8" height="8.8" />
              <rect x="167.2" y="70.4" width="8.8" height="8.8" />
              <rect x="176.0" y="70.4" width="8.8" height="8.8" />
              <rect x="193.6" y="70.4" width="8.8" height="8.8" />
              <rect x="202.4" y="70.4" width="8.8" height="8.8" />
              <rect x="211.2" y="70.4" width="8.8" height="8.8" />
              <rect x="0.0" y="79.2" width="8.8" height="8.8" />
              <rect x="8.8" y="79.2" width="8.8" height="8.8" />
              <rect x="17.6" y="79.2" width="8.8" height="8.8" />
              <rect x="26.4" y="79.2" width="8.8" height="8.8" />
              <rect x="35.2" y="79.2" width="8.8" height="8.8" />
              <rect x="44.0" y="79.2" width="8.8" height="8.8" />
              <rect x="52.8" y="79.2" width="8.8" height="8.8" />
              <rect x="61.6" y="79.2" width="8.8" height="8.8" />
              <rect x="88.0" y="79.2" width="8.8" height="8.8" />
              <rect x="96.8" y="79.2" width="8.8" height="8.8" />
              <rect x="105.6" y="79.2" width="8.8" height="8.8" />
              <rect x="114.4" y="79.2" width="8.8" height="8.8" />
              <rect x="123.2" y="79.2" width="8.8" height="8.8" />
              <rect x="149.6" y="79.2" width="8.8" height="8.8" />
              <rect x="167.2" y="79.2" width="8.8" height="8.8" />
              <rect x="176.0" y="79.2" width="8.8" height="8.8" />
              <rect x="184.8" y="79.2" width="8.8" height="8.8" />
              <rect x="193.6" y="79.2" width="8.8" height="8.8" />
              <rect x="211.2" y="79.2" width="8.8" height="8.8" />
              <rect x="0.0" y="88.0" width="8.8" height="8.8" />
              <rect x="26.4" y="88.0" width="8.8" height="8.8" />
              <rect x="44.0" y="88.0" width="8.8" height="8.8" />
              <rect x="88.0" y="88.0" width="8.8" height="8.8" />
              <rect x="96.8" y="88.0" width="8.8" height="8.8" />
              <rect x="105.6" y="88.0" width="8.8" height="8.8" />
              <rect x="140.8" y="88.0" width="8.8" height="8.8" />
              <rect x="149.6" y="88.0" width="8.8" height="8.8" />
              <rect x="211.2" y="88.0" width="8.8" height="8.8" />
              <rect x="8.8" y="96.8" width="8.8" height="8.8" />
              <rect x="17.6" y="96.8" width="8.8" height="8.8" />
              <rect x="26.4" y="96.8" width="8.8" height="8.8" />
              <rect x="35.2" y="96.8" width="8.8" height="8.8" />
              <rect x="44.0" y="96.8" width="8.8" height="8.8" />
              <rect x="70.4" y="96.8" width="8.8" height="8.8" />
              <rect x="105.6" y="96.8" width="8.8" height="8.8" />
              <rect x="114.4" y="96.8" width="8.8" height="8.8" />
              <rect x="123.2" y="96.8" width="8.8" height="8.8" />
              <rect x="132.0" y="96.8" width="8.8" height="8.8" />
              <rect x="140.8" y="96.8" width="8.8" height="8.8" />
              <rect x="176.0" y="96.8" width="8.8" height="8.8" />
              <rect x="202.4" y="96.8" width="8.8" height="8.8" />
              <rect x="26.4" y="105.6" width="8.8" height="8.8" />
              <rect x="35.2" y="105.6" width="8.8" height="8.8" />
              <rect x="52.8" y="105.6" width="8.8" height="8.8" />
              <rect x="79.2" y="105.6" width="8.8" height="8.8" />
              <rect x="88.0" y="105.6" width="8.8" height="8.8" />
              <rect x="114.4" y="105.6" width="8.8" height="8.8" />
              <rect x="123.2" y="105.6" width="8.8" height="8.8" />
              <rect x="132.0" y="105.6" width="8.8" height="8.8" />
              <rect x="158.4" y="105.6" width="8.8" height="8.8" />
              <rect x="193.6" y="105.6" width="8.8" height="8.8" />
              <rect x="211.2" y="105.6" width="8.8" height="8.8" />
              <rect x="0.0" y="114.4" width="8.8" height="8.8" />
              <rect x="44.0" y="114.4" width="8.8" height="8.8" />
              <rect x="70.4" y="114.4" width="8.8" height="8.8" />
              <rect x="79.2" y="114.4" width="8.8" height="8.8" />
              <rect x="88.0" y="114.4" width="8.8" height="8.8" />
              <rect x="96.8" y="114.4" width="8.8" height="8.8" />
              <rect x="114.4" y="114.4" width="8.8" height="8.8" />
              <rect x="123.2" y="114.4" width="8.8" height="8.8" />
              <rect x="132.0" y="114.4" width="8.8" height="8.8" />
              <rect x="149.6" y="114.4" width="8.8" height="8.8" />
              <rect x="158.4" y="114.4" width="8.8" height="8.8" />
              <rect x="184.8" y="114.4" width="8.8" height="8.8" />
              <rect x="8.8" y="123.2" width="8.8" height="8.8" />
              <rect x="17.6" y="123.2" width="8.8" height="8.8" />
              <rect x="26.4" y="123.2" width="8.8" height="8.8" />
              <rect x="35.2" y="123.2" width="8.8" height="8.8" />
              <rect x="52.8" y="123.2" width="8.8" height="8.8" />
              <rect x="61.6" y="123.2" width="8.8" height="8.8" />
              <rect x="88.0" y="123.2" width="8.8" height="8.8" />
              <rect x="123.2" y="123.2" width="8.8" height="8.8" />
              <rect x="140.8" y="123.2" width="8.8" height="8.8" />
              <rect x="149.6" y="123.2" width="8.8" height="8.8" />
              <rect x="202.4" y="123.2" width="8.8" height="8.8" />
              <rect x="26.4" y="132.0" width="8.8" height="8.8" />
              <rect x="44.0" y="132.0" width="8.8" height="8.8" />
              <rect x="88.0" y="132.0" width="8.8" height="8.8" />
              <rect x="123.2" y="132.0" width="8.8" height="8.8" />
              <rect x="132.0" y="132.0" width="8.8" height="8.8" />
              <rect x="140.8" y="132.0" width="8.8" height="8.8" />
              <rect x="149.6" y="132.0" width="8.8" height="8.8" />
              <rect x="158.4" y="132.0" width="8.8" height="8.8" />
              <rect x="167.2" y="132.0" width="8.8" height="8.8" />
              <rect x="202.4" y="132.0" width="8.8" height="8.8" />
              <rect x="8.8" y="140.8" width="8.8" height="8.8" />
              <rect x="35.2" y="140.8" width="8.8" height="8.8" />
              <rect x="52.8" y="140.8" width="8.8" height="8.8" />
              <rect x="88.0" y="140.8" width="8.8" height="8.8" />
              <rect x="96.8" y="140.8" width="8.8" height="8.8" />
              <rect x="114.4" y="140.8" width="8.8" height="8.8" />
              <rect x="123.2" y="140.8" width="8.8" height="8.8" />
              <rect x="132.0" y="140.8" width="8.8" height="8.8" />
              <rect x="149.6" y="140.8" width="8.8" height="8.8" />
              <rect x="167.2" y="140.8" width="8.8" height="8.8" />
              <rect x="176.0" y="140.8" width="8.8" height="8.8" />
              <rect x="184.8" y="140.8" width="8.8" height="8.8" />
              <rect x="211.2" y="140.8" width="8.8" height="8.8" />
              <rect x="26.4" y="149.6" width="8.8" height="8.8" />
              <rect x="35.2" y="149.6" width="8.8" height="8.8" />
              <rect x="44.0" y="149.6" width="8.8" height="8.8" />
              <rect x="61.6" y="149.6" width="8.8" height="8.8" />
              <rect x="70.4" y="149.6" width="8.8" height="8.8" />
              <rect x="79.2" y="149.6" width="8.8" height="8.8" />
              <rect x="105.6" y="149.6" width="8.8" height="8.8" />
              <rect x="114.4" y="149.6" width="8.8" height="8.8" />
              <rect x="149.6" y="149.6" width="8.8" height="8.8" />
              <rect x="158.4" y="149.6" width="8.8" height="8.8" />
              <rect x="176.0" y="149.6" width="8.8" height="8.8" />
              <rect x="184.8" y="149.6" width="8.8" height="8.8" />
              <rect x="61.6" y="158.4" width="8.8" height="8.8" />
              <rect x="79.2" y="158.4" width="8.8" height="8.8" />
              <rect x="96.8" y="158.4" width="8.8" height="8.8" />
              <rect x="105.6" y="158.4" width="8.8" height="8.8" />
              <rect x="132.0" y="158.4" width="8.8" height="8.8" />
              <rect x="140.8" y="158.4" width="8.8" height="8.8" />
              <rect x="158.4" y="158.4" width="8.8" height="8.8" />
              <rect x="167.2" y="158.4" width="8.8" height="8.8" />
              <rect x="176.0" y="158.4" width="8.8" height="8.8" />
              <rect x="184.8" y="158.4" width="8.8" height="8.8" />
              <rect x="193.6" y="158.4" width="8.8" height="8.8" />
              <rect x="202.4" y="158.4" width="8.8" height="8.8" />
              <rect x="211.2" y="158.4" width="8.8" height="8.8" />
              <rect x="70.4" y="167.2" width="8.8" height="8.8" />
              <rect x="88.0" y="167.2" width="8.8" height="8.8" />
              <rect x="96.8" y="167.2" width="8.8" height="8.8" />
              <rect x="105.6" y="167.2" width="8.8" height="8.8" />
              <rect x="114.4" y="167.2" width="8.8" height="8.8" />
              <rect x="123.2" y="167.2" width="8.8" height="8.8" />
              <rect x="149.6" y="167.2" width="8.8" height="8.8" />
              <rect x="158.4" y="167.2" width="8.8" height="8.8" />
              <rect x="176.0" y="167.2" width="8.8" height="8.8" />
              <rect x="193.6" y="167.2" width="8.8" height="8.8" />
              <rect x="61.6" y="176.0" width="8.8" height="8.8" />
              <rect x="96.8" y="176.0" width="8.8" height="8.8" />
              <rect x="132.0" y="176.0" width="8.8" height="8.8" />
              <rect x="140.8" y="176.0" width="8.8" height="8.8" />
              <rect x="149.6" y="176.0" width="8.8" height="8.8" />
              <rect x="158.4" y="176.0" width="8.8" height="8.8" />
              <rect x="167.2" y="176.0" width="8.8" height="8.8" />
              <rect x="184.8" y="176.0" width="8.8" height="8.8" />
              <rect x="193.6" y="176.0" width="8.8" height="8.8" />
              <rect x="202.4" y="176.0" width="8.8" height="8.8" />
              <rect x="79.2" y="184.8" width="8.8" height="8.8" />
              <rect x="88.0" y="184.8" width="8.8" height="8.8" />
              <rect x="96.8" y="184.8" width="8.8" height="8.8" />
              <rect x="105.6" y="184.8" width="8.8" height="8.8" />
              <rect x="114.4" y="184.8" width="8.8" height="8.8" />
              <rect x="123.2" y="184.8" width="8.8" height="8.8" />
              <rect x="132.0" y="184.8" width="8.8" height="8.8" />
              <rect x="167.2" y="184.8" width="8.8" height="8.8" />
              <rect x="184.8" y="184.8" width="8.8" height="8.8" />
              <rect x="193.6" y="184.8" width="8.8" height="8.8" />
              <rect x="202.4" y="184.8" width="8.8" height="8.8" />
              <rect x="211.2" y="184.8" width="8.8" height="8.8" />
              <rect x="61.6" y="193.6" width="8.8" height="8.8" />
              <rect x="79.2" y="193.6" width="8.8" height="8.8" />
              <rect x="96.8" y="193.6" width="8.8" height="8.8" />
              <rect x="105.6" y="193.6" width="8.8" height="8.8" />
              <rect x="114.4" y="193.6" width="8.8" height="8.8" />
              <rect x="123.2" y="193.6" width="8.8" height="8.8" />
              <rect x="132.0" y="193.6" width="8.8" height="8.8" />
              <rect x="140.8" y="193.6" width="8.8" height="8.8" />
              <rect x="149.6" y="193.6" width="8.8" height="8.8" />
              <rect x="158.4" y="193.6" width="8.8" height="8.8" />
              <rect x="61.6" y="202.4" width="8.8" height="8.8" />
              <rect x="70.4" y="202.4" width="8.8" height="8.8" />
              <rect x="88.0" y="202.4" width="8.8" height="8.8" />
              <rect x="114.4" y="202.4" width="8.8" height="8.8" />
              <rect x="167.2" y="202.4" width="8.8" height="8.8" />
              <rect x="96.8" y="211.2" width="8.8" height="8.8" />
              <rect x="105.6" y="211.2" width="8.8" height="8.8" />
              <rect x="114.4" y="211.2" width="8.8" height="8.8" />
              <rect x="123.2" y="211.2" width="8.8" height="8.8" />
              <rect x="132.0" y="211.2" width="8.8" height="8.8" />
              <rect x="193.6" y="211.2" width="8.8" height="8.8" />
              <rect
                x="4.4"
                y="4.4"
                width="52.800000000000004"
                height="52.800000000000004"
                fill="none"
                stroke="#23003f"
                strokeWidth="8.8"
              />
              <rect x="17.6" y="17.6" width="26.400000000000002" height="26.400000000000002" />
              <rect
                x="162.8"
                y="4.4"
                width="52.800000000000004"
                height="52.800000000000004"
                fill="none"
                stroke="#23003f"
                strokeWidth="8.8"
              />
              <rect x="176.0" y="17.6" width="26.400000000000002" height="26.400000000000002" />
              <rect
                x="4.4"
                y="162.8"
                width="52.800000000000004"
                height="52.800000000000004"
                fill="none"
                stroke="#23003f"
                strokeWidth="8.8"
              />
              <rect x="17.6" y="176.0" width="26.400000000000002" height="26.400000000000002" />
            </svg>
          </div>
          {d.ps.map((x, i) => (
            <p key={i} className={x.classe} style={x.style}>
              {x.texte}
            </p>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", minWidth: "0" }}>
          <div className="m-kpis">
            <div className="m-card em-count">
              <p className="m-lab">Présents</p>
              <b>41</b>
              <div className="m-bar m-bar--a">
                <span style={{ width: "91%" }} />
              </div>
              <p className="m-note">sur 45 inscrits, soit 91 %</p>
            </div>
            <div className="m-card em-count">
              <p className="m-lab">Sans inscription</p>
              <b>3</b>
              <p className="m-note">Venus sans s'inscrire, comptés à part</p>
            </div>
            <div className="m-card em-count">
              <p className="m-lab">Arrivées</p>
              <b>+6</b>
              <p className="m-note">dans les 5 dernières minutes</p>
            </div>
          </div>
          <div className="m-card em-arr">
            <div className="m-hd">
              <p className="m-lab">Dernières arrivées, en direct</p>
              <span className="m-st m-ok">Émargement ouvert</span>
            </div>
            {d.lignes.map((x, i) => (
              <div key={i} className="m-ligne">
                <span className={x.classeAv}>{x.av}</span>
                <p className="m-n">
                  {x.n}
                  <span
                    style={{ display: "block", fontWeight: "400", fontSize: "12px", color: "var(--ink2)" }}
                  >
                    {x.texte}
                  </span>
                </p>
                <p className="m-t">{x.t}</p>
                <p className="m-s m-ok">{x.s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
