import Link from "next/link";
import { BoutonImprimer } from "@/components/imprimer";
import { MENTION_PROJET, VERSION, type Bloc, type DocumentConformite } from "@/lib/documents";

function RenduBloc({ b }: { b: Bloc }) {
  switch (b.t) {
    case "p":
      return <p>{b.texte}</p>;
    case "liste":
      return (
        <ul>
          {b.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      );
    case "cases":
      return (
        <ul className="doc-cases">
          {b.items.map((x) => (
            <li key={x}>
              <span className="doc-case" aria-hidden="true" />
              {x}
            </li>
          ))}
        </ul>
      );
    case "champs":
      return (
        <dl className="doc-champs">
          {b.items.map((x) => (
            <div key={x}>
              <dt>{x}</dt>
              <dd />
            </div>
          ))}
        </dl>
      );
    case "tableau":
      return (
        <table className="doc-table">
          <thead>
            <tr>
              <th scope="col">{b.entetes[0]}</th>
              <th scope="col">{b.entetes[1]}</th>
            </tr>
          </thead>
          <tbody>
            {b.lignes.map(([a, c]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "note":
      return <p className="doc-note">{b.texte}</p>;
    case "signatures":
      return (
        <div className="doc-signatures">
          {b.items.map((x) => (
            <div key={x}>
              <span>{x}</span>
            </div>
          ))}
        </div>
      );
  }
}

/** Page imprimable d'un document de conformité. */
export function PageDocument({ doc }: { doc: DocumentConformite }) {
  return (
    <div className="doc">
      <div className="doc-barre">
        <Link href="/documents">Tous les documents</Link>
        <BoutonImprimer />
      </div>
      <article className="doc-feuille">
        <p className="doc-projet" role="note">
          {MENTION_PROJET}
        </p>
        <header className="doc-tete">
          <p className="doc-marque">Fondation M · Les tisseurs de destins</p>
          <h1>{doc.titre}</h1>
          <p className="doc-pour">{doc.pour}</p>
          <p className="doc-chapo">{doc.chapo}</p>
        </header>
        {doc.sections.map((s) => (
          <section key={s.titre} className={["doc-sec", s.coupon && "doc-coupon", s.nouvellePage && "doc-page"].filter(Boolean).join(" ")}>
            <h2>{s.titre}</h2>
            {s.blocs.map((b, i) => (
              <RenduBloc key={i} b={b} />
            ))}
          </section>
        ))}
        <footer className="doc-pied">
          <span>{VERSION}</span>
          <span>{MENTION_PROJET}</span>
        </footer>
      </article>
    </div>
  );
}
