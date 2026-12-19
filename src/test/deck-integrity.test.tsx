import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { DECK_264_FRAMES } from "@/slides/deck-264-frames";
import { LEGACY_FRAMES } from "@/slides/legacy-frames";
import { frameFromSearch, frameNumberOf, searchForFrame } from "@/slides/navigation";
import { MANIFEST } from "@/slides/manifest";
import { FRAMES, SLIDES, SLIDE_BY_ID, TOTAL_FRAMES } from "@/slides/slides";
import fingerprint from "./legacy-fingerprint.json";

/**
 * `DECK_264_FRAMES[N - 1]` is "original slide N" in the instructor's revision list (the deck
 * before the revision). These tests prove every requested operation hit the right original slide.
 */
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** Original frames the revision list deletes. */
const DELETED = [
  4,
  7,
  ...range(11, 18),
  21,
  22,
  44,
  47,
  50,
  89,
  ...range(112, 118),
  ...range(120, 124),
  133,
  145,
  219,
  224,
  ...range(229, 264),
];
/** Original frames whose content was merged into another page (they no longer exist on their own). */
const MERGED_AWAY = [10, 29, 30];
/** Original slides whose content the revision list changes (so the old fingerprint no longer applies). */
const CHANGED_IDS = new Set([
  "html-presentation-slides",
  "course-map",
  "the-foundation-of-a-webpage",
  "toolkit-editor-and-browser",
  "html-tags",
  "wrapping-vs-selfclosing-tags",
  "lists",
  "list-types",
  "ordered-list-tags",
  "images",
  "the-img-tag",
  "containers-and-semantic-html",
  "quill-homepage",
]);

const key = (id: string, build: number) => `${id}#${build}`;
const present = new Map<string, number>();
for (const f of FRAMES) present.set(key(f.id, f.build), (present.get(key(f.id, f.build)) ?? 0) + 1);
const original = (n: number) => DECK_264_FRAMES[n - 1]!;
const count = (n: number) => present.get(key(...original(n))) ?? 0;
const position = (n: number) => frameNumberOf(...original(n)) ?? -1;

const hashOf = (id: string, build: number) => {
  const html = renderToStaticMarkup(<>{SLIDE_BY_ID.get(id)!.render(build, 1)}</>);
  return createHash("sha256").update(html).digest("hex").slice(0, 16);
};

describe("The revision list was applied to the right original slides", () => {
  it("has the 264-frame baseline and the 221-frame legacy table", () => {
    expect(DECK_264_FRAMES).toHaveLength(264);
    expect(LEGACY_FRAMES).toHaveLength(221);
    expect(fingerprint).toHaveLength(221);
  });

  it("deleted exactly the listed original slides", () => {
    for (const n of DELETED) expect(count(n), `original slide ${n} should be gone`).toBe(0);
    expect(DELETED).toHaveLength(68);
  });

  it("kept every other original slide exactly once (merged ones live on another slide)", () => {
    const gone = new Set([...DELETED, ...MERGED_AWAY]);
    for (const n of range(1, 264)) {
      if (!gone.has(n)) expect(count(n), `original slide ${n}`).toBe(1);
    }
    for (const n of MERGED_AWAY) expect(count(n), `merged original slide ${n}`).toBe(0);
  });

  it("starts with the cover, the roadmap and the FormCarry slide", () => {
    expect(FRAMES.slice(0, 3).map((f) => f.id)).toEqual([
      "html-presentation-slides",
      "course-map",
      "formcarry",
    ]);
  });

  it("merges original slides 9 and 10 into one toolkit slide", () => {
    expect(SLIDE_BY_ID.get("toolkit-editor-and-browser")!.steps).toBe(1);
    expect(count(9)).toBe(1);
  });

  it("asks the question, then the tag types, then the merged example, then the img example", () => {
    const ids = FRAMES.map((f) => f.id);
    const q = ids.indexOf("html-tags");
    expect(ids.slice(q, q + 4)).toEqual([
      "html-tags",
      "types-of-html-tags",
      "html-element-anatomy",
      "wrapping-vs-selfclosing-tags",
    ]);
    expect(position(28)).toBe(q + 1);
    expect(position(31)).toBe(q + 4);
  });

  it("inserts the formatting-elements slide right before original slide 90", () => {
    expect(position(90)).toBe(frameNumberOf("formatting-elements-intro", 0)! + 1);
  });

  it("inserts 'lists beyond displaying items' right before original slide 110", () => {
    expect(position(110)).toBe(frameNumberOf("lists-beyond-displaying-items", 0)! + 1);
  });

  it("moves original slide 184 to right after original slide 186", () => {
    expect(position(184)).toBe(position(186) + 1);
    expect(position(183)).toBeLessThan(position(185));
  });

  it("moves original slides 225–228 together to right before original slide 196", () => {
    expect(range(225, 228).map(position)).toEqual(range(position(225), position(225) + 3));
    expect(position(228) + 1).toBe(position(196));
    expect(position(225)).toBeGreaterThan(position(195));
  });

  it("introduces file paths in order: remote, directory structure, local, relative vs absolute", () => {
    const ids = FRAMES.map((f) => f.id);
    const order = [
      "remote-paths",
      "directory-structure",
      "local-paths",
      "relative-vs-absolute-paths",
      "how-relative-paths-resolve",
    ].map((id) => ids.indexOf(id));
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(order[0]).toBeGreaterThan(ids.lastIndexOf("the-img-tag"));
  });

  it("ends with the Thank you slide after the forms section", () => {
    expect(FRAMES.at(-1)!.id).toBe("thank-you");
    expect(FRAMES.at(-2)!.id).toBe("what-gets-submitted");
  });

  it("has 205 frames and no slide definitions outside the deck", () => {
    expect(TOTAL_FRAMES).toBe(205);
    const inDeck = new Set(FRAMES.map((f) => f.id));
    expect(SLIDES.filter((s) => !inDeck.has(s.id)).map((s) => s.id)).toEqual([]);
  });
});

