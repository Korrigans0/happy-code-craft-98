import { describe, expect, test } from "bun:test";
import { CLASSES, RACES } from "@/lib/aetheria-data";
import {
  CITED_PEOPLES, PEOPLE_COLLECTIVES, PEOPLE_PROFILES, PEOPLE_RELATIONS, filterPeopleRelations, peopleBranches,
  peopleProfileOf, peopleRelationsOf, peoplesOfKind, resolvePeopleParty, validatePeoplesLore,
} from "@/lib/aetheria-peoples";
import { AETHERIA_LORE_SOURCES, AETHERIA_SOURCE_CONFLICTS } from "@/lib/aetheria-sources";
import {
  ACTIVE_CLASS_RELATIONS, CANONICAL_CLASS_RELATION_SOURCES, CLASS_RELATIONS, CLASS_RELATIONS_DEFINED, CLASS_TRIANGLES,
} from "@/lib/aetheria-class-relations";

const race = (id: string) => RACES.find((r) => r.id === id)!;
const relation = (id: string) => PEOPLE_RELATIONS.find((r) => r.id === id)!;
const racesPages = AETHERIA_LORE_SOURCES.find((s) => s.id === "races")!.pageCount;

describe("Aetheria peoples model", () => {
  test("the lore is coherent with the catalogue", () => {
    expect(validatePeoplesLore()).toEqual([]);
  });
  test("the catalogue keeps its 16 entries and each has one category", () => {
    expect(RACES).toHaveLength(16);
    expect(PEOPLE_PROFILES.map((p) => p.raceId)).toEqual(RACES.map((r) => r.id));
    expect(peoplesOfKind("ancien-peuple").map((r) => r.id)).toEqual(["nain", "elfe"]);
    expect(peoplesOfKind("transformation").map((r) => r.id)).toEqual(["varagn", "altere-nebulis"]);
    expect(peoplesOfKind("peuple-racine")).toHaveLength(12);
  });
  test("branches are named as the document names them, not flattened into sub-races", () => {
    expect(peopleBranches(race("nereens"))?.label).toBe("Sous-races");
    expect(peopleBranches(race("brumegrot"))?.label).toBe("Sous-groupes");
    expect(peopleBranches(race("varagn"))?.label).toBe("Formes de fusion");
    expect(peopleBranches(race("varagn"))?.items.map((b) => b.name)).toEqual(["Loup", "Ours", "Mammouth", "Fauve"]);
    expect(peopleBranches(race("humain"))).toBeUndefined();
    // No branch is a root entry of the catalogue.
    const branchNames = RACES.flatMap((r) => r.subRaces?.map((b) => b.name) ?? []);
    for (const name of branchNames) expect(RACES.some((r) => r.name === name)).toBe(false);
  });
  test("a Varagn comes from another people; the obsolete halfling lineage is not kept", () => {
    expect(peopleProfileOf("varagn")?.origin?.lineageIds).toEqual(["humain", "nain"]);
    expect(peopleProfileOf("altere-nebulis")?.origin?.lineageIds).toEqual([]);
    expect(PEOPLE_PROFILES.filter((p) => p.origin).map((p) => p.raceId)).toEqual(["varagn", "altere-nebulis"]);
  });
  test("Demi-Orc and Halfelin are never reintroduced by the document", () => {
    const active = JSON.stringify([RACES, PEOPLE_PROFILES, PEOPLE_RELATIONS, CITED_PEOPLES, PEOPLE_COLLECTIVES]).toLowerCase();
    for (const word of ["demi-orc", "halfelin"]) expect(active).not.toContain(word);
    const obsolete = AETHERIA_SOURCE_CONFLICTS.filter((c) => c.status === "obsolete");
    expect(obsolete.map((c) => [c.id, c.pages])).toEqual([
      ["demi-orcs-sheet", [21]], ["halfelins-sheet", [22]], ["varagn-halfelin-lineage", [9, 11]],
    ]);
  });
  test("cited peoples have no sheet and cannot be chosen", () => {
    expect(CITED_PEOPLES.map((p) => p.id)).toEqual(["sylvans", "sang-meles-infernaux"]);
    for (const p of CITED_PEOPLES) {
      expect(RACES.some((r) => r.id === p.id || r.name === p.name)).toBe(false);
      expect(resolvePeopleParty(p.id)?.type).toBe("cited");
    }
  });
});

