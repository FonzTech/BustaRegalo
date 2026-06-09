import { EventType, ImportanceLevel, Region } from "../context/AppState";

const BASE_PRICE = 10;
const TIERS = [10, 15, 20, 25, 30, 50, 100] as const;

function eventMultiplier(event: EventType): number {
  switch (event) {
    case EventType.COMPLEANNO: return 1.0;
    case EventType.ALTRO:      return 1.5;
    case EventType.BATTESIMO:  return 2.2;
    case EventType.MATRIMONIO: return 3.0;
  }
}

function importanceMultiplier(level: ImportanceLevel): number {
  switch (level) {
    case ImportanceLevel.POCO:       return 0.75;
    case ImportanceLevel.ABBASTANZA: return 1.0;
    case ImportanceLevel.MOLTO:      return 1.25;
  }
}

function regionMultiplier(region: Region): number {
  switch (region) {
    case Region.NORD:   return 0.9;
    case Region.CENTRO: return 1.1;
    case Region.SUD:    return 1.25;
  }
}

/**
 * Phase 1: clamp to BASE_PRICE floor.
 * Phase 2: round up to nearest tier in [10,15,20,25,30,50,100];
 *          if clamped > 100, round up to next multiple of 50.
 */
export function getFinalRoundedGiftAmount(rawPrice: number): number {
  const clamped = Math.max(rawPrice, BASE_PRICE);

  if (clamped > 100) {
    return Math.ceil(clamped / 50) * 50;
  }

  return TIERS.find((tier) => tier >= clamped) ?? 100;
}

export function calculateGiftAmount(
  event: EventType,
  importance: ImportanceLevel,
  region: Region,
): number {
  const raw =
    BASE_PRICE *
    eventMultiplier(event) *
    importanceMultiplier(importance) *
    regionMultiplier(region);

  return getFinalRoundedGiftAmount(raw);
}
