import { describe, expect, it } from "bun:test";
import { adventureSceneVisibility, blendHues, hystereticRingActive, magnetizeRingPosition } from "./useAdventureScene";

describe("destination scene visibility", () => {
  it("starts showing the interface while the stage enters and completes it by 3.5%", () => {
    expect(adventureSceneVisibility(-.3).uiOpacity).toBe(0);
    expect(adventureSceneVisibility(-.1).uiOpacity).toBeGreaterThan(0);
    expect(adventureSceneVisibility(0).uiOpacity).toBeGreaterThan(0);
    expect(adventureSceneVisibility(.035).uiOpacity).toBe(1);
  });

  it("limits the exit fade to the last 6% and never hides the decor stage", () => {
    expect(adventureSceneVisibility(.94).uiOpacity).toBe(1);
    expect(adventureSceneVisibility(.97).uiOpacity).toBeLessThan(1);
    expect(adventureSceneVisibility(1).uiOpacity).toBe(0);
    for (const progress of [-.1, 0, .5, 1]) expect(adventureSceneVisibility(progress).stageOpacity).toBe(1);
  });

  it("blends to the exact destination hue at its centre", () => {
    expect(blendHues([43, 320, 270], .5)).toBeCloseTo(43);
    expect(blendHues([43, 320, 270], 2.5)).toBeCloseTo(270);
  });
});

describe("destination ring motion", () => {
  it("keeps exact destinations fixed and slows near each integer", () => {
    expect(magnetizeRingPosition(0, 5)).toBe(0);
    expect(magnetizeRingPosition(4, 5)).toBe(4);
    expect(Math.abs(magnetizeRingPosition(1.04, 5) - 1)).toBeLessThan(.04);
  });

  it("moves faster between two destinations", () => {
    expect(magnetizeRingPosition(1.5, 5)).toBeCloseTo(1.5);
    expect(magnetizeRingPosition(1.25, 5)).toBeLessThan(1.25);
  });

  it("does not change the active item before the 0.15 hysteresis margin", () => {
    expect(hystereticRingActive(.64, 0, 5)).toBe(0);
    expect(hystereticRingActive(.65, 0, 5)).toBe(1);
    expect(hystereticRingActive(.36, 1, 5)).toBe(1);
    expect(hystereticRingActive(.35, 1, 5)).toBe(0);
  });
});
