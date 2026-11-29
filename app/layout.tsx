import type { Metadata } from "next";
import { Hanken_Grotesk, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Vivant } from "@/components/vivant";
import { EtatDemo } from "@/lib/demo/etat";
import { RoleDemo } from "@/lib/demo/role";
import { ZoneToast } from "@/components/demo";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")),
  openGraph: { siteName: "Fondation M", locale: "fr_SN", type: "website" },
  title: {
    default: "Fondation M · Les tisseurs de destin",
    template: "%s · Fondation M",
  },
  description:
    "Des professionnels engagés rencontrent des jeunes pour les aider à choisir leur voie.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${hanken.variable} ${schibsted.variable}`}>
      <body>
        <EtatDemo>
          <RoleDemo>{children}</RoleDemo>
          <ZoneToast />
        </EtatDemo>
        <Vivant />
      </body>
    </html>
  );
}
