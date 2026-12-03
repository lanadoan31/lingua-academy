# Lingua Academy — Carnet de Paris V3.1
Approved design handoff for Claude Code

## Authoritative files
- `mockups.html`: approved visual reference, 14 light/dark mobile previews. Open in a browser.
- `styles.css`: complete replacement stylesheet, including embedded SVG decoration and V3.1 typography. Compare against the current production CSS and merge any newer functional rules rather than blindly overwriting them.
- `google-fonts.html`: font family and weight declaration; production must self-host licensed font files or use suitable offline fallbacks. No font binaries are supplied.
- `DESIGN-SYSTEM.md`, `V3.1-NOTES.md`: specifications. V3.1 typography and V3 notebook artwork override earlier guidance.
- `artwork/`: editable original SVGs (already embedded in styles.css; not needed at runtime).
- `contrast-audit.csv`: inherited palette contrast checks, not an axe report.
- `tokens.css`, `component-overrides.css`, `notebook-artwork.css`, `typography-fix.css`: optional modular references. Do NOT append these on top of the complete styles.css.

## Implementation instructions
Read `CLAUDE-IMPLEMENTATION.md` and execute it in the existing application repository. Extract this package to `docs/design/carnet-de-paris-v3.1/` or another accessible local folder. Do not deploy the preview HTML as the application.

## Validation status
V3 phone mockups passed overflow checks at 390px before the typography update. V3.1 font coverage was checked for locally available Noto fonts, but actual Be Vietnam Pro rendering, fresh V3.1 layout checks, cross-platform font rendering and full application axe/regression testing remain outstanding.
