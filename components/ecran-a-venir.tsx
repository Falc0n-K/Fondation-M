import Link from "next/link";

type Props = {
  accueil: string;
  chemin: string;
  maquette?: string;
};

// Affiché pour les routes du menu qui ne sont pas encore développées.
export function EcranAVenir({ accueil, chemin, maquette }: Props) {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">En cours de tissage</p>
          <h1>Cet écran arrive bientôt</h1>
          <p className="m-sous">
            Il est déjà maquetté et sera développé dans un prochain lot. En attendant, vous pouvez
            revenir à l&apos;accueil.
          </p>
        </div>
        <div className="m-btns">
          <Link href={accueil} className="m-btn m-btn--accent">
            Revenir à l&apos;accueil
          </Link>
        </div>
      </header>
      <div className="m-card">
        <p className="m-lab">Repère pour l&apos;équipe</p>
        <p className="m-note" style={{ marginTop: 8 }}>
          Route : {chemin}
          {maquette ? ` · capture de référence : design/screens/${maquette}.jpg` : ""}
        </p>
      </div>
    </>
  );
}
