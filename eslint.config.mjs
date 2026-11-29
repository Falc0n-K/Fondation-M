import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Règles Next.js recommandées. Deux ajustements assumés pour les écrans portés des maquettes :
// - les apostrophes du français dans le texte JSX sont voulues (react/no-unescaped-entities) ;
// - les photos utilisent <img> pour garder le cadrage exact des maquettes (@next/next/no-img-element).
const config = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "react/no-unescaped-entities": "off",
      "@next/next/no-img-element": "off",
    },
  },
  { ignores: [".next/**", "node_modules/**", "design/**", "next-env.d.ts", ".claude/**", "test-results/**", "playwright-report/**"] },
];

export default config;
