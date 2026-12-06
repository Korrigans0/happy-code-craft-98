import { useEffect, useRef, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, BookOpen, Cloud, Gem, Shield, Sparkles, Sword, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import heroBg from "@/assets/hero-fantasy-bg.jpg";
import MagicParticles from "@/components/fantasy/MagicParticles";
import MistOverlay from "@/components/fantasy/MistOverlay";
import { useSimplifiedMotion } from "@/components/experimental/useAdventureScene";
import "./OrbitalHeroScene.css";

const RUNES = [
  { icon: Users, label: "MJ & PJ", sub: "Réunis", hue: 43 },
  { icon: Sparkles, label: "WA", sub: "Intégré", hue: 270 },
  { icon: Gem, label: "VTT", sub: "Immersif", hue: 190 },
  { icon: Cloud, label: "Cloud", sub: "Sécurisé", hue: 155 },
];
const BASE_SPEED = 0.16; // radians per second at rest
const SCROLL_BOOST = 7; // extra speed multiplier at the end of the scene
const STEP = (Math.PI * 2) / RUNES.length;

function placeRunes(layer: HTMLElement, angle: number) {
  const mobile = layer.clientWidth < 640;
  const rx = Math.min(layer.clientWidth * (mobile ? .42 : .4), 520);
  const ry = Math.min(layer.clientHeight * (mobile ? .1 : .14), 120);
  layer.querySelectorAll<HTMLElement>(".hero-rune").forEach((rune, index) => {
    const a = angle + index * STEP;
    const depth = (Math.sin(a) + 1) / 2;
    rune.style.transform = `translate3d(${(Math.cos(a) * rx).toFixed(1)}px, ${(Math.sin(a) * ry).toFixed(1)}px, 0) scale(${(.68 + .42 * depth).toFixed(3)})`;
    rune.style.opacity = (.4 + .6 * depth).toFixed(3);
    rune.style.zIndex = String(Math.round(depth * 4) + 1);
  });
}

export default function OrbitalHeroScene() {
  const { user, loading } = useAuth();
  const simplified = useSimplifiedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!layer || !track || !stage) return;
    if (simplified) {
      placeRunes(layer, -Math.PI / 4);
      stage.style.setProperty("--hero-progress", "0");
      return;
    }
    let progress = 0;
    let angle = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    const readScroll = () => {
      const travel = track.offsetHeight - stage.offsetHeight;
      progress = Math.max(0, Math.min(1, (64 - track.getBoundingClientRect().top) / Math.max(1, travel)));
      stage.style.setProperty("--hero-progress", progress.toFixed(4));
    };
    const tick = (now: number) => {
      const delta = last ? Math.min(.05, (now - last) / 1000) : 0;
      last = now;
      angle += delta * BASE_SPEED * (1 + progress * progress * SCROLL_BOOST);
      placeRunes(layer, angle);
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
    <section ref={trackRef} className="hero-orbital" data-simple={simplified} aria-labelledby="hero-title">
      <div ref={stageRef} className="hero-orbital-stage" onPointerMove={parallax} onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--hero-px", "0");
        event.currentTarget.style.setProperty("--hero-py", "0");
      }}>
        <img className="hero-orbital-bg" src={heroBg} alt="" aria-hidden="true" fetchPriority="high" />
        <div className="hero-orbital-shade" aria-hidden="true" />
        <MistOverlay />
        {!simplified && <MagicParticles />}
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
          <ul className="sr-only">{RUNES.map((rune) => <li key={rune.label}>{rune.label} — {rune.sub}</li>)}</ul>
        </div>
        <a href="#aventures" className="hero-orbital-hint"><ArrowDown size={12} />Faites défiler pour entrer dans Aetheria</a>
      </div>
    </section>
  );
}
