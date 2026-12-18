import { describe, expect, test } from "bun:test";
import {
  AETHERIA_MAX_LEVEL, aetheriaDefense, aetheriaModifier, aetheriaPeMax, buildAetheriaPatch, clampLevel,
  clampStat, diffPatch, readAetheriaSheet, catalogueLabel, withStoredValue,
  AETHERIA_RACE_NAMES, AETHERIA_CLASS_NAMES,
} from "./sheetModel";
import { AETHERIA_SYSTEM } from "@/lib/systems/aetheria";
import { visibleSubclass } from "@/lib/systems";
import { CLASS_MATCHUPS, MATCHUP_LOOPS } from "@/lib/aetheria-matchups";
import { getSystemConfig, WA_CLASSES, WA_TENUES } from "@/lib/game-systems";
import {
  CLASSES, CONDITIONS, FACTIONS, AFFINITIES, GAME_RULES, KINGDOMS, RACES, findInvalidAffinities, racesWithoutAffinity,
} from "@/lib/aetheria-data";

const LEGACY = {
  id: "c1", name: "Elerion", race: "Elfe", class: "Arcaniste", level: 1, hp: 10, max_hp: 10,
  strength: 0, dexterity: 2, intelligence: 3, constitution: 1, armor_class: 12, gold: 7,
  system_data: {},
  inventory: JSON.stringify({
    __aetheria: true, pe: 4, peMax: 5, defMag: 13, redPhys: 1, redMag: 0,
    armePrincipale: "Bâton", armePrincipaleType: "1d6", armePrincipaleBonus: "+1",
    competence1: "Arcanes", familierNom: "Brume", choix2: "Voile", inventaireItems: ["Corde", "", "Torche"],
  }),
};

describe("Aetheria sheet rules", () => {
  test("exactly four characteristics, used directly as modifiers", () => {
    expect(AETHERIA_SYSTEM.stats.map((s) => s.longLabel)).toEqual(["Force", "Agilité", "Esprit", "Endurance"]);
    expect(aetheriaModifier(3)).toBe(3);
    expect(AETHERIA_SYSTEM.calculations!.statModifier(AETHERIA_SYSTEM.stats[0], 3)).toBe(3);
  });
  test("maximum level is 15 and an existing higher level is not demoted", () => {
    expect(AETHERIA_MAX_LEVEL).toBe(15);
    expect(AETHERIA_SYSTEM.maxLevel).toBe(15);
    expect(clampLevel(20)).toBe(15);
    expect(clampLevel(0)).toBe(1);
    expect(clampLevel(18, 18)).toBe(18);
  });
  test("defences are 10 + Agilité and 10 + Esprit, capped at 16", () => {
    expect(aetheriaDefense(9)).toBe(16);
    expect(aetheriaDefense(2)).toBe(12);
    const p = buildAetheriaPatch(LEGACY, readAetheriaSheet(LEGACY));
    expect(p.system_data.defenses).toEqual({ phy_def: 12, mag_def: 13 });
    expect(p.armor_class).toBe(12);
    const d = AETHERIA_SYSTEM.calculations!.defenses!({ level: 15, stats: { AGI: 8, ESP: 8 } });
    expect(d).toEqual({ phy_def: 16, mag_def: 16 });
  });
  test("maximum PE is 5 + Esprit", () => {
    expect(aetheriaPeMax(0)).toBe(5);
    expect(aetheriaPeMax(3)).toBe(8);
    expect(AETHERIA_SYSTEM.calculations!.derivedResources!({ level: 9, stats: { ESP: 3 } })).toEqual({ pe: 8 });
  });
  test("characteristics edited on the sheet stay within 0 and 8", () => {
    expect(clampStat(-2)).toBe(0);
    expect(clampStat(12)).toBe(8);
  });
  test("races and classes come from the Aetheria catalogue only", () => {
    expect(AETHERIA_RACE_NAMES).toEqual(RACES.map((r) => r.name));
    expect(AETHERIA_CLASS_NAMES).toEqual(CLASSES.map((c) => c.name));
    expect(AETHERIA_RACE_NAMES).toHaveLength(16);
    expect(AETHERIA_CLASS_NAMES).toHaveLength(16);
    const notClasses = [
      ...CLASSES.flatMap((c) => [c.baseAbility.name, ...c.outfits.map((o) => o.name)]),
      ...CONDITIONS.map((c) => c.name), ...FACTIONS.map((f) => f.name), ...KINGDOMS.map((k) => k.name),
      ...WA_CLASSES.filter((c) => !CLASSES.some((a) => a.name === c)),
    ].filter((n) => !CLASSES.some((c) => c.name === n));
    for (const name of notClasses) expect(AETHERIA_SYSTEM.classes).not.toContain(name);
    const config = getSystemConfig("Aetheria");
    expect(config.races).toEqual(AETHERIA_RACE_NAMES);
    expect(config.classes).toEqual(AETHERIA_CLASS_NAMES);
  });
  test("Aetheria has no sub-class: none is offered, shown or written, and an old value stays stored", () => {
    const config = getSystemConfig("Aetheria");
    expect(config.hasTenues).toBe(false);
    expect(config.subclassesByClass).toBeUndefined();
    expect(AETHERIA_SYSTEM.subclassLabel).toBeUndefined();
    const old = { ...LEGACY, system: "Aetheria", subclass: "Paladin" };
    const sheet = readAetheriaSheet(old);
    expect("subclass" in sheet).toBe(false);
    expect("subclass" in buildAetheriaPatch(old, { ...sheet, className: "Guerrier" })).toBe(false);
    expect(visibleSubclass(old)).toBe("");
    expect(visibleSubclass({ system: "Worlds Awakening", subclass: "Berserk" })).toBe("Berserk");
    expect(getSystemConfig("Worlds Awakening").subclassesByClass).toEqual(WA_TENUES);
    expect(getSystemConfig("Worlds Awakening").hasTenues).toBe(true);
  });
  test("a stored race or class missing from the catalogue stays selectable and is flagged", () => {
    expect(withStoredValue(AETHERIA_CLASS_NAMES, "Sorcier")[0]).toBe("Sorcier");
    expect(catalogueLabel(AETHERIA_CLASS_NAMES, "Sorcier")).toBe("Sorcier (hors catalogue)");
    expect(catalogueLabel(AETHERIA_CLASS_NAMES, "Guerrier")).toBe("Guerrier");
    expect(readAetheriaSheet({ id: "x", race: "Tieffelin", class: "Mystique" })).toMatchObject({ race: "Tieffelin", className: "Mystique" });
  });
  test("registry lists match the sheet lists", () => {
    expect(AETHERIA_SYSTEM.races).toEqual(AETHERIA_RACE_NAMES);
    expect(AETHERIA_SYSTEM.classes).toEqual(AETHERIA_CLASS_NAMES);
    expect(AETHERIA_SYSTEM.classes).toContain("Artilleur Arcanique");
    expect(AETHERIA_SYSTEM.classes).not.toContain("Croyant");
  });
});

