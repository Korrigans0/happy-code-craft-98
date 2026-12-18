// Aetheria Codex — class catalogue. Single source: CLASSES (aetheria-data.ts),
// grouped by tier. Outfits are deliberately not shown: Aetheria has no sub-classes.

import { useState } from "react";
import { CLASSES, type AetheriaClass } from "@/lib/aetheria-data";
import {
  aetheriaClassCounts, affinitiesOfClass, filterAetheriaClasses, type ClassTierFilter,
} from "@/lib/aetheria-codex";
import { activeRelationsOf, CLASS_TIER_LABELS, pendingRelationCountOf, type ClassRelation } from "@/lib/aetheria-class-relations";
import { getMatchupLabel } from "@/lib/aetheria-matchups";

const ARMOR_LABELS: Record<AetheriaClass["armor"], string> = {
  legere: "Légère", intermediaire: "Intermédiaire", lourde: "Lourde", toutes: "Toutes",
};
const ABILITY_TYPE_LABELS = { passive: "Passive", active: "Active", reaction: "Réaction" } as const;
const AFFINITY_LABELS = { majeure: "Affinité majeure", mineure: "Affinité mineure" } as const;

const className = (id: string) => CLASSES.find((c) => c.id === id)?.name ?? id;
const classEmoji = (id: string) => CLASSES.find((c) => c.id === id)?.emoji ?? "";

