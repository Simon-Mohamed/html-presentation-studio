import React from "react";
import { Slide } from "./parts";
import type { SlideDef } from "./slides";

const M_GEN = "HTML Fundamentals";

export const newRevisionSlides: SlideDef[] = [
  // 1. Structured Roadmap
  {
    id: "revised-course-roadmap",
    title: "Course Roadmap",
    steps: 1,
    render: (_step, n) => {
      const topics = [
        { num: "01", title: "Introduction to HTML", desc: "Foundations, browser execution & document flow" },
        { num: "02", title: "Head Tags", desc: "Metadata, page title, character encoding & SEO" },
        { num: "03", title: "HTML Text", desc: "Headings, paragraphs, semantic emphasis & text formatting" },
        { num: "04", title: "Images", desc: "src, alt text, formats, responsive visuals & accessibility" },
        { num: "05", title: "Hyperlinks & Attributes", desc: "Anchor tags, relative/absolute links & key attributes" },
        { num: "06", title: "Containers", desc: "div, span, block vs. inline & semantic layout" },
        { num: "07", title: "Tables", desc: "Tabular data, tr, th, td, colspan & rowspan" },
        { num: "08", title: "Forms", desc: "User inputs, controls, form submission & GET/POST methods" },
      ];

      return (
        <Slide n={n} module={M_GEN} tone="ink">
          <div className="max-w-[1500px] mx-auto">
            <div className="slide-kicker text-primary text-[24px] font-bold uppercase tracking-wider mb-2">
              Curriculum Overview
            </div>
            <h1 className="slide-title text-[64px] font-extrabold text-white mb-8">
              HTML Course Roadmap
            </h1>
            <div className="grid grid-cols-4 gap-6">
              {topics.map((t) => (
                <div
                  key={t.num}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/50 transition-colors"
                >
                  <div>
                    <div className="slide-mono text-primary text-[32px] font-black mb-2">{t.num}</div>
                    <div className="text-white text-[28px] font-bold mb-2 leading-tight">{t.title}</div>
                  </div>
                  <div className="text-white/70 text-[20px] leading-snug">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </Slide>
      );
    },
  },

  // 2. What is an HTML Tag & Tag Types
  {
    id: "html-tag-anatomy",
    title: "What is an HTML Tag?",
    steps: 1,
    render: (_step, n) => (
      <Slide n={n} module={M_GEN} tone="ink">
        <div className="max-w-[1500px] mx-auto">
          <div className="slide-kicker text-primary text-[24px] font-bold uppercase tracking-wider mb-2">
            Syntax Building Blocks
          </div>
          <h1 className="slide-title text-[60px] font-extrabold text-white mb-8">
            Anatomy of an HTML Element
          </h1>
          <div className="grid grid-cols-2 gap-10">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-[32px] font-bold text-white mb-4">Standard Paired Tag</h3>
              <div className="slide-mono text-[30px] bg-black/50 p-6 rounded-xl border border-white/10 text-white mb-6">
                <span className="text-blue-400">&lt;p</span>{" "}
                <span className="text-amber-400">class</span>=
                <span className="text-emerald-400">"lead"</span>
                <span className="text-blue-400">&gt;</span>
                <span>Hello World</span>
                <span className="text-blue-400">&lt;/p&gt;</span>
              </div>
              <ul className="space-y-3 text-[22px] text-white/80 list-disc list-inside">
                <li><strong>Opening tag:</strong> tells the browser where the element begins.</li>
                <li><strong>Attributes:</strong> provide extra metadata (e.g. class, id, href).</li>
                <li><strong>Content:</strong> the text or nested elements enclosed.</li>
                <li><strong>Closing tag:</strong> contains a forward slash <code className="slide-mono text-primary">&lt;/...&gt;</code>.</li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-[32px] font-bold text-white mb-4">Self-Closing (Void) Tag</h3>
              <div className="slide-mono text-[30px] bg-black/50 p-6 rounded-xl border border-white/10 text-white mb-6">
                <span className="text-blue-400">&lt;img</span>{" "}
                <span className="text-amber-400">src</span>=
                <span className="text-emerald-400">"logo.png"</span>{" "}
                <span className="text-amber-400">alt</span>=
                <span className="text-emerald-400">"Logo"</span>
                <span className="text-blue-400">&gt;</span>
              </div>
              <ul className="space-y-3 text-[22px] text-white/80 list-disc list-inside">
                <li>Void elements cannot enclose text or child tags.</li>
                <li>No closing tag is required or allowed in modern HTML5.</li>
                <li>Examples: <code className="slide-mono text-primary">&lt;img&gt;</code>, <code className="slide-mono text-primary">&lt;input&gt;</code>, <code className="slide-mono text-primary">&lt;br&gt;</code>, <code className="slide-mono text-primary">&lt;hr&gt;</code>.</li>
              </ul>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // 3. Formatting Elements Introduction
  {
    id: "formatting-elements-intro",
    title: "Introduction to Formatting Elements",
    steps: 1,
    render: (_step, n) => (
      <Slide n={n} module={M_GEN} tone="ink">
        <div className="max-w-[1450px] mx-auto">
          <div className="slide-kicker text-primary text-[24px] font-bold uppercase tracking-wider mb-2">
            Text Semantics
          </div>
          <h1 className="slide-title text-[60px] font-extrabold text-white mb-6">
            Formatting Elements: Style with Meaning
          </h1>
          <p className="text-[28px] text-white/80 mb-10 leading-relaxed">
            HTML formatting elements communicate <strong>semantic meaning</strong> to search engines, screen readers, and browser tools.
          </p>
          <div className="grid grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
              <div className="slide-mono text-[36px] text-primary font-bold mb-3">&lt;strong&gt; &amp; &lt;b&gt;</div>
              <p className="text-[22px] text-white/80 mb-4">
                <strong>&lt;strong&gt;</strong> conveys high importance or urgency. <b>&lt;b&gt;</b> draws visual attention without extra importance.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
              <div className="slide-mono text-[36px] text-primary font-bold mb-3">&lt;em&gt; &amp; &lt;i&gt;</div>
              <p className="text-[22px] text-white/80 mb-4">
                <em>&lt;em&gt;</em> changes conversational stress. <i>&lt;i&gt;</i> represents alternate voice, technical terms, or foreign phrases.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7">
              <div className="slide-mono text-[36px] text-primary font-bold mb-3">&lt;mark&gt;, &lt;del&gt;, &lt;ins&gt;</div>
              <p className="text-[22px] text-white/80 mb-4">
                <mark className="bg-amber-400 text-black px-1 rounded">&lt;mark&gt;</mark> highlights relevance. <del>&lt;del&gt;</del> marks removed text, and <ins>&lt;ins&gt;</ins> marks inserted edits.
              </p>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // 4. Lists Beyond Displaying Items & Description Lists
  {
    id: "lists-beyond-items",
    title: "Lists Beyond Displaying Items",
    steps: 1,
    render: (_step, n) => (
      <Slide n={n} module={M_GEN} tone="ink">
        <div className="max-w-[1500px] mx-auto">
          <div className="slide-kicker text-primary text-[24px] font-bold uppercase tracking-wider mb-2">
            Structured Relationships
          </div>
          <h1 className="slide-title text-[56px] font-extrabold text-white mb-6">
            Lists Beyond Bullet Points
          </h1>
          <p className="text-[26px] text-white/80 mb-8 leading-snug">
            Lists structure navigation bars, breadcrumbs, timelines, and definition glossaries.
          </p>

          <div className="grid grid-cols-2 gap-10">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-[32px] font-bold text-white mb-2">Description List (&lt;dl&gt;)</h3>
              <p className="text-[20px] text-white/70 mb-4">Ideal for glossaries, metadata key-values, and FAQ pairs.</p>
              <div className="slide-mono text-[24px] bg-black/50 p-6 rounded-xl border border-white/10 text-white/90">
                <div className="text-blue-400">&lt;dl&gt;</div>
                <div className="pl-6 text-amber-400">&lt;dt&gt;HTML&lt;/dt&gt;</div>
                <div className="pl-12 text-emerald-400">&lt;dd&gt;HyperText Markup Language&lt;/dd&gt;</div>
                <div className="pl-6 text-amber-400">&lt;dt&gt;HTTP&lt;/dt&gt;</div>
                <div className="pl-12 text-emerald-400">&lt;dd&gt;HyperText Transfer Protocol&lt;/dd&gt;</div>
                <div className="text-blue-400">&lt;/dl&gt;</div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-[32px] font-bold text-white mb-2">Site Navigation (&lt;nav&gt; + &lt;ul&gt;)</h3>
              <p className="text-[20px] text-white/70 mb-4">The standard semantic pattern for navigation menus.</p>
              <div className="slide-mono text-[24px] bg-black/50 p-6 rounded-xl border border-white/10 text-white/90">
                <div className="text-blue-400">&lt;nav&gt;</div>
                <div className="pl-6 text-blue-400">&lt;ul&gt;</div>
                <div className="pl-12 text-white">&lt;li&gt;&lt;a href="/"&gt;Home&lt;/a&gt;&lt;/li&gt;</div>
                <div className="pl-12 text-white">&lt;li&gt;&lt;a href="/about"&gt;About&lt;/a&gt;&lt;/li&gt;</div>
                <div className="pl-12 text-white">&lt;li&gt;&lt;a href="/contact"&gt;Contact&lt;/a&gt;&lt;/li&gt;</div>
                <div className="pl-6 text-blue-400">&lt;/ul&gt;</div>
                <div className="text-blue-400">&lt;/nav&gt;</div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // 5. File Paths: Local, Remote, Relative, Absolute
  {
    id: "file-paths-and-structure",
    title: "Understanding File Paths",
    steps: 1,
    render: (_step, n) => (
      <Slide n={n} module={M_GEN} tone="ink">
        <div className="max-w-[1500px] mx-auto">
          <div className="slide-kicker text-primary text-[24px] font-bold uppercase tracking-wider mb-2">
            Asset Linking &amp; Navigation
          </div>
          <h1 className="slide-title text-[56px] font-extrabold text-white mb-6">
            Local vs. Remote &amp; Relative vs. Absolute
          </h1>

          <div className="grid grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-[24px] font-bold text-primary mb-2">Relative Path (Local)</div>
                <p className="text-[20px] text-white/80 mb-3">Resolves relative to the current file location.</p>
                <div className="slide-mono text-[22px] bg-black/40 p-4 rounded-lg text-emerald-400">
                  ./images/logo.png &nbsp;&nbsp;(Same or sub-folder)<br />
                  ../about.html &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(Up one directory)
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-[24px] font-bold text-primary mb-2">Absolute Path (Remote / Host-Root)</div>
                <p className="text-[20px] text-white/80 mb-3">Full URL or domain root slash.</p>
                <div className="slide-mono text-[22px] bg-black/40 p-4 rounded-lg text-emerald-400">
                  https://cdn.example.com/assets/img.jpg<br />
                  /static/styles.css &nbsp;(Root of domain)
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 font-mono text-[22px] leading-relaxed text-white/90">
              <div className="text-[24px] font-bold text-white mb-4 font-sans">Project Tree Example</div>
              <div className="text-amber-400 font-bold">my-website/</div>
              <div className="pl-4">├── index.html &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-white/40">&lt;-- points to ./css/style.css</span></div>
              <div className="pl-4">├── <span className="text-amber-400">pages/</span></div>
              <div className="pl-8">└── about.html &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-white/40">&lt;-- points to ../index.html</span></div>
              <div className="pl-4">├── <span className="text-amber-400">css/</span></div>
              <div className="pl-8">└── style.css</div>
              <div className="pl-4">└── <span className="text-amber-400">images/</span></div>
              <div className="pl-8">└── hero.png</div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // 6. Thank You / Questions Closing Slide
  {
    id: "thank-you-questions",
    title: "Thank You / Questions?",
    steps: 1,
    render: (_step, n) => (
      <Slide n={n} module={M_GEN} tone="ink">
        <div className="flex flex-col items-center justify-center text-center h-[720px]">
          <div className="slide-kicker text-primary text-[28px] font-bold uppercase tracking-widest mb-4">
            Course Completion
          </div>
          <h1 className="slide-title text-[96px] font-black text-white mb-6">
            Thank You!
          </h1>
          <p className="text-[36px] text-white/80 max-w-[800px] leading-relaxed mb-12">
            Questions, feedback, or ready to build your next web project?
          </p>
          <div className="flex gap-6">
            <div className="px-8 py-4 rounded-xl bg-primary text-white text-[24px] font-bold shadow-lg shadow-primary/30">
              Open Q&amp;A Session
            </div>
            <div className="px-8 py-4 rounded-xl bg-white/10 border border-white/20 text-white text-[24px] font-semibold">
              Review Practice Exercises
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
];
