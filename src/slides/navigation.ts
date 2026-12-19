import { FRAMES, TOTAL_FRAMES } from "./slides";
import { LEGACY_FRAMES } from "./legacy-frames";
import { DECK_264_FRAMES } from "./deck-264-frames";

/**
 * Link rules (see README):
 * - `?slide=N` (a number) always means legacy frame N of the ORIGINAL 221-frame deck, resolved
 *   through the frozen `LEGACY_FRAMES` table, so old shared links keep opening the same content.
 * - `?s=<slide id>&step=<n>` is the canonical link. `step` is the slide's build number (from 1),
 *   so one link identifies exactly one page of the deck, even if a slide is placed twice.
 * - A link to a page that was deleted in a later revision opens the next page that still exists
 *   (using the frozen 264-frame list `DECK_264_FRAMES` for the order); a link to content that was
 *   merged into another slide opens that slide (`MERGED_INTO`).
 */
export type SlideSearch = { slide?: number; s?: string; step?: number; print?: true };

/** Pages whose content now lives on another page: `id#build` → [id, build]. */
const MERGED_INTO: Readonly<Record<string, readonly [string, number]>> = {
  "toolkit-editor-and-browser#1": ["toolkit-editor-and-browser", 0],
  "html-tags#1": ["html-element-anatomy", 0],
  "html-tags#2": ["html-element-anatomy", 0],
};

const frameIndexByKey: ReadonlyMap<string, number> = new Map(
  FRAMES.map((frame, index) => [`${frame.id}#${frame.build}`, index + 1]),
);

const baselineIndexByKey: ReadonlyMap<string, number> = new Map(
  DECK_264_FRAMES.map(([id, build], index) => [`${id}#${build}`, index]),
);

const firstFrameById: ReadonlyMap<string, number> = (() => {
  const map = new Map<string, number>();
  FRAMES.forEach((frame, index) => {
    if (!map.has(frame.id)) map.set(frame.id, index + 1);
  });
  return map;
})();

/** Position (1-based) of a (slide, build) page in the current deck, if it exists exactly. */
export function frameNumberOf(id: string, build: number): number | undefined {
  return frameIndexByKey.get(`${id}#${build}`);
}

/**
 * Position (1-based) of the page a (slide, build) link should open: the page itself, the slide it
 * was merged into, or the next page of the previous deck that still exists. Undefined only for
 * slides that never existed.
 */
export function resolveFrameNumber(id: string, build: number): number | undefined {
  const exact = frameNumberOf(id, build);
  if (exact !== undefined) return exact;
  const merged = MERGED_INTO[`${id}#${build}`];
  if (merged) return frameNumberOf(merged[0], merged[1]);
  const base = baselineIndexByKey.get(`${id}#${build}`);
  if (base === undefined) return firstFrameById.get(id);
  for (let i = base + 1; i < DECK_264_FRAMES.length; i += 1) {
    const [nextId, nextBuild] = DECK_264_FRAMES[i]!;
    const found = frameNumberOf(nextId, nextBuild);
    if (found !== undefined) return found;
  }
  return TOTAL_FRAMES;
}

/** Current frame number (1…TOTAL_FRAMES) for a URL search; invalid input opens slide 1. */
export function frameFromSearch(search: SlideSearch): number {
  if (search.s !== undefined) {
    const first = firstFrameById.get(search.s);
    const build = search.step === undefined ? 0 : search.step - 1;
    const resolved = resolveFrameNumber(search.s, build);
    if (resolved !== undefined) return resolved;
    return first ?? 1;
  }
  const legacy = Math.min(LEGACY_FRAMES.length, Math.max(1, Math.trunc(search.slide ?? 1)));
  const [id, build] = LEGACY_FRAMES[legacy - 1]!;
  return resolveFrameNumber(id, build) ?? 1;
}

/** Canonical URL search for a frame number (clamped to the deck). */
export function searchForFrame(frameNumber: number): { s: string; step: number } {
  const bounded = Math.min(TOTAL_FRAMES, Math.max(1, Math.trunc(frameNumber)));
  const frame = FRAMES[bounded - 1]!;
  return { s: frame.id, step: frame.build + 1 };
}
