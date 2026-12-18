// Aetheria peoples — lore layer over RACES (aetheria-data.ts), sourced from the
// "Race" document (see aetheria-sources.ts). Two things live here:
//   1. what each catalogue entry IS (root people, ancient people, transformation)
//      and how the document names its branches (sub-races, sub-groups, fusion forms);
//   2. lore relations BETWEEN PEOPLES (chapter II).
// These relations are narrative only: they carry no bonus and no game effect, and
// they are unrelated to class relations (aetheria-class-relations.ts).

import { CLASSES, RACES, type AetheriaRace, type SubRace } from "./aetheria-data";
import { EXCLUDED_PEOPLE_NAMES } from "./aetheria-sources";

export type PeopleKind = "peuple-racine" | "ancien-peuple" | "transformation";
export type PeopleBranchKind = "sous-race" | "sous-groupe" | "forme-de-fusion";

export interface PeopleProfile {
  raceId: string;
  kind: PeopleKind;
  /** How the document names the entries of RACES[].subRaces for this people. */
  branchKind?: PeopleBranchKind;
  /** Transformations only: what one becomes it from. */
  origin?: {
    cause: string;
    /** Catalogue peoples the document names as possible origins. */
    lineageIds: string[];
    lineageNote: string;
  };
  /** Pages of the "Race" document, chapter I. */
  pages: number[];
}

export const PEOPLE_KIND_LABELS: Record<PeopleKind, { label: string; plural: string; hint: string }> = {
  "peuple-racine": { label: "Peuple", plural: "Peuples", hint: "Peuples à part entière d'Aetheria." },
  "ancien-peuple": {
    label: "Ancien peuple", plural: "Anciens peuples",
    hint: "Ils existaient déjà bien avant que les royaumes humains ne tracent leurs premières routes.",
  },
  transformation: {
    label: "Transformation", plural: "Peuples transformés",
    hint: "On ne naît pas ainsi : on le devient, à partir d'un autre peuple.",
  },
};

export const PEOPLE_BRANCH_LABELS: Record<PeopleBranchKind, string> = {
  "sous-race": "Sous-races",
  "sous-groupe": "Sous-groupes",
  "forme-de-fusion": "Formes de fusion",
};

export const PEOPLE_PROFILES: PeopleProfile[] = [
  { raceId: "humain", kind: "peuple-racine", pages: [2] },
  { raceId: "nain", kind: "ancien-peuple", pages: [18, 19] },
  { raceId: "elfe", kind: "ancien-peuple", pages: [18, 20] },
  { raceId: "nereens", kind: "peuple-racine", branchKind: "sous-race", pages: [3] },
  { raceId: "aeriens", kind: "peuple-racine", branchKind: "sous-race", pages: [4] },
  { raceId: "ignaris", kind: "peuple-racine", branchKind: "sous-race", pages: [4, 5] },
  { raceId: "terrak", kind: "peuple-racine", branchKind: "sous-race", pages: [6] },
  { raceId: "noctaris", kind: "peuple-racine", branchKind: "sous-race", pages: [6, 7] },
  { raceId: "lumeni", kind: "peuple-racine", branchKind: "sous-race", pages: [7, 8] },
  {
    raceId: "varagn", kind: "transformation", branchKind: "forme-de-fusion", pages: [9, 10, 11],
    origin: {
      cause: "Un lien avec une bête primordiale, né d'un rituel, d'une ancienne bénédiction, d'une malédiction ou d'un instinct profond.",
      lineageIds: ["humain", "nain"],
      lineageNote: "« Et parfois d'autres encore. » La forme dépend de la bête liée et du peuple d'origine.",
    },
  },
  { raceId: "brumegrot", kind: "peuple-racine", branchKind: "sous-groupe", pages: [12, 13] },
  { raceId: "goliath", kind: "peuple-racine", pages: [14] },
  { raceId: "korril", kind: "peuple-racine", pages: [15] },
  { raceId: "morvar", kind: "peuple-racine", pages: [16] },
  { raceId: "dolmenide", kind: "peuple-racine", pages: [17] },
  {
    raceId: "altere-nebulis", kind: "transformation", pages: [18],
    origin: {
      cause: "Une exposition à la brume de Nébulis.",
      lineageIds: [],
      lineageNote: "Le document ne précise pas les peuples d'origine.",
    },
  },
];

