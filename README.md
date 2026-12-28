# lokeon.me

Kevin López Cala’s personal portfolio, built with Astro and strict TypeScript.

Use Node.js 26 LTS. With nvm, run `nvm install` from the repository root to select the version in `.nvmrc`. Then run `npm ci` and `npm run dev`. The first run downloads Satoshi from Fontshare. See the [architecture guide](docs/ARCHITECTURE.md) for prerequisites and validation, and the [design system](docs/DESIGN_SYSTEM.md) for visual conventions.

## Dependency security

Run `npm run security:audit` after installation to check production and development dependencies against npm advisories. CI reports all findings and blocks on high or critical vulnerabilities. Review fixes separately before changing dependencies.
