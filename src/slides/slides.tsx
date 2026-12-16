import type { ReactNode } from "react";
import { MODULE_01 } from "./module-01";
import { MODULE_02 } from "./module-02";
import { MODULE_03 } from "./module-03";
import { PART2_LINKS } from "./part2-links";
import { PART2_IMAGES } from "./part2-images";
import { PART2_FORMS } from "./part2-forms";
import { PART3_CONTAINERS } from "./part3-containers";
import { PART3_SCIENCE } from "./part3-science";
import { NEW_STRUCTURE } from "./new-structure";
import { NEW_TEXT } from "./new-text";
import { NEW_CONTAINERS_FORMS } from "./new-containers-forms";
import { NEW_LINKS_IMAGES } from "./new-links-images";
import { NEW_ENVIRONMENT } from "./new-environment";
import { MANIFEST } from "./manifest";
import { newRevisionSlides } from "./new-revision";


export type SlideDef = {
  /** Stable, unique, never-reused identity. Used in links (`?s=<id>`) and the order list. */
  id: string;
  title: string;
  /** Number of pages (builds) this slide takes in the course deck. */
  steps: number;
  render: (step: number, n: number) => ReactNode;
};

/**
 * Every slide definition, in no particular order. The deck order lives in `manifest.ts`;
 * add new slide arrays here and list their ids in the manifest.
 */
export const SLIDES: SlideDef[] = [
  ...MODULE_01,
  ...MODULE_02,
  ...MODULE_03,
  ...PART2_LINKS,
  ...PART2_IMAGES,
  ...PART2_FORMS,
  ...PART3_CONTAINERS,
  ...PART3_SCIENCE,
  ...NEW_STRUCTURE,
  ...NEW_TEXT,
  ...NEW_CONTAINERS_FORMS,
  ...NEW_LINKS_IMAGES,
  ...NEW_ENVIRONMENT,
  ...newRevisionSlides
];

export const SLIDE_BY_ID: ReadonlyMap<string, SlideDef> = (() => {
  const map = new Map<string, SlideDef>();
  for (const slide of SLIDES) {
    if (map.has(slide.id)) throw new Error(`Duplicate slide id: ${slide.id}`);
    map.set(slide.id, slide);
  }
  return map;
})();

/** One page of the deck: a slide plus which of its builds is shown. */
export type Frame = {
  readonly id: string;
  readonly slide: SlideDef;
  /** Zero-based build index, the same value the slide receives as `step`. */
  readonly build: number;
  readonly moduleId: string;
};

/** One entry per page of the deck, built from the order list (`manifest.ts`). */
export const FRAMES: readonly Frame[] = MANIFEST.flatMap((module) =>
  module.entries.flatMap((entry) => {
    const slide = SLIDE_BY_ID.get(entry.id);
    if (!slide) throw new Error(`Manifest lists an unknown slide id: ${entry.id}`);
    const builds = entry.builds ?? Array.from({ length: slide.steps }, (_, build) => build);
    return builds.map((build) => {
      if (!Number.isInteger(build) || build < 0 || build >= slide.steps) {
        throw new Error(`Manifest build ${build} is out of range for slide ${entry.id}`);
      }
      return { id: slide.id, slide, build, moduleId: module.id };
    });
  }),
);
export const TOTAL_FRAMES = FRAMES.length;
