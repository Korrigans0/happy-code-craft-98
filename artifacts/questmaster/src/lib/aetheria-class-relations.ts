// Aetheria class relations — typed, validated view over the historical matchup
// declarations (aetheria-matchups.ts). Three separate concepts live in the Codex:
//   1. race/class affinities      → AFFINITIES in aetheria-data.ts (not handled here)
//   2. class strengths/weaknesses → ClassRelation
//   3. balance triangles          → ClassTriangle
// Nothing is invented: a relation is active only when a canonical source documents
// it AND the historical data states it coherently from both sides. No canonical
// source for class relations has been found yet, so every historical declaration
// is currently a pending proposal. Lore relations between peoples
// (aetheria-peoples.ts) are a different concept and must never feed this module.

import { CLASSES, type AetheriaClass, type ClassTier } from "./aetheria-data";
import { CLASS_MATCHUPS, MATCHUP_LOOPS, type MatchupLevel } from "./aetheria-matchups";

export type RelationStatus = "active" | "pending";

export interface ClassRelation {
  /** `${winnerId}>${loserId}` */
  id: string;
  winnerId: string;
  loserId: string;
  /** Strength level as declared by the winner, or mirrored from the loser's weakness. */
  level: MatchupLevel;
  /** Note declared on the winner's side (its strength). */
  strengthNote?: string;
  /** Note declared on the loser's side (its weakness). */
  weaknessNote?: string;
  status: RelationStatus;
  pendingReason?: string;
}

/** Historical "special relation": never active, kept only as a proposal. */
export interface ClassSynergyProposal {
  id: string;
  classIds: [string, string];
  note?: string;
  pendingReason: string;
}

export type TriangleTier = "classique" | "avancee" | "mixte";

export interface ClassTriangle {
  id: string;
  label: string;
  description: string;
  color: string;
  /** Distinct classes, in declaration order. */
  classIds: string[];
  /** Directed edges: winner beats loser. */
  edges: { winnerId: string; loserId: string }[];
  tier: TriangleTier;
  status: RelationStatus;
  pendingReason?: string;
}

export const CLASS_TIER_LABELS: Record<ClassTier, string> = { core: "Classiques", advanced: "Avancées" };
export const TRIANGLE_TIER_LABELS: Record<TriangleTier, string> = {
  classique: "Triangles classiques",
  avancee: "Triangles avancés",
  mixte: "Triangles inter-niveaux",
};

/**
 * Relations stated from both sides but whose wording needs the owner's decision.
 * Keyed by relation id; the value is the reason shown in the "to validate" section.
 */
const NEEDS_OWNER_DECISION: Record<string, string> = {
  "guerrier>lie-demoniaque":
    "La note cite une « Voie Berserker » du Guerrier, alors que Berserker est une classe à part entière.",
};

/**
 * Canonical source of each documented class relation, keyed by relation id
 * (`winnerId>loserId`). Empty until the owner provides or confirms one.
 */
export const CANONICAL_CLASS_RELATION_SOURCES: Record<string, string> = {};

export const NO_CANONICAL_SOURCE_REASON =
  "Aucune source canonique ne documente cette relation : proposition issue des anciennes données.";

const MIRROR_LEVEL: Partial<Record<MatchupLevel, MatchupLevel>> = { faible: "fort", "tres-faible": "tres-fort" };

const classIds = () => new Set(CLASSES.map((c) => c.id));
const className = (id: string) => CLASSES.find((c) => c.id === id)?.name ?? id;

/** Every declared strength/weakness, merged per ordered pair and classified. */
export function buildClassRelations(): ClassRelation[] {
  const ids = classIds();
  const byId = new Map<string, ClassRelation & { fromStrength: boolean; fromWeakness: boolean }>();
  const entry = (winnerId: string, loserId: string) => {
    const id = `${winnerId}>${loserId}`;
    let relation = byId.get(id);
    if (!relation) {
      relation = { id, winnerId, loserId, level: "fort", status: "pending", fromStrength: false, fromWeakness: false };
      byId.set(id, relation);
    }
    return relation;
  };

  for (const declaration of CLASS_MATCHUPS) {
    for (const strength of declaration.strengths) {
      const relation = entry(declaration.classId, strength.againstClassId);
      relation.fromStrength = true;
      relation.level = strength.level;
      relation.strengthNote = strength.note;
    }
    for (const weakness of declaration.weaknesses) {
      const relation = entry(weakness.againstClassId, declaration.classId);
      relation.fromWeakness = true;
      relation.weaknessNote = weakness.note;
      if (!relation.fromStrength) relation.level = MIRROR_LEVEL[weakness.level] ?? weakness.level;
    }
  }

  return [...byId.values()].map(({ fromStrength, fromWeakness, ...relation }) => {
    let pendingReason: string | undefined;
    if (!ids.has(relation.winnerId) || !ids.has(relation.loserId)) {
      pendingReason = "Cite une classe absente du catalogue Aetheria.";
    } else if (relation.winnerId === relation.loserId) {
      pendingReason = "Une classe ne peut pas être opposée à elle-même.";
    } else if (byId.has(`${relation.loserId}>${relation.winnerId}`)) {
      pendingReason = "Contradiction : la relation inverse est aussi déclarée.";
    } else if (!fromStrength) {
      pendingReason = `Déclarée d'un seul côté : faiblesse notée pour « ${className(relation.loserId)} », sans force correspondante pour « ${className(relation.winnerId)} ».`;
    } else if (!fromWeakness) {
      pendingReason = `Déclarée d'un seul côté : force notée pour « ${className(relation.winnerId)} », sans faiblesse correspondante pour « ${className(relation.loserId)} ».`;
    } else if (NEEDS_OWNER_DECISION[relation.id]) {
      pendingReason = NEEDS_OWNER_DECISION[relation.id];
    } else if (!CANONICAL_CLASS_RELATION_SOURCES[relation.id]) {
      pendingReason = NO_CANONICAL_SOURCE_REASON;
    }
    return pendingReason ? { ...relation, status: "pending" as const, pendingReason } : { ...relation, status: "active" as const };
  });
}

