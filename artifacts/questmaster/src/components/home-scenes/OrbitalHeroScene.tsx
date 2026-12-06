import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, BookOpen, Cloud, Gem, Shield, Sparkles, Sword, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import heroBg from "@/assets/hero-fantasy-bg.jpg";
import MagicParticles from "@/components/fantasy/MagicParticles";
import MistOverlay from "@/components/fantasy/MistOverlay";
import { useSimplifiedMotion } from "@/components/experimental/useAdventureScene";
import HeroDecor from "./HeroDecor";
import { clamp01, heroSceneTimeline, smoothstep } from "./heroSceneTimeline";
import "./OrbitalHeroScene.css";

const RUNES = [
  { icon: Users, label: "MJ & PJ", sub: "Réunis", hue: 43, description: "Réunis autour de la même table, où que vous soyez." },
  { icon: Sparkles, label: "WA", sub: "Intégré", hue: 270, description: "L'univers Worlds Awakening intégré." },
  { icon: Gem, label: "VTT", sub: "Immersif", hue: 190, description: "Plateau, tokens, lumières et dés en temps réel." },
  { icon: Cloud, label: "Cloud", sub: "Sécurisé", hue: 155, description: "Vos campagnes sauvegardées et accessibles partout." },
];
const BASE_SPEED = 0.12;
const STEP = (Math.PI * 2) / RUNES.length;

