"use client";

import { useEffect, useState } from "react";

/** Liens de partage réels, construits depuis l'adresse de la page. */
export function Partager({ titre }: { titre: string }) {
  const [url, setUrl] = useState("");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- l'adresse n'est connue que dans le navigateur
  useEffect(() => setUrl(window.location.href), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(titre);
  const liens = [
    { nom: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { nom: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { nom: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
  ];
  return (
    <>
      {liens.map((l) => (
        <a key={l.nom} href={l.href} className="s-chip s-chip--d" target="_blank" rel="noopener noreferrer" aria-label={`Partager sur ${l.nom} (nouvelle fenêtre)`}>
          {l.nom}
        </a>
      ))}
    </>
  );
}
