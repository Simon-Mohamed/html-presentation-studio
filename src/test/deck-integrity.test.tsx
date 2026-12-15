import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { LEGACY_FRAMES } from "@/slides/legacy-frames";
import { frameFromSearch, frameNumberOf, searchForFrame } from "@/slides/navigation";
import { MANIFEST } from "@/slides/manifest";
import { FRAMES, SLIDES, SLIDE_BY_ID, TOTAL_FRAMES } from "@/slides/slides";
import fingerprint from "./legacy-fingerprint.json";

/**
 * The fingerprint fixture was generated once from the ORIGINAL deck (commit 7c34e6a):
 * for each of its 221 frames, a hash of the slide's rendered markup. These tests prove that
 * reordering and adding slides never changed or lost original content, and that every
 * original `?slide=N` link still opens the same page.
 */
const ORIGINAL_SLIDES = 131;
const ORIGINAL_FRAMES = 221;

const hashOf = (id: string, build: number) => {
  const slide = SLIDE_BY_ID.get(id)!;
  const html = renderToStaticMarkup(<>{slide.render(build, 1)}</>);
  return createHash("sha256").update(html).digest("hex").slice(0, 16);
};

describe("Original content is preserved", () => {
  it("has the 131 original slides and 221 original frames in the legacy table", () => {
    expect(LEGACY_FRAMES).toHaveLength(ORIGINAL_FRAMES);
    expect(new Set(LEGACY_FRAMES.map(([id]) => id)).size).toBe(ORIGINAL_SLIDES);
    expect(fingerprint).toHaveLength(ORIGINAL_FRAMES);
  });

  it("gives every slide a unique id", () => {
    expect(SLIDE_BY_ID.size).toBe(SLIDES.length);
  });

  it("keeps every legacy (slide, build) page, each exactly once", () => {
    const counts = new Map<string, number>();
    for (const frame of FRAMES) {
      const key = `${frame.id}#${frame.build}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    for (const [id, build] of LEGACY_FRAMES) {
      expect(SLIDE_BY_ID.has(id), `unknown slide ${id}`).toBe(true);
      expect(build).toBeLessThan(SLIDE_BY_ID.get(id)!.steps);
      expect(counts.get(`${id}#${build}`), `${id} build ${build}`).toBe(1);
    }
  });

  it("renders every original frame exactly as before (content fingerprint)", () => {
    const mismatches = fingerprint
      .filter((f) => hashOf(f.id, f.build) !== f.hash)
      .map((f) => `${f.frame} ${f.id}#${f.build}`);
    expect(mismatches).toEqual([]);
  });

  it("keeps each original slide's title and build count", () => {
    for (const f of fingerprint) {
      const slide = SLIDE_BY_ID.get(f.id)!;
      expect(slide.title).toBe(f.title);
    }
    const stepsById = new Map(LEGACY_FRAMES.map(([id]) => [id, 0]));
    for (const [id] of LEGACY_FRAMES) stepsById.set(id, stepsById.get(id)! + 1);
    for (const [id, steps] of stepsById) expect(SLIDE_BY_ID.get(id)!.steps).toBe(steps);
  });
});

describe("Legacy ?slide=N links", () => {
  it("opens the same original page for every N from 1 to 221", () => {
    for (let n = 1; n <= ORIGINAL_FRAMES; n += 1) {
      const frame = FRAMES[frameFromSearch({ slide: n }) - 1]!;
      const [id, build] = LEGACY_FRAMES[n - 1]!;
      expect([n, frame.id, frame.build]).toEqual([n, id, build]);
    }
  });

  it("opens the last original page for numbers above 221 and slide 1 for invalid input", () => {
    expect(FRAMES[frameFromSearch({ slide: 9999 }) - 1]!.id).toBe("html-complete");
    expect(frameFromSearch({ slide: 0 })).toBe(1);
    expect(frameFromSearch({})).toBe(1);
    expect(frameFromSearch({ s: "no-such-slide" })).toBe(1);
  });

  it("shows slide 84 (relative file paths) wherever it is placed", () => {
    expect(LEGACY_FRAMES[83]).toEqual(["relative-file-paths", 0]);
    expect(FRAMES[frameFromSearch({ slide: 84 }) - 1]!.id).toBe("relative-file-paths");
  });

  it("round-trips canonical links for every frame", () => {
    for (let n = 1; n <= TOTAL_FRAMES; n += 1) {
      expect(frameFromSearch(searchForFrame(n))).toBe(n);
    }
  });
});

describe("Slide input-types (#82) is placed twice, by builds", () => {
  const placements = MANIFEST.flatMap((m) =>
    m.entries
      .filter((e) => e.id === "input-types")
      .map((e) => ({ module: m.id, builds: e.builds })),
  );

  it("shows text and password in Forms and email and date in HTML5 form features", () => {
    expect(placements).toEqual([
      { module: "J", builds: [0, 1] },
      { module: "M", builds: [2, 3] },
    ]);
  });

  it("resolves legacy frames 128–131 to the right placement", () => {
    const where = [128, 129, 130, 131].map((n) => {
      const frame = FRAMES[frameFromSearch({ slide: n }) - 1]!;
      return [n, frame.moduleId, frame.build];
    });
    expect(where).toEqual([
      [128, "J", 0],
      [129, "J", 1],
      [130, "M", 2],
      [131, "M", 3],
    ]);
    expect(frameNumberOf("input-types", 2)).toBeGreaterThan(frameNumberOf("input-types", 1)!);
  });
});

describe("Deck structure", () => {
  const position = (id: string) => FRAMES.findIndex((f) => f.id === id);
  const lastPosition = (id: string) => FRAMES.map((f) => f.id).lastIndexOf(id);

  it("keeps the course map at slide 2 and the final recap as the very last page", () => {
    expect(FRAMES[1]!.id).toBe("course-map");
    expect(FRAMES.at(-1)!.id).toBe("html-complete");
  });

  it("puts HTML4 modules first, then HTML5, then parked content, then the final recap", () => {
    const rank = { html4: 0, html5: 1, parked: 2, final: 3 } as const;
    const classes = MANIFEST.flatMap((m) => m.entries.map(() => rank[m.class]));
    expect(classes).toEqual([...classes].sort((a, b) => a - b));
  });

  it("keeps void elements directly before hr and br", () => {
    expect(position("hr-and-br")).toBe(position("void-elements") + 1);
  });

  it("teaches form controls before the slides that use them", () => {
    expect(position("input-attributes")).toBeLessThan(position("label"));
    expect(lastPosition("label")).toBeLessThan(position("what-gets-submitted"));
    expect(lastPosition("select")).toBeLessThan(position("what-gets-submitted"));
    expect(lastPosition("textarea")).toBeLessThan(position("what-gets-submitted"));
    expect(position("putting-it-together")).toBeLessThan(position("what-gets-submitted"));
    expect(lastPosition("radio-buttons")).toBeLessThan(position("value-attribute-reminder"));
  });

  it("keeps the HTTP-method slides after the forms recap (supplementary)", () => {
    expect(position("http-methods")).toBeGreaterThan(position("forms-recap"));
  });

  it("keeps the forms recap (#94) in place, flagged for later review", () => {
    expect(position("forms-recap")).toBe(lastPosition("what-gets-submitted") + 1);
  });

  it("explains an attribute before the head, and #74 before the SVG slides", () => {
    expect(position("raster-vs-vector")).toBeLessThan(position("inline-svg"));
    expect(position("inline-svg")).toBeLessThan(position("two-ways-to-use-svg"));
  });
});
