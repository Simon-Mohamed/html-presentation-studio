import { Anatomy, Callout, Card, Code, Notes, Slide, Split, Title } from "./parts";
import { Verdict } from "./new-parts";
import { Field, FmButton, FmInput, FormCard } from "./forms";
import type { SlideDef } from "./slides";

/*
 * New slides for the teaching-flow plan, groups H (block, inline & containers) and
 * J (forms). Plan ids: N-29, N-30 (notes pp. 10–11, demo.txt) and N-31, N-32, N-33
 * (notes pp. 12–13, demo index.html).
 */

const M5 = "05 · HTML forms";
const M6 = "06 · Containers & semantic HTML";

export const NEW_CONTAINERS_FORMS: SlideDef[] = [
  /* N-29 — width and height: block vs inline (notes pp. 10–11, demo.txt) */
  {
    id: "width-and-height",
    title: "Width and height",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Block vs inline"
          size="md"
          lead="Can you set the width and the height of an element?"
        >
          Width and height
        </Title>
        <div className="mt-12 grid grid-cols-2 gap-12">
          <Verdict yes title="Block elements">
            You can set the width and the height.
          </Verdict>
          <Verdict yes={false} title="Inline elements">
            You cannot. They are only as wide as their content.
          </Verdict>
        </div>
        <Callout className="mt-10">
          There is an exception for some inline elements. Next slide.
        </Callout>
      </Slide>
    ),
  },
  /* N-30 — replaced vs non-replaced inline elements (notes p. 11, demo.txt) */
  {
    id: "replaced-and-non-replaced",
    title: "Replaced and non-replaced inline elements",
    steps: 2,
    render: (s, n) => (
      <Slide n={n} module={M6}>
        <Title
          kicker="Block vs inline"
          size="md"
          lead="Whether an inline element accepts width and height depends on its kind."
        >
          Replaced and non-replaced
        </Title>
        <div className="mt-10 grid grid-cols-2 gap-12">
          <div className="transition-opacity duration-500" style={{ opacity: s === 0 ? 1 : 0.35 }}>
            <Card className="!p-9">
              <div className="slide-kicker text-primary">Replaced inline element</div>
              <p className="mt-4 text-[30px] leading-[1.3]">
                The tag itself is replaced by something else, like <b>input</b>.
              </p>
              <div className="mt-6 flex items-center gap-6">
                <Code size={30} lines={["<input>"]} />
                <span className="text-[44px] text-primary">→</span>
                <FormCard className="!p-4">
                  <FmInput placeholder="  " width={220} />
                </FormCard>
              </div>
              <p className="mt-6 text-[30px] leading-[1.3] opacity-85">
                <b>✓ Can set width and height.</b> No need to turn it into block or inline-block.
              </p>
            </Card>
          </div>
          <div className="transition-opacity duration-500" style={{ opacity: s === 1 ? 1 : 0.35 }}>
            <Card className="!p-9">
              <div className="slide-kicker text-primary">Non-replaced inline element</div>
              <p className="mt-4 text-[30px] leading-[1.3]">
                The tag is not replaced, like a <b>link</b> or a <b>span</b>.
              </p>
              <div className="mt-6 flex items-center gap-6">
                <Code size={30} lines={["<a>", "<span>"]} />
              </div>
              <p className="mt-6 text-[30px] leading-[1.3] opacity-85">
                <b>✗ Cannot set width and height.</b> CSS must first turn it into block or
                inline-block.
              </p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },
  /* N-31 — button inside vs outside a form (notes pp. 12–13, demo button and form) */
  {
    id: "button-inside-and-outside-a-form",
    title: "The button inside and outside a form",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Title
          kicker="Submitting a form"
          size="md"
          lead="The user needs a button to press so the data is sent."
        >
          The button inside and outside a form
        </Title>
        <div className="mt-10 grid grid-cols-2 gap-12">
          <Card className="!p-9">
            <div className="slide-kicker text-primary">Outside a form</div>
            <div className="mt-5">
              <Code size={34} lines={["<button>Click</button>"]} />
            </div>
            <p className="mt-6 text-[30px] leading-[1.3] opacity-85">
              It is just a button. It does nothing, unless you work with it from JavaScript.
            </p>
          </Card>
          <Card className="!p-9">
            <div className="slide-kicker text-primary">Inside a form</div>
            <div className="mt-5">
              <Code
                size={24}
                lines={["<form>", '  <button type="submit">Submit</button>', "</form>"]}
              />
            </div>
            <p className="mt-6 text-[30px] leading-[1.3] opacity-85">
              The same button becomes a Submit button. It sends the form.
            </p>
          </Card>
        </div>
        <Callout className="mt-10 !text-[30px]">
          a is for navigation. button is for triggering an action, such as Submit.
        </Callout>
      </Slide>
    ),
  },
  /* N-32 — query string and default value (notes p. 13, demo username field) */
  {
    id: "query-string",
    title: "Default value and the query string",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Title kicker="The value attribute" size="md">
          Default value and the query string
        </Title>
        <div className="mt-8 grid grid-cols-2 gap-12">
          <Card className="!p-9">
            <div className="slide-kicker text-primary">A default value</div>
            <div className="mt-5">
              <Code
                size={23}
                hl={[0]}
                lines={[
                  '<input type="text" name="username"',
                  '  id="username" value="mona" disabled>',
                ]}
              />
            </div>
            <div className="mt-6">
              <FormCard className="!p-5">
                <Field label="Username">
                  <FmInput value="mona" off />
                </Field>
              </FormCard>
            </div>
            <p className="mt-5 text-[28px] leading-[1.3] opacity-80">
              The value attribute fills the field before the user types.
            </p>
          </Card>
          <Card className="!p-9">
            <div className="slide-kicker text-primary">The query string</div>
            <div className="mt-2">
              <Anatomy
                size={64}
                parts={[
                  { text: "?", label: "Starts it" },
                  { text: "param", label: "Name" },
                  { text: "=", label: "Equals" },
                  { text: "value", label: "Value" },
                ]}
              />
            </div>
            <p className="mt-6 text-[28px] leading-[1.3] opacity-80">
              With the get method the data is visible in the url, written as name=value pairs.
            </p>
            <p className="slide-mono mt-4 text-[26px] opacity-70">Example: ?username=mona</p>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* N-33 — select extras (notes p. 13, demo select) */
  {
    id: "select-extras",
    title: "More about select",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M5}>
        <Split
          asideWidth={700}
          gap={50}
          aside={
            <div>
              <Title
                kicker="Choosing from a list"
                size="md"
                lead="Options can be grouped, disabled, pre-selected or hidden."
              >
                More about select
              </Title>
              <div className="mt-8">
                <FormCard className="!p-6">
                  <Field label="Department">
                    <FmInput value="------ Select your department -----" off />
                  </Field>
                  <FmButton>Submit</FmButton>
                </FormCard>
              </div>
            </div>
          }
        >
          <div className="flex flex-col gap-6">
            <Code
              size={22}
              guides
              lines={[
                '<select name="dept">',
                "  <option hidden>------ Select your department -----</option>",
                '  <optgroup label="Group name">',
                '    <option value="os">Open source</option>',
                "    <option disabled>Mern</option>",
                "    <option selected>.net</option>",
                "  </optgroup>",
                "</select>",
              ]}
            />
            <Notes
              compact
              items={[
                { n: 1, title: "hidden", text: "the option is not shown in the list" },
                { n: 2, title: "optgroup", text: "groups options under a label" },
                { n: 3, title: "disabled", text: "shown, but it cannot be chosen" },
                { n: 4, title: "selected", text: "chosen when the page opens" },
              ]}
            />
          </div>
        </Split>
      </Slide>
    ),
  },
];
