# lokeon.me

Kevin López Cala’s personal portfolio, built with Astro and strict TypeScript.

Use Node.js 26 LTS. With nvm, run `nvm install` from the repository root to select the version in `.nvmrc`. Then run `npm ci` and `npm run dev`. The first run downloads Satoshi from Fontshare. See the [architecture guide](docs/ARCHITECTURE.md) for prerequisites and validation, and the [design system](docs/DESIGN_SYSTEM.md) for visual conventions.

## Secret scanning

CI runs Gitleaks 8.30.1 before dependency installation. Findings and scan errors block validation. Every run checks the [full history reachable from HEAD](docs/ARCHITECTURE.md#secret-scanning), including merge resolutions.

On Linux x64, run `sh scripts/scan-secrets.sh` from a full checkout. With Gitleaks 8.30.1 installed on another platform, run `gitleaks git --redact=100 --exit-code=2 --log-opts="--full-history --diff-merges=separate HEAD" .`. Check uncommitted changes separately with `gitleaks dir --redact=100 <path>`. If a credential was exposed, revoke or rotate it immediately and keep its value out of logs and issues.

## Dependency security

Run `npm run security:audit` after installation to check production and development dependencies against npm advisories. CI reports all findings and blocks on high or critical vulnerabilities. Review fixes separately before changing dependencies.
