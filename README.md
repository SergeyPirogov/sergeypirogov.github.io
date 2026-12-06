# automation-remarks.com

Personal site of Serhii Pirohov: profile, trainings and blog. Built with [Astro](https://astro.build) in `site/`.

```sh
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # output in site/dist
```

- Content: `site/content/**/*.adoc` (AsciiDoc, carried over from the old JBake site; both header formats are supported).
  Training pages keep `price`, `state` and `payment_title` (the title sent to Portmone) in the header.
- Static files: `site/public/` (images, `CNAME`, the `/gruppetto/` redirect, `js/payment-v2.js`).
- Deploy: `.github/workflows/site.yml` builds on every push to `master` and once a day, and publishes `site/dist` to `gh-pages`.
- Analytics: GoatCounter, dashboard at https://serhii.goatcounter.com. Set in the workflow (`PUBLIC_GOATCOUNTER_CODE`); Cloudflare (`PUBLIC_CF_BEACON_TOKEN`) and GA4 (`PUBLIC_GA_ID`) are also supported.
