import { createContext, useContext } from "react";
import type { UiActions } from "./uiActions";

const UiActionsContext = createContext<UiActions | null>(null);

export function UiActionsProvider({
  value,
  children,
}: {
  value: UiActions;
  children: React.ReactNode;
}) {
  return <UiActionsContext.Provider value={value}>{children}</UiActionsContext.Provider>;
}

export function useUiActions() {
  const ctx = useContext(UiActionsContext);
  if (!ctx) throw new Error("useUiActions must be used within UiActionsProvider");
  return ctx;
}