describe("Aetheria lore relations between peoples", () => {
  test("the relations of chapter II carry the documented tone and pages", () => {
    const expected: [string, string, number[]][] = [
      ["nereens-morvar", "alliance", [24]],
      ["terrak-humain", "alliance", [25]],
      ["sylvans-korril", "instable", [25]],
      ["goliath-terrak", "respect", [25, 26]],
      ["brumegrot-korril", "instable", [26]],
      ["goliath>varagn", "acceptation", [26]],
      ["terrak>varagn", "acceptation", [26]],
      ["brumegrot>varagn", "acceptation", [26]],
      ["ignaris-nereens", "tension", [26, 27]],
      ["noctaris-lumeni", "opposition", [27]],
    ];
    for (const [id, tone, pages] of expected) {
      expect(relation(id).tone).toBe(tone);
      expect(relation(id).pages).toEqual(pages);
    }
    expect(relation("goliath>varagn").label).toBe("Tolérance");
    expect(relation("terrak>varagn").label).toBe("Compréhension");
    expect(relation("brumegrot>varagn").label).toBe("Acceptation");
    expect(PEOPLE_RELATIONS).toHaveLength(18);
  });
  test("every relation quotes the text, within the document's pages", () => {
    for (const r of PEOPLE_RELATIONS) {
      expect(r.quotes.length).toBeGreaterThan(0);
      expect(r.justification.length).toBeGreaterThan(0);
      for (const page of r.pages) expect(page >= 24 && page <= racesPages).toBe(true);
    }
  });
  test("a relation has no game effect and never involves a class", () => {
    const allowed = ["id", "parties", "directed", "tone", "label", "justification", "quotes", "section", "pages", "variant"];
    const classIds = new Set(CLASSES.map((c) => c.id));
    for (const r of PEOPLE_RELATIONS) {
      for (const key of Object.keys(r)) expect(allowed).toContain(key);
      for (const id of r.parties) expect(classIds.has(id)).toBe(false);
    }
  });
  test("lookup and filters", () => {
    expect(peopleRelationsOf("varagn").map((r) => r.id)).toEqual([
      "varagn-terres-sauvages", "goliath>varagn", "terrak>varagn", "brumegrot>varagn", "varagn-civilisation",
    ]);
    expect(peopleRelationsOf("altere-nebulis")).toEqual([]);
    expect(filterPeopleRelations("opposition").map((r) => r.id)).toEqual(["noctaris-lumeni"]);
    expect(filterPeopleRelations("all", "néréens").map((r) => r.id)).toEqual(["nereens-morvar", "ignaris-nereens"]);
  });
});

describe("Class relations stay undefined without a canonical source", () => {
  test("no class relation or triangle is active, and none is lost", () => {
    expect(Object.keys(CANONICAL_CLASS_RELATION_SOURCES)).toEqual([]);
    expect(ACTIVE_CLASS_RELATIONS).toEqual([]);
    expect(CLASS_RELATIONS_DEFINED).toBe(false);
    expect(CLASS_RELATIONS).toHaveLength(23);
    for (const r of CLASS_RELATIONS) expect(r.pendingReason).toBeTruthy();
    expect(CLASS_TRIANGLES.every((t) => t.status === "pending")).toBe(true);
  });
  test("people relations never feed class relations", () => {
    const peopleIds = new Set(PEOPLE_RELATIONS.map((r) => r.id));
    for (const r of CLASS_RELATIONS) {
      expect(peopleIds.has(r.id)).toBe(false);
      expect(RACES.some((x) => x.id === r.winnerId || x.id === r.loserId)).toBe(false);
    }
  });
});
