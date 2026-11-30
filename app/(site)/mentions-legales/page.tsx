import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";
import { GererCookies } from "@/components/site";
import { FondHero } from "@/components/photo";
import { metaSite } from "@/lib/site-meta";
import { JsonLd, filAriane } from "@/components/site/json-ld";

export const metadata: Metadata = metaSite({
  titre: "Mentions légales, confidentialité et cookies",
  description:
    "Qui édite le site, quelles données la plateforme Les tisseurs de destins garde et combien de temps, comment les élèves mineurs sont protégés et comment exercer vos droits.",
  chemin: "/mentions-legales",
});

// Maquette de référence : design/screens/site__SiteLegal.jpg
// Projet de textes : rien ici ne doit être mis en ligne sans relecture d'un juriste (décision 3 de CLAUDE.md).

/** Information que seule la Fondation peut fournir : jamais de fausse valeur à la place. */
function ACompleter() {
  return <mark className="s-a-completer">À compléter par la Fondation</mark>;
}

export default async function SiteLegal() {
  const d = await getEcran("SiteLegal");
  return (
    <>
      <JsonLd donnees={filAriane([["Mentions légales", "/mentions-legales"]])} />
      <section className="s-hero">
        <FondHero src="/images/photos/stlouis.jpg" position="center 40%" />
        <div className="s-hero-body">
          <div className="s-wrap">
            <p className="s-eyebrow">Informations légales</p>
            <h1 className="s-h1">Mentions légales, confidentialité et cookies.</h1>
            <p className="s-lead">
              Ce que nous collectons, pourquoi, combien de temps, et comment exercer vos droits. Avec une
              attention particulière pour les élèves mineurs.
            </p>
          </div>
        </div>
      </section>
      <section className="s-sec s-sec--libre s-white">
        <div className="s-wrap">
          <p className="s-avert" role="note">
            <b>Projet de textes, à faire valider par un juriste avant la mise en ligne.</b> Les mentions
            signalées « À compléter par la Fondation » attendent une information officielle. Le traitement des
            données doit aussi être déclaré à la Commission de protection des données personnelles (CDP) avant
            l&apos;ouverture du service.
          </p>
          <div className="s-legaux-grille">
            <nav className="s-toc s-toc--legal" aria-label="Sommaire de la page">
              <ol>
                {d.liens.map((x) => (
                  <li key={x.id}>
                    <a href={`#${x.id}`}>{x.lien}</a>
                    {x.sous.length > 0 && (
                      <ol>
                        {x.sous.map((s) => (
                          <li key={s.id}>
                            <a href={`#${s.id}`}>{s.lien}</a>
                          </li>
                        ))}
                      </ol>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <div className="s-legaux">
              {/* 1. Mentions légales */}
              <section aria-labelledby="mentions-legales">
                <h2 id="mentions-legales">1. Mentions légales</h2>
                <p>
                  Ce site présente le programme Les tisseurs de destins de la Fondation M et donne accès à la
                  plateforme qui relie établissements, professionnels engagés et jeunes. Il s&apos;agit
                  aujourd&apos;hui d&apos;une version de démonstration : les noms, établissements et chiffres
                  affichés sont fictifs.
                </p>

                <h3 id="editeur">Éditeur du site</h3>
                <dl className="s-fiche">
                  <dt>Dénomination</dt>
                  <dd>Fondation M</dd>
                  <dt>Forme juridique</dt>
                  <dd><ACompleter /></dd>
                  <dt>Siège</dt>
                  <dd><ACompleter /></dd>
                  <dt>Numéro d&apos;immatriculation (NINEA ou reconnaissance)</dt>
                  <dd><ACompleter /></dd>
                  <dt>Directeur ou directrice de la publication</dt>
                  <dd><ACompleter /></dd>
                  <dt>Contact</dt>
                  <dd>
                    Par le <Link href="/contact">formulaire de contact</Link>. Adresse e-mail officielle :{" "}
                    <ACompleter />
                  </dd>
                </dl>
                <p>
                  La Fondation M a été créée à l&apos;initiative de M. Amadou Diaw, président fondateur du Groupe
                  ISM.
                </p>

                <h3 id="hebergement">Hébergement</h3>
                <dl className="s-fiche">
                  <dt>Hébergeur du site et des données</dt>
                  <dd><ACompleter /></dd>
                  <dt>Adresse de l&apos;hébergeur</dt>
                  <dd><ACompleter /></dd>
                  <dt>Lieu de stockage des données</dt>
                  <dd><ACompleter /></dd>
                </dl>
                <p>
                  La version de démonstration est déployée sur Vercel. L&apos;hébergeur définitif, le pays où
                  les données sont stockées et les éventuels transferts hors du Sénégal seront fixés avec un
                  juriste et soumis à la CDP avant toute collecte de données réelles.
                </p>

                <h3 id="contenus">Photos et contenus</h3>
                <p>
                  Les photographies du site sont l&apos;œuvre de Falcon (Falcon Creative) et portent sa
                  signature. Elles ne peuvent être ni reproduites, ni recadrées, ni réutilisées sans son accord.
                  Les textes, le nom « Les tisseurs de destins » et l&apos;identité visuelle appartiennent à la
                  Fondation M.
                </p>
              </section>

              {/* 2. Politique de confidentialité */}
              <section aria-labelledby="confidentialite">
                <h2 id="confidentialite">2. Politique de confidentialité</h2>
                <p>
                  Notre règle est simple : garder le strict nécessaire pour organiser des rencontres utiles, et
                  rien de plus. Les traitements sont soumis à la loi sénégalaise n° 2008-12 du 25 janvier 2008
                  sur la protection des données à caractère personnel, sous le contrôle de la CDP.
                </p>
                <dl className="s-fiche">
                  <dt>Responsable du traitement</dt>
                  <dd>Fondation M</dd>
                  <dt>Personne à contacter pour vos données</dt>
                  <dd><ACompleter /></dd>
                  <dt>Récépissé de déclaration à la CDP</dt>
                  <dd><ACompleter /></dd>
                </dl>

                <h3 id="donnees-collectees">Données collectées et à quoi elles servent</h3>
                <ul>
                  <li>
                    <b>Référents des établissements</b> (universités, collèges, lycées) : nom, fonction,
                    établissement, e-mail et téléphone professionnels. Pour créer le compte, vérifier le rôle du
                    référent, recevoir les demandes de session et en assurer le suivi.
                  </li>
                  <li>
                    <b>Tisseurs de destins</b> (professionnels intervenants) : identité, métier, parcours, photo,
                    coordonnées, disponibilités et engagement à la charte. Pour valider la candidature, proposer
                    le profil aux établissements et organiser les sessions. Les coordonnées ne sont jamais
                    montrées aux établissements : les échanges passent par la Fondation.
                  </li>
                  <li>
                    <b>Élèves mineurs</b> : prénom, nom, classe et filière visée, saisis par l&apos;école. Rien
                    d&apos;autre (voir la partie suivante).
                  </li>
                  <li>
                    <b>Étudiants majeurs</b> : présence à la session et avis, sans compte. Un numéro de téléphone
                    n&apos;est demandé qu&apos;avec leur accord, pour un message de suivi trois mois après la
                    rencontre.
                  </li>
                  <li>
                    <b>Partenaires et entreprises</b> (espaces en bêta) : nom, organisation, coordonnées
                    professionnelles. Pour suivre les sessions qu&apos;ils soutiennent.
                  </li>
                  <li>
                    <b>Formulaire de contact</b> : nom, e-mail et message. Uniquement pour vous répondre.
                  </li>
                </ul>
                <p>
                  Les données ne sont ni vendues, ni louées, ni utilisées à des fins publicitaires. Les bases
                  légales retenues (consentement, mission confiée par l&apos;établissement, intérêt légitime de
                  la Fondation) seront confirmées par le juriste.
                </p>

                <h3 id="mineurs">Élèves mineurs : l&apos;école reste l&apos;intermédiaire</h3>
                <ul>
                  <li>
                    <b>Données minimales.</b> Prénom, nom, classe, filière visée. Aucun numéro de téléphone, ni
                    de l&apos;élève ni de ses parents : convocations et rappels passent par l&apos;école.
                  </li>
                  <li>
                    <b>Autorisation des parents.</b> Chaque année, l&apos;école recueille l&apos;autorisation
                    écrite des parents, sur un modèle de lettre fourni par la Fondation, puis la coche pour
                    chaque élève. Sans autorisation, l&apos;élève participe à la session mais n&apos;est compté
                    que dans l&apos;effectif, sans son nom.
                  </li>
                  <li>
                    <b>Photos et partage.</b> Ils demandent un accord séparé, refusé par défaut.
                  </li>
                  <li>
                    <b>Le jour de la session.</b> L&apos;école note la présence des mineurs sur la feuille
                    d&apos;émargement : ils n&apos;ont pas de QR code à scanner pour signer. Un adulte de
                    l&apos;école est présent à chaque session, et les visioconférences passent par le lien de
                    l&apos;école. Aucun message de suivi n&apos;est envoyé aux mineurs.
                  </li>
                  <li>
                    <b>La charte du tisseur.</b> Aucun échange de coordonnées, aucun contact en dehors de la
                    session.
                  </li>
                </ul>

                <h3 id="avis">Avis des jeunes</h3>
                <p>
                  Les avis sont anonymes. Leur synthèse ne s&apos;affiche qu&apos;à partir de cinq réponses,
                  pour qu&apos;aucun jeune ne puisse être reconnu. Les phrases « ce que j&apos;ai appris » ne
                  sont jamais reliées au nom d&apos;un élève.
                </p>

                <h3 id="acces">Qui voit quoi</h3>
                <ul>
                  <li><b>L&apos;école</b> voit ses propres élèves, avec leur nom.</li>
                  <li>
                    <b>Le tisseur de destins</b> voit la classe et l&apos;effectif, jamais le nom des élèves.
                  </li>
                  <li>
                    <b>La Fondation</b> voit des chiffres d&apos;ensemble. Elle n&apos;accède au nom d&apos;un
                    élève qu&apos;en cas d&apos;incident.
                  </li>
                  <li>
                    <b>Chaque membre de l&apos;équipe de la Fondation</b> n&apos;accède qu&apos;à ce dont son rôle
                    a besoin. Les échanges avec la plateforme sont chiffrés (HTTPS).
                  </li>
                </ul>

                <h3 id="conservation">Durées de conservation</h3>
                <div className="s-table-defile" role="region" aria-labelledby="conservation" tabIndex={0}>
                  <table className="s-table">
                    <thead>
                      <tr>
                        <th scope="col">Données</th>
                        <th scope="col">Durée</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Identité des élèves mineurs</th>
                        <td>Jusqu&apos;à la fin de l&apos;année scolaire, plus un an</td>
                      </tr>
                      <tr>
                        <th scope="row">Émargements nominatifs des mineurs</th>
                        <td>Un an, puis anonymisés</td>
                      </tr>
                      <tr>
                        <th scope="row">Données des étudiants majeurs</th>
                        <td>Trois ans</td>
                      </tr>
                      <tr>
                        <th scope="row">Avis anonymes et chiffres d&apos;impact</th>
                        <td>Sans limite, car ils ne permettent pas de retrouver une personne</td>
                      </tr>
                      <tr>
                        <th scope="row">Comptes des référents, tisseurs et partenaires</th>
                        <td><ACompleter /></td>
                      </tr>
                      <tr>
                        <th scope="row">Messages du formulaire de contact</th>
                        <td><ACompleter /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 id="droits">Vos droits</h3>
                <p>
                  Vous pouvez accéder à vos données, les faire rectifier ou effacer, et vous opposer à leur
                  traitement pour un motif légitime. Pour un élève mineur, ces droits s&apos;exercent par ses
                  parents, auprès de l&apos;école ou directement auprès de la Fondation.
                </p>
                <p>
                  Écrivez-nous par le <Link href="/contact">formulaire de contact</Link> en précisant votre
                  demande. Nous répondons dans un délai d&apos;un mois. Si la réponse ne vous satisfait pas,
                  vous pouvez saisir la Commission de protection des données personnelles (CDP), à Dakar.
                </p>
              </section>

              {/* 3. Cookies */}
              <section aria-labelledby="cookies">
                <h2 id="cookies">3. Cookies</h2>
                <p>
                  À votre première visite, un bandeau vous demande votre choix. Il reprend ce qui suit.
                </p>
                <ul>
                  <li>
                    <b>Le nécessaire, toujours actif.</b> Votre choix sur les cookies, et dans les espaces
                    connectés, de quoi garder votre session ouverte. Ces informations restent sur votre appareil
                    et ne servent à aucun suivi.
                  </li>
                  <li>
                    <b>Une mesure d&apos;audience anonyme, seulement si vous l&apos;acceptez.</b> Elle compte les
                    visites pour savoir quelles pages aident vraiment, sans vous identifier ni vous suivre sur
                    d&apos;autres sites. Outil retenu : <ACompleter />. Tant que vous n&apos;avez pas accepté,
                    rien n&apos;est mesuré.
                  </li>
                </ul>
                <p>
                  Aucun cookie publicitaire, aucun bouton de réseau social qui vous suive : les liens de partage
                  des récits ne s&apos;activent que si vous cliquez dessus.
                </p>
                <p>
                  Votre choix est gardé sur cet appareil. Vous pouvez le changer à tout moment avec le lien
                  « Gérer les cookies » en bas de chaque page, ou ici :
                </p>
                <p>
                  <GererCookies className="s-btn s-btn--i" libelle="Changer mon choix sur les cookies" />
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
