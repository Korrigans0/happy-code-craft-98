import type { SystemDefinition, CalculationsAPI } from "./types";
import { genericStatModifier } from "./types";
import { CLASSES, RACES } from "../aetheria-data";
import {
  AETHERIA_DEFENSE_CAP, AETHERIA_MAX_LEVEL, AETHERIA_STAT_MAX, AETHERIA_STAT_MIN,
  aetheriaDefense, aetheriaPeMax,
} from "../game-systems/aetheria/sheetModel";

// Aetheria — système phare maison. Quatre caractéristiques utilisées directement
// comme modificateurs, défenses PHY/MAG plafonnées, PE = 5 + Esprit.
// Les PV max sont saisis sur la fiche (dé de vie par classe) : aucune formule ici.
const calculations: CalculationsAPI = {
  statModifier: genericStatModifier,
  maxHp: () => 10,
  initiative: ({ stats }) => stats.AGI ?? 0,
  attackBonus: ({ stats }) => stats.FOR ?? 0,
  defenses: ({ stats }) => ({
    phy_def: aetheriaDefense(stats.AGI ?? 0),
    mag_def: aetheriaDefense(stats.ESP ?? 0),
  }),
  derivedResources: ({ stats }) => ({ pe: aetheriaPeMax(stats.ESP ?? 0) }),
};

const stat = (key: string, label: string, longLabel: string) => ({
  key, label, longLabel, mode: "modifier" as const, default: 0, min: AETHERIA_STAT_MIN, max: AETHERIA_STAT_MAX,
});

export const AETHERIA_SYSTEM: SystemDefinition = {
  id: "Aetheria",
  label: "Aetheria",
  shortLabel: "AE",
  description: "Le système natif d'Aetheria VTT. Quatre caractéristiques, défenses PHY/MAG et points d'énergie.",
  emoji: "⚔️",
  featured: true,
  stats: [
    stat("FOR", "FOR", "Force"),
    stat("AGI", "AGI", "Agilité"),
    stat("ESP", "ESP", "Esprit"),
    stat("END", "END", "Endurance"),
  ],
  defenses: [
    { key: "phy_def", label: "Déf. PHY", hint: "Défense physique", default: 10, max: AETHERIA_DEFENSE_CAP },
    { key: "mag_def", label: "Déf. MAG", hint: "Défense magique", default: 10, max: AETHERIA_DEFENSE_CAP },
  ],
  resources: [
    { key: "hp", label: "PV", display: "bar", min: 0 },
    { key: "pe", label: "PE", hint: "Points d'énergie (max 5 + Esprit)", display: "bar", min: 0 },
  ],
  minLevel: 1,
  maxLevel: AETHERIA_MAX_LEVEL,
  raceLabel: "Race",
  races: RACES.map((r) => r.name),
  classLabel: "Classe",
  classes: CLASSES.map((c) => c.name),
  subclassLabel: "Sous-classe",
  subclassesByClass: Object.fromEntries(
    CLASSES.filter((c) => c.outfits.length > 0).map((c) => [c.name, c.outfits.map((o) => o.name)]),
  ),
  currency: "Or",
  speedUnit: "m",
  defaultRollHint: "1d20 + caractéristique",
  hasSpellcasting: false,
  hasTenues: true,
  hasSanity: false,
  hasAlignments: false,
  calculations,
  sheetComponent: "aetheria",
};
