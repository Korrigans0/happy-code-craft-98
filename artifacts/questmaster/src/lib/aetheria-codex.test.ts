import { describe, expect, test } from "bun:test";
import { AFFINITIES, CLASSES, RACES } from "@/lib/aetheria-data";
import {
  aetheriaClassCounts, affinitiesOfClass, filterAetheriaClasses, filterAetheriaRaces, validateAetheriaCodex,
} from "@/lib/aetheria-codex";
import {
  ACTIVE_CLASS_RELATIONS, CLASS_RELATIONS, CLASS_SYNERGY_PROPOSALS, CLASS_TRIANGLES, PENDING_CLASS_RELATIONS,
  activeRelationsOf, classesOfTier,
} from "@/lib/aetheria-class-relations";
import { CLASS_MATCHUPS, MATCHUP_LOOPS } from "@/lib/aetheria-matchups";
import { WA_ASCENDANCES, WA_CLASSES, WA_TENUES } from "@/lib/wa-data";
import { getSystemConfig } from "@/lib/game-systems";
import * as gameSystems from "@/lib/game-systems";

const classIds = new Set(CLASSES.map((c) => c.id));
const raceIds = new Set(RACES.map((r) => r.id));
const WA_CLASS_NAMES = [...WA_CLASSES, ...Object.values(WA_TENUES).flat()];

describe("Aetheria class catalogue", () => {
  test("6 classic and 10 advanced root classes, from CLASSES only", () => {
    expect(classesOfTier("core").map((c) => c.name)).toEqual([
      "Pugiliste", "Guerrier", "Arcaniste", "Gardien Primordial", "Rôdeur", "Berserker",
    ]);
    expect(classesOfTier("advanced").map((c) => c.name)).toEqual([
      "Artilleur Arcanique", "Maître d'Arme", "Danseur de Brume", "Lié Démoniaque", "Maître de Lame Élémentaire",
      "Forgemage", "Totémiste", "Sanguimagus", "Traqueur", "Éveilleur",
    ]);
    expect(aetheriaClassCounts()).toEqual({ all: 16, core: 6, advanced: 10 });
  });
  test("tier filter and search only ever return root classes", () => {
    expect(filterAetheriaClasses("core")).toHaveLength(6);
    expect(filterAetheriaClasses("advanced")).toHaveLength(10);
    expect(filterAetheriaClasses("all", "pugil").map((c) => c.id)).toEqual(["pugiliste"]);
    expect(filterAetheriaClasses("all", "lie demoniaque").map((c) => c.id)).toEqual(["lie-demoniaque"]);
    expect(filterAetheriaClasses("core", "lié démoniaque")).toEqual([]);
    const outfits = CLASSES.flatMap((c) => c.outfits.map((o) => o.name));
    expect(outfits.length).toBeGreaterThan(0);
    for (const outfit of outfits) expect(filterAetheriaClasses("all", outfit).map((c) => c.name)).not.toContain(outfit);
    for (const name of ["Exorciste", "Combattant", "Croyant", "Mystique", "Ombre"]) {
      expect(filterAetheriaClasses("all", name).map((c) => c.name)).not.toContain(name);
    }
    expect(filterAetheriaRaces("halfelin")).toEqual([]);
    expect(filterAetheriaRaces("néré").map((r) => r.id)).toEqual(["nereens"]);
  });
  test("Pugiliste and Lié Démoniaque are classes with a sheet, never races", () => {
    for (const id of ["pugiliste", "lie-demoniaque"]) {
      expect(classIds.has(id)).toBe(true);
      expect(raceIds.has(id)).toBe(false);
      expect(affinitiesOfClass(id).every(({ race }) => raceIds.has(race.id))).toBe(true);
    }
  });
});

describe("Aetheria data validation", () => {
  test("the Codex has no invalid, mixed or foreign reference", () => {
    expect(validateAetheriaCodex({ classNames: WA_CLASS_NAMES })).toEqual([]);
  });
  test("every affinity uses a raceId from RACES and a classId from CLASSES, never mixed", () => {
    for (const a of AFFINITIES) {
      expect(raceIds.has(a.raceId)).toBe(true);
      expect(classIds.has(a.classId)).toBe(true);
      expect(classIds.has(a.raceId)).toBe(false);
      expect(raceIds.has(a.classId)).toBe(false);
    }
  });
  test("every class of a relation or triangle exists in CLASSES", () => {
    for (const r of CLASS_RELATIONS) {
      expect(classIds.has(r.winnerId)).toBe(true);
      expect(classIds.has(r.loserId)).toBe(true);
      expect(raceIds.has(r.winnerId) || raceIds.has(r.loserId)).toBe(false);
    }
    for (const t of CLASS_TRIANGLES) for (const id of t.classIds) expect(classIds.has(id)).toBe(true);
    for (const s of CLASS_SYNERGY_PROPOSALS) for (const id of s.classIds) expect(classIds.has(id)).toBe(true);
  });
  test("the validator reports a foreign name without correcting anything", () => {
    const issues = validateAetheriaCodex({ classNames: ["Guerrier"], raceNames: ["Elfe"] });
    expect(issues.map((i) => `${i.kind}:${i.ref}`)).toEqual(["foreign-catalogue:guerrier", "foreign-catalogue:elfe"]);
    expect(CLASSES.some((c) => c.id === "guerrier")).toBe(true);
  });
  test("no Worlds Awakening class, outfit or list feeds Aetheria; shared peoples are the three known ones", () => {
    for (const name of WA_CLASS_NAMES) expect(CLASSES.some((c) => c.name === name)).toBe(false);
    expect(RACES.map((r) => r.name).filter((n) => WA_ASCENDANCES.includes(n))).toEqual(["Humain", "Nain", "Elfe"]);
    expect(getSystemConfig("Aetheria").races).toEqual(RACES.map((r) => r.name));
    expect(getSystemConfig("Aetheria").classes).toEqual(CLASSES.map((c) => c.name));
    // The multi-system module no longer re-exports Aetheria data next to WA constants.
    for (const key of ["RACES", "CLASSES", "AFFINITIES", "GAME_RULES"]) expect(key in gameSystems).toBe(false);
    expect(getSystemConfig("Worlds Awakening").races).toEqual(WA_ASCENDANCES);
    expect(getSystemConfig("Worlds Awakening").classes).toEqual(WA_CLASSES);
  });
});

