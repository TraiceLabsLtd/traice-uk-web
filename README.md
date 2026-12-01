# TRAICE holding page

Static, dependency-free holding page for traice.co.uk. The live product site is https://traice.eu.

## Layout

| Path | Purpose |
| --- | --- |
| `site/index.html` | The page. The approved connected-wordmark animation is embedded as inline SVG. |
| `site/privacy.html`, `site/terms.html` | Draft UK privacy policy and website terms of use for Traice Labs Ltd. Not yet legally reviewed. |
| `site/style.css` | All styling. |
| `site/main.js` | The three-stage "follow the trace" interaction and the motion control. |
| `site/assets/` | Wordmark, favicon, touch icon and the 1200x630 social sharing image. |
| `site/email/` | Logo images used by staff email signatures. Sent emails load them from this address, so do not move or rename these files. |
| `site/robots.txt` | Allows indexing. |
| `netlify.toml` | Tells Netlify to publish `site/` and sets a few security headers. |

## Deploying

The site is hosted on Netlify (project `traice-uk`). Once the project is linked to this repository, every push to `main` publishes the contents of `site/`. There is no build step.

The canonical URL, `og:url` and `og:image` in the HTML are absolute and point at `https://traice.co.uk/`. Change them if the site is served from another hostname.

## Behaviour

- No analytics, cookies, visitor storage, forms or third-party requests.
- Contact opens an email to info@traice.eu. The footer links to the privacy policy and terms of use.
- Honours `prefers-reduced-motion` and has a manual pause/play control for motion.
- Without JavaScript the page shows its finished state: the route is drawn and the closing copy is visible.

## Before launch

- Have `privacy.html` and `terms.html` reviewed. They are drafts written to match what this page actually does (no cookies, no analytics, no forms).
- Check the 24-month retention period for enquiries and the governing law (England and Wales) in the drafts.
- Update the privacy policy before adding analytics, cookies or a contact form.
