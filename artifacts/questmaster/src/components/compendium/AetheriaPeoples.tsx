// Aetheria Codex — peoples and the lore relations between them. Reads only the
// Aetheria catalogues. Relations here are narrative: no bonus, no game effect,
// and nothing to do with class relations.

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { RACES, type AetheriaRace } from "@/lib/aetheria-data";
import { filterAetheriaRaces } from "@/lib/aetheria-codex";
import {
  CITED_PEOPLES, NEBULIS_RUPTURE, PEOPLE_KIND_LABELS, PEOPLE_RELATIONS, PEOPLE_SECTION_LABELS, PEOPLE_TONE_LABELS,
  filterPeopleRelations, peopleBranches, peopleProfileOf, peopleRelationsOf, peoplesOfKind, resolvePeopleParty,
  type PeopleKind, type PeopleRelation, type PeopleRelationSection, type PeopleRelationTone,
} from "@/lib/aetheria-peoples";

type View = "peoples" | "relations";

const KINDS: PeopleKind[] = ["peuple-racine", "ancien-peuple", "transformation"];
const SECTIONS: PeopleRelationSection[] = ["alliances-naturelles", "tensions-majeures", "relations-complexes"];
const TONES = Object.keys(PEOPLE_TONE_LABELS) as PeopleRelationTone[];

const TONE_CLASSES: Record<PeopleRelationTone, string> = {
  alliance: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  respect: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  acceptation: "border-teal-500/40 bg-teal-500/10 text-teal-300",
  instable: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  mefiance: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  tension: "border-red-500/40 bg-red-500/10 text-red-300",
  opposition: "border-rose-500/40 bg-rose-500/10 text-rose-300",
  rejet: "border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-300",
  distance: "border-slate-400/40 bg-slate-400/10 text-slate-300",
};

const pagesLabel = (pages: number[]) => `p. ${pages.join("–")}`;

