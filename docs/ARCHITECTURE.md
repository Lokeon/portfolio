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

Local development and CI use Node.js 26 LTS. The `.nvmrc` file selects the major version, and `engines.node` in `package.json` declares support for all 26.x releases. Keep both files and the root package metadata in `package-lock.json` aligned when changing major versions.

With nvm, run `nvm install` on first setup and `nvm use` when returning to the project. Run `npm ci` to install dependencies. Start the development server with `npm run dev`.

The predev and prebuild hooks run scripts/fonts.sh. A fresh checkout needs a POSIX shell, curl, unzip, shasum and access to Fontshare. The script verifies the downloaded WOFF2 against a pinned SHA-256 digest and caches it with the license under public/fonts. On cache hits, the script verifies the same digest and requires a non-empty license file. A failed check stops development or build startup. Review upstream changes before updating the digest. Keep these files out of Git because the bundled ITF Free Font License restricts redistribution through repositories. Deploy the site with its self-hosted webfont.

Run these checks before merging.

1. `npm run security:audit` checks production and development dependencies for known vulnerabilities.
2. `npm run lint` checks source and Astro configuration with Biome. Full HTML parsing lets Biome recognize template references in Astro files.
3. `npm run check` checks Astro templates and strict TypeScript.
4. `npm run build` generates static HTML and external stylesheets in dist.

For local visual review, run `npm run preview` after the build.

### Continuous integration

[`ci.yml`](../.github/workflows/ci.yml) runs on pull requests targeting `main`, pushes to `main` and manual dispatch. A newer run cancels an older run for the same event and Git ref. This keeps manual runs independent of automatic checks.

After secret scanning, the `validate` job runs `npm ci --no-audit` and the four checks above in order on a GitHub-hosted Ubuntu runner with a ten-minute timeout. Keep the job name stable for branch protection on `main`. `actions/setup-node` reads the Node.js version from `.nvmrc`. The npm download cache uses `package-lock.json` as its key input. Each job installs dependencies from scratch and runs the existing Satoshi verification through `prebuild`.

CI skips the implicit installation audit to avoid duplicating the software composition analysis (SCA) step. That step runs `npm audit --audit-level=high --include=dev`. Low and moderate findings appear in the report without blocking CI. High or critical findings and audit errors, including registry failures, stop the job. The audit applies no fixes.

The workflow grants only `contents: read` for checkout. Checkout leaves no credentials for subsequent steps. All actions are pinned to full commit SHAs. When upgrading, verify each SHA against the upstream release tag and update the adjacent version comment.

### Secret scanning

Immediately after checkout, [scripts/scan-secrets.sh](../scripts/scan-secrets.sh) downloads the official [Gitleaks 8.30.1 release](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) for Linux x64 into a temporary directory. It verifies the archive against the pinned SHA-256 before extracting the CLI and removes the directory on exit. When upgrading, verify the Linux x64 archive against the upstream release checksums and update the version and digest together.

