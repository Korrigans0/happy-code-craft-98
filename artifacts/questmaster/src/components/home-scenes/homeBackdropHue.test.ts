import { describe, expect, it } from "bun:test";
import { HOME_GOLD_HUE, PORTAL_HUE, homeBackdropHue, mixHue } from "./homeBackdropHue";

const HUES = [43, 320, 270, 155, 190];
const hueGap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

describe("home backdrop hue", () => {
  it("starts cyan on the portal and reaches the Campagnes gold at its end", () => {
    expect(homeBackdropHue(0, -1, HUES)).toBeCloseTo(PORTAL_HUE);
    expect(homeBackdropHue(1, -.2, HUES)).toBeCloseTo(HOME_GOLD_HUE);
    expect(homeBackdropHue(1, 0, HUES)).toBeCloseTo(43);
  });

  it("ends on the systems-section gold after the last destination", () => {
    expect(homeBackdropHue(1, 1, HUES)).toBeCloseTo(HOME_GOLD_HUE);
    expect(homeBackdropHue(1, 1.4, HUES)).toBeCloseTo(HOME_GOLD_HUE);
  });

  it("never jumps while scrolling through both scenes", () => {
    let previous = homeBackdropHue(0, -1, HUES);
    for (let step = 1; step <= 2000; step += 1) {
      const t = step / 1000; // 0..2: portal then destinations
      const hue = homeBackdropHue(Math.min(1, t), t - 1, HUES);
      expect(hueGap(hue, previous)).toBeLessThan(3);
      previous = hue;
    }
  });

  it("interpolates through the shortest side of the colour wheel", () => {
    expect(mixHue(350, 10, .5)).toBeCloseTo(0);
  });
});
