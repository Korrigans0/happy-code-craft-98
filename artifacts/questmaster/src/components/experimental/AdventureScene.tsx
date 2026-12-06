import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play, Columns2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import sanctum from "@/assets/experimental/aetheria-sanctum.jpg";
import campaigns from "@/assets/experimental/campaigns.webp";
import characters from "@/assets/experimental/characters.webp";
import codex from "@/assets/experimental/codex.webp";
import subscriptions from "@/assets/experimental/subscriptions.webp";
import partners from "@/assets/experimental/partners.webp";
import { adventureDestinations } from "./adventure-destinations";
import { useAdventureScene } from "./useAdventureScene";
import "./AdventureScene.css";
import { AdventureEnergy } from "./AdventureEnergy";

const artifacts = [campaigns, characters, codex, subscriptions, partners];
const artifactHues = adventureDestinations.map((item) => item.hue);
const dust = Array.from({ length: 18 }, (_, i) => ({
  "--dust-x": `${(i * 37 + 11) % 100}%`, "--dust-y": `${(i * 19 + 7) % 100}%`, "--dust-delay": `${i * -.7}s`,
} as CSSProperties));

const RING_STEP = (Math.PI * 2) / adventureDestinations.length;

// Places every destination on an ellipse around the crystal: the item whose
// index matches the ring position sits at the front-bottom, the others recede.
function layoutRing(orbit: HTMLElement, position: number) {
  const mobile = orbit.clientWidth < 640;
  const rx = Math.min(orbit.clientWidth * (mobile ? .34 : .36), 460);
  const ry = Math.min(orbit.clientHeight * (mobile ? .22 : .36), mobile ? 125 : 170);
  orbit.style.setProperty("--ring-rx", `${rx}px`);
  orbit.style.setProperty("--ring-ry", `${ry}px`);
  orbit.querySelectorAll<HTMLElement>(".adventure-object").forEach((item, index) => {
    const angle = (index - position) * RING_STEP;
    const depth = (Math.cos(angle) + 1) / 2;
    item.style.setProperty("--ring-x", `${(Math.sin(angle) * rx).toFixed(1)}px`);
    item.style.setProperty("--ring-y", `${(Math.cos(angle) * ry).toFixed(1)}px`);
    item.style.setProperty("--ring-scale", (.42 + .58 * depth).toFixed(3));
    item.style.setProperty("--ring-opacity", (.35 + .65 * depth).toFixed(3));
    item.style.setProperty("--ring-z", String(Math.round(depth * 10) + 1));
    item.dataset.depth = depth < .5 ? "far" : "near";
  });
}

