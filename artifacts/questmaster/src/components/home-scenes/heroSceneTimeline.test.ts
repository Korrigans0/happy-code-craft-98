import { describe, expect, it } from "bun:test";
import { heroSceneTimeline } from "./heroSceneTimeline";

describe("orbital hero text chronology", () => {
  it("keeps the welcome fully visible until 15% then hides it by 30%", () => {
    expect(heroSceneTimeline(0, 4).copyOpacity).toBe(1);
    expect(heroSceneTimeline(.15, 4).copyOpacity).toBe(1);
    expect(heroSceneTimeline(.20, 4).copyOpacity).toBeLessThan(1);
    expect(heroSceneTimeline(.30, 4).copyOpacity).toBe(0);
    expect(heroSceneTimeline(.30, 4).copyInteractive).toBe(false);
  });

  it("leaves 30% to 34% without either text block", () => {
    for (const progress of [.30, .32, .34]) {
      const timeline = heroSceneTimeline(progress, 4);
      expect(timeline.copyOpacity).toBe(0);
      expect(timeline.storiesOpacity).toBe(0);
    }
  });

  it("shows rune stories only from 34% to 96%", () => {
    expect(heroSceneTimeline(.34, 4).storiesOpacity).toBe(0);
    expect(heroSceneTimeline(.38, 4).storiesOpacity).toBe(1);
    expect(heroSceneTimeline(.75, 4).storiesOpacity).toBe(1);
    expect(heroSceneTimeline(.90, 4).storiesOpacity).toBe(1);
    expect(heroSceneTimeline(.95, 4).storiesOpacity).toBeLessThan(1);
    expect(heroSceneTimeline(.96, 4).storiesOpacity).toBe(0);
  });

  it("hides the whole outgoing stage before the next scene arrives", () => {
    expect(heroSceneTimeline(.90, 4).stageOpacity).toBe(1);
    expect(heroSceneTimeline(.95, 4).stageOpacity).toBeLessThan(1);
    expect(heroSceneTimeline(1, 4).stageOpacity).toBe(0);
  });
});
