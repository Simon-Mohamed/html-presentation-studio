import type { ReactNode } from "react";
import {
  AtSign,
  Boxes,
  Code2,
  Eye,
  FileCode,
  FileText,
  Film,
  Globe,
  Hand,
  Image as ImageIcon,
  Layers,
  Link2,
  Mic,
  Palette,
  Sigma,
  Table2,
  Type,
  Zap,
} from "lucide-react";
import {
  Anatomy,
  Browser,
  Callout,
  Code,
  DeckMock,
  Mark,
  Notes,
  Slide,
  Split,
  Tag,
  Title,
  Zoom,
} from "./parts";
import { FileSheet, FlowArrow, ModuleOpener, TagGrid, TopicDivider } from "./visuals";
import type { SlideDef } from "./slides";

export const M1 = "01 · Introduction to HTML";

export const DOC = [
  "<!DOCTYPE html>",
  "<html>",
  "  <head>",
  "    <title>My first page</title>",
  "  </head>",
  "  <body>",
  "    <p>Hello, world</p>",
  "  </body>",
  "</html>",
];

function Landscape() {
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-[250px] w-[360px] rounded-2xl"
      role="img"
      aria-label="Illustration of a sunrise over hills"
    >
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffd9c7" />
          <stop offset="1" stopColor="#fff3e8" />
        </linearGradient>
      </defs>
      <rect width="320" height="220" fill="url(#sky)" />
      <circle cx="232" cy="78" r="38" fill="#e8553d" />
      <path d="M0 170 L80 100 L150 160 L220 110 L320 180 V220 H0Z" fill="#b3342c" opacity="0.85" />
      <path d="M0 190 L90 140 L170 190 L260 150 L320 195 V220 H0Z" fill="#7d1d1b" />
    </svg>
  );
}

const ico = "h-[48px] w-[48px]";