function placeRunes(layer: HTMLElement, angle: number, focusPosition: number, focus: number) {
  const mobile = layer.clientWidth < 640;
  const rx = Math.min(layer.clientWidth * (mobile ? .4 : .4), 520);
  const ry = Math.min(layer.clientHeight * (mobile ? .12 : .14), 120);
  const activeIndex = Math.round(focusPosition);
  layer.querySelectorAll<HTMLElement>(".hero-rune").forEach((rune, index) => {
    const a = angle + index * STEP;
    const depth = (Math.sin(a) + 1) / 2;
    const emphasis = focus * Math.max(0, 1 - Math.abs(focusPosition - index));
    const scale = .68 + .42 * depth + emphasis * .24;
    rune.style.transform = `translate3d(${(Math.cos(a) * rx).toFixed(1)}px, ${(Math.sin(a) * ry).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    rune.style.opacity = Math.min(1, .34 + .58 * depth + emphasis * .3).toFixed(3);
    rune.style.zIndex = String(Math.round(depth * 4) + 1);
    rune.dataset.active = focus > .4 && index === activeIndex ? "true" : "false";
  });
}

export default function OrbitalHeroScene() {
  const { user, loading } = useAuth();
  const simplified = useSimplifiedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [activeRune, setActiveRune] = useState(0);

  useEffect(() => {
    const layer = layerRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!layer || !track || !stage) return;
    if (simplified) {
      placeRunes(layer, Math.PI / 2, 0, 0);
      stage.style.setProperty("--hero-progress", "0");
      stage.style.setProperty("--hero-copy-opacity", "1");
      stage.style.setProperty("--hero-stories-opacity", "1");
      stage.style.setProperty("--hero-stage-opacity", "1");
      stage.dataset.copyVisible = "true";
      stage.dataset.stageActive = "true";
      return;
    }
    let progress = 0;
    let runePosition = 0;
    let focus = 0;
    let elapsed = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    const readScroll = () => {
      const travel = track.offsetHeight - stage.offsetHeight;
      progress = clamp01((64 - track.getBoundingClientRect().top) / Math.max(1, travel));
      const timeline = heroSceneTimeline(progress, RUNES.length);
      runePosition = timeline.runePosition;
      focus = smoothstep(.30, .34, progress);
      const nextActive = Math.max(0, Math.min(RUNES.length - 1, Math.round(runePosition)));
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActiveRune(nextActive);
      }
      stage.style.setProperty("--hero-progress", progress.toFixed(4));
      stage.style.setProperty("--hero-hue", (197 + (43 - 197) * smoothstep(.66, 1, progress)).toFixed(1));
      stage.style.setProperty("--hero-copy-opacity", timeline.copyOpacity.toFixed(3));
      stage.style.setProperty("--hero-copy-y", `${(-36 * smoothstep(.15, .30, progress)).toFixed(1)}px`);
      stage.style.setProperty("--hero-stories-opacity", timeline.storiesOpacity.toFixed(3));
      stage.style.setProperty("--hero-stage-opacity", timeline.stageOpacity.toFixed(3));
      stage.dataset.copyVisible = String(timeline.copyInteractive);
      stage.dataset.stageActive = String(timeline.stageOpacity > 0);
    };
    const tick = (now: number) => {
      const delta = last ? Math.min(.05, (now - last) / 1000) : 0;
      last = now;
      elapsed += delta;
      const automaticAngle = -Math.PI / 4 + elapsed * BASE_SPEED;
      const guidedAngle = Math.PI / 2 - runePosition * STEP;
      const guidance = smoothstep(.22, .36, progress);
      const angle = automaticAngle + (guidedAngle - automaticAngle) * guidance;
      placeRunes(layer, angle, runePosition, focus);
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) { last = 0; frame = requestAnimationFrame(tick); }
    });
    observer.observe(track);
    readScroll();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
    };
  }, [simplified]);

  const parallax = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || simplified) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--hero-px", ((event.clientX - rect.left) / rect.width - .5).toFixed(3));
    event.currentTarget.style.setProperty("--hero-py", ((event.clientY - rect.top) / rect.height - .5).toFixed(3));
  };

  const primaryTo = user ? "/campaigns" : "/sign-up";
  return (
    <section ref={trackRef} className="hero-orbital" data-home-scene="portal" data-simple={simplified} aria-labelledby="hero-title">
      <div ref={stageRef} className="hero-orbital-stage" data-home-stage data-copy-visible="true" data-stage-active="true" onPointerMove={parallax} onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--hero-px", "0");
        event.currentTarget.style.setProperty("--hero-py", "0");
      }}>
        <div className="hero-orbital-visuals">
          <img className="hero-orbital-bg" src={heroBg} alt="" aria-hidden="true" fetchPriority="high" decoding="async" />
          <div className="hero-orbital-shade" aria-hidden="true" />
          <div className="hero-orbital-tint" aria-hidden="true" />
          <MistOverlay />
          <HeroDecor />
          {!simplified && <MagicParticles />}
        </div>
        <div ref={layerRef} className="hero-orbit-layer" aria-hidden="true">
          <div className="hero-orbit-ring" />
          {RUNES.map((rune) => (
            <div key={rune.label} className="hero-rune" style={{ ["--rune-hue" as string]: rune.hue }}>
              <span className="hero-rune-glyph"><rune.icon /></span>
              <span className="hero-rune-label">{rune.label}</span>
              <span className="hero-rune-sub">{rune.sub}</span>
            </div>
          ))}
        </div>
        <div className="hero-orbital-content">
          <div className="hero-orbital-tagline">
            <i /><Shield /><span>Table Virtuelle Immersive</span><Shield /><i />
          </div>
          <h1 id="hero-title" className="font-title text-gradient-gold">AETHERIA</h1>
          <p className="hero-orbital-vtt font-display">VTT</p>
          <p className="hero-orbital-pitch">
            Entrez dans l'univers d'Aetheria, où la magie prend vie et où chaque histoire devient légendaire.
            Créez, explorez, partagez des aventures épiques dans un VTT pensé pour les MJ et les joueurs.
          </p>
          {!loading && (
            <div className="hero-orbital-actions">
              <Button asChild size="lg" className="hero-orbital-primary shadow-gold group font-bold">
                <Link to={primaryTo}><Sword className="transition-transform group-hover:rotate-12" />Créer mon aventure</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="hero-orbital-secondary group">
                <Link to="/compendium"><BookOpen className="transition-transform group-hover:scale-110" />Explorer le Codex</Link>
              </Button>
            </div>
          )}
        </div>
        <div className="hero-rune-stories" aria-live="polite" aria-atomic="true">
          {RUNES.map((rune, index) => (
            <article key={rune.label} data-active={activeRune === index} aria-hidden={!simplified && activeRune !== index}>
              <span style={{ color: `hsl(${rune.hue} 80% 70%)` }}><rune.icon />{rune.label}</span>
              <p>{rune.description}</p>
            </article>
          ))}
        </div>
        <a href="#aventures" className="hero-orbital-hint"><ArrowDown size={12} />Faites défiler pour entrer dans Aetheria</a>
      </div>
    </section>
  );
}
