import type { ReactNode } from "react";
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

/** One formatting element: its name, meaning, the demo code and how it looks. */
export function FormatRow({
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
