import type { ReactNode } from "react";
import formcarryImage from "@/assets/formcarry.png";
import { Anatomy, Callout, Card, Code, Slide, Split, Title } from "./parts";
import { Tree, type TreeRow } from "./visuals";
import { M1 } from "./module-01";
import { Facts } from "./new-parts";
import type { SlideDef } from "./slides";

/*
 * New slides added in the revision-3 pass (instructor's revision list):
 * FormCarry, the two tag types, the merged tag anatomy, the formatting-elements introduction,
 * "lists beyond displaying items", the file-path sequence and the closing slide.
 */

const M2 = "02 · HTML text";
const M4 = "04 · Self-closing tags & images";

const PROJECT: TreeRow[] = [
  { name: "my-site", kind: "folder", depth: 0 },
  { name: "index.html", kind: "file", depth: 1 },
  { name: "about.html", kind: "file", depth: 1 },
  { name: "images", kind: "folder", depth: 1 },
  { name: "dolphin.jpg", kind: "file", depth: 2 },
  { name: "logo.png", kind: "file", depth: 2 },
  { name: "pages", kind: "folder", depth: 1 },
  { name: "contact.html", kind: "file", depth: 2 },
];

const marked = (...names: string[]): TreeRow[] =>
  PROJECT.map((r) => (names.includes(r.name) ? { ...r, mark: true } : r));

