import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

// Ordered scroll-driven home scenes. Insert a future scene by adding an entry
// here (e.g. between "destinations" and the systems section).
const HOME_SCENES: { id: string; label: string; Scene: LazyExoticComponent<ComponentType> }[] = [
  { id: "portal", label: "Aetheria VTT", Scene: lazy(() => import("./OrbitalHeroScene")) },
  { id: "destinations", label: "Tout pour vos aventures", Scene: lazy(() => import("@/components/FeaturesSection")) },
];

export default function HomeScenes() {
  return <>
    {HOME_SCENES.map(({ id, label, Scene }) => (
      <Suspense key={id} fallback={<section className="flex min-h-[calc(100svh-64px)] items-center justify-center bg-background font-display text-primary" aria-busy="true">{label}</section>}>
        <Scene />
      </Suspense>
    ))}
  </>;
}
