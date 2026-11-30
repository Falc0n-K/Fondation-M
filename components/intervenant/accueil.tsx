"use client";

import Link from "next/link";
import { ContactFondation, StatutDemande, VisageEtab, VisageMembre } from "@/components/demo";
import { Icon } from "@/components/icons";
import { useMonde } from "@/lib/demo/etat";
import { dateCourte, dateLongue, echeance, heure, nombre, versMs } from "@/lib/dates";
import * as M from "@/lib/moteur";
import { Vide } from "@/components/etats";

export const MOI = "baila";

/** Ce que les jeunes retiennent du tisseur, et le merci signé par la Fondation. */
export function Gratitude({ tisseurId }: { tisseurId: string }) {
  const m = useMonde();
  const t = M.tisseur(m, tisseurId)!;
  const derniere = M.sessionsTenues(m, { tisseurId }).sort((a, b) => versMs(b.debut) - versMs(a.debut))[0];
  if (!derniere) return null;
  const phrases = m.phrases.filter((p) => M.session(m, p.sessionId)?.tisseurId === tisseurId).slice(0, 3);
  const awa = M.contactFondation(m);
  const e = M.etablissement(m, derniere.etablissementId);
  return (
    <section className="m-card" style={{ display: "flex", flexDirection: "column", gap: 14 }} aria-labelledby="gratitude">
      <div className="m-hd">
        <p className="m-lab" id="gratitude">
          Ce que les jeunes retiennent de vous
        </p>
        <Link href="/intervenant/partager" className="m-btn m-btn--petit">
          Voir mon impact
        </Link>
      </div>
      <p>
        Dernière session : « {derniere.theme} », {e.sigle}, {dateCourte(derniere.debut, false)}. {derniere.presents} jeunes présents
        {M.nbAvis(derniere) >= 5 ? `, note ${M.note1(M.noteMoyenne([derniere]))} sur 5` : ""}.
      </p>
      {phrases.map((p) => (
        <blockquote key={p.texte} className="m-quote" style={{ margin: 0 }}>
          « {p.texte} » <small style={{ display: "block", color: "var(--ink2)" }}>Un jeune, de façon anonyme</small>
        </blockquote>
      ))}
      {derniere.remerciement ? (
        <div className="m-merci">
          <b>Un mot de {M.referentDe(m, e.id).affichage}, relayé par la Fondation</b>
          <p>« {derniere.remerciement} »</p>
        </div>
      ) : null}
      <div className="m-merci" style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <VisageMembre p={awa} decoratif />
        <p>
          « Merci {t.prenom}. Chaque heure que vous donnez change la façon dont un jeune regarde son avenir. » <b>{M.nomComplet(awa)}, pour toute l&apos;équipe de la Fondation</b>
        </p>
      </div>
    </section>
  );
}

