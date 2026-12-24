import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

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

function loadDistPages() {
  assert.ok(fs.existsSync(DIST_DIR), 'dist/ no existe: ejecuta npm run build antes de npm test');
  const files = walkHtml(DIST_DIR);
  const pages = new Map();
  for (const file of files) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
    let route = `/${rel.replace(/\.html$/, '')}`;
    if (route === '/index') route = '/';
    const html = fs.readFileSync(file, 'utf8');
    const ids = new Set();
    for (const m of html.matchAll(/\bid=["']([^"']+)["']/g)) ids.add(m[1]);
    pages.set(route, { rel, html, ids });
  }
  return pages;
}

test('dist/: cero ocurrencias de "0 secciones" en todos los HTML', () => {
  const pages = loadDistPages();
  for (const [route, { html }] of pages) {
    assert.equal(/0\s*secciones/i.test(html), false, `"0 secciones" detectado en ${route}`);
  }
});

test('dist/: cero www.teayudojapon.com en canonical, og:url, JSON-LD y sitemap.xml', () => {
  const pages = loadDistPages();
  for (const [route, { html }] of pages) {
    const canon = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1] || '';
    const ogUrl = (html.match(/<meta\b[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["']/i) || [])[1] || '';
    assert.equal(canon.includes('www.teayudojapon.com'), false, `www en canonical de ${route}: ${canon}`);
    assert.equal(ogUrl.includes('www.teayudojapon.com'), false, `www en og:url de ${route}: ${ogUrl}`);

    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      assert.equal(m[1].includes('www.teayudojapon.com'), false, `www en JSON-LD de ${route}`);
    }
  }

  const sitemap = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
  assert.equal(sitemap.includes('www.teayudojapon.com'), false, 'www detectado en dist/sitemap.xml');
});

test('dist/: las 29 páginas indexables cumplen H1 único, jerarquía limpia, title/description y skip link', () => {
  const pages = loadDistPages();
  const seenTitles = new Set();
  const seenDescs = new Set();
  let indexableCount = 0;

  for (const [route, { html }] of pages) {
    if (route === '/404') continue;
    indexableCount += 1;

    const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
    const desc = (html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) || [])[1]?.trim() || '';

    assert.ok(title.length > 0 && title.length <= 65, `<title> fuera de rango (${title.length}) en ${route}: "${title}"`);
    assert.equal(/^\|\s*Te\s*Ayudo\s*Jap[oó]n/i.test(title), false, `<title> invertido en ${route}: "${title}"`);
    assert.equal(seenTitles.has(title), false, `<title> duplicado en ${route}: "${title}"`);
    seenTitles.add(title);

    assert.ok(desc.length > 0 && desc.length <= 160, `<meta description> fuera de rango (${desc.length}) en ${route}`);
    assert.equal(seenDescs.has(desc), false, `<meta description> duplicada en ${route}`);
    seenDescs.add(desc);

    const headings = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]));
    const h1Count = headings.filter((lvl) => lvl === 1).length;
    assert.equal(h1Count, 1, `Se esperaba exactamente 1 <h1> en ${route}, hay ${h1Count}`);
    for (let i = 1; i < headings.length; i += 1) {
      assert.equal(
        headings[i] > headings[i - 1] + 1,
        false,
        `Salto de encabezado h${headings[i - 1]} -> h${headings[i]} en ${route}`,
      );
    }

    assert.ok(html.includes('href="#contenido-principal"'), `Falta skip link en ${route}`);
    assert.ok(/<main\b[^>]*\bid=["']contenido-principal["']/i.test(html), `Falta <main id="contenido-principal"> en ${route}`);
  }

  assert.equal(indexableCount, 29, `Se esperaban 29 páginas indexables en dist/, hay ${indexableCount}`);
});

test('dist/: JSON-LD válido con @graph (Organization, WebSite, Person) y cero guiones largos', () => {
  const pages = loadDistPages();
  for (const [route, { html }] of pages) {
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    let hasOrg = false;
    let hasWebSite = false;
    let hasAuthor = false;

    for (const block of blocks) {
      assert.equal(block[1].includes('—'), false, `Guión largo en JSON-LD de ${route}`);
      const parsed = JSON.parse(block[1]);
      if (Array.isArray(parsed['@graph'])) {
        for (const node of parsed['@graph']) {
          if (node['@type'] === 'Organization' && String(node['@id']).endsWith('/#organization')) hasOrg = true;
          if (node['@type'] === 'WebSite' && String(node['@id']).endsWith('/#website')) hasWebSite = true;
          if (node['@type'] === 'Person' && String(node['@id']).endsWith('/sobre-mi#author')) hasAuthor = true;
        }
      }
    }

    if (route !== '/404') {
      assert.ok(hasOrg, `Falta Organization #organization en @graph de ${route}`);
      assert.ok(hasWebSite, `Falta WebSite #website en @graph de ${route}`);
      assert.ok(hasAuthor, `Falta Person sobre-mi#author en @graph de ${route}`);
    }
  }
});

test('dist/: todos los enlaces internos y anclas #id resuelven a destinos reales', () => {
  const pages = loadDistPages();
  for (const [route, { html, ids }] of pages) {
    for (const m of html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)) {
      const href = m[1].trim();
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) continue;

      if (href.startsWith('#')) {
        const id = href.slice(1);
        if (id) assert.ok(ids.has(id), `Ancla local rota "${href}" en ${route}`);
        continue;
      }

      if (href.startsWith('/')) {
        const [rawPath, hash] = href.split('#');
        const targetPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
        if (!pages.has(targetPath)) {
          const assetExists = fs.existsSync(path.join(DIST_DIR, targetPath.slice(1)));
          assert.ok(assetExists, `Ruta interna rota "${href}" en ${route}`);
        } else if (hash) {
          assert.ok(pages.get(targetPath).ids.has(hash), `Ancla destino rota "${href}" en ${route}`);
        }
      }
    }
  }
});

test('dist/: todos los enlaces con data-affiliate incluyen rel="sponsored" e index conserva verificaciones', () => {
  const pages = loadDistPages();
  for (const [route, { html }] of pages) {
    for (const m of html.matchAll(/<a\b[^>]*data-affiliate=["'][^"']*["'][^>]*>/gi)) {
      assert.ok(
        /\brel=["'][^"']*\bsponsored\b[^"']*["']/i.test(m[0]),
        `Falta rel="sponsored" en enlace afiliado de ${route}: ${m[0]}`,
      );
    }
  }

  const indexHtml = pages.get('/').html;
  assert.ok(indexHtml.includes('impact-site-verification'), 'Falta meta impact-site-verification en dist/index.html');
  assert.ok(indexHtml.includes('db0efb7d-7ff6-440d-b5a4-685558f8273e'), 'Falta value de impact-site-verification en dist/index.html');
  assert.ok(indexHtml.includes('G-C0P26WTETJ'), 'Falta GA4 G-C0P26WTETJ en dist/index.html');
});
