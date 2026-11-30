// Logo officiel de la Fondation M (design/assets/logo-fondation-m.svg) : le mot « FONDATION »
// en Montserrat SemiBold et le glyphe M. Il prend la couleur du texte autour (blanc sur terracotta,
// indigo sur fond clair). Le mot reste un vrai texte : il se lit et se traduit.
export function Logo({ hauteur = 22, glyphe = false }: { hauteur?: number; glyphe?: boolean }) {
  if (glyphe)
    return (
      <svg height={hauteur} viewBox="918 22 175 100" fill="currentColor" aria-hidden="true">
        <path d={M_GLYPHE} />
      </svg>
    );
  return (
    <svg height={hauteur} viewBox="0 0 1093 160" fill="currentColor" role="img" aria-label="Fondation M">
      <text x="0" y="119" style={{ fontFamily: "var(--font-montserrat), Montserrat, sans-serif", fontWeight: 600, fontSize: 140, letterSpacing: "-.01em" }}>
        FONDATION
      </text>
      <path d={M_GLYPHE} />
    </svg>
  );
}

const M_GLYPHE =
  "M1059.75,62.75c2.72,2.46,4.67,5.21,6.26,8.55,3.34,6.99,3.25,14.96-.07,22-4.36,9.24-13.38,15.46-23.63,16.26-8.62.67-17.23-2.69-22.98-9.13-6.89-7.71-8.62-18.05-4.47-27.57,3.54-7.96,10.67-14.47,19.43-16.48l-.1-10.76c-.51-5.95-4.81-10.6-10.47-12.21-8.83-2.51-18.35,2.85-19.54,12.45v74.5s-14.05,0-14.05,0V44.93c-.59-2.73-1.57-5.05-3.37-7.06-5.51-6.17-15.04-6.7-21.33-1.26-2.42,2.19-3.95,5.15-4.49,8.45v74.12s-.25,1.17-.25,1.17h-13.61s.02-75.09.02-75.09c0-.62.1-1.15.18-1.75,1.97-13.79,13.25-22.9,26.97-23.87,4.23-.3,9.68.6,13.58,2.35s7.03,3.93,9.87,7.09c.46-.78,1.01-1.18,1.59-1.69l1.59-1.4c4.74-3.65,10.43-5.86,16.43-6.4h4.74c7.5.56,14.47,3.88,19.52,9.36,5.11-5.53,11.97-8.66,19.36-9.38l5.76.03c4.08.02,10.18,2.32,13.9,4.57s6.36,5.25,8.35,9.04c1.72,3.29,2.87,6.75,3.33,10.48.07.6-.06,1.08.19,1.73v74.9s-14.04,0-14.04,0V45.48c-.44-3.13-1.45-5.89-3.6-8.14-5.99-6.26-16.54-5.87-22.94-.23-2.86,2.54-4.58,5.85-4.61,9.66l-.07,9.38c4.75,1.02,8.97,3.36,12.55,6.6ZM1050.43,92.56l.93-.94c2.14-2.17,3.44-4.96,3.7-8.09.73-8.73-6.71-15.84-15.46-15.26-3.52.23-6.72,1.54-9.35,3.94-5.74,5.24-6.26,13.76-.96,19.52,2.97,3.23,7.68,5.08,12.02,4.7,3.67-.32,6.33-1.59,9.12-3.87Z";
