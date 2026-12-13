import { FRAMES, TOTAL_FRAMES } from "./slides";
import { LEGACY_FRAMES } from "./legacy-frames";

/**
 * Link rules (see README):
 * - `?slide=N` (a number) always means legacy frame N of the ORIGINAL deck, resolved through the
 *   frozen `LEGACY_FRAMES` table, so old shared links keep opening the same content.
 * - `?s=<slide id>&step=<n>` is the canonical link. `step` is the original build number (from 1),
 *   so one link identifies exactly one page of the deck, even if a slide is placed twice.
 */
export type SlideSearch = { slide?: number; s?: string; step?: number; print?: true };

const frameIndexByKey: ReadonlyMap<string, number> = new Map(
  FRAMES.map((frame, index) => [`${frame.id}#${frame.build}`, index + 1]),
);

const firstFrameById: ReadonlyMap<string, number> = (() => {
  const map = new Map<string, number>();
  FRAMES.forEach((frame, index) => {
    if (!map.has(frame.id)) map.set(frame.id, index + 1);
  });
  return map;
})();

/** Position (1-based) of an original (slide, build) page in the current deck, if present. */
export function frameNumberOf(id: string, build: number): number | undefined {
  return frameIndexByKey.get(`${id}#${build}`);
}

/** Current frame number (1…TOTAL_FRAMES) for a URL search; invalid input opens slide 1. */
export function frameFromSearch(search: SlideSearch): number {
  if (search.s !== undefined) {
    const first = firstFrameById.get(search.s);
    if (first === undefined) return 1;
    if (search.step === undefined) return first;
    return frameNumberOf(search.s, search.step - 1) ?? first;
  }
  const legacy = Math.min(LEGACY_FRAMES.length, Math.max(1, Math.trunc(search.slide ?? 1)));
  const [id, build] = LEGACY_FRAMES[legacy - 1]!;
  return frameNumberOf(id, build) ?? 1;
}

/** Canonical URL search for a frame number (clamped to the deck). */
export function searchForFrame(frameNumber: number): { s: string; step: number } {
  const bounded = Math.min(TOTAL_FRAMES, Math.max(1, Math.trunc(frameNumber)));
  const frame = FRAMES[bounded - 1]!;
  return { s: frame.id, step: frame.build + 1 };
}
