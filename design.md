# Design: Anthurium Archive

The locked system. Pages share it; change it on purpose — the file is the rule. Product truth lives in `PRODUCT.md`.

## History
- 2026-11 Hedgerow (Hallmark) → 2026-12-03 Warm Paper (impeccable) → **2026-12-07 tasteskill 2.5 redesign** (this file).
- The public pages (`/`, `/specimens`, `/specimens/[slug]`) run on the tasteskill kit. The app screens (`/dashboard`, `/auth`, `/collection`, to be retired) keep the old Warm Paper CSS (`src/app/globals.css`, `tokens.css`, `base.css`).

## Structure
- Two root layouts: `src/app/(archive)/layout.tsx` (kit) and `src/app/(manage)/layout.tsx` (old CSS). Moving between them is a full page load.
- The kit is copied unchanged into `public/assets/` (system, motion, layout, moments core, word-highlight). Never edit those files; page CSS goes in `public/archive/archive.css` (palette `:root` block first, then page rules).
- Kit scripts load after hydration (`src/components/archive/kit-scripts.tsx`) so the kit's DOM changes never fight React. Public links are plain `<a>` (full page loads), so the kit starts again on every page; the ESLint override in `eslint.config.mjs` says why.
- `.taste-skill/` (gitignored) holds the deal history, the gate state and the waivers.

## The deal (tasteskill, dealt, not chosen)
- Kind: product (site-kind other): photographs, flat colour, type; no effects, grounds or loops.
- Hero `product`: head row (h1 left, lead and buttons right), then one photograph edge to edge down to the fold. The photograph is a 2560×1024 band cut from the original (`public/archive/hero-zara-michelle.jpg`).
- Palette `moss-sand` (putty ground #ddd6c6, olive action #4f6238, warm near-black ink #2a2a26). Type `fraunces`: Fraunces / Figtree for Latin, Noto Serif KR / Noto Sans KR behind them for Hangul; headings 400.
- Nav `nav-mega` (보유 개체 opens the panel), close `close-type`, footer `footer-dark`, rhythm `dark-band` (the pair section), buttons `arrow`, radius soft. The mark is the owner's own logo (`public/brand-mark.png`, masked in the text colour), never the kit's dealt mark.
- Moment `word-highlight` on the 기록 원칙 statement. Composition `pair` in the dark band.

## Home, one section per screen
hero (1) · 보유 개체 range, eight tiles in two groups (2) · 기록 원칙 statement moment (1) · 개체마다 기록 페이지 하나, the pair on the dark band (1) · 최근 기록, rows beside a photograph on the 7/5 split (1) · footer.closing, the close and the dark footer (1).

## List and record pages
Archive pages flow at their own length (`main > .archive`, outside the kit's screen rule): a data list is not a landing page. They share the nav, tokens, tiles, spec rows, the 7/5 split and the dark footer. The main action `보유 개체 보기` reads the same in the nav, the hero, the close and the phone bar.

## Copy
- Main action: 보유 개체 보기. Lineage is written only as the label or seller wrote it (`PRODUCT.md`).
- No captions under photographs; names sit inside tile padding. All photographs are the owner's own.
