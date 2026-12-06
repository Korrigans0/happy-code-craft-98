import { blendHues } from "@/components/experimental/useAdventureScene";
import { clamp01, smoothstep } from "./heroSceneTimeline";

export const PORTAL_HUE = 197;
/** Gold of « Campagnes » and of the systems section that follows the scenes. */
export const HOME_GOLD_HUE = 43;

/** Shortest-path interpolation on the colour wheel, so hues never jump. */
export function mixHue(from: number, to: number, t: number) {
  const delta = ((to - from + 540) % 360) - 180;
  return (from + delta * clamp01(t) + 360) % 360;
}

/**
 * Halo hue of the shared home backdrop from the raw progress of both scenes:
 * portal cyan → gold over the portal's last third, destination hues while the
 * ring turns, then back to the systems-section gold over the last 10%.
 */
export function homeBackdropHue(portal: number | null, destinations: number | null, destinationHues: number[]) {
  const portalHue = mixHue(PORTAL_HUE, HOME_GOLD_HUE, smoothstep(.66, 1, portal ?? 0));
  if (destinations === null || destinations <= 0 || destinationHues.length === 0) return portalHue;
  const value = clamp01(destinations);
  const ringHue = blendHues(destinationHues, value * destinationHues.length);
  return mixHue(ringHue, HOME_GOLD_HUE, smoothstep(.9, 1, value));
}
