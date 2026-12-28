# Architecture

Keep Astro’s strict TypeScript preset and static output. The portfolio needs no client JavaScript, framework integration or server adapter.

## Source boundaries

| Path | Responsibility |
| --- | --- |
| src/pages | Map URLs to layouts and compose page sections. |
| src/layouts | Own document markup, metadata and global CSS imports. |
| src/components | Render semantic, reusable Astro markup. Import component-specific CSS here. Pages import stylesheets that also style their surrounding composition. |
| src/data | Store typed content. The site module owns the identity and motto. |
| src/styles | Separate tokens, global rules and component styles. |
| public | Serve unprocessed assets at stable URLs. |
| scripts | Keep build preparation outside the rendering code. |

Keep rendering expressions simple. Put reusable transformations in pure TypeScript modules under `src/lib/` when needed. Add browser behavior under `src/scripts/` only for interactions that need JavaScript. Keep private values out of rendered markup and public assets.

## Local development and CI

Run `npm ci` with the Node version specified in package.json. Start the development server with `npm run dev`.

The predev and prebuild hooks run scripts/fonts.sh. A fresh checkout needs a POSIX shell, curl, unzip, shasum and access to Fontshare. The script verifies the downloaded WOFF2 against a pinned SHA-256 digest and caches it with the license under public/fonts. On cache hits, the script verifies the same digest and requires a non-empty license file. A failed check stops development or build startup. Review upstream changes before updating the digest. Keep these files out of Git because the bundled ITF Free Font License restricts redistribution through repositories. Deploy the site with its self-hosted webfont.

Run these checks before merging.

1. `npm run lint` checks source and Astro configuration with Biome. Full HTML parsing lets Biome recognize template references in Astro files.
2. `npm run check` checks Astro templates and strict TypeScript.
3. `npm run build` generates static HTML and external stylesheets in dist.
4. `npm run preview` serves the production output for visual review.

## Homepage

The introduction occupies the middle row of a three-row grid. Navigation spans the grid and shares its rows via CSS subgrid, keeping links clear of the introduction as text wraps. The navigation container passes pointer events through to the introduction so the text remains selectable. Only the links receive pointer events. The destinations in `src/data/home.ts` link to the four interior pages.

Below `48rem`, the homepage intentionally hides the introduction description visually to keep the mobile composition compact. The description stays in the accessibility tree. The name, role and motto remain visible.

## Page transitions

The homepage, /what-i-do/, /my-journey/, /what-i-build/ and /find-me/ are static documents linked by native anchors. Astro’s ClientRouter can manage same-document swaps, but these pages need no client state or navigation hooks. Cross-document CSS View Transitions keep history, direct entry and navigation available without scripts. No TypeScript navigation handler is needed.

InteriorLayout shares the atmosphere, wordmark, home link and introduction across interior pages. All pages load src/styles/transitions.css. Each implemented destination defines its transition key in src/data/home.ts. A shared name pairs the label span with the heading, excluding the link’s hit area. Separate snapshots move the decorative atmosphere behind the fading page content. Keep each transition name unique within its document. Browsers without cross-document transitions and visitors requesting reduced motion use ordinary page loads.

## Metadata and branding

BaseLayout resolves canonical and social URLs against Astro.site. The homepage supplies its introduction description and InteriorLayout uses each page’s subtitle. Keep public asset paths and preview dimensions in src/data/site.ts. The SVG uses Satoshi outlines and the ICO contains 16px and 32px renders. Regenerate the static social PNG when the identity, role, motto or palette changes.
