import type { ReactNode } from "react";
import { Callout, Card, Code, Slide, Split, Title } from "./parts";
import type { SlideDef } from "./slides";

/*
 * New slides for the teaching-flow plan, group E (HTML text). Plan ids: N-14 … N-22.
 * Content comes only from the instructor's handwritten notes (pages 7–9) and the demo file
 * `index.html`: the code samples below are the demo's own code.
 */

const M2 = "02 · HTML text";

/** The rendered result of a snippet, in a white card with a small label. */
function Result({ label = "In the browser", children }: { label?: string; children: ReactNode }) {
  return (
    <Card className="!p-8">
      <div className="slide-kicker mb-4 !text-[20px] text-primary">{label}</div>
      <div className="text-[34px] leading-[1.4]">{children}</div>
    </Card>
  );
}

function Pair({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_1fr] items-center gap-8">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

/** One formatting element: its name, meaning, the demo code and how it looks. */
function FormatRow({
  tag,
  meaning,
  code,
  shown,
}: {
  tag: string;
  meaning: string;
  code: string;
  shown: ReactNode;
}) {
  return (
    <Card className="!px-8 !py-4">
      <div className="grid grid-cols-[170px_250px_1fr_330px] items-center gap-6">
        <span className="slide-mono text-[38px] font-bold text-primary">{tag}</span>
        <span className="text-[27px] opacity-75">{meaning}</span>
        <Code size={24} className="!py-3" lines={[code]} />
        <span className="text-[32px]">This is a {shown}</span>
      </div>
    </Card>
  );
}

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
  /* N-15 — dummy text (notes p8, demo paragraphs) */
  {
    id: "dummy-text",
    title: "Dummy text",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="Work faster"
          size="md"
          lead="While you build a page you often need sample text. Emmet writes it for you."
        >
          Dummy text
        </Title>
        <div className="mt-8 grid grid-cols-[560px_1fr] items-start gap-12">
          <div className="flex flex-col gap-5">
            {[
              ["lorem", "30 words"],
              ["lorem*2", "60 words"],
              ["lorem100", "100 words"],
            ].map(([abbr, words]) => (
              <div key={abbr} className="grid grid-cols-[1fr_auto] items-center gap-6">
                <Code size={38} lines={[abbr!]} />
                <span className="pill !text-[28px]">{words}</span>
              </div>
            ))}
            <p className="mt-2 text-[28px] leading-[1.3] opacity-75">
              Type the abbreviation, then press Tab.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <Result label="Result of lorem (start of the text)">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas nulla velit repudiandae
              repellendus dignissimos iste ea optio debitis …
            </Result>
            <Callout className="!text-[30px]">
              Another place to get dummy text: <b>Hipster Ipsum</b>.
            </Callout>
          </div>
        </div>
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
              ? "In a paragraph, extra spaces and new lines are ignored."
              : "To show text exactly as you typed it, use pre."
          }
        >
          {s === 0 ? "Spaces in a paragraph" : "The pre tag"}
        </Title>
        <div key={s} className="fade-in mt-8">
          <Pair
            left={
              <Code
                size={28}
                lines={
                  s === 0
                    ? [
                        "<p>",
                        "  const x = 5;",
                        "  const y = 3;",
                        "",
                        "  if (x > y){",
                        '    console.log("x is greater than y")',
                        "  }",
                        "</p>",
                      ]
                    : [
                        "<pre>",
                        "  const x = 5;",
                        "  const y = 3;",
                        "",
                        "  if (x > y){",
                        '    console.log("x is greater than y")',
                        "  }",
                        "</pre>",
                      ]
                }
              />
            }
            right={
              s === 0 ? (
                <Result>
                  {'const x = 5; const y = 3; if (x > y){ console.log("x is greater than y") }'}
                </Result>
              ) : (
                <Card className="!p-8">
                  <div className="slide-kicker mb-4 !text-[20px] text-primary">In the browser</div>
                  <pre className="slide-mono m-0 whitespace-pre text-[28px] leading-[1.4]">
                    {`const x = 5;\nconst y = 3;\n\nif (x > y){\n  console.log("x is greater than y")\n}`}
                  </pre>
                </Card>
              )
            }
          />
          <Callout className="mt-8">
            {s === 0
              ? "Every space and new line collapses into one line of text."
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
          asideWidth={680}
          aside={
            <Title
              kicker="Special characters"
              size="md"
              lead="Need more than one space in a paragraph? Use an entity."
            >
              Entities
            </Title>
          }
        >
          <div className="flex flex-col gap-8">
            <Code
              size={34}
              lines={["<p>This is &nbsp; &nbsp;&nbsp; a</p>", "<p>&copy; ITI Menoufia</p>"]}
            />
            <Result>
              <div>This is &nbsp; &nbsp;&nbsp; a</div>
              <div>&copy; ITI Menoufia</div>
            </Result>
            <div className="grid grid-cols-2 gap-6">
              <Card className="!p-7">
                <div className="slide-mono text-[36px] font-bold text-primary">&amp;nbsp;</div>
                <div className="mt-2 text-[28px] opacity-80">a space</div>
              </Card>
              <Card className="!p-7">
                <div className="slide-mono text-[36px] font-bold text-primary">&amp;copy;</div>
                <div className="mt-2 text-[28px] opacity-80">the © symbol</div>
              </Card>
            </div>
            <p className="text-[28px] opacity-75">
              Entities add spaces and any other special character.
            </p>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* N-18 — b/strong, i/em (notes p9, demo formatting) */
  {
    id: "bold-and-italic",
    title: "Bold and italic",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Formatting elements" size="md">
          Bold and italic
        </Title>
        <div className="mt-8 flex flex-col gap-5">
          <FormatRow
            tag="b"
            meaning="bold text"
            code="<p>This is a <b>paragraph</b></p>"
            shown={<b>paragraph</b>}
          />
          <FormatRow
            tag="strong"
            meaning="important text"
            code="<p>This is a <strong>paragraph</strong></p>"
            shown={<strong>paragraph</strong>}
          />
          <FormatRow
            tag="i"
            meaning="italic"
            code="<p>This is a <i>paragraph</i></p>"
            shown={<i>paragraph</i>}
          />
          <FormatRow
            tag="em"
            meaning="emphasized text"
            code="<p>This is a <em>paragraph</em></p>"
            shown={<em>paragraph</em>}
          />
        </div>
        <p className="mt-6 text-[26px] opacity-70">
          Each pair looks the same. The meaning is different.
        </p>
      </Slide>
    ),
  },
  /* N-19 — mark, u/ins, s/del (notes p9, demo formatting) */
  {
    id: "mark-underline-and-strike",
    title: "Highlight, underline and strike-through",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title kicker="Formatting elements" size="md">
          Highlight, underline, strike-through
        </Title>
        <div className="mt-6 flex flex-col gap-4">
          <FormatRow
            tag="mark"
            meaning="highlighted text"
            code="<p>This is a <mark>paragraph</mark></p>"
            shown={<mark>paragraph</mark>}
          />
          <FormatRow
            tag="u"
            meaning="underline"
            code="<p>This is a <u>paragraph</u></p>"
            shown={<u>paragraph</u>}
          />
          <FormatRow
            tag="ins"
            meaning="inserted text"
            code="<p>This is a <ins>paragraph</ins></p>"
            shown={<ins>paragraph</ins>}
          />
          <FormatRow
            tag="s"
            meaning="line-through"
            code="<p>This is a <s>paragraph</s></p>"
            shown={<s>paragraph</s>}
          />
          <FormatRow
            tag="del"
            meaning="deleted text"
            code="<p>This is a <del>paragraph</del></p>"
            shown={<del>paragraph</del>}
          />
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
          asideWidth={660}
          aside={
            <div>
              <Title kicker="Lists" size="md" lead="A list of terms, each with its description.">
                Description list
              </Title>
              <Callout className="mt-10">dl is not used very often.</Callout>
            </div>
          }
        >
          <div className="grid grid-cols-[1fr_1fr] items-start gap-8">
            <Code
              size={27}
              guides
              lines={[
                "<dl>",
                "  <dt>Frontend</dt>",
                "  <dd>Html</dd>",
                "  <dd>css</dd>",
                "  <dt>Backend</dt>",
                "  <dd>PHP</dd>",
                "  <dd>Python</dd>",
                "</dl>",
              ]}
            />
            <Result>
              <div className="font-bold">Frontend</div>
              <div className="pl-10">Html</div>
              <div className="pl-10">css</div>
              <div className="mt-3 font-bold">Backend</div>
              <div className="pl-10">PHP</div>
              <div className="pl-10">Python</div>
            </Result>
          </div>
        </Split>
      </Slide>
    ),
  },
];
