import type { Metadata } from "next";
import { QRSession } from "@/components/universite/qr";

export const metadata: Metadata = { title: "QR code de la session" };

// Maquette de référence : design/screens/universite__UnivQR.jpg (un seul QR par session)
export default function UnivQR() {
  return <QRSession />;
}
