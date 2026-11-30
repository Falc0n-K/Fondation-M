"use client";

// Aide et paramètres personnels de chaque espace connecté.
// Pour la Fondation, l'aide suit le rôle de démonstration choisi, et les paramètres personnels
// sont distincts des réglages de la plateforme (Réglages, Paramètres).
import Link from "next/link";
import { useId, useState } from "react";
import { ContactFondation, VisageMembre } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useDecider, useMonde } from "@/lib/demo/etat";
import { useRole } from "@/lib/demo/role";
import { nomRole } from "@/lib/roles";
import * as M from "@/lib/moteur";
import type { EspaceNotif, Preferences, RoleFondation } from "@/lib/demo/monde";
import { useEtablissement } from "@/lib/demo/etablissement";

type Q = { q: string; r: string };

const COMMUNES: Q[] = [
  { q: "Pourquoi tout passe-t-il par la Fondation ?", r: "La Fondation valide chaque session et sert de plaque tournante. Aucune coordonnée n'est échangée entre établissements et tisseurs avant qu'une session soit validée : les messages sont relayés par la Fondation." },
  { q: "Mes données sont-elles protégées ?", r: "La plateforme ne garde que le strict nécessaire. Pour les élèves mineurs : prénom, nom, classe et filière visée, jamais de téléphone. Les avis des jeunes sont anonymes et leur synthèse n'apparaît qu'à partir de 5 réponses." },
];

const FAQ_SUPERIEUR: Q[] = [
    { q: "Comment demander une session ?", r: "Depuis « Mes demandes », choisissez « Demander une session ». Indiquez le thème, le public et la date souhaitée. Vous pouvez laisser la Fondation choisir le tisseur ou en souhaiter un : la Fondation valide ou non." },
    { q: "Quand saurai-je qui vient ?", r: "Awa prend en charge votre demande sous 24 h et vous répond sous 72 h. Vous découvrez le visage du tisseur dès qu'il a dit oui, puis vous confirmez le créneau." },
    { q: "Comment mes étudiants émargent-ils ?", r: "Partagez le lien ou le QR code de la session. Le même QR code sert d'abord à émarger, puis à donner un avis anonyme une fois l'émargement clos." },
    { q: "Comment écrire au tisseur ?", r: "Écrivez à la Fondation depuis la page de votre demande : votre message rejoint le fil de la demande et Awa le relaie au tisseur si besoin." },
];

const FAQ_SCOLAIRE: Q[] = [
    { q: "Qui s'occupe de mes élèves mineurs ?", r: "Vous restez l'intermédiaire pour tout ce qui touche à vos élèves. Vous remettez la convocation, vous émargez sur la feuille de présence et un adulte de l'école reste présent à chaque session." },
    { q: "Pourquoi l'autorisation parentale ?", r: "Chaque année, vous recueillez l'autorisation écrite des parents (modèle fourni par la Fondation) et vous la cochez pour chaque élève. Sans elle, l'élève participe, mais il n'est compté que dans l'effectif, sans son nom." },
    { q: "Mes élèves reçoivent-ils des SMS ?", r: "Jamais. Ni SMS ni WhatsApp vers un élève ou un parent : les rappels passent par vous, et il n'y a pas de relance à trois mois pour les mineurs." },
    { q: "Le tisseur voit-il les noms de mes élèves ?", r: "Non. Il voit la classe et l'effectif, jamais les noms. Les phrases « ce que j'ai appris » ne sont jamais reliées au nom d'un élève." },
    { q: "Comment télécharger la convocation ?", r: "Dans « Sessions », choisissez « Télécharger en PDF » sous la convocation : la fenêtre d'impression s'ouvre, choisissez « Enregistrer au format PDF »." },
];

const FAQ_INTERVENANT: Q[] = [
    { q: "Comment répondre à une proposition ?", r: "Dans « Propositions », acceptez, déclinez avec un mot d'explication, ou proposez une autre date. Un oui ou un non nous aide autant, idéalement sous 48 h." },
    { q: "Puis-je contacter l'établissement ?", r: "Les échanges passent par la Fondation : écrivez à Awa, elle relaie à l'établissement. La charte du tisseur exclut tout échange de coordonnées et tout contact hors session." },
    { q: "Verrai-je les noms des élèves ?", r: "Non. Pour une école, vous voyez la classe et l'effectif. Un adulte de l'école est présent pendant toute la session, et les visios passent par le lien de l'école." },
    { q: "Où retrouver les avis des jeunes ?", r: "Dans « Mon impact » et « Mes sessions ». Les avis sont anonymes ; la synthèse s'affiche à partir de 5 réponses." },
];

