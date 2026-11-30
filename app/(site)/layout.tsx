import { SiteEntete, SitePied } from "@/components/site";

// Site vitrine public : une seule structure pour toutes les pages.
// L'en-tête se pose sur la photo du bandeau de chaque page (position absolue, voir app/styles/site.css),
// le contenu propre à la page vit dans <main>, le pied et le bandeau cookies sont communs.
export default function LayoutSite({ children }: { children: React.ReactNode }) {
  return (
    <div className="s">
      <a href="#contenu" className="s-evitement">
        Aller au contenu
      </a>
      <SiteEntete />
      <main id="contenu" tabIndex={-1}>
        {children}
      </main>
      <SitePied />
    </div>
  );
}
