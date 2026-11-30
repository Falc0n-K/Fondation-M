"use client";

// Petits liens et boutons réels qui remplacent les liens « # » des maquettes.
import { dateLongue } from "@/lib/dates";

const ICS = (titre: string, debut: string, fin: string, lieu: string) => {
  const f = (iso: string) => iso.replace(/[-:]/g, "") + "00Z";
  const corps = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Fondation M//Les tisseurs de destins//FR", "BEGIN:VEVENT",
    `DTSTART:${f(debut)}`, `DTEND:${f(fin)}`, `SUMMARY:${titre}`, `LOCATION:${lieu}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(corps)}`;
};

export function AjouterAgenda({ titre, debut, fin, lieu, style, className }: { titre: string; debut: string; fin: string; lieu: string; style?: React.CSSProperties; className?: string }) {
  return (
    <a href={ICS(titre, debut, fin, lieu)} download="session-fondation-m.ics" style={style} className={className} aria-label={`Ajouter à mon agenda : ${titre}, ${dateLongue(debut)}`}>
      Ajouter à mon agenda
    </a>
  );
}

/** Partage d'un lien : WhatsApp, e-mail ou SMS, avec le texte prêt. */
export function PartagerLien({ texte, url, canaux }: { texte: string; url: string; canaux: ("WhatsApp" | "E-mail" | "SMS" | "LinkedIn" | "Facebook" | "X")[] }) {
  const t = encodeURIComponent(`${texte} ${url}`);
  const u = encodeURIComponent(url);
  const href: Record<string, string> = {
    WhatsApp: `https://wa.me/?text=${t}`,
    "E-mail": `mailto:?subject=${encodeURIComponent(texte)}&body=${t}`,
    SMS: `sms:?&body=${t}`,
    LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    X: `https://x.com/intent/post?text=${t}`,
  };
  return (
    <>
      {canaux.map((c) => (
        <a key={c} href={href[c]} className="m-btn" target={c === "E-mail" || c === "SMS" ? undefined : "_blank"} rel="noopener noreferrer">
          {c === "E-mail" ? "E-mail" : c}
        </a>
      ))}
    </>
  );
}

export function BoutonImprimer({ children, className = "m-btn" }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      {children}
    </button>
  );
}
