import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useSimplifiedMotion } from "@/components/experimental/useAdventureScene";
import { adventureDestinations } from "@/components/experimental/adventure-destinations";
import { HOME_GOLD_HUE, homeBackdropHue } from "./homeBackdropHue";
import { readHomeSceneProgress } from "./sceneProgress";
import "./HomeBackdrop.css";

const DESTINATION_HUES = adventureDestinations.map((item) => item.hue);

/** One fixed backdrop behind every home section, so scene edges never fall to black. */
export default function HomeBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const simplified = useSimplifiedMotion();

  useEffect(() => {
    const backdrop = ref.current;
    if (!backdrop) return;
    if (simplified) {
      backdrop.style.setProperty("--home-hue", String(HOME_GOLD_HUE));
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const hue = homeBackdropHue(readHomeSceneProgress("portal"), readHomeSceneProgress("destinations"), DESTINATION_HUES);
      backdrop.style.setProperty("--home-hue", hue.toFixed(1));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    // Scenes are lazy: re-read when they mount and change the page height.
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [simplified]);

  return createPortal(
    <div ref={ref} className="home-backdrop" data-simple={simplified} aria-hidden="true">
      <i className="home-backdrop-halo" />
      <i className="home-backdrop-stars" />
      <i className="home-backdrop-stars home-backdrop-stars--far" />
    </div>,
    document.body,
  );
}