/** Peoples the document names without giving them a sheet: never selectable. */
export interface CitedPeople { id: string; name: string; emoji: string; note: string; pages: number[] }
export const CITED_PEOPLES: CitedPeople[] = [
  {
    id: "sylvans", name: "Sylvans", emoji: "🌿", pages: [15, 20, 23, 25, 29],
    note: "Peuple lié à la nature, cité sans fiche. « Un elfe peut être Sylvan. »",
  },
  {
    id: "sang-meles-infernaux", name: "Sang-Mêlés Infernaux", emoji: "🩸", pages: [28],
    note: "Cités sans fiche dans le chapitre II.",
  },
];

/** Groups a relation can point at when the text opposes a people to a whole. */
export const PEOPLE_COLLECTIVES: { id: string; name: string }[] = [
  { id: "terres-sauvages", name: "Terres sauvages" },
  { id: "civilisation", name: "Civilisation" },
  { id: "monde-civilise", name: "Monde civilisé" },
  { id: "surface", name: "Peuples de la surface" },
  { id: "tous", name: "Tous les peuples" },
  { id: "monde", name: "Le monde" },
];

export type PeopleRelationTone =
  | "alliance" | "respect" | "acceptation" | "instable" | "mefiance" | "tension" | "opposition" | "rejet" | "distance";

export const PEOPLE_TONE_LABELS: Record<PeopleRelationTone, string> = {
  alliance: "Alliance",
  respect: "Respect",
  acceptation: "Acceptation",
  instable: "Relation instable",
  mefiance: "Méfiance",
  tension: "Tension",
  opposition: "Opposition",
  rejet: "Rejet",
  distance: "Distance",
};

export type PeopleRelationSection = "alliances-naturelles" | "tensions-majeures" | "relations-complexes";
export const PEOPLE_SECTION_LABELS: Record<PeopleRelationSection, string> = {
  "alliances-naturelles": "Alliances naturelles",
  "tensions-majeures": "Tensions majeures",
  "relations-complexes": "Relations complexes",
};

/** A lore relation between two parties. Narrative only: no bonus, no game effect. */
export interface PeopleRelation {
  id: string;
  /** Catalogue people, cited people or collective ids. */
  parties: [string, string];
  /** true: how parties[0] regards parties[1]; false: mutual. */
  directed: boolean;
  tone: PeopleRelationTone;
  /** Nuanced wording, close to the text. */
  label: string;
  justification: string;
  /** Exact words of the document. */
  quotes: string[];
  section: PeopleRelationSection;
  /** Pages of the "Race" document, chapter II. */
  pages: number[];
  /** Another wording found elsewhere in the same document. */
  variant?: string;
}

