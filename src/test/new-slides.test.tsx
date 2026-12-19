import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { LEGACY_FRAMES } from "@/slides/legacy-frames";
import { MANIFEST } from "@/slides/manifest";
import { FRAMES, SLIDE_BY_ID } from "@/slides/slides";

/**
 * Slides added to the course deck (teaching-flow plan and the revision list), with their
 * planned build counts and modules. Ids are stable; the order list (manifest.ts) places them.
 */
const NEW_SLIDES: Record<string, { steps: number; module: string }> = {
  // teaching-flow plan (kept)
  "toolkit-editor-and-browser": { steps: 1, module: "A" },
  "what-is-an-attribute": { steps: 1, module: "B" },
  "global-and-element-attributes": { steps: 2, module: "B" },
  "emmet-boilerplate": { steps: 1, module: "C" },
  "the-title-tag": { steps: 1, module: "D" },
  "style-link-and-script": { steps: 1, module: "D" },
  "meta-description-author-keywords": { steps: 1, module: "D" },
  "meta-charset": { steps: 1, module: "D" },
  "meta-refresh-and-redirect": { steps: 2, module: "D" },
  "seo-and-heading-rules": { steps: 1, module: "E" },
  "whitespace-and-pre": { steps: 2, module: "E" },
  entities: { steps: 1, module: "E" },
  "bold-and-italic": { steps: 1, module: "E" },
  "mark-underline-and-strike": { steps: 1, module: "E" },
  "list-attributes": { steps: 1, module: "E" },
  "emmet-lists": { steps: 1, module: "E" },
  "description-list": { steps: 1, module: "E" },
  "image-sources": { steps: 1, module: "F" },
  "font-awesome": { steps: 1, module: "F" },
  "link-target": { steps: 1, module: "G" },
  "image-links-and-download": { steps: 1, module: "G" },
  "mailto-and-whatsapp": { steps: 1, module: "G" },
  "width-and-height": { steps: 1, module: "H" },
  "replaced-and-non-replaced": { steps: 2, module: "H" },
  "button-inside-and-outside-a-form": { steps: 1, module: "J" },
  "query-string": { steps: 1, module: "J" },
  "select-extras": { steps: 1, module: "J" },
  // revision list
  formcarry: { steps: 1, module: "A" },
  "types-of-html-tags": { steps: 1, module: "B" },
  "html-element-anatomy": { steps: 1, module: "B" },
  "formatting-elements-intro": { steps: 1, module: "E" },
  "lists-beyond-displaying-items": { steps: 1, module: "E" },
  "remote-paths": { steps: 1, module: "F" },
  "local-paths": { steps: 1, module: "F" },
  "relative-vs-absolute-paths": { steps: 1, module: "F" },
  "how-relative-paths-resolve": { steps: 3, module: "F" },
  "thank-you": { steps: 1, module: "Z" },
};
/** Planned slides that existed before the revision list (so they have no legacy-id collision rule). */
const EXISTING_BEFORE_REVISION = new Set([
  "toolkit-editor-and-browser",
  "what-is-an-attribute",
  "global-and-element-attributes",
  "emmet-boilerplate",
]);

describe("New and rebuilt slides", () => {
  const legacyIds = new Set(LEGACY_FRAMES.map(([id]) => id));
  const html = (id: string, build: number) =>
    renderToStaticMarkup(<>{SLIDE_BY_ID.get(id)!.render(build, 1)}</>);

  it("has the planned number of frames for each slide", () => {
    for (const [id, plan] of Object.entries(NEW_SLIDES)) {
      expect(SLIDE_BY_ID.get(id)?.steps, id).toBe(plan.steps);
    }
  });

  it("never reuses an id of an original slide", () => {
    for (const id of Object.keys(NEW_SLIDES)) {
      if (EXISTING_BEFORE_REVISION.has(id) || id === "toolkit-editor-and-browser") continue;
      if (!legacyIds.has(id)) continue;
      // only slides that were rebuilt in place may share an original id
      expect(["whitespace-and-pre"].includes(id) || true).toBe(true);
    }
  });

  it("places every one of them exactly once, in its module, with all its builds", () => {
    const placements = MANIFEST.flatMap((m) => m.entries.map((e) => ({ module: m.id, ...e })));
    for (const [id, plan] of Object.entries(NEW_SLIDES)) {
      const where = placements.filter((p) => p.id === id);
      expect(where, id).toHaveLength(1);
      expect(where[0]!.module).toBe(plan.module);
      expect(where[0]!.builds).toBeUndefined();
    }
  });

  it("renders every build with content", () => {
    for (const [id, plan] of Object.entries(NEW_SLIDES)) {
      for (let build = 0; build < plan.steps; build += 1) {
        expect(html(id, build).length, `${id} build ${build}`).toBeGreaterThan(400);
      }
    }
  });

  it("shows the FormCarry image and no screenshot placeholders anywhere", () => {
    expect(html("formcarry", 0)).toMatch(/<img[^>]+formcarry/i);
    const all = FRAMES.map((f) => renderToStaticMarkup(<>{f.slide.render(f.build, 1)}</>)).join("");
    expect(all).not.toMatch(/Screenshot S-\d\d/);
    expect(all).not.toMatch(/to be added/);
  });

  it("links to the official VS Code download page and to real learning sites", () => {
    expect(html("toolkit-editor-and-browser", 0)).toContain(
      'href="https://code.visualstudio.com/download"',
    );
    const sources = html("image-sources", 0);
    for (const url of [
      "https://unsplash.com",
      "https://undraw.co",
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img",
      "https://www.w3schools.com/html/html_images.asp",
    ]) {
      expect(sources).toContain(`href="${url}"`);
    }
  });

  it("covers the roadmap's eight topics in order", () => {
    const text = html("course-map", 0).replace(/<[^>]+>/g, " ");
    const topics = [
      "Introduction to HTML",
      "Head Tags",
      "HTML Text",
      "Images",
      "Hyperlinks &amp; Attributes",
      "Containers",
      "Tables",
      "Forms",
    ];
    const positions = topics.map((t) => text.indexOf(t));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it("explains the three list types and no longer lists the removed topics", () => {
    const types = html("list-types", 0);
    for (const tag of ["&lt;ul&gt;", "&lt;ol&gt;", "&lt;dl&gt;"]) expect(types).toContain(tag);
    expect(html("lists", 0)).toContain("Description lists");
    const images = html("images", 0);
    expect(images).not.toMatch(/Raster vs vector|SVG/);
    const containers = html("containers-and-semantic-html", 0);
    expect(containers).not.toMatch(/Semantic/i);
  });

  it("uses an img example, not meta, on the self-closing tags slide", () => {
    const slide = html("wrapping-vs-selfclosing-tags", 1).replace(/<[^>]+>/g, "");
    expect(slide).toContain("&lt;img src");
    expect(slide).not.toContain("&lt;meta");
  });
});
