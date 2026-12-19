import type { ReactNode } from "react";
import {
  AtSign,
  Boxes,
  Code2,
  File,
  Globe,
  Image as ImageIcon,
  Link2,
  Sigma,
  Type,
} from "lucide-react";
import { Browser, Callout, Code, Mark, Notes, Slide, Split, Title, Zoom } from "./parts";
import { Anatomy } from "./parts";
import { FlowArrow, ModuleOpener, PathBar, TopicDivider, Tree } from "./visuals";
import type { SlideDef } from "./slides";

const M3 = "03 · Hyperlinks & attributes";
const ROOT = "MacintoshHD/Users/student/Desktop/Quill";

const FILES: { rel: string; kind: "page" | "folder" }[] = [
  { rel: "index.html", kind: "page" },
  { rel: "register.html", kind: "page" },
  { rel: "images", kind: "folder" },
  { rel: "images/logo.png", kind: "page" },
  { rel: "images/icon.png", kind: "page" },
];

function NavMock({ stage }: { stage: number }) {
  const items = [
    { t: "Login", href: "login", id: "login-link" },
    { t: "Register", href: "register", id: "register-link" },
  ];
  return (
    <div className="flex items-center gap-8 rounded-full border border-border bg-white px-10 py-5 shadow-[0_24px_40px_-26px_color-mix(in_oklab,var(--primary)_50%,transparent)]">
      <span className="font-display text-[40px] font-extrabold text-primary">quill</span>
      <div className="ml-auto flex items-center gap-10">
        {items.map((i) => (
          <div key={i.t} className="flex flex-col items-center gap-1">
            <span
              className={`text-[30px] font-semibold ${stage >= 1 ? "text-primary underline decoration-[3px] underline-offset-[6px]" : "text-foreground"}`}
            >
              {i.t}
            </span>
            <span
              className="slide-mono text-[18px] font-bold text-primary transition-opacity"
              style={{ opacity: stage >= 2 ? 1 : 0 }}
            >
              #{i.id}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeminarPage({ linked }: { linked: boolean }) {
  return (
    <div className="relative w-[760px] bg-white" style={{ height: 600 }}>
      <div className="px-12 pt-10">
        <div className="mp-nav !mb-6 !gap-6 !text-[20px]">
          <b className="!text-[28px]">quill</b>
          <span>Login</span>
          <em>Register</em>
        </div>
        <div className="text-center">
          <h1 className="mp-h1 !text-[38px]">Mindful living for the digital world</h1>
          <div className="mt-5 flex justify-center">
            <Mark label="a href" side="right">
              <span className="mp-btn !text-[22px]">Book now</span>
            </Mark>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-12 top-[230px] flex flex-col gap-4">
        {[90, 70, 80].map((w, i) => (
          <span
            key={i}
            className="block h-[14px] rounded-full bg-muted"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
      <div className="absolute inset-x-12 top-[420px]">
        <Mark label="id" side="right">
          <h2 className="mp-h2 !text-[34px] !text-left">Scheduled seminars.</h2>
        </Mark>
        <div className="mt-6 flex flex-col gap-3">
          {[85, 60].map((w, i) => (
            <span
              key={i}
              className="block h-[12px] rounded-full bg-muted"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
      {linked && (
        <svg
          className="pointer-events-none absolute inset-0"
          width="760"
          height="600"
          viewBox="0 0 760 600"
          fill="none"
        >
          <path
            d="M 470 168 C 700 190, 735 360, 560 428"
            stroke="var(--primary)"
            strokeWidth="6"
            strokeDasharray="14 12"
            strokeLinecap="round"
            style={{ animation: "dash 1.2s linear infinite" }}
          />
          <path
            d="M 548 412 L 566 430 L 542 436"
            stroke="var(--primary)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export const PART2_LINKS: SlideDef[] = [
  /* P2-6 — Hyperlinks divider (ink) */
  {
    id: "hyperlinks",
    title: "Hyperlinks",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="File paths, hyperlinks & attributes"
        title="Hyperlinks"
        items={[
          "The anchor tag",
          "External and internal links",
          "Links in a navigation list",
          "The id attribute",
        ]}
        icon={<Link2 />}
      />
    ),
  },
  /* P2-7..9 — the anchor tag */
  {
    id: "the-anchor-tag",
    title: "The anchor tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M3}>
        {s < 2 ? (
          <div className="flex h-full flex-col">
            <Title
              kicker="Syntax"
              size="md"
              lead={
                s === 0
                  ? "The anchor tag turns text into a link to somewhere else."
                  : "The href attribute says where the link goes."
              }
            >
              The anchor tag
            </Title>
            <div className="fade-in flex flex-1 items-center" key={s}>
              {s === 0 ? (
                <Anatomy
                  size={118}
                  parts={[
                    { text: "<a>", label: "Opening tag" },
                    { text: " Link text ", label: "Clickable content", at: "below", kind: "text" },
                    { text: "</a>", label: "Closing tag" },
                  ]}
                />
              ) : (
                <Anatomy
                  size={78}
                  parts={[
                    { text: "<a", label: "Tag name", at: "below" },
                    { text: " href", label: "Attribute name" },
                    { text: "=", label: "Equals", at: "below" },
                    { text: '"register"', label: "Attribute value" },
                    { text: ">", label: "", at: "below" },
                    { text: "Get Started", label: "Link text", at: "below", kind: "text" },
                    { text: "</a>", label: "Closing tag" },
                  ]}
                />
              )}
            </div>
          </div>
        ) : (
          <Split
            asideWidth={460}
            gap={50}
            aside={
              <div>
                <Title
                  kicker="Result"
                  size="sm"
                  lead="The browser shows the link text — and the address when you hover."
                >
                  The anchor tag
                </Title>
              </div>
            }
          >
            <div className="fade-in">
              <Code
                lines={['<a href="https://www.facebook.com/quillapp">Facebook Page</a>']}
                size={27}
                className="mb-8"
              />
              <Zoom z={1.1} width={1000}>
                <Browser url="quill/index.html">
                  <div className="mp relative" style={{ minHeight: 330 }}>
                    <div className="mp-nav">
                      <b>quill</b>
                      <span>Login</span>
                      <em>Register</em>
                    </div>
                    <h1 className="mp-h1 !text-[46px]">Mindful living for the digital world</h1>
                    <div className="mt-8 flex justify-center">
                      <Mark label="Link" side="right">
                        <span className="text-[34px] font-semibold text-primary underline decoration-[3px] underline-offset-[7px]">
                          Facebook Page
                        </span>
                      </Mark>
                    </div>
                    <div className="absolute bottom-0 left-0 rounded-tr-xl border border-border bg-secondary px-4 py-1 font-mono text-[18px] text-muted-foreground">
                      https://www.facebook.com/quillapp
                    </div>
                  </div>
                </Browser>
              </Zoom>
            </div>
          </Split>
        )}
      </Slide>
    ),
  },
  /* P2-10 — external vs internal */
  {
    id: "external-and-internal-links",
    title: "External and internal links",
    steps: 1,
    render: (_s, n) => {
      const rows: { icon: ReactNode; name: string; text: string; code: string; on: boolean }[] = [
        {
          icon: <Globe className="h-[72px] w-[72px]" />,
          name: "External link",
          text: "Full web address (URL) of another site",
          code: '<a href="https://www.facebook.com/quillapp">Facebook Page</a>',
          on: false,
        },
        {
          icon: <File className="h-[72px] w-[72px]" />,
          name: "Internal link",
          text: "Path to a page in your own site",
          code: '<a href="register">Get Started</a>',
          on: true,
        },
      ];
      return (
        <Slide n={n} module={M3}>
          <Title kicker="Where does it point?" size="md">
            External and internal links
          </Title>
          <div className="rise mt-8 flex flex-col gap-7">
            {rows.map((r) => (
              <div
                key={r.name}
                className={`grid grid-cols-[360px_1fr] items-center gap-8 px-12 py-8 ${
                  r.on
                    ? "rounded-[90px_28px_28px_28px] bg-[image:var(--gradient-red)] text-white shadow-[0_40px_60px_-30px_var(--primary)]"
                    : "slide-card !rounded-[28px_90px_28px_28px]"
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className={r.on ? "text-white" : "text-primary"}>{r.icon}</span>
                  <div>
                    <div className="slide-display text-[44px] font-extrabold leading-none">
                      {r.name}
                    </div>
                    <div className="mt-2 text-[24px] leading-[1.25] opacity-80">{r.text}</div>
                  </div>
                </div>
                <Code lines={[r.code]} size={25} className="!rounded-[40px_16px_16px_16px] !py-6" />
              </div>
            ))}
          </div>
        </Slide>
      );
    },
  },
  /* P2-11..13 — links in a navigation list (ink) */
  {
    id: "links-in-a-navigation-list",
    title: "Links in a navigation list",
    steps: 3,
    render: (s, n) => {
      const li = (t: string, href: string, id: string) =>
        s === 0
          ? `  <li>${t}</li>`
          : s === 1
            ? `  <li><a href="${href}">${t}</a></li>`
            : `  <li><a href="${href}" id="${id}">${t}</a></li>`;
      const captions = [
        "A list holds the menu items.",
        "Each item becomes a link.",
        "An id gives each link its own unique name.",
      ];
      return (
        <Slide tone="ink" n={n} module={M3}>
          <Title kicker="Putting it together" size="md">
            Links in a navigation list
          </Title>
          <div className="mt-8 grid grid-cols-[1230px_1fr] items-center gap-12">
            <div>
              <Code
                lines={[
                  '<ul id="navigation">',
                  li("Login", "login", "login-link"),
                  li("Register", "register", "register-link"),
                  "</ul>",
                ]}
                size={30}
                guides
              />
              <div className="mt-8">
                <NavMock stage={s} />
              </div>
            </div>
            <div className="fade-in" key={s}>
              <Callout>{captions[s]}</Callout>
            </div>
          </div>
        </Slide>
      );
    },
  },
  /* P2-14 — the id attribute */
  {
    id: "the-id-attribute",
    title: "The id attribute",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="Attributes" size="md" lead="An id names one element so we can point to it.">
          The id attribute
        </Title>
        <div className="rise mt-8">
          <Code
            size={29}
            lines={[
              '<h1 id="main-title">Mindful living for the digital world</h1>',
              '<h2 id="how-it-works">Finally, a simple and easy to use journal app</h2>',
              '<h2 id="seminars">Scheduled seminars.</h2>',
            ]}
          />
          <div className="mt-10 grid grid-cols-3 gap-8">
            <Notes
              compact
              items={[
                { n: 1, title: "Unique", text: "One id belongs to one element on the page." },
              ]}
            />
            <Notes
              compact
              items={[
                {
                  n: 2,
                  title: "Lower case",
                  text: "Words are separated by hyphens: how-it-works.",
                },
              ]}
            />
            <Notes
              compact
              items={[
                { n: 3, title: "A target", text: 'A link can point to it with href="#seminars".' },
              ]}
            />
          </div>
        </div>
      </Slide>
    ),
  },
  /* P2-15..17 — jumping within a page */
  {
    id: "linking-to-an-id",
    title: "Linking to an id",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M3}>
        <Split
          asideWidth={820}
          gap={60}
          align="start"
          aside={
            <div>
              <Title kicker="Jump within a page" size="md">
                Linking to an id
              </Title>
              <div className="mt-8 flex flex-col gap-6">
                <div
                  className="transition-opacity duration-300"
                  style={{ opacity: s === 1 ? 0.35 : 1 }}
                >
                  <div className="slide-kicker mb-2 text-primary">1 · The link</div>
                  <Code
                    lines={['<a href="#seminars">Book now</a>']}
                    size={30}
                    hl={s === 0 || s === 2 ? [0] : []}
                  />
                </div>
                <div
                  className="transition-opacity duration-300"
                  style={{ opacity: s === 0 ? 0.35 : 1 }}
                >
                  <div className="slide-kicker mb-2 text-primary">2 · The target</div>
                  <Code
                    lines={['<h2 id="seminars">Scheduled seminars.</h2>']}
                    size={30}
                    hl={s >= 1 ? [0] : []}
                  />
                </div>
                <Callout className="!text-[30px]">
                  {s === 0
                    ? "A # followed by an id means: this page, that element."
                    : s === 1
                      ? "The id marks where the link should land."
                      : "Click “Book now” and the page jumps to Scheduled seminars."}
                </Callout>
              </div>
            </div>
          }
        >
          <div className="flex justify-end">
            <Browser url="quill/index.html">
              <SeminarPage linked={s === 2} />
            </Browser>
          </div>
        </Split>
      </Slide>
    ),
  },
];

export { ModuleOpener, PathBar };
