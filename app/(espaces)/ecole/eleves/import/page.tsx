import type { Metadata } from "next";
import { ImportEleves } from "@/components/ecole/import";

export const metadata: Metadata = { title: "Importer des élèves" };

// Maquette de référence : design/screens/ecole__EcoleImport.jpg
export default function PageImport() {
  return (
    <>
      <header className="m-head">
        <div>
          <p className="m-eye">Vos élèves</p>
          <h1 className="m-h1">Importer la liste de vos élèves</h1>
          <p className="m-sous">Un fichier CSV, et vos élèves sont prêts pour la prochaine session.</p>
        </div>
      </header>
      <ImportEleves />
    </>
  );
}
