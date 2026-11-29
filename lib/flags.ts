// Drapeaux de fonctionnalités.
// Bêta (bailleurs, entreprises) : visible en préproduction et en local, masquée en production
// sauf si NEXT_PUBLIC_BETA=1 est défini sur Vercel.
export const betaActive = process.env.NEXT_PUBLIC_BETA === "1" || process.env.VERCEL_ENV !== "production";

// Les données sont fictives tant que Supabase n'est pas branché : on l'affiche partout.
export const modeDemo = true;
