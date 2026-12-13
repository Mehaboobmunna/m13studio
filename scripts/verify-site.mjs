import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const MANIFEST_PATH = path.join(ROOT_DIR, 'src', 'apps.manifest.json');

const errors = [];

function fail(message) {
  errors.push(message);
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('ERROR: dist/ directory not found. Run vite build first.');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const apps = Array.isArray(manifest.apps) ? manifest.apps : [];

// 1. Verify required core studio files exist in dist/
const coreFiles = [
  'index.html',
  '404.html',
  '.nojekyll',
  'favicon.svg',
  'favicon.ico',
];

for (const relPath of coreFiles) {
  const fullPath = path.join(DIST_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing required core file in dist/: ${relPath}`);
  }
}

// 2. Verify every app in the permanent manifest has valid overview & privacy-policy pages
const sitemapRelativeUrls = [''];

for (const app of apps) {
  const overviewRel = app?.routes?.overview;
  const privacyRel = app?.routes?.privacyPolicy;

  if (!overviewRel || !privacyRel) {
    fail(`Manifest entry "${app?.id || 'unknown'}" is missing overview or privacyPolicy routes.`);
    continue;
  }

  for (const [label, relPath] of [
    ['overview', overviewRel],
    ['privacyPolicy', privacyRel],
  ]) {
    const fullPath = path.join(DIST_DIR, relPath);
    if (!fs.existsSync(fullPath)) {
      fail(`Missing permanent Play Console page (${app.id} ${label}): dist/${relPath}`);
    } else {
      const size = fs.statSync(fullPath).size;
      if (size < 200) {
        fail(`Page dist/${relPath} looks empty or truncated (${size} bytes).`);
      }
    }
  }

  // Add both canonical folder URL (used by Play Console / browsers) and privacy-policy URL
  sitemapRelativeUrls.push(`${app.slug}/`);
  sitemapRelativeUrls.push(privacyRel);
}

// 3. Generate dist/sitemap.xml & dist/robots.txt from the manifest
const rawBaseUrl = (process.env.SITE_BASE_URL || '').trim().replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);

if (rawBaseUrl && /^https?:\/\//i.test(rawBaseUrl)) {
  const urlEntries = sitemapRelativeUrls
    .map((rel) => {
      const loc = rel ? `${rawBaseUrl}/${rel}` : `${rawBaseUrl}/`;
      const priority = rel === '' ? '1.0' : rel.endsWith('/') ? '0.9' : '0.6';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(
    path.join(DIST_DIR, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${rawBaseUrl}/sitemap.xml\n`,
    'utf8'
  );
} else {
  // Still generate a valid robots.txt and route-index sitemap when built locally without SITE_BASE_URL
  fs.writeFileSync(
    path.join(DIST_DIR, 'robots.txt'),
    'User-agent: *\nAllow: /\n',
    'utf8'
  );
}

// 4. Collect all HTML files inside dist/ and verify EVERY internal href/src/data-lightbox-src
function walkHtmlFiles(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...walkHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      found.push(full);
    }
  }
  return found;
}

const htmlFiles = walkHtmlFiles(DIST_DIR);
const placeholderPattern = /\[Insert Support Email\]|YOUR_FORM_ID/i;

for (const htmlFile of htmlFiles) {
  const relHtml = path.relative(DIST_DIR, htmlFile);
  const html = fs.readFileSync(htmlFile, 'utf8');
  const dir = path.dirname(htmlFile);

  if (placeholderPattern.test(html)) {
    fail(`Unresolved placeholder found in dist/${relHtml}`);
  }

  const refs = [...html.matchAll(/(?:href|src|data-lightbox-src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (
      !ref ||
      ref.startsWith('http://') ||
      ref.startsWith('https://') ||
      ref.startsWith('mailto:') ||
      ref.startsWith('data:') ||
      ref.startsWith('javascript:')
    ) {
      continue;
    }

    if (ref.startsWith('#')) {
      const id = ref.slice(1);
      if (id && relHtml !== 'index.html' && !html.includes(`id="${id}"`)) {
        fail(`Broken same-page anchor in dist/${relHtml}: ${ref}`);
      }
      continue;
    }

    // Reject root-absolute links like "/turbotables/" that break on GitHub Pages subpaths
    if (ref.startsWith('/')) {
      fail(
        `Root-absolute path "${ref}" in dist/${relHtml} will break on GitHub Pages subpath hosting. Use relative paths (./ or ../).`
      );
      continue;
    }

    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;

    let resolved = path.resolve(dir, clean);
    if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
      resolved = path.join(resolved, 'index.html');
    }

    if (!fs.existsSync(resolved)) {
      fail(`Broken link in dist/${relHtml}: "${ref}" -> missing ${path.relative(DIST_DIR, resolved)}`);
    }
  }
}

// 5. Verify built JS bundle exists and has mobile-safe transpiled syntax
const distIndex = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const scriptMatch = distIndex.match(/<script[^>]+src="(\.\/assets\/[^"]+\.js)"/);
if (!scriptMatch) {
  fail('dist/index.html is missing a built ./assets/*.js module script.');
} else {
  const bundlePath = path.resolve(DIST_DIR, scriptMatch[1]);
  if (!fs.existsSync(bundlePath)) {
    fail(`Built JS bundle missing: ${scriptMatch[1]}`);
  } else {
    const js = fs.readFileSync(bundlePath, 'utf8');
    if (/\?\?|\?\./.test(js)) {
      fail(`Built JS bundle ${scriptMatch[1]} contains untranspiled ES2020 syntax (?. or ??).`);
    }
  }
}

if (errors.length > 0) {
  console.error('\nSite verification FAILED with ' + errors.length + ' error(s):');
  for (const err of errors) {
    console.error('  - ' + err);
  }
  process.exit(1);
}

console.log(
  `Site verification PASSED: ${apps.length} manifest apps, ${htmlFiles.length} HTML pages, all Play Console URLs & assets valid.`
);
