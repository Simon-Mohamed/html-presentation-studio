import type { ReactNode } from "react";
import { Check, FlaskConical, Table2 } from "lucide-react";
import { Anatomy, Browser, Callout, Code, Slide, Split, Title } from "./parts";
import { ModuleOpener, TopicDivider } from "./visuals";
import { C, Rg } from "./semantic";
import type { SlideDef } from "./slides";

const M7 = "07 · Scientific HTML";

const HEAD = ["Planet", "Type", "Diameter (km)", "Moons"];
const ROWS = [
  ["Mercury", "Rocky", "4,879", "0"],
  ["Venus", "Rocky", "12,104", "0"],
  ["Earth", "Rocky", "12,742", "1"],
  ["Mars", "Rocky", "6,779", "2"],
];
const GRID = "grid grid-cols-[1.1fr_.9fr_1.3fr_.7fr] gap-[6px]";

function Cell({
  c,
  on,
  children,
  span,
  style,
  tint,
}: {
  c: string;
  on: boolean;
  children?: ReactNode;
  span?: number;
  style?: React.CSSProperties;
  tint?: boolean;
}) {
  return (
    <Rg
      c={c}
      on={on}
      w={4}
      className={`px-5 py-3 text-[27px] font-semibold ${tint ? "" : "bg-secondary/60"}`}
      style={{ gridColumn: span ? `span ${span}` : undefined, ...style }}
    >
      {children}
    </Rg>
  );
}

/** Table anatomy: 0 plain, 1 table, 2 thead/tbody/tfoot, 3 rows, 4 cells. */
function TableMock({ s }: { s: number }) {
  const row = (cells: ReactNode[], key: string, head = false) => (
    <Rg key={key} tag="<tr>" lpos="left" c={C.aside} on={s === 3} w={4} fs={30} className={GRID}>
      {cells.map((t, i) => (
        <Cell key={i} c={head ? C.nav : C.section} on={s === 4} tint={false}>
          <span className={head ? "font-bold" : ""}>{t}</span>
        </Cell>
      ))}
    </Rg>
  );
  return (
    <div className="ml-[130px] w-[960px]">
      <Rg
        tag="<table>"
        c={C.struct}
        on={s === 1}
        w={5}
        fs={30}
        className="flex flex-col gap-4 p-3 pt-12"
      >
        <Rg tag="<thead>" lpos="left" c={C.article} on={s === 2} w={5} fs={30} className="p-1">
          {row(HEAD, "h", true)}
        </Rg>
        <Rg
          tag="<tbody>"
          lpos="left"
          c={C.article}
          on={s === 2}
          w={5}
          fs={30}
          className="flex flex-col gap-2 p-1"
        >
          {ROWS.map((r, i) => row(r, `r${i}`))}
        </Rg>
        <Rg tag="<tfoot>" lpos="left" c={C.article} on={s === 2} w={5} fs={30} className="p-1">
          <Rg tag="<tr>" lpos="left" c={C.aside} on={s === 3} w={4} fs={30} className={GRID}>
            <Cell c={C.section} on={s === 4} span={3} style={{ textAlign: "center" }}>
              Total moons
            </Cell>
            <Cell c={C.section} on={s === 4}>
              3
            </Cell>
          </Rg>
        </Rg>
      </Rg>
    </div>
  );
}

function Bracket({ label, w }: { label: string; w: number | string }) {
  return (
    <div className="mt-3 flex flex-col items-center" style={{ width: w }}>
      <div className="h-[18px] w-full border-x-[5px] border-b-[5px] border-primary" />
      <div className="slide-mono mt-2 text-[28px] font-bold text-primary">{label}</div>
    </div>
  );
}

function Sample({ head, rows, title }: { head: string[]; rows: string[][]; title: string }) {
  return (
    <div>
      <div className="slide-kicker mb-3 text-muted-foreground">{title}</div>
      <Rg tag="table" c={C.struct} w={5} fs={24} className="p-3 pt-11">
        <div
          className="grid gap-[5px] text-[26px]"
          style={{ gridTemplateColumns: `1.4fr repeat(${head.length - 1}, 1fr)` }}
        >
          {head.map((h) => (
            <b key={h} className="rounded bg-ink px-4 py-2 text-white">
              {h}
            </b>
          ))}
          {rows.flat().map((t, i) => (
            <span key={i} className="rounded bg-secondary px-4 py-2">
              {t}
            </span>
          ))}
        </div>
      </Rg>
    </div>
  );
}

