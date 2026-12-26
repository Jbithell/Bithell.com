# Bithell.com

The Bithell family website: a single static page built with [Astro](https://astro.build) and served by [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).

Earlier versions of the site are recorded in [history/history.md](history/history.md).

## Develop

Needs Node.js 22.23.4 or later.

```bash
npm install
```

```bash
npm run dev
```

| Script                   | What it does                                                  |
| ------------------------ | ------------------------------------------------------------- |
| `npm run dev`            | Starts the Astro dev server through `cf dev`                  |
| `npm run check`          | Type-checks the project with `astro check`                    |
| `npm run build`          | Type-checks, then builds the site into `dist/`                |
| `npm run preview`        | Serves the built `dist/` locally                              |
| `npm run deploy`         | Builds and deploys to production with `cf deploy ./dist`      |
| `npm run deploy:preview` | Builds and uploads a Preview with `cf previews deploy ./dist` |

## Layout

- `src/pages/index.astro` is the page, `src/layouts/Base.astro` the document shell and `src/styles/global.css` the styles.
- `public/` is copied to the site root unchanged. Files in `public/images/` keep the URLs they have always had.
- `public/_headers` sets response headers.
- `cloudflare.config.ts` configures the Worker for the [Cloudflare CLI (`cf`)](https://developers.cloudflare.com/cf/). There is no Wrangler configuration.

## Deploy

[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) builds and deploys the site from this repository. There are no GitHub Actions workflows.

The site is fully prerendered, so the Worker `bithell-com` has no code of its own: Cloudflare serves `dist/` as static assets. Any path that does not match a file serves the home page.

### Workers Builds settings

Set these under **Workers & Pages > bithell-com > Settings > Build**, with this repository connected:

| Setting           | Value                           |
| ----------------- | ------------------------------- |
| Production branch | `main`                          |
| Build command     | `npm run build`                 |
| Deploy command    | `npx cf deploy ./dist`          |
| Preview command   | `npx cf previews deploy ./dist` |
| Root directory    | `/`                             |

Pushes to `main` deploy to production. With preview builds enabled, pushes to any other branch upload a Preview with its own URL.

The build image's default Node.js version is new enough for Astro, so no version is pinned.

### Custom domains

Custom domains are declared in `cloudflare.config.ts` and applied on each production deploy:

```ts
domains: ["bithell.com", "www.bithell.com"],
```

Cloudflare cannot attach a custom domain to a hostname that already has a CNAME record, so delete the old record before adding the hostname here.
