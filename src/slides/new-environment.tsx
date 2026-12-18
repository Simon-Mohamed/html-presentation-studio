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
  {
    id: "toolkit-editor-and-browser",
    title: "Your toolkit: an editor and a browser",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Web development toolkit" size="md" lead="To write HTML you need two things.">
          {s === 0 ? "1 · A text editor" : "2 · A browser"}
        </Title>
        <div key={s} className="fade-in">
          {s === 0 ? (
            <Row>
              <div className="flex flex-col gap-6">
                <Card className="!p-8">
                  <div className="text-[34px] font-bold">Notepad</div>
                  <p className="mt-2 text-[28px] leading-[1.3] opacity-80">
                    The easiest one, available on every device.
                  </p>
                </Card>
                <Card className="!p-8">
                  <div className="text-[34px] font-bold text-primary">Visual Studio Code</div>
                  <p className="mt-2 text-[28px] leading-[1.3] opacity-80">
                    VS Code. Its capabilities are very strong and it is enjoyable to write in. This
                    is the one we use.
                  </p>
                </Card>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <ScreenshotSlot id="S-01" caption="Notepad with a few lines of text" height={300} />
                <ScreenshotSlot id="S-02" caption="VS Code with an HTML file open" height={300} />
              </div>
            </Row>
          ) : (
            <Row>
              <div className="flex flex-col gap-6">
                <Card className="!p-8">
                  <div className="text-[34px] font-bold text-primary">Chrome</div>
                  <p className="mt-2 text-[28px] leading-[1.3] opacity-80">
                    A browser, to run the code and see the page.
                  </p>
                </Card>
              </div>
              <ScreenshotSlot id="S-03" caption="Chrome showing a simple page" height={380} />
            </Row>
          )}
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
    /* شريحة الختام والأسئلة - Course Conclusion */
  {
    id: "thank-you-questions",
    title: "Thank You / Questions?",
    steps: 1,
    render: (_step, n) => (
      <Slide n={n} module="Information Technology Institute · Menoufia" tone="ink">
        <div className="flex h-full flex-col items-center justify-center text-center">
          <div className="slide-kicker text-primary text-[28px] font-bold uppercase tracking-widest mb-4">
            Course Completed · Web Development Track
          </div>
          <h1 className="slide-title text-[110px] font-black text-white mb-4 tracking-tight">
            Thank You!
          </h1>
          <p className="text-[34px] text-white/80 max-w-[850px] leading-relaxed mb-8">
            HyperText Markup Language — Building the Semantic Web
          </p>

          <div className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white/90 text-[26px] font-mono mb-12">
            <span>Prepared &amp; Delivered by</span>
            <span className="font-bold text-primary">Simon Mohamed</span>
          </div>

          <div className="flex gap-8">
            <div className="flex items-center gap-4 px-8 py-5 rounded-2xl bg-primary text-white text-[26px] font-bold shadow-xl shadow-primary/30">
              <span>💬</span>
              <span>Open Q&amp;A Session</span>
            </div>
            <div className="flex items-center gap-4 px-8 py-5 rounded-2xl bg-white/10 border border-white/20 text-white text-[26px] font-semibold">
              <span>💻</span>
              <span>Hands-on Code Practice</span>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

];
