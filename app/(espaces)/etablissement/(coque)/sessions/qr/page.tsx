import type { Metadata } from "next";
import { QRSession } from "@/components/etablissement/qr";
import { Reserve } from "@/components/etablissement/selon";

export const metadata: Metadata = { title: "QR code de la session" };

// Maquette de référence : design/screens/universite__UnivQR.jpg (un seul QR par session)
export default function UnivQR() {
  return <Reserve pour="superieur">
        <QRSession />
      </Reserve>;
}