export function ClassTierBadge({ tier }: { tier: AetheriaClass["tier"] }) {
  return (
    <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
      tier === "core" ? "bg-amber-500/20 text-amber-400" : "bg-blue-500/20 text-blue-400"
    }`}>
      {tier === "core" ? "Classique" : "Avancée"}
    </span>
  );
}

function RelationList({ title, tone, relations, other }: {
  title: string; tone: "green" | "red"; relations: ClassRelation[]; other: (r: ClassRelation) => string;
}) {
  const toneClass = tone === "green" ? "border-green-500/20 bg-green-500/5 text-green-400" : "border-red-500/20 bg-red-500/5 text-red-400";
  return (
    <div className={`rounded-lg border p-3 ${toneClass}`}>
      <h5 className="mb-2 text-xs font-semibold uppercase tracking-wider">{title}</h5>
      {relations.length === 0 ? (
        <p className="text-xs italic text-muted-foreground">Aucune relation validée.</p>
      ) : (
        <ul className="space-y-2">
          {relations.map((r) => (
            <li key={r.id} className="text-xs">
              <span className="font-medium text-foreground">{classEmoji(other(r))} {className(other(r))}</span>
              <span className="ml-1.5 text-muted-foreground">({getMatchupLabel(r.level)})</span>
              <p className="text-muted-foreground">{tone === "green" ? r.strengthNote : r.weaknessNote}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ClassDetail({ cls }: { cls: AetheriaClass }) {
  const affinities = affinitiesOfClass(cls.id);
  const { strengths, weaknesses } = activeRelationsOf(cls.id);
  const pending = pendingRelationCountOf(cls.id);
  const ability = cls.baseAbility;
  return (
    <article aria-label={`Fiche de classe ${cls.name}`} className="space-y-4 rounded-xl border border-amber-500/30 bg-card/60 p-4 sm:p-5">
      <header className="flex items-start gap-4">
        <span className="text-4xl" aria-hidden>{cls.emoji}</span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-xl font-bold text-amber-400">{cls.name}</h3>
            <ClassTierBadge tier={cls.tier} />
          </div>
          <p className="mt-0.5 text-sm italic text-amber-400/70">{cls.tagline}</p>
        </div>
      </header>
      <p className="text-sm text-muted-foreground">{cls.description}</p>
      <p className="text-sm text-foreground">{cls.identity}</p>

      <dl className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
        {[
          ["Caractéristique principale", cls.primaryStat],
          ["Caractéristique secondaire", cls.secondaryStat],
          ["Dé de vie", `${cls.hpDie} (minimum ${cls.hpMinimum})`],
          ["Armure", ARMOR_LABELS[cls.armor]],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-border bg-card/50 p-2">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-semibold text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap gap-1.5">
        {cls.playstyle.map((p) => (
          <span key={p} className="rounded-full border border-border bg-card/50 px-2.5 py-0.5 text-xs text-muted-foreground">{p}</span>
        ))}
      </div>

      <section aria-label="Capacité de classe" className="rounded-lg border border-border bg-card/50 p-3">
        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Capacité de classe</h4>
        <p className="text-sm font-semibold text-foreground">
          {ability.name} <span className="font-normal text-muted-foreground">— {ABILITY_TYPE_LABELS[ability.type]}</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{ability.effect}</p>
        {ability.levels.length > 0 && (
          <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
            {ability.levels.map((l) => (
              <li key={l.level}><span className="font-medium text-foreground">Niveau {l.level} :</span> {l.bonus}</li>
            ))}
          </ul>
        )}
      </section>

      <section aria-label="Affinités de race" className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">Affinités de race</h4>
        <p className="mb-2 text-[11px] text-muted-foreground">Lien entre une race et cette classe. Ce n'est pas une relation entre classes.</p>
        {affinities.length === 0 ? (
          <p className="text-xs italic text-muted-foreground">Aucune affinité de race enregistrée pour cette classe.</p>
        ) : (
          <ul className="space-y-2">
            {affinities.map(({ affinity, race }) => (
              <li key={race.id} className="text-xs">
                <span className="font-medium text-foreground">{race.emoji} {race.name}</span>
                <span className="ml-1.5 text-muted-foreground">({AFFINITY_LABELS[affinity.level]})</span>
                <p className="text-muted-foreground">{affinity.loreReason}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-label="Relations entre classes">
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Relations entre classes</h4>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <RelationList title="Forces" tone="green" relations={strengths} other={(r) => r.loserId} />
          <RelationList title="Faiblesses" tone="red" relations={weaknesses} other={(r) => r.winnerId} />
        </div>
        {pending > 0 && (
          <p className="mt-2 text-[11px] text-muted-foreground">
            {pending} relation{pending > 1 ? "s" : ""} en attente de validation, non affichée{pending > 1 ? "s" : ""} ici (voir « Relations de classes »).
          </p>
        )}
      </section>
    </article>
  );
}

const FILTERS: { id: ClassTierFilter; label: string }[] = [
  { id: "all", label: "Toutes" },
  { id: "core", label: CLASS_TIER_LABELS.core },
  { id: "advanced", label: CLASS_TIER_LABELS.advanced },
];

export default function AetheriaClassCatalogue({ searchQuery = "" }: { searchQuery?: string }) {
  const [tier, setTier] = useState<ClassTierFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const counts = aetheriaClassCounts();
  const visible = filterAetheriaClasses(tier, searchQuery);
  const selected = visible.find((c) => c.id === selectedId) ?? null;
  const groups = (["core", "advanced"] as const)
    .map((t) => ({ tier: t, classes: visible.filter((c) => c.tier === t) }))
    .filter((g) => tier === "all" || g.tier === tier);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-2xl" aria-hidden>⚔️</div>
        <div>
          <h3 className="font-display text-lg font-semibold text-amber-400">Classes d'Aetheria</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {counts.all} classes : {counts.core} classiques et {counts.advanced} avancées.
          </p>
        </div>
      </div>

      <div role="group" aria-label="Filtrer les classes par niveau" className="flex flex-wrap gap-1 rounded-lg border border-border bg-card/50 p-1 w-fit max-w-full">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={tier === f.id}
            onClick={() => setTier(f.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              tier === f.id ? "bg-amber-500/20 text-amber-400" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label} ({counts[f.id]})
          </button>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="rounded-lg border border-border bg-card/50 p-6 text-center text-sm text-muted-foreground">
          Aucune classe Aetheria ne correspond à cette recherche.
        </p>
      )}

      {groups.map((group) => group.classes.length > 0 && (
        <section key={group.tier} aria-label={`Classes ${CLASS_TIER_LABELS[group.tier].toLowerCase()}`}>
          <h4 className="mb-3 font-display text-base font-semibold text-foreground">
            Classes {CLASS_TIER_LABELS[group.tier].toLowerCase()} ({group.classes.length})
          </h4>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {group.classes.map((cls) => (
              <button
                key={cls.id}
                type="button"
                aria-pressed={selectedId === cls.id}
                onClick={() => setSelectedId(selectedId === cls.id ? null : cls.id)}
                className={`w-full rounded-xl border p-4 text-left transition-all ${
                  selectedId === cls.id
                    ? "border-amber-500/60 bg-amber-500/10 shadow-lg shadow-amber-500/10"
                    : "border-border bg-card/50 hover:border-amber-500/30 hover:bg-card"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden>{cls.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-semibold text-foreground">{cls.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{cls.tagline}</p>
                  </div>
                  <ClassTierBadge tier={cls.tier} />
                </div>
              </button>
            ))}
          </div>
          {selected && selected.tier === group.tier && <div className="mt-3"><ClassDetail cls={selected} /></div>}
        </section>
      ))}
    </div>
  );
}
