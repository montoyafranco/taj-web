import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://teayudojapon.com';
const REQUIRED_ASSETS = [
  'favicon.svg',
  'favicon.ico',
  'icon-48.png',
  'icon-96.png',
  'apple-touch-icon.png',
  'og-default.png',
];

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results.sort();
}

function toRel(filePath) {
  return path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('FAIL: dist/ directory does not exist. Run npm run build first.');
    process.exit(1);
  }

  const htmlFiles = walkHtml(DIST_DIR);
  const failures = [];

  // 1. GA4 Consent Mode v2 (no static gtag/js load)
  const gaErrors = [];
  const staticGtagRegex = /<script\b[^>]*\bsrc=["'][^"']*googletagmanager\.com\/gtag\/js[^"']*["'][^>]*>/i;
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = toRel(file);
    if (!html.includes('G-C0P26WTETJ')) {
      gaErrors.push(`${rel}: missing G-C0P26WTETJ`);
    }
    if (!html.includes("consent', 'default'") || !html.includes("analytics_storage: 'denied'")) {
      gaErrors.push(`${rel}: missing Consent Mode v2 default denied`);
    }
    if (!html.includes('taj_cookie_consent')) {
      gaErrors.push(`${rel}: missing taj_cookie_consent gate`);
    }
    if (staticGtagRegex.test(html)) {
      gaErrors.push(`${rel}: static googletagmanager.com/gtag/js <script> detected`);
    }
  }

  if (gaErrors.length > 0) {
    console.error(`FAIL [1/5] GA4 Consent Mode v2 (${gaErrors.length} issues)`);
    failures.push(...gaErrors.map((e) => `[GA4] ${e}`));
  } else {
    console.log(`PASS [1/5] GA4 Consent Mode v2 verified across ${htmlFiles.length} HTML files.`);
  }

  // 2. Zero internal .html hrefs
  const internalHtmlErrors = [];
  const hrefRegex = /\bhref=["']([^"']+)["']/gi;
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = toRel(file);
    let match;
    while ((match = hrefRegex.exec(html)) !== null) {
      const href = match[1].trim();
      if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href) || /^tel:/i.test(href) || href.startsWith('#')) {
        continue;
      }
      if (/\.html(?:[?#]|$)/i.test(href)) {
        internalHtmlErrors.push(`${rel}: internal .html href="${href}"`);
      }
    }
  }

  if (internalHtmlErrors.length > 0) {
    console.error(`FAIL [2/5] Internal .html hrefs (${internalHtmlErrors.length} issues)`);
    failures.push(...internalHtmlErrors.map((e) => `[HREF] ${e}`));
  } else {
    console.log(`PASS [2/5] Zero internal .html hrefs across ${htmlFiles.length} HTML files.`);
  }

  // 3. Canonical & absolute og:image on content pages (excluding noindex / 404)
  const metaErrors = [];
  const noindexRegex = /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex[^"']*["'][^>]*>/i;
  const canonicalRegex = /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i;
  const ogImageRegex = /<meta\b[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["'][^>]*>/i;
  let checkedContentPages = 0;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = toRel(file);
    if (rel === '404.html' || noindexRegex.test(html)) {
      continue;
    }
    checkedContentPages += 1;

    const canonicalMatch = html.match(canonicalRegex);
    if (!canonicalMatch) {
      metaErrors.push(`${rel}: missing <link rel="canonical">`);
    } else {
      const canonical = canonicalMatch[1];
      if (!canonical.startsWith(`${SITE_URL}/`)) {
        metaErrors.push(`${rel}: canonical does not start with ${SITE_URL}/ (${canonical})`);
      }
      if (/\.html(?:[?#]|$)/i.test(canonical)) {
        metaErrors.push(`${rel}: canonical contains .html (${canonical})`);
      }
    }

    const ogMatch = html.match(ogImageRegex);
    if (!ogMatch) {
      metaErrors.push(`${rel}: missing meta property="og:image"`);
    } else if (ogMatch[1] !== `${SITE_URL}/og-default.png`) {
      metaErrors.push(`${rel}: og:image is "${ogMatch[1]}" (expected ${SITE_URL}/og-default.png)`);
    }
  }

  if (metaErrors.length > 0) {
    console.error(`FAIL [3/5] Canonical & og:image (${metaErrors.length} issues)`);
    failures.push(...metaErrors.map((e) => `[META] ${e}`));
  } else {
    console.log(`PASS [3/5] Canonical & og:image verified across ${checkedContentPages} content pages.`);
  }

  // 4. Required assets in dist/
  const assetErrors = [];
  for (const asset of REQUIRED_ASSETS) {
    const assetPath = path.join(DIST_DIR, asset);
    if (!fs.existsSync(assetPath)) {
      assetErrors.push(`missing dist/${asset}`);
    } else if (fs.statSync(assetPath).size === 0) {
      assetErrors.push(`empty dist/${asset} (0 bytes)`);
    }
  }

  if (assetErrors.length > 0) {
    console.error(`FAIL [4/5] Required assets (${assetErrors.length} issues)`);
    failures.push(...assetErrors.map((e) => `[ASSET] ${e}`));
  } else {
    console.log(`PASS [4/5] All ${REQUIRED_ASSETS.length} required assets exist and are non-empty.`);
  }

  // 5. Zero broken/placeholder data-affiliate links
  const affErrors = [];
  const affTagRegex = /<(?:a|button|div|span)\b[^>]*\bdata-affiliate=["'][^"']*["'][^>]*>/gi;
  const badHrefRegex = /(?:^$|#$|^#$|^javascript:|example\.(?:com|org|net)|placeholder|localhost|127\.0\.0\.1|\btodo\b)/i;
  let totalAffNodes = 0;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = toRel(file);
    let match;
    while ((match = affTagRegex.exec(html)) !== null) {
      totalAffNodes += 1;
      const tag = match[0];
      const hrefMatch = tag.match(/\bhref=["']([^"']*)["']/i);
      if (hrefMatch) {
        const href = hrefMatch[1].trim();
        if (href === '' || badHrefRegex.test(href)) {
          affErrors.push(`${rel}: invalid data-affiliate href="${href}"`);
        }
      }
    }
  }

  if (affErrors.length > 0) {
    console.error(`FAIL [5/5] data-affiliate links (${affErrors.length} issues)`);
    failures.push(...affErrors.map((e) => `[AFF] ${e}`));
  } else {
    console.log(`PASS [5/5] Verified ${totalAffNodes} data-affiliate elements with zero broken/placeholder hrefs.`);
  }

  if (failures.length > 0) {
    console.error('\nAudit failures:');
    for (const f of failures) {
      console.error(`  - ${f}`);
    }
    process.exit(1);
  }

  console.log('\nAUDIT OK: All 5 checks passed.');
}

main();