export const MODULE_01: SlideDef[] = [
   /* 1 — title (red) — Tech Canvas Keynote */
  {
    id: "html-presentation-slides",
    title: "HTML — presentation slides",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="red" n={n} module="Information Technology Institute · Menoufia">
        <div className="tc-cover">
          {/* Left Column: Hero & Lecturer Identity */}
          <div className="tc-cover-left">
            <div className="tc-badge">
              <span className="tc-badge-dot" />
              <span>Web Development Track · Core Foundations</span>
            </div>

            <h1 className="tc-hero-title">
              <span className="tc-bracket">&lt;</span>HTML<span className="tc-bracket">/&gt;</span>
            </h1>

            <p className="tc-hero-lead">
              Building the Semantic Web · From First Tag to Live Interface
            </p>

            <div className="tc-divider" />

            <div className="tc-presenter">
              <span className="tc-presenter-label">Prepared &amp; Delivered by</span>
              <strong className="tc-presenter-name">Simon Mohamed</strong>
              <div className="tc-presenter-org">
                <span>ITI Intake Cohort</span>
                <span className="tc-sep">•</span>
                <span>Live Lecture &amp; Code Labs</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Tech Canvas (IDE + Live Browser Split-Pane) */}
          <div className="tc-canvas-wrapper" aria-hidden="true">
            <div className="tc-mockup-frame">
              {/* Window Header */}
              <div className="tc-mockup-header">
                <div className="tc-traffic-lights">
                  <span className="tc-tl tc-tl-red" />
                  <span className="tc-tl tc-tl-yellow" />
                  <span className="tc-tl tc-tl-green" />
                </div>
                <div className="tc-tab-pill">
                  <span className="tc-tab-icon">&lt;&gt;</span>
                  <span className="tc-tab-title">index.html</span>
                </div>
                <div className="tc-url-pill">
                  <span className="tc-url-signal" />
                  <span>localhost:3000</span>
                </div>
              </div>

              {/* Split Body: Code Editor | Live Browser */}
              <div className="tc-split-body">
                {/* Editor Pane */}
                <div className="tc-editor-pane">
                  <div className="tc-pane-kicker">CODE EDITOR · VS CODE</div>
                  <pre className="tc-code-block">
                    <code>
                      <span className="tc-ln">1</span><span className="tc-tok-meta">&lt;!DOCTYPE html&gt;</span>{`\n`}
                      <span className="tc-ln">2</span><span className="tc-tok-tag">&lt;html</span> <span className="tc-tok-attr">lang</span>=<span className="tc-tok-str">"en"</span><span className="tc-tok-tag">&gt;</span>{`\n`}
                      <span className="tc-ln">3</span>  <span className="tc-tok-tag">&lt;head&gt;</span>{`\n`}
                      <span className="tc-ln">4</span>    <span className="tc-tok-tag">&lt;title&gt;</span>Web App<span className="tc-tok-tag">&lt;/title&gt;</span>{`\n`}
                      <span className="tc-ln">5</span>  <span className="tc-tok-tag">&lt;/head&gt;</span>{`\n`}
                      <span className="tc-ln">6</span>  <span className="tc-tok-tag">&lt;body&gt;</span>{`\n`}
                      <span className="tc-ln">7</span>    <span className="tc-tok-tag">&lt;h1&gt;</span>Hello World!<span className="tc-tok-tag">&lt;/h1&gt;</span>{`\n`}
                      <span className="tc-ln">8</span>    <span className="tc-tok-tag">&lt;p&gt;</span>First Page<span className="tc-tok-tag">&lt;/p&gt;</span>{`\n`}
                      <span className="tc-ln">9</span>    <span className="tc-tok-tag">&lt;button&gt;</span>Explore &rarr;<span className="tc-tok-tag">&lt;/button&gt;</span><span className="tc-cursor" />{`\n`}
                      <span className="tc-ln">10</span> <span className="tc-tok-tag">&lt;/body&gt;</span>{`\n`}
                      <span className="tc-ln">11</span><span className="tc-tok-tag">&lt;/html&gt;</span>
                    </code>
                  </pre>
                </div>

                {/* Connecting Flow Beam */}
                <div className="tc-flow-indicator">
                  <span className="tc-flow-arrow">&rarr;</span>
                </div>

                {/* Live Preview Pane */}
                <div className="tc-preview-pane">
                  <div className="tc-pane-kicker">LIVE PREVIEW · BROWSER</div>
                  <div className="tc-rendered-card">
                    <div className="tc-rendered-badge">LIVE DEMO</div>
                    <div className="tc-rendered-h1">Hello World!</div>
                    <div className="tc-rendered-p">First interactive web page rendered in real time.</div>
                    <div className="tc-rendered-btn">Explore &rarr;</div>
                    <div className="tc-rendered-meta">
                      <span className="tc-pulse-dot" /> Live Server Active
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* 2 — course map: Tech Canvas Metro Roadmap */
  {
    id: "course-map",
    title: "Course roadmap",
    steps: 1,
    render: (_s, n) => {
      const topics: { icon: ReactNode; name: string; tag: string }[] = [
        { icon: <Code2 />, name: "Introduction to HTML", tag: "Syntax Core" },
        { icon: <FileCode />, name: "Head Tags", tag: "SEO & Meta" },
        { icon: <Type />, name: "HTML Text", tag: "Hierarchy" },
        { icon: <ImageIcon />, name: "Images", tag: "Visuals" },
        { icon: <Link2 />, name: "Hyperlinks & Attributes", tag: "Navigation" },
        { icon: <Boxes />, name: "Containers", tag: "Layout Grid" },
        { icon: <Table2 />, name: "Tables", tag: "Data Grids" },
        { icon: <AtSign />, name: "Forms", tag: "Interactive Apps" },
      ];

      const renderStation = (
        topic: (typeof topics)[number],
        index: number
      ) => {
        const number = index + 1;
        const isStart = number === 1;
        const isEnd = number === topics.length;
        const phase = number <= 4 ? "Line 1 · Core Syntax" : "Line 2 · Architecture";

        return (
          <div
            className={`tc-metro-station ${isStart ? "is-start" : ""} ${isEnd ? "is-end" : ""}`}
            key={topic.name}
          >
            <div className="tc-station-header">
              <span className="tc-station-num">{String(number).padStart(2, "0")}</span>
              <span className="tc-station-phase">{phase}</span>
              <span className="tc-station-tag">{topic.tag}</span>
            </div>

            <div className="tc-station-body">
              <span className="tc-station-icon">{topic.icon}</span>
              <div className="tc-station-title">{topic.name}</div>
            </div>

            <div className="tc-station-track-node">
              <span className="tc-track-ring" />
              <span className="tc-track-dot" />
            </div>
          </div>
        );
      };

      return (
        <Slide n={n} module="Course roadmap">
          <div className="tc-roadmap-container">
            {/* Header Banner */}
            <div className="tc-roadmap-header">
              <div>
                <div className="tc-roadmap-kicker">
                  <span className="tc-kicker-bar" />
                  <span>THE LEARNING JOURNEY · METRO TRANSIT MAP</span>
                </div>
                <h2 className="tc-roadmap-title">Course roadmap</h2>
                <p className="tc-roadmap-lead">
                  Eight stops from your first tag to a working interactive web application.
                </p>
              </div>

              <div className="tc-milestone-pill">
                <span className="tc-pill-label">COMPLETE JOURNEY</span>
                <strong className="tc-pill-value">08</strong>
                <span className="tc-pill-sub">STATIONS</span>
              </div>
            </div>

            {/* Metro Circuit Grid */}
            <div className="tc-metro-circuit">
              <div className="tc-circuit-line tc-circuit-line-1" />
              <div className="tc-circuit-line tc-circuit-line-2" />

              <div className="tc-metro-row tc-metro-row-top">
                {topics.slice(0, 4).map((topic, index) => renderStation(topic, index))}
              </div>

              <div className="tc-metro-row tc-metro-row-bottom">
                {topics.slice(4).map((topic, index) => renderStation(topic, index + 4))}
              </div>
            </div>
          </div>
        </Slide>
      );
    },
  },


  /* 3–4 — module opener (red) */
  {
    id: "introduction-to-html",
    title: "Introduction to HTML",
    steps: 2,
    render: (s, n) => (
      <ModuleOpener
        n={n}
        num="01"
        kicker="Module 01"
        title="Introduction to HTML"
        items={s >= 1 ? ["What is HTML", "HTML tags & elements"] : undefined}
      />
    ),
  },
  /* 5–6 — What is HTML? (ink, key concept) */
  {
    id: "what-is-html",
    title: "What is HTML?",
    steps: 2,
    render: (s, n) => {
      const groups: { letters: string[]; name: string; text: string; tags: string[] }[] = [
        {
          letters: ["H", "T"],
          name: "HyperText",
          text: "Linking between webpages",
          tags: ["Internal", "External"],
        },
        {
          letters: ["M", "L"],
          name: "Markup Language",
          text: "A special syntax",
          tags: ["Tags written in < >"],
        },
      ];
      return (
        <Slide tone="ink" n={n} module={M1}>
          <Title kicker="Definition" size="md">
            What is HTML?
          </Title>
          <div className="mt-10 grid grid-cols-2 gap-x-[90px]">
            {groups.map((g) => (
              <div key={g.name} className="flex flex-col items-center">
                <div className="fade-in flex gap-6">
                  {g.letters.map((l) => (
                    <span
                      key={l}
                      className="grid h-[230px] w-[330px] place-items-center rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] font-mono text-[170px] font-bold leading-none text-white shadow-[0_40px_60px_-30px_var(--primary)]"
                    >
                      {l}
                    </span>
                  ))}
                </div>
                <div
                  className="mt-6 w-[684px] rounded-b-[28px] border-x-[5px] border-b-[5px] border-primary transition-all duration-500"
                  style={{ height: s >= 1 ? 34 : 0, opacity: s >= 1 ? 1 : 0 }}
                />
                <div
                  className="mt-5 w-[684px] text-center transition-opacity duration-500"
                  style={{ opacity: s >= 1 ? 1 : 0 }}
                >
                  <div className="slide-display text-[56px] font-extrabold leading-none">
                    {g.name}
                  </div>
                  <div className="slide-body mt-3 opacity-75">{g.text}</div>
                  <div className="mt-5 flex justify-center gap-4">
                    {g.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Slide>
      );
    },
  },
  /* 8 — foundation (ink): a stack, HTML at the base */
  {
    id: "the-foundation-of-a-webpage",
    title: "The foundation of a webpage",
    steps: 1,
    render: (_s, n) => {
      const layers: { icon: ReactNode; name: string; text: string; w: number; main: boolean }[] = [
        {
          icon: <Zap className="h-[52px] w-[52px]" />,
          name: "JavaScript",
          text: "Behaviour and interaction",
          w: 820,
          main: false,
        },
        {
          icon: <Palette className="h-[52px] w-[52px]" />,
          name: "CSS",
          text: "Colours, fonts and layout",
          w: 1000,
          main: false,
        },
        {
          icon: <Layers className="h-[52px] w-[52px]" />,
          name: "HTML",
          text: "Structure and content",
          w: 1180,
          main: true,
        },
      ];
      return (
        <Slide n={n} module={M1}>
          <Split
            asideWidth={470}
            gap={60}
            aside={
              <Title
                kicker="The big picture"
                size="md"
                lead="HTML is needed on every webpage in order to display content."
              >
                HTML is the foundation of a webpage
              </Title>
            }
          >
            <div className="rise flex h-full flex-col items-center justify-center gap-5">
              {layers.map((l) => (
                <div
                  key={l.name}
                  className={`flex items-center gap-7 px-10 ${
                    l.main
                      ? "h-[150px] rounded-[70px_24px_24px_24px] bg-[image:var(--gradient-red)] text-white"
                      : "h-[120px] rounded-[56px_20px_20px_20px] border-2 border-border bg-white"
                  }`}
                  style={{ width: l.w, maxWidth: "100%" }}
                >
                  <span className={l.main ? "text-white" : "text-primary"}>{l.icon}</span>
                  <span className="slide-display text-[60px] font-extrabold leading-none">
                    {l.name}
                  </span>
                  <span className="slide-body-lg ml-auto !text-[30px] opacity-80">{l.text}</span>
                </div>
              ))}
              <div className="slide-kicker mt-2 !text-[24px] opacity-60">
                Each layer is built on top of HTML
              </div>
            </div>
          </Split>
        </Slide>
      );
    },
  },
  /* 9–11 — HTML tags */
  {
    id: "html-tags",
    title: "What are HTML tags?",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <div className="rise relative flex h-full items-center">
          <div className="relative z-10 max-w-[1150px]">
            <div className="slide-kicker !text-[28px] text-primary">HTML tags</div>
            <h2 className="slide-title-lg mt-6 !text-[150px] !leading-[1]">What Are HTML Tags?</h2>
            <div className="title-bar !w-[170px]" />
            <p className="slide-body-lg mt-10 max-w-[1000px] opacity-80">
              A browser only sees text. How does it know what is a heading, a paragraph or a
              picture?
            </p>
          </div>
          <div className="slide-mono absolute right-[20px] top-1/2 -translate-y-1/2 text-[440px] font-bold leading-none text-primary/15">
            ?
          </div>
        </div>
      </Slide>
    ),
  },
  /* 12 — list of tags */
  {
    id: "list-of-html-tags",
    title: "List of HTML tags",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="There are a lot of tags!" size="md">
          A sample of HTML tags
        </Title>
        <div className="fade-in mt-9">
          <TagGrid />
        </div>
        <Callout className="mt-9 !text-[30px]">
          Only a handful of them are commonly used — the highlighted ones.
        </Callout>
      </Slide>
    ),
  },
  /* 13 — HTML files (ink divider) */
  {
    id: "html-files",
    title: "HTML files",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Introduction to HTML"
        title="HTML files"
        items={["Different types of files", "How to save HTML files"]}
        icon={<FileCode />}
      />
    ),
  },
  /* 14 — file types: document sheets */
  {
    id: "file-types",
    title: "File types",
    steps: 1,
    render: (_s, n) => {
      const kinds: [ReactNode, string, string[]][] = [
        [<ImageIcon key="a" className="h-[72px] w-[72px]" />, "Images", [".jpg", ".png"]],
        [<Mic key="b" className="h-[72px] w-[72px]" />, "Audio", [".mp3", ".wav"]],
        [<Film key="c" className="h-[72px] w-[72px]" />, "Video", [".mp4", ".mov"]],
        [
          <FileText key="d" className="h-[72px] w-[72px]" />,
          "Documents",
          [".pdf", ".txt", ".html"],
        ],
      ];
      return (
        <Slide n={n} module={M1}>
          <Title
            kicker="Files"
            size="md"
            lead="All digital assets have a file type that tells us how the data is structured, encoded and stored."
          >
            File types
          </Title>
          <div className="rise mt-10 grid grid-cols-4 gap-8">
            {kinds.map(([icon, name, ext]) => {
              const on = name === "Documents";
              return (
                <FileSheet key={name} on={on}>
                  <span className={on ? "text-white" : "text-primary"}>{icon}</span>
                  <div className="slide-display text-[46px] font-extrabold leading-none">
                    {name}
                  </div>
                  <div className="mt-1 flex flex-col gap-3">
                    {ext.map((e) => (
                      <span
                        key={e}
                        className={`rounded-xl px-6 py-1 font-mono text-[34px] font-bold ${
                          e === ".html"
                            ? "bg-white text-primary-deep shadow-[0_10px_20px_-10px_rgba(0,0,0,.4)]"
                            : on
                              ? "bg-white/20"
                              : "bg-muted"
                        }`}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                  <span className={`slide-kicker mt-auto !text-[20px] ${on ? "" : "invisible"}`}>
                    HTML file extension
                  </span>
                </FileSheet>
              );
            })}
          </div>
        </Slide>
      );
    },
  },
  /* 16 — saving HTML files (red, impact) */
  {
    id: "saving-html-files",
    title: "Saving HTML files",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="red" n={n} module={M1}>
        <div className="flex h-full flex-col justify-center">
          <Title
            kicker="Naming rules"
            lead="HTML files are saved in lower case, and file names with several words are separated by hyphens."
          >
            Saving HTML files
          </Title>
          <div className="fade-in mt-12">
            <Anatomy
              size={156}
              parts={[
                { text: "first", label: "Lower case" },
                { text: "-", label: "Hyphen", at: "below" },
                { text: "page", label: "Lower case" },
                { text: ".html", label: "HTML file extension", at: "below" },
              ]}
            />
          </div>
        </div>
      </Slide>
    ),
  },
  /* 17–18 — boilerplate: contract analogy, then the incomplete page */
  {
    id: "html-document-structure-boilerplate",
    title: "HTML document structure — boilerplate",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={560}
          aside={
            <Title
              kicker="Document structure"
              size="sm"
              lead="Every HTML document requires “boilerplate” code."
            >
              HTML document structure
            </Title>
          }
        >
          <div className="fade-in">
            {s === 0 ? (
              <div>
                <div className="rounded-[10px] border border-border bg-white p-12 shadow-[0_40px_70px_-34px_color-mix(in_oklab,var(--primary)_40%,transparent)]">
                  <div className="slide-display text-[42px] font-extrabold">
                    Clause 11 — Governing law
                  </div>
                  <p className="mt-4 text-[32px] leading-[1.45] text-muted-foreground">
                    This agreement shall be governed by the laws of Egypt.
                  </p>
                  <div className="mt-8 h-[10px] w-full rounded bg-muted" />
                  <div className="mt-4 h-[10px] w-[70%] rounded bg-muted" />
                </div>
                <Callout className="mt-10">
                  Like a contract, a page starts from standard text that every document needs.
                </Callout>
              </div>
            ) : (
              <div>
                <div className="relative mt-10">
                  <Code lines={["<p>Hello, world</p>"]} size={46} file="first-page.html" />
                </div>
                <Callout className="mt-10">Incomplete — and could cause rendering issues.</Callout>
              </div>
            )}
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 19–20 — the template */
  {
    id: "html-document-structure-template",
    title: "HTML document structure — template",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={600}
          aside={
            <div>
              <Title
                kicker="Document structure"
                size="sm"
                lead="Every HTML document requires “boilerplate” code."
              >
                HTML document structure
              </Title>
              <Callout className="mt-10 !text-[30px]">
                {s === 0
                  ? "An HTML template, or boilerplate, provides the basic structure and essential elements needed for a webpage."
                  : "Let’s take it one piece at a time — starting with the first line."}
              </Callout>
            </div>
          }
        >
          <Code lines={DOC} dim={s === 1 ? [1, 2, 3, 4, 5, 6, 7, 8] : []} size={40} />
        </Split>
      </Slide>
    ),
  },
  /* 21–22 — DOCTYPE */
  {
    id: "doctype",
    title: "DOCTYPE",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={560}
          aside={
            <Title
              kicker="Line one"
              size="md"
              lead={
                s === 0
                  ? "It flags to the browser that this is an HTML5 file."
                  : "Like the different versions of PowerPoint files."
              }
            >
              DOCTYPE
            </Title>
          }
        >
          <div className="fade-in">
            {s === 0 ? (
              <div>
                <Code lines={["<!DOCTYPE html>"]} tags={{ 0: "HTML5" }} size={52} />
                <Callout className="mt-8">Not an HTML element — it is an instruction.</Callout>
                <div className="mt-10">
                  <div className="slide-kicker kicker-muted mb-3">Older version</div>
                  <div className="rounded-[24px] border-[3px] border-dashed border-border bg-white p-6 font-mono text-[24px] leading-[1.5] text-muted-foreground">
                    {
                      '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">'
                    }
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-6">
                <div className="flex h-[420px] flex-1 flex-col items-center justify-center gap-5 rounded-[28px] border-[3px] border-dashed border-border bg-white text-center">
                  <FileText className="h-[84px] w-[84px] text-muted-foreground/50" />
                  <span className="rounded-xl bg-muted px-7 py-2 font-mono text-[50px] font-bold text-muted-foreground">
                    .ppt
                  </span>
                  <div className="slide-body text-muted-foreground">Older version</div>
                </div>
                <FlowArrow />
                <div className="flex h-[420px] flex-1 flex-col items-center justify-center gap-5 rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] px-8 text-center text-white shadow-[0_40px_60px_-30px_var(--primary)]">
                  <FileText className="h-[84px] w-[84px]" />
                  <span className="rounded-xl bg-white px-7 py-2 font-mono text-[50px] font-bold text-primary-deep">
                    .pptx
                  </span>
                  <div className="slide-body">More recent version, with additional features</div>
                </div>
              </div>
            )}
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 23–25 — the html tag */
  {
    id: "the-html-tag",
    title: "The html tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={560}
          aside={
            <div>
              <Title
                kicker="Line two"
                size="sm"
                lead={
                  s === 2
                    ? "Equivalent to PowerPoint itself, where we make the slides and save information about it."
                    : undefined
                }
              >
                The &lt;html&gt; tag
              </Title>
              {s === 1 && (
                <Callout className="mt-10 !text-[30px]">
                  The root HTML element, which wraps all other elements.
                </Callout>
              )}
            </div>
          }
        >
          <div className="fade-in">
            {s < 2 ? (
              <Code lines={DOC} dim={[2, 3, 4, 5, 6, 7]} hl={s === 1 ? [1, 8] : []} size={40} />
            ) : (
              <DeckMock mode="empty" />
            )}
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 26–28 — the head tag */
  {
    id: "the-head-tag",
    title: "The head tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={560}
          aside={
            <div>
              <Title
                kicker="Inside html"
                size="sm"
                lead={
                  s === 2
                    ? "Equivalent to the properties of the presentation, which are not visible on the slides."
                    : undefined
                }
              >
                The &lt;head&gt; tag
              </Title>
              {s === 1 && (
                <Callout className="mt-10 !text-[30px]">
                  Contains key information about the document that does not appear on the webpage.
                </Callout>
              )}
            </div>
          }
        >
          <div className="fade-in">
            {s < 2 ? (
              <Code lines={DOC} dim={[5, 6, 7]} hl={s === 1 ? [2, 3, 4] : []} size={40} />
            ) : (
              <DeckMock mode="props" />
            )}
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 29–31 — the body tag */
  {
    id: "the-body-tag",
    title: "The body tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={560}
          aside={
            <div>
              <Title
                kicker="Inside html"
                size="sm"
                lead={s === 2 ? "Equivalent to the content of a presentation." : undefined}
              >
                The &lt;body&gt; tag
              </Title>
              {s === 1 && (
                <Callout className="mt-10 !text-[30px]">
                  Contains all the visible content on a webpage.
                </Callout>
              )}
            </div>
          }
        >
          <div className="fade-in">
            {s < 2 ? (
              <Code
                lines={DOC}
                dim={s === 0 ? [] : [2, 3, 4]}
                hl={s === 1 ? [5, 6, 7] : []}
                size={40}
              />
            ) : (
              <DeckMock mode="content" />
            )}
          </div>
        </Split>
      </Slide>
    ),
  },
  /* 32 — boilerplate shortcut (ink) */
  {
    id: "boilerplate-shortcut",
    title: "Boilerplate shortcut",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M1}>
        <Title kicker="Work faster" size="md">
          Boilerplate shortcut
        </Title>
        <div className="rise mt-10 grid grid-cols-[1120px_1fr] items-start gap-12">
          <Code
            size={23}
            lines={[
              "<!DOCTYPE html>",
              '<html lang="en">',
              "  <head>",
              '    <meta charset="UTF-8">',
              '    <meta name="viewport" content="width=device-width, initial-scale=1">',
              "    <title>My first page</title>",
              "  </head>",
              "  <body>",
              "    <p>Hello, world</p>",
              "  </body>",
              "</html>",
            ]}
            tags={{ 1: "1", 2: "4", 3: "2", 4: "3" }}
          />
          <Notes
            compact
            items={[
              {
                n: 1,
                title: "lang",
                text: "The primary language of the document — en, es, fr, ja…",
              },
              {
                n: 2,
                title: "charset",
                text: "How computers store numbers, letters, symbols and special characters.",
              },
              {
                n: 3,
                title: "viewport",
                text: "Makes content display correctly across devices, especially mobile.",
              },
              { n: 4, title: "head", text: "Provides important information to browsers." },
            ]}
          />
        </div>
      </Slide>
    ),
  },
  /* 33 — nesting & indenting (ink divider) */
  {
    id: "nesting-and-indenting",
    title: "Nesting & indenting",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Introduction to HTML"
        title="Nesting & indenting"
        items={["Nesting", "Indenting"]}
        icon={<Hand />}
      />
    ),
  },
  /* 34 — nesting */
  {
    id: "nesting",
    title: "Nesting",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={540}
          aside={
            <div>
              <Title kicker="Parents and children" size="md">
                Nesting
              </Title>
              <Callout className="mt-10">
                HTML elements are placed inside one another, creating a hierarchical structure.
              </Callout>
            </div>
          }
        >
          <Code
            lines={DOC}
            tags={{ 1: "parent", 2: "child · parent", 3: "child", 5: "child · parent", 6: "child" }}
            size={36}
          />
        </Split>
      </Slide>
    ),
  },
  /* 35 — nesting dolls (ink) */
  {
    id: "nesting-dolls",
    title: "Nesting — dolls",
    steps: 1,
    render: (_s, n) => {
      const layers: [string, number, string][] = [
        ["html", 1060, "oklch(0.3 0.1 25)"],
        ["body", 880, "oklch(0.4 0.14 25)"],
        ["section", 700, "oklch(0.5 0.18 25)"],
        ["p", 520, "oklch(0.6 0.2 25)"],
      ];
      return (
        <Slide tone="ink" n={n} module={M1}>
          <Split
            asideWidth={500}
            aside={
              <Title kicker="Think of it this way" size="md">
                Elements fit inside elements
              </Title>
            }
          >
            <div className="fade-in flex justify-end">
              {layers.reduceRight<ReactNode>(
                (inner, [name, w, bg]) => (
                  <div
                    className="rounded-[44px] p-7 text-left shadow-[0_30px_50px_-30px_rgba(0,0,0,.7)]"
                    style={{
                      width: w,
                      background: bg,
                      boxShadow: "inset 0 0 0 2px rgb(255 255 255 / 14%)",
                    }}
                  >
                    <div className="mb-3 font-mono text-[30px] font-bold text-white/85">{`<${name}>`}</div>
                    {inner}
                  </div>
                ),
                <div className="rounded-[28px] bg-white p-6 text-center font-mono text-[36px] font-bold text-primary-deep">
                  {"<em>Hello</em>"}
                </div>,
              )}
            </div>
          </Split>
        </Slide>
      );
    },
  },
  /* 36–37 — indenting: before / after */
  {
    id: "indenting",
    title: "Indenting",
    steps: 2,
    render: (s, n) => {
      const flat = DOC.map((l) => l.trimStart());
      return (
        <Slide n={n} module={M1}>
          <Title kicker="Readable code" size="md">
            Indenting
          </Title>
          {s === 0 ? (
            <div className="fade-in mt-8 grid grid-cols-[900px_1fr] items-center gap-14">
              <Code lines={flat} size={34} />
              <Callout>Very difficult to read and to see which HTML elements are nested.</Callout>
            </div>
          ) : (
            <div className="fade-in mt-6">
              <div className="grid grid-cols-2 gap-12">
                <div>
                  <div className="mb-3">
                    <Tag>Without indentation</Tag>
                  </div>
                  <Code lines={flat} size={28} className="!py-6" />
                </div>
                <div>
                  <div className="mb-3">
                    <Tag solid>With indentation</Tag>
                  </div>
                  <Code lines={DOC} size={28} guides className="!py-6" />
                </div>
              </div>
              <Callout className="mt-6 !text-[30px]">
                Indentation visually organises code, so you can quickly identify the hierarchy of
                elements.
              </Callout>
            </div>
          )}
        </Slide>
      );
    },
  },
];
