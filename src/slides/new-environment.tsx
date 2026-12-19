import { ExternalLink, FileCode, Globe } from "lucide-react";
import { Slide } from "./parts";
import { M1 } from "./module-01";
import type { SlideDef } from "./slides";

/*
 * Working environment. The text editor and the browser are introduced on ONE slide
 * (instructor's revision list: original slides 9 and 10 merged). No screenshots.
 */

const VSCODE_DOWNLOAD = "https://code.visualstudio.com/download";

export const NEW_ENVIRONMENT: SlideDef[] = [
  {
    id: "toolkit-editor-and-browser",
    title: "Web development toolkit",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M1}>
        <div className="rise flex h-full flex-col justify-center">
          <div className="slide-kicker !text-[28px] text-primary">
            To write HTML you need two things
          </div>
          <h2 className="slide-title-lg mt-5 !text-[116px] !leading-[1]">
            WEB DEVELOPMENT TOOLKIT
          </h2>
          <div className="title-bar !w-[170px]" />
          <div className="mt-12 grid grid-cols-[1.25fr_1fr] gap-10">
            <div className="slide-card flex flex-col px-12 py-10">
              <div className="flex items-center gap-5 text-primary">
                <FileCode className="h-[54px] w-[54px]" />
                <span className="slide-kicker !text-[26px]">1 · A text editor</span>
              </div>
              <div className="slide-display mt-5 text-[56px] font-extrabold leading-none">
                Visual Studio Code
              </div>
              <p className="mt-4 text-[30px] leading-[1.3] opacity-80">
                VS Code: its capabilities are very strong and it is enjoyable to write in. This is
                the editor we use. Notepad is the easiest one, but it is much more limited.
              </p>
              <a
                href={VSCODE_DOWNLOAD}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-7 inline-flex w-fit items-center gap-4 rounded-full bg-[image:var(--gradient-red)] px-9 py-4 text-[30px] font-bold text-white no-underline"
              >
                Download VS Code
                <ExternalLink className="h-[30px] w-[30px]" />
              </a>
              <a
                href={VSCODE_DOWNLOAD}
                target="_blank"
                rel="noreferrer noopener"
                className="slide-mono mt-3 text-[24px] text-primary underline"
              >
                code.visualstudio.com/download
              </a>
            </div>
            <div className="slide-card flex flex-col px-12 py-10">
              <div className="flex items-center gap-5 text-primary">
                <Globe className="h-[54px] w-[54px]" />
                <span className="slide-kicker !text-[26px]">2 · A browser</span>
              </div>
              <div className="slide-display mt-5 text-[56px] font-extrabold leading-none">
                Chrome
              </div>
              <p className="mt-4 text-[30px] leading-[1.3] opacity-80">
                A browser runs your code, so you can see the page you wrote.
              </p>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
];