function LayoutCards({ s }: { s: number }) {
  const cards = [
    ["Start with a template", "See templates"],
    ["See it in action", "View demo"],
    ["Talk with our sales team", "Contact sales"],
  ];
  return (
    <div className="mp !p-8" style={{ width: 1320 }}>
      <h2 className="mp-h2 !text-[46px]">Get started easily</h2>
      <p className="mp-p mb-6 mt-2">Start with a template, watch a demo, or talk to our team.</p>
      <Rg
        tag={s === 0 ? "HTML table  < 2013" : "CSS  > 2013"}
        c={s === 0 ? C.struct : C.section}
        w={6}
        fs={28}
        className="grid grid-cols-3 gap-5 px-6 pb-6 pt-14"
        style={{}}
      >
        {cards.map(([t, l], i) => (
          <div
            key={t}
            className="overflow-hidden rounded-xl border-2 border-border bg-white"
            style={s === 0 ? { borderStyle: "dashed", borderColor: C.struct } : undefined}
          >
            <div
              className="h-[170px]"
              style={{ background: `oklch(0.9 0.04 ${[25, 245, 150][i]})` }}
            />
            <div className="p-5 text-left">
              <div className="text-[28px] font-semibold">{t}</div>
              <div className="mt-4 text-[24px] font-bold text-primary">{l} →</div>
            </div>
          </div>
        ))}
      </Rg>
    </div>
  );
}

function Web1() {
  const link = "text-[oklch(0.42_0.2_265)] underline";
  const items: [string, string][] = [
    ["What’s out there?", "Pointers to the world’s online information."],
    ["Help", "On the browser you are using."],
    ["Software Products", "A list of project components and their current state."],
    ["Technical", "Details of protocols, formats and program internals."],
    ["Bibliography", "Paper documentation on the web and references."],
    ["People", "A list of some people involved in the project."],
  ];
  return (
    <div
      className="bg-white px-10 py-8 text-left text-[26px] leading-snug text-black"
      style={{ fontFamily: "Georgia, 'Times New Roman', serif", width: 1180 }}
    >
      <h1 className="mb-4 text-[46px] font-bold">World Wide Web</h1>
      <p className="mb-5">
        The WorldWideWeb (W3) is a wide-area <span className={link}>hypermedia</span> information
        retrieval initiative aiming to give universal access to a large universe of documents.
      </p>
      {items.map(([a, b]) => (
        <div key={a} className="mb-1">
          <span className={link}>{a}</span>
          <div className="pl-10">{b}</div>
        </div>
      ))}
    </div>
  );
}

function Paper() {
  return (
    <div
      className="mx-auto flex w-[1000px] flex-col gap-3 bg-white px-14 py-6 text-left text-[#1c1c1c]"
      style={{ fontFamily: "Georgia, serif" }}
    >
      <div className="flex items-baseline gap-5 border-b-2 border-[#222] pb-2 text-[34px]">
        <b>4</b>
        <span>Research and Theory</span>
      </div>
      <p className="text-[24px] leading-snug">
        For a floating body there will be pressure from the surrounding fluid. This causes an upward
        force called buoyancy, shown in Figure 4-1.
      </p>
      <Rg
        tag="figure"
        c={C.struct}
        w={5}
        fs={24}
        className="flex flex-col items-center gap-2 px-6 pb-3 pt-11"
      >
        <svg viewBox="0 0 420 150" width="400" role="img" aria-label="Buoyancy diagram">
          <line
            x1="10"
            y1="40"
            x2="410"
            y2="40"
            stroke="#222"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <path
            d="M140 60 C170 40, 260 40, 290 70 C300 110, 240 130, 190 125 C150 120, 130 95, 140 60Z"
            fill="oklch(0.88 0.04 245)"
            stroke="#222"
            strokeWidth="3"
          />
          {[170, 215, 260].map((x) => (
            <g key={x}>
              <line x1={x} y1="140" x2={x} y2="105" stroke={C.struct} strokeWidth="4" />
              <path d={`M${x - 8} 114 L${x} 100 L${x + 8} 114`} fill={C.struct} />
            </g>
          ))}
        </svg>
        <div className="text-[20px] italic">Figure 4-1 Buoyancy force on a submerged body</div>
      </Rg>
      <Rg
        tag="equation"
        c={C.aside}
        w={5}
        fs={24}
        className="px-6 pb-3 pt-11 text-center text-[36px]"
      >
        <i>F</i>
        <sub className="text-[24px]">B</sub> = <i>ρ</i> × <i>g</i> × <i>V</i>
      </Rg>
    </div>
  );
}

