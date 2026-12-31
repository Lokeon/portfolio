# Deploying lokeon.me to Cloudflare Pages

The repository builds a static site for `https://lokeon.me/`. Astro copies the sitemap, robots rules, vulnerability reporting details and HTTP header policy from `public/` into `dist/`. Cloudflare configuration and live verification are pending. Keep HSTS disabled for the first release.

## Before release

Run the [validation steps](../README.md#validation) on the revision to release. Check that the build preserved all four files.

```sh
for file in sitemap.xml robots.txt _headers .well-known/security.txt
do
  cmp "public/$file" "dist/$file" || exit 1
done
```

Compare every sitemap location with the corresponding generated document’s canonical link and `og:url`. Each generated page should appear exactly once. Preserve the trailing slash on directory URLs. The sitemap is maintained by hand because the site has five fixed routes. Omit modification dates unless backed by reliable page history.

## Vulnerability reporting

[public/.well-known/security.txt](../public/.well-known/security.txt) tells researchers how to report vulnerabilities under [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116). It expires on **2027-12-01 at 00:00 UTC**. Before then, manually verify the contact and policy, update `Expires` to a UTC timestamp less than a year ahead, update this guide, rebuild and redeploy.

Confirm that `security@lokeon.me` receives private reports and that the policy link opens the published policy. Confirm the repository offers **Report a vulnerability** before relying on [private reporting](../SECURITY.md).

## Cloudflare Pages configuration

For the production release, connect the repository to Pages with access limited to this repository. Use the following settings after the release changes have passed CI and reached `main`.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Framework preset | Astro |
| Node.js | 26.x from `.nvmrc` |
| Build command | `npm run build` |
| Output directory | `dist` |

Check the [build image](https://developers.cloudflare.com/pages/configuration/build-image/) and build log for Node 26.x and a successful dependency installation using the lockfile. The prebuild hook needs curl, unzip, shasum, a POSIX shell and access to Fontshare. Investigate checksum failures before retrying. The site needs no runtime secrets or server adapter.

Keep static delivery intact. Avoid features that inject scripts or override the [security headers](../public/_headers). Local preview cannot establish whether Pages applied the policy.

## Custom domain and HTTPS

1. Review existing DNS records, including mail records, before changing nameservers. Confirm the apex domain is an active Cloudflare zone in the Pages account and the registrar delegates to the assigned Cloudflare nameservers.
2. In the Pages project, add `lokeon.me` under **Custom domains**. Follow the [apex domain setup](https://developers.cloudflare.com/pages/configuration/custom-domains/) and verify the resulting DNS record points to the intended project.
3. Wait for the domain to become active and verify the certificate covers `lokeon.me` and chains to a trusted issuer. Configure HTTP to redirect to HTTPS for this host, preserving paths and query strings. Check the scope of any zone-wide rule before enabling it.

## Post-deployment checks — pending

- [ ] Confirm the deployed revision matches the validated build. Run the [production checks](ARCHITECTURE.md#production-verification-after-deployment) for every page and static asset, including header values, MIME types, CSP, navigation and reduced motion.
- [ ] Check HTTP redirects on the homepage and an interior URL with a query string. Confirm the final HTTPS response succeeds without a redirect loop or certificate warning.
- [ ] Fetch both crawler files and compare their contents with the release build.

  ```sh
  for file in robots.txt sitemap.xml
  do
    curl -fsS "https://lokeon.me/$file" | cmp "dist/$file" - || exit 1
  done
  ```

- [ ] Verify both files return 200 with appropriate text and XML content types. Confirm public crawling is allowed and the sitemap points only to HTTPS pages returning 200 directly, each with a matching canonical URL.
- [ ] Verify that the following request returns HTTP 200 directly, with `Content-Type: text/plain; charset=utf-8` and the security headers defined in `public/_headers`. The comparison must pass without output.

  ```sh
  url=https://lokeon.me/.well-known/security.txt
  curl -fsS -D - -o /dev/null "$url"
  curl -fsS "$url" | cmp public/.well-known/security.txt -
  ```

- [ ] Confirm no unexpected HSTS header is present. Record the revision and results before marking production verified.

### Known Lighthouse SEO audit limitation

The production Lighthouse run scored **92 for SEO** because the `robots.txt` audit could not fetch the file through `Network.loadNetworkResource`. The page’s Content Security Policy (CSP) omits `connect-src`, so `default-src 'none'` blocks the audit request. [Lighthouse issue #17292](https://github.com/GoogleChrome/lighthouse/issues/17292) describes this limitation.

Search crawlers request `/robots.txt` directly, outside the page’s CSP. Direct production requests returned HTTP 200 with valid rules allowing all crawlers to access the entire site. The audit failure therefore indicates neither an invalid file nor an indexing restriction.

We intentionally retain the existing CSP. The static site needs no browser-initiated data connections, and allowing them solely to improve the audit score would weaken that protection. Use the direct checks above to verify crawler access after each deployment.

## Later HSTS activation

After confirming reliable HTTPS, redirects and certificate renewal, review [Cloudflare’s HSTS requirements](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/) and any existing edge policy. Check every affected host before applying a zone-wide setting.

Start with a short supported `max-age` and leave `includeSubDomains` and preload off. Verify a single `Strict-Transport-Security` header on HTTPS responses and monitor availability before increasing the duration. To withdraw the policy, serve `max-age=0` over valid HTTPS and keep HTTPS working through the previous cache lifetime.
