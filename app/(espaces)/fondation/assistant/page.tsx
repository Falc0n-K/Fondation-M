import type { Metadata } from "next";
import { Assistant } from "@/components/beta/assistant";

export const metadata: Metadata = { title: "Assistant" };

// Maquette de référence : design/screens/fondation__AssistantFondation.jpg
export default function AssistantFondation() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Votre assistant</p>
          <h1 className="m-h1">Trouvez une information en une question</h1>
          <p className="m-sous">
            L&apos;assistant répond à partir des données de la plateforme et vous donne le lien vers la page concernée.
          </p>
        </div>
      </header>
      <Assistant espace="fondation" />
    </>
  );
}