describe("Aetheria catalogue consistency", () => {
  test("root catalogue is 16 races and 16 classes with unique ids", () => {
    expect(RACES.map((r) => r.id)).toEqual([
      "humain", "nain", "elfe", "nereens", "aeriens", "ignaris", "terrak", "noctaris",
      "lumeni", "varagn", "brumegrot", "goliath", "korril", "morvar", "dolmenide", "altere-nebulis",
    ]);
    expect(CLASSES.map((c) => c.id)).toEqual([
      "artilleur-arcanique", "pugiliste", "maitre-arme", "guerrier", "arcaniste", "danseur-brume",
      "gardien-primordial", "lie-demoniaque", "rodeur", "maitre-lame-elementaire", "berserker",
      "forgemage", "totemiste", "sanguimagus", "traqueur", "eveilleur",
    ]);
  });
  test("Demi-Orc, Halfelin and Exorciste are not Aetheria choices; Worlds Awakening and old sheets keep them", () => {
    for (const race of ["Demi-Orc", "Halfelin"]) {
      expect(AETHERIA_SYSTEM.races).not.toContain(race);
      expect(getSystemConfig("Aetheria").races).not.toContain(race);
      expect(getSystemConfig("Worlds Awakening").races).toContain(race);
      const old = readAetheriaSheet({ id: "x", system: "Aetheria", race });
      expect(old.race).toBe(race);
      expect(withStoredValue(AETHERIA_RACE_NAMES, race)[0]).toBe(race);
      expect(catalogueLabel(AETHERIA_RACE_NAMES, race)).toBe(`${race} (hors catalogue)`);
      expect(buildAetheriaPatch({ id: "x", race }, { ...old, hp: 3 }).race).toBe(race);
    }
    expect(AETHERIA_SYSTEM.classes).not.toContain("Exorciste");
    expect(getSystemConfig("Aetheria").classes).not.toContain("Exorciste");
    expect(WA_TENUES.Croyant).toContain("Exorciste");
    expect(readAetheriaSheet({ id: "x", class: "Exorciste" }).className).toBe("Exorciste");
    expect(catalogueLabel(AETHERIA_CLASS_NAMES, "Exorciste")).toBe("Exorciste (hors catalogue)");
  });
  test("no Worlds Awakening class is an Aetheria choice", () => {
    for (const name of WA_CLASSES) expect(AETHERIA_SYSTEM.classes).not.toContain(name);
  });
  test("the rules declare no sub-class mechanic", () => {
    expect(Object.keys(GAME_RULES).filter((k) => /subclass/i.test(k))).toEqual([]);
    expect(JSON.stringify(GAME_RULES)).not.toMatch(/sous-classe|subclass/i);
  });
  // Known malformed entries awaiting the owner's decision: a class id used as raceId.
  // Any other invalid reference fails here; update this list once the data is corrected.
  test("affinities only reference root races and classes, apart from the two reported entries", () => {
    expect(findInvalidAffinities()).toEqual([
      { index: 12, raceId: "pugiliste", classId: "pugiliste", invalid: ["raceId"] },
      { index: 14, raceId: "lie-demoniaque", classId: "lie-demoniaque", invalid: ["raceId"] },
    ]);
  });
  test("no active Aetheria data mentions Demi-Orc, Halfelin or Exorciste", () => {
    const active = JSON.stringify([RACES, CLASSES, AFFINITIES, CLASS_MATCHUPS, MATCHUP_LOOPS]);
    expect(active).not.toMatch(/demi-orc|halfelin|exorciste/i);
  });
  test("class matchups and loops only reference root classes, and no relation was substituted", () => {
    const ids = new Set(CLASSES.map((c) => c.id));
    for (const m of CLASS_MATCHUPS) {
      expect(ids.has(m.classId)).toBe(true);
      for (const r of [...m.strengths, ...m.weaknesses, ...(m.specialRelations ?? [])]) expect(ids.has(r.againstClassId)).toBe(true);
    }
    for (const l of MATCHUP_LOOPS) for (const id of l.loop) expect(ids.has(id)).toBe(true);
    expect(MATCHUP_LOOPS.find((l) => l.id === "triangle-spirituel")!.loop).toEqual(["lie-demoniaque", "gardien-primordial"]);
    expect(CLASS_MATCHUPS).toHaveLength(10);
  });
  test("races without affinity are the five reported ones, all kept in the catalogue", () => {
    expect(racesWithoutAffinity()).toEqual(["elfe", "korril", "morvar", "dolmenide", "altere-nebulis"]);
  });
});

