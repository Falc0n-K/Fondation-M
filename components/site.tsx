"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Etoile } from "./icons";

// En-tête et pied du site vitrine, communs à toutes les pages (maquettes Site*.dc.html).
const liens = [
  { href: "/la-fondation", libelle: "La Fondation" },
  { href: "/universites", libelle: "Universités" },
  { href: "/devenir-tisseur", libelle: "Devenir tisseur" },
  { href: "/recits", libelle: "Récits" },
  { href: "/contact", libelle: "Contact" },
];

/** Rouvre la bannière cookies pour changer son choix (pied de page et page Cookies). */
export function GererCookies({ className = "s-lien-bouton", libelle = "Gérer les cookies" }: { className?: string; libelle?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        try {
          localStorage.removeItem("fm-cookies");
        } catch {}
        document.querySelectorAll(".s-cookie").forEach((b) => b.removeAttribute("hidden"));
      }}
    >
      {libelle}
    </button>
  );
}

/** Bandeau discret sur tout le site public. */
export function BandeauDemo() {
  return (
    <p className="s-bandeau-demo" role="note">
      Version de démonstration : noms et chiffres fictifs
    </p>
  );
}

export function SiteEntete() {
  const chemin = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const actif = (href: string) => chemin === href || chemin.startsWith(href + "/");
  return (
    <>
    <BandeauDemo />
    <header className="s-nav">
      <div className="s-wrap">
        <Link href="/" className="s-logo">
          <Etoile size={24} />
          Fondation M
        </Link>
        <nav className="s-links" aria-label="Navigation principale" data-ouvert={ouvert || undefined}>
          {liens.map((l) => (
            <Link key={l.href} href={l.href} aria-current={actif(l.href) ? "page" : undefined}>
              {l.libelle}
            </Link>
          ))}
        </nav>
        <Link href="/connexion" className="s-btn s-btn--g s-btn--sm s-desk">
          Se connecter
        </Link>
        <Link href="/soutenir" className="s-btn s-btn--w s-btn--sm s-desk">
          Soutenir
        </Link>
        <button
          type="button"
          className="s-btn s-btn--g s-btn--sm s-burger"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={ouvert}
          onClick={() => setOuvert((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />
          </svg>
        </button>
      </div>
    </header>
    </>
  );
}

/**
 * Bandeau cookies, présent sur toutes les pages du site (masqué une fois le choix fait,
 * rouvert par « Gérer les cookies »). Son contenu reprend la section Cookies de /mentions-legales.
 */
function BandeauCookies() {
  return (
    <div className="s-cookie" hidden>
      <div className="s-wrap">
        <div role="dialog" aria-label="Cookies">
          <p>
            <b>Vos données, votre choix.</b> Nous utilisons uniquement les cookies nécessaires au site et une
            mesure d'audience anonyme si vous l'acceptez.{" "}
            <Link href="/mentions-legales#cookies" className="s-cookie-lien">
              En savoir plus
            </Link>
          </p>
          <button type="button" className="s-btn s-btn--sm">
            Refuser
          </button>
          <button type="button" className="s-btn s-btn--i s-btn--sm">
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}

export function SitePied() {
  return (
    <>
      <SitePiedDesktop />
      <SitePiedMobile />
      <BandeauCookies />
    </>
  );
}

// Pied condensé des maquettes mobiles (Site*Mobile.dc.html)
function SitePiedMobile() {
  return (
    <footer className="s-foot s-vue-mob">
      <div className="s-wrap">
        <div className="s-stack" style={{ gap: 14 }}>
          <span className="s-logo" style={{ color: "#fff" }}>
            <Etoile size={22} color="#fffdb4" />
            Fondation M
          </span>
          <p>Les tisseurs de destin : relier chaque jeune à celles et ceux qui ont déjà fait le chemin.</p>
        </div>
        <ul>
          <li><Link href="/la-fondation">La Fondation</Link></li>
          <li><Link href="/universites">Universités</Link></li>
          <li><Link href="/devenir-tisseur">Devenir tisseur de destin</Link></li>
          <li><Link href="/soutenir">Soutenir</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
        <div className="s-legal">
          <span>© 2026 Fondation M</span>
          <span>
            <Link href="/mentions-legales">Mentions légales</Link> · <Link href="/mentions-legales#confidentialite">Confidentialité</Link> · <GererCookies />
          </span>
        </div>
      </div>
    </footer>
  );
}

function SitePiedDesktop() {
  return (
    <footer className="s-foot s-vue-desk">
      <div className="s-wrap">
        <div className="s-foot-cols">
          <div className="s-stack" style={{ gap: 16 }}>
            <span className="s-logo" style={{ color: "#fff" }}>
              <Etoile size={24} color="#fffdb4" />
              Fondation M
            </span>
            <p style={{ maxWidth: 340 }}>
              Les tisseurs de destin : relier chaque jeune à celles et ceux qui ont déjà fait le chemin.
            </p>
          </div>
          <div>
            <h4>Agir</h4>
            <ul>
              <li><Link href="/universites">Inscrire mon université</Link></li>
              <li><Link href="/devenir-tisseur">Devenir tisseur de destin</Link></li>
              <li><Link href="/soutenir">Soutenir</Link></li>
              <li><Link href="/connexion">Se connecter</Link></li>
            </ul>
          </div>
          <div>
            <h4>La Fondation</h4>
            <ul>
              <li><Link href="/la-fondation">Notre histoire</Link></li>
              <li><Link href="/la-fondation">Le programme</Link></li>
              <li><Link href="/recits">Récits et actualités</Link></li>
              <li><Link href="/questions">Questions fréquentes</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>Dakar, Sénégal</li>
              <li>contact@fondation-m.sn</li>
              <li><Link href="/contact">Nous écrire</Link></li>
            </ul>
          </div>
        </div>
        <div className="s-legal">
          <span>© 2026 Fondation M</span>
          <span>
            <Link href="/mentions-legales">Mentions légales</Link> · <Link href="/mentions-legales#confidentialite">Confidentialité</Link> ·{" "}
            <GererCookies />
          </span>
        </div>
      </div>
    </footer>
  );
}
