import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Étudiant : ce que j'ai appris (mobile)" };

// Maquette de référence : design/screens/etudiant__Evaluation2.jpg
export default async function Evaluation2() {
  const d = await getEcran("Evaluation2");
  return (
    <div className="e m" style={{ flexWrap: "nowrap", padding: "0" }}>
      <div className="x">
        <div className="x-top">
          <div className="x-prog">
            <span className="on" />
            <span className="on" />
          </div>
          <small>Ton avis, anonyme · 2 sur 2</small>
          <h1>Qu'est-ce que tu repars avec&nbsp;?</h1>
          <p>C'est la question la plus importante pour nous.</p>
        </div>
        <div className="x-body">
          {d.qs.map((x, i) => (
            <div key={i} className="x-q">
              <b>{x.titre}</b>
              <div className={x.classeScale}>
                <span className={x.classeSpan}>{x.texte}</span>
                <span className={x.classeOn}>{x.on}</span>
                <span className={x.classeSpan2}>{x.texte2}</span>
                <span className={x.classeSpan3}>{x.texte3}</span>
                <span className={x.classeSpan4}>{x.texte4}</span>
              </div>
            </div>
          ))}
          <div className="x-q">
            <b>Ta prochaine étape</b>
            <div className="x-chips">
              {d.spans.map((x, i) => (
                <span key={i} className={x.classe}>
                  {x.texte}
                </span>
              ))}
            </div>
          </div>{" "}
          <Link href="/etudiant/merci" className="x-btn">
            Envoyer mon avis
          </Link>
        </div>
      </div>
    </div>
  );
}
