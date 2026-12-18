// Aetheria Codex — relations between classes. Shows only validated data, split
// by tier, and lists everything else in a separate "to validate" view.
// Race/class affinities are a different concept and live on the class sheets.

import { useState } from "react";
import { CLASSES } from "@/lib/aetheria-data";
import {
  ACTIVE_CLASS_RELATIONS, CLASS_RELATIONS_DEFINED, CLASS_SYNERGY_PROPOSALS, CLASS_TIER_LABELS, CLASS_TRIANGLES, PENDING_CLASS_RELATIONS,
  TRIANGLE_TIER_LABELS, activeRelationsOf, classesOfTier, type ClassRelation, type ClassTriangle, type TriangleTier,
} from "@/lib/aetheria-class-relations";
import { getMatchupColor, getMatchupLabel, type MatchupLevel } from "@/lib/aetheria-matchups";
import { ClassTierBadge } from "./AetheriaClassCatalogue";

type View = "relations" | "triangles" | "pending";

const cls = (id: string) => CLASSES.find((c) => c.id === id);
const name = (id: string) => cls(id)?.name ?? id;
const emoji = (id: string) => cls(id)?.emoji ?? "";

function LevelBadge({ level }: { level: MatchupLevel }) {
  const color = getMatchupColor(level);
  return (
    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold"
      style={{ background: `${color}22`, color, border: `1px solid ${color}66` }}>
      {getMatchupLabel(level)}
    </span>
  );
}

function RelationLine({ relation, side }: { relation: ClassRelation; side: "strength" | "weakness" }) {
  const otherId = side === "strength" ? relation.loserId : relation.winnerId;
  return (
    <li className="text-xs">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-medium text-foreground">{emoji(otherId)} {name(otherId)}</span>
        <LevelBadge level={relation.level} />
      </div>
      <p className="text-muted-foreground">{side === "strength" ? relation.strengthNote : relation.weaknessNote}</p>
    </li>
  );
}

