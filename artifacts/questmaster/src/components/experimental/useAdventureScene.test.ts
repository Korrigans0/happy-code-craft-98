import { describe, expect, it } from "bun:test";
import { hystereticRingActive, magnetizeRingPosition } from "./useAdventureScene";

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
