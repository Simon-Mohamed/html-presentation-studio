import { Callout, Card, Code, Slide, Title } from "./parts";
import type { SlideDef } from "./slides";

/*
 * New slides for the teaching-flow plan, groups F (images) and G (hyperlinks).
 * Plan ids: N-23, N-24, N-25 (notes p. 10, demo images) and N-26, N-27, N-28 (notes p. 10,
 * demo anchors). These slides were marked "needs your input" where the notes are thin, so they
 * carry ONLY what the notes and demo support. Open points are listed in docs/pending-input.md.
 */

const M3 = "03 · Hyperlinks & attributes";
const M4 = "04 · Self-closing tags & images";

export const NEW_LINKS_IMAGES: SlideDef[] = [
  /* N-23 — alt and title (notes p. 10: "alt → screen reader → SEO, for people who cannot see"; "title") */
  {
    id: "image-title-attribute",
    title: "The title attribute",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Title
          kicker="Image attributes"
          size="md"
          lead="Two text attributes you can give an image."
        >
          alt and title
        </Title>
        <div className="mt-12 grid grid-cols-2 gap-12">
          <Card className="!p-10">
            <div className="slide-mono text-[48px] font-bold text-primary">alt</div>
            <ul className="mt-6 flex flex-col gap-3 text-[32px] leading-[1.3] opacity-85">
              <li>Read by screen readers</li>
              <li>Helps SEO</li>
              <li>For people who cannot see the image</li>
            </ul>
          </Card>
          <Card className="!p-10">
            <div className="slide-mono text-[48px] font-bold text-primary">title</div>
            {/* PENDING (instructor): what to teach about `title` — the notes only name it. */}
            <p className="mt-6 text-[32px] leading-[1.3] opacity-85">
              Another text attribute for the image.
            </p>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* N-24 — image sources (notes p. 10 side notes; the demo uses an unsplash address) */
  {
    id: "image-sources",
    title: "Where to find images",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Images" size="md" lead="Two places to get images for your pages.">
          Where to find images
        </Title>
        <div className="mt-10 grid grid-cols-2 gap-12">
          <Card className="!p-10">
            <div className="text-[48px] font-bold text-primary">Unsplash</div>
            <p className="mt-4 text-[32px] leading-[1.3] opacity-85">Photos.</p>
          </Card>
          <Card className="!p-10">
            <div className="text-[48px] font-bold text-primary">unDraw</div>
            <p className="mt-4 text-[32px] leading-[1.3] opacity-85">Illustration images.</p>
          </Card>
        </div>
        <div className="mt-10">
          <div className="slide-kicker mb-3 text-primary">An image from the internet</div>
          <Code
            size={28}
            lines={['<img src="https://images.unsplash.com/photo-1606041008023-…" width="200">']}
          />
          <p className="mt-4 text-[28px] opacity-75">
            An online image needs an internet connection to be shown.
          </p>
        </div>
      </Slide>
    ),
  },
  /* N-25 — Font Awesome (notes p. 10 names it; nothing more is written) */
  {
    id: "font-awesome",
    title: "Font Awesome",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M4}>
        <Title kicker="Images" size="md" lead="A set of ready-made icons for your pages.">
          Font Awesome
        </Title>
        {/* PENDING (instructor): how Font Awesome is added and used — not in the notes. */}
      </Slide>
    ),
  },
  /* N-26 — the target attribute (notes p. 10; demo anchors) */
  {
    id: "link-target",
    title: "The target attribute",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="Hyperlinks" size="md" lead="Where should the link open?">
          The target attribute
        </Title>
        <div className="mt-10 flex flex-col gap-8">
          <Code
            size={30}
            lines={[
              '<a href="https://www.google.com" target="_blank">Google</a>',
              '<a href="about.html" target="_self">About</a>',
            ]}
          />
          <div className="grid grid-cols-2 gap-12">
            <Card className="!p-9">
              <div className="slide-mono text-[40px] font-bold text-primary">_blank</div>
              <p className="mt-3 text-[32px]">Opens in a new tab.</p>
            </Card>
            <Card className="!p-9">
              <div className="slide-mono text-[40px] font-bold text-primary">_self</div>
              <p className="mt-3 text-[32px]">Opens in the same tab.</p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },
  /* N-27 — image links and download (notes p. 10: 4th kind of link; `download` side note) */
  {
    id: "image-links-and-download",
    title: "Image links and download",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title kicker="Hyperlinks" size="md" lead="Two more things a link can do.">
          Image links and download
        </Title>
        <div className="mt-12 grid grid-cols-2 gap-12">
          <Card className="!p-10">
            <div className="slide-kicker text-primary">Image link</div>
            {/* PENDING (instructor): the image-link example is not in the notes. */}
            <p className="mt-5 text-[32px] leading-[1.3] opacity-85">
              The fourth kind of link, after external, internal and fragment links: the thing you
              click is an image.
            </p>
          </Card>
          <Card className="!p-10">
            <div className="slide-mono text-[44px] font-bold text-primary">download</div>
            {/* PENDING (instructor): the notes write the attribute on `a` as src=, not href=. */}
            <p className="mt-5 text-[32px] leading-[1.3] opacity-85">
              Downloads the image with the name you write. If there is no name, it keeps the
              original name.
            </p>
          </Card>
        </div>
      </Slide>
    ),
  },
  /* N-28 — mailto and WhatsApp, self-study (notes p. 10 side note) */
  {
    id: "mailto-and-whatsapp",
    title: "mailto and WhatsApp links",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Title
          kicker="Self-study"
          size="md"
          lead="Two more kinds of links. We leave them for you to explore on your own."
        >
          mailto and WhatsApp links
        </Title>
        <div className="mt-12 grid grid-cols-2 gap-12">
          <Card className="!p-10 text-center">
            <div className="slide-mono text-[56px] font-bold text-primary">mailto</div>
            <span className="pill mt-5 inline-block">Self-study</span>
          </Card>
          <Card className="!p-10 text-center">
            <div className="text-[56px] font-bold text-primary">WhatsApp</div>
            <span className="pill mt-5 inline-block">Self-study</span>
          </Card>
        </div>
        {/* PENDING (instructor): the notes give no syntax; add it only if wanted. */}
        <Callout className="mt-10">Search for them, try them in your own page.</Callout>
      </Slide>
    ),
  },
];
