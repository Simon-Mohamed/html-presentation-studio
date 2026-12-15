import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { LEGACY_FRAMES } from "@/slides/legacy-frames";
import { MANIFEST } from "@/slides/manifest";
import { FRAMES, SLIDE_BY_ID, TOTAL_FRAMES } from "@/slides/slides";

/**
 * The 33 new slides of the teaching-flow plan (N-01 … N-33), with their planned build counts.
 * Slide ids are stable; the order list (manifest.ts) decides where each one appears.
 */
const NEW_SLIDES: Record<string, { plan: string; steps: number; module: string }> = {
  "toolkit-editor-and-browser": { plan: "N-01", steps: 2, module: "A" },
  "install-vs-code": { plan: "N-02", steps: 1, module: "A" },
  "vs-code-interface": { plan: "N-03", steps: 4, module: "A" },
  "folders-and-open-folder": { plan: "N-04", steps: 3, module: "A" },
  "create-your-first-file": { plan: "N-05", steps: 1, module: "A" },
  "what-is-an-attribute": { plan: "N-06", steps: 1, module: "B" },
  "global-and-element-attributes": { plan: "N-07", steps: 2, module: "B" },
  "emmet-boilerplate": { plan: "N-08", steps: 1, module: "C" },
  "the-title-tag": { plan: "N-09", steps: 1, module: "D" },
  "style-link-and-script": { plan: "N-10", steps: 1, module: "D" },
  "meta-description-author-keywords": { plan: "N-11", steps: 1, module: "D" },
  "meta-charset": { plan: "N-12", steps: 1, module: "D" },
  "meta-refresh-and-redirect": { plan: "N-13", steps: 2, module: "D" },
  "seo-and-heading-rules": { plan: "N-14", steps: 1, module: "E" },
  "dummy-text": { plan: "N-15", steps: 1, module: "E" },
  "whitespace-and-pre": { plan: "N-16", steps: 2, module: "E" },
  entities: { plan: "N-17", steps: 1, module: "E" },
  "bold-and-italic": { plan: "N-18", steps: 1, module: "E" },
  "mark-underline-and-strike": { plan: "N-19", steps: 1, module: "E" },
  "list-attributes": { plan: "N-20", steps: 1, module: "E" },
  "emmet-lists": { plan: "N-21", steps: 1, module: "E" },
  "description-list": { plan: "N-22", steps: 1, module: "E" },
  "image-title-attribute": { plan: "N-23", steps: 1, module: "F" },
  "image-sources": { plan: "N-24", steps: 1, module: "F" },
  "font-awesome": { plan: "N-25", steps: 1, module: "F" },
  "link-target": { plan: "N-26", steps: 1, module: "G" },
  "image-links-and-download": { plan: "N-27", steps: 1, module: "G" },
  "mailto-and-whatsapp": { plan: "N-28", steps: 1, module: "G" },
  "width-and-height": { plan: "N-29", steps: 1, module: "H" },
  "replaced-and-non-replaced": { plan: "N-30", steps: 2, module: "H" },
  "button-inside-and-outside-a-form": { plan: "N-31", steps: 1, module: "J" },
  "query-string": { plan: "N-32", steps: 1, module: "J" },
  "select-extras": { plan: "N-33", steps: 1, module: "J" },
};

describe("New slides (plan N-01 … N-33)", () => {
  const legacyIds = new Set(LEGACY_FRAMES.map(([id]) => id));

  it("adds 33 new slides with 43 frames, on top of the 131 original slides", () => {
    expect(Object.keys(NEW_SLIDES)).toHaveLength(33);
    const frames = Object.values(NEW_SLIDES).reduce((sum, s) => sum + s.steps, 0);
    expect(frames).toBe(43);
    expect(TOTAL_FRAMES).toBe(221 + 43);
    expect(SLIDE_BY_ID.size).toBe(131 + 33);
  });

  it("gives every new slide a unique id that no original slide uses", () => {
    for (const id of Object.keys(NEW_SLIDES)) {
      expect(SLIDE_BY_ID.has(id), `missing slide ${id}`).toBe(true);
      expect(legacyIds.has(id), `${id} collides with an original id`).toBe(false);
    }
  });

  it("gives every new slide the planned number of frames", () => {
    for (const [id, plan] of Object.entries(NEW_SLIDES)) {
      expect(SLIDE_BY_ID.get(id)!.steps, `${plan.plan} ${id}`).toBe(plan.steps);
    }
  });

  it("places every new slide exactly once, in its planned module, with all its builds", () => {
    const placements = MANIFEST.flatMap((m) => m.entries.map((e) => ({ module: m.id, ...e })));
    for (const [id, plan] of Object.entries(NEW_SLIDES)) {
      const where = placements.filter((p) => p.id === id);
      expect(where, `${plan.plan} ${id}`).toHaveLength(1);
      expect(where[0]!.module).toBe(plan.module);
      expect(where[0]!.builds).toBeUndefined();
    }
  });

  it("has 165 placements for 164 slides (only input-types is placed twice)", () => {
    const entries = MANIFEST.flatMap((m) => m.entries);
    expect(entries).toHaveLength(165);
    expect(new Set(entries.map((e) => e.id)).size).toBe(164);
  });

  it("renders every build of every new slide with content", () => {
    for (const [id, plan] of Object.entries(NEW_SLIDES)) {
      const slide = SLIDE_BY_ID.get(id)!;
      for (let build = 0; build < slide.steps; build += 1) {
        const html = renderToStaticMarkup(<>{slide.render(build, 1)}</>);
        expect(html.length, `${plan.plan} build ${build}`).toBeGreaterThan(400);
      }
    }
  });

  it("only uses marked placeholders for screenshots, never an imitation of VS Code", () => {
    const html = FRAMES.filter((f) => NEW_SLIDES[f.id]?.module === "A")
      .map((f) => renderToStaticMarkup(<>{f.slide.render(f.build, 1)}</>))
      .join("");
    expect((html.match(/Screenshot S-\d\d/g) ?? []).length).toBeGreaterThan(0);
    expect(html).not.toMatch(/<img[^>]+vscode/i);
  });

  it("orders the new slides after the slides they depend on", () => {
    const position = (id: string) => FRAMES.findIndex((f) => f.id === id);
    expect(position("emmet-boilerplate")).toBe(position("boilerplate-shortcut") - 1);
    expect(position("dummy-text")).toBeGreaterThan(position("paragraphs-in-a-real-homepage"));
    expect(position("emmet-lists")).toBeGreaterThan(position("list-attributes"));
    expect(position("width-and-height")).toBeGreaterThan(
      position("what-are-block-and-inline-elements"),
    );
    expect(position("replaced-and-non-replaced")).toBeLessThan(
      position("nesting-inline-inside-block"),
    );
    expect(position("query-string")).toBeGreaterThan(position("the-name-attribute"));
    expect(position("link-target")).toBeGreaterThan(position("external-and-internal-links"));
    expect(position("create-your-first-file")).toBeLessThan(position("saving-html-files"));
  });
});
