import { ReactNode } from "react";
import { CardsProvider } from "./cards";

export function AppProvider({ children }: { children: ReactNode }) {
  return (
      <CardsProvider>
        {children}
      </CardsProvider>
  );
}