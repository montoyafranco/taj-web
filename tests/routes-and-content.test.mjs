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
  const voseoRe = /\b(tenés|podés|vas a|armás|pedís|llevá|fijate|revisá|elegí|acá|querés|mirá|che)\b/i;

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT, file);
    assert.equal(content.includes('Poppins'), false, `Poppins detectado en ${rel}`);
    assert.equal(content.includes('—'), false, `Guión largo detectado en ${rel}`);
    assert.equal(content.includes('✅'), false, `Emoji ✅ detectado en ${rel}`);
    assert.equal(voseoRe.test(content), false, `Voseo o "vas a" detectado en ${rel}`);
  }
});
