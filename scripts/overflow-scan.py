#!/usr/bin/env python3
"""Overflow scan for the whole deck (every frame, original and new).

Starts the Vite dev server, opens the print view (`/?print=1`, one 1920x1080 page per frame) in
headless Chromium and reports, per frame, content that:
  - extends beyond the slide's content area (below the footer line or past the right edge), or
  - is clipped by an ancestor with `overflow` set (text cut off inside a card or box).
Decorative background art (img with empty alt, svg) is ignored.

Usage (from the repository root):
    python3 scripts/overflow-scan.py            # prints a summary, exit code 1 if any issue
    python3 scripts/overflow-scan.py --json out.json

Needs: Python 3 with `playwright` (and a Chromium it can launch), and the project's dependencies
installed (`bun install`). Set PLAYWRIGHT_BROWSERS_PATH if Chromium is not in the default place.
"""
import argparse, json, os, subprocess, sys, time, urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PORT = 5198

JS = """
() => [...document.querySelectorAll('.print-slide')].map((page, index) => {
  const slide = page.querySelector('.slide-content') || page;
  const sr = slide.getBoundingClientRect();
  const box = [...slide.querySelectorAll('div')].find(
    d => d.className.includes('bottom-[100px]') && d.className.includes('top-[150px]'));
  if (!box) return { frame: index + 1, issues: [] };
  const br = box.getBoundingClientRect();
  const issues = [];
  const clippedBy = (el) => {
    const r = el.getBoundingClientRect();
    for (let a = el.parentElement; a && a !== slide; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        const ar = a.getBoundingClientRect();
        if (r.right > ar.right + 3 || r.bottom > ar.bottom + 3 || r.left < ar.left - 3) return true;
      }
    }
    return false;
  };
  for (const el of box.querySelectorAll('*')) {
    if (el.tagName === 'IMG' || el.closest('svg')) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.opacity === '0' || cs.visibility === 'hidden') continue;
    const text = (el.textContent || '').trim().slice(0, 40);
    if (r.bottom - br.bottom > 2 || r.right - br.right > 2)
      issues.push({ kind: 'outside-content-area', tag: el.tagName, text });
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasText && clippedBy(el)) issues.push({ kind: 'clipped', tag: el.tagName, text });
  }
  return { frame: index + 1, issues: issues.slice(0, 5), count: issues.length };
})
"""


def start_server():
    env = dict(os.environ)
    proc = subprocess.Popen(
        ["npx", "vite", "--port", str(PORT), "--host", "127.0.0.1", "--strictPort"],
        cwd=ROOT, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(90):
        try:
            urllib.request.urlopen(f"http://127.0.0.1:{PORT}/", timeout=2)
            return proc
        except Exception:
            time.sleep(1)
    proc.kill()
    sys.exit("The dev server did not start.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--json", help="write the full result to this file")
    args = parser.parse_args()
    server = start_server()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page(viewport={"width": 1920, "height": 1080})
            page.goto(f"http://127.0.0.1:{PORT}/?print=1", wait_until="networkidle")
            page.wait_for_selector(".print-slide")
            page.wait_for_timeout(2000)
            result = page.evaluate(JS)
            browser.close()
    finally:
        server.kill()
    flagged = [r for r in result if r.get("count")]
    print(f"frames scanned: {len(result)}; frames with issues: {len(flagged)}")
    for r in flagged:
        print(f"  frame {r['frame']}: {r['count']} issue(s), e.g. {r['issues'][:2]}")
    if args.json:
        Path(args.json).write_text(json.dumps(result, indent=1))
    sys.exit(1 if flagged else 0)


if __name__ == "__main__":
    main()
