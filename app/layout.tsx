import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Montserrat, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Vivant } from "@/components/vivant";
import { baseMetadonnees } from "@/lib/site/url";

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

// Police du logo officiel de la Fondation M (Montserrat SemiBold), réservée au logo.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: baseMetadonnees(),
  openGraph: { siteName: "Fondation M", locale: "fr_SN", type: "website" },
  title: {
    default: "Fondation M · Les tisseurs de destins",
    template: "%s · Fondation M",
  },
  description:
    "Des professionnels engagés rencontrent des jeunes pour les aider à choisir leur voie.",
  applicationName: "Fondation M",
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#c9400c", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${hanken.variable} ${schibsted.variable} ${montserrat.variable}`}>
      <body>
        {children}
        <Vivant />
      </body>
    </html>
  );
}
