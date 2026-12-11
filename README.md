# Express Quote marketing site

The public home page, as plain static files with no build step. It's built from the
"Express Quote contractor home page" design.

```
index.html           the page
assets/site.css      fonts and shared styles (the rest is inline, as in the design)
assets/quote.js      the sample quote: package picker, add-ons, live price
assets/fonts/        Archivo and Figtree, latin subset, self-hosted (OFL)
assets/img/          wordmark, partner logos, favicon
.nojekyll            tells GitHub Pages to serve the files as they are
.github/workflows/   pages.yml: deploys the repo root to GitHub Pages
```

Every path in the page is relative, so the site works from a custom domain or from
the `<owner>.github.io/marketing-site/` subpath.

## Preview

From the repo root:

```bash
python3 -m http.server 4100
```

Then open http://localhost:4100.

## Hosting: GitHub Pages, optionally behind CloudFront

1. Deploys run from `.github/workflows/pages.yml` on every push to `main` (or by hand
   from the Actions tab). In the repo's **Settings → Pages**, set **Source** to
   **GitHub Actions** once; until then the workflow's deploy step fails.
2. Custom domain: add a `CNAME` file at the repo root containing just the hostname
   (e.g. `www.example.com`) and set the same custom domain in **Settings → Pages**,
   then point DNS at Pages. If the two don't match, Pages answers 404.
3. Pages already serves through its own CDN with free HTTPS, so CloudFront is
   optional. It's worth it for AWS-side routing (e.g. sending `/users/*` to the app),
   a WAF or custom headers. If you use it: origin `<owner>.github.io` over HTTPS,
   redirect viewers to HTTPS, and keep the `CNAME` file and Pages custom domain set
   to the hostname viewers use.

## Not wired up yet

- Custom domain: none yet, so there's no `CNAME` file; the site is served at
  `<owner>.github.io/marketing-site/`.
- `#start` (6 "See a real quote" / "Apply for a spot in the program" buttons): the
  demo-quote signup.
- `#partners` ("EQ Preferred for partners" in the footer).
- "Read the full case study" points back to `#case`; there's no separate page yet.
- Simon's headshot is a grey "Photo" circle in the case study. A photo is coming:
  put it in `assets/img/` and replace the circle's "Photo" placeholder with an `<img>`.

The two "Log in" links go to `https://app.myexpressquote.com/users/sign_in`.
