import { describe, expect, it } from "bun:test";
import { adventureSceneVisibility, hystereticRingActive, magnetizeRingPosition } from "./useAdventureScene";

describe("destination scene visibility", () => {
  it("fades the complete interface in during the first 8%", () => {
    expect(adventureSceneVisibility(0).uiOpacity).toBe(0);
    expect(adventureSceneVisibility(.04).uiOpacity).toBeGreaterThan(0);
    expect(adventureSceneVisibility(.04).uiOpacity).toBeLessThan(1);
    expect(adventureSceneVisibility(.08).uiOpacity).toBe(1);
  });

  it("hides the interface and then the stage before the next section", () => {
    expect(adventureSceneVisibility(.92).uiOpacity).toBe(1);
    expect(adventureSceneVisibility(.98).uiOpacity).toBe(0);
    expect(adventureSceneVisibility(1).stageOpacity).toBe(0);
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
