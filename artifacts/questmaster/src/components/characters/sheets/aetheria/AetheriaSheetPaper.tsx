// Parchment layout of the Aetheria sheet. Purely presentational: every value
// comes from the sheet model and every edit goes through `update`.

import type { ReactNode } from "react";
import {
  Backpack, BookOpen, Coins, Dumbbell, Eye, Feather, Footprints, Hand, Heart, HeartCrack, Link2, PawPrint,
  ScrollText, Shield, ShieldCheck, Shirt, Sparkles, Swords, Target, TriangleAlert, User, Wind, Zap, Droplet,
} from "lucide-react";
import { RACES, CLASSES, getAffinity } from "@/lib/aetheria-data";
import {
  AETHERIA_CLASS_NAMES, AETHERIA_DEFENSE_CAP, AETHERIA_MAX_LEVEL, AETHERIA_RACE_NAMES, AETHERIA_STAT_MAX,
  AETHERIA_STAT_MIN, AETHERIA_WEAPON_DICE, aetheriaDefense, aetheriaModifier, aetheriaPeMax, clampLevel, clampStat,
  isStatOutOfRules, subclassOptions, withStoredValue,
  type AetheriaSheetData, type AetheriaStatKey,
} from "@/lib/game-systems/aetheria/sheetModel";
import { GlyphesPortraitUpload } from "../GlyphesPortraitUpload";

interface PaperProps {
  sheet: AetheriaSheetData;
  storedLevel: number;
  avatarUrl: string | null;
  canEdit: boolean;
  print?: boolean;
  update: (change: (prev: AetheriaSheetData) => AetheriaSheetData) => void;
  onPortrait?: (url: string) => void;
}

const STATS: { key: AetheriaStatKey; label: string; tone: string; icon: typeof Dumbbell }[] = [
  { key: "FOR", label: "Force", tone: "force", icon: Dumbbell },
  { key: "AGI", label: "Agilité", tone: "agilite", icon: Wind },
  { key: "ESP", label: "Esprit", tone: "esprit", icon: Eye },
  { key: "END", label: "Endurance", tone: "endurance", icon: ShieldCheck },
];

const TURN = [
  { icon: Footprints, label: "1 Mouvement" },
  { icon: Swords, label: "1 Action" },
  { icon: Hand, label: "1 Action gratuite" },
  { icon: Shield, label: "1 Réaction" },
];

const signed = (n: number) => (n >= 0 ? `+${n}` : `${n}`);
const toInt = (raw: string) => {
  const n = parseInt(raw, 10);
  return Number.isFinite(n) ? n : 0;
};

function Ribbon({ children }: { children: ReactNode }) {
  return (
    <div className="ae-ribbon">
      <span className="ae-ribbon-label"><i aria-hidden>✦</i>{children}<i aria-hidden>✦</i></span>
    </div>
  );
}

function Warning({ children }: { children: ReactNode }) {
  return <p className="ae-warning"><TriangleAlert aria-hidden />{children}</p>;
}

