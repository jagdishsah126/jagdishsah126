# Jagdish Sah — Portfolio (Swarm)

Personal site for Jagdish Sah: computer engineering student at IOE WRC Pokhara,
NEPSE analyst, and builder of data-driven systems.

One page, seven sections, no backend. The first load is rebuilt in front of the
visitor by a small crew of cursors.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, static) |
| UI | React 18 + TypeScript, no CSS framework |
| Styling | One global stylesheet (`src/app/globals.css`) |
| Backdrop | Custom canvas starfield with a pre-painted nebula |
| Type | Space Grotesk + JetBrains Mono, loaded from Google Fonts |

Build output is a single static route — no server logic, no database, no API
calls at runtime.

## Getting started

```bash
npm install     # install dependencies
npm run dev     # http://localhost:3000
```

Other scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run build       # production build
node scripts/check-swarm.mjs   # verify the production HTML and homepage handoff
npm start           # serve the production build on :3000
```

> Do not run `npm run build` while `npm run dev` is running. Both write to
> `.next/`, and a build landing under a live server leaves it serving a stale
> asset manifest — the page then loads with no stylesheet.

## Sections

| Section | What it holds |
| --- | --- |
| Hero | Portrait with three interactive cursor previews, CV, introduction and project count |
| About | Origin story, motto, principles, father tribute, AI philosophy, living status, education and credentials, languages |
| Systems | Flagship pipeline with a four-layer anatomy explorer, plus two product cards |
| Matrix | Searchable project list with filters, expandable technical notes, permalinks and public links |
| NEPSE | Market methodology — trading horizon, four principles and the V2 engine vision |
| Spaces | The four GitHub dimensions and social links, styled uniformly |
| Contact | Email with copy-to-clipboard, mailto, social links and coordinates |

## Project structure

```
src/
  app/
    layout.tsx      metadata, JSON-LD, fonts, build effect
    page.tsx        section composition and footer
    globals.css     the entire design system
  components/
    CosmicCanvas.tsx   starfield backdrop
    NavDock.tsx        floating navigation with mobile menu
    Hero.tsx           hero block
    About.tsx          profile, status and education
    Flagships.tsx      flagship systems
    Matrix.tsx         filterable project grid
    Nepse.tsx          market methodology
    Dimensions.tsx     GitHub spaces and social links
    Contact.tsx        contact card
    Reveal.tsx         scroll-in wrapper
  data/
    portfolio.ts    all copy, projects, spaces, stats, filters
public/
  media/            portrait, avatar and social card
  vendor/           third-party script
```

## Editing content

Almost everything visible is data, not markup. `src/data/portfolio.ts` holds the
profile block, social links, stats, principles, now status, credentials,
education, NEPSE methodology, the project list, the four GitHub spaces and the
filter groups. Add a project by appending to `PROJECTS`; it appears in the Matrix
grid and, if it carries a category already in `FILTERS`, under that filter too.

Press `/` to focus project search. Each project ID doubles as a shareable
fragment, for example `/#project-zara`. Omit `githubUrl` for private projects.
The preview buttons in `Hero.tsx` reference existing project IDs and local media.
The canteen demo waits for a Play action when reduced motion is enabled.

Colour, spacing and type live as custom properties at the top of
`src/app/globals.css`:

```css
--gold: #d8b45a;      /* primary metal */
--silver: #c9d4e3;    /* secondary metal */
--blue-bright: #6ec6ff; /* electric accent */
--bg: #04060d;        /* deep space navy */
```

## The page-build effect

On load a crew of cursors draws the page, then hands it over. It rebuilds on
every load, including refreshes, and steps aside under these conditions:

| Situation | Behaviour |
| --- | --- |
| `?nobanna` in the URL | skipped entirely |
| OS "reduce motion" enabled | skipped entirely |
| Build stalls or a tab is throttled | on-screen elements are revealed by the stuck-element guard |

Tuning lives on the script tag in `src/app/layout.tsx`: `data-speed` (1 is the
library default, this site runs slightly faster), `data-agents` (number of cursors),
`data-max-layers` (how many elements animate) and `data-max-wait` (seconds per
element before it is shown anyway).

## Accessibility and fallbacks

- Skip link, focus-visible rings and semantic landmarks throughout.
- Scroll reveals never hide content permanently: print styles and
  `prefers-reduced-motion` both force everything visible.
- The starfield pauses when the tab is hidden and paints one static frame for
  reduced-motion visitors.
- The navigation dock is an anchor list with active-section state and a mobile menu
  button (`aria-expanded`, Escape to close); the project filters are real buttons
  with `aria-pressed`; the layer explorer supports arrow keys; the copy action
  announces its result to screen readers.
- Security headers (`nosniff`, referrer policy, permissions policy, HSTS) are
  configured in `next.config.ts`.

## Deployment

The output is static, so any host works. On Vercel, import the repository and
accept the defaults; `npm run build` is detected from `package.json`. The site
is also happy behind any Node host running `npm start`.

Content assumes the alternate domain `swarm.jagdishsah.com.np`; update `siteUrl`
in `src/app/layout.tsx` if that changes, since metadata and JSON-LD both read it.
