"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Intent = "project" | "question";

type Selection = {
  services: ReadonlySet<string>;
  toggleService: (value: string) => boolean;
  setService: (value: string, on: boolean) => void;
  intent: Intent;
  setIntent: (intent: Intent) => void;
};

const Ctx = createContext<Selection | null>(null);

/** Shares picked services and form intent between the service rows and the contact form. */
export function SelectionProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<ReadonlySet<string>>(() => new Set());
  const [intent, setIntent] = useState<Intent>("project");

  const setService = (value: string, on: boolean) =>
    setServices((prev) => {
      const next = new Set(prev);
      if (on) next.add(value);
      else next.delete(value);
      return next;
    });

  const toggleService = (value: string) => {
    const on = !services.has(value);
    setService(value, on);
    return on;
  };

  return (
    <Ctx.Provider value={{ services, toggleService, setService, intent, setIntent }}>
      {children}
    </Ctx.Provider>
  );
}

export function useSelection() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSelection must be used inside <SelectionProvider>");
  return ctx;
}
