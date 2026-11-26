import { ImageResponse } from "next/og";

// Image de partage des pages du site : une carte aux couleurs Astre, sans photo
// (les photos signées Falcon ne doivent pas être recadrées par les réseaux sociaux).
export const alt = "Fondation M, les tisseurs de destin";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#c9400c", color: "#fff", padding: 72 }}>
        <div style={{ fontSize: 36, fontWeight: 800 }}>Fondation M</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Aucun destin ne se tisse seul.</div>
          <div style={{ fontSize: 32, color: "#fffdb4" }}>Des professionnels engagés rencontrent des jeunes pour les aider à choisir leur voie.</div>
        </div>
        <div style={{ fontSize: 24, color: "#ece6f3" }}>Les tisseurs de destin · Sénégal</div>
      </div>
    ),
    size,
  );
}
