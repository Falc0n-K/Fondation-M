import type { Metadata } from "next";
import Link from "next/link";
import { getEcran } from "@/lib/data";

export const metadata: Metadata = { title: "Fondation : administration, utilisateurs" };

// Maquette de référence : design/screens/fondation__AdminUtilisateurs.jpg
export default async function AdminUtilisateurs() {
  const d = await getEcran("AdminUtilisateurs");
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Les coulisses de la plateforme</p>
          <h1 className="m-h1">Administration</h1>
          <p className="m-sous">
            Comptes, rôles, validations et santé de la plateforme. Réservé aux administrateurs de la
            Fondation.
          </p>
        </div>
        <div className="m-btns">
          <Link href="/fondation/administration" className="m-btn">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
            </svg>
            Exporter
          </Link>
          <Link href="/fondation/administration" className="m-btn m-btn--accent m-btn--petit">
            Inviter un utilisateur
          </Link>
        </div>
      </header>
      <div className="m-tabs" role="tablist">
        <Link href="/fondation/administration" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="true">
            Utilisateurs
          </button>
        </Link>
        <Link href="/fondation/administration/validations" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Validations <i>6</i>
          </button>
        </Link>
        <Link href="/fondation/administration/parametres" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Paramètres
          </button>
        </Link>
        <Link href="/fondation/administration/parametres" style={{ display: "inline-flex" }}>
          <button role="tab" aria-selected="false">
            Journal d'activité
          </button>
        </Link>
      </div>
      <div className="ad-sys">
        {d.cards.map((x, i) => (
          <div key={i} className="m-card">
            <p className="m-lab">{x.lab}</p>
            <p className="m-big" style={x.styleP}>
              {x.big}
            </p>
            <p className="m-note">{x.note}</p>
          </div>
        ))}
        <div className="m-card">
          <p className="m-lab">État de la plateforme</p>
          <p style={{ fontWeight: "700", marginTop: "6px" }}>
            <span className="ad-g" />
            Tout fonctionne
          </p>
          <p className="m-note">E-mails, SMS et WhatsApp opérationnels</p>
        </div>
      </div>
      <div className="m-card">
        <div className="m-toolbar" style={{ marginBottom: "12px" }}>
          <label className="m-search">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input placeholder="Rechercher un nom, une structure" />
          </label>
          <div className="m-pills">
            {d.boutons.map((x, i) => (
              <button key={i} aria-pressed={x.presse}>
                {x.bouton}
              </button>
            ))}
          </div>
        </div>
        <div className="m-table-wrap">
          <table className="m-table ad-t">
            <thead>
              <tr>
                <th>Utilisateur</th>
                <th>Rôle</th>
                <th>Statut</th>
                <th>Dernière connexion</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span className="m-who">
                    <span className="m-av  ">MS</span>
                    <span>
                      Moussa Sarr<span className="m-sub">UGB</span>
                    </span>
                  </span>
                </td>
                <td>Référent université</td>
                <td>
                  <span className="m-st m-ok">Actif</span>
                </td>
                <td>Aujourd'hui</td>
                <td>
                  <Link href="/fondation/administration" className="m-btn m-btn--petit">
                    Gérer
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="m-who">
                    <img className="m-av m-av--t " src="/images/intervenants/baila.jpg" alt="Baïla Diallo" />
                    <span>
                      Baïla Diallo<span className="m-sub">Indépendant</span>
                    </span>
                  </span>
                </td>
                <td>Tisseur de destin</td>
                <td>
                  <span className="m-st m-ok">Actif</span>
                </td>
                <td>Hier</td>
                <td>
                  <Link href="/fondation/administration" className="m-btn m-btn--petit">
                    Gérer
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="m-who">
                    <span className="m-av m-av--j ">FK</span>
                    <span>
                      Fatou Kane<span className="m-sub">Teranga Digital</span>
                    </span>
                  </span>
                </td>
                <td>Entreprise</td>
                <td>
                  <span className="m-st m-ok">Actif</span>
                </td>
                <td>Hier</td>
                <td>
                  <Link href="/fondation/administration" className="m-btn m-btn--petit">
                    Gérer
                  </Link>
                </td>
              </tr>
              <tr>
                <td>
                  <span className="m-who">
                    <img className="m-av  " src="/images/intervenants/khady.jpg" alt="Khady Ba" />
                    <span>
                      Khady Ba<span className="m-sub">Ross Béthio</span>
                    </span>
                  </span>
                </td>
                <td>Tisseur de destin</td>
                <td>
                  <span className="m-st m-alerte">En validation</span>
                </td>
                <td>Jamais</td>
                <td>
                  <Link href="/fondation/administration" className="m-btn m-btn--petit">
                    Gérer
                  </Link>
                </td>
              </tr>
              {d.lignes.map((x, i) => (
                <tr key={i}>
                  <td>
                    <span className="m-who">
                      <span className={x.classeAv}>{x.utilisateur}</span>
                      <span>
                        {x.utilisateur2}
                        <span className="m-sub">{x.utilisateur3}</span>
                      </span>
                    </span>
                  </td>
                  <td>{x.role}</td>
                  <td>
                    <span className={x.classeSt}>{x.statut}</span>
                  </td>
                  <td>{x.derniereConnexion}</td>
                  <td>
                    <Link href="/fondation/administration" className="m-btn m-btn--petit">
                      Gérer
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="m-pag">
          <span>8 sur 186</span>
          <div>
            <button className="m-btn m-btn--petit">Précédent</button>
            <button className="m-btn m-btn--petit">Suivant</button>
          </div>
        </div>
      </div>
    </>
  );
}
