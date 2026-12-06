export const HOME_HEADER_OFFSET = 64;

/** Unclamped scroll progress of a sticky home scene: <0 while its stage is still
 *  entering from below, 0..1 while pinned, >1 once it has been scrolled past. */
export function rawSceneProgress(track: HTMLElement, stage: HTMLElement) {
  const travel = Math.max(1, track.offsetHeight - stage.offsetHeight);
  return (HOME_HEADER_OFFSET - track.getBoundingClientRect().top) / travel;
}

export function readHomeSceneProgress(id: string) {
  const track = document.querySelector<HTMLElement>(`[data-home-scene="${id}"]`);
  const stage = track?.querySelector<HTMLElement>("[data-home-stage]");
  return track && stage ? rawSceneProgress(track, stage) : null;
}