const FAQ_ROLE: Record<RoleFondation, Q[]> = {
  fondation_admin: [
    { q: "Comment inviter un établissement ?", r: "Réseau, Établissements, « Inviter un établissement ». Le référent reçoit un lien personnel ; vous validez ensuite le compte une fois le rôle du référent vérifié." },
    { q: "Comment modifier un message automatique ?", r: "Réglages, Modèles de messages. Choisissez l'événement, relisez l'aperçu rempli avec une vraie session, puis enregistrez. Les canaux SMS et WhatsApp restent interdits pour les mineurs." },
    { q: "Qui peut faire quoi dans l'équipe ?", r: "Réglages, Équipe et rôles : la matrice des droits validée le 27 novembre. Chaque décision est tracée dans le journal." },
  ],
  fondation_coordination: [
    { q: "Comment traiter une demande ?", r: "Demandes, File : prenez en charge sous 24 h, proposez un tisseur, puis suivez sa réponse. L'échéance de chaque étape s'affiche sur la demande." },
    { q: "Comment relayer un message ?", r: "Sur la page de la demande, le fil montre les messages non lus. « Relayer au tisseur » ou « Relayer à l'établissement » transmet le texte, que vous pouvez reformuler. Les coordonnées sont bloquées." },
    { q: "Un tisseur se retire, que faire ?", r: "Une alerte apparaît dans Demandes, Alertes. Proposez un autre tisseur depuis la demande : l'alerte devient une réaffectation en cours." },
  ],
  fondation_intervenants: [
    { q: "Comment valider un tisseur ?", r: "Réseau, Validations : cochez la vérification du métier, l'entretien et la charte signée. Le bouton de validation s'active quand tout est vérifié." },
    { q: "Comment exporter la liste des tisseurs ?", r: "Réseau, Intervenants, « Exporter en CSV » : le fichier reprend les filtres actifs et s'ouvre dans Excel." },
    { q: "Comment modérer un avis ?", r: "Impact, Évaluations : les avis restent anonymes, et la synthèse n'apparaît qu'à partir de 5 réponses." },
  ],
  fondation_impact: [
    { q: "D'où viennent les chiffres ?", r: "Des émargements et des avis anonymes : rien n'est saisi à la main. Les 12 indicateurs se recalculent à chaque session tenue." },
    { q: "Comment télécharger un rapport en PDF ?", r: "Impact, Rapports : générez le rapport, relisez-le, puis « Télécharger en PDF ». Choisissez « Enregistrer au format PDF » dans la fenêtre d'impression." },
    { q: "Les partenaires voient-ils des noms d'élèves ?", r: "Jamais. Ils voient des chiffres agrégés et des paroles anonymes." },
  ],
};

export function PageAide({ espace }: { espace: EspaceNotif }) {
  const m = useMonde();
  const { role } = useRole();
  const etab = useEtablissement();
  const faq = espace === "intervenant" ? FAQ_INTERVENANT : etab.scolaire ? FAQ_SCOLAIRE : FAQ_SUPERIEUR;
  const questions = espace === "fondation" ? [...FAQ_ROLE[role], ...COMMUNES] : [...faq, ...COMMUNES];
  const direction = m.equipe.find((p) => p.role === "fondation_admin") ?? M.contactFondation(m);
  const contact = espace === "fondation" ? null : espace === "intervenant" ? { de: "Baïla Diallo", cote: "tisseur" as const, auteurId: "baila" } : { de: `${etab.referent.affichage}, ${etab.etab.sigle}`, cote: "etablissement" as const, auteurId: etab.id };
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Aide</p>
          <h1 className="m-h1">Nous sommes là pour vous</h1>
          <p className="m-sous">
            {espace === "fondation"
              ? `Les questions que se pose souvent le rôle « ${nomRole(role)} ».`
              : "Les réponses aux questions les plus fréquentes. Pour le reste, la Fondation vous répond sous 48 h, en semaine."}
          </p>
        </div>
      </header>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <section className="f-faq" style={{ flex: "2 1 480px", minWidth: 0 }} aria-label="Questions fréquentes">
          {questions.map((x) => (
            <details key={x.q}>
              <summary>{x.q}</summary>
              <div>{x.r}</div>
            </details>
          ))}
        </section>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          {contact ? (
            <ContactFondation de={contact.de} cote={contact.cote} auteurId={contact.auteurId} />
          ) : (
            <section className="m-card m-contact" aria-label="Votre contact dans l'équipe">
              <VisageMembre p={direction} taille="l" decoratif />
              <div>
                <p className="m-lab">Une question sur la plateforme ?</p>
                <b>{M.nomComplet(direction)}</b>
                <p className="m-note">Direction et administration. Elle répond à l&apos;équipe dans la journée.</p>
              </div>
            </section>
          )}
          <section className="m-card">
            <p className="m-lab">En cas d&apos;incident pendant une session</p>
            <p style={{ marginTop: 6 }}>Prévenez la Fondation tout de suite. Un adulte de l&apos;établissement reste le premier recours sur place.</p>
          </section>
        </aside>
      </div>
    </>
  );
}

