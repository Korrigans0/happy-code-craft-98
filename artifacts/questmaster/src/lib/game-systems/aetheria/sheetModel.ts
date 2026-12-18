// Aetheria character sheet model: pure read/write helpers shared by the sheet
// and its tests. Storage lives in characters.system_data; the historical JSON
// kept in `inventory` and the legacy columns are read as fallbacks only, so old
// characters open with all their data and are never rewritten in bulk.

import { CLASSES, GAME_RULES, RACES } from "@/lib/aetheria-data";

export const AETHERIA_STAT_KEYS = ["FOR", "AGI", "ESP", "END"] as const;
export type AetheriaStatKey = (typeof AETHERIA_STAT_KEYS)[number];

export const AETHERIA_STAT_MIN = GAME_RULES.characteristics.creation.minPerStat;
export const AETHERIA_STAT_MAX = GAME_RULES.characteristics.progression.capAdvanced;
export const AETHERIA_MAX_LEVEL = GAME_RULES.maxLevel;
export const AETHERIA_DEFENSE_CAP = GAME_RULES.defenses.physical.cap;
export const AETHERIA_PE_BASE = 5;
export const AETHERIA_WEAPON_DICE = ["1d6", "1d8", "1d10"] as const;
export const AETHERIA_INVENTORY_MIN_LINES = 8;

/** Legacy column mirrored by each characteristic (read by tokens and old views). */
export const AETHERIA_STAT_COLUMN: Record<AetheriaStatKey, string> = {
  FOR: "strength",
  AGI: "dexterity",
  ESP: "intelligence",
  END: "constitution",
};

export interface AetheriaWeapon { name: string; die: string; bonus: string }

export interface AetheriaSheetData {
  name: string;
  race: string;
  className: string;
  subclass: string;
  level: number;
  backstory: string;
  ambition: string;
  fear: string;
  bond: string;
  hp: number;
  maxHp: number;
  pe: number;
  stats: Record<AetheriaStatKey, number>;
  redPhy: string;
  redMag: string;
  weapons: [AetheriaWeapon, AetheriaWeapon];
  armor: { type: string; reduction: string; effect: string };
  skills: [string, string];
  companion: { name: string; type: string; effect: string };
  classSkills: { current: string; evolution: string; choices: [string, string, string] };
  inventory: string[];
  gold: number;
  notes: string;
}

type AnyRecord = Record<string, any>;

const str = (...values: unknown[]): string => {
  for (const v of values) {
    if (typeof v === "string") return v;
    if (typeof v === "number" && Number.isFinite(v)) return String(v);
  }
  return "";
};

