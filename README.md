# Express Quote marketing site

The public home page, as plain static files with no build step. It's built from the
"Express Quote contractor home page" design (source in `docs/design/`).

```
index.html           the page
assets/site.css      fonts and shared styles (the rest is inline, as in the design)
assets/quote.js      the sample quote: package picker, add-ons, live price
assets/fonts/        Archivo and Figtree, latin subset, self-hosted (OFL)
assets/img/          wordmark, partner logos, favicon
.nojekyll            tells GitHub Pages to serve the files as they are
```

Every path is relative, so the folder can be served from any domain or subpath,
or moved into its own repository unchanged.

## Preview

```bash
python3 -m http.server 4100 --directory marketing
```

## Hosting: GitHub Pages behind CloudFront

1. Put these files at the root of a Pages-enabled repo (Pages on a private repo needs a
   paid GitHub plan), or publish this folder with a GitHub Actions Pages workflow.
2. CloudFront: origin `<owner>.github.io` over HTTPS, and redirect viewers to HTTPS.
   Pages also needs to know the domain: add a `CNAME` file with the hostname here
   and set the same custom domain in the repo's Pages settings, or Pages answers 404.
3. Pages already serves through its own CDN with free HTTPS, so CloudFront is
   optional. It's worth it for AWS-side routing, a WAF or custom headers.

## Not wired up yet

- `#login` (2 links): the app's sign-in URL (`/users/sign_in` on the app's host).
- `#start` (6 "See a real quote" / "Apply" buttons): the demo-quote signup.
- `#partners` ("EQ Preferred for partners" in the footer).
- "Read the full case study" points back to `#case`; there's no separate page yet.
- Simon's headshot is a grey "Photo" circle in the case study.
