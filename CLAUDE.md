# CLAUDE.md — Kamyar's portfolio

Personal portfolio of Kamyar Yazdanpanah (Senior Product Designer). Live at https://kamyaryp.github.io/Portfolio/ (GitHub Pages, `main`).
No build step, no dependencies: everything lives in `index.html` (styles and scripts inline), plus `portrait.js` and `fonts/`.

## How Kamyar works (follow these)

- **Language:** he usually writes in Persian; reply in the language of his message.
- **Git:** edit the files in this repo directly. He reviews and commits/pushes himself in GitHub Desktop.
  Don't commit or push unless he asks. Before editing, check `git status`/`git diff`: he sometimes edits too, so merge, never overwrite.
- **No published copies:** don't publish the site anywhere else (no artifacts, no hosted previews).
- **Copy:** don't change user-facing text without asking, and avoid adding new text. Rendering fixes and code comments are fine.
- **Experiments:** when he asks for a standalone version ("separate HTML, not on the repo"), build it as its own file outside the repo
  and only merge into `index.html` when he says so.
- **Verify visually** before reporting: screenshot the affected page at desktop (1440×900), tablet (820) and phone (390),
  at deviceScaleFactor 2 for anything he'll look at. Check the console for errors. The intro animation runs ~8 s on load, so wait ~9 s
  (or navigate straight to the hash) before capturing. Block `fonts.googleapis`/`fontshare` in headless runs if they hang.
- **Responsive and resize:** test a resize cycle (1440 → 600 → 375 → 1440, also after scrolling). A past bug had the About stat cards
  jump over the map after resizing.

## Pages (hash routes)

`#work` (home), `#about`, `#contact`, `#djoid` (case study). Views are `<div class="view" id="view-…">`, toggled by the router
(`/* Pages: … */` script). A `viewchange` event fires on switch; About modules re-fit on it.

## Design system (see `:root` near the top of `index.html`)

