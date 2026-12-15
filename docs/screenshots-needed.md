# Screenshots needed for the VS Code slides (module A)

The five VS Code slides (`toolkit-editor-and-browser`, `install-vs-code`, `vs-code-interface`,
`folders-and-open-folder`, `create-your-first-file`) are complete in text and structure. Each place
for a real screenshot shows a dashed placeholder labelled `Screenshot S-xx`. **No screenshot was
drawn or imitated.** Source: `src/slides/new-environment.tsx`.

## Rules

- Real screenshots from a Windows PC only. Do not redraw or mock the VS Code interface.
- One theme, one window size and one layout for every shot. Confirm the theme before capturing
  (VS Code's default light theme is **Light Modern**; the default dark theme is **Dark Modern**).
- PNG, at least 1920×1080 source, text large enough to read when projected.
- No personal names, paths or accounts. Use the course folder names (track, course name, day 01, demo).
- Note the Windows version and the VS Code version (Help → About).

## List

| ID | Slide (build) | Show exactly | Notes page |
|---|---|---|---|
| S-01 | toolkit-editor-and-browser (1) | Notepad with a few lines of text | p3 |
| S-02 | toolkit-editor-and-browser (1) | VS Code with an HTML file open | p3 |
| S-03 | toolkit-editor-and-browser (2) | Chrome showing a simple page | p3 |
| S-04 | install-vs-code | The VS Code download page with the options for each system | p3 |
| S-05 | install-vs-code | The installer step with the extra options (add to Path, the "open with" entries). Capture from your installer; the exact wording was not verified | p3–4 |
| S-07 | vs-code-interface (1) | The whole VS Code window with a folder open | p3 |
| S-08 | vs-code-interface (1) | The Explorer view with the course folders | p3 |
| S-09 | vs-code-interface (2) | The Source Control view | p3 |
| S-11 | vs-code-interface (3) | The Extensions view with the search box | p3 |
| S-12 | vs-code-interface (4) | The Manage (gear) menu, where it appears in your version | p3 |
| S-13 | vs-code-interface (4) | The Color Theme picker | p3 |
| S-14 | vs-code-interface (4) | The File Icon Theme picker | p3 |
| S-15 | vs-code-interface (4) | Settings showing Font Size | p3 |
| S-16 | folders-and-open-folder (1) | Your file manager showing track, course name, day 01, demo | p3 |
| S-17 | folders-and-open-folder (2) | The right-click menu on a folder showing the "Open with Code" entry (include any "Show more options" step if your Windows needs it) | p4 |
| S-18 | folders-and-open-folder (2) | The command window (cmd) inside the folder with `code .` typed | p4 |
| S-19 | folders-and-open-folder (3) | VS Code File → Open Folder dialog | p4 |
| S-20 | folders-and-open-folder (3) | A real still of dragging a folder onto the VS Code window (or tell us to drop this way) | p4 |
| S-21 | create-your-first-file | Right-click in the Explorer showing "New File" | p4 |
| S-22 | create-your-first-file | The "New File" icon in the Explorer header | p4 |
| S-23 | create-your-first-file | Typing the file name in the Explorer | p4 |

**Not placed (pending your decision):** S-10 (Run and Debug view): no placeholder exists until you
confirm that "debug" in your p3 note is taught. S-06 (VS Code first launch) is optional.

## How to add one

1. Save the image in `src/assets/screenshots/` (for example `s-04-download-page.png`).
2. In `src/slides/new-environment.tsx`, replace the matching `<ScreenshotSlot id="S-04" … />` with an
   `<img>` of the same size (rounded corners, `alt` text describing the screen).
3. Run `npx vitest run` and `python3 scripts/overflow-scan.py`.
