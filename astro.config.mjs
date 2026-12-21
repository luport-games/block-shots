import { defineConfig } from 'astro/config';

// Spiele-Baukasten (luport-site-kit): EN unter /block-shots/, DE unter /block-shots/de/.
export default defineConfig({
  site: 'https://games.luport.de',
  base: '/block-shots',
  trailingSlash: 'always',
  build: { format: 'directory' },
  outDir: process.env.OUT_DIR ?? 'dist',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
