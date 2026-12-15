<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project decisions
- Slides are real React components in `src/slides/` (1920×1080 canvas, scaled to fit), styled in the ITI identity. Each slide has a unique, never-reused `id` and `steps` (animation builds). The deck order is `src/slides/manifest.ts` (modules listing slide ids; an entry may list only some `builds`); `FRAMES` flattens it into one page per build. `?slide=N` always means frame N of the ORIGINAL deck via the frozen `src/slides/legacy-frames.ts` (never edit it); the canonical link is `?s=<id>&step=<n>`. Never change `steps` of an existing slide or reuse an id. New slides go in a slide array registered in `slides.tsx` and listed in `manifest.ts`. Run `npx vitest run` (content fingerprint of the original 221 frames) and `python3 scripts/overflow-scan.py` after changes. The deck is ONE continuous presentation: modules are groupings, not separate decks.
