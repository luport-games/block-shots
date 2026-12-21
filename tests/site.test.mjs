// Spiele-Baukasten (luport-site-kit): Aufbau, Grundgerüst und unveränderte Inhalte. `npm test` baut die Seite.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SLUG = 'block-shots';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const dist = (p) => readFileSync(join(root, 'dist-test', p), 'utf8');
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', '#39': "'" };
const text = (html) =>
  html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (_, e) => ENT[e]).replace(/ /g, ' ').replace(/\s+/g, ' ');
// Texte der früheren statischen Seite (Stand 21.12.2026), je Sprache: dürfen sich durch den Umbau nicht ändern
const TEXTS = JSON.parse(read('tests/fixtures/texts.json'));

before(() => {
  rmSync(join(root, 'dist-test'), { recursive: true, force: true });
  execFileSync(process.execPath, [join(root, 'node_modules/astro/astro.js'), 'build'], { cwd: root, env: { ...process.env, OUT_DIR: 'dist-test' }, stdio: 'pipe' });
});

test('Baukasten: Astro mit luport-site-kit, base /' + SLUG + '/, EN unter / und DE unter /de/', () => {
  assert.equal(JSON.parse(read('package.json')).dependencies['@luport/site-kit'], 'file:../web-site-kit');
  assert.match(read('astro.config.mjs'), new RegExp(`base: '/${SLUG}'`));
  assert.match(dist('index.html'), /<html lang="en"/);
  assert.match(dist('de/index.html'), /<html lang="de"/);
  assert.ok(!existsSync(join(root, 'index.html')) && !existsSync(join(root, 'detail-base.css')), 'alte statische Seite entfernt');
});

test('Deploy per GitHub Actions mit Kit-Tag v10', () => {
  const wf = read('.github/workflows/deploy.yml');
  assert.match(wf, /KIT_REF: v10/);
  assert.match(wf, /repository: luport-games\/luport-site-kit/);
  assert.match(wf, /npm test/);
});

test('Grundgerüst: Kopfzeile mit Rückweg zu luport.de, Fußzeile mit den zentralen Rechtslinks', () => {
  for (const f of ['index.html', 'de/index.html']) {
    const h = dist(f);
    assert.match(h, /<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="https:\/\/luport\.de\/" target="_top">Luport<\/a><\/li><li><a href="https:\/\/games\.luport\.de\/" target="_top">Games<\/a><\/li><li><span aria-current="page">Block Shots<\/span><\/li><\/ol><\/nav>/, f);
    assert.ok(h.includes('href="https://luport.de/impressum.html"') && h.includes('href="https://luport.de/privacy.html"'), f);
  }
});

test('direkt aufgerufen öffnet sich die Seite im Viewer von games.luport.de', () => {
  for (const f of ['index.html', 'de/index.html']) assert.ok(dist(f).includes(`location.replace(location.origin+'/#${SLUG}')`), f);
});

for (const lang of ['en', 'de']) {
  test(`alle Texte der bisherigen Seite unverändert vorhanden (${lang})`, () => {
    const t = text(dist(lang === 'en' ? 'index.html' : 'de/index.html'));
    for (const s of TEXTS[lang]) assert.ok(t.includes(s), `fehlt: „${s.slice(0, 80)}“`);
  });
}

test('je Sprachseite nur die eigene Sprache im Markup (keine versteckten Doppeltexte)', () => {
  assert.ok(!/data-lang="de"/.test(dist('index.html').replace(/<(script|style)[\s\S]*?<\/\1>/g, '')));
  assert.ok(!/data-lang="en"/.test(dist('de/index.html').replace(/<(script|style)[\s\S]*?<\/\1>/g, '')));
});

test('keine externen Anfragen beim Laden, Medien unter /' + SLUG + '/', () => {
  for (const f of ['index.html', 'de/index.html']) {
    const h = dist(f);
    assert.ok(!/<script[^>]*\bsrc=/i.test(h), f);
    for (const m of h.matchAll(/\bsrc="([^"]*)"/g)) assert.ok(m[1].startsWith(`/${SLUG}/`), `${f}: src ${m[1]}`);
    assert.ok(!/<link[^>]+rel="stylesheet"[^>]+href="https?:/i.test(h));
    assert.ok(!/@import|url\(\s*['"]?https?:/i.test(h));
  }
});
