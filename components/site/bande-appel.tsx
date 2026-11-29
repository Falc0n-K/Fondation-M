import Link from "next/link";

/** Bandeau d'appel en bas des pages Récits : devenir tisseur de destin. */
export function BandeAppel() {
  return (
    <div className="s-band">
      <div className="s-stack" style={{ gap: "12px" }}>
        <h2 className="s-h2 s-h2--band">Vous aussi, vous avez un fil à transmettre</h2>
        <p className="s-lead">Rejoignez les tisseurs de destin et partagez votre parcours avec des étudiants.</p>
      </div>
      <div className="s-btns">
        <Link href="/devenir-tisseur" className="s-btn s-btn--a">
          Devenir tisseur de destin
        </Link>
      </div>
    </div>
  );
}
