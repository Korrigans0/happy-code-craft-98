export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export const smoothstep = (from: number, to: number, value: number) => {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/** Sequential copy, rune stories and stage visibility for the orbital hero. */
export function heroSceneTimeline(progress: number, runeCount: number) {
  const value = clamp01(progress);
  const copyOpacity = 1 - smoothstep(.15, .30, value);
  return {
    copyOpacity,
    copyInteractive: copyOpacity > .001,
    // Last fade lasts 6% at most; the decor (stage) stays visible to the end.
    storiesOpacity: smoothstep(.34, .38, value) * (1 - smoothstep(.94, 1, value)),
    runePosition: clamp01((value - .34) / .56) * (runeCount - 1),
    stageOpacity: 1,
  };
}