describe("Aetheria sheet storage", () => {
  test("an old character stored in the inventory JSON keeps all its data", () => {
    const s = readAetheriaSheet(LEGACY);
    expect(s.stats).toEqual({ FOR: 0, AGI: 2, ESP: 3, END: 1 });
    expect([s.pe, s.redPhy, s.gold]).toEqual([4, "1", 7]);
    expect(s.weapons[0]).toEqual({ name: "Bâton", die: "1d6", bonus: "+1" });
    expect([s.skills[0], s.companion.name, s.classSkills.choices[1]]).toEqual(["Arcanes", "Brume", "Voile"]);
    expect(s.inventory.slice(0, 3)).toEqual(["Corde", "", "Torche"]);
    expect(s.inventory).toHaveLength(8);
  });
  test("system_data wins over legacy sources", () => {
    const s = readAetheriaSheet({
      ...LEGACY,
      system_data: { stats: { FOR: 4, AGI: 1, ESP: 0, END: 2 }, defenses: { mag_def: 11 }, resources: { pe: 2 } },
    });
    expect(s.stats.FOR).toBe(4);
    expect(s.pe).toBe(2);
  });
  test("out-of-rule legacy values are read as stored, never rewritten on read", () => {
    expect(readAetheriaSheet({ id: "x", strength: 10, dexterity: -1 }).stats).toMatchObject({ FOR: 10, AGI: -1 });
  });
  test("a legacy characteristic above 8 survives the save of another field", () => {
    const old = { id: "x", name: "Ancien", strength: 10, dexterity: 2, intelligence: 9, constitution: 1, system_data: {} };
    const sheet = readAetheriaSheet(old);
    const before = buildAetheriaPatch(old, sheet);
    const after = buildAetheriaPatch(old, { ...sheet, hp: 4, weapons: [{ name: "Épée", die: "1d8", bonus: "" }, sheet.weapons[1]] });
    const patch = diffPatch(before, after);
    expect(Object.keys(patch).sort()).toEqual(["hp", "system_data"]);
    expect(patch.system_data.stats).toEqual({ FOR: 10, AGI: 2, ESP: 9, END: 1 });
    expect(readAetheriaSheet({ ...old, ...patch }).stats).toEqual({ FOR: 10, AGI: 2, ESP: 9, END: 1 });
    expect(after.strength).toBe(10);
  });
  test("a new character starts at 0 in every characteristic", () => {
    expect(readAetheriaSheet({ system: "Aetheria", strength: 10 }).stats).toEqual({ FOR: 0, AGI: 0, ESP: 0, END: 0 });
  });
  test("saving writes system_data and mirror columns, keeps unknown keys and never touches inventory", () => {
    const character = { ...LEGACY, system_data: { custom: { keep: true }, aetheria: { extra: 1 } } };
    const sheet = readAetheriaSheet(character);
    sheet.stats.FOR = 3;
    const patch = buildAetheriaPatch(character, sheet);
    expect("inventory" in patch).toBe(false);
    expect([patch.strength, patch.dexterity, patch.intelligence, patch.constitution]).toEqual([3, 2, 3, 1]);
    expect(patch.system_data.custom).toEqual({ keep: true });
    expect(patch.system_data.aetheria.extra).toBe(1);
    expect(patch.system_data.stats).toEqual({ FOR: 3, AGI: 2, ESP: 3, END: 1 });
    expect(readAetheriaSheet({ ...character, ...patch })).toEqual(sheet);
  });
  test("only changed columns are sent", () => {
    const sheet = readAetheriaSheet(LEGACY);
    const before = buildAetheriaPatch(LEGACY, sheet);
    const after = buildAetheriaPatch(LEGACY, { ...sheet, hp: 6 });
    expect(diffPatch(before, after)).toEqual({ hp: 6 });
  });
});
