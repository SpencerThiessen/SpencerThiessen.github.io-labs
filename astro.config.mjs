import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://spencerthiessen.github.io',
  base: process.env.PORTFOLIO_BASE ?? '/SpencerThiessen.github.io-labs',
  trailingSlash: 'always',
  output: 'static',
  devToolbar: { enabled: false },
});
