# Planning files (kept for reference)

Generated during the analysis phase, before implementation:

- `validation_report.txt`: scripted validation of the proposed deck order (38 checks, all passing).
- `manifest_proposal.json`: the proposed order list. The implemented order is `src/slides/manifest.ts`.
- `legacy_table.json`: the original 221 frames (frame number → slide id, build, title).
- `validate.py`: the script that produced them. It reads two extracts of the original slide source
  (`slides.json`, `raw.json`) that are not stored here, so it is a record, not a re-runnable tool.
  The tests in `src/test/` are the maintained checks.
