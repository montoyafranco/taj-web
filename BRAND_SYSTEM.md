# BRAND SYSTEM — Te Ayudo Japón

> **LOCK DE DISEÑO:** No alterar los tokens oficiales definidos en `@theme` de `src/styles/global.css`.

## 1. Paleta de Colores Oficial
- **Primary (Carmesí de marca):** `#C8102E` (`--color-primary`)
- **Primary Dark (Hover / Énfasis):** `#9B0D24` (`--color-primary-dark`)
- **Accent Soft / Blush:** `#FEF2F2` (`--color-accent-soft`) y `#FFF1F2` (`--color-blush` / `rose-50`)
- **Surface (Fondo claro base):** `#F8FAFC` (`--color-surface`)
- **Surface Card (Superficie tarjetas):** `#FFFFFF` (`--color-surface-card`)
- **Ink (Tinta principal navy oscura):** `#0F172A` (`--color-ink`, `--color-footer-bg`)
- **Ink Muted (Texto secundario):** `#334155` (`--color-ink-muted`)
- **Needle (Aguja oscura BrandMark):** `#111827` (`--color-needle`)
- **Borders (Bordes y separadores):** `#E2E8F0` (`--color-border`) y `#F1F5F9` (`--color-border-subtle`)
- **Estados y CTAs:**
  - WhatsApp: `#25D366` / hover `#1EBE5D`
  - Success: `#059669` · Warning: `#D97706` · Danger: `#DC2626`

## 2. Tipografía
- **Familia principal:** `Poppins` (`400`, `600`, `700`, `800`) con fallback `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` (`--font-sans`).
- **Cifras y simuladores:** Usar siempre `tabular-nums` en montos, contadores y sliders.

## 3. Uso de `BrandMark` (`src/components/BrandMark.astro`)
- Isotipo oficial: cuadrado redondeado carmesí (`#C8102E`), disco blanco (`#FFFFFF`) y aguja de brújula (`#111827`).
- Presets: `xs` (20 px), `sm` (24 px), `md` (32 px, Navbar), `lg` (44 px).
- Acompañar siempre con el wordmark **Te Ayudo Japón** en `Navbar` y `Footer`; no reinterpretar colores ni proporciones fuera de props oficiales.
