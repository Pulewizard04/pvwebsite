# Pule Visuals

Portfolio website built with Next.js 16.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build and deploy

This site is configured as a static export, so it can be hosted on Netlify's free static hosting or another static host. Run `npm run build`; Next.js writes the deployable site to `out/`.

The included `netlify.toml` sets the build command and publish directory. For a manual Netlify setup, use:

- Build command: `npm run build`
- Publish directory: `out`
- Node.js: 20.9 or newer

The build does not need to download fonts from Google. If the site later adds server-only features such as request-time rendering or API routes, it will need a Next.js server or a platform adapter instead of static hosting.