describe("Aetheria class relations", () => {
  test("a relation is active only when both classes state it", () => {
    for (const r of ACTIVE_CLASS_RELATIONS) {
      const winner = CLASS_MATCHUPS.find((m) => m.classId === r.winnerId)!;
      const loser = CLASS_MATCHUPS.find((m) => m.classId === r.loserId)!;
      expect(winner.strengths.some((s) => s.againstClassId === r.loserId)).toBe(true);
      expect(loser.weaknesses.some((w) => w.againstClassId === r.winnerId)).toBe(true);
      expect(CLASS_RELATIONS.some((o) => o.id === `${r.loserId}>${r.winnerId}`)).toBe(false);
    }
    expect(ACTIVE_CLASS_RELATIONS.map((r) => r.id).sort()).toEqual([
      "arcaniste>guerrier", "artilleur-arcanique>arcaniste", "artilleur-arcanique>maitre-lame-elementaire",
      "danseur-brume>artilleur-arcanique", "danseur-brume>maitre-arme", "gardien-primordial>danseur-brume",
      "gardien-primordial>pugiliste", "guerrier>danseur-brume", "lie-demoniaque>gardien-primordial",
      "maitre-arme>guerrier", "maitre-arme>pugiliste", "maitre-lame-elementaire>rodeur", "pugiliste>arcaniste",
      "pugiliste>artilleur-arcanique",
    ]);
  });
  test("one-sided or ambiguous historical relations are kept as pending, with a reason", () => {
    expect(PENDING_CLASS_RELATIONS.map((r) => r.id).sort()).toEqual([
      "arcaniste>gardien-primordial", "arcaniste>maitre-arme", "arcaniste>rodeur", "artilleur-arcanique>maitre-arme",
      "guerrier>lie-demoniaque", "lie-demoniaque>arcaniste", "maitre-lame-elementaire>guerrier", "rodeur>danseur-brume",
      "rodeur>lie-demoniaque",
    ]);
    for (const r of PENDING_CLASS_RELATIONS) expect(r.pendingReason).toBeTruthy();
    expect(ACTIVE_CLASS_RELATIONS.length + PENDING_CLASS_RELATIONS.length).toBe(CLASS_RELATIONS.length);
    expect(CLASS_SYNERGY_PROPOSALS.map((s) => s.id)).toEqual(["arcaniste+gardien-primordial"]);
  });
  test("no historical declaration is lost", () => {
    const declared = CLASS_MATCHUPS.reduce((n, m) => n + m.strengths.length + m.weaknesses.length, 0);
    const covered = CLASS_RELATIONS.reduce((n, r) => n + (r.strengthNote ? 1 : 0) + (r.weaknessNote ? 1 : 0), 0);
    expect(covered).toBe(declared);
    expect(CLASS_TRIANGLES).toHaveLength(MATCHUP_LOOPS.length);
  });
  test("a triangle is active only as a closed loop of three classes with three active relations", () => {
    const active = new Set(ACTIVE_CLASS_RELATIONS.map((r) => r.id));
    for (const t of CLASS_TRIANGLES.filter((x) => x.status === "active")) {
      expect(t.classIds).toHaveLength(3);
      expect(t.edges).toHaveLength(3);
      for (const e of t.edges) expect(active.has(`${e.winnerId}>${e.loserId}`)).toBe(true);
    }
    expect(CLASS_TRIANGLES.map((t) => [t.id, t.status, t.tier])).toEqual([
      ["triangle-mele", "pending", "mixte"],
      ["triangle-distance", "pending", "mixte"],
      ["triangle-spirituel", "pending", "mixte"],
      ["triangle-martial", "active", "mixte"],
    ]);
  });
  test("classes without validated relation still have a sheet and an empty relation list", () => {
    expect(activeRelationsOf("berserker")).toEqual({ strengths: [], weaknesses: [] });
    expect(activeRelationsOf("lie-demoniaque").strengths.map((r) => r.loserId)).toEqual(["gardien-primordial"]);
    expect(activeRelationsOf("pugiliste").weaknesses.map((r) => r.winnerId).sort()).toEqual(["gardien-primordial", "maitre-arme"]);
  });
});
