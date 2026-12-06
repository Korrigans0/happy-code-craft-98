import { useCallback, useEffect, useRef, useState } from "react";
import { rawSceneProgress } from "@/components/home-scenes/sceneProgress";

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

// Shared reduced-motion / low-memory switch for every home scene.
export function useSimplifiedMotion() {
  const [simplified, setSimplified] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & { deviceMemory?: number };
    const update = () => setSimplified(media.matches || (nav.deviceMemory !== undefined && nav.deviceMemory <= 2));
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return simplified;
}

// `rawProgress` is negative while the stage enters: the interface starts to
// appear as soon as it is on screen and is complete 3.5% into the pinned scroll.
export function adventureSceneVisibility(rawProgress: number) {
  return {
    uiOpacity: smoothstep(-.25, .035, rawProgress) * (1 - smoothstep(.94, 1, rawProgress)),
    stageOpacity: 1,
  };
}

/** Per-destination weights around `position` (0..count, item i centred on i + .5). */
export function hueWeights(count: number, position: number) {
  const anchored = Math.min(count - .5, Math.max(.5, position));
  return Array.from({ length: count }, (_, index) => clamp01(1 - Math.abs(anchored - (index + .5))));
}

/** Circular blend of the destination hues, shared with the home backdrop. */
export function blendHues(hues: number[], position: number) {
  const weights = hueWeights(hues.length, position);
  const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
  let x = 0;
  let y = 0;
  hues.forEach((hue, index) => {
    const angle = (hue * Math.PI) / 180;
    x += Math.cos(angle) * weights[index] / total;
    y += Math.sin(angle) * weights[index] / total;
  });
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export function magnetizeRingPosition(position: number, count: number) {
  const clamped = Math.max(0, Math.min(count - 1, position));
  const lower = Math.floor(clamped);
  const fraction = clamped - lower;
  const eased = lower + fraction * fraction * (3 - 2 * fraction);
  return Math.max(0, Math.min(count - 1, clamped + (eased - clamped) * .72));
}

// The extra .15 beyond the midpoint prevents adjacent items from flickering.
export function hystereticRingActive(position: number, current: number, count: number) {
  const candidate = Math.max(0, Math.min(count - 1, Math.round(position)));
  if (candidate === current) return current;
  return Math.abs(position - current) >= .65 ? candidate : current;
}

// Colour and ring both use the smoothed position. Washes and interface appear
// while the stage enters and fade out over the last 6% before the next section.
export function useAdventureScene(hues: number[], onRing?: (position: number) => void) {
  const count = hues.length;
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef(onRing);
  ringRef.current = onRing;
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const simplified = useSimplifiedMotion();

  const mix = useCallback((position: number, progress: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const weights = hueWeights(count, position);
    const blended = blendHues(hues, position);
    const wash = adventureSceneVisibility(progress).uiOpacity;
    stage.style.setProperty("--scene-color", `${blended.toFixed(1)} 80% 62%`);
    weights.forEach((weight, index) => stage.style.setProperty(`--mix-${index}`, (weight * wash).toFixed(3)));
  }, [count, hues]);

  useEffect(() => {
    if (simplified) return;
    let frame = 0;
    let readFrame = 0;
    let target = 0;
    let current = 0;
    let progress = 0;

    const render = () => {
      const difference = target - current;
      current = Math.abs(difference) < .001 ? target : current + difference * .1;
      ringRef.current?.(current);
      mix(current + .5, progress);
      const nextActive = hystereticRingActive(current, activeRef.current, count);
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActive(nextActive);
      }
      if (Math.abs(target - current) >= .001) frame = requestAnimationFrame(render);
      else frame = 0;
    };
    const scheduleRender = () => { if (!frame) frame = requestAnimationFrame(render); };
    const update = () => {
      readFrame = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const raw = rawSceneProgress(track, stage);
      progress = raw;
      target = magnetizeRingPosition(clamp01(raw) * count - .5, count);
      const visibility = adventureSceneVisibility(raw);
      stage.style.setProperty("--journey", String(clamp01(raw)));
      stage.style.setProperty("--scene-ui-opacity", visibility.uiOpacity.toFixed(3));
      stage.style.setProperty("--scene-stage-opacity", visibility.stageOpacity.toFixed(3));
      stage.dataset.sceneActive = String(visibility.stageOpacity > 0);
      scheduleRender();
    };
    const scheduleRead = () => { if (!readFrame) readFrame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", scheduleRead, { passive: true });
    window.addEventListener("resize", scheduleRead);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(readFrame);
      window.removeEventListener("scroll", scheduleRead);
      window.removeEventListener("resize", scheduleRead);
    };
  }, [count, mix, simplified]);

  // Without scroll tracking the washes and the ring follow the selected destination.
  useEffect(() => {
    if (!simplified) return;
    mix(active + .5, (active + .5) / count);
    ringRef.current?.(active);
    stageRef.current?.style.setProperty("--scene-ui-opacity", "1");
    stageRef.current?.style.setProperty("--scene-stage-opacity", "1");
    if (stageRef.current) stageRef.current.dataset.sceneActive = "true";
  }, [active, count, mix, simplified]);

  const highlight = useCallback((index: number) => {
    activeRef.current = index;
    setActive(index);
    mix(index + .5, (index + .5) / count);
  }, [count, mix]);

  const select = useCallback((index: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage || simplified) { highlight(index); return; }
    const travel = track.offsetHeight - stage.offsetHeight;
    const top = window.scrollY + track.getBoundingClientRect().top - 64 + travel * ((index + .5) / count);
    window.scrollTo({ top, behavior: "instant" });
  }, [count, highlight, simplified]);

  return { trackRef, stageRef, active, setActive: highlight, select, simplified, paused, setPaused };
}
