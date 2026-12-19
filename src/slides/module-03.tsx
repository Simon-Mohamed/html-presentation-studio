import { Folder, Link2, Monitor, Terminal } from "lucide-react";
import { Callout, Mark, Notes, Slide, Split, Title } from "./parts";
import { FlowArrow, ModuleOpener, PathBar, Tree, TopicDivider } from "./visuals";
import type { SlideDef } from "./slides";

const M3 = "03 · Hyperlinks & attributes";

export const MODULE_03: SlideDef[] = [
  /* 77 — module opener (red) */
  {
    id: "hyperlinks-and-attributes",
    title: "Hyperlinks & attributes",
    steps: 1,
    render: (_s, n) => (
      <ModuleOpener n={n} num="03" kicker="Module 03" title={<>Hyperlinks &amp; attributes</>} />
    ),
  },
  /* 82 — directory structure */
  {
    id: "directory-structure",
    title: "Directory structure",
    steps: 1,
    render: (_s, n) => (
      <Slide n={n} module={M3}>
        <Split
          asideWidth={600}
          align="start"
          aside={
            <div>
              <Title
                kicker="Folders"
                size="sm"
                lead="A hierarchical structure that organises and stores files and directories."
              >
                Directory structure
              </Title>
              <div className="mt-10">
                <Notes
                  items={[
                    {
                      n: "▲",
                      title: "Root",
                      text: "The top of the structure — everything lives inside it.",
                    },
                    {
                      n: "▢",
                      title: "Folders",
                      text: "Also called directories. They can hold files and other folders.",
                    },
                  ]}
                />
              </div>
            </div>
          }
        >
          <div className="flex h-full flex-col justify-between">
            <div className="fade-in">
              <Tree
                rows={[
                  { name: "Computer", kind: "disk", depth: 0 },
                  { name: "Users", kind: "folder", depth: 1 },
                  { name: "student", kind: "folder", depth: 2 },
                  { name: "Desktop", kind: "folder", depth: 3 },
                  { name: "my-site", kind: "folder", depth: 4 },
                  { name: "index.html", kind: "file", depth: 5 },
                ]}
              />
            </div>
            <PathBar>Computer / Users / student / Desktop / my-site / index.html</PathBar>
          </div>
        </Split>
      </Slide>
    ),
  },
];