function ToneBadge({ tone }: { tone: PeopleRelationTone }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${TONE_CLASSES[tone]}`}>
      {PEOPLE_TONE_LABELS[tone]}
    </span>
  );
}

function PartyName({ id }: { id: string }) {
  const party = resolvePeopleParty(id);
  if (!party) return <span>{id}</span>;
  return (
    <span className="font-medium text-foreground">
      {party.emoji && <span aria-hidden>{party.emoji} </span>}{party.name}
      {party.type === "cited" && <span className="ml-1 text-[10px] font-normal italic text-muted-foreground">(peuple cité, sans fiche)</span>}
    </span>
  );
}

function RelationCard({ relation }: { relation: PeopleRelation }) {
  return (
    <li className="rounded-lg border border-border bg-card/50 p-3 text-xs">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <p className="min-w-0 flex-1 basis-40">
          <PartyName id={relation.parties[0]} />
          <span className="mx-1.5 text-muted-foreground" aria-label={relation.directed ? "envers" : "et"}>{relation.directed ? "→" : "↔"}</span>
          <PartyName id={relation.parties[1]} />
        </p>
        <ToneBadge tone={relation.tone} />
      </div>
      <p className="mt-1.5 font-medium text-foreground">{relation.label}</p>
      <p className="mt-0.5 text-muted-foreground">{relation.justification}</p>
      <p className="mt-1.5 italic text-muted-foreground">{relation.quotes.map((q) => `« ${q} »`).join(" · ")}</p>
      {relation.variant && <p className="mt-1 text-amber-400/80">Variante — {relation.variant}</p>}
      <p className="mt-1.5 text-[10px] uppercase tracking-wider text-muted-foreground/70">Source : Race, chap. II, {pagesLabel(relation.pages)}</p>
    </li>
  );
}

function PeopleCard({ race, open, onToggle }: { race: AetheriaRace; open: boolean; onToggle: () => void }) {
  const profile = peopleProfileOf(race.id);
  const branches = peopleBranches(race);
  const relations = peopleRelationsOf(race.id);
  const panelId = `people-${race.id}`;
  return (
    <article aria-label={race.name} className="rounded-xl border border-border bg-card/50">
      <button type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle}
        className="flex w-full items-start gap-3 p-4 text-left">
        <span className="text-2xl" aria-hidden>{race.emoji}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-sm font-semibold text-foreground">{race.name}</span>
          <span className="block text-xs italic text-muted-foreground">{race.tagline}</span>
        </span>
        <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div id={panelId} className="space-y-3 border-t border-border p-4 text-xs">
          <p className="text-muted-foreground">{race.description}</p>
          {profile?.origin && (
            <section aria-label="Origine" className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
              <h5 className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-400">Origine</h5>
              <p className="text-muted-foreground">{profile.origin.cause}</p>
              {profile.origin.lineageIds.length > 0 && (
                <p className="mt-1 text-muted-foreground">
                  Peuples d'origine cités : {profile.origin.lineageIds.map((id, i) => (
                    <span key={id}>{i > 0 && ", "}<PartyName id={id} /></span>
                  ))}.
                </p>
              )}
              <p className="mt-1 italic text-muted-foreground">{profile.origin.lineageNote}</p>
            </section>
          )}
          <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div><dt className="font-semibold text-foreground">Apparence</dt><dd className="text-muted-foreground">{race.appearance}</dd></div>
            <div><dt className="font-semibold text-foreground">Culture</dt><dd className="text-muted-foreground">{race.culture}</dd></div>
            <div className="sm:col-span-2"><dt className="font-semibold text-foreground">Place dans le monde</dt><dd className="text-muted-foreground">{race.place_in_world}</dd></div>
          </dl>
          {branches && (
            <section aria-label={branches.label}>
              <h5 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{branches.label} ({branches.items.length})</h5>
              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {branches.items.map((b) => (
                  <li key={b.id} className="rounded-md border border-border bg-background/40 p-2">
                    <span className="font-medium text-foreground">{b.name}</span>
                    <span className="block text-muted-foreground">{b.description}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section aria-label="Relations avec les autres peuples">
            <h5 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Relations avec les autres peuples ({relations.length})</h5>
            {relations.length === 0 ? (
              <p className="italic text-muted-foreground">Aucune relation documentée dans le chapitre « Relations & Cultures ».</p>
            ) : (
              <ul className="space-y-1.5">
                {relations.map((r) => {
                  const otherId = r.parties[0] === race.id ? r.parties[1] : r.parties[0];
                  return (
                    <li key={r.id} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <ToneBadge tone={r.tone} />
                      <span className="min-w-0"><PartyName id={otherId} /> <span className="text-muted-foreground">— {r.label}</span></span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
          {profile && <p className="text-[10px] uppercase tracking-wider text-muted-foreground/70">Source : Race, chap. I, {pagesLabel(profile.pages)}</p>}
        </div>
      )}
    </article>
  );
}

export default function AetheriaPeoples({ searchQuery = "" }: { searchQuery?: string }) {
  const [view, setView] = useState<View>("peoples");
  const [openId, setOpenId] = useState<string | null>(null);
  const [tone, setTone] = useState<PeopleRelationTone | "all">("all");
  const races = filterAetheriaRaces(searchQuery);
  const relations = filterPeopleRelations(tone, searchQuery);
  const usedTones = TONES.filter((t) => PEOPLE_RELATIONS.some((r) => r.tone === t));
  const views: { id: View; label: string }[] = [
    { id: "peoples", label: `Peuples (${races.length === RACES.length ? RACES.length : `${races.length} sur ${RACES.length}`})` },
    { id: "relations", label: `Relations entre peuples (${relations.length === PEOPLE_RELATIONS.length ? PEOPLE_RELATIONS.length : `${relations.length} sur ${PEOPLE_RELATIONS.length}`})` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-2xl" aria-hidden>🧬</div>
        <div>
          <h3 className="font-display text-lg font-semibold text-amber-400">Peuples d'Aetheria</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Aetheria n'est pas un monde de races séparées, mais un monde de couches : peuples, anciens peuples et peuples transformés.
            Les relations décrites ici relèvent de l'histoire du monde : elles ne donnent aucun bonus et ne sont pas des relations entre classes.
          </p>
        </div>
      </div>

      <div role="group" aria-label="Vue des peuples" className="flex w-fit max-w-full flex-wrap gap-1 rounded-lg border border-border bg-card/50 p-1">
        {views.map((v) => (
          <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              view === v.id ? "bg-amber-500/20 text-amber-400" : "text-muted-foreground hover:text-foreground"
            }`}>
            {v.label}
          </button>
        ))}
      </div>

      {view === "peoples" && (
        <>
          {races.length === 0 && <p className="text-sm italic text-muted-foreground">Aucun peuple d'Aetheria ne correspond à cette recherche.</p>}
          {KINDS.map((kind) => {
            const list = peoplesOfKind(kind, races);
            if (list.length === 0) return null;
            const meta = PEOPLE_KIND_LABELS[kind];
            return (
              <section key={kind} aria-label={meta.plural}>
                <h4 className="font-display text-base font-semibold text-foreground">{meta.plural} ({list.length})</h4>
                <p className="mb-3 text-xs text-muted-foreground">{meta.hint}</p>
                <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
                  {list.map((race) => (
                    <PeopleCard key={race.id} race={race} open={openId === race.id}
                      onToggle={() => setOpenId((current) => (current === race.id ? null : race.id))} />
                  ))}
                </div>
              </section>
            );
          })}
          {!searchQuery.trim() && (
            <section aria-label="Peuples cités sans fiche">
              <h4 className="font-display text-base font-semibold text-foreground">Peuples cités, sans fiche ({CITED_PEOPLES.length})</h4>
              <p className="mb-3 text-xs text-muted-foreground">Nommés dans les textes, mais pas encore décrits : ils ne peuvent pas être choisis pour un personnage.</p>
              <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                {CITED_PEOPLES.map((p) => (
                  <li key={p.id} className="rounded-lg border border-dashed border-border bg-card/30 p-3 text-xs">
                    <p className="font-medium text-foreground"><span aria-hidden>{p.emoji} </span>{p.name}</p>
                    <p className="mt-0.5 text-muted-foreground">{p.note}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground/70">Source : Race, {pagesLabel(p.pages).replace(/–/g, ", ")}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      {view === "relations" && (
        <>
          <div role="group" aria-label="Filtrer par nature de relation" className="flex flex-wrap gap-1.5">
            {(["all", ...usedTones] as const).map((t) => (
              <button key={t} type="button" aria-pressed={tone === t} onClick={() => setTone(t)}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  tone === t ? "border-amber-500/60 bg-amber-500/20 text-amber-400" : "border-border text-muted-foreground hover:text-foreground"
                }`}>
                {t === "all" ? "Toutes" : PEOPLE_TONE_LABELS[t]}
              </button>
            ))}
          </div>
          {relations.length === 0 && <p className="text-sm italic text-muted-foreground">Aucune relation ne correspond.</p>}
          {SECTIONS.map((section) => {
            const list = relations.filter((r) => r.section === section);
            if (list.length === 0) return null;
            return (
              <section key={section} aria-label={PEOPLE_SECTION_LABELS[section]}>
                <h4 className="mb-3 font-display text-base font-semibold text-foreground">{PEOPLE_SECTION_LABELS[section]} ({list.length})</h4>
                <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                  {list.map((r) => <RelationCard key={r.id} relation={r} />)}
                </ul>
              </section>
            );
          })}
          <aside aria-label={NEBULIS_RUPTURE.title} className="rounded-lg border border-border bg-card/50 p-3 text-xs">
            <p className="font-medium text-foreground">🌫 {NEBULIS_RUPTURE.title}</p>
            <p className="mt-0.5 text-muted-foreground">{NEBULIS_RUPTURE.text}</p>
            <p className="mt-1.5 text-[10px] uppercase tracking-wider text-muted-foreground/70">Source : Race, chap. II, {pagesLabel(NEBULIS_RUPTURE.pages)}</p>
          </aside>
        </>
      )}
    </div>
  );
}
