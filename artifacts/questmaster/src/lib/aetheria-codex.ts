// Aetheria Codex: pure selectors and data validation. The Codex only ever reads
// the canonical Aetheria catalogues (aetheria-data.ts) — never another system's.

import {
  AFFINITIES, CLASSES, RACES, findInvalidAffinities,
  type AetheriaClass, type AetheriaRace, type ClassTier, type RaceClassAffinity,
} from "./aetheria-data";
import { CLASS_MATCHUPS, MATCHUP_LOOPS } from "./aetheria-matchups";

export type ClassTierFilter = "all" | ClassTier;

const normalise = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const matches = (query: string, ...fields: (string | undefined)[]) => {
  const q = normalise(query);
  return !q || fields.some((f) => f && normalise(f).includes(q));
};

/** Root classes for a tier filter and a search text (name, tagline, role, play style). */
export function filterAetheriaClasses(tier: ClassTierFilter, query = ""): AetheriaClass[] {
  return CLASSES.filter((c) => (tier === "all" || c.tier === tier)
    && matches(query, c.name, c.tagline, c.description, c.primaryStat, c.secondaryStat, ...c.playstyle));
}

/** Root races for a search text (name, tagline, element). */
export function filterAetheriaRaces(query = ""): AetheriaRace[] {
  return RACES.filter((r) => matches(query, r.name, r.tagline, r.element, r.category));
}

/** Exact count of root classes per tier. */
export function aetheriaClassCounts(): Record<ClassTierFilter, number> {
  return {
    all: CLASSES.length,
    core: CLASSES.filter((c) => c.tier === "core").length,
    advanced: CLASSES.filter((c) => c.tier === "advanced").length,
  };
}

/** Race/class affinities of a class, with the race resolved; invalid entries are skipped. */
export function affinitiesOfClass(classId: string): { affinity: RaceClassAffinity; race: AetheriaRace }[] {
  return AFFINITIES.flatMap((affinity) => {
    const race = RACES.find((r) => r.id === affinity.raceId);
    return affinity.classId === classId && race ? [{ affinity, race }] : [];
  });
}

export interface CodexIssue {
  kind: "affinity" | "class-relation" | "class-triangle" | "duplicate-id" | "foreign-catalogue";
  ref: string;
  detail: string;
}

/**
 * Reports every reference of the Aetheria Codex that does not resolve inside the
 * Aetheria catalogues. `foreign` lists names owned by another system (classes,
 * outfits…) that must never be an Aetheria root entry. Nothing is corrected.
 */
export function validateAetheriaCodex(foreign: { classNames?: string[]; raceNames?: string[] } = {}): CodexIssue[] {
  const issues: CodexIssue[] = [];
  const classIds = new Set(CLASSES.map((c) => c.id));

  for (const [label, list] of [["race", RACES], ["classe", CLASSES]] as const) {
    const seen = new Set<string>();
    for (const item of list) {
      if (seen.has(item.id)) issues.push({ kind: "duplicate-id", ref: item.id, detail: `Identifiant de ${label} en double.` });
      seen.add(item.id);
    }
  }
  for (const a of findInvalidAffinities()) {
    issues.push({
      kind: "affinity", ref: `${a.raceId}/${a.classId}`,
      detail: `Affinité n°${a.index} invalide : ${a.invalid.join(", ")}.`,
    });
  }
  for (const m of CLASS_MATCHUPS) {
    if (!classIds.has(m.classId)) issues.push({ kind: "class-relation", ref: m.classId, detail: "Classe absente du catalogue." });
    for (const r of [...m.strengths, ...m.weaknesses, ...(m.specialRelations ?? [])]) {
      if (!classIds.has(r.againstClassId)) {
        issues.push({ kind: "class-relation", ref: `${m.classId}>${r.againstClassId}`, detail: "Classe adverse absente du catalogue." });
      }
    }
  }
  for (const loop of MATCHUP_LOOPS) {
    for (const id of loop.loop) {
      if (!classIds.has(id)) issues.push({ kind: "class-triangle", ref: `${loop.id}:${id}`, detail: "Classe absente du catalogue." });
    }
  }
  const foreignClasses = new Set((foreign.classNames ?? []).map(normalise));
  for (const c of CLASSES) {
    if (foreignClasses.has(normalise(c.name))) {
      issues.push({ kind: "foreign-catalogue", ref: c.id, detail: "Nom de classe appartenant à un autre système." });
    }
  }
  const foreignRaces = new Set((foreign.raceNames ?? []).map(normalise));
  for (const r of RACES) {
    if (foreignRaces.has(normalise(r.name))) {
      issues.push({ kind: "foreign-catalogue", ref: r.id, detail: "Nom de race appartenant à un autre système." });
    }
  }
  return issues;
}
