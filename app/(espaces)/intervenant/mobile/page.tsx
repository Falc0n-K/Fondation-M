import type { Metadata } from "next";
import Link from "next/link";
import { AccueilMobileTisseur } from "@/components/intervenant/mobile";

export const metadata: Metadata = { title: "Accueil mobile" };

// Maquette de référence : design/screens/intervenant__IntMobile.jpg
export default function IntMobile() {
  return (
    <div className="e m" style={{ flexWrap: "nowrap" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "4px 0 16px",
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            font: "800 17px 'Schibsted Grotesk',sans-serif",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true">
            <g stroke="#c9400c" strokeWidth="2.4" strokeLinecap="round">
              <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
            </g>
          </svg>
          Fondation M
        </span>
      </header>
      <main style={{ flex: "1", display: "flex", flexDirection: "column", gap: "14px" }}>
        <AccueilMobileTisseur />
      </main>
      <nav className="m-tabbar" aria-label="Navigation">
        <Link href="/intervenant" aria-current="page">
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
            <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
          </svg>
          Accueil
        </Link>
        <Link href="/intervenant/propositions">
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
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
          </svg>
          Propositions
        </Link>
        <Link href="/intervenant/sessions">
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
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" />
          </svg>
          Sessions
        </Link>
        <Link href="/intervenant/profil">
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
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
          </svg>
          Profil
        </Link>
      </nav>
    </div>
  );
}
