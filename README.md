# lokeon.me

Kevin López Cala’s personal portfolio. Astro and strict TypeScript generate five static pages with external CSS and no client JavaScript.

## Local development

Use Node.js 26.x and npm. With nvm, run the following from the repository root.

```sh
nvm install
npm ci
npm run dev
```

On subsequent visits, run `nvm use` before starting the server. Development and production builds require a POSIX shell, curl, unzip and shasum. The first run downloads Satoshi from Fontshare. The [font preparation script](scripts/fonts.sh) verifies the font checksum and checks for a nonempty license on every run. Keep the cached files out of Git.

## Validation

Start with a full checkout. On Linux x64, run `sh scripts/scan-secrets.sh` before installing dependencies. On other platforms, use Gitleaks 8.30.1 with the same options.

```sh
gitleaks git --redact=100 --exit-code=2 --log-opts="--full-history --diff-merges=separate HEAD" .
```

Gitleaks scans history reachable from HEAD, including merge resolutions. Check uncommitted files separately with `gitleaks dir --redact=100 <path>`. Rotate exposed credentials immediately and follow the [security policy](SECURITY.md).

After the scan, reproduce the remaining [CI steps](.github/workflows/ci.yml) in order.

```sh
npm ci --no-audit
npm run security:audit
npm run lint
npm run check
npm run build
```

The explicit software composition analysis (SCA) step checks production and development dependencies against npm advisories. Low and moderate findings are reported. High and critical findings, audit errors, Gitleaks findings and scanner errors block CI. The audit applies no fixes.

Biome lints the source and Astro configuration. Astro checks templates and TypeScript, then the build writes the static site to `dist/`. Run `npm run preview` to inspect the build locally.

## Release status

The repository includes canonical metadata, a [sitemap](public/sitemap.xml), [crawler rules](public/robots.txt) and a [Cloudflare Pages header policy](public/_headers). Update the sitemap whenever a public route changes.

Production verification is pending. Follow the [deployment guide](docs/DEPLOYMENT.md) for Cloudflare Pages, DNS, HTTPS and live checks. HSTS is deferred.

See the [architecture guide](docs/ARCHITECTURE.md) for implementation and CI decisions and the [design system](docs/DESIGN_SYSTEM.md) for visual conventions.
