import type { ReactNode } from "react";
import { Anatomy, Callout, Card, Code, Notes, Slide, Split, Title } from "./parts";
import { M1 } from "./module-01";
import type { SlideDef } from "./slides";

/*
 * New slides for the teaching-flow plan, groups B (attributes), C (Emmet) and D (head tags).
 * Content comes only from the instructor's handwritten notes (pages 5–7) and the demo files
 * (`demo.txt`, `index.html`). Plan ids: N-06 … N-13.
 */

/** A browser tab with the page title, drawn with plain shapes (no screenshot). */
function TabMock({ title }: { title: string }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <i />
        <i />
        <i />
        <span
          className="rounded-t-[14px] bg-white px-6 py-1 text-[26px] font-semibold text-ink"
          style={{ minWidth: 360 }}
        >
          {title}
        </span>
      </div>
      <div className="flex h-[210px] items-center justify-center text-[28px] opacity-60">
        The tab shows the title; the page content is below.
      </div>
    </div>
  );
}

function HeadRow({ name, text }: { name: string; text: ReactNode }) {
  return (
    <Card className="!p-7">
      <div className="slide-mono text-[34px] font-bold text-primary">{name}</div>
      <div className="mt-2 text-[28px] leading-[1.3] opacity-80">{text}</div>
    </Card>
  );
}

