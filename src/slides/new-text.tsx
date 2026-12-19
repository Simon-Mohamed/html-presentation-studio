import { Callout, Card, Code, Slide, Split, Title } from "./parts";
import { Pair, Result } from "./new-parts";
import type { SlideDef } from "./slides";

/*
 * New slides for the teaching-flow plan, group E (HTML text). Plan ids: N-14 … N-22.
 * Content comes only from the instructor's handwritten notes (pages 7–9) and the demo file
 * `index.html`: the code samples below are the demo's own code.
 */

const M2 = "02 · HTML text";

export const NEW_TEXT: SlideDef[] = [
  /* N-14 — SEO and heading rules (notes p7–8) */
  {
    id: "seo-and-heading-rules",
    title: "SEO and heading rules",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={700}
          aside={
            <div>
              <Title
                kicker="Why headings matter"
                size="md"
                lead={
                  <>
                    <b>SEO</b> = Search Engine Optimization.
                  </>
                }
              >
                SEO and headings
              </Title>
              <Callout className="mt-10">
                There are many other things that improve SEO. Search for them.
              </Callout>
            </div>
          }
        >
          <div className="flex flex-col gap-8">
            <Card className="!p-9">
              <div className="slide-kicker text-primary">1 · The rules</div>
              <p className="mt-3 text-[32px] leading-[1.3]">
                A search engine has rules. If the code of your website follows them, your website
                shows up better in the search results.
              </p>
            </Card>
            <Card className="!p-9">
              <div className="slide-kicker text-primary">2 · The rank</div>
              <p className="mt-3 text-[32px] leading-[1.3]">
                Search results list some websites in the top 10, then others. The more rules you
                follow, the higher your rank.
              </p>
            </Card>
            <Card className="!p-9">
              <div className="slide-kicker text-primary">3 · One of the rules</div>
              <p className="mt-3 text-[32px] leading-[1.3]">
                Use the heading tags correctly: <b>h1</b> for the main title, then <b>h2</b>,{" "}
                <b>h3</b>, and so on.
              </p>
            </Card>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-16 — whitespace and pre (notes p8, demo paragraphs and pre) */
  {
    id: "whitespace-and-pre",
    title: "Whitespace and pre",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="Paragraphs"
          size="md"
          lead={
            s === 0
              ? "A browser squeezes extra spaces and new lines into single spaces."
              : "To show text exactly as you typed it, use pre."
          }
        >
          {s === 0 ? "Spaces in a paragraph" : "The pre tag"}
        </Title>
        <div key={s} className="fade-in mt-8">
          <Pair
            left={
              <Code
                size={30}
                lines={[
                  s === 0 ? "<p>" : "<pre>",
                  "Name:  Sara",
                  "City:  Cairo",
                  "Track: Web",
                  s === 0 ? "</p>" : "</pre>",
                ]}
              />
            }
            right={
              s === 0 ? (
                <Result>Name: Sara City: Cairo Track: Web</Result>
              ) : (
                <Card className="!p-8">
                  <div className="slide-kicker mb-4 !text-[20px] text-primary">In the browser</div>
                  <pre className="slide-mono m-0 whitespace-pre text-[34px] leading-[1.5]">
                    {"Name:  Sara\nCity:  Cairo\nTrack: Web"}
                  </pre>
                </Card>
              )
            }
          />
          <Callout className="mt-8">
            {s === 0
              ? "Three lines became one line: the spaces and the line breaks were ignored."
              : "pre keeps the spaces and the line breaks. It is most used to show code."}
          </Callout>
        </div>
      </Slide>
    ),
  },
  /* N-17 — entities (notes p8, demo `&nbsp;`) */
  {
    id: "entities",
    title: "Entities",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={620}
          aside={
            <Title
              kicker="Special characters"
              size="md"
              lead="Some characters have a special meaning in HTML, or cannot be typed. An entity writes them safely."
            >
              Entities
            </Title>
          }
        >
          <div className="flex flex-col gap-8">
            <Code
              size={30}
              lines={[
                "<p>5 &lt; 10 and 10 &gt; 5</p>",
                "<p>Fish &nbsp;&nbsp;&nbsp; Chips</p>",
                "<p>&copy; 2026 ITI Menoufia</p>",
              ]}
            />
            <Result>
              <div>5 &lt; 10 and 10 &gt; 5</div>
              <div>Fish &nbsp;&nbsp;&nbsp; Chips</div>
              <div>&copy; 2026 ITI Menoufia</div>
            </Result>
            <div className="grid grid-cols-4 gap-4">
              {[
                ["&lt;", "the < sign"],
                ["&gt;", "the > sign"],
                ["&nbsp;", "an extra space"],
                ["&copy;", "the © symbol"],
              ].map(([code, text]) => (
                <Card key={code} className="!p-5">
                  <div className="slide-mono text-[30px] font-bold text-primary">{code}</div>
                  <div className="mt-1 text-[24px] opacity-80">{text}</div>
                </Card>
              ))}
            </div>
            <p className="text-[26px] opacity-75">
              Every entity starts with <b>&amp;</b> and ends with <b>;</b>
            </p>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-18 — b/strong, i/em (notes p9, demo formatting) */
  {
    id: "bold-and-italic",
    title: "Making text stand out",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="Formatting elements"
          size="md"
          lead="b and i only change how text looks. strong and em also say that the text matters."
        >
          Making text stand out
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_1fr] items-start gap-10">
          <Code
            size={24}
            lines={[
              "<p><b>Ingredients:</b> rice, water, salt</p>",
              "<p><strong>Warning:</strong> the pan is hot!</p>",
              "<p>My favourite book is <i>Matilda</i>.</p>",
              "<p>You <em>must</em> save the file first.</p>",
            ]}
          />
          <Card className="!p-8">
            <div className="slide-kicker mb-4 !text-[20px] text-primary">In the browser</div>
            <div className="flex flex-col gap-3 text-[34px] leading-[1.35]">
              <p className="m-0">
                <b>Ingredients:</b> rice, water, salt
              </p>
              <p className="m-0">
                <strong>Warning:</strong> the pan is hot!
              </p>
              <p className="m-0">
                My favourite book is <i>Matilda</i>.
              </p>
              <p className="m-0">
                You <em>must</em> save the file first.
              </p>
            </div>
          </Card>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-8">
          <Card className="!p-7">
            <div className="slide-mono text-[34px] font-bold text-primary">b · i</div>
            <p className="mt-2 text-[28px] leading-[1.3] opacity-85">
              Look: bold for a label, italic for a title.
            </p>
          </Card>
          <Card className="!p-7">
            <div className="slide-mono text-[34px] font-bold text-primary">strong · em</div>
            <p className="mt-2 text-[28px] leading-[1.3] opacity-85">
              Meaning: important text, and a word you stress when you read it.
            </p>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* N-19 — mark, u/ins, s/del (notes p9, demo formatting) */
  {
    id: "mark-underline-and-strike",
    title: "Marking text",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="Formatting elements"
          size="md"
          lead="Show what to look at, what changed and what is no longer true."
        >
          Marking text
        </Title>
        <div className="mt-8 grid grid-cols-3 gap-8">
          <Card className="!p-8">
            <div className="slide-kicker text-primary">Highlight</div>
            <p className="mt-5 text-[38px] leading-[1.3]">
              Learn <mark>HTML</mark> today
            </p>
            <div className="mt-5">
              <Code size={22} lines={["Learn <mark>HTML</mark> today"]} />
            </div>
            <p className="mt-4 text-[26px] opacity-80">mark highlights the important part.</p>
          </Card>
          <Card className="!p-8">
            <div className="slide-kicker text-primary">What changed</div>
            <p className="mt-5 text-[38px] leading-[1.3]">
              Price: <del>$20</del> <ins>$15</ins>
            </p>
            <div className="mt-5">
              <Code size={22} lines={["Price:", "<del>$20</del>", "<ins>$15</ins>"]} />
            </div>
            <p className="mt-4 text-[26px] opacity-80">del is removed text, ins is added text.</p>
          </Card>
          <Card className="!p-8">
            <div className="slide-kicker text-primary">Style only</div>
            <p className="mt-5 text-[38px] leading-[1.3]">
              <u>Cairo</u> · <s>Monday</s> Tuesday
            </p>
            <div className="mt-5">
              <Code size={22} lines={["<u>Cairo</u>", "<s>Monday</s> Tuesday"]} />
            </div>
            <p className="mt-4 text-[26px] opacity-80">
              u underlines. s crosses out text that is no longer correct.
            </p>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* N-20 — list attributes (notes p9 side notes, demo `type`) */
  {
    id: "list-attributes",
    title: "List attributes",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Lists" size="md">
          List attributes
        </Title>
        <div className="mt-6 grid grid-cols-2 gap-8">
          <Card className="!p-7">
            <div className="slide-kicker text-primary">type · ordered list (ol)</div>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[28px]">
              {[
                ['type="a"', "a. b. c."],
                ['type="A"', "A. B. C."],
                ['type="i"', "i. ii. iii."],
                ['type="I"', "I. II. III."],
              ].map(([attr, marks]) => (
                <div key={attr} className="flex items-center justify-between gap-3">
                  <span className="slide-mono text-[24px] opacity-70">{attr}</span>
                  <span className="font-semibold">{marks}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="!p-7">
            <div className="slide-kicker text-primary">type · unordered list (ul)</div>
            <div className="mt-4 flex flex-col gap-3 text-[28px]">
              {[
                ['type="circle"', "○ ○ ○"],
                ['type="square"', "■ ■ ■"],
              ].map(([attr, marks]) => (
                <div key={attr} className="flex items-center justify-between gap-3">
                  <span className="slide-mono text-[24px] opacity-70">{attr}</span>
                  <span className="font-semibold">{marks}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="!p-7">
            <div className="slide-kicker text-primary">start</div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="slide-mono text-[26px]">{'<ol start="5">'}</span>
              <span className="text-[28px] font-semibold">5. 6. 7.</span>
            </div>
          </Card>
          <Card className="!p-7">
            <div className="slide-kicker text-primary">reversed</div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="slide-mono text-[26px]">{"<ol reversed>"}</span>
              <span className="text-[28px] font-semibold">3. 2. 1.</span>
            </div>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* N-21 — Emmet for lists (notes p9 side note) */
  {
    id: "emmet-lists",
    title: "Emmet for lists",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={700}
          aside={
            <Title
              kicker="Work faster"
              size="md"
              lead="One abbreviation writes a whole list: a ul with three li."
            >
              Emmet for lists
            </Title>
          }
        >
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-6">
              <Code size={46} lines={["ul>li*3"]} />
              <span className="slide-mono text-[44px] font-bold text-primary">+</span>
              <span className="keycap">Tab</span>
            </div>
            <span className="text-[64px] text-primary">↓</span>
            <Code
              size={40}
              guides
              lines={["<ul>", "  <li></li>", "  <li></li>", "  <li></li>", "</ul>"]}
            />
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-22 — description list (notes p9, demo dl) */
  {
    id: "description-list",
    title: "Description list",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Split
          asideWidth={620}
          aside={
            <div>
              <Title
                kicker="Lists"
                size="md"
                lead="A list of terms, each with its description. Think of a glossary."
              >
                Description list
              </Title>
              <Callout className="mt-10">
                dt is the term. dd is its description. dl is not used very often.
              </Callout>
            </div>
          }
        >
          <div className="grid grid-cols-[1fr_1fr] items-start gap-8">
            <Code
              size={25}
              guides
              lines={[
                "<dl>",
                "  <dt>HTML</dt>",
                "  <dd>The structure of a page</dd>",
                "  <dt>CSS</dt>",
                "  <dd>The look of a page</dd>",
                "  <dt>JavaScript</dt>",
                "  <dd>The behaviour of a page</dd>",
                "</dl>",
              ]}
            />
            <Result>
              <div className="font-bold">HTML</div>
              <div className="pl-10 text-[30px]">The structure of a page</div>
              <div className="mt-3 font-bold">CSS</div>
              <div className="pl-10 text-[30px]">The look of a page</div>
              <div className="mt-3 font-bold">JavaScript</div>
              <div className="pl-10 text-[30px]">The behaviour of a page</div>
            </Result>
          </div>
        </Split>
      </Slide>
    ),
  },
];
