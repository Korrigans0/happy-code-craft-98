// Aetheria lore sources and the conflicts between old documents and the owner's
// most recent canonical decisions. The original files are never edited: an
// obsolete passage is only recorded here so it cannot be re-imported by mistake.

export interface AetheriaLoreSource {
  id: "races" | "fondations";
  title: string;
  /** Path of the untouched original, relative to the repository root. */
  file: string;
  pageCount: number;
  /** "reference": compared with the Codex. "context": read, nothing imported. */
  usage: "reference" | "context";
}

export const AETHERIA_LORE_SOURCES: AetheriaLoreSource[] = [
  {
    id: "races",
    title: "Race — chapitre I « Les Races » et chapitre II « Relations & Cultures »",
    file: "attached_assets/Race_(1)_1778408405825.pdf",
    pageCount: 33,
    usage: "reference",
  },
  {
    id: "fondations",
    title: "Document sans titre — « Fondations du monde » et chapitre III « Pouvoirs & Conflits »",
    file: "attached_assets/Document_sans_titre_(2)_1778408405781.pdf",
    pageCount: 15,
    usage: "context",
  },
];

export interface AetheriaSourceConflict {
  id: string;
  sourceId: AetheriaLoreSource["id"];
  pages: number[];
  passage: string;
  /** "obsolete": overridden by an owner decision. "to-validate": needs an owner decision. */
  status: "obsolete" | "to-validate";
  resolution: string;
}

/** People names the owner ruled out of Aetheria; no dataset may contain them. */
export const EXCLUDED_PEOPLE_NAMES = ["Demi-Orc", "Demi-Orcs", "Halfelin", "Halfelins"];

export const AETHERIA_SOURCE_CONFLICTS: AetheriaSourceConflict[] = [
  {
    id: "demi-orcs-sheet", sourceId: "races", pages: [21], status: "obsolete",
    passage: "Fiche « Demi-Orcs — Nés du conflit ».",
    resolution: "Décision du propriétaire : Demi-Orc n'existe pas dans Aetheria. Passage non intégré, source à mettre à jour.",
  },
  {
    id: "halfelins-sheet", sourceId: "races", pages: [22], status: "obsolete",
    passage: "Fiche « Halfelins — Ceux qui passent entre les mondes ».",
    resolution: "Décision du propriétaire : Halfelin n'existe pas dans Aetheria. Passage non intégré, source à mettre à jour.",
  },
  {
    id: "varagn-halfelin-lineage", sourceId: "races", pages: [9, 11], status: "obsolete",
    passage: "« halfelins » cités parmi les lignées d'origine des Varagns ; « Un halfelin… peut devenir terrifiant. »",
    resolution: "Lignée non reprise : les origines retenues sont « humains », « nains » et « parfois d'autres encore ».",
  },
  {
    id: "awakening-term", sourceId: "races", pages: [23], status: "to-validate",
    passage: "« Un nain peut être : Terrak, Varagn, Awakening ».",
    resolution: "« Awakening » n'est défini nulle part dans le document et rappelle Worlds Awakening : non intégré.",
  },
  {
    id: "crossings", sourceId: "races", pages: [23], status: "to-validate",
    passage: "« Un nain peut être Terrak, Varagn… Un elfe peut être Sylvan, Noctaris ou autre. Tout peut se croiser. »",
    resolution: "Seule la lignée d'origine des Varagns est modélisée ; les autres croisements ne sont pas intégrés faute de règle.",
  },
  {
    id: "varagn-regards", sourceId: "races", pages: [11, 26], status: "to-validate",
    passage: "Chap. I : « Les Goliaths les respectent. Les Brumegrots les comprennent. » — chap. II : « Les Goliaths les tolèrent. Les Terraks les comprennent. Les Brumegrots les acceptent. »",
    resolution: "Le chapitre II est retenu ; la formulation du chapitre I est conservée comme variante.",
  },
  {
    id: "sylvans-no-sheet", sourceId: "races", pages: [15, 20, 23, 25, 29], status: "to-validate",
    passage: "Les Sylvans sont cités plusieurs fois mais n'ont aucune fiche dans le chapitre I.",
    resolution: "Présents uniquement comme peuple cité dans les relations ; non ajoutés au catalogue.",
  },
  {
    id: "sang-meles-no-sheet", sourceId: "races", pages: [28], status: "to-validate",
    passage: "« Sang-Mêlés Infernaux vs tous » : peuple cité sans fiche.",
    resolution: "Présents uniquement comme peuple cité dans les relations ; non ajoutés au catalogue.",
  },
];
