import { Fragment, lazy, Suspense, type ComponentType, type CSSProperties, type LazyExoticComponent } from "react";
import "./HomeScenes.css";

// Ordered scroll-driven home scenes. Insert a future scene by adding an entry
// here (e.g. between "destinations" and the systems section).
const HOME_SCENES: { id: string; label: string; Scene: LazyExoticComponent<ComponentType> }[] = [
  { id: "portal", label: "Aetheria VTT", Scene: lazy(() => import("./OrbitalHeroScene")) },
  { id: "destinations", label: "Tout pour vos aventures", Scene: lazy(() => import("@/components/FeaturesSection")) },
];

const TRANSITION_WISPS = Array.from({ length: 7 }, (_, index) => ({
  "--x": `${8 + index * 13}%`,
  "--y": `${20 + ((index * 37) % 60)}%`,
  "--delay": `${index * -.9}s`,
} as CSSProperties));

// Only between pinned scenes; the destinations scene flows straight into the
// systems section over the shared HomeBackdrop.
function SceneTransition() {
  return <div className="home-scene-transition" aria-hidden="true">{TRANSITION_WISPS.map((style, index) => <i key={index} style={style} />)}</div>;
}

export default function HomeScenes() {
  return <>
    {HOME_SCENES.map(({ id, label, Scene }) => (
      <Fragment key={id}>
        <Suspense fallback={<section className="flex min-h-[calc(100svh-64px)] items-center justify-center font-display text-primary" aria-busy="true">{label}</section>}>
          <Scene />
        </Suspense>
        {id === "portal" && <SceneTransition />}
      </Fragment>
    ))}
  </>;
}
