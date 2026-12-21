import type { Theme } from '@luport/site-kit/Base.astro';

// Farben wie bisher auf der Seite und der Karte auf games.luport.de (--neon); Schrift je Spiel.
export const theme = {
  bg: '#070b14',
  fg: '#d8e0e8',
  accent: '#29adff',
  muted: '#8b97a4',
  fontHeading: 'ui-monospace, Menlo, Consolas, monospace',
  fontBody: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
} satisfies Theme;
