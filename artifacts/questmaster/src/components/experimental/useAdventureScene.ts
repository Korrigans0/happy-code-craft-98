import { useCallback, useEffect, useRef, useState } from "react";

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

export function adventureSceneVisibility(progress: number) {
  const value = clamp01(progress);
  return {
    uiOpacity: smoothstep(0, .08, value) * (1 - smoothstep(.92, .98, value)),
    stageOpacity: smoothstep(0, .025, value) * (1 - smoothstep(.97, 1, value)),
  };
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

// Colour and ring both use the smoothed position. Washes gently appear after
// the scene enters and disappear into the page background before the next one.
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
    const anchored = Math.min(count - .5, Math.max(.5, position));
    const weights = hues.map((_, index) => clamp01(1 - Math.abs(anchored - (index + .5))));
    const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
    let x = 0;
    let y = 0;
    hues.forEach((hue, index) => {
      const angle = (hue * Math.PI) / 180;
      const share = weights[index] / total;
      x += Math.cos(angle) * share;
      y += Math.sin(angle) * share;
    });
    const blended = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
    const wash = smoothstep(0, .09, progress) * (1 - smoothstep(.91, 1, progress));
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
      const travel = track.offsetHeight - stage.offsetHeight;
      progress = clamp01((64 - track.getBoundingClientRect().top) / Math.max(1, travel));
      target = magnetizeRingPosition(progress * count - .5, count);
      const visibility = adventureSceneVisibility(progress);
      stage.style.setProperty("--journey", String(progress));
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
