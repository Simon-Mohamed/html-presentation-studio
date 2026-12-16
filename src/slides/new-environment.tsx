import { Callout, Card, Code, Slide, Title } from "./parts";
import { ScreenshotSlot, Steps, Row } from "./new-parts";
import { M1 } from "./module-01";
import type { SlideDef } from "./slides";

/*
 * New slides for the teaching-flow plan, group A (working environment). Plan ids: N-01 … N-05.
 * Content comes only from the instructor's handwritten notes (pages 3–4) and demo.txt.
 *
 * SCREENSHOTS ARE PENDING. The deck never draws or imitates the VS Code interface. Each place
 * where a real Windows screenshot goes is a clearly marked `ScreenshotSlot` (ids S-01 … S-23 in
 * the plan). To finish a slide, put the real image in `src/assets/screenshots/` and replace
 * the slot with `<Shot id="S-04" src={...} alt="..." />`; see docs/screenshots-needed.md.
 */

export const NEW_ENVIRONMENT: SlideDef[] = [
  /* N-01 — the web development toolkit (notes p. 3, demo.txt) */
    /* N-01 — Web Development Toolkit (Integrated Editor + Browser) */
  {
    id: "toolkit-editor-and-browser",
    title: "Web Development Toolkit",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title
          kicker="Foundations & Workflow"
          size="md"
          lead="Web development requires only two fundamental tools: one to write your code, and one to run it."
        >
          WEB DEVELOPMENT TOOLKIT
        </Title>

        <div className="mt-6 flex flex-col gap-6">
          {/* Two-Column Grid: Editor & Browser */}
          <div className="grid grid-cols-2 gap-8">
            {/* Column 1: The Code Editor */}
            <div
              className={`flex flex-col rounded-2xl border p-8 transition-all duration-300 ${
                s === 0
                  ? "border-primary/50 bg-card shadow-lg ring-1 ring-primary/20"
                  : "border-border/60 bg-card/60 opacity-85"
              }`}
            >
              <div className="flex items-center justify-between border-b border-border/50 pb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Tool 01 · Authoring
                </span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  Code Editor
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-4">
                {/* Notepad Card */}
                <div className="rounded-xl border border-border/40 bg-muted/30 p-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-muted-foreground">01</span>
                    <h3 className="text-2xl font-bold">Notepad</h3>
                  </div>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    Pre-installed on every device. Proves that HTML is pure plain text, but lacks modern development aids.
                  </p>
                </div>

                {/* VS Code Card (Featured) */}
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-primary">02</span>
                      <h3 className="text-2xl font-bold text-foreground">Visual Studio Code</h3>
                    </div>
                    <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                      Our Choice
                    </span>
                  </div>
                  <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                    Free, lightweight, and industry-standard. Provides syntax highlighting, auto-completion (Emmet), and error detection.
                  </p>

                  {/* Clickable Download CTA */}
                  <a
                    href="https://code.visualstudio.com/download"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-between rounded-lg border border-primary/40 bg-background/90 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download Visual Studio Code
                    </span>
                    <span className="font-mono text-xs opacity-75">code.visualstudio.com/download ↗</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: The Web Browser */}
            <div
              className={`flex flex-col rounded-2xl border p-8 transition-all duration-300 ${
                s === 1
                  ? "border-primary/50 bg-card shadow-lg ring-1 ring-primary/20"
                  : "border-border/60 bg-card/60 opacity-85"
              }`}
            >
              <div className="flex items-center justify-between border-b border-border/50 pb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Tool 02 · Execution
                </span>
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  Web Browser
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-4">
                {/* Primary Browser Card */}
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-foreground">Google Chrome</h3>
                    <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-bold text-primary">
                      Recommended
                    </span>
                  </div>
                  <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                    Parses HTML, builds the DOM tree, and paints the interface. Fast, standards-compliant, and consistent across platforms.
                  </p>
                </div>

                {/* Developer Tools Feature */}
                <div className="rounded-xl border border-border/40 bg-muted/30 p-5">
                  <h4 className="text-lg font-bold text-foreground">Built-in Developer Tools (F12)</h4>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    Inspect the live DOM hierarchy, preview element styles, and debug layout issues in real time.
                  </p>
                </div>

                {/* Cross-Browser Compatibility */}
                <div className="rounded-xl border border-border/40 bg-muted/20 p-4 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Open Standards:</span> Any modern browser (Chrome, Edge, Firefox, Safari) will interpret and render your HTML documents.
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Workflow Strip */}
          <div className="flex items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-6 py-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Core Feedback Loop
            </span>
            <div className="flex items-center gap-4 text-sm font-semibold">
              <span className="flex items-center gap-1.5 text-primary">
                <span>1. Write & Edit in VS Code</span>
              </span>
              <span className="text-muted-foreground">→</span>
              <span className="flex items-center gap-1.5 text-foreground">
                <span>2. Save as <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">.html</code></span>
              </span>
              <span className="text-muted-foreground">→</span>
              <span className="flex items-center gap-1.5 text-primary">
                <span>3. Open & Refresh in Browser</span>
              </span>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

    /* N-02 — install VS Code (notes p. 3–4) */
  {
    id: "install-vs-code",
    title: "Install Visual Studio Code",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Web development toolkit" size="md" lead="The installation is very easy.">
          Install Visual Studio Code
        </Title>
        <Row>
          <div className="flex flex-col gap-8">
            <Steps
              active={[0, 1, 2]}
              items={[
                { title: "Search", text: "Open any browser and search for Visual Studio Code." },
                {
                  title: "Choose",
                  text: "Pick the version that is compatible with your operating system.",
                },
                {
                  title: "Download and install",
                  text: "Download it and run the installer. Geeks for Geeks has installation instructions.",
                },
              ]}
            />
            <Callout className="!text-[26px]">
              While installing, you can add VS Code to the context menu and to the Path. We use both
              soon.
            </Callout>
          </div>
          <div className="flex flex-col gap-6">
            <ScreenshotSlot
              id="S-04"
              caption="The VS Code download page, with the options for each system"
              height={240}
            />
            <ScreenshotSlot
              id="S-05"
              caption="The installer step with the extra options (Path and context menu)"
              height={240}
            />
          </div>
        </Row>
      </Slide>
    ),
  },
  /* N-03 — the VS Code interface (notes p. 3, "VS Code Options") */
  {
    id: "vs-code-interface",
    title: "The VS Code window",
    steps: 4,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="VS Code options" size="md">
          The VS Code window
        </Title>
        <Row>
          <Steps
            active={[s]}
            items={[
              {
                title: "Explorer",
                text: "Shows the folder you opened and the files you create.",
              },
              {
                title: "Source Control and debug",
                text: "Working with GitHub. We will not go into it now.",
              },
              {
                title: "Extensions",
                text: "Like the play store of VS Code: tools that help you code. We will see which ones you need at the end of the lecture.",
              },
              {
                title: "Manage (Settings)",
                text: "Themes: the color theme and the icon theme. Settings: the font size.",
              },
            ]}
          />
          <div key={s} className="fade-in">
            {s === 0 && (
              <div className="flex flex-col gap-6">
                <ScreenshotSlot
                  id="S-07"
                  caption="The whole VS Code window with a folder open"
                  height={300}
                />
                <ScreenshotSlot
                  id="S-08"
                  caption="The Explorer view with the course folders"
                  height={260}
                />
              </div>
            )}
            {s === 1 && <ScreenshotSlot id="S-09" caption="The Source Control view" height={420} />}
            {s === 2 && (
              <ScreenshotSlot
                id="S-11"
                caption="The Extensions view with the search box"
                height={420}
              />
            )}
            {s === 3 && (
              <div className="grid grid-cols-2 gap-6">
                <ScreenshotSlot id="S-12" caption="The Manage (gear) menu" height={250} />
                <ScreenshotSlot id="S-13" caption="The Color Theme picker" height={250} />
                <ScreenshotSlot id="S-14" caption="The File Icon Theme picker" height={250} />
                <ScreenshotSlot id="S-15" caption="Settings showing Font Size" height={250} />
              </div>
            )}
          </div>
        </Row>
      </Slide>
    ),
  },
  /* N-04 — organise folders and open a folder (notes pp. 3–4) */
  {
    id: "folders-and-open-folder",
    title: "Folders, and opening a folder in VS Code",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title
          kicker="HTML file"
          size="md"
          lead={s === 0 ? "From the first day, keep your files in folders." : undefined}
        >
          {s === 0 ? "Organise your files" : "Open a folder in VS Code: four ways"}
        </Title>
        <div key={s} className="fade-in">
          {s === 0 ? (
            <Row>
              <div className="flex flex-col gap-4 text-[34px]">
                {[
                  ["track", "a folder for your track"],
                  ["the course name", "inside it, a folder for the course"],
                  ["day 01", "inside it, a folder for the day"],
                  ["demo", "we work here"],
                ].map(([name, text], i) => (
                  <div
                    key={name}
                    className="flex items-center gap-4"
                    style={{ paddingLeft: i * 56 }}
                  >
                    <span className="slide-mono font-bold text-primary">{name}</span>
                    <span className="text-[26px] opacity-70">{text}</span>
                  </div>
                ))}
              </div>
              <ScreenshotSlot
                id="S-16"
                caption="Your file manager showing the folders: track, course, day 01, demo"
                height={380}
              />
            </Row>
          ) : (
            <Row>
              <div className="flex flex-col gap-6">
                <Steps
                  active={s === 1 ? [0, 1] : [2, 3]}
                  items={[
                    {
                      title: "Open with VS Code",
                      text: "Add VS Code to the context menu, then right-click the folder.",
                    },
                    {
                      title: "Cmd",
                      text: (
                        <>
                          Type <span className="slide-mono font-bold">code .</span> in the folder.
                          Needs the option to add VS Code to the Path.
                        </>
                      ),
                    },
                    { title: "From VS Code", text: "Use open folder." },
                    { title: "Drag", text: "Drag the folder into VS Code." },
                  ]}
                />
                {s === 2 && (
                  <Callout className="!text-[26px]">
                    The VS Code explorer is the same as the file explorer. What you add in one, you
                    find in the other.
                  </Callout>
                )}
              </div>
              {s === 1 ? (
                <div className="flex flex-col gap-6">
                  <ScreenshotSlot
                    id="S-17"
                    caption="The right-click menu on a folder showing the Open with Code entry"
                    height={250}
                  />
                  <ScreenshotSlot
                    id="S-18"
                    caption="The command window in the folder with code . typed"
                    height={250}
                  />
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <ScreenshotSlot
                    id="S-19"
                    caption="VS Code: File, Open Folder dialog"
                    height={250}
                  />
                  <ScreenshotSlot
                    id="S-20"
                    caption="Dragging a folder into the VS Code window"
                    height={250}
                  />
                </div>
              )}
            </Row>
          )}
        </div>
      </Slide>
    ),
  },
  /* N-05 — create your first file (notes p. 4) */
  {
    id: "create-your-first-file",
    title: "Create your first file",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title
          kicker="HTML file"
          size="md"
          lead="Every file has an extension, like .pdf, .png or .txt. Ours ends with .html."
        >
          Create your first file
        </Title>
        <Row>
          <div className="flex flex-col gap-8">
            <Steps
              active={[0, 1]}
              items={[
                { title: "Right-click", text: "Right-click in the explorer and choose new file." },
                { title: "From the icon", text: "Use the new file icon." },
              ]}
            />
            <Code size={34} lines={["first-page.html"]} />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <ScreenshotSlot
              id="S-21"
              caption="Right-click in the Explorer showing New File"
              height={250}
            />
            <ScreenshotSlot
              id="S-22"
              caption="The New File icon in the Explorer header"
              height={250}
            />
            <div className="col-span-2">
              <ScreenshotSlot
                id="S-23"
                caption="Typing the file name in the Explorer"
                height={200}
              />
            </div>
          </div>
        </Row>
      </Slide>
    ),
  },
];
