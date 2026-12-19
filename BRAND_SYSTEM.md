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

## 4. Tipografía Editorial y Marcador Luminoso (Regla Global TAJ)
1. **Técnica obligatoria de 2 `<span>` anidados:**
   - Contenedor externo: `.taj-marker .taj-marker--{variante}` (franja pastel luminosa del `26%` en la base, `background-position: 0 92%` y `box-decoration-break: clone`).
   - Span interno: `.taj-ink-gradient` (solo para `--hero`) o `.taj-ink--{etapa}` (`background-clip: text` con degradado vivo de alto contraste + fallback sólido AA; nunca gris/marrón apagado ni combinados en el mismo `<span>`).
   - **Exclusivo sobre fondos claros (`#FFFFFF` / `#F8FAFC`).** Nunca aplicar `.taj-marker` sobre tarjetas o bloques oscuros (`bg-slate-950`, `bg-ink`).
2. **Mapa oficial de variantes por sección/guía:**
   - `--hero` + `.taj-ink-gradient` (Carmesí → Coral + barra durazno/rosa/celeste): Home, hubs generales, *Quiénes somos* (`/sobre-mi`), *Comunidad*, *Asesorías*, páginas institucionales/legales (en legales mantener sobriedad sin marcador).
   - `--etapa1` + `.taj-ink--etapa1` (Carmesí): guías de Visa y países (`working-holiday-japon`, `working-holiday/*`, `visas-sin-convenio`, `wh-alemania`).
   - `--etapa2` + `.taj-ink--etapa2` (Ámbar): Presupuesto, dinero, bancos/remesas, vida barata, compras/tax-free (`presupuesto`, `vida-barata-japon`, `tax-free-compras-japon`).
   - `--etapa3` + `.taj-ink--etapa3` (Ocean): Primeros trámites (Día 0–14), internet/chip, transporte, salud/NHI, vida cotidiana (`primeros-tramites-japon`, `internet-chip-japon`, `transporte`, `salud`).
   - `--etapa4` + `.taj-ink--etapa4` (Teal): Alojamiento y sharehouses (`alojamiento-sharehouse-japon`).
   - `--etapa5` + `.taj-ink--etapa5` (Coral): Trabajo, Uber Eats, impuestos/pensión, irse de Japón (`trabajo`, `uber-eats-japon`, `impuestos`, `irse-de-japon`).
3. **Disciplina de uso (anti-saturación y anti-IA):**
   - **En `<h1>` de cada página/guía:** `font-extrabold tracking-[-0.025em] leading-[1.12]` sobre fondo claro; resaltar únicamente **1 frase clave de 2 a 4 palabras** (nunca el `<h1>` entero).
   - **En `<h2>`:** solo en hubs/landings o 1–2 títulos estrella; **NO** aplicarlo en cada `<h2>` de guías largas (mantiene calma de lectura).
   - **Fondos y limpieza:** fondos claros/blancos nítidos, cero kanjis decorativos inventados en encabezados (solo kanjis reales cuando enseñan un trámite/término útil), cero sellos falsos ni puntitos flotantes cerca del texto.
   - **Tono de copy:** directo, natural y aclarador; evitar muletillas de IA (*"cero humo"*, *"la verdad sin humo"*, exceso de guiones largos `—`, negritas cada tres palabras).
