// Site vitrine public : en-tête et pied sont placés par chaque page (l'en-tête est dans le bandeau photo).
export default function LayoutSite({ children }: { children: React.ReactNode }) {
  return <div className="s">{children}</div>;
}