function ClassRelationCard({ classId }: { classId: string }) {
  const c = cls(classId)!;
  const { strengths, weaknesses } = activeRelationsOf(classId);
  const empty = strengths.length === 0 && weaknesses.length === 0;
  return (
    <article aria-label={`Relations de ${c.name}`} className="rounded-xl border border-border bg-card/50 p-4">
      <header className="mb-3 flex items-center gap-2">
        <span className="text-xl" aria-hidden>{c.emoji}</span>
        <h5 className="min-w-0 flex-1 font-display text-sm font-semibold text-foreground">{c.name}</h5>
        <ClassTierBadge tier={c.tier} />
      </header>
      {empty ? (
        <p className="text-xs italic text-muted-foreground">Relations de classes à définir.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-green-400">Forces</p>
            {strengths.length === 0 ? <p className="text-xs italic text-muted-foreground">Aucune.</p> : (
              <ul className="space-y-2">{strengths.map((r) => <RelationLine key={r.id} relation={r} side="strength" />)}</ul>
            )}
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-red-400">Faiblesses</p>
            {weaknesses.length === 0 ? <p className="text-xs italic text-muted-foreground">Aucune.</p> : (
              <ul className="space-y-2">{weaknesses.map((r) => <RelationLine key={r.id} relation={r} side="weakness" />)}</ul>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

/** Three classes on a wheel, each arrow pointing from the winner to the loser. */
function TriangleWheel({ triangle }: { triangle: ClassTriangle }) {
  const size = 240;
  const radius = size * 0.34;
  const points = triangle.classIds.map((_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / triangle.classIds.length;
    return { x: size / 2 + radius * Math.cos(angle), y: size / 2 + radius * Math.sin(angle) };
  });
  const at = (id: string) => points[triangle.classIds.indexOf(id)];
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-full max-w-[240px]" role="img" aria-label={`Roue ${triangle.label}`}>
      <defs>
        <marker id={`arrow-${triangle.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={triangle.color} />
        </marker>
      </defs>
      {triangle.edges.map((edge) => {
        const from = at(edge.winnerId);
        const to = at(edge.loserId);
        const length = Math.hypot(to.x - from.x, to.y - from.y);
        const pad = 26;
        const ux = (to.x - from.x) / length;
        const uy = (to.y - from.y) / length;
        return (
          <line key={`${edge.winnerId}>${edge.loserId}`} x1={from.x + ux * pad} y1={from.y + uy * pad} x2={to.x - ux * pad} y2={to.y - uy * pad}
            stroke={triangle.color} strokeWidth={2} markerEnd={`url(#arrow-${triangle.id})`} />
        );
      })}
      {triangle.classIds.map((id, i) => (
        <g key={id}>
          <circle cx={points[i].x} cy={points[i].y} r={22} fill="hsl(var(--card))" stroke={triangle.color} strokeWidth={2} />
          <text x={points[i].x} y={points[i].y} textAnchor="middle" dominantBaseline="central" fontSize={20}>{emoji(id)}</text>
        </g>
      ))}
    </svg>
  );
}

function TriangleCard({ triangle }: { triangle: ClassTriangle }) {
  return (
    <article aria-label={triangle.label} className="rounded-xl border p-4"
      style={{ borderColor: `${triangle.color}44`, background: `${triangle.color}08` }}>
      <h5 className="font-display text-sm font-semibold" style={{ color: triangle.color }}>{triangle.label}</h5>
      <TriangleWheel triangle={triangle} />
      <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
        {triangle.edges.map((e) => (
          <li key={`${e.winnerId}>${e.loserId}`}>
            <span className="font-medium text-foreground">{emoji(e.winnerId)} {name(e.winnerId)}</span> l'emporte sur{" "}
            <span className="font-medium text-foreground">{emoji(e.loserId)} {name(e.loserId)}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

const TRIANGLE_TIERS: { tier: TriangleTier; hint: string }[] = [
  { tier: "classique", hint: "Trois classes classiques." },
  { tier: "avancee", hint: "Trois classes avancées." },
  { tier: "mixte", hint: "Classes classiques et avancées mêlées." },
];

export default function AetheriaClassRelations() {
  const [view, setView] = useState<View>("relations");
  const activeTriangles = CLASS_TRIANGLES.filter((t) => t.status === "active");
  const pendingTriangles = CLASS_TRIANGLES.filter((t) => t.status === "pending");
  const pendingCount = PENDING_CLASS_RELATIONS.length + pendingTriangles.length + CLASS_SYNERGY_PROPOSALS.length;
  const views: { id: View; label: string }[] = [
    { id: "relations", label: `Forces & faiblesses (${ACTIVE_CLASS_RELATIONS.length})` },
    { id: "triangles", label: `Triangles (${activeTriangles.length})` },
    { id: "pending", label: `À valider (${pendingCount})` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-2xl" aria-hidden>⚖️</div>
        <div>
          <h3 className="font-display text-lg font-semibold text-amber-400">Relations de classes</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {CLASS_RELATIONS_DEFINED
              ? "Forces et faiblesses entre classes d'Aetheria, puis triangles d'équilibrage. Seules les relations documentées sont affichées ; les autres attendent une validation."
              : "Relations de classes à définir. Aucune source ne documente encore de forces, de faiblesses ou de triangles entre classes : les propositions issues des anciennes données sont regroupées dans « À valider » et ne sont appliquées nulle part."}
            {" "}Les affinités de race figurent sur la fiche de chaque classe ; les relations entre peuples sont dans l'onglet « Peuples ».
          </p>
        </div>
      </div>

      <div role="group" aria-label="Vue des relations de classes" className="flex w-fit max-w-full flex-wrap gap-1 rounded-lg border border-border bg-card/50 p-1">
        {views.map((v) => (
          <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              view === v.id ? "bg-amber-500/20 text-amber-400" : "text-muted-foreground hover:text-foreground"
            }`}>
            {v.label}
          </button>
        ))}
      </div>

      {view === "relations" && (["core", "advanced"] as const).map((tier) => {
        const classes = classesOfTier(tier);
        return (
          <section key={tier} aria-label={`Relations des classes ${CLASS_TIER_LABELS[tier].toLowerCase()}`}>
            <h4 className="mb-3 font-display text-base font-semibold text-foreground">
              Classes {CLASS_TIER_LABELS[tier].toLowerCase()} ({classes.length})
            </h4>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {classes.map((c) => <ClassRelationCard key={c.id} classId={c.id} />)}
            </div>
          </section>
        );
      })}

      {view === "triangles" && TRIANGLE_TIERS.map(({ tier, hint }) => {
        const triangles = activeTriangles.filter((t) => t.tier === tier);
        return (
          <section key={tier} aria-label={TRIANGLE_TIER_LABELS[tier]}>
            <h4 className="font-display text-base font-semibold text-foreground">{TRIANGLE_TIER_LABELS[tier]} ({triangles.length})</h4>
            <p className="mb-3 text-xs text-muted-foreground">{hint}</p>
            {triangles.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border bg-card/30 p-6 text-center text-sm text-muted-foreground">
                Triangles à définir.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {triangles.map((t) => <TriangleCard key={t.id} triangle={t} />)}
              </div>
            )}
          </section>
        );
      })}

      {view === "pending" && (
        <div className="space-y-6">
          <p className="rounded-lg border border-border bg-card/50 p-3 text-xs text-muted-foreground">
            Ces éléments viennent des anciennes données. Ils ne sont pas appliqués et n'apparaissent nulle part ailleurs tant qu'ils ne sont pas validés.
          </p>
          <section aria-label="Relations à valider">
            <h4 className="mb-3 font-display text-base font-semibold text-foreground">Relations à valider ({PENDING_CLASS_RELATIONS.length})</h4>
            <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
              {PENDING_CLASS_RELATIONS.map((r) => (
                <li key={r.id} className="rounded-lg border border-dashed border-border bg-card/30 p-3 text-xs">
                  <p className="font-medium text-foreground">{emoji(r.winnerId)} {name(r.winnerId)} › {emoji(r.loserId)} {name(r.loserId)}</p>
                  <p className="mt-0.5 text-muted-foreground">{r.strengthNote ?? r.weaknessNote}</p>
                  <p className="mt-1 text-amber-400/80">{r.pendingReason}</p>
                </li>
              ))}
            </ul>
          </section>
          <section aria-label="Triangles à valider">
            <h4 className="mb-3 font-display text-base font-semibold text-foreground">Triangles à valider ({pendingTriangles.length})</h4>
            <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
              {pendingTriangles.map((t) => (
                <li key={t.id} className="rounded-lg border border-dashed border-border bg-card/30 p-3 text-xs">
                  <p className="font-medium text-foreground">{t.label} — {t.classIds.map(name).join(", ")}</p>
                  <p className="mt-0.5 text-muted-foreground">{t.description}</p>
                  <p className="mt-1 text-amber-400/80">{t.pendingReason}</p>
                </li>
              ))}
            </ul>
          </section>
          {CLASS_SYNERGY_PROPOSALS.length > 0 && (
            <section aria-label="Synergies à valider">
              <h4 className="mb-3 font-display text-base font-semibold text-foreground">Synergies à valider ({CLASS_SYNERGY_PROPOSALS.length})</h4>
              <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                {CLASS_SYNERGY_PROPOSALS.map((s) => (
                  <li key={s.id} className="rounded-lg border border-dashed border-border bg-card/30 p-3 text-xs">
                    <p className="font-medium text-foreground">{s.classIds.map(name).join(" + ")}</p>
                    <p className="mt-0.5 text-muted-foreground">{s.note}</p>
                    <p className="mt-1 text-amber-400/80">{s.pendingReason}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
