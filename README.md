# Coffeeshop Company® India — Editorial Redesign Prototype

A multi-page React (Vite) prototype designed in a **"Vienna Coffeehouse meets Modern Editorial"** art direction for Coffeeshop Company® India.

## Tech Stack
- **React 18 + Vite 6 + React Router 6** (`Home`, `About`, `Menu`, `Stories`, `Story Detail`, `Franchise`, `Contact`)
- **Typography**: `Playfair Display` (editorial serif headings) paired with `Plus Jakarta Sans` (modern UI & body copy)
- **Tailwind CSS** + CSS custom properties (`--espresso`, `--roast`, `--crema`, `--milk`, `--brass`, `--berry`, `--ink`)
- **GSAP + ScrollTrigger** (split-line heading masks, clip-path image reveals, scrubbed word-fill statement, desktop horizontal scroll, animated counters, hero & gallery parallax, magnetic buttons)
- **Lenis** smooth scrolling (automatically disabled when `prefers-reduced-motion: reduce` is enabled)
- **Framer Motion** for route curtain transitions, mobile menu overlay, lightbox, and sliding menu tab indicator

## Folder Structure
```text
public/images/         # Locally stored brand photos & WebP photography (zero hotlinks)
src/
  components/          # WelcomeScreen, Header, MobileMenu, CustomCursor, Footer, PageTransition, EditorialPrimitives
  data/content.js      # Single source of truth for all copy, brand constants, menu & stories
  hooks/               # useLenis, useReducedMotion, usePageMeta
  pages/               # HomePage, AboutPage, MenuPage, StoriesPage, StoryDetailPage, FranchisePage, ContactPage
  sections/            # 9 modular Home page editorial sections
  styles/index.css     # Design tokens, editorial typography, film-grain texture, print rules
```

## Notes for Client Review
- **Countries Count**: Set once in `BRAND_STATS_CONFIG.COUNTRIES_COUNT` inside `src/data/content.js` (default `11`, resolving the legacy site's 9 vs. 11 mismatch).
- **Menu Items**: Confirmed signatures (`Dark Choco Late`, `Cappuccino`, `Blueberry Burst Muffin`) are flagged `placeholder: false`. Additional Viennese-style entries are marked `placeholder: true` in `src/data/content.js` for client sign-off.
- **Forms**: Both the Franchise Enquiry and Contact forms perform full inline validation and log submissions to the browser console (ready to wire to a CRM or API endpoint).

## Run Locally
```bash
npm install
npm run dev
```

## Build & Deploy
```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to **Vercel**, **Netlify**, or **Cloudflare Pages**. Configure SPA fallback rewrites (`/* -> /index.html`) so direct routes such as `/franchise` or `/stories/embracing-the-me-moment` resolve cleanly.
