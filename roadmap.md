# Roadmap

Earlier phases (kept for history; all done, the deck now has 221 original frames):

- [x] Build the HTML presentation viewer with the existing ITI identity and source PDF.
- [x] Add URL-based navigation, slide list, keyboard and touch controls, and presentation mode.
- [x] Verify desktop/mobile rendering, slide navigation, presentation mode, tests, and diagnostics.
- [x] Add the remaining course slides (Parts 2 and 3).

Teaching-flow reorganisation (branch `html-teaching-flow-reorganization`):

- [x] Stable slide ids and a frozen legacy table, so every old `?slide=N` link keeps working.
- [x] One order list (`manifest.ts`) following the instructor's notes and demo files; HTML5 at the end, parked slides after it, final recap last.
- [x] Slide `input-types` placed twice by builds (text/password in Forms, email/date in HTML5 form features).
- [x] 33 new slides for topics in the notes that had no slide (groups D, B, C, E, H, J, G, F, A).
- [x] Tests: content fingerprint of all 221 original frames, legacy URL resolution, order rules, new slides.
- [x] Portable overflow scan (`scripts/overflow-scan.py`).
- [x] Revision pass (instructor's list): new cover and roadmap, FormCarry slide, merged toolkit slide, tag question/types, new formatting and list slides, rebuilt file-paths section, HTTP methods before input types, HTML5/appendix/final-recap sections removed, Thank you slide.
- [ ] Answer the open points on eight slides (N-11, N-15, N-17, N-23, N-25, N-27, N-28, N-32), see `docs/pending-input.md`.
- [ ] Decide whether the footer labels of the original slides (still the old seven-module names, e.g. "Containers & semantic HTML") should be renamed.
- [ ] Publish the working copy (private repository `iti-css-course-presentation`).