function Potassium() {
  return (
    <svg viewBox="0 0 360 230" width="470" role="img" aria-label="Pieces of potassium metal">
      <rect width="360" height="230" fill="oklch(0.62 0.01 250)" />
      <polygon points="40,150 130,60 230,80 200,190 90,200" fill="oklch(0.84 0.01 250)" />
      <polygon points="130,60 230,80 220,110 140,100" fill="oklch(0.95 0.005 250)" />
      <polygon points="200,190 230,80 320,120 300,200" fill="oklch(0.72 0.012 250)" />
      <polygon points="230,80 300,50 320,120" fill="oklch(0.9 0.006 250)" />
    </svg>
  );
}

const SEC_C = C.section;

export const PART3_SCIENCE: SlideDef[] = [
  {
    id: "tables",
    title: "Tables",
    steps: 1,
    render: (_s, n) => (
      <TopicDivider
        n={n}
        kicker="Scientific HTML"
        title="Tables"
        items={[
          "What is a table?",
          "Table elements",
          "Col span & row span",
          "Evolution of layouts",
        ]}
        icon={<Table2 />}
      />
    ),
  },
  /* what is a table */
  {
    id: "what-is-a-table",
    title: "What is a table?",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M7}>
        <Title
          kicker="Data in a grid"
          size="md"
          lead="A table displays information in a grid, arranging data by rows and columns."
        >
          What is a table?
        </Title>
        <div className="rise mt-8 grid grid-cols-2 gap-10">
          <Sample
            title="Sample · weather"
            head={["City", "High", "Low", "Rain"]}
            rows={[
              ["Cairo", "24°", "14°", "0%"],
              ["London", "9°", "4°", "60%"],
              ["Tokyo", "13°", "6°", "10%"],
              ["Lima", "26°", "19°", "0%"],
            ]}
          />
          <Sample
            title="Sample · league"
            head={["Team", "P", "W", "Pts"]}
            rows={[
              ["Falcons", "10", "7", "22"],
              ["Rovers", "10", "6", "19"],
              ["United", "10", "5", "16"],
              ["Stars", "10", "3", "11"],
            ]}
          />
        </div>
        <div className="mt-8 flex gap-6">
          <span className="slide-mono rounded-full bg-ink px-8 py-3 text-[28px] font-bold text-white">
            Row → across
          </span>
          <span className="slide-mono rounded-full bg-primary px-8 py-3 text-[28px] font-bold text-white">
            Column ↓ down
          </span>
        </div>
      </Slide>
    ),
  },
  /* table elements */
  {
    id: "table-elements",
    title: "Table elements",
    steps: 5,
    render: (s, n) => {
      const info: [string, string, string][][] = [
        [],
        [["<table>", C.struct, "Wraps the whole table."]],
        [
          ["<thead>", C.article, "Table head — the heading row."],
          ["<tbody>", C.article, "Table body — the main data."],
          ["<tfoot>", C.article, "Table foot — totals and summaries."],
        ],
        [["<tr>", C.aside, "Table row — one line of cells."]],
        [
          ["<th>", C.nav, "Table header cell."],
          ["<td>", C.section, "Table data cell."],
        ],
      ] as never;
      return (
        <Slide n={n} module={M7}>
          <div className="grid grid-cols-[1100px_1fr] gap-10">
            <div>
              <Title kicker="Anatomy" size="sm">
                Table elements
              </Title>
              <div className="mt-6">
                <TableMock s={s} />
              </div>
            </div>
            <div className="flex flex-col justify-center gap-5 pt-16">
              {s === 0 ? (
                <div className="fade-in slide-display text-[46px] font-extrabold leading-tight">
                  A table is built from a handful of nested elements.
                </div>
              ) : (
                info[s]!.map(([t, c, d]) => (
                  <div
                    key={t}
                    className="fade-in rounded-[28px_12px_12px_12px] border-[3px] bg-white px-7 py-5"
                    style={{ borderColor: c }}
                  >
                    <div className="slide-mono text-[34px] font-bold" style={{ color: c }}>
                      {t}
                    </div>
                    <div className="mt-1 text-[26px] leading-snug">{d}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </Slide>
      );
    },
  },
  /* colspan */
  {
    id: "col-span",
    title: "Col span",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M7}>
        <Title
          kicker="Attribute"
          size="md"
          lead="Specifies the number of columns a cell should span horizontally."
        >
          Col span
        </Title>
        {s === 0 ? (
          <div className="fade-in mt-24">
            <Anatomy
              size={64}
              parts={[
                { text: "<td", label: "", at: "below" },
                { text: " colspan", label: "colspan attribute" },
                { text: "=", label: "", at: "below" },
                { text: '"3"', label: "Number of columns to span", at: "below" },
                { text: ">Total moons</td>", label: "" },
              ]}
            />
          </div>
        ) : (
          <div className="fade-in mt-6 flex flex-col gap-6">
            <Code size={32} lines={['<td colspan="3">Total moons</td>']} />
            <div className="mx-auto w-[1300px]">
              <div className="grid grid-cols-[1.1fr_.9fr_1.3fr_.7fr] gap-[8px] text-[28px] font-semibold">
                {ROWS[3]!.map((t, i) => (
                  <div
                    key={i}
                    className="rounded-lg border-[3px] px-5 py-3"
                    style={{
                      borderColor: C.section,
                      background: "color-mix(in oklab, oklch(0.58 0.16 150) 14%, white)",
                    }}
                  >
                    {t}
                  </div>
                ))}
                {[1, 2, 3].map((k) => (
                  <div
                    key={k}
                    className="slide-mono text-center text-[30px] font-bold text-primary"
                  >
                    ↔ {k}
                  </div>
                ))}
                <div />
                <div
                  className="col-span-3 rounded-lg border-[3px] px-5 py-3 text-center"
                  style={{
                    borderColor: C.section,
                    background: "color-mix(in oklab, oklch(0.58 0.16 150) 14%, white)",
                  }}
                >
                  Total moons
                </div>
                <div
                  className="rounded-lg border-[3px] px-5 py-3"
                  style={{
                    borderColor: C.section,
                    background: "color-mix(in oklab, oklch(0.58 0.16 150) 14%, white)",
                  }}
                >
                  3
                </div>
              </div>
              <Bracket label="Cell spans 3 columns" w="75%" />
            </div>
          </div>
        )}
      </Slide>
    ),
  },
  /* rowspan */
  {
    id: "row-span",
    title: "Row span",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M7}>
        <Title
          kicker="Attribute"
          size="md"
          lead="Specifies the number of rows a cell should span vertically."
        >
          Row span
        </Title>
        {s === 0 ? (
          <div className="fade-in mt-24">
            <Anatomy
              size={64}
              parts={[
                { text: "<td", label: "", at: "below" },
                { text: " rowspan", label: "rowspan attribute" },
                { text: "=", label: "", at: "below" },
                { text: '"4"', label: "Number of rows to span", at: "below" },
                { text: ">Rocky</td>", label: "" },
              ]}
            />
          </div>
        ) : (
          <div className="fade-in mt-4 flex flex-col gap-5">
            <Code size={30} lines={['<td rowspan="4">Rocky</td>']} />
            <div className="mx-auto flex items-start gap-8">
              <div className="mt-[62px] flex w-[56px] flex-col gap-[10px] text-center text-[34px] font-bold text-primary">
                {[1, 2, 3, 4].map((k) => (
                  <span key={k} style={{ height: 70, lineHeight: "70px" }}>
                    {k}
                  </span>
                ))}
              </div>
              <div className="grid w-[1000px] grid-cols-[1.1fr_.9fr_1.3fr_.7fr] gap-[10px] text-[28px] font-semibold">
                {HEAD.map((h) => (
                  <b
                    key={h}
                    className="rounded-lg border-[3px] px-5 py-3"
                    style={{
                      borderColor: C.nav,
                      background: "color-mix(in oklab, oklch(0.58 0.16 245) 14%, white)",
                      height: 52,
                    }}
                  >
                    {h}
                  </b>
                ))}
                {ROWS.map((r, i) => (
                  <div key={i} className="contents">
                    <div
                      className="rounded-lg border-[3px] px-5"
                      style={{
                        borderColor: SEC_C,
                        background: "color-mix(in oklab, oklch(0.58 0.16 150) 14%, white)",
                        height: 70,
                        lineHeight: "64px",
                      }}
                    >
                      {r[0]}
                    </div>
                    {i === 0 && (
                      <div
                        className="flex items-center justify-center rounded-lg border-[3px] px-5"
                        style={{
                          gridRow: "span 4",
                          borderColor: C.struct,
                          background: "color-mix(in oklab, oklch(0.55 0.2 25) 14%, white)",
                        }}
                      >
                        Rocky
                      </div>
                    )}
                    <div
                      className="rounded-lg border-[3px] px-5"
                      style={{
                        borderColor: SEC_C,
                        background: "color-mix(in oklab, oklch(0.58 0.16 150) 14%, white)",
                        height: 70,
                        lineHeight: "64px",
                      }}
                    >
                      {r[2]}
                    </div>
                    <div
                      className="rounded-lg border-[3px] px-5"
                      style={{
                        borderColor: SEC_C,
                        background: "color-mix(in oklab, oklch(0.58 0.16 150) 14%, white)",
                        height: 70,
                        lineHeight: "64px",
                      }}
                    >
                      {r[3]}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-[62px] flex h-[310px] items-center">
                <div className="flex h-full items-center gap-3">
                  <div className="h-full w-[18px] border-y-[5px] border-r-[5px] border-primary" />
                  <span className="slide-mono w-[230px] text-[28px] font-bold leading-tight text-primary">
                    Cell spans 4 rows
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Slide>
    ),
  },
  /* complete table in code */
  {
    id: "a-complete-table",
    title: "A complete table",
    steps: 1,
    render: (_s, n) => (
      <Slide tone="ink" n={n} module={M7}>
        <Title kicker="Putting it together" size="md">
          A complete table
        </Title>
        <div className="rise mt-6 grid grid-cols-[1020px_1fr] items-center gap-10">
          <Code
            size={18}
            guides
            lines={[
              "<table>",
              "  <thead>",
              "    <tr><th>Planet</th><th>Type</th><th>Diameter</th><th>Moons</th></tr>",
              "  </thead>",
              "  <tbody>",
              '    <tr><td>Mercury</td><td rowspan="4">Rocky</td><td>4,879</td><td>0</td></tr>',
              "    <tr><td>Venus</td><td>12,104</td><td>0</td></tr>",
              "    <tr><td>Earth</td><td>12,742</td><td>1</td></tr>",
              "    <tr><td>Mars</td><td>6,779</td><td>2</td></tr>",
              "  </tbody>",
              "  <tfoot>",
              '    <tr><td colspan="3">Total moons</td><td>3</td></tr>',
              "  </tfoot>",
              "</table>",
            ]}
          />
          <table className="w-full border-collapse text-[27px]">
            <thead>
              <tr>
                {["Planet", "Type", "Diameter", "Moons"].map((h) => (
                  <th key={h} className="border-2 border-white/30 bg-primary px-4 py-3 text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr key={i}>
                  <td className="border-2 border-white/30 px-4 py-3">{r[0]}</td>
                  {i === 0 && (
                    <td rowSpan={4} className="border-2 border-white/30 px-4 py-3">
                      Rocky
                    </td>
                  )}
                  <td className="border-2 border-white/30 px-4 py-3">{r[2]}</td>
                  <td className="border-2 border-white/30 px-4 py-3">{r[3]}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td
                  colSpan={3}
                  className="border-2 border-white/30 bg-white/10 px-4 py-3 text-center font-bold"
                >
                  Total moons
                </td>
                <td className="border-2 border-white/30 bg-white/10 px-4 py-3 font-bold">3</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Slide>
    ),
  },
  /* sup & sub */
  {
    id: "superscript-and-subscript",
    title: "Superscript and subscript",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M7}>
        <Title kicker="Text elements" size="md">
          Superscript and subscript
        </Title>
        <div className="mt-8 grid grid-cols-2 gap-10">
          <div className="slide-card flex flex-col gap-7 px-10 py-10">
            <div className="slide-display text-[52px] font-extrabold" style={{ color: C.aside }}>
              Superscript
            </div>
            <Code size={32} lines={["<sup>[8]</sup>", "x<sup>2</sup>"]} />
            <div className="slide-display text-[84px] font-bold leading-none">
              Potassium<sup className="text-[48px]">[8]</sup>
            </div>
            <div className="slide-display text-[84px] font-bold leading-none">
              x<sup className="text-[48px]">2</sup>
            </div>
            <div className="text-[26px] text-muted-foreground">
              Raised text — citations, powers, ordinals.
            </div>
          </div>
          <div
            className="slide-card flex flex-col gap-7 px-10 py-10 transition-opacity duration-500"
            style={{ opacity: s >= 1 ? 1 : 0.08 }}
          >
            <div className="slide-display text-[52px] font-extrabold" style={{ color: C.struct }}>
              Subscript
            </div>
            <Code size={32} lines={["A<sub>r</sub>", "H<sub>2</sub>O"]} />
            <div className="slide-display text-[84px] font-bold leading-none">
              A<sub className="text-[48px]">r</sub>
            </div>
            <div className="slide-display text-[84px] font-bold leading-none">
              H<sub className="text-[48px]">2</sub>O
            </div>
            <div className="text-[26px] text-muted-foreground">
              Lowered text — chemical formulas and symbols.
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
];
