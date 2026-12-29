# Oakcrest Preparatory Academy

A proposed redesign built with [Astro](https://astro.build). This demo was never adopted as the academy's official website.

## Develop

Use Node.js 24.22.3 (see `.node-version`) and npm. Astro requires Node.js 22.23.4 or newer.

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The static build goes to `dist/`. Run `npm audit` after dependency changes. SVGO 4.1.0 still requests older selector packages, so `package.json` overrides them to use patched versions of `css-what` and `domutils` via `css-select`. Recheck these overrides when upgrading SVGO.

The optional `npm run cf:dev` and `npm run deploy` scripts require the Wrangler CLI on your PATH. Check the custom domain in `wrangler.jsonc` before publishing. The canonical site URL in `astro.config.mjs` points to the academy's domain.

Content and campus data live in `src/data/`. Pages are under `src/pages/`.

Legacy WordPress URLs are redirected in `astro.config.mjs` and `public/_redirects`.
