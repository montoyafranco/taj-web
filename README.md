# TeAyudoJapón (`taj-web`)

Sitio estático editorial en español sobre Working Holiday Japón 2027, trámites de residencia, alojamiento, trabajo, impuestos y simuladores prácticos. Construido con **Astro 5** + **Tailwind CSS v4**.

## Requisitos
- **Node.js** `>=22.19.0` (requerido por `undici` y para ejecutar `node --test` directamente sobre módulos TypeScript).

## Comandos principales
```bash
npm run dev      # Servidor local de desarrollo
npm test         # Tests unitarios nativos (tests/*.test.mjs)
npm run build    # Build estático en dist/
npm run audit    # Auditoría técnica 5/5 de dist/ (GA4 Consent Mode v2, hrefs, canonical/og:image, assets, afiliados)
```

## Estructura clave
- `src/data/countries.ts`: **Fuente única de verdad** por país (cupos, edades, fondos, seguro consular vs. NHI, aranceles, URLs oficiales exactas y checklists). Alimenta `CountrySwitcher.astro`, `index.astro`, `CountryVisaSelector.astro`, `LandingBudgetCalculator.astro` y las páginas `/working-holiday/*`.
- `src/data/journey.ts`: Mapa editorial de las 5 etapas del portal.
- `src/data/affiliates.ts`: Registro central de afiliados (mantener `active: false` hasta confirmar URLs y acuerdos reales).
- `src/lib/calculators.ts`: Funciones puras (sin DOM) de impuestos NTA 2026/2027, presupuesto mensual, ingresos con salario mínimo legal MHLW oct. 2026 y *Arrival Runway*.
- `tests/calculators.test.mjs`: Suite de pruebas unitarias con `node:test` + `node:assert/strict`.
- `scripts/audit-dist.mjs`: Auditoría obligatoria post-build (`5/5 PASS`).

## Reglas de edición (no romper)
- No modificar la paleta `@theme` de `src/styles/global.css` ni la estructura `.taj-marker` + `.taj-ink-*`.
- Mantener **0** usos de `IntersectionObserver` en `src/`.
- Preservar **GA4 Consent Mode v2** (`G-C0P26WTETJ`, sin `<script src="...gtag/js">` estático) y Vercel Web Analytics.
- Distinguir siempre **Fuente oficial** (`type="official"` con URL exacta y `verifiedDate` explícito), **Estimación editorial** (`type="estimate"`) y **Experiencia real** (`type="experience"`).
- No enviar jamás montos personales ni PII en eventos de analítica (`window.__tajTrackEvent`).
