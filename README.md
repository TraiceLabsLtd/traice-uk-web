# TRAICE holding page

Static, dependency-free holding page for traice.co.uk. The live product site is https://traice.eu.

## Layout

| Path | Purpose |
| --- | --- |
| `site/index.html` | The page. The approved connected-wordmark animation is embedded as inline SVG. |
| `site/privacy.html`, `site/terms.html` | Draft UK privacy policy and website terms of use for Traice Labs Ltd. Not yet legally reviewed. |
| `site/style.css` | All styling. |
| `site/main.js` | Draws the map route once when it scrolls into view, and runs the motion control. |
| `site/assets/` | Wordmark, favicon, touch icon and the 1200x630 social sharing image. |
| `site/email/` | Logo images used by staff email signatures. Sent emails load them from this address, so do not move or rename these files. |
| `site/robots.txt` | Allows indexing. |
| `site/_headers` | Security headers, read by both Cloudflare and Netlify. |
| `wrangler.jsonc` | Tells Cloudflare to serve `site/` as static files. The `name` must match the Cloudflare project name. |
| `netlify.toml` | Tells Netlify to publish `site/`. Can be deleted once the site is only on Cloudflare. |

## Deploying

The site is hosted on Cloudflare (Workers static assets), linked to this repository. Every push to `main` publishes the contents of `site/`. There is no build step: the build command is empty and the deploy command is `npx wrangler deploy`.

The canonical URL, `og:url` and `og:image` in the HTML are absolute and point at `https://traice.co.uk/`. Change them if the site is served from another hostname.

## Behaviour

- No analytics, cookies, visitor storage, forms or third-party requests.
- Contact opens an email to info@traice.eu. The footer links to the privacy policy and terms of use.
- Honours `prefers-reduced-motion` and has a manual pause/play control for motion.
- Without JavaScript the route is shown fully drawn.

## Before launch

- Have `privacy.html` and `terms.html` reviewed. They are drafts written to match what this page actually does (no cookies, no analytics, no forms).
- Check the 24-month retention period for enquiries and the governing law (England and Wales) in the drafts.
- Update the privacy policy before adding analytics, cookies or a contact form.
