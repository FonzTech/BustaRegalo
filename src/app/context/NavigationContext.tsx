import { createContext, useContext } from "react";
import type { AppPage } from "./AppState";

interface NavigationContextType {
  navigate: (page: AppPage) => void;
  goBack: () => void;
  resetAndGoHome: () => void;
}

export const NavigationCtx = createContext<NavigationContextType | null>(null);

export function useNavigation() {
  const ctx = useContext(NavigationCtx);
  if (!ctx) throw new Error("useNavigation must be used within NavigationCtx.Provider");
  return ctx;
}