- Dark, warm near-black ground. Tokens: `--ink-950…600`, `--stone-400/300/100`, `--ash-300`, `--taupe-400`, `--signal` (#FF5B1F, the one accent).
  Semantic aliases: `--bg --surface --surface-2 --line --fg --muted --accent --accent-2 --faint --well`. Shared shadow: `--shadow-soft`.
- Type: General Sans (Fontshare, 300/400/500) for display/body; Commit Mono (self-hosted, `fonts/`) for labels, tags, card titles, durations.
  The `Geist*` files in `fonts/` are no longer used.
- Typography rules live in the block `/* ---------- Typography, after aonnoysengupta.com ---------- */` at the end of `<style>`; it overrides earlier rules.
- **Casing:** no `text-transform` anywhere; text shows exactly as written in the source. **Every label is Title Case**: titles, headings, tags, facts, buttons, links, captions, table heads, chips ("Tehran, On-Site", "View Case Study", "Q-Commerce"; both halves of a hyphenated word; small words like of/for/in/the stay lowercase unless first or last). Full sentences, descriptions and the personas' bullet phrases stay in sentence case. Brands keep their own spelling (monday.com, algoriddim).
- Card titles read like code comments (`// Users Reached`).
- About cards are solid `--bg` with `--shadow-soft` (the old backdrop-blur glass was removed: it left a dark rim).

## The visual language ("the map's language")

Everything animated on About shares one look, set by the map: **fine dots on an even grid + hairline (1 px) line work + a faint, edgeless
gaussian glow + quiet motion** (slow pulses, a dash travelling a line, a ring running out when something "lands"). Monochrome cream
(`#ECE8E1` on `#0E0D0C`) except brand colours in company logos. No glitter (no random sparkling dots), no pixel-art blockiness,
no hard glow edges. Respect `prefers-reduced-motion` (hold the first frame). Animations run only while on screen (IntersectionObserver), ~30 fps.

## About page modules (in `index.html`)

| Module | Where | Notes |
| --- | --- | --- |
| Dot map | script `/* About: dot map on the Natural Earth projection… */` | Particles on a 3–4 px screen grid over land/sea masks (Natural Earth I projection, frame 130°W–70°E, 70°N–36°S). Day/night terminator (a day per 60 s, wide eased dusk), town lights at night, clouds (coarse 1.5° grid, pushed by page scroll), worked countries brighter with a slow pulse, coast + worked-border hairlines cached to an offscreen canvas. Routes from Tehran: quadratic arcs, a few tiny dashes on a faint glow, a ring through the dots on arrival. Tehran = line-art four-point star with a turning dotted ring. Geo data (`LAND`, `WORKED`) is inlined, delta-encoded at 0.1°; regenerate with `tools/map-geo/prep.js`. |
| Map pinning/crop | same script, `fit()` | The map is `position: fixed` (pinned) and the page scrolls over it. Crop: Berlin's label 32 px under the top bar; stat cards ≥48 px under Atlanta's label and ≥32 px under the lowest label (Dubai); `.about-stats` gets a negative margin-top. Raster only as tall as a window can show. Labels hide ≤640 px, subtitles hide ≤900 px. |
| Map labels | `.xmap__label` | HTML cards. Positions are snapped to whole pixels in JS (their CSS translate is folded into left/top) — fractional positions made the right-hand labels blurry. Line heights are whole px (20/17) for the same reason. |
| Stat icons | `<canvas class="stat__icon" data-icon=…>`, script after pixelfx | 48 px canvas at dpr: users, products, domains, countries, years. Hairline outlines + 3 px dot fill + small dash/ring motion. |
| Stat numbers | `.stat__num` | General Sans 400. |
| Experience timeline | `/* Experience timeline… */` | Rows from the `roles` array (company, `loc`, role, focus, start/end). Quarter squares: solid UI, idle squares share one style. Company logos: `LOGOS` (pixel PNG data URLs, 3 image px per art px; no high-res sources in the repo), rendered by `stipple()` as clean shapes (silhouette smoothed with Chaikin, clipped) in brand colours, a fine dot grid through the mark with a slow wave, brand-colour tile with an even dot grid and hairline rim. |
| Product domains | heat map, `/* ---- Domains as a heat map, drawn in the map's language… */` | Squarified panels (area = share), each filled solid with its brand colour (a faint wash looked disabled to him), dots at the map's spacing (each panel has its own grid, centred so opposite margins match; he chose this over one shared grid), hairline rounded outline. One text colour for the whole section, near-black `--bg` (he doesn't want mixed text colours): every `base` colour must carry it at ≥4.5:1 (WCAG AA), so red and blue are lighter tones of the brand colours. Those two (`#FE1B38`, `#5B80FE`) are fixed; the other twelve all sit at the blue's contrast with the text, 5.5:1, so no panel looks lighter or heavier than the rest. Panels that touch must be clearly different colours at every width (blue next to violet read as the same). Design System has the fourth-largest share (level with UI Assets and Landing Pages). Dots, pulse, weather and rings are lighter than the fill, so they never cost contrast. Every outline is a deeper tone of the panel's own colour (he doesn't want white strokes). Current domains (`current: true`) have the map's slow pulse. Dots run under the titles (no cleared field: he disliked the dark hollow). Cream dashes run the seam wires on a faint glow; landings send a ring through the dots. Small panels show a code + tooltip. |
| Skills | separate `<script>` (`/* Skills, from LinkedIn… */`) | Read-only node graph, top-to-bottom, parent/child skills. |
| Certifications | separate `<script>` | 8 Uxcel certificates in a draggable stack. |

`pixelfx` (MIT, inlined as `PFX`) is now only used by the unused `'chip'` / `'grid'` domain views (`DOMAINS_VIEW = 'heat'`); the map, stat icons, logos and heat map don't use it.

## Housekeeping notes

- Keep code comments accurate when you change behaviour (several older comments describe earlier pixel-art versions).
- Prefer plain CSS/JS in `index.html`; no frameworks or build tools.
- The previous working sessions also refreshed a zip at `C:\Users\kamya\Downloads\kamyar-portfolio.zip`; ask Kamyar whether he still wants that.

## Open threads

- Logos would be fully smooth with real SVG/PNG sources (offer to swap them in if he provides them).
- The map figure's `aria-label` still says "Pixel map of work locations…" (copy change: ask first).
- Product domain names now show as written (e.g. "E-Commerce", "UI Assets"); they used to be forced uppercase. If he wants caps back, scope it to `.heat-name` only.