// Maquette de référence : design/screens/intervenant__IntAccueil.jpg
export function AccueilIntervenant() {
  const m = useMonde();
  const t = M.tisseur(m, MOI)!;
  const s = M.statsTisseur(m, MOI);
  const props = m.demandes.filter((d) => d.statut === "proposee" && d.tisseurId === MOI).sort((a, b) => versMs(a.date) - versMs(b.date));
  const prochaines = M.sessionsAVenir(m, { tisseurId: MOI });
  const p = prochaines[0];
  const etapes = M.etapesTisseur(m, MOI);
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Bienvenue</p>
          <h1 className="m-h1">Bienvenue Monsieur {t.nom}, merci pour votre engagement au quotidien</h1>
          <p className="m-sous">
            Grâce à vous, {nombre(s.jeunes)} jeunes ont découvert votre métier depuis {t.engageDepuis ? dateCourte(t.engageDepuis, false).replace(/\.$/, "") : "votre arrivée"}.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/intervenant/propositions" className="m-btn m-btn--accent">
            {props.length ? `Répondre aux propositions (${props.length})` : "Voir mes propositions"}
          </Link>
        </div>
      </header>
      {etapes.length ? (
        <div className="m-fete" role="note">
          <Icon name="coeur" size={22} />
          <div>
            <b>{etapes[etapes.length - 1].titre}</b>
            <p>{etapes[etapes.length - 1].texte}</p>
          </div>
        </div>
      ) : null}
      <div className="m-kpis">
        <Link href="/intervenant/propositions" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Propositions en attente</p>
          <p className="m-big">{props.length}</p>
          <p className="m-evol">Réponse souhaitée sous 48 h</p>
        </Link>
        <Link href="/intervenant/sessions" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Rencontres animées</p>
          <p className="m-big">{s.sessions}</p>
          <p className="m-evol">Dans {s.etablissements} établissements</p>
        </Link>
        <Link href="/intervenant/partager" className="m-card m-kpi2 carte-lien">
          <p className="m-lab">Jeunes inspirés</p>
          <p className="m-big">{nombre(s.jeunes)}</p>
          <p className="m-evol">Note moyenne {M.note1(s.note)} sur 5</p>
        </Link>
      </div>
      <div className="m-grid" style={{ alignItems: "flex-start" }}>
        <div style={{ flex: "2 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <section className="m-card">
            <div className="m-hd">
              <p className="m-lab">Les établissements qui comptent sur vous</p>
              <Link href="/intervenant/propositions" className="m-btn m-btn--petit">
                Toutes les propositions
              </Link>
            </div>
            {props.length === 0 ? (
              <Vide titre="Aucune proposition en attente" texte="La Fondation vous écrit dès qu'un établissement a besoin de vous. Des disponibilités à jour l'aident à penser à vous." action={{ libelle: "Mettre à jour mon profil", href: "/intervenant/profil" }} />
            ) : null}
            {props.map((d) => {
              const e = M.etablissement(m, d.etablissementId);
              const ech = M.echeanceDemande(d);
              return (
                <div className="m-ligne carte-cliquable" key={d.id}>
                  <VisageEtab e={e} decoratif />
                  <p className="m-n">{e.sigle}</p>
                  <p className="m-t">
                    {d.theme}, {dateCourte(d.date)}
                  </p>
                  <p className="m-t m-alerte" style={{ flex: "0 0 auto" }}>
                    {ech ? `Réponse ${echeance(ech)}` : ""}
                  </p>
                  <Link href={`/intervenant/propositions?d=${d.id}`} className="m-btn m-btn--petit lien-carte" aria-label={`Répondre à ${e.sigle}, ${d.theme}`}>
                    Répondre
                  </Link>
                </div>
              );
            })}
          </section>
          <Gratitude tisseurId={MOI} />
        </div>
        <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 20 }}>
          {p ? (
            <section className="m-card m-insight">
              <p className="m-lab">Votre prochaine session</p>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                <b style={{ font: "800 20px/26px var(--font-schibsted),sans-serif" }}>{p.theme}</b>
                <p>
                  {dateLongue(p.debut)} à {heure(p.fin)}
                </p>
                <p className="m-note">
                  {M.etablissement(m, p.etablissementId).nom}, {p.lieu}
                </p>
                <p className="m-note">
                  {p.public}
                  {p.mineurs ? `, ${p.inscrits} élèves. Un adulte de l'école est présent.` : M.demande(m, p.demandeId) ? `, ${M.demande(m, p.demandeId)!.places} places` : ""}
                </p>
                <StatutDemande code={M.demande(m, p.demandeId)!.statut} />
                <Link href="/intervenant/supports" className="m-btn m-btn--petit" style={{ alignSelf: "flex-start" }}>
                  Préparer la session
                </Link>
              </div>
            </section>
          ) : null}
          <ContactFondation de={M.nomComplet(t)} cote="tisseur" auteurId={t.id} />
        </div>
      </div>
    </>
  );
}
