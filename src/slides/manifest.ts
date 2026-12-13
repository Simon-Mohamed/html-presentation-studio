/**
 * Deck order: ONE continuous presentation, grouped into teaching modules.
 *
 * - Modules are organisational metadata only (no visual break, no separate viewer).
 * - `class` marks HTML4 / HTML5 / parked content so the HTML5 part can be extracted later.
 * - An entry shows all builds of a slide, or only the listed ones (`builds`, zero-based).
 *   Slide `input-types` is placed twice: builds 0–1 in Forms, builds 2–3 in HTML5 form features.
 * - Every original (slide, build) frame must appear exactly once (checked by the tests).
 * - Original links never depend on this order: see `legacy-frames.ts`.
 */
export type ModuleClass = "html4" | "html5" | "parked" | "final";

export type ManifestEntry = { readonly id: string; readonly builds?: readonly number[] };

export type ManifestModule = {
  readonly id: string;
  readonly title: string;
  readonly class: ModuleClass;
  readonly entries: readonly ManifestEntry[];
};

export const MANIFEST: readonly ManifestModule[] = [
  {
    id: "A",
    title: "Introduction & working environment",
    class: "html4",
    entries: [
      { id: "html-presentation-slides" },
      { id: "course-map" },
      { id: "introduction-to-html" },
      { id: "what-is-html" },
      { id: "a-page-and-its-parts" },
      { id: "the-foundation-of-a-webpage" },
      { id: "html-files" },
      { id: "file-types" },
      { id: "creating-editing-and-viewing-files" },
      { id: "saving-html-files" },
    ],
  },
  {
    id: "B",
    title: "Comments, tags & attributes",
    class: "html4",
    entries: [
      { id: "list-of-html-tags" },
      { id: "comments" },
      { id: "what-are-comments" },
      { id: "comment-syntax" },
      { id: "html-tags" },
      { id: "wrapping-vs-selfclosing-tags" },
    ],
  },
  {
    id: "C",
    title: "Document structure",
    class: "html4",
    entries: [
      { id: "html-document-structure-boilerplate" },
      { id: "html-document-structure-template" },
      { id: "doctype" },
      { id: "the-html-tag" },
      { id: "the-head-tag" },
      { id: "the-body-tag" },
      { id: "boilerplate-shortcut" },
      { id: "nesting-and-indenting" },
      { id: "nesting" },
      { id: "nesting-dolls" },
      { id: "indenting" },
    ],
  },
  {
    id: "E",
    title: "HTML text",
    class: "html4",
    entries: [
      { id: "html-text" },
      { id: "headings" },
      { id: "what-are-headings" },
      { id: "the-heading-tag" },
      { id: "heading-hierarchy" },
      { id: "headings-in-a-real-homepage" },
      { id: "paragraphs" },
      { id: "what-are-paragraphs" },
      { id: "the-paragraph-tag" },
      { id: "paragraphs-in-a-real-homepage" },
      { id: "void-elements" },
      { id: "hr-and-br" },
      { id: "superscript-and-subscript" },
      { id: "lists" },
      { id: "list-types" },
      { id: "ordered-list" },
      { id: "ordered-list-tags" },
      { id: "unordered-list" },
      { id: "unordered-list-tags" },
      { id: "nested-lists" },
      { id: "nested-list-combinations" },
      { id: "lists-in-a-real-homepage" },
      { id: "chrome-devtools" },
      { id: "what-are-chrome-devtools" },
    ],
  },
  {
    id: "F",
    title: "File paths & images",
    class: "html4",
    entries: [
      { id: "selfclosing-tags-and-images" },
      { id: "file-paths" },
      { id: "how-computers-have-developed" },
      { id: "textbased-computers" },
      { id: "graphical-computers" },
      { id: "directory-structure" },
      { id: "absolute-file-paths" },
      { id: "relative-file-paths" },
      { id: "the-quill-project" },
      { id: "relative-and-absolute-paths" },
      { id: "images" },
      { id: "the-img-tag" },
      { id: "local-vs-remote-images" },
      { id: "alternative-text" },
    ],
  },
  {
    id: "G",
    title: "Hyperlinks",
    class: "html4",
    entries: [
      { id: "hyperlinks-and-attributes" },
      { id: "hyperlinks" },
      { id: "the-anchor-tag" },
      { id: "external-and-internal-links" },
      { id: "links-in-a-navigation-list" },
      { id: "the-id-attribute" },
      { id: "linking-to-an-id" },
    ],
  },
  {
    id: "H",
    title: "Block, inline & containers",
    class: "html4",
    entries: [
      { id: "containers-and-semantic-html" },
      { id: "block-and-inline" },
      { id: "what-are-block-and-inline-elements" },
      { id: "nesting-inline-inside-block" },
      { id: "block-inside-inline" },
      { id: "nesting-rules-at-a-glance" },
      { id: "div-and-span" },
      { id: "containers" },
      { id: "containers-in-a-web-page" },
      { id: "the-div-element" },
      { id: "inline-containers" },
      { id: "the-span-element" },
      { id: "div-vs-span" },
      { id: "quill-homepage" },
    ],
  },
  {
    id: "I",
    title: "Tables",
    class: "html4",
    entries: [
      { id: "tables" },
      { id: "what-is-a-table" },
      { id: "table-elements" },
      { id: "col-span" },
      { id: "row-span" },
      { id: "a-complete-table" },
    ],
  },
  {
    id: "J",
    title: "Forms",
    class: "html4",
    entries: [
      { id: "html-forms" },
      { id: "the-form-tag" },
      { id: "input-types", builds: [0, 1] },
      { id: "button" },
      { id: "the-name-attribute" },
      { id: "input-attributes" },
      { id: "label" },
      { id: "checkboxes" },
      { id: "radio-buttons" },
      { id: "value-attribute-reminder" },
      { id: "checkbox-vs-radio-buttons" },
      { id: "select" },
      { id: "textarea" },
      { id: "putting-it-together" },
      { id: "what-gets-submitted" },
      { id: "forms-recap" },
      { id: "http-methods" },
      { id: "get-and-post-requests" },
      { id: "get-vs-post-at-a-glance" },
    ],
  },
  {
    id: "K",
    title: "Semantic HTML",
    class: "html5",
    entries: [
      { id: "semantic-html" },
      { id: "containers-need-meaning" },
      { id: "what-is-semantic-html" },
      { id: "semantic-elements-in-a-wireframe" },
      { id: "semantic-page-structure" },
      { id: "semantic-elements-vs-the-div-element" },
      { id: "quill-homepage-semantic-structure" },
    ],
  },
  {
    id: "L",
    title: "Figures & vector graphics",
    class: "html5",
    entries: [
      { id: "figure-and-figcaption" },
      { id: "raster-vs-vector" },
      { id: "inline-svg" },
      { id: "two-ways-to-use-svg" },
    ],
  },
  {
    id: "M",
    title: "HTML5 form features",
    class: "html5",
    entries: [
      { id: "input-types", builds: [2, 3] },
      { id: "limits-length-and-range" },
    ],
  },
  {
    id: "P",
    title: "Parked (outside current teaching)",
    class: "parked",
    entries: [
      { id: "html-part-2" },
      { id: "course-map-part-2" },
      { id: "scientific-html" },
      { id: "evolution-of-layouts" },
      { id: "scientific-elements" },
      { id: "a-brief-history-of-html" },
      { id: "html-for-scientists" },
    ],
  },
  {
    id: "Z",
    title: "Final recap",
    class: "final",
    entries: [
      { id: "html-complete" },
    ],
  },
];
