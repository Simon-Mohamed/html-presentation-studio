# Iti Html Slide Studio

ه اعمل برزنتيشن تانيه بس بنفس ال IDENETITY الخاصه بالبرزنتيشن دي
https://iti-intro-to-genai.lovable.app
والكود بتاعها انت اللي عامله هتلاقيه ع الريبو دي
https://github.com/Simon-Mohamed/iti-presentation-studio

البرزنتيشن لكورس HTML لطلبة ITI وبنفس ال IDENTITY اللي عملناها ف البرزنتيشن لكن التزم بنفس الكلام والطريقة الخاصين بالسلايدز اللي رفعتهالك ف البداية عشان حجم الفايل كبير هديك اول جزء منه وبعد كدا هرفعلك الباقي

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://iti-html-slide-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0b376f78-0ed6-4dba-98dc-dd9ae85838ab).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## The course deck (teaching-flow edition)

One continuous presentation of the whole HTML course, in the instructor's teaching sequence:
**264 frames** = the 221 original frames (131 slides) + 43 new frames (33 new slides).
Modules are only logical groupings (no separate parts or viewers). HTML4 modules come first,
HTML5 content is collected towards the end, slides outside the current teaching scope are parked
after it, and the final recap is always the last slide.

| Module | Title | Class |
|---|---|---|
| A | Introduction & working environment | HTML4 |
| B | Comments, tags & attributes | HTML4 |
| C | Document structure | HTML4 |
| D | Head tags | HTML4 |
| E | HTML text | HTML4 |
| F | File paths & images | HTML4 |
| G | Hyperlinks | HTML4 |
| H | Block, inline & containers | HTML4 |
| I | Tables | HTML4 |
| J | Forms | HTML4 |
| K | Semantic HTML | HTML5 |
| L | Figures & vector graphics | HTML5 |
| M | HTML5 form features | HTML5 |
| P | Parked (outside the current teaching scope) | parked |
| Z | Final recap | final |

### How the deck is built

- `src/slides/*.tsx` define slides (React components). Every slide has a unique, never-reused `id`.
- `src/slides/manifest.ts` is the **deck order**: modules, each listing slide ids. An entry may list
  only some `builds` of a slide (slide `input-types` is shown in two places: text and password in
  Forms, email and date in HTML5 form features). To move a slide, edit the manifest only.
- `src/slides/slides.tsx` builds `FRAMES` (one page per slide build) from the manifest.
- `src/slides/legacy-frames.ts` is the **frozen** list of the original 221 frames. Never edit it.
- `src/slides/navigation.ts` resolves links; `src/routes/index.tsx` is the viewer.

### Links

- `?slide=N` (a number) always means frame N of the **original** deck, whatever the current order.
  Old shared and bookmarked links keep opening the same content; the address is then rewritten to
  the canonical form.
- `?s=<slide id>&step=<n>` is the canonical link (`n` is the slide's build number, from 1).
- `?print=1` is the print / PDF view (one page per frame, in deck order).
- Footer numbers and the "n / total" counter follow the current deck order, so they differ from the
  original numbers; the links do not.

### Adding or moving slides

1. Create the slide with a new unique `id` and add it to a slide array registered in `slides.tsx`.
2. List its id in `manifest.ts`.
3. Never change `steps` of an existing slide, never reuse an id, never edit `legacy-frames.ts`.
4. Run the checks below. `src/test/deck-integrity.test.tsx` proves that every original frame still
   renders exactly as before (content fingerprint in `src/test/legacy-fingerprint.json`).

### Checks

```sh
bun install --frozen-lockfile    # npm install can fail on this project's overrides
npx tsc --noEmit                 # TypeScript
npx eslint .                     # lint (react-refresh warnings are expected in slide files)
npx vitest run                   # tests
npx vite build                   # production build
python3 scripts/overflow-scan.py # every frame: content outside the slide area or clipped
```

### Pending items

See `docs/pending-input.md` and `docs/screenshots-needed.md`.
The five VS Code slides (module A) show clearly marked screenshot placeholders until real Windows
screenshots are supplied.

