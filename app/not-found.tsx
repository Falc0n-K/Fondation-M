import Link from "next/link";

export default function PageIntrouvable() {
  return (
    <div className="m" style={{ alignItems: "center", justifyContent: "center" }}>
      <main className="m-main" style={{ maxWidth: 640, flex: "none" }}>
        <p className="m-eye">Page introuvable</p>
        <h1 style={{ font: '800 30px/36px var(--font-schibsted), sans-serif' }}>
          Ce fil-là ne mène nulle part, pour l&apos;instant
        </h1>
        <p className="m-sous">La page demandée n&apos;existe pas encore ou a changé d&apos;adresse.</p>
        <div className="m-btns">
          <Link href="/connexion" className="m-btn m-btn--accent">
            Revenir à la connexion
          </Link>
        </div>
      </main>
    </div>
  );
}