const CANAUX: { cle: keyof Omit<Preferences, "resume">; libelle: string; detail: string }[] = [
  { cle: "plateforme", libelle: "Dans la plateforme", detail: "La cloche en haut de l'écran. Toujours conservée." },
  { cle: "email", libelle: "Par e-mail", detail: "Demandes, confirmations et rappels." },
  { cle: "sms", libelle: "Par SMS", detail: "Seulement les rappels urgents, la veille d'une session." },
  { cle: "whatsapp", libelle: "Par WhatsApp", detail: "Les mêmes messages que le SMS, si vous préférez." },
];

export function PageParametres({ espace, enTete = true }: { espace: EspaceNotif; enTete?: boolean }) {
  const m = useMonde();
  // La clé recharge le formulaire quand la sauvegarde locale de la démo est relue.
  return <FormParametres key={JSON.stringify(m.preferences[espace])} espace={espace} enTete={enTete} />;
}

function FormParametres({ espace, enTete }: { espace: EspaceNotif; enTete: boolean }) {
  const m = useMonde();
  const etab = useEtablissement();
  const decider = useDecider();
  const [prefs, setPrefs] = useState<Preferences>(m.preferences[espace]);
  const idResume = useId();
  const idLangue = useId();
  const change = JSON.stringify(prefs) !== JSON.stringify(m.preferences[espace]);
  return (
    <>
      {enTete ? (
        <header className="m-head">
          <div>
            <p className="m-eye">Paramètres</p>
            <h1 className="m-h1">Vos préférences personnelles</h1>
            <p className="m-sous">Choisissez comment la Fondation vous prévient. Ces réglages ne concernent que vous.</p>
          </div>
        </header>
      ) : (
        <h2 className="m-h2" id="preferences">
          Vos préférences personnelles
        </h2>
      )}
      <form
        className="m-grid"
        style={{ alignItems: "flex-start" }}
        onSubmit={(e) => {
          e.preventDefault();
          decider({ type: "majPreferences", espace, preferences: prefs }, "Vos préférences sont enregistrées. Merci.");
        }}
      >
        <section className="m-card" style={{ flex: "2 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
          <h2 className="m-lab">Notifications, par canal</h2>
          {CANAUX.map((c) => (
            <label key={c.cle} className="m-switch f-reglage">
              <span style={{ fontWeight: 600 }}>
                {c.libelle}
                <small style={{ display: "block", color: "var(--ink2)", fontSize: 12, fontWeight: 400 }}>{c.detail}</small>
              </span>
              <input
                type="checkbox"
                checked={prefs[c.cle]}
                disabled={c.cle === "plateforme"}
                onChange={(e) => setPrefs({ ...prefs, [c.cle]: e.target.checked })}
              />
            </label>
          ))}
          {espace === "etablissement" && etab.scolaire ? (
            <p className="m-info" role="note">
              Ces canaux vous concernent, vous. Vos élèves ne reçoivent jamais de SMS ni de WhatsApp : les rappels passent par l&apos;école.
            </p>
          ) : null}
          <div className="m-champ">
            <label htmlFor={idResume}>Rythme des e-mails</label>
            <select id={idResume} className="m-in" value={prefs.resume} onChange={(e) => setPrefs({ ...prefs, resume: e.target.value as Preferences["resume"] })}>
              <option value="immediat">Un e-mail à chaque nouvelle</option>
              <option value="quotidien">Un résumé par jour, à 8 h</option>
            </select>
          </div>
          <button type="submit" className="m-btn m-btn--accent" style={{ alignSelf: "flex-start" }} disabled={!change}>
            Enregistrer mes préférences
          </button>
        </section>
        <aside style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="m-champ">
              <label htmlFor={idLangue}>Langue</label>
              <select id={idLangue} className="m-in" value="fr" disabled aria-describedby={`${idLangue}-aide`}>
                <option value="fr">Français</option>
              </select>
              <p className="m-aide" id={`${idLangue}-aide`}>
                Le pilote est en français. D&apos;autres langues viendront avec les retours des établissements.
              </p>
            </div>
          </section>
          <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className="m-lab">Quitter la plateforme</p>
            <p className="m-note">Sur un ordinateur partagé, pensez à vous déconnecter.</p>
            <Link href="/connexion" className="m-btn" style={{ alignSelf: "flex-start" }}>
              <Icon name="sortie" size={16} />
              Se déconnecter
            </Link>
          </section>
        </aside>
      </form>
    </>
  );
}
