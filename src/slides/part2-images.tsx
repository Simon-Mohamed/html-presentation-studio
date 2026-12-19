import type { ReactNode } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Anatomy, Browser, Callout, Code, Slide, Split, Title } from "./parts";
import { FlowArrow, ModuleOpener, PathBar, TopicDivider } from "./visuals";
import { PixelCurve, VectorCurve } from "./forms";
import { PictureFrame } from "./new-parts";
import type { SlideDef } from "./slides";

const M4 = "04 · Self-closing tags & images";

const VOID = [
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
];

function Dolphin({ w = 360 }: { w?: number }) {
  return (
    <svg viewBox="0 0 200 120" width={w} role="img" aria-label="blue dolphin">
      <rect width="200" height="120" rx="10" fill="oklch(0.93 0.04 235)" />
      <path
        d="M20 80 C 50 20, 120 20, 150 55 C 165 40, 178 36, 188 30 C 184 50, 176 62, 166 70 C 150 98, 70 112, 20 80 Z"
        fill="oklch(0.55 0.13 240)"
      />
      <circle cx="62" cy="52" r="4" fill="#fff" />
    </svg>
  );
}

export const PART2_IMAGES: SlideDef[] = [
  /* wrapping vs self-closing */
  {
    id: "wrapping-vs-selfclosing-tags",
    title: "Wrapping vs self-closing tags",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Two kinds of tags" size="md">
          Wrapping vs self-closing tags
        </Title>
        <div className="mt-10 grid grid-cols-2 gap-10">
          <div className="slide-card rise flex flex-col gap-6 px-12 py-10">
            <div className="slide-kicker text-primary">Wrapping tag</div>
            <Code lines={["<p>Paragraph text</p>"]} size={38} />
            <div className="text-[30px] leading-snug">
              An opening tag, content, and a closing tag.
            </div>
          </div>
          <div
            className="slide-card flex flex-col gap-6 px-12 py-10 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.15 }}
          >
            <div className="slide-kicker text-primary">Self-closing tag</div>
            <Code
              lines={['<img src="images/dolphin.jpg">', '<img src="images/dolphin.jpg" />']}
              size={25}
            />
            <div className="text-[30px] leading-snug">
              No content, so there is no closing tag. The slash is optional.
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* void list */
  {
    id: "void-elements",
    title: "Void elements",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M4}>
        <Title
          kicker="The complete list"
          size="md"
          lead="HTML has 14 elements that never wrap content."
        >
          Void elements
        </Title>
        <div className="rise mt-10 grid grid-cols-7 gap-5">
          {VOID.map((t) => (
            <div
              key={t}
              className={`slide-mono rounded-[36px_12px_12px_12px] px-4 py-8 text-center text-[38px] font-bold ${
                t === "img" || t === "input" || t === "br" || t === "hr"
                  ? "bg-[image:var(--gradient-red)] text-white"
                  : "border-2 border-white/25 text-white/85"
              }`}
            >
              {`<${t}>`}
            </div>
          ))}
        </div>
        <Callout className="mt-12">We use img and input in this part; br and hr come next.</Callout>
      </Slide>
    ),
  },
  /* hr / br */
  {
    id: "hr-and-br",
    title: "hr and br",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Two simple void tags" size="md">
          The hr and br tags
        </Title>
        <div className="rise mt-8 grid grid-cols-[1fr_1fr] gap-10">
          <div className="slide-card px-12 py-10">
            <div className="slide-kicker mb-4 text-primary">hr · horizontal rule</div>
            <Code lines={["<hr>", "<hr />"]} size={38} />
            <div className="mt-8 rounded-2xl bg-secondary px-8 py-8">
              <div className="mb-5 h-3 w-2/3 rounded-full bg-muted-foreground/30" />
              <hr className="border-t-[4px] border-foreground/70" />
              <div className="mt-5 h-3 w-1/2 rounded-full bg-muted-foreground/30" />
            </div>
          </div>
          <div className="slide-card px-12 py-10">
            <div className="slide-kicker mb-4 text-primary">br · line break</div>
            <Code lines={["<br>", "<br />"]} size={38} />
            <div className="mt-8 rounded-2xl bg-secondary px-8 py-8 text-[30px] leading-[1.6]">
              Roses are red,
              <br />
              Violets are blue
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  /* images divider */
  {
    id: "images",
    title: "Images",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Self-closing tags & images"
        title="Images"
        items={["The img tag", "Local and remote sources", "Alternative text"]}
        icon={<ImageIcon />}
      />
    ),
  },
  /* img anatomy */
  {
    id: "the-img-tag",
    title: "The img tag",
    steps: 3,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Title
          kicker="Syntax"
          size="md"
          lead={
            [
              "img is a void tag: no closing tag.",
              "src is the path to the image file.",
              "alt describes the image in words.",
            ][s]
          }
        >
          The img tag
        </Title>
        <div className="mt-10 flex items-center justify-between gap-12">
          <div className="min-w-0 flex-1">
            <Anatomy
              size={s === 0 ? 64 : s === 1 ? 50 : 40}
              parts={[
                { text: "<img", label: "Tag name", at: "below" },
                ...(s >= 1
                  ? [
                      {
                        text: ' src="images/dolphin.jpg"',
                        label: "Source path",
                        at: "below" as const,
                      },
                    ]
                  : []),
                ...(s >= 2
                  ? [
                      {
                        text: ' alt="blue dolphin"',
                        label: "Alternative text",
                        at: "below" as const,
                      },
                    ]
                  : []),
                { text: ">", label: "" },
              ]}
            />
          </div>
          <div className="fade-in shrink-0" key={s} style={{ opacity: s >= 1 ? 1 : 0.15 }}>
            <PictureFrame w={440}>
              <Dolphin w={272} />
            </PictureFrame>
          </div>
        </div>
      </Slide>
    ),
  },
  /* remote vs local */
  {
    id: "local-vs-remote-images",
    title: "Local vs remote images",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Where is the file?" size="md">
          Local vs remote images
        </Title>
        <div className="mt-10 flex flex-col gap-8">
          <div className="slide-card flex items-center gap-8 px-10 py-8">
            <span className="slide-kicker w-[210px] text-primary">Remote</span>
            <Code
              lines={['<img src="https://img.com/dolphin.jpg" alt="blue dolphin">']}
              size={30}
              className="flex-1"
            />
          </div>
          <div
            className="slide-card flex items-center gap-8 px-10 py-8 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.12 }}
          >
            <span className="slide-kicker w-[210px] text-primary">Local</span>
            <Code
              lines={['<img src="images/dolphin.jpg" alt="blue dolphin">']}
              size={30}
              className="flex-1"
            />
          </div>
          <Callout>
            {s === 0
              ? "A full URL loads an image that lives on another server."
              : "A relative path loads an image from your own project folder."}
          </Callout>
        </div>
      </Slide>
    ),
  },
  /* alt text */
  {
    id: "alternative-text",
    title: "Alternative text",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M4}>
        <Split
          asideWidth={700}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Accessibility"
                size="md"
                lead="alt text shows when the image fails to load and is read aloud by screen readers."
              >
                Why alt matters
              </Title>
            </div>
          }
        >
          <div className="flex flex-col gap-8">
            <Browser url="quill/index.html">
              <div className="flex items-center justify-center bg-white" style={{ height: 420 }}>
                {s === 0 ? (
                  <Dolphin w={460} />
                ) : (
                  <div className="flex flex-col items-center gap-4 text-muted-foreground">
                    <ImageIcon className="h-[90px] w-[90px]" />
                    <span className="text-[38px]">blue dolphin</span>
                  </div>
                )}
              </div>
            </Browser>
            <div className="slide-kicker text-primary">
              {s === 0 ? "Image loads" : "Image fails — alt text is shown"}
            </div>
          </div>
        </Split>
      </Slide>
    ),
  },
];