describe("Unchanged original content is preserved", () => {
  it("gives every slide a unique id", () => {
    expect(SLIDE_BY_ID.size).toBe(SLIDES.length);
  });

  it("renders every untouched original frame exactly as before (content fingerprint)", () => {
    const checked = fingerprint.filter(
      (f) => !CHANGED_IDS.has(f.id) && present.has(key(f.id, f.build)),
    );
    expect(checked.length).toBeGreaterThan(100);
    const mismatches = checked
      .filter((f) => hashOf(f.id, f.build) !== f.hash)
      .map((f) => `${f.frame} ${f.id}#${f.build}`);
    expect(mismatches).toEqual([]);
  });
});

describe("Old links", () => {
  it("opens a valid page for every legacy ?slide=N from 1 to 221", () => {
    for (let n = 1; n <= 221; n += 1) {
      const target = frameFromSearch({ slide: n });
      expect(target).toBeGreaterThanOrEqual(1);
      expect(target).toBeLessThanOrEqual(TOTAL_FRAMES);
      const [id, build] = LEGACY_FRAMES[n - 1]!;
      const exact = frameNumberOf(id, build);
      if (exact !== undefined) expect(target).toBe(exact);
    }
  });

  it("opens the next page that still exists when the old page was deleted", () => {
    // legacy 84 was "relative file paths" (deleted); the next surviving page is the images opener
    expect(LEGACY_FRAMES[83]).toEqual(["relative-file-paths", 0]);
    expect(frameFromSearch({ slide: 84 })).toBe(frameNumberOf("images", 0));
    // legacy 221 was the final recap (deleted); nothing follows, so the last page opens
    expect(frameFromSearch({ slide: 221 })).toBe(TOTAL_FRAMES);
  });

  it("opens the merged slide for merged content", () => {
    expect(frameFromSearch({ s: "toolkit-editor-and-browser", step: 2 })).toBe(
      frameNumberOf("toolkit-editor-and-browser", 0),
    );
    expect(frameFromSearch({ s: "html-tags", step: 2 })).toBe(
      frameNumberOf("html-element-anatomy", 0),
    );
    expect(frameFromSearch({ s: "html-tags", step: 3 })).toBe(
      frameNumberOf("html-element-anatomy", 0),
    );
  });

  it("keeps pages that still exist at their link, and invalid input at slide 1", () => {
    expect(FRAMES[frameFromSearch({ slide: 1 }) - 1]!.id).toBe("html-presentation-slides");
    expect(frameFromSearch({ slide: 0 })).toBe(1);
    expect(frameFromSearch({})).toBe(1);
    expect(frameFromSearch({ s: "no-such-slide" })).toBe(1);
  });

  it("round-trips canonical links for every frame", () => {
    for (let n = 1; n <= TOTAL_FRAMES; n += 1) {
      expect(frameFromSearch(searchForFrame(n))).toBe(n);
    }
  });
});

describe("Deck structure", () => {
  const first = (id: string) => FRAMES.findIndex((f) => f.id === id);
  const last = (id: string) => FRAMES.map((f) => f.id).lastIndexOf(id);

  it("keeps slide input-types as text and password only, placed after the HTTP methods", () => {
    const where = MANIFEST.flatMap((m) =>
      m.entries.filter((e) => e.id === "input-types").map((e) => ({ m: m.id, b: e.builds })),
    );
    expect(where).toEqual([{ m: "J", b: [0, 1] }]);
    expect(first("input-types")).toBeGreaterThan(last("get-vs-post-at-a-glance"));
  });

  it("keeps void elements directly before hr and br", () => {
    expect(first("hr-and-br")).toBe(first("void-elements") + 1);
  });

  it("teaches form controls before the slides that use them", () => {
    expect(first("input-attributes")).toBeLessThan(first("label"));
    expect(last("label")).toBeLessThan(first("what-gets-submitted"));
    expect(last("select")).toBeLessThan(first("what-gets-submitted"));
    expect(last("textarea")).toBeLessThan(first("what-gets-submitted"));
    expect(last("radio-buttons")).toBeLessThan(first("value-attribute-reminder"));
  });

  it("introduces the three list types, with description lists after nested lists", () => {
    expect(first("list-types")).toBeLessThan(first("ordered-list"));
    expect(first("description-list")).toBeGreaterThan(last("nested-list-combinations"));
  });
});
