"use client";

// Rôle de démonstration dans l'espace Fondation, mémorisé dans le navigateur.
// Chaque rôle est porté par une personne de l'équipe : changer de rôle, c'est se mettre à sa place.
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { RoleFondation } from "./monde";

const CLE = "fm-role";
export const ROLE_PAR_DEFAUT: RoleFondation = "fondation_admin";

const Ctx = createContext<{ role: RoleFondation; choisir: (r: RoleFondation) => void }>({
  role: ROLE_PAR_DEFAUT,
  choisir: () => {},
});

export function RoleDemo({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<RoleFondation>(ROLE_PAR_DEFAUT);
  useEffect(() => {
    try {
      const r = localStorage.getItem(CLE) as RoleFondation | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture du choix mémorisé après hydratation
      if (r) setRole(r);
    } catch {}
  }, []);
  const choisir = useCallback((r: RoleFondation) => {
    setRole(r);
    try {
      localStorage.setItem(CLE, r);
    } catch {}
  }, []);
  return <Ctx.Provider value={{ role, choisir }}>{children}</Ctx.Provider>;
}

export const useRole = () => useContext(Ctx);