const num = (fallback: number, ...values: unknown[]): number => {
  for (const v of values) {
    if (v === null || v === undefined || v === "") continue;
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return fallback;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Aetheria uses the characteristic itself as the modifier. */
export function aetheriaModifier(value: number): number {
  return value;
}

/** Maximum energy points: 5 + Esprit. */
export function aetheriaPeMax(esprit: number): number {
  return Math.max(0, AETHERIA_PE_BASE + esprit);
}

/** Defence set by the rules: 10 + characteristic, never above the cap. Armour only reduces damage. */
export function aetheriaDefense(stat: number): number {
  return Math.min(AETHERIA_DEFENSE_CAP, 10 + stat);
}

/** Physical defence follows Agilité, magical defence follows Esprit. */
export function aetheriaDefenses(stats: Record<AetheriaStatKey, number>): { phy_def: number; mag_def: number } {
  return { phy_def: aetheriaDefense(stats.AGI), mag_def: aetheriaDefense(stats.ESP) };
}

export function clampStat(value: number): number {
  return clamp(Math.round(value), AETHERIA_STAT_MIN, AETHERIA_STAT_MAX);
}

/** A character already above the rule's maximum level is never demoted. */
export function clampLevel(value: number, storedLevel = 1): number {
  return clamp(Math.round(value), 1, Math.max(AETHERIA_MAX_LEVEL, storedLevel));
}

export function isStatOutOfRules(value: number): boolean {
  return value < AETHERIA_STAT_MIN || value > AETHERIA_STAT_MAX;
}

export const AETHERIA_RACE_NAMES: string[] = RACES.map((r) => r.name);
export const AETHERIA_CLASS_NAMES: string[] = CLASSES.map((c) => c.name);

/** Sub-classes of the catalogue for a class (its outfits); empty when none is defined. */
export function subclassOptions(className: string): string[] {
  return CLASSES.find((c) => c.name === className)?.outfits.map((o) => o.name) ?? [];
}

/** Options of a catalogue plus the stored value when the catalogue does not list it. */
export function withStoredValue(options: string[], stored: string): string[] {
  return stored && !options.includes(stored) ? [stored, ...options] : options;
}

/** Historical storage: Aetheria fields serialised as JSON in `inventory`. */
export function readLegacyInventoryJson(character: AnyRecord | null | undefined): AnyRecord | null {
  try {
    const parsed = JSON.parse(character?.inventory || "");
    return parsed && parsed.__aetheria === true ? parsed : null;
  } catch {
    return null;
  }
}

function padInventory(lines: unknown): string[] {
  const list = Array.isArray(lines) ? lines.map((l) => str(l)) : [];
  while (list.length < AETHERIA_INVENTORY_MIN_LINES) list.push("");
  return list;
}

/** Reads a sheet: system_data first, then the legacy inventory JSON, then legacy columns. */
export function readAetheriaSheet(character: AnyRecord | null | undefined): AetheriaSheetData {
  const c = character ?? {};
  const isNew = !c.id;
  const sys: AnyRecord = (c.system_data as AnyRecord) ?? {};
  const ae: AnyRecord = sys.aetheria ?? {};
  const legacy: AnyRecord = readLegacyInventoryJson(c) ?? {};
  const storedStats: AnyRecord = sys.stats ?? {};
  const resources: AnyRecord = sys.resources ?? {};

  const stats = {} as Record<AetheriaStatKey, number>;
  for (const key of AETHERIA_STAT_KEYS) {
    stats[key] = num(0, storedStats[key], isNew ? 0 : c[AETHERIA_STAT_COLUMN[key]]);
  }

  const weapons = (Array.isArray(ae.weapons) ? ae.weapons : []) as AnyRecord[];
  const choices = (Array.isArray(ae.classSkills?.choices) ? ae.classSkills.choices : []) as unknown[];
  const skills = (Array.isArray(ae.skills) ? ae.skills : []) as unknown[];

  return {
    name: str(c.name),
    race: str(c.race) || AETHERIA_RACE_NAMES[0],
    className: str(c.class) || AETHERIA_CLASS_NAMES[0],
    subclass: str(c.subclass),
    level: num(1, c.level),
    backstory: str(c.backstory),
    ambition: str(c.personality_traits),
    fear: str(c.flaws),
    bond: str(c.bonds),
    hp: num(10, c.hp),
    maxHp: num(10, c.max_hp),
    pe: num(0, resources.pe, legacy.pe),
    stats,
    redPhy: str(ae.reduction?.physical, legacy.redPhys),
    redMag: str(ae.reduction?.magical, legacy.redMag),
    weapons: [
      {
        name: str(weapons[0]?.name, legacy.armePrincipale),
        die: str(weapons[0]?.die, legacy.armePrincipaleType) || "1d8",
        bonus: str(weapons[0]?.bonus, legacy.armePrincipaleBonus),
      },
      {
        name: str(weapons[1]?.name, legacy.armeSecondaire),
        die: str(weapons[1]?.die, legacy.armeSecondaireType) || "1d6",
        bonus: str(weapons[1]?.bonus, legacy.armeSecondaireBonus),
      },
    ],
    armor: {
      type: str(ae.armor?.type, legacy.armureType),
      reduction: str(ae.armor?.reduction, legacy.armureReduction),
      effect: str(ae.armor?.effect, legacy.armureEffet),
    },
    skills: [str(skills[0], legacy.competence1), str(skills[1], legacy.competence2)],
    companion: {
      name: str(ae.companion?.name, legacy.familierNom),
      type: str(ae.companion?.type, legacy.familierType),
      effect: str(ae.companion?.effect, legacy.familierEffet),
    },
    classSkills: {
      current: str(ae.classSkills?.current, legacy.capacitesActuelles),
      evolution: str(ae.classSkills?.evolution, legacy.evolution),
      choices: [
        str(choices[0], legacy.choix1),
        str(choices[1], legacy.choix2),
        str(choices[2], legacy.choix3),
      ],
    },
    inventory: padInventory(ae.inventory ?? legacy.inventaireItems),
    gold: num(0, c.gold),
    notes: str(c.appearance),
  };
}

/**
 * Full save patch for a sheet. Unknown system_data keys are preserved, the
 * legacy `inventory` column is never touched, and the legacy columns read by
 * tokens and other views mirror the sheet.
 */
export function buildAetheriaPatch(character: AnyRecord | null | undefined, sheet: AetheriaSheetData): AnyRecord {
  const sys: AnyRecord = (character?.system_data as AnyRecord) ?? {};
  const defenses = aetheriaDefenses(sheet.stats);
  const patch: AnyRecord = {
    name: sheet.name.trim() || "Nouveau personnage",
    race: sheet.race,
    class: sheet.className,
    subclass: sheet.subclass,
    level: sheet.level,
    backstory: sheet.backstory,
    personality_traits: sheet.ambition,
    flaws: sheet.fear,
    bonds: sheet.bond,
    hp: sheet.hp,
    max_hp: sheet.maxHp,
    armor_class: defenses.phy_def,
    gold: sheet.gold,
    appearance: sheet.notes,
    system_data: {
      ...sys,
      stats: { ...sheet.stats },
      defenses: { ...(sys.defenses ?? {}), ...defenses },
      resources: { ...(sys.resources ?? {}), pe: sheet.pe },
      aetheria: {
        ...(sys.aetheria ?? {}),
        reduction: { physical: sheet.redPhy, magical: sheet.redMag },
        weapons: sheet.weapons.map((w) => ({ ...w })),
        armor: { ...sheet.armor },
        skills: [...sheet.skills],
        companion: { ...sheet.companion },
        classSkills: { ...sheet.classSkills, choices: [...sheet.classSkills.choices] },
        inventory: [...sheet.inventory],
      },
    },
  };
  for (const key of AETHERIA_STAT_KEYS) patch[AETHERIA_STAT_COLUMN[key]] = sheet.stats[key];
  return patch;
}

/** Keys of `next` whose value differs from `prev`: only what changed is saved. */
export function diffPatch(prev: AnyRecord, next: AnyRecord): AnyRecord {
  const out: AnyRecord = {};
  for (const key of Object.keys(next)) {
    if (JSON.stringify(prev[key]) !== JSON.stringify(next[key])) out[key] = next[key];
  }
  return out;
}