export default function AetheriaSheetPaper({ sheet, storedLevel, avatarUrl, canEdit, print, update, onPortrait }: PaperProps) {
  const ro = !canEdit;
  const set = <K extends keyof AetheriaSheetData>(key: K, value: AetheriaSheetData[K]) =>
    update((prev) => ({ ...prev, [key]: value }));

  /** Single-line text field. */
  const text = (label: string, value: string, onChange: (v: string) => void, opts: { icon?: ReactNode; hideLabel?: boolean } = {}) => (
    <label className="ae-line">
      {opts.icon}
      <span className={opts.hideLabel ? "sr-only" : "ae-label"}>{label}{opts.hideLabel ? "" : " :"}</span>
      <input className="ae-input" aria-label={label} value={value} readOnly={ro} onChange={(e) => onChange(e.target.value)} />
    </label>
  );

  /** Multi-line text: a growing block when printed so nothing is cut. */
  const area = (label: string, value: string, onChange: (v: string) => void, rows: number, cls = "") =>
    print ? (
      <div className={`ae-area ae-area-print ${cls}`}>{value}</div>
    ) : (
      <textarea className={`ae-area ${cls}`} aria-label={label} rows={rows} value={value} readOnly={ro}
        onChange={(e) => onChange(e.target.value)} />
    );

  const number = (label: string, value: number, onChange: (v: number) => void, cls = "ae-num") => (
    <input className={cls} type="number" inputMode="numeric" aria-label={label} value={value} readOnly={ro}
      onChange={(e) => onChange(toInt(e.target.value))} />
  );

  const select = (label: string, value: string, options: string[], onChange: (v: string) => void) => (
    <label className="ae-id-field">
      <span className="ae-label">{label} :</span>
      <select className="ae-input ae-select" aria-label={label} value={value} disabled={ro} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );

  const raceOptions = withStoredValue(AETHERIA_RACE_NAMES, sheet.race);
  const classOptions = withStoredValue(AETHERIA_CLASS_NAMES, sheet.className);
  const subOptions = subclassOptions(sheet.className);
  const peMax = aetheriaPeMax(sheet.stats.ESP);
  const hpPct = Math.max(0, Math.min(100, (sheet.hp / Math.max(1, sheet.maxHp)) * 100));
  const pePct = Math.max(0, Math.min(100, (sheet.pe / Math.max(1, peMax)) * 100));
  const affinity = getAffinity(
    RACES.find((r) => r.name === sheet.race)?.id || "",
    CLASSES.find((c) => c.name === sheet.className)?.id || "",
  );

  const weapon = (index: 0 | 1, label: string) => {
    const w = sheet.weapons[index];
    const patch = (part: Partial<typeof w>) =>
      update((prev) => {
        const weapons = [...prev.weapons] as AetheriaSheetData["weapons"];
        weapons[index] = { ...weapons[index], ...part };
        return { ...prev, weapons };
      });
    return (
      <div className="ae-weapon">
        {text(label, w.name, (v) => patch({ name: v }), { icon: <Swords aria-hidden className="ae-ico" /> })}
        <div className="ae-weapon-row">
          <span className="ae-label ae-small">Type :</span>
          <span className="ae-dice" role="radiogroup" aria-label={`Dé de ${label.toLowerCase()}`}>
            {AETHERIA_WEAPON_DICE.map((die) => (
              <label key={die}>
                <input type="radio" name={`ae-die-${index}${print ? "-print" : ""}`} checked={w.die === die}
                  disabled={ro && w.die !== die} readOnly={ro} onChange={() => patch({ die })} />
                {die.slice(1)}
              </label>
            ))}
          </span>
          <label className="ae-line ae-bonus">
            <span className="ae-label ae-small">Bonus :</span>
            <input className="ae-input" aria-label={`Bonus de ${label.toLowerCase()}`} value={w.bonus} readOnly={ro} onChange={(e) => patch({ bonus: e.target.value })} />
          </label>
        </div>
      </div>
    );
  };

  return (
    <article className={`ae-sheet${print ? " ae-sheet-print" : ""}`} aria-label="Fiche de personnage Aetheria">
      <header className="ae-banner">
        <svg className="ae-crystal" viewBox="0 0 24 34" aria-hidden>
          <path d="M12 0 22 12 12 34 2 12Z" fill="hsl(var(--ae-crystal))" />
          <path d="M12 0 12 34 2 12Z" fill="hsl(var(--ae-crystal-dark))" />
          <path d="M2 12H22L12 0Z" fill="hsl(0 0% 100% / .35)" />
        </svg>
        <h1>Aetheria</h1>
      </header>

      <section className="ae-identity" aria-label="Identité">
        <label className="ae-id-field ae-id-name">
          <span className="ae-label">Nom :</span>
          <input className="ae-input" aria-label="Nom" value={sheet.name} readOnly={ro} onChange={(e) => set("name", e.target.value)} />
        </label>
        {select("Race", sheet.race, raceOptions, (v) => set("race", v))}
        {select("Classe", sheet.className, classOptions, (v) => update((prev) => ({ ...prev, className: v })))}
        {subOptions.length > 0 ? (
          select("Sous-classe", sheet.subclass, withStoredValue(["", ...subOptions], sheet.subclass), (v) => set("subclass", v))
        ) : (
          <label className="ae-id-field">
            <span className="ae-label">Sous-classe :</span>
            <input className="ae-input" aria-label="Sous-classe" value={sheet.subclass} readOnly={ro} onChange={(e) => set("subclass", e.target.value)} />
          </label>
        )}
        <label className="ae-level">
          <span className="ae-label">Niveau :</span>
          <span className="ae-level-badge">
            {number("Niveau", sheet.level, (v) => set("level", clampLevel(v, storedLevel)), "ae-level-input")}
          </span>
        </label>
      </section>
      {sheet.level > AETHERIA_MAX_LEVEL && <Warning>Niveau au-dessus du maximum Aetheria ({AETHERIA_MAX_LEVEL}).</Warning>}
      {affinity && affinity.bonusChoices.length > 0 && (
        <p className="ae-affinity">✦ Affinité {affinity.level} : {affinity.loreReason}</p>
      )}

      <div className="ae-top">
        <div className="ae-portrait">
          {avatarUrl ? <img src={avatarUrl} alt={`Portrait de ${sheet.name || "ce personnage"}`} /> : <User aria-hidden />}
          {onPortrait && !print && <div className="ae-portrait-action"><GlyphesPortraitUpload onChange={onPortrait} /></div>}
        </div>

        <section className="ae-panel ae-story">
          <Ribbon>Histoire &amp; Motivations</Ribbon>
          <div className="ae-line ae-line-top">
            <ScrollText aria-hidden className="ae-ico" />
            <span className="ae-label">Histoire :</span>
            {area("Histoire", sheet.backstory, (v) => set("backstory", v), 2)}
          </div>
          {text("Ambition", sheet.ambition, (v) => set("ambition", v), { icon: <Target aria-hidden className="ae-ico" /> })}
          {text("Peur / Faiblesse", sheet.fear, (v) => set("fear", v), { icon: <HeartCrack aria-hidden className="ae-ico" /> })}
          {text("Lien avec Aetheria", sheet.bond, (v) => set("bond", v), { icon: <Link2 aria-hidden className="ae-ico" /> })}
        </section>

        <section className="ae-state">
          <h2>État du personnage</h2>
          <div className="ae-gauge">
            <Heart aria-hidden className="ae-gauge-ico ae-hp" />
            <span className="ae-gauge-label">PV</span>
            {number("PV actuels", sheet.hp, (v) => set("hp", Math.max(0, v)), "ae-box")}
            <span aria-hidden>/</span>
            {number("PV maximum", sheet.maxHp, (v) => set("maxHp", Math.max(1, v)), "ae-box")}
          </div>
          <div className="ae-bar ae-bar-hp"><span style={{ width: `${hpPct}%` }} /></div>
          <div className="ae-gauge">
            <Droplet aria-hidden className="ae-gauge-ico ae-pe" />
            <span className="ae-gauge-label">PE</span>
            {number("PE actuels", sheet.pe, (v) => set("pe", Math.max(0, Math.min(peMax, v))), "ae-box")}
            <span aria-hidden>/</span>
            <output className="ae-box ae-box-auto" aria-label="PE maximum" title="5 + Esprit">{peMax}</output>
          </div>
          <div className="ae-bar ae-bar-pe"><span style={{ width: `${pePct}%` }} /></div>
          <p className="ae-hint">PE max = 5 + Esprit</p>
        </section>
      </div>

      <Ribbon>Caractéristiques</Ribbon>
      <section className="ae-stats" aria-label="Caractéristiques">
        {STATS.map(({ key, label, tone, icon: Icon }) => {
          const value = sheet.stats[key];
          return (
            <div key={key} className={`ae-stat ae-${tone}`}>
              <div className="ae-stat-head"><Icon aria-hidden />{label}</div>
              <div className="ae-stat-body">
                {number(label, value, (v) => update((prev) => ({ ...prev, stats: { ...prev.stats, [key]: clampStat(v) } })), "ae-stat-input")}
                <span className="ae-stat-mod" aria-label={`Modificateur de ${label}`}>{signed(aetheriaModifier(value))}</span>
                {isStatOutOfRules(value) && <Warning>Hors règles ({AETHERIA_STAT_MIN}–{AETHERIA_STAT_MAX})</Warning>}
              </div>
            </div>
          );
        })}
      </section>

      <div className="ae-row">
        <section className="ae-panel">
          <Ribbon>Défenses</Ribbon>
          {([
            ["Défense Physique", sheet.stats.AGI, "Agilité"],
            ["Défense Magique", sheet.stats.ESP, "Esprit"],
          ] as const).map(([label, stat, statLabel]) => (
            <div key={label} className="ae-line">
              <Shield aria-hidden className="ae-ico ae-ico-gold" />
              <span className="ae-label">{label} :</span>
              <output className="ae-input ae-input-num ae-auto" aria-label={label}>{aetheriaDefense(stat)}</output>
              <span className="ae-hint ae-nowrap">10 + {statLabel} · Max {AETHERIA_DEFENSE_CAP}</span>
            </div>
          ))}
        </section>
        <section className="ae-panel">
          <Ribbon>Réduction de dégâts</Ribbon>
          <div className="ae-pair">
            {text("Physique", sheet.redPhy, (v) => set("redPhy", v), { icon: <Swords aria-hidden className="ae-ico" /> })}
            {text("Magique", sheet.redMag, (v) => set("redMag", v), { icon: <Sparkles aria-hidden className="ae-ico ae-ico-magic" /> })}
          </div>
        </section>
      </div>

      <div className="ae-row">
        <section className="ae-panel">
          <Ribbon>Armes</Ribbon>
          {weapon(0, "Arme principale")}
          {weapon(1, "Arme secondaire")}
        </section>
        <section className="ae-panel">
          <Ribbon>Armure</Ribbon>
          {text("Type", sheet.armor.type, (v) => set("armor", { ...sheet.armor, type: v }), { icon: <Shirt aria-hidden className="ae-ico" /> })}
          {text("Réduction", sheet.armor.reduction, (v) => set("armor", { ...sheet.armor, reduction: v }))}
          {text("Effet / Contraintes", sheet.armor.effect, (v) => set("armor", { ...sheet.armor, effect: v }))}
        </section>
      </div>

      <div className="ae-row">
        <section className="ae-card ae-card-bordeaux">
          <h2><i aria-hidden>✦</i>Compétences<i aria-hidden>✦</i></h2>
          <div className="ae-card-body">
            {([0, 1] as const).map((i) => (
              <label key={i} className="ae-line">
                <span className="ae-plus" aria-hidden>+1</span>
                <span className="sr-only">Compétence {i + 1} (+1)</span>
                <input className="ae-input" value={sheet.skills[i]} readOnly={ro}
                  onChange={(e) => {
                    const skills = [...sheet.skills] as AetheriaSheetData["skills"];
                    skills[i] = e.target.value;
                    set("skills", skills);
                  }} />
              </label>
            ))}
          </div>
        </section>
        <section className="ae-card ae-card-brown">
          <h2><PawPrint aria-hidden /><i aria-hidden>✦</i>Familier / Monture<i aria-hidden>✦</i></h2>
          <div className="ae-card-body ae-deco">
            <PawPrint aria-hidden className="ae-deco-ico" />
            {text("Nom", sheet.companion.name, (v) => set("companion", { ...sheet.companion, name: v }))}
            {text("Type", sheet.companion.type, (v) => set("companion", { ...sheet.companion, type: v }))}
            {text("Effet", sheet.companion.effect, (v) => set("companion", { ...sheet.companion, effect: v }))}
          </div>
        </section>
      </div>

      <div className="ae-row">
        <section className="ae-card ae-card-navy">
          <h2><i aria-hidden>✦</i>Compétences de classe<i aria-hidden>✦</i></h2>
          <div className="ae-card-body ae-deco">
            <BookOpen aria-hidden className="ae-deco-ico" />
            <div className="ae-line ae-line-top">
              <span className="ae-label">Capacités actuelles :</span>
              {area("Capacités actuelles", sheet.classSkills.current, (v) => set("classSkills", { ...sheet.classSkills, current: v }), 2)}
            </div>
            {text("Évolution", sheet.classSkills.evolution, (v) => set("classSkills", { ...sheet.classSkills, evolution: v }))}
            {([0, 1, 2] as const).map((i) => (
              <div key={i} className="ae-choice">
                {text(`Choix ${i + 1}`, sheet.classSkills.choices[i], (v) => {
                  const choices = [...sheet.classSkills.choices] as AetheriaSheetData["classSkills"]["choices"];
                  choices[i] = v;
                  set("classSkills", { ...sheet.classSkills, choices });
                }, { icon: <span className="ae-bullet" aria-hidden>✦</span> })}
              </div>
            ))}
          </div>
        </section>
        <section className="ae-turn" aria-label="Règles du tour de jeu">
          <h2><i aria-hidden>✦</i>Règles – Tour de jeu<i aria-hidden>✦</i></h2>
          <ul>
            {TURN.map(({ icon: Icon, label }) => (
              <li key={label}><Icon aria-hidden />{label}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="ae-row">
        <section className="ae-panel ae-deco">
          <Ribbon><Backpack aria-hidden className="ae-ribbon-ico" />Inventaire</Ribbon>
          <Backpack aria-hidden className="ae-deco-ico" />
          <div className="ae-inventory">
            {sheet.inventory.map((item, i) => (
              <label key={i} className="ae-line">
                <span className="ae-bullet" aria-hidden>✦</span>
                <span className="sr-only">Objet {i + 1}</span>
                <input className="ae-input" value={item} readOnly={ro}
                  onChange={(e) => {
                    const inventory = [...sheet.inventory];
                    inventory[i] = e.target.value;
                    set("inventory", inventory);
                  }} />
              </label>
            ))}
          </div>
          <div className="ae-line ae-gold">
            <Coins aria-hidden className="ae-ico ae-ico-gold" />
            <span className="ae-label">Or :</span>
            {number("Or", sheet.gold, (v) => set("gold", Math.max(0, v)), "ae-input ae-input-num")}
          </div>
        </section>
        <section className="ae-panel ae-deco ae-notes">
          <Ribbon>Notes</Ribbon>
          <Feather aria-hidden className="ae-deco-ico" />
          {area("Notes", sheet.notes, (v) => set("notes", v), 7, "ae-area-notes")}
        </section>
      </div>

      <footer className="ae-footer" aria-hidden>
        <svg className="ae-crystal" viewBox="0 0 24 34"><path d="M12 0 22 12 12 34 2 12Z" fill="hsl(var(--ae-crystal))" /><path d="M12 0 12 34 2 12Z" fill="hsl(var(--ae-crystal-dark))" /></svg>
      </footer>
    </article>
  );
}