export const CLASS_RELATIONS: ClassRelation[] = buildClassRelations();
export const ACTIVE_CLASS_RELATIONS = CLASS_RELATIONS.filter((r) => r.status === "active");
export const PENDING_CLASS_RELATIONS = CLASS_RELATIONS.filter((r) => r.status === "pending");
/** False while no class relation is documented: the Codex then shows "à définir". */
export const CLASS_RELATIONS_DEFINED = ACTIVE_CLASS_RELATIONS.length > 0;

/** Historical special relations, one proposal per unordered pair. */
export const CLASS_SYNERGY_PROPOSALS: ClassSynergyProposal[] = (() => {
  const seen = new Map<string, ClassSynergyProposal>();
  for (const declaration of CLASS_MATCHUPS) {
    for (const special of declaration.specialRelations ?? []) {
      const pair = [declaration.classId, special.againstClassId].sort() as [string, string];
      const id = pair.join("+");
      if (!seen.has(id)) {
        seen.set(id, {
          id, classIds: pair, note: special.note,
          pendingReason: "Relation spéciale non documentée, qui s'appuie sur les affinités (un concept race/classe).",
        });
      }
    }
  }
  return [...seen.values()];
})();

function triangleTier(ids: string[]): TriangleTier {
  const tiers = new Set(ids.map((id) => CLASSES.find((c) => c.id === id)?.tier));
  if (tiers.size === 1 && tiers.has("core")) return "classique";
  if (tiers.size === 1 && tiers.has("advanced")) return "avancee";
  return "mixte";
}

/** Declared loops, active only when they are closed triangles made of active relations. */
export function buildClassTriangles(relations: ClassRelation[] = CLASS_RELATIONS): ClassTriangle[] {
  const ids = classIds();
  const active = new Set(relations.filter((r) => r.status === "active").map((r) => r.id));
  return MATCHUP_LOOPS.map((loop) => {
    const closed = loop.loop.length > 1 && loop.loop[loop.loop.length - 1] === loop.loop[0];
    const nodes = closed ? loop.loop.slice(0, -1) : [...loop.loop];
    const edges = loop.loop.slice(0, -1).map((winnerId, i) => ({ winnerId, loserId: loop.loop[i + 1] }));
    const missing = edges.filter((e) => !active.has(`${e.winnerId}>${e.loserId}`));
    let pendingReason: string | undefined;
    if (nodes.some((id) => !ids.has(id))) {
      pendingReason = "Cite une classe absente du catalogue Aetheria.";
    } else if (!closed || nodes.length !== 3 || new Set(nodes).size !== 3) {
      pendingReason = "Ce n'est pas un triangle complet : il ne relie pas trois classes en boucle.";
    } else if (missing.length > 0) {
      pendingReason = `Relation(s) non validée(s) : ${missing.map((e) => `${className(e.winnerId)} › ${className(e.loserId)}`).join(", ")}.`;
    }
    return {
      id: loop.id, label: loop.label, description: loop.description, color: loop.color,
      classIds: nodes, edges, tier: triangleTier(nodes),
      status: pendingReason ? "pending" : "active", pendingReason,
    };
  });
}

export const CLASS_TRIANGLES: ClassTriangle[] = buildClassTriangles();

export function activeRelationsOf(classId: string): { strengths: ClassRelation[]; weaknesses: ClassRelation[] } {
  return {
    strengths: ACTIVE_CLASS_RELATIONS.filter((r) => r.winnerId === classId),
    weaknesses: ACTIVE_CLASS_RELATIONS.filter((r) => r.loserId === classId),
  };
}

export function pendingRelationCountOf(classId: string): number {
  return PENDING_CLASS_RELATIONS.filter((r) => r.winnerId === classId || r.loserId === classId).length;
}

/** Root classes of one tier, in catalogue order. */
export function classesOfTier(tier: ClassTier): AetheriaClass[] {
  return CLASSES.filter((c) => c.tier === tier);
}
