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

Every path in the page is relative, so the site works at the domain root or under a
subpath.

## Preview

From the repo root:

```bash
python3 -m http.server 4100
```

Then open http://localhost:4100.

## Hosting: GitHub Pages at www.myexpressquote.com

Live at **https://www.myexpressquote.com**; `myexpressquote.com` redirects there.

1. **Deploys:** `.github/workflows/pages.yml` deploys the repo root on every push to
   `main` (or by hand from the Actions tab). **Settings → Pages → Source** is set to
   **GitHub Actions**. It's the only deploy workflow; don't add GitHub's starter
   `static.yml` back. Its `actions/checkout@v4` can't fetch this repo's 64-character
   (SHA-256) commit IDs, so it fails every time.
2. **Custom domain:** set in **Settings → Pages → Custom domain**
   (`www.myexpressquote.com`). With an Actions deploy, GitHub ignores a `CNAME` file
   in the repo, so there isn't one. Once the certificate is issued, tick
   **Enforce HTTPS** on the same screen.
3. **DNS (GoDaddy):**

   | Type  | Name  | Value |
   |-------|-------|-------|
   | A     | `@`   | `185.199.108.153` |
   | A     | `@`   | `185.199.109.153` |
   | A     | `@`   | `185.199.110.153` |
   | A     | `@`   | `185.199.111.153` |
   | CNAME | `www` | `express-quote.github.io` |
   | CNAME | `app` | the Render service's `….onrender.com` host (the Rails app) |

   GoDaddy can't put a CNAME or ALIAS on `@`, hence the A records. Point `www`
   straight at `express-quote.github.io`, not at `@`: that's what GitHub checks
   before it issues the HTTPS certificate for `www`.
4. **CloudFront is optional.** Pages already serves through its own CDN with free
   HTTPS. CloudFront is worth adding only for AWS-side routing, a WAF or custom
   headers. If you add it, use origin `express-quote.github.io` over HTTPS, redirect
   viewers to HTTPS, and keep the Pages custom domain set to the hostname viewers use.

## Links into the app

- "See a real quote" (header, hero, pricing, the blue band): the demo account's landing
  page, `https://app.myexpressquote.com/q/demo-roofing`.
- "Start your 7-day free trial": `https://app.myexpressquote.com/start?plan=software_monthly`
  (sign-up, then Stripe Checkout with the trial; the plan can be switched to annual there).
- "Apply for the Growth Program": `https://app.myexpressquote.com/apply`.

## Not wired up yet

- The footer's contact email and phone, and the "Contact us" block on `privacy.html` and
  `terms.html`, read `[contact email]` / `[contact phone]`.
- "Read the full case study" points back to `#case`; there's no separate page yet.
- Simon's headshot is a grey "Photo" circle in the case study. A photo is coming:
  put it in `assets/img/` and replace the circle's "Photo" placeholder with an `<img>`.

The two "Log in" links go to `https://app.myexpressquote.com/users/sign_in`.
