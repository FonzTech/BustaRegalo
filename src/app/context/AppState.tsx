import React, { createContext, useContext, useState } from "react";

export type AppPage = "PAGE_1" | "PAGE_2" | "PAGE_3" | "PAGE_4" | "PAGE_5";
export const PAGE_ORDER: AppPage[] = ["PAGE_1", "PAGE_2", "PAGE_3", "PAGE_4", "PAGE_5"];

export const EventType = Object.freeze({
  COMPLEANNO: "COMPLEANNO",
  MATRIMONIO: "MATRIMONIO",
  BATTESIMO:  "BATTESIMO",
  ALTRO:      "ALTRO",
} as const);
export type EventType = typeof EventType[keyof typeof EventType];

export const ImportanceLevel = Object.freeze({
  MOLTO:      "MOLTO",
  ABBASTANZA: "ABBASTANZA",
  POCO:       "POCO",
} as const);
export type ImportanceLevel = typeof ImportanceLevel[keyof typeof ImportanceLevel];

export const Region = Object.freeze({
  NORD:   "NORD",
  CENTRO: "CENTRO",
  SUD:    "SUD",
} as const);
export type Region = typeof Region[keyof typeof Region];

interface AppStateContext {
  currentPage: AppPage;
  setPage: (page: AppPage) => void;
  selectedEvent: EventType | null;
  setSelectedEvent: (event: EventType | null) => void;
  importanceLevel: ImportanceLevel | null;
  setImportanceLevel: (level: ImportanceLevel | null) => void;
  selectedRegion: Region | null;
  setSelectedRegion: (region: Region | null) => void;
  resetSelections: () => void;
}

const AppStateContext = createContext<AppStateContext | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setPage] = useState<AppPage>("PAGE_1");
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [importanceLevel, setImportanceLevel] = useState<ImportanceLevel | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);

  function resetSelections() {
    setSelectedEvent(null);
    setImportanceLevel(null);
    setSelectedRegion(null);
  }

  return (
    <AppStateContext.Provider value={{ currentPage, setPage, selectedEvent, setSelectedEvent, importanceLevel, setImportanceLevel, selectedRegion, setSelectedRegion, resetSelections }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