export const PEOPLE_RELATIONS: PeopleRelation[] = [
  {
    id: "nereens-morvar", parties: ["nereens", "morvar"], directed: false, tone: "alliance",
    label: "Alliance silencieuse, respect mutuel",
    justification: "Pas de diplomatie mais une compréhension : les Néréens vivent avec la mer, les Morvar dans ce qu'elle cache. Ils savent appartenir au même monde.",
    quotes: ["alliance silencieuse", "respect mutuel"], section: "alliances-naturelles", pages: [24],
  },
  {
    id: "terrak-humain", parties: ["terrak", "humain"], directed: false, tone: "alliance",
    label: "Alliance pragmatique",
    justification: "Les humains construisent vite, les Terraks construisent pour durer. Ensemble, ils bâtissent forteresses, routes et cités.",
    quotes: ["Une alliance pragmatique.", "relation stable", "basée sur l'utilité"], section: "alliances-naturelles", pages: [25],
  },
  {
    id: "sylvans-korril", parties: ["sylvans", "korril"], directed: false, tone: "instable",
    label: "Relation étrange, tantôt alliée, tantôt en conflit",
    justification: "Ils ne pensent pas pareil mais comprennent la même chose : la nature n'est pas un décor. Les Sylvans protègent, les Korrils testent.",
    quotes: ["relation étrange", "parfois alliés, parfois en conflit"], section: "alliances-naturelles", pages: [25],
  },
  {
    id: "goliath-terrak", parties: ["goliath", "terrak"], directed: false, tone: "respect",
    label: "Respect mutuel fort",
    justification: "Peu de mots, mais du respect. Ils partagent la lenteur, la solidité et la mémoire.",
    quotes: ["relation forte", "rarement trahie"], section: "alliances-naturelles", pages: [25, 26],
  },
  {
    id: "brumegrot-korril", parties: ["brumegrot", "korril"], directed: false, tone: "instable",
    label: "Relation instable, parfois alliés, parfois ennemis",
    justification: "Ils rient ensemble, se piègent, se testent.",
    quotes: ["Une relation instable.", "impossible à prévoir", "parfois alliés… parfois ennemis"], section: "alliances-naturelles", pages: [26],
  },
  {
    id: "varagn-terres-sauvages", parties: ["varagn", "terres-sauvages"], directed: false, tone: "respect",
    label: "Respectés dans les terres sauvages",
    justification: "Les Varagns ne s'intègrent pas aux royaumes. Mais dans les terres dures — montagnes, forêts, plaines hostiles — ils sont respectés.",
    quotes: ["ils sont respectés"], section: "alliances-naturelles", pages: [26],
  },
  {
    id: "goliath>varagn", parties: ["goliath", "varagn"], directed: true, tone: "acceptation",
    label: "Tolérance",
    justification: "Dans les terres sauvages, les Goliaths tolèrent les Varagns.",
    quotes: ["Les Goliaths les tolèrent."], section: "alliances-naturelles", pages: [26],
    variant: "Chapitre I, p. 11 : « Les Goliaths les respectent. »",
  },
  {
    id: "terrak>varagn", parties: ["terrak", "varagn"], directed: true, tone: "acceptation",
    label: "Compréhension",
    justification: "Dans les terres sauvages, les Terraks comprennent les Varagns.",
    quotes: ["Les Terraks les comprennent."], section: "alliances-naturelles", pages: [26],
  },
  {
    id: "brumegrot>varagn", parties: ["brumegrot", "varagn"], directed: true, tone: "acceptation",
    label: "Acceptation",
    justification: "Dans les terres sauvages, les Brumegrots acceptent les Varagns.",
    quotes: ["Les Brumegrots les acceptent."], section: "alliances-naturelles", pages: [26],
    variant: "Chapitre I, p. 11 : « Les Brumegrots les comprennent. »",
  },
  {
    id: "ignaris-nereens", parties: ["ignaris", "nereens"], directed: false, tone: "tension",
    label: "Tensions fréquentes",
    justification: "Feu contre eau, mais surtout impulsion contre adaptation : les Ignaris agissent, les Néréens attendent.",
    quotes: ["incompréhension constante", "conflits fréquents"], section: "tensions-majeures", pages: [26, 27],
  },
  {
    id: "noctaris-lumeni", parties: ["noctaris", "lumeni"], directed: false, tone: "opposition",
    label: "Opposition idéologique permanente",
    justification: "L'opposition la plus évidente, et la plus profonde. Les Lumeni veulent un monde clair ; les Noctaris savent qu'il ne l'est pas.",
    quotes: ["guerre idéologique", "tensions permanentes"], section: "tensions-majeures", pages: [27],
  },
  {
    id: "varagn-civilisation", parties: ["varagn", "civilisation"], directed: false, tone: "rejet",
    label: "Peur, rejet, exploitation",
    justification: "Les Varagns dérangent. Pas parce qu'ils sont violents, mais parce qu'ils peuvent le devenir.",
    quotes: ["peur", "rejet", "exploitation"], section: "tensions-majeures", pages: [27],
  },
  {
    id: "brumegrot-monde-civilise", parties: ["brumegrot", "monde-civilise"], directed: false, tone: "rejet",
    label: "Méprisés par le monde civilisé",
    justification: "On les méprise, on les chasse, on les ignore. Ils connaissent pourtant le terrain mieux que quiconque et n'oublient pas les offenses.",
    quotes: ["On les méprise. On les chasse. On les ignore.", "erreur fréquente"], section: "tensions-majeures", pages: [27],
  },
  {
    id: "sang-meles-infernaux-tous", parties: ["sang-meles-infernaux", "tous"], directed: false, tone: "rejet",
    label: "Rejet massif, suspicion constante",
    justification: "Ils incarnent une peur. Pas toujours justifiée, mais toujours présente.",
    quotes: ["rejet massif", "suspicion constante"], section: "tensions-majeures", pages: [28],
  },
  {
    id: "morvar-surface", parties: ["morvar", "surface"], directed: false, tone: "mefiance",
    label: "Méfiance et peur mutuelles",
    justification: "Les Morvar ne font pas confiance aux peuples terrestres, et ceux-ci n'ont jamais vraiment cherché à les comprendre.",
    quotes: ["peur mutuelle", "incompréhension"], section: "tensions-majeures", pages: [28],
  },
  {
    id: "aeriens-monde", parties: ["aeriens", "monde"], directed: false, tone: "distance",
    label: "Observateurs, sans engagement",
    justification: "Ils ne s'opposent pas. Ils ne s'engagent pas. Ils regardent, et parfois ils disparaissent.",
    quotes: ["ils regardent"], section: "relations-complexes", pages: [28],
  },
  {
    id: "dolmenide-civilisation", parties: ["dolmenide", "civilisation"], directed: false, tone: "distance",
    label: "Jugement silencieux, sans conflit",
    justification: "Les Dolmenides ne sont pas en conflit, mais ils jugent, silencieusement.",
    quotes: ["ils voient les erreurs avant les autres"], section: "relations-complexes", pages: [28, 29],
  },
  {
    id: "sylvans-humain", parties: ["sylvans", "humain"], directed: false, tone: "instable",
    label: "Respect fragile",
    justification: "Les humains exploitent. Les Sylvans protègent.",
    quotes: ["Respect… fragile.", "équilibre instable"], section: "relations-complexes", pages: [29],
  },
];

