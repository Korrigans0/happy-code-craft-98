import type { CSSProperties } from "react";
import IvyVine from "./IvyVine";

const WISPS = Array.from({ length: 18 }, (_, index) => ({
  "--wisp-x": `${(index * 41 + 7) % 96}%`,
  "--wisp-y": `${(index * 29 + 13) % 88}%`,
  "--wisp-delay": `${index * -.73}s`,
  "--wisp-duration": `${7 + (index % 5)}s`,
} as CSSProperties));
const FLOATING_RUNES = ["ᚠ", "ᚢ", "ᚦ", "ᚨ", "ᚱ"];

function StonePillar({ side }: { side: "left" | "right" }) {
  return (
    <svg className={`hero-stone hero-stone--${side}`} viewBox="0 0 180 760" aria-hidden="true">
      <defs>
        <linearGradient id={`stone-${side}`} x1="0" x2="1">
          <stop offset="0" stopColor="hsl(218 24% 8%)" />
          <stop offset=".55" stopColor="hsl(213 22% 17%)" />
          <stop offset="1" stopColor="hsl(197 28% 10%)" />
        </linearGradient>
      </defs>
      <path fill={`url(#stone-${side})`} d="M16 760V130h18V83h23V39h67v44h23v47h17v630z" />
      <path className="hero-stone-lines" d="M17 154h146M17 262h146M17 385h146M17 521h146M17 653h146M58 84v675M122 84v675" />
      <path className="hero-stone-arch" d="M22 102C34 8 147 -5 160 102" />
    </svg>
  );
}

export default function HeroDecor() {
  return (
    <div className="hero-decor" aria-hidden="true">
      <div className="hero-light-rays"><i /><i /><i /></div>
      <svg className="hero-rune-circle" viewBox="0 0 500 500">
        <circle cx="250" cy="250" r="205" />
        <circle cx="250" cy="250" r="181" />
        <circle cx="250" cy="250" r="126" />
        <path d="M250 45v410M45 250h410M105 105l290 290M395 105L105 395" />
        {FLOATING_RUNES.map((rune, index) => {
          const angle = (index / FLOATING_RUNES.length) * Math.PI * 2 - Math.PI / 2;
          return <text key={rune} x={250 + Math.cos(angle) * 193} y={258 + Math.sin(angle) * 193}>{rune}</text>;
        })}
      </svg>
      <StonePillar side="left" /><StonePillar side="right" />
      <IvyVine side="left" /><IvyVine side="right" />
      <div className="hero-wisps">{WISPS.map((style, index) => <i key={index} style={style} />)}</div>
      <div className="hero-floating-runes">
        {FLOATING_RUNES.map((rune, index) => <span key={rune} style={{ "--floating-index": index } as CSSProperties}>{rune}</span>)}
      </div>
    </div>
  );
}
