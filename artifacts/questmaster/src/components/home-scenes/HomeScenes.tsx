import { Fragment, lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import "./HomeScenes.css";

// Ordered scroll-driven home scenes. Insert a future scene by adding an entry
// here (e.g. between "destinations" and the systems section).
const HOME_SCENES: { id: string; label: string; Scene: LazyExoticComponent<ComponentType> }[] = [
  { id: "portal", label: "Aetheria VTT", Scene: lazy(() => import("./OrbitalHeroScene")) },
  { id: "destinations", label: "Tout pour vos aventures", Scene: lazy(() => import("@/components/FeaturesSection")) },
];

export default function HomeScenes() {
  return <>
    {HOME_SCENES.map(({ id, label, Scene }) => (
      <Fragment key={id}>
        <Suspense fallback={<section className="flex min-h-[calc(100svh-64px)] items-center justify-center bg-background font-display text-primary" aria-busy="true">{label}</section>}>
          <Scene />
        </Suspense>
        {id === "portal" && <div className="home-scene-transition" aria-hidden="true" />}
        {id === "destinations" && <div className="home-scene-transition home-scene-transition--destinations" aria-hidden="true" />}
      </Fragment>
    ))}
  </>;
}