/** World-wide context of chapter II, not a relation between two peoples. */
export const NEBULIS_RUPTURE = {
  title: "Nébulis — point de rupture",
  text: "Depuis les événements récents, toutes les races deviennent méfiantes, les échanges ralentissent et les rumeurs circulent. Personne ne sait vraiment ce qui s'y passe.",
  pages: [29],
};

export type PeoplePartyType = "people" | "cited" | "collective";
export interface PeopleParty { id: string; name: string; emoji?: string; type: PeoplePartyType }

export function resolvePeopleParty(id: string): PeopleParty | undefined {
  const race = RACES.find((r) => r.id === id);
  if (race) return { id, name: race.name, emoji: race.emoji, type: "people" };
  const cited = CITED_PEOPLES.find((p) => p.id === id);
  if (cited) return { id, name: cited.name, emoji: cited.emoji, type: "cited" };
  const collective = PEOPLE_COLLECTIVES.find((c) => c.id === id);
  return collective ? { id, name: collective.name, type: "collective" } : undefined;
}

export function peopleProfileOf(raceId: string): PeopleProfile | undefined {
  return PEOPLE_PROFILES.find((p) => p.raceId === raceId);
}

/** Catalogue peoples of one kind, in catalogue order. */
export function peoplesOfKind(kind: PeopleKind, races: AetheriaRace[] = RACES): AetheriaRace[] {
  return races.filter((r) => peopleProfileOf(r.id)?.kind === kind);
}

