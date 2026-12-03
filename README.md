# Thiessen Labs

Spencer Thiessen’s portfolio for independent software and creative technology projects. Quick & Crash is the first case study. The model is shown as an unofficial, AI-assisted cabinet reconstruction; the site does not claim a finished game or measured replica.

## Develop
Requires Node.js 22 or later.
```sh
npm ci
npm run dev
npm run build
npm test
```

By default the site builds for `/SpencerThiessen.github.io-labs/`. The relative deployment path is used for links, bundled scripts, the cabinet render, and the GLB. For root hosting, set `PORTFOLIO_BASE=''` both when building and testing.

## Publish on GitHub Pages
Put these files in the root of `SpencerThiessen/SpencerThiessen.github.io-labs`. In that repo, set **Settings → Pages → Build and deployment → Source → GitHub Actions**. The included workflow publishes on pushes to `main` or manual runs. This does not modify the college site's separate repository.

Before publishing the portfolio, review the personal copy, original arcade trademarks/artwork and any assets you intend to distribute. The supplied GLB is in `public/assets`. The homepage displays a lightweight WebP; the model is fetched only when a visitor selects **Load 3D model**.
