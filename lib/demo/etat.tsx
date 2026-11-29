"use client";

// État de la démonstration, côté navigateur : contexte React, réducteur et sauvegarde locale.
// Initialisé depuis lib/demo/monde.ts. Les écrans lisent le monde avec useMonde() et
// décident avec useDecider(), qui renvoie un message de succès annulable pendant 5 secondes.
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { mondeInitial, type Monde } from "./monde";
import { reducteur, type ActionAvecActeur } from "./actions";

const CLE = "fm-demo-v3";

type Toast = { id: number; texte: string; precedent?: Monde };

type Contexte = {
  monde: Monde;
  dispatch: (a: ActionAvecActeur) => void;
  toast: Toast | null;
  montrer: (texte: string, precedent?: Monde) => void;
  annuler: () => void;
  fermerToast: () => void;
};

const Ctx = createContext<Contexte | null>(null);

export function EtatDemo({ children }: { children: React.ReactNode }) {
  const [monde, dispatchBrut] = useReducer(reducteur, undefined, mondeInitial);
  const [toast, setToast] = useState<Toast | null>(null);
  const charge = useRef(false);
  const minuteur = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sauvegarde à chaque changement (déclarée avant la lecture : le premier rendu n'écrase rien).
  useEffect(() => {
    if (!charge.current) return;
    try {
      localStorage.setItem(CLE, JSON.stringify(monde));
    } catch {}
  }, [monde]);

  // Lecture de la sauvegarde locale après l'hydratation (le rendu serveur part du monde initial).
  useEffect(() => {
    try {
      const brut = localStorage.getItem(CLE);
      if (brut) dispatchBrut({ type: "restaurer", monde: JSON.parse(brut) as Monde });
    } catch {}
    charge.current = true;
  }, []);

  // Une autre fenêtre de la démo a changé l'état : on suit.
  useEffect(() => {
    const ecoute = (e: StorageEvent) => {
      if (e.key !== CLE) return;
      if (!e.newValue) dispatchBrut({ type: "reinitialiser" });
      else dispatchBrut({ type: "restaurer", monde: JSON.parse(e.newValue) as Monde });
    };
    window.addEventListener("storage", ecoute);
    return () => window.removeEventListener("storage", ecoute);
  }, []);

  const fermerToast = useCallback(() => {
    if (minuteur.current) clearTimeout(minuteur.current);
    setToast(null);
  }, []);

  const montrer = useCallback((texte: string, precedent?: Monde) => {
    if (minuteur.current) clearTimeout(minuteur.current);
    setToast({ id: Date.now(), texte, precedent });
    minuteur.current = setTimeout(() => setToast(null), precedent ? 5000 : 4000);
  }, []);

  const annuler = useCallback(() => {
    setToast((t) => {
      if (t?.precedent) dispatchBrut({ type: "restaurer", monde: t.precedent });
      return null;
    });
  }, []);

  const valeur = useMemo(
    () => ({ monde, dispatch: dispatchBrut, toast, montrer, annuler, fermerToast }),
    [monde, toast, montrer, annuler, fermerToast],
  );
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>;
}

function useCtx() {
  const c = useContext(Ctx);
  if (!c) throw new Error("EtatDemo manquant autour de cet écran");
  return c;
}

export const useMonde = () => useCtx().monde;
export const useToast = () => {
  const { toast, annuler, fermerToast } = useCtx();
  return { toast, annuler, fermerToast };
};

/** Applique une décision, puis affiche un message de succès avec « Annuler » pendant 5 secondes. */
export function useDecider() {
  const { monde, dispatch, montrer } = useCtx();
  return useCallback(
    (action: ActionAvecActeur, message: string) => {
      const avant = monde;
      dispatch(action);
      montrer(message, avant);
    },
    [monde, dispatch, montrer],
  );
}

/** Message de succès sans décision (téléchargement, impression). */
export function useMessage() {
  return useCtx().montrer;
}

/** Action silencieuse (lecture d'une notification, case cochée). */
export function useDispatch() {
  return useCtx().dispatch;
}

export function useReinitialiser() {
  const { dispatch, montrer } = useCtx();
  return useCallback(() => {
    try {
      localStorage.removeItem(CLE);
    } catch {}
    dispatch({ type: "reinitialiser" });
    montrer("La démonstration repart de zéro.");
  }, [dispatch, montrer]);
}
