# Architecture

The initial project contained one Astro starter route, two starter icons and Astro’s strict TypeScript configuration. Keep the strict preset and static output. The current page needs no client JavaScript, framework integration or server adapter.

## Source boundaries

| Path | Responsibility |
| --- | --- |
| src/pages | Map URLs to layouts and compose page sections. |
| src/layouts | Own document markup, metadata and global CSS imports. |
| src/components | Render semantic, reusable Astro markup. Import component CSS here. |
| src/data | Store typed content. The site module owns the identity and motto. |
| src/styles | Separate tokens, global rules and component styles. |
| public | Serve unprocessed assets at stable URLs. |
| scripts | Keep build preparation outside the rendering code. |

Keep rendering expressions simple. Put reusable transformations in pure TypeScript modules under `src/lib/` when needed. Add browser behavior under `src/scripts/` only for interactions that need JavaScript. Keep private values out of rendered markup and public assets.

## Local development and CI

Run `npm ci` with the Node version specified in package.json. Start the development server with `npm run dev`.

The predev and prebuild hooks run scripts/fonts.sh. A fresh checkout needs a POSIX shell, curl, unzip, shasum and access to Fontshare. The script verifies the downloaded WOFF2 against a pinned SHA-256 digest and caches it with the license under public/fonts. Review upstream changes before updating the digest. Keep these files out of Git because the bundled ITF Free Font License restricts redistribution through repositories. Deploy the site with its self-hosted webfont.

Run these checks before merging.

1. `npm run lint` checks source and Astro configuration with Biome. Full HTML parsing lets Biome recognize template references in Astro files.
2. `npm run check` checks Astro templates and strict TypeScript.
3. `npm run build` generates static HTML and external stylesheets in dist.
4. `npm run preview` serves the production output for visual review.
