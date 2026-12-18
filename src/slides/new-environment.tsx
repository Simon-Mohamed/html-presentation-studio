import { Callout, Card, Code, Slide, Title } from "./parts";
import { Steps, Row } from "./new-parts";
import { M1 } from "./module-01";
import type { SlideDef } from "./slides";

export const NEW_ENVIRONMENT: SlideDef[] = [
  /* N-01 — the web development toolkit (notes p. 3, demo.txt) */
  {
    id: "toolkit-editor-and-browser",
    title: "Your toolkit: an editor and a browser",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Web development toolkit" size="md" lead="To write HTML you need two essential tools.">
          {s === 0 ? "1 · A Text Editor (Writing Code)" : "2 · A Web Browser (Running Code)"}
        </Title>
        <div key={s} className="fade-in">
          {s === 0 ? (
            <Row>
              <Card className="!p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[36px] font-bold">Notepad</span>
                    <span className="text-[20px] font-semibold px-3 py-1 rounded-full bg-white/10 text-white/70">
                      Basic
                    </span>
                  </div>
                  <p className="text-[26px] leading-[1.4] opacity-80 mb-6">
                    The simplest plain text editor, built into every Windows computer.
                  </p>
                  <ul className="space-y-3 text-[24px] opacity-75">
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> No installation required
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> Useful for quick notes or edits
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-red-400 font-bold">✕</span> No syntax highlighting or autocompletion
                    </li>
                  </ul>
                </div>
                <p className="mt-6 text-[22px] opacity-60 border-t border-white/10 pt-4">
                  Good to know it exists, but not suitable for serious development.
                </p>
              </Card>

              <Card className="!p-8 flex flex-col justify-between border-2 border-primary/40 bg-primary/5">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[36px] font-bold text-primary">Visual Studio Code</span>
                    <span className="text-[20px] font-bold px-3 py-1 rounded-full bg-primary/20 text-primary">
                      Our Choice ★
                    </span>
                  </div>
                  <p className="text-[26px] leading-[1.4] opacity-90 mb-6">
                    A modern, powerful and fast code editor. This is the official tool we use throughout the course.
                  </p>
                  <ul className="space-y-3 text-[24px] opacity-85">
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> Intelligent code completion & Emmet shortcuts
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> Color syntax highlighting & error detection
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> Vast extensions ecosystem & integrated terminal
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <a
                    href="https://code.visualstudio.com/download"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[22px] font-bold text-primary hover:underline"
                  >
                    code.visualstudio.com/download ↗
                  </a>
                  <span className="text-[20px] opacity-60">Free & Open Source</span>
                </div>
              </Card>
            </Row>
          ) : (
            <Row>
              <Card className="!p-8 flex flex-col justify-between border-2 border-primary/30">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[36px] font-bold text-primary">Google Chrome</span>
                    <span className="text-[20px] font-bold px-3 py-1 rounded-full bg-primary/20 text-primary">
                      Recommended
                    </span>
                  </div>
                  <p className="text-[26px] leading-[1.4] opacity-90 mb-6">
                    A fast, modern web browser that reads your HTML files and renders them as interactive pages.
                  </p>
                  <ul className="space-y-3 text-[24px] opacity-85">
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> Industry standard rendering engine
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> Consistent support for latest web standards
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> Quick refresh to test HTML modifications
                    </li>
                  </ul>
                </div>
                <p className="mt-6 text-[22px] opacity-60 border-t border-white/10 pt-4">
                  Double-click any <span className="slide-mono text-primary font-bold">.html</span> file to open it in Chrome.
                </p>
              </Card>

              <Card className="!p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[36px] font-bold">Chrome DevTools</span>
                    <span className="text-[20px] font-semibold px-3 py-1 rounded-full bg-white/10 text-white/70">
                      Shortcut: F12
                    </span>
                  </div>
                  <p className="text-[26px] leading-[1.4] opacity-80 mb-6">
                    Built-in developer suite directly inside the browser for inspecting and debugging code.
                  </p>
                  <ul className="space-y-3 text-[24px] opacity-75">
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> <strong className="text-white">Elements Tab:</strong> Live DOM structure & attributes
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> <strong className="text-white">Console:</strong> Warnings, errors & script logs
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-primary font-bold">✓</span> <strong className="text-white">Inspect Element:</strong> Right-click anything on page
                    </li>
                  </ul>
                </div>
                <p className="mt-6 text-[22px] opacity-60 border-t border-white/10 pt-4">
                  Right-click any page element and select <span className="font-bold text-white">Inspect</span>.
                </p>
              </Card>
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
        <Title kicker="Web development toolkit" size="md" lead="Installation takes less than two minutes.">
          Install Visual Studio Code
        </Title>
        <Row>
          <div className="flex flex-col gap-8">
            <Steps
              active={[0, 1, 2]}
              items={[
                {
                  title: "1 · Download the Installer",
                  text: "Go to code.visualstudio.com/download and download the installer for your operating system (Windows / macOS / Linux).",
                },
                {
                  title: "2 · Run the Setup Wizard",
                  text: "Open the downloaded setup file and follow the standard installation prompts.",
                },
                {
                  title: "3 · Enable Recommended Options",
                  text: "On the 'Select Additional Tasks' screen, check all optional boxes before finishing setup.",
                },
              ]}
            />
          </div>

          <div className="flex flex-col gap-6">
            <Card className="!p-8 border-2 border-primary/30">
              <div className="text-[28px] font-bold text-primary mb-4">
                Recommended Checkboxes during Setup
              </div>
              <p className="text-[24px] opacity-80 mb-6 leading-relaxed">
                Checking these two options saves time every day during coding:
              </p>
              <div className="flex flex-col gap-4 text-[24px]">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white flex items-center gap-2">
                    <span className="text-primary">☑</span> Add "Open with Code" action
                  </div>
                  <p className="text-[20px] opacity-70 mt-1">
                    Adds an option when right-clicking any folder in Windows Explorer to open it immediately in VS Code.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="font-bold text-white flex items-center gap-2">
                    <span className="text-primary">☑</span> Add to PATH (requires shell restart)
                  </div>
                  <p className="text-[20px] opacity-70 mt-1">
                    Enables typing <span className="slide-mono font-bold text-primary">code .</span> in Command Prompt or Terminal to launch VS Code.
                  </p>
                </div>
              </div>
            </Card>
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
        <Title kicker="VS Code options" size="md" lead="The main activity bar on the left gives quick access to essential features.">
          The VS Code window
        </Title>
        <Row>
          <Steps
            active={[s]}
            items={[
              {
                title: "1 · Explorer",
                text: "View and manage all files and folders in your project.",
              },
              {
                title: "2 · Source Control",
                text: "Version control integration with Git and GitHub repositories.",
              },
              {
                title: "3 · Extensions",
                text: "Install tools and plugins to enhance development and speed.",
              },
              {
                title: "4 · Settings & Themes",
                text: "Customize font sizes, color themes, and editor behaviors.",
              },
            ]}
          />
          <div key={s} className="fade-in">
            {s === 0 && (
              <Card className="!p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[34px] font-bold text-primary">Explorer (Ctrl+Shift+E)</span>
                    <span className="text-[20px] px-3 py-1 rounded-full bg-primary/20 text-primary font-bold">
                      Files & Folders
                    </span>
                  </div>
                  <p className="text-[26px] opacity-90 leading-relaxed mb-6">
                    This is your project workspace. Everything you create in your folder appears here instantly.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-[22px]">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">📁 Project Tree</div>
                      <p className="opacity-70 text-[20px]">Browse nested folders and files easily.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">📄 New File (+)</div>
                      <p className="opacity-70 text-[20px]">Quick icon to create <span className="slide-mono">index.html</span>.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">📂 New Folder (+)</div>
                      <p className="opacity-70 text-[20px]">Organize images, styles, and assets.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">🔄 Auto Sync</div>
                      <p className="opacity-70 text-[20px]">Matches your operating system file system.</p>
                    </div>
                  </div>
                </div>
                <Callout className="mt-6 !text-[24px]">
                  Always open a <strong>Folder</strong> in VS Code, not single loose files!
                </Callout>
              </Card>
            )}
            {s === 1 && (
              <Card className="!p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[34px] font-bold text-primary">Source Control (Ctrl+Shift+G)</span>
                    <span className="text-[20px] px-3 py-1 rounded-full bg-white/10 text-white/70 font-semibold">
                      Git & GitHub
                    </span>
                  </div>
                  <p className="text-[26px] opacity-90 leading-relaxed mb-6">
                    Tracks changes made to your project code and coordinates with remote Git repositories.
                  </p>
                  <ul className="space-y-4 text-[24px] opacity-80">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-[28px]">•</span>
                      <div>
                        <strong className="text-white">Track Changes:</strong> See modified, added, or deleted lines highlighted in color.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold text-[28px]">•</span>
                      <div>
                        <strong className="text-white">Commit & Push:</strong> Stage file changes and write clear commit messages.
                      </div>
                    </li>
                  </ul>
                </div>
                <Callout className="mt-6 !text-[24px]">
                  We will introduce Git in detail in upcoming track modules. For now, keep your focus on HTML fundamentals.
                </Callout>
              </Card>
            )}
            {s === 2 && (
              <Card className="!p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[34px] font-bold text-primary">Extensions (Ctrl+Shift+X)</span>
                    <span className="text-[20px] px-3 py-1 rounded-full bg-primary/20 text-primary font-bold">
                      App Store of VS Code
                    </span>
                  </div>
                  <p className="text-[26px] opacity-90 leading-relaxed mb-6">
                    A marketplace of community tools that supercharge your development workflow and productivity.
                  </p>
                  <div className="flex flex-col gap-4 text-[22px]">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white text-[24px]">Live Server</div>
                        <p className="opacity-70 text-[20px]">Launches a local development server with live reload for HTML files.</p>
                      </div>
                      <span className="text-[18px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">Essential</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white text-[24px]">Auto Rename Tag</div>
                        <p className="opacity-70 text-[20px]">Automatically renames the matching closing HTML tag when editing.</p>
                      </div>
                      <span className="text-[18px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">Recommended</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white text-[24px]">Prettier</div>
                        <p className="opacity-70 text-[20px]">Enforces clean, consistent formatting and automatic indentation.</p>
                      </div>
                      <span className="text-[18px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">Recommended</span>
                    </div>
                  </div>
                </div>
              </Card>
            )}
            {s === 3 && (
              <Card className="!p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[34px] font-bold text-primary">Manage & Settings (Ctrl+,)</span>
                    <span className="text-[20px] px-3 py-1 rounded-full bg-white/10 text-white/70 font-semibold">
                      Customization
                    </span>
                  </div>
                  <p className="text-[26px] opacity-90 leading-relaxed mb-6">
                    Tailor your development environment to your comfort with colors, fonts, and keyboard shortcuts.
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-[22px]">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">🎨 Color Themes</div>
                      <p className="opacity-70 text-[20px]">Dark Modern, Monokai, or Solarized (<span className="slide-mono">Ctrl+K Ctrl+T</span>).</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">🔤 Font Size & Zoom</div>
                      <p className="opacity-70 text-[20px]">Adjust editor text size for clear reading (<span className="slide-mono">Ctrl + / -</span>).</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">📁 File Icon Themes</div>
                      <p className="opacity-70 text-[20px]">Visual badges next to .html, .css, and image files.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <div className="font-bold text-white mb-1">↩ Word Wrap</div>
                      <p className="opacity-70 text-[20px]">Wrap long lines inside the editor window (<span className="slide-mono">Alt+Z</span>).</p>
                    </div>
                  </div>
                </div>
              </Card>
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
          lead={s === 0 ? "From the first day, keep your code well-structured in dedicated folders." : undefined}
        >
          {s === 0 ? "Organise your files" : "Open a folder in VS Code: four ways"}
        </Title>
        <div key={s} className="fade-in">
          {s === 0 ? (
            <Row>
              <div className="flex flex-col gap-4 text-[32px]">
                {[
                  ["track", "A main root folder for your track (e.g. Web Development)"],
                  ["course name", "Inside it, a folder for HTML course materials"],
                  ["day 01", "Inside it, a dedicated folder for each lecture day"],
                  ["demo", "Your active workspace where we write code"],
                ].map(([name, text], i) => (
                  <div
                    key={name}
                    className="flex items-center gap-4"
                    style={{ paddingLeft: i * 48 }}
                  >
                    <span className="slide-mono font-bold text-primary px-3 py-1 rounded-lg bg-primary/10 border border-primary/20">
                      {name}/
                    </span>
                    <span className="text-[26px] opacity-80">{text}</span>
                  </div>
                ))}
              </div>
              <Card className="!p-8 flex flex-col justify-center gap-4">
                <div className="text-[30px] font-bold text-white">Why folder organization matters:</div>
                <ul className="space-y-3 text-[24px] opacity-80">
                  <li className="flex items-center gap-3">
                    <span className="text-primary font-bold">✓</span> Keeps all HTML files, CSS, and images relative to each other
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary font-bold">✓</span> Prevents broken links and missing asset paths
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-primary font-bold">✓</span> Professional developer discipline from Day 1
                  </li>
                </ul>
              </Card>
            </Row>
          ) : (
            <Row>
              <div className="flex flex-col gap-6">
                <Steps
                  active={s === 1 ? [0, 1] : [2, 3]}
                  items={[
                    {
                      title: "1 · Context Menu (Right-Click)",
                      text: "Right-click your folder in Windows Explorer and choose 'Open with Code'.",
                    },
                    {
                      title: "2 · Terminal Command (code .)",
                      text: (
                        <>
                          Open terminal/cmd in that folder and run{" "}
                          <span className="slide-mono font-bold text-primary">code .</span>
                        </>
                      ),
                    },
                    {
                      title: "3 · Top Menu (File → Open Folder)",
                      text: (
                        <>
                          From inside VS Code, press{" "}
                          <span className="slide-mono font-bold text-primary">Ctrl+K Ctrl+O</span> and select your folder.
                        </>
                      ),
                    },
                    {
                      title: "4 · Drag and Drop",
                      text: "Drag your project folder directly from your desktop or file manager into VS Code.",
                    },
                  ]}
                />
              </div>

              <div className="flex flex-col gap-6">
                {s === 1 ? (
                  <Card className="!p-8 flex flex-col justify-center gap-6 h-full">
                    <div className="text-[30px] font-bold text-primary">External Launch Methods</div>
                    <div className="space-y-4 text-[24px]">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="font-bold text-white mb-1">🖱️ Right-Click Context Menu</div>
                        <p className="opacity-80 text-[22px]">The quickest daily method — requires the installer checkbox we enabled.</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="font-bold text-white mb-1">⌨️ Command Line: code .</div>
                        <p className="opacity-80 text-[22px]">The dot (.) tells VS Code to open the current directory as your workspace.</p>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="!p-8 flex flex-col justify-center gap-6 h-full">
                    <div className="text-[30px] font-bold text-primary">Internal Launch Methods</div>
                    <div className="space-y-4 text-[24px]">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="font-bold text-white mb-1">📂 File → Open Folder...</div>
                        <p className="opacity-80 text-[22px]">Standard dialog to pick your folder (<span className="slide-mono font-bold">Ctrl+O</span> opens a single file; <span className="slide-mono font-bold">Ctrl+K Ctrl+O</span> opens a whole folder).</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="font-bold text-white mb-1">🖐️ Drag & Drop</div>
                        <p className="opacity-80 text-[22px]">Simply drop the folder onto the empty VS Code window to open it immediately.</p>
                      </div>
                    </div>
                  </Card>
                )}
              </div>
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
          lead="Every file on your computer has an extension (.pdf, .png, .txt). Web pages always end with .html."
        >
          Create your first file
        </Title>
        <Row>
          <div className="flex flex-col gap-8">
            <Steps
              active={[0, 1]}
              items={[
                {
                  title: "Method 1 · Right-Click in Explorer",
                  text: "Right-click anywhere inside the Explorer sidebar and select 'New File'.",
                },
                {
                  title: "Method 2 · New File Icon",
                  text: "Hover over your folder header in Explorer and click the 'New File' icon (+).",
                },
              ]}
            />
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-[24px] font-bold text-primary mb-2">Target File Name:</div>
              <Code size={34} lines={["first-page.html"]} />
            </div>
          </div>
          <Card className="!p-8 flex flex-col justify-between">
            <div>
              <div className="text-[30px] font-bold text-primary mb-4">
                Important Rules for File Naming
              </div>
              <ul className="space-y-4 text-[24px] opacity-85">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <div>
                    <strong className="text-white">Always lowercase:</strong> Use <span className="slide-mono">index.html</span>, never <span className="slide-mono text-red-400">Index.html</span>.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <div>
                    <strong className="text-white">No spaces:</strong> Separate words with hyphens (e.g. <span className="slide-mono">about-us.html</span>).
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold">•</span>
                  <div>
                    <strong className="text-white">Exact extension:</strong> Make sure it ends in <span className="slide-mono font-bold text-primary">.html</span> (not <span className="slide-mono text-red-400">.html.txt</span>).
                  </div>
                </li>
              </ul>
            </div>
            <Callout className="mt-6 !text-[24px]">
              By web convention, the primary homepage of any website is named <strong>index.html</strong>.
            </Callout>
          </Card>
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
          <h1 className="slide-title text-[130px] font-black text-white tracking-tight mb-6">
            Thank You!
          </h1>
          <p className="text-[52px] font-medium text-white/80 tracking-wide">
            Questions?
          </p>
        </div>
      </Slide>
    ),
  },
];