export const NEW_STRUCTURE: SlideDef[] = [
  /* N-06 — what is an attribute (notes p5) */
  {
    id: "what-is-an-attribute",
    title: "What is an attribute?",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={700}
          aside={
            <div>
              <Title
                kicker="Attributes"
                size="md"
                lead="An attribute is extra information you give to an element."
              >
                What is an attribute?
              </Title>
              <Callout className="mt-10">
                An img tag has no content. Which picture should it show? An attribute tells it.
              </Callout>
            </div>
          }
        >
          <div className="flex flex-col gap-10">
            <Code size={44} hl={[0]} lines={['<img src="images/dolphin.jpg">']} />
            <Notes
              compact
              items={[
                { n: 1, title: "id", text: "to tell one element apart from the others" },
                { n: 2, title: "style", text: "to change how the element looks" },
                { n: 3, title: "src", text: "to tell the element where to get its picture from" },
              ]}
            />
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-07 — global vs element attributes, and how to write them (notes p5) */
  {
    id: "global-and-element-attributes",
    title: "Global and element attributes",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="Attributes" size="md">
          {s === 0 ? "Two kinds of attributes" : "How to write an attribute"}
        </Title>
        {s === 0 ? (
          <div key="kinds" className="fade-in mt-12 grid grid-cols-2 gap-12">
            <Card className="!py-16">
              <div className="slide-kicker text-primary">Global attributes</div>
              <div className="slide-mono mt-5 text-[44px] font-bold">id · class · style</div>
              <p className="mt-6 text-[30px] leading-[1.3] opacity-80">Work with any element.</p>
            </Card>
            <Card className="!py-16">
              <div className="slide-kicker text-primary">Element attributes</div>
              <div className="slide-mono mt-5 text-[44px] font-bold">src · href · alt</div>
              <p className="mt-6 text-[30px] leading-[1.3] opacity-80">
                Belong to certain elements only.
              </p>
            </Card>
          </div>
        ) : (
          <div key="syntax" className="fade-in mt-6">
            <Anatomy
              size={96}
              parts={[
                { text: "src", label: "Name" },
                { text: "=", label: "Equals" },
                { text: '"images/dolphin.jpg"', label: "Value (in quotes)" },
              ]}
            />
            <div className="mt-10 grid grid-cols-2 gap-10">
              <Callout className="!text-[30px]">
                Write the value inside double quotes (" ") or single quotes (' ').
              </Callout>
              <Callout className="!text-[30px]">
                Side note: a simple value can drop its quotes, if it has no space, quote, &lt;, &gt;
                or = inside.
              </Callout>
            </div>
          </div>
        )}
      </Slide>
    ),
  },
  /* N-08 — Emmet: the ! abbreviation (notes p6, demo.txt) */
  {
    id: "emmet-boilerplate",
    title: "Emmet: the ! shortcut",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={760}
          aside={
            <div>
              <Title
                kicker="Work faster"
                size="md"
                lead="Do we have to type the structure of every page by hand? No."
              >
                Emmet: the ! shortcut
              </Title>
              <Callout className="mt-10">
                VS Code has a tool called Emmet: short abbreviations that expand into code. We will
                meet more of them as we go.
              </Callout>
            </div>
          }
        >
          <div className="flex flex-col items-center gap-10">
            <div className="flex items-center gap-8">
              <span className="slide-kicker !text-[26px] opacity-70">Type</span>
              <span className="keycap !text-[64px]">!</span>
              <span className="slide-mono text-[44px] font-bold text-primary">+</span>
              <span className="keycap">Tab</span>
            </div>
            <span className="text-[70px] text-primary">↓</span>
            <Card className="!px-12 !py-8 text-center">
              <div className="text-[34px] font-semibold">The whole page structure</div>
              <div className="mt-2 text-[26px] opacity-70">Shown on the next slide</div>
            </Card>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-09 — title (notes p7, demo head) */
  {
    id: "the-title-tag",
    title: "The title tag",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={820}
          gap={60}
          aside={
            <div>
              <Title
                kicker="Head tags"
                size="md"
                lead="The title is the text that appears on the browser tab."
              >
                The title tag
              </Title>
              <div className="mt-8">
                <Code
                  size={34}
                  hl={[1]}
                  lines={["<head>", "  <title>My first webpage</title>", "</head>"]}
                />
              </div>
              <Callout className="mt-8 !text-[28px]">
                To run the page, double-click the file.
              </Callout>
            </div>
          }
        >
          <TabMock title="My first webpage" />
        </Split>
      </Slide>
    ),
  },
  /* N-10 — style, link, script (notes p7, demo head) */
  {
    id: "style-link-and-script",
    title: "style, link and script",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={620}
          gap={60}
          aside={
            <Title kicker="Head tags" size="md" lead="Three more tags that live in the head.">
              style, link and script
            </Title>
          }
        >
          <div className="flex flex-col gap-8">
            <Code
              size={32}
              lines={[
                "<style>",
                "  /* CSS code */",
                "</style>",
                '<link rel="stylesheet" href="style.css">',
                "<script></script>",
              ]}
            />
            <Notes
              compact
              items={[
                { n: 1, title: "style", text: "CSS code written inside the page" },
                { n: 2, title: "link", text: "connects another file, here a stylesheet" },
                { n: 3, title: "script", text: "where JavaScript code goes" },
              ]}
            />
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-11 — meta: description, author, keywords (notes p7, demo head) */
  {
    id: "meta-description-author-keywords",
    title: "meta: description, author and keywords",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title
          kicker="Head tags"
          size="md"
          lead="meta tags describe the page to the browser. They are not displayed."
        >
          meta: description, author, keywords
        </Title>
        <div className="mt-8">
          <Code
            size={30}
            lines={[
              '<meta name="description" content="My first web page">',
              '<meta name="author" content="j. k. rowling">',
              '<meta name="keywords" content="sport , football , ...">',
            ]}
          />
        </div>
        <div className="mt-8 grid grid-cols-3 gap-8">
          <HeadRow name="description" text="what the page is about" />
          <HeadRow name="author" text="who wrote the page" />
          <HeadRow name="keywords" text="words related to the page" />
        </div>
        <p className="mt-6 text-[26px] opacity-60">Reference for meta names: w3schools, MDN.</p>
      </Slide>
    ),
  },
  /* N-12 — meta charset (notes p7, demo head) */
  {
    id: "meta-charset",
    title: "meta: charset",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={700}
          aside={
            <Title
              kicker="Head tags"
              size="md"
              lead="charset tells the browser which character encoding the page uses."
            >
              meta: charset
            </Title>
          }
        >
          <div className="flex flex-col gap-10">
            <div>
              <div className="slide-kicker mb-3 text-primary">Use this one</div>
              <Code size={40} hl={[0]} lines={['<meta charset="utf-8">']} />
              <p className="mt-4 text-[30px] opacity-80">
                utf-8 is the universal encoding. It supports every language.
              </p>
            </div>
            <div className="opacity-70">
              <div className="slide-kicker mb-3">Not this one</div>
              <Code size={40} dim={[0]} lines={['<meta charset="iso-8859-1">']} />
              <p className="mt-4 text-[30px]">ISO-8859-1 does not support Arabic.</p>
            </div>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-13 — meta refresh and redirect (notes p7, demo head comments) */
  {
    id: "meta-refresh-and-redirect",
    title: "meta: refresh and redirect",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M1}>
        <Split
          asideWidth={720}
          aside={
            <Title
              kicker="Head tags"
              size="md"
              lead={
                s === 0
                  ? "refresh reloads the page after the number of seconds in content."
                  : "Add a url to content and the page sends the visitor to another address."
              }
            >
              {s === 0 ? "meta: refresh" : "meta: redirect"}
            </Title>
          }
        >
          <div key={s} className="fade-in flex flex-col gap-8">
            {s === 0 ? (
              <>
                <Code size={36} hl={[0]} lines={['<meta http-equiv="refresh" content="3">']} />
                <Callout>The page reloads after 3 seconds.</Callout>
              </>
            ) : (
              <>
                <Code
                  size={32}
                  hl={[0]}
                  lines={[
                    '<meta http-equiv="refresh"',
                    '  content="5; url=http://www.google.com">',
                  ]}
                />
                <Callout>After 5 seconds the browser goes to the url.</Callout>
              </>
            )}
          </div>
        </Split>
      </Slide>
    ),
  },
];
