# Design: Anthurium Archive

The locked system. Pages share it; change it on purpose — the file is the rule. Product truth lives in `PRODUCT.md`.

## System
- Genre: editorial archive, a collector's ledger on warm paper
- Theme: Warm Paper (replaced Hedgerow on 2026-12-03). Light, warm cream ground; the plants supply the colour, the page does not compete
- Green lives in the ink and in the one primary action, never as a page-wide wash
- Voice: a ledger, not a magazine. Headings are bold Korean gothic (Noto Sans KR 700, tight tracking) so Hangul and Latin in one title share one face; Prata survives only in the wordmark
- Shapes: Split on `/` (head + one featured photograph, then a strip of recent specimens, then the recent log of dated events); Banner on `/specimens` (head, then the list newest first); Stage on a specimen record; plain app screens on `/dashboard`, `/auth`, `/collection` (to be retired; no design investment)

## Tokens
`src/app/tokens.css` is the source of truth. The roles:
```css
:root {
  color-scheme: light;
  --color-paper: oklch(95.5% 0.017 82);  --color-paper-2: oklch(92.5% 0.02 80);  --color-paper-3: oklch(89% 0.024 80);
  --color-ink: oklch(23% 0.028 155);  --color-ink-2: oklch(35% 0.025 150);  --color-muted: oklch(47% 0.025 110);  --color-rule: oklch(85.5% 0.02 82);
  --color-accent: oklch(41% 0.085 155);  --color-accent-2: oklch(34% 0.075 155);  --color-accent-ink: oklch(97% 0.012 85);  --color-focus: oklch(48% 0.11 155);
  --color-error: oklch(50% 0.16 27);  --color-success: oklch(45% 0.1 150);
  --color-mat: oklch(92% 0.008 88);
  --font-display: "Noto Sans KR", "Manrope", ui-sans-serif, system-ui, sans-serif;  --font-wordmark: "Prata", Georgia, serif;  --font-body: "Manrope", "Noto Sans KR", ui-sans-serif, system-ui, sans-serif;  --font-outlier: "IBM Plex Mono", ui-monospace, monospace;
  --radius-card: 0;  --radius-pill: 999px;  --radius-input: 0;  --rule-hair: 1px;  --shadow-card: none;
}
```
- Measured contrast on every public page and the login screen: the lowest text pair is 5.97:1 (muted on paper); body ink is about 15:1.
- `--display-weight: 700`, `--tracking-display: -0.025em`, heading line-height 1.2 (Hangul fills the em box). Record titles use `--text-display-s`.
- `--color-accent` is spent on the primary button, checkboxes and the focus ring only. Links underline in their own colour at 40%; hover and secondary controls use ink, not accent.
- Spacing, type scale, easings and durations live in `tokens.css`. Korean text sets `word-break: keep-all`; Body Latin runs in Manrope with Hangul in Noto Sans KR; headings are Noto Sans KR for both scripts; Prata is the wordmark (header brand, footer line, printed label). All loaded from Google Fonts in `layout.tsx`. `--font-outlier` is for real code only (`<code>` in setup notes).

## Controls
- Primary: deep leaf green fill (`--color-accent`) with paper text · pill · 48px on public pages, 40px on app screens
- Secondary: 1.5px `--color-ink-2` outline, ink text, `--color-paper-2` on hover · same radius and height
- Inputs: square, 1px `--color-muted` border on `--color-paper-2`, an inset `--color-focus` ring
- The header nav marks the current section with `aria-current="page"` (underline, ink). Public nav carries only 보유 개체; the admin routes are reachable by URL, not advertised
- Header stays one row at every width

## Surfaces
- Header band in `--color-paper-2`; hairlines in `--color-rule` between rows, `--color-muted` where sections part; no shadow, no gradient, radius 0 on wells, photographs and inputs
- Photographs square and true colour — no grading filter — mounted on a `--color-mat` passe-partout (image inset 3%) so black-backdrop and white-wall shots read as one set; a 1px ink ring at 10% on the print; a caption names the plant
- Footer is one quiet line: wordmark plus the sentence, no display-size sign-off
- Numbers are said in a sentence, not shown as a stat row (no hero metrics)

## Layout rules
- `/specimens` and the home strip list specimens newest first (`getSpecimensNewestFirst`: the reverse of `data/collection.json`, which is appended in arrival order)
- Index card: photo, name, Latin label, kind and provenance meta, lineage only when it differs from the label, first sentence of the note. Below 40rem the list runs two across and keeps photo, name, Latin label and two meta items
- Meta items part with a 1px rule on each item's leading edge, clipped by the list, so a wrapped line never starts with a rule
- The list head is a quiet "최근 들인 순" note; counts live only in the home sentence
- Record page: section heads at `--text-2xl`; below 60rem the cover photo comes first; below 40rem a long note (140+ chars) clamps to 4 lines with a 더 보기 toggle (`ClampedNote`); the "보유 사진" section appears only when there is more than the cover, and a lone extra photo caps at 32rem; event rows read date · kind · text, and the kind column drops when every event is a 메모; long notes stop at 65ch
- Home ends on 최근 기록: the latest dated events across the collection (`getRecentEvents`), date · specimen link · summary

## Motion
- Still; state only over `--dur-micro` and `--dur-short`; no reveal; under reduced motion everything ends at once (`base.css`)

## Exports
`tokens.css` in this project.