Checkout uses `fetch-depth: 0`. The script rejects shallow repositories and passes `--full-history --diff-merges=separate HEAD` to Git through Gitleaks. Git walks all parents and [compares each merge with each parent](https://git-scm.com/docs/git-log#Documentation/git-log.txt---diff-mergesseparate), covering merge resolutions and side branches. Historical additions remain in scope after deletion. The scan does not depend on a paginated commit list, GitHub API calls, tokens or a license key.

| Event | History reachable from the checked-out HEAD |
| --- | --- |
| Pull request targeting `main` | GitHub’s test merge commit and the histories of both the base and PR head, regardless of PR size. |
| Push to `main` | The pushed tip and all its ancestors, including earlier pushes. |
| Manual dispatch | The selected ref’s commit and all its ancestors. |

Unreachable commits and uncommitted files are outside this scan. The CLI uses built-in rules and `--redact=100` without verbose output or report generation. Findings return exit code 2. Any nonzero exit from installation or scanning stops `validate` before Node setup. No results are uploaded or posted.

### Temporary SVGO dependency override

Astro 7.5.3 uses SVGO 4.1.0, whose dependency ranges exclude the patched selector libraries. The root `package.json` scopes overrides to `svgo@4.1.0`, selecting `css-select@7.0.0` and `css-what@8.1.0`. SVGO and css-select share one copy of css-what. The lockfile resolves css-select’s `domutils` dependency to 4.1.2 without a separate override.

- `css-what` 8.1.0 fixes selector injection and stack exhaustion during parsing and serialization ([GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff)).
- `domutils` 4.1.0 fixes resource exhaustion in subset removal and feed processing ([GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr)), plus excessive traversal time and stack exhaustion ([GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp)).

These major upgrades exceed SVGO’s declared ranges. Node.js 26 supports the ESM-only packages, but removed APIs and selector behavior changes can affect optimization. The site leaves Astro’s optional SVG optimizer disabled, so a normal build alone cannot verify compatibility. Test SVGO directly with styled SVGs, nested groups, attribute and sibling selectors, and the favicon. Compare optimized output and generated site files against the previous build.

Recheck the override whenever Astro or SVGO changes. Remove it once the upstream dependency ranges support patched versions without overrides. Regenerate the lockfile, run `npm ci --no-audit`, and verify with `npm ls` that every css-what and domutils copy meets the respective patch floor. Require a clean audit for these advisories and repeat the compatibility checks, lint, type check and build before merging.

## Homepage

The introduction occupies the middle row of a three-row grid. Navigation spans the grid and shares its rows via CSS subgrid, keeping links clear of the introduction as text wraps. The navigation container passes pointer events through to the introduction so the text remains selectable. Only the links receive pointer events. The destinations in `src/data/home.ts` link to the four interior pages.

Below `48rem`, the homepage intentionally hides the introduction description visually to keep the mobile composition compact. The description stays in the accessibility tree. The name, role and motto remain visible.

## Page transitions

The homepage, /what-i-do/, /my-journey/, /what-i-build/ and /find-me/ are static documents linked by native anchors. Astro’s ClientRouter can manage same-document swaps, but these pages need no client state or navigation hooks. Cross-document CSS View Transitions keep history, direct entry and navigation available without scripts. No TypeScript navigation handler is needed.

InteriorLayout shares the atmosphere, wordmark, home link and introduction across interior pages. All pages load src/styles/transitions.css. Each implemented destination defines its transition key in src/data/home.ts. A shared name pairs the label span with the heading, excluding the link’s hit area. Separate snapshots move the decorative atmosphere behind the fading page content. Keep each transition name unique within its document. Browsers without cross-document transitions and visitors requesting reduced motion use ordinary page loads.

### Small touch screens

On coarse, non-hovering inputs below 40rem wide or 30rem tall, [small-touch.css](../src/styles/small-touch.css) keeps the named title transitions and lets the root snapshot crossfade the backdrop and content together. This avoids interpolating a full scrolling scene and a separately transformed background between documents. The query also covers phone landscape and can match narrow tablet windows.

The grid minimum and fixed backdrop use the small viewport height so toolbar changes do not resize them. Existing `vh` spacing stays tied to the large viewport. The wider, shorter ellipse and brighter highlight retain the original opacity animation. Home and return links suppress lingering tap hover while preserving keyboard focus.

Verify the production build on a physical iPhone 17 Pro Max in Safari, in portrait and landscape.

- Compare the backdrop on home and all four destinations over a full 48-second drift cycle. Check for visible depth, clipped edges and readable text.
- Scroll a long page to hide and reveal the toolbars. Use the return link, Back, Forward and swipe navigation. Check for jumps, flashes, doubled titles and lingering highlights. Browser-controlled gestures may use their own animation.
- Repeat with Reduce Motion enabled. Check for a still backdrop and ordinary page loads. Verify visible keyboard focus and compare full-size iPad and desktop layouts with the previous build.

## Metadata and branding

BaseLayout resolves canonical and social URLs against Astro.site. The homepage supplies its introduction description and InteriorLayout uses each page’s subtitle. Keep public asset paths and preview dimensions in src/data/site.ts. The SVG uses Satoshi outlines and the ICO contains 16px and 32px renders. Regenerate the static social PNG when the identity, role, motto or palette changes.

## HTTP security on Cloudflare Pages

Build with `npm run build` and use `dist` as the Pages output directory. Run `cmp public/_headers dist/_headers` to verify that Astro copied [the policy](../public/_headers) unchanged. [Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/headers/) parses this file at deployment. The `/*` path covers all static pages and assets. Keep delivery static and avoid edge features that inject scripts or rewrite these headers. Astro preview alone cannot verify Pages header processing.

| Response header | Purpose and deployment checks |
| --- | --- |
| Content-Security-Policy | Enforce the resource restrictions below on each document. Check for duplicate policies and unexpected markup after deployment. |
| X-Content-Type-Options | `nosniff` prevents MIME sniffing. Serve stylesheets as `text/css` and verify font and image types. |
| X-Frame-Options | `DENY` blocks framing even by the same origin in older browsers. Keep it aligned with `frame-ancestors`. |
| Referrer-Policy | `no-referrer` omits the Referer header on requests, including outbound profile links. |
| Permissions-Policy | Empty allowlists disable camera, microphone, geolocation, screen capture, payment and USB access in supporting browsers. The portfolio needs none of these features. |
| Strict-Transport-Security (deferred) | HSTS tells browsers to require HTTPS for future visits. Leave it unset until production TLS, certificate renewal and HTTP redirects are verified. Check for an existing edge policy before enabling it separately. Review all subdomains before considering subdomain coverage or preload. |

### Content Security Policy

The five generated documents use seven external CSS files in total. Keep Astro’s `inlineStylesheets: 'never'`. The [CSP directives](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy) reflect the built output.

- `default-src 'none'` denies unspecified fetches, including frames, connections and media. Explicit `script-src 'none'` and `object-src 'none'` prohibit scripts and object embeds.
- `style-src 'self'` allows the generated stylesheets, including cross-document View Transitions. Their only resource URL loads Satoshi WOFF2 under `font-src 'self'`.
- `img-src 'self'` permits the SVG and ICO favicons and local images. Social metadata points crawlers to `https://lokeon.me/og.png`. Inline icons on the journey and contact pages use SVG shapes without scripts or inline styles. External profile and project links are ordinary navigations.
- `base-uri 'none'` prevents URL rebasing, `frame-ancestors 'none'` prevents other documents from framing the site and `form-action 'none'` prevents all form submissions. These directives need explicit rules.

After changing templates, assets or Astro versions, inspect every built HTML file and CSS URL again. Move any new inline styling to external CSS and investigate unexpected scripts before considering policy changes.

### Production verification after deployment

Run these GET checks from the matching build. Local header simulation cannot verify Cloudflare’s live responses.

```sh
curl -sS -D - -o /dev/null http://lokeon.me/
for route in / /what-i-do/ /my-journey/ /what-i-build/ /find-me/ \
  /favicon.svg /favicon.ico /og.png /fonts/Satoshi-Variable.woff2 dist/_astro/*.css
do
  printf '\n%s\n' "$route"
  curl -fsS -D - -o /dev/null "https://lokeon.me${route#dist}" || exit 1
done
```

1. Confirm HTTP redirects to HTTPS and each HTTPS request passes certificate validation and returns 200. Compare all five header values with `dist/_headers`. Investigate missing, duplicate or overridden headers, unexpected HSTS and incorrect content types.
2. With browser caching disabled, open each route directly and navigate from home and back. Check the Network and Console panels for blocked resources, CSP violations, policy parsing errors and injected scripts. Confirm Satoshi renders and both favicons and the 1200 × 630 social image load.
3. Check desktop and mobile layouts, journey disclosures, inline icons and native transitions in a supporting browser. Repeat with reduced motion enabled and confirm ordinary navigation still works.