export const NEW_REVISION: SlideDef[] = [
  /* The FormCarry page (image supplied by the instructor: src/assets/formcarry.png) */
  {
    id: "formcarry",
    title: "FormCarry",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module="FormCarry">
        <div className="rise grid h-full grid-cols-[1fr_480px] items-center gap-20">
          <div>
            <div className="slide-kicker !text-[28px] text-primary">A real web page</div>
            <h2 className="slide-title-lg mt-6 !text-[180px] !leading-[1]">FormCarry</h2>
            <div className="title-bar !w-[170px]" />
            <p className="slide-body-lg mt-10 opacity-75">formcarry.com</p>
          </div>
          <div className="h-full overflow-hidden rounded-[40px_16px_16px_16px] border-2 border-border bg-white">
            <img
              src={formcarryImage}
              alt="The formcarry.com home page: heading, two feature sections and a footer"
              className="h-full w-full object-contain object-top"
            />
          </div>
        </div>
      </Slide>
    ),
  },
  /* The two types of tags (notes p. 5, demo.txt) */
  {
    id: "types-of-html-tags",
    title: "Types of HTML tags",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title kicker="HTML tags" size="md" lead="There are two types of tags.">
          Types of HTML tags
        </Title>
        <div className="mt-10 grid grid-cols-2 gap-12">
          <Card className="!p-9">
            <div className="slide-kicker text-primary">1 · Opening and closing tags</div>
            <div className="mt-5">
              <Code
                size={30}
                hl={[2]}
                lines={["<tagname>content</tagname>", "", "<p>Hello, ITI</p>"]}
              />
            </div>
            <Facts
              rows={[
                ["Content inside", "Yes"],
                ["Closing tag", "Yes: </p>"],
              ]}
            />
          </Card>
          <Card className="!p-9">
            <div className="slide-kicker text-primary">2 · Self-closing tags</div>
            <div className="mt-5">
              <Code size={30} hl={[3]} lines={["<tagname>", "<tagname />", "", "<br>"]} />
            </div>
            <Facts
              rows={[
                ["Content inside", "No"],
                ["Closing tag", "No (the slash is optional)"],
              ]}
            />
          </Card>
        </div>
      </Slide>
    ),
  },
  /* Merged: the former builds 2 and 3 of "HTML tags" (anatomy of a tag, and the element) */
  {
    id: "html-element-anatomy",
    title: "Anatomy of an HTML element",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <Title
          kicker="Anatomy"
          size="md"
          lead="A tag wraps content and gives instructions to the browser."
        >
          Anatomy of an HTML element
        </Title>
        <div className="mx-auto mt-6 w-fit">
          <Anatomy
            size={92}
            parts={[
              { text: "<", label: "Left angle bracket", at: "below" },
              { text: "p", label: "Tag name" },
              { text: ">", label: "Right angle bracket", at: "below" },
              { text: " Hello ", label: "Content", kind: "text" },
              { text: "<", label: "Left angle bracket", at: "below" },
              { text: "/", label: "Forward slash" },
              { text: "p", label: "Tag name" },
              { text: ">", label: "Right angle bracket", at: "below" },
            ]}
          />
          <div className="mt-4 h-[36px] w-full rounded-b-[28px] border-x-[6px] border-b-[6px] border-primary" />
          <div className="slide-kicker mt-3 text-center !text-[30px] text-primary">Element</div>
        </div>
        <Callout className="mt-6">Opening tag + content + closing tag = one HTML element.</Callout>
      </Slide>
    ),
  },
  /* Introduction to text-formatting elements */
  {
    id: "formatting-elements-intro",
    title: "HTML formatting elements",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="HTML text"
          size="md"
          lead="Formatting elements change how a piece of text looks, and what it means."
        >
          HTML FORMATTING ELEMENTS
        </Title>
        <Card className="mt-8 !px-12 !py-8">
          <p className="text-[46px] leading-[1.5]">
            This text is <b>bold</b>, <i>italic</i>, <mark>highlighted</mark>, <u>underlined</u>,{" "}
            <s>crossed out</s> and <ins>inserted</ins>. Water is H<sub>2</sub>O and 2<sup>2</sup> =
            4.
          </p>
        </Card>
        <div className="mt-8 grid grid-cols-3 gap-8">
          {[
            ["Emphasis", ["b", "strong", "i", "em"]],
            ["Marking changes", ["mark", "u", "ins", "s", "del"]],
            ["Small raised and lowered text", ["sub", "sup"]],
          ].map(([name, tags]) => (
            <Card key={name as string} className="!p-7">
              <div className="slide-kicker text-primary">{name as string}</div>
              <div className="mt-4 flex flex-wrap gap-3">
                {(tags as string[]).map((t) => (
                  <span key={t} className="pill is-solid slide-mono !text-[30px]">{`<${t}>`}</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Slide>
    ),
  },
  /* Lists are also used to structure content */
  {
    id: "lists-beyond-displaying-items",
    title: "Lists beyond displaying items",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M2}>
        <Title
          kicker="Lists"
          size="md"
          lead="HTML lists are not limited to visible lists of items. They can also structure content."
        >
          Lists beyond displaying items
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_1fr] items-start gap-10">
          <Code
            size={27}
            guides
            lines={[
              "<ul>",
              '  <li><a href="index.html">Home</a></li>',
              '  <li><a href="about.html">About</a></li>',
              '  <li><a href="contact.html">Contact</a></li>',
              "</ul>",
            ]}
          />
          <div className="flex flex-col gap-6">
            <Card className="!p-7">
              <div className="slide-kicker !text-[20px] text-primary">A navigation menu</div>
              <div className="mt-4 flex gap-4">
                {["Home", "About", "Contact"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border-2 border-primary px-7 py-2 text-[30px] font-semibold text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Card>
            <p className="text-[30px] leading-[1.3] opacity-85">
              A menu is a group of related links, so it is a list. With CSS the bullets disappear
              and the items sit in a row.
            </p>
          </div>
        </div>
        <Callout className="mt-8 !text-[28px]">
          Use a list when the items belong together as a group. Not every repeated piece of content
          needs a list.
        </Callout>
      </Slide>
    ),
  },
  /* File paths 1: remote paths */
  {
    id: "remote-paths",
    title: "Remote paths",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Split
          asideWidth={520}
          aside={
            <Title
              kicker="File paths"
              size="md"
              lead="A remote path points to a resource hosted on another server or website."
            >
              Remote paths
            </Title>
          }
        >
          <div className="flex flex-col gap-8">
            <Code
              size={25}
              hl={[0]}
              lines={['<img src="https://img.com/dolphin.jpg" alt="blue dolphin">']}
            />
            <Anatomy
              size={50}
              parts={[
                { text: "https://", label: "Protocol" },
                { text: "img.com", label: "Website (server)" },
                { text: "/dolphin.jpg", label: "File on that server" },
              ]}
            />
            <Callout className="!text-[28px]">
              The browser downloads the image from the other server, so the page needs an internet
              connection.
            </Callout>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* File paths 2: local paths */
  {
    id: "local-paths",
    title: "Local paths",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Split
          asideWidth={640}
          aside={
            <Title
              kicker="File paths"
              size="md"
              lead="A local path points to a file inside your own project."
            >
              Local paths
            </Title>
          }
        >
          <div className="flex flex-col gap-8">
            <Tree dense rows={marked("index.html", "dolphin.jpg").slice(0, 5)} />
            <Code
              size={30}
              hl={[0]}
              lines={['<img src="images/dolphin.jpg" alt="blue dolphin">']}
            />
            <Callout className="!text-[28px]">
              The browser looks for the file in your project, starting from the page that contains
              the tag.
            </Callout>
          </div>
        </Split>
      </Slide>
    ),
  },
  /* File paths 3: relative vs absolute */
  {
    id: "relative-vs-absolute-paths",
    title: "Relative vs absolute paths",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="File paths" size="md" lead="Two ways to write the location of a file.">
          Relative vs absolute paths
        </Title>
        <div className="mt-8 grid grid-cols-2 gap-10">
          <Card className="!p-9">
            <div className="slide-kicker text-primary">Relative path</div>
            <p className="mt-3 text-[30px] leading-[1.3]">
              Starts from the folder of the current file.
            </p>
            <div className="mt-5">
              <Code
                size={24}
                lines={["images/dolphin.jpg", "../images/dolphin.jpg", "about.html"]}
              />
            </div>
            <p className="mt-5 text-[28px] leading-[1.3] opacity-85">
              <b>Use it</b> for files inside your own project. It keeps working when the project
              moves to another folder or computer.
            </p>
          </Card>
          <Card className="!p-9">
            <div className="slide-kicker text-primary">Absolute path</div>
            <p className="mt-3 text-[30px] leading-[1.3]">
              Gives the full location, starting from the top.
            </p>
            <div className="mt-5">
              <Code
                size={22}
                lines={[
                  "C:/Users/student/Desktop/my-site/images/dolphin.jpg",
                  "https://img.com/dolphin.jpg",
                ]}
              />
            </div>
            <p className="mt-5 text-[28px] leading-[1.3] opacity-85">
              <b>Use it</b> for a file on another website. A full path on your computer breaks as
              soon as the page is opened on another computer.
            </p>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* File paths 4: how a relative path is resolved, with a project structure */
  {
    id: "how-relative-paths-resolve",
    title: "How relative paths are resolved",
    steps: 3,
    render: (s, n) => {
      const cases: { from: string; to: string; path: string; code: string; note: ReactNode }[] = [
        {
          from: "index.html",
          to: "dolphin.jpg",
          path: "images/dolphin.jpg",
          code: '<img src="images/dolphin.jpg">',
          note: "Go into the images folder.",
        },
        {
          from: "contact.html",
          to: "logo.png",
          path: "../images/logo.png",
          code: '<img src="../images/logo.png">',
          note: (
            <>
              <b>../</b> means go up one folder, then into images.
            </>
          ),
        },
        {
          from: "index.html",
          to: "about.html",
          path: "about.html",
          code: '<a href="about.html">About</a>',
          note: "Same folder: just the file name.",
        },
      ];
      const c = cases[s]!;
      return (
        <Slide n={n} module={M4}>
          <Split
            asideWidth={720}
            align="start"
            aside={
              <div>
                <Title
                  kicker="File paths"
                  size="sm"
                  lead="Read the path from the file that contains it."
                >
                  How relative paths are resolved
                </Title>
                <div key={s} className="fade-in mt-8 flex flex-col gap-5">
                  <div className="grid grid-cols-[110px_1fr] gap-y-2 text-[28px]">
                    <span className="opacity-60">From</span>
                    <b>{c.from}</b>
                    <span className="opacity-60">To</span>
                    <b>{c.to}</b>
                  </div>
                  <Code size={28} hl={[0]} lines={[c.code]} />
                  <Callout className="!text-[28px]">{c.note}</Callout>
                </div>
              </div>
            }
          >
            <div key={s} className="fade-in">
              <Tree dense rows={marked(c.from, c.to)} />
            </div>
          </Split>
        </Slide>
      );
    },
  },
  /* Closing slide */
  {
    id: "thank-you",
    title: "Thank you",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module="Information Technology Institute · Menoufia">
        <div className="rise relative flex h-full items-center">
          <div className="relative z-10 max-w-[1100px]">
            <h2 className="slide-title-lg !text-[210px] !leading-[0.95] !tracking-[-0.03em]">
              THANK YOU!
            </h2>
            <div className="title-bar !w-[170px]" />
            <p className="slide-display mt-10 text-[78px] font-semibold opacity-75">Questions?</p>
          </div>
          <div className="absolute bottom-[10px] right-0 top-[10px] flex w-[420px] items-center justify-center rounded-[160px_30px_30px_30px] bg-[image:var(--gradient-red)]">
            <span className="slide-mono text-[230px] font-light leading-none text-white/90">
              &lt;/&gt;
            </span>
          </div>
        </div>
      </Slide>
    ),
  },
];