export default function AdventureScene({ onCompare }: { onCompare: () => void }) {
  const orbitRef = useRef<HTMLElement>(null);
  const ringPosition = useRef(0);
  const onRing = useCallback((position: number) => {
    ringPosition.current = position;
    if (orbitRef.current) layoutRing(orbitRef.current, position);
  }, []);
  const { trackRef, stageRef, active, setActive, select, simplified, paused, setPaused } = useAdventureScene(artifactHues, onRing);
  const selected = adventureDestinations[active];
  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;
    const observer = new ResizeObserver(() => layoutRing(orbit, ringPosition.current));
    observer.observe(orbit);
    return () => observer.disconnect();
  }, []);
  const [arrived, setArrived] = useState(0);
  const [impact, setImpact] = useState(0);
  const onArrival = useCallback((index: number) => { setArrived(index); setImpact(value => value + 1); }, []);

  const parallax = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || simplified || paused) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", String((event.clientX - rect.left) / rect.width - .5));
    event.currentTarget.style.setProperty("--pointer-y", String((event.clientY - rect.top) / rect.height - .5));
  };

  return (
    <section ref={trackRef} id="aventures" className="adventure-experiment" data-home-scene="destinations" data-tone={selected.tone} data-simple={simplified} data-paused={paused} aria-labelledby="adventure-title">
      <div ref={stageRef} className="adventure-stage" data-home-stage data-scene-active="true" onPointerMove={parallax} onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--pointer-x", "0");
        event.currentTarget.style.setProperty("--pointer-y", "0");
      }}>
        <div className="adventure-visuals">
          <img className="adventure-background" src={sanctum} alt="" width={1536} height={1024} loading="lazy" decoding="async" />
          <div className="adventure-shade" aria-hidden="true" />
          <div className="adventure-wash adventure-wash--top" aria-hidden="true">
            {adventureDestinations.map((item) => <i key={item.href} style={{ background: `linear-gradient(to bottom, transparent 0%, hsl(${item.hue} 85% 60% / .34) 13%, hsl(${item.hue} 85% 60% / .12) 26%, transparent 48%)` }} />)}
          </div>
          <div className="adventure-wash adventure-wash--bottom" aria-hidden="true">
            {adventureDestinations.map((item) => <i key={item.href} style={{ background: `linear-gradient(to top, transparent 0%, hsl(${item.hue} 85% 60% / .32) 14%, hsl(${item.hue} 85% 60% / .11) 28%, transparent 52%)` }} />)}
          </div>
          {!simplified && <div className="adventure-dust" aria-hidden="true">{dust.map((style, i) => <i key={i} style={style} />)}</div>}
        </div>
        <div className="adventure-comparison"><Button variant="ghost" size="sm" onClick={onCompare}><Columns2 />Version classique</Button></div>
        <header className="adventure-heading">
          <p>Conçu pour vos aventures</p>
          <h2 id="adventure-title">Tout pour vos aventures</h2>
          <p className="adventure-intro">Des outils puissants pour des expériences inoubliables</p>
        </header>
        <nav ref={orbitRef} className="adventure-orbit" aria-label="Destinations Aetheria">
          {adventureDestinations.map((item, index) => (
            <Link key={item.href} to={item.href} className="adventure-object" data-active={active === index} data-arrived={arrived === index && active === index} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }} onFocus={() => setActive(index)} aria-label={`${item.title} — ${item.subtitle}`}>
              <img src={artifacts[index]} alt="" loading="lazy" decoding="async" width={816} height={816} />
              {arrived === index && active === index && <i key={impact} className="adventure-impact" aria-hidden="true" />}
              <span><item.icon size={14} />{item.title}</span>
            </Link>
          ))}
          <div className="adventure-ring-guide" aria-hidden="true" />
          <AdventureEnergy orbitRef={orbitRef} active={active} simplified={simplified} paused={paused} onArrival={onArrival} />
        </nav>
        <div className="adventure-detail" aria-live="polite" aria-atomic="true">
          <span className="adventure-number">0{active + 1} / 05</span>
          <h3 key={active} className="adventure-reveal">{selected.title}</h3>
          <p>{selected.subtitle}</p>
          <Button asChild variant="link" size="sm"><Link to={selected.href}>{selected.cta}<ArrowRight /></Link></Button>
        </div>
        <div className="adventure-footer">
          <div className="adventure-controls" aria-label="Explorer les destinations">
            <Button variant="ghost" size="icon" title="Destination précédente" aria-label="Destination précédente" onClick={() => select((active + 4) % 5)}><ArrowLeft /></Button>
            {adventureDestinations.map((item, index) => <Button key={item.href} variant="ghost" size="icon" title={item.title} aria-label={item.title} aria-pressed={index === active} onClick={() => select(index)}><item.icon /></Button>)}
            <Button variant="ghost" size="icon" title="Destination suivante" aria-label="Destination suivante" onClick={() => select((active + 1) % 5)}><ArrowRight /></Button>
            {!simplified && <Button variant="ghost" size="icon" title={paused ? "Reprendre les animations" : "Suspendre les animations"} aria-label={paused ? "Reprendre les animations" : "Suspendre les animations"} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</Button>}
          </div>
          <div className="adventure-progress" aria-hidden="true"><div /></div>
          <p className="adventure-hint"><ArrowDown size={12} />Faites défiler pour explorer Aetheria</p>
        </div>
      </div>
    </section>
  );
}