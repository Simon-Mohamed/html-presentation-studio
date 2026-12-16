import type { DeckOrderManifest } from "./manifest";

export const MANIFEST: DeckOrderManifest = [
  {
    id: "A",
    title: "Course Introduction & Setup",
    class: "html4",
    entries: [
      { id: "html-presentation-slides" },     // Slide 1 (redesigned)
      { id: "revised-course-roadmap" },       // New structured roadmap (8 topics)
      { id: "formcarry-homepage" },           // FormCarry walkthrough immediately after roadmap
      { id: "course-map" },                   // Slide 2 (redesigned)
      { id: "the-foundation-of-a-webpage" },  // Slide 8 (redesigned)
      { id: "toolkit-editor-and-browser" },   // Slide 9 (redesigned, with VS Code download link)
      { id: "creating-editing-and-viewing-files" }, // Slide 21 (preserved)
      { id: "create-your-first-file" },             // Slide 22 (preserved)
    ],
  },
  {
    id: "B",
    title: "HTML Tags & Document Anatomy",
    class: "html4",
    entries: [
      { id: "html-tag-anatomy" },             // New tag anatomy & types slide
      { id: "the-title-tag" },                // Slide 58
    ],
  },
  {
    id: "C",
    title: "Text & Semantic Formatting",
    class: "html4",
    entries: [
      { id: "formatting-elements-intro" },    // New intro to formatting
      { id: "bold-and-italic" },              // Slide 95 (redesigned)
      { id: "mark-underline-and-strike" },    // Slide 96 (redesigned)
      { id: "lists" },
      { id: "lists-beyond-items" },           // New: lists beyond items, dl, dt, dd
      { id: "description-list" },
    ],
  },
  {
    id: "D",
    title: "Links, File Paths & Images",
    class: "html4",
    entries: [
      { id: "file-paths-and-structure" },     // New: file paths & tree
      { id: "images" },
      { id: "font-awesome" },                 // Slide 135 (redesigned)
    ],
  },
  {
    id: "E",
    title: "Containers",
    class: "html4",
    entries: [
      { id: "containers-and-semantic-html" }, // Slide 152 (cleaned of semantic HTML)
      { id: "block-and-inline" },
      { id: "div-and-span" },
    ],
  },
  {
    id: "F",
    title: "Tables",
    class: "html4",
    entries: [
      { id: "tables" },
      { id: "what-is-a-table" },
      { id: "table-elements", builds: [0, 1, 3, 4] }, // Slide 186
      { id: "table-elements", builds: [2] },          // Slide 184 moved immediately AFTER 186
      { id: "col-span" },
      { id: "row-span" },
    ],
  },
  {
    id: "G",
    title: "Forms & HTTP Methods",
    class: "html4",
    entries: [
      // Slides 225-228 moved immediately BEFORE Slide 196 (input-types)
      { id: "http-methods" },                         // Slide 225
      { id: "get-and-post" },                         // Slide 226
      { id: "get-method" },                           // Slide 227
      { id: "post-method" },                          // Slide 228
      { id: "input-types" },                          // Slide 196
      { id: "forms" },
    ],
  },
  {
    id: "H",
    title: "Course Conclusion",
    class: "html4",
    entries: [
      { id: "thank-you-questions" },                  // New closing Thank You slide
    ],
  },
];
