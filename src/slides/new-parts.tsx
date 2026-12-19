import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { Card, Code, Pin } from "./parts";

/*
 * Small building blocks shared by the new slides (new-*.tsx). They live in their own file so the
 * slide files only export slide arrays (keeps React fast-refresh and ESLint happy).
 */

/** A browser tab with the page title, drawn with plain shapes (no screenshot). */
export function TabMock({ title }: { title: string }) {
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

export function HeadRow({ name, text }: { name: string; text: ReactNode }) {
  return (
    <Card className="!p-7">
      <div className="slide-mono text-[34px] font-bold text-primary">{name}</div>
      <div className="mt-2 text-[28px] leading-[1.3] opacity-80">{text}</div>
    </Card>
  );
}

/** The rendered result of a snippet, in a white card with a small label. */
export function Result({
  label = "In the browser",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <Card className="!p-8">
      <div className="slide-kicker mb-4 !text-[20px] text-primary">{label}</div>
      <div className="text-[34px] leading-[1.4]">{children}</div>
    </Card>
  );
}

export function Pair({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_1fr] items-center gap-8">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

export function Verdict({
  yes,
  title,
  children,
}: {
  yes: boolean;
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="!p-10">
      <div className="flex items-center gap-5">
        <span
          className={`flex h-[68px] w-[68px] items-center justify-center rounded-[34px_12px_34px_12px] text-[44px] font-bold text-white ${yes ? "bg-primary" : "bg-[#6b6563]"}`}
        >
          {yes ? "✓" : "✗"}
        </span>
        <span className="text-[44px] font-bold">{title}</span>
      </div>
      <p className="mt-6 text-[32px] leading-[1.3] opacity-80">{children}</p>
    </Card>
  );
}

/** A marked place for a real screenshot. Replace with the image when the file is supplied. */
export function ScreenshotSlot({
  id,
  caption,
  height = 380,
}: {
  id: string;
  caption: string;
  height?: number;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-[40px_14px_40px_14px] border-[4px] border-dashed border-primary/40 bg-white/70 px-8 text-center"
      style={{ height }}
    >
      <div className="slide-mono text-[34px] font-bold text-primary">Screenshot {id}</div>
      <div className="mt-3 text-[26px] leading-[1.3] opacity-75">{caption}</div>
      <div className="slide-kicker mt-4 !text-[18px] opacity-60">Windows · to be added</div>
    </div>
  );
}

/** A numbered list where the current items are shown and the others are dimmed. */
export function Steps({
  items,
  active,
}: {
  items: { title: string; text: ReactNode }[];
  active: number[];
}) {
  return (
    <div className="flex flex-col gap-7">
      {items.map((it, i) => (
        <div
          key={it.title}
          className="flex items-start gap-6 transition-opacity duration-500"
          style={{ opacity: active.includes(i) ? 1 : 0.3 }}
        >
          <Pin n={i + 1} />
          <div>
            <div className="text-[34px] font-bold">{it.title}</div>
            <div className="mt-1 text-[28px] leading-[1.3] opacity-80">{it.text}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export const Row = ({ children }: { children: ReactNode }) => (
  <div className="mt-8 grid grid-cols-[720px_1fr] items-start gap-12">{children}</div>
);

export type PageRegion = "nav" | "hero" | "features" | "cta" | "footer" | "span";

/**
 * A neutral page layout (wireframe) used to show where containers go. It is an original
 * teaching illustration, not a screenshot of an application. `active` regions are highlighted.
 */
export function PageWireframe({ active }: { active: PageRegion[] }) {
  const on = (r: PageRegion) => active.includes(r);
  const box = (r: PageRegion, extra: string) =>
    `relative rounded-[18px] border-[3px] transition-all duration-500 ${extra} ${
      on(r) ? "border-primary bg-[#fbe9ea]" : "border-border bg-white"
    }`;
  const chip = (r: PageRegion, label: string) =>
    on(r) ? (
      <span className="slide-mono absolute -top-[16px] left-5 rounded-full bg-primary px-4 py-[2px] text-[20px] font-bold text-white">
        {label}
      </span>
    ) : null;
  const bar = (w: number, strong = false) => (
    <span
      className={`block h-[14px] rounded-full ${strong ? "bg-ink/70" : "bg-border"}`}
      style={{ width: w }}
    />
  );
  const word = (text: string) => (
    <span
      className={`rounded-[6px] px-2 transition-colors duration-500 ${
        on("span") ? "bg-primary text-white" : ""
      }`}
    >
      {text}
    </span>
  );
  return (
    <div className="flex w-[840px] flex-col gap-[12px]">
      <div className={box("nav", "flex h-[70px] items-center justify-between px-8")}>
        {chip("nav", "div · Navbar")}
        <span className="h-[30px] w-[110px] rounded-[8px] bg-primary/80" />
        <div className="flex items-center gap-5">
          {bar(70)}
          {bar(70)}
          {bar(70)}
          <span className="h-[34px] w-[100px] rounded-full bg-border" />
        </div>
      </div>
      <div className={box("hero", "flex h-[210px] flex-col justify-center gap-4 px-10")}>
        {chip("hero", "div · Hero")}
        {bar(430, true)}
        {bar(330, true)}
        <p className="m-0 mt-2 text-[27px] leading-[1.4]">
          A short sentence with {word("two")} highlighted {word("words")} inside it.
        </p>
        <span className="mt-1 h-[38px] w-[150px] rounded-full bg-primary/80" />
      </div>
      <div className={box("features", "grid h-[170px] grid-cols-3 gap-5 p-6")}>
        {chip("features", "div · Features")}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-3 rounded-[12px] border-2 border-border bg-white p-4"
          >
            <span className="h-[34px] w-[34px] rounded-[10px] bg-primary/70" />
            {bar(150, true)}
            {bar(110)}
          </div>
        ))}
      </div>
      <div className={box("cta", "flex h-[80px] items-center justify-between px-10")}>
        {chip("cta", "div · CTA")}
        {bar(380, true)}
        <span className="h-[40px] w-[130px] rounded-full bg-primary/80" />
      </div>
      <div className={box("footer", "flex h-[56px] items-center justify-between px-10")}>
        {chip("footer", "div · Footer")}
        {bar(160)}
        {bar(240)}
      </div>
    </div>
  );
}

/** A clickable link to a website, shown as a card with the site name. */
export function SiteLink({ href, name, note }: { href: string; name: string; note: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="slide-card flex items-center justify-between gap-6 px-9 py-4 no-underline"
    >
      <span>
        <span className="slide-display block text-[38px] font-extrabold leading-none text-primary">
          {name}
        </span>
        <span className="mt-1 block text-[26px] opacity-80">{note}</span>
        <span className="slide-mono mt-1 block text-[20px] opacity-60">
          {href.replace("https://", "")}
        </span>
      </span>
      <ExternalLink className="h-[40px] w-[40px] shrink-0 text-primary" />
    </a>
  );
}

export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-6 flex flex-col divide-y divide-border">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-6 py-4 text-[28px]">
          <span className="opacity-70">{k}</span>
          <span className="font-bold">{v}</span>
        </div>
      ))}
    </div>
  );
}

/** A picture on a page: a framed photo with its file name underneath. */
export function PictureFrame({ w = 440, children }: { w?: number; children: ReactNode }) {
  return (
    <div
      className="rounded-[36px_14px_14px_14px] border-2 border-border bg-white p-5 shadow-[0_30px_50px_-30px_rgba(0,0,0,0.35)]"
      style={{ width: w }}
    >
      <div
        className="relative overflow-hidden rounded-[22px_8px_8px_8px]"
        style={{
          height: w * 0.72,
          background: "linear-gradient(180deg,#e8f1f7 0%,#cfe3ef 55%,#9cc4dc 55%,#7fb0cf 100%)",
        }}
      >
        <span
          className="absolute right-[12%] top-[10%] rounded-full bg-[#fbe7b4]"
          style={{ width: w * 0.1, height: w * 0.1 }}
        />
        <div className="absolute inset-0 grid place-items-center">{children}</div>
      </div>
      <div className="slide-mono mt-3 text-center text-[24px] opacity-70">dolphin.jpg</div>
    </div>
  );
}
