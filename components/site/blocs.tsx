import { nombre } from "@/lib/dates";
import type { chiffresPilote } from "@/lib/moteur";

/** Coordonnées de la Fondation (pages Contact et Message envoyé). */
export function Coordonnees() {
  return (
    <dl className="s-coord">
      <div>
        <dt>Adresse</dt>
        <dd>Dakar, Sénégal</dd>
      </div>
      <div>
        <dt>E-mail</dt>
        <dd>
          <a href="mailto:contact@fondation-m.sn">contact@fondation-m.sn</a>
        </dd>
      </div>
      <div>
        <dt>Délai de réponse</dt>
        <dd>48 à 72 h, du lundi au vendredi</dd>
      </div>
    </dl>
  );
}

/** Aperçu de l'espace partenaire (page Soutenir), avec les vrais chiffres du pilote. */
export function ApercuPartenaire({ c }: { c: ReturnType<typeof chiffresPilote> }) {
  const lignes = [
    { valeur: nombre(c.jeunes), libelle: "jeunes rencontrés" },
    { valeur: String(c.sessionsTenues), libelle: "sessions tenues" },
    { valeur: String(c.etablissements), libelle: "établissements touchés" },
    { valeur: `${Math.round(c.satisfaits * 100)} %`, libelle: "d'étudiants satisfaits" },
  ];
  return (
    <figure className="s-apercu">
      <div className="s-apercu-tete" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="s-apercu-corps">
        <p className="s-apercu-titre">Votre impact, depuis le début du pilote</p>
        <ul>
          {lignes.map((l) => (
            <li key={l.libelle}>
              <b>{l.valeur}</b>
              <span>{l.libelle}</span>
            </li>
          ))}
        </ul>
        <p className="s-apercu-pied">Rapport trimestriel disponible en PDF</p>
      </div>
      <figcaption className="m-vh">Aperçu de l&apos;espace partenaire, avec les chiffres du pilote</figcaption>
    </figure>
  );
}
