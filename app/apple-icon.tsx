import { ImageResponse } from "next/og";

// Icône d'écran d'accueil (iPhone, Android) : l'étoile Astre sur fond terracotta.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#c9400c" }}>
        <svg width="120" height="120" viewBox="0 0 22 22">
          <g stroke="#fffdb4" strokeWidth={2.4} strokeLinecap="round">
            <path d="M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6L4.6 17.4" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
