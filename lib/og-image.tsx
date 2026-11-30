import { ImageResponse } from "next/og";

// Images de partage des pages du site : une carte aux couleurs Astre, sans photo
// (les photos signées Falcon ne doivent pas être recadrées par les réseaux sociaux).
export const tailleOg = { width: 1200, height: 630 };

type Carte = { surtitre: string; titre: string; texte: string; fond?: "terracotta" | "indigo" };

export function carteOg({ surtitre, titre, texte, fond = "terracotta" }: Carte) {
  const sombre = fond === "indigo";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: sombre ? "#23003f" : "#c9400c",
          color: "#fff",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 36, fontWeight: 800 }}>Fondation M</div>
          <div style={{ fontSize: 26, color: "#fffdb4" }}>{surtitre}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: titre.length > 40 ? 64 : 76, fontWeight: 800, lineHeight: 1.05 }}>{titre}</div>
          <div style={{ fontSize: 32, color: "#fffdb4" }}>{texte}</div>
        </div>
        <div style={{ fontSize: 24, color: "#ece6f3" }}>Les tisseurs de destins · Sénégal</div>
      </div>
    ),
    tailleOg,
  );
}
