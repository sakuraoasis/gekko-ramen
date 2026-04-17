# Changelog — Gekkō Ramen

Format: `[YYYY-MM-DD] vX.X — Description`
One line per change. Newest entry at the top.

---

## [2026-04-16] v1.1 — Mobile nav hardening + design system improvements
- Body scroll lock added to mobile nav (iOS Safari fix)
- Escape key closes mobile menu and language dropdown
- `aria-expanded` added to hamburger button
- `HalalMark` component created — used in About and Access pages
- Arabic body text readability: 16px / line-height 2 in globals.css
- Japanese body text readability: 15px / line-height 1.9 in globals.css

## [2026-04-03] v1.0 — Initial build
- Site scaffolded with Next.js, Tailwind CSS, App Router
- Pages: Home, Menu, About, Access
- Languages: EN, JA, AR, ID (RTL support for Arabic)
- Halal branding: typographic mark treatment, no badge/pill UI
- SEO: metadata, JSON-LD Restaurant schema, sitemap, robots.txt
- Demo site — primary template for new halal multilingual builds