/** Branches of a people with the name the document gives them. */
export function peopleBranches(race: AetheriaRace): { label: string; kind: PeopleBranchKind; items: SubRace[] } | undefined {
  const kind = peopleProfileOf(race.id)?.branchKind;
  if (!kind || !race.subRaces?.length) return undefined;
  return { label: PEOPLE_BRANCH_LABELS[kind], kind, items: race.subRaces };
}

export function peopleRelationsOf(partyId: string): PeopleRelation[] {
  return PEOPLE_RELATIONS.filter((r) => r.parties.includes(partyId));
}

const fold = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/** Relations matching a tone and a search text (party names, wording). */
export function filterPeopleRelations(tone: PeopleRelationTone | "all", query = ""): PeopleRelation[] {
  const q = fold(query);
  return PEOPLE_RELATIONS.filter((r) => (tone === "all" || r.tone === tone) && (!q
    || [r.label, r.justification, ...r.parties.map((id) => resolvePeopleParty(id)?.name ?? "")].some((f) => fold(f).includes(q))));
}

export interface PeopleLoreIssue { ref: string; detail: string }

/** Reports every incoherence of the peoples lore. Nothing is corrected. */
export function validatePeoplesLore(): PeopleLoreIssue[] {
  const issues: PeopleLoreIssue[] = [];
  const raceIds = new Set(RACES.map((r) => r.id));
  const classIds = new Set(CLASSES.map((c) => c.id));
  const excluded = EXCLUDED_PEOPLE_NAMES.map(fold);
  const isExcluded = (text: string) => excluded.some((name) => fold(text).includes(name));

  for (const race of RACES) {
    const count = PEOPLE_PROFILES.filter((p) => p.raceId === race.id).length;
    if (count !== 1) issues.push({ ref: race.id, detail: `Peuple du catalogue avec ${count} profil(s) de lore.` });
    const profile = peopleProfileOf(race.id);
    if (race.subRaces?.length && !profile?.branchKind) issues.push({ ref: race.id, detail: "Branches sans catégorie." });
  }
  for (const profile of PEOPLE_PROFILES) {
    if (!raceIds.has(profile.raceId)) issues.push({ ref: profile.raceId, detail: "Profil sans peuple dans le catalogue." });
    if ((profile.kind === "transformation") !== Boolean(profile.origin)) {
      issues.push({ ref: profile.raceId, detail: "Seule une transformation porte une origine." });
    }
    for (const id of profile.origin?.lineageIds ?? []) {
      if (!raceIds.has(id)) issues.push({ ref: `${profile.raceId}:${id}`, detail: "Lignée d'origine absente du catalogue." });
    }
  }
  for (const cited of [...CITED_PEOPLES, ...PEOPLE_COLLECTIVES]) {
    if (raceIds.has(cited.id) || isExcluded(cited.name)) issues.push({ ref: cited.id, detail: "Entrée citée invalide." });
  }
  const seen = new Set<string>();
  for (const relation of PEOPLE_RELATIONS) {
    if (seen.has(relation.id)) issues.push({ ref: relation.id, detail: "Relation en double." });
    seen.add(relation.id);
    for (const id of relation.parties) {
      if (classIds.has(id) && !raceIds.has(id)) issues.push({ ref: `${relation.id}:${id}`, detail: "Une classe ne peut pas être un peuple." });
      else if (!resolvePeopleParty(id)) issues.push({ ref: `${relation.id}:${id}`, detail: "Partie inconnue." });
    }
    if (relation.parties[0] === relation.parties[1]) issues.push({ ref: relation.id, detail: "Relation d'un peuple avec lui-même." });
    if (!relation.quotes.length || !relation.pages.length) issues.push({ ref: relation.id, detail: "Relation sans citation ou sans page." });
    if (isExcluded(JSON.stringify(relation))) issues.push({ ref: relation.id, detail: "Cite un peuple exclu d'Aetheria." });
  }
  return issues;
}
