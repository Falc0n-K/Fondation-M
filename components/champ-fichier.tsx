"use client";

// Dépôt de fichier en français, aux couleurs Astre : le champ natif (« Choose File ») reste accessible
// au clavier et aux lecteurs d'écran, mais visuellement remplacé par une zone claire.
import { useId } from "react";
import { Icon } from "./icons";

type Props = {
  id?: string;
  libelle: string;
  accept: string;
  /** Nom du fichier choisi, s'il y en a un */
  nom?: string;
  aide?: string;
  onFichier: (f: File) => void;
};

export function ChampFichier({ id, libelle, accept, nom, aide, onFichier }: Props) {
  const auto = useId();
  const champ = id ?? auto;
  return (
    <div className="m-champ">
      <label htmlFor={champ}>{libelle}</label>
      <label htmlFor={champ} className="cf-zone">
        <Icon name="supports" size={18} />
        <span>
          <b>{nom ? nom : "Choisir un fichier"}</b>
          <small>{nom ? "Cliquez pour le remplacer" : "ou déposez-le ici"}</small>
        </span>
        <input
          id={champ}
          className="cf-input"
          type="file"
          accept={accept}
          aria-describedby={aide ? `${champ}-aide` : undefined}
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (f) onFichier(f);
          }}
        />
      </label>
      {aide ? (
        <p className="m-aide" id={`${champ}-aide`}>
          {aide}
        </p>
      ) : null}
    </div>
  );
}
