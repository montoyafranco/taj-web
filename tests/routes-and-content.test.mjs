import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const WH_SLUGS = ['argentina', 'chile', 'espana', 'uruguay', 'panama'];

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (entry.isFile() && exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

test('Rutas duales Working Holiday: existen los 5 Hubs y las 5 guías como-aplicar', () => {
  for (const slug of WH_SLUGS) {
    const hubFile = path.join(ROOT, 'src', 'pages', 'working-holiday', `${slug}.astro`);
    const applyFile = path.join(ROOT, 'src', 'pages', 'working-holiday', `como-aplicar-${slug}.astro`);
    assert.ok(fs.existsSync(hubFile), `Falta hub de país: ${hubFile}`);
    assert.ok(fs.existsSync(applyFile), `Falta guía cómo aplicar: ${applyFile}`);
  }
});

test('Sitemap estático incluye las 5 rutas nuevas como-aplicar-*', () => {
  const sitemap = fs.readFileSync(path.join(ROOT, 'public', 'sitemap.xml'), 'utf8');
  for (const slug of WH_SLUGS) {
    assert.ok(
      sitemap.includes(`https://teayudojapon.com/working-holiday/como-aplicar-${slug}`),
      `Falta /working-holiday/como-aplicar-${slug} en public/sitemap.xml`,
    );
  }
});

test('Higiene editorial y tipográfica: cero Poppins, guiones largos, voseo ni check emoji', () => {
  const files = walkFiles(path.join(ROOT, 'src'), ['.astro', '.ts', '.css']);
  const voseoRe = /\b(tenés|podés|vas a|armás|pedís|llevá|fijate|revisá|elegí|acá|querés|mirá|che|figurás|sabés|hacés|venís|volvés|salís|encontrás)\b/i;

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);
    assert.equal(content.includes('Poppins'), false, `Poppins detectado en ${rel}`);
    assert.equal(content.includes('—'), false, `Guión largo detectado en ${rel}`);
    assert.equal(content.includes('✅'), false, `Emoji ✅ detectado en ${rel}`);
    assert.equal(voseoRe.test(content), false, `Voseo o "vas a" detectado en ${rel}`);
  }
});

test('Higiene editorial: cero caracteres CJK (kanji/hiragana/katakana) en src/pages y src/data', () => {
  const dirs = [path.join(ROOT, 'src', 'pages'), path.join(ROOT, 'src', 'data')];
  const cjkRe = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/;

  for (const dir of dirs) {
    const files = walkFiles(dir, ['.astro', '.ts']);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      const rel = path.relative(ROOT, file);
      assert.equal(cjkRe.test(content), false, `Caracteres CJK detectados en ${rel}`);
    }
  }
});

test('Tablas responsivas mobile: celdas en modo tarjeta usan display: block (no flex/grid) y label ::before en bloque', () => {
  const css = fs.readFileSync(path.join(ROOT, 'src', 'styles', 'global.css'), 'utf8');

  const tdBlock = css.match(/\.guide-table\.guide-table-cards\s+tbody\s+td\s*\{([^}]*)\}/);
  assert.ok(tdBlock, 'Falta regla .guide-table.guide-table-cards tbody td en global.css');
  assert.match(tdBlock[1], /display\s*:\s*block\s*;/, 'tbody td en modo tarjeta debe usar display: block para no fragmentar <strong>/<em>/<a>');
  assert.equal(/display\s*:\s*(?:inline-)?(?:flex|grid)\b/.test(tdBlock[1]), false, 'tbody td en modo tarjeta no debe usar flex ni grid');

  const labelBlock = css.match(/\.guide-table\.guide-table-cards\s+tbody\s+td\[data-label\]::before\s*\{([^}]*)\}/);
  assert.ok(labelBlock, 'Falta regla ::before para data-label en global.css');
  assert.match(labelBlock[1], /display\s*:\s*block\s*;/, 'td[data-label]::before debe usar display: block');

  const baseTableBlock = css.match(/\.guide-table\s*\{([^}]*)\}/);
  assert.ok(baseTableBlock, 'Falta regla base .guide-table en global.css');
  assert.equal(/min-width\s*:\s*560px/.test(baseTableBlock[1]), false, '.guide-table base no debe forzar min-width: 560px en tablas de 2 columnas');
});

