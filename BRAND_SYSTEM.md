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
- Isotipo oficial: cuadrado lleno carmesí (`#C8102E`) de borde a borde sin margen externo, portal torii blanco (`#FFFFFF`) con travesaño inferior continuo y brújula circular (`#141B2D`) centrada debajo con 4 marcas cardinales blancas y aguja diagonal 45 grados hacia el noreste (punta superior blanca, punta inferior `#C8102E` y pivote `#141B2D`).
- Presets: `xs` (20 px), `sm` (24 px), `md` (32 px, Navbar), `lg` (44 px).
- Acompañar siempre con el wordmark **Te Ayudo Japón** en `Navbar` y `Footer`; no reinterpretar colores ni proporciones fuera de props oficiales.
- Fuente única de contacto y redes oficiales: `src/data/socials.ts` (`@teayudojapon` en Instagram, TikTok, YouTube y Facebook, comunidad WhatsApp oficial y correo `teayudojapon@gmail.com`).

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
   - **Fondos y limpieza:** fondos claros/blancos nítidos, cero kanjis ni kana en el contenido editorial (usar únicamente romaji limpio según la Sección 5), cero sellos falsos ni puntitos flotantes cerca del texto.
   - **Tono de copy:** directo, natural y aclarador; seguir íntegramente las reglas de la Sección 5.

## 5. Guía de Voz Editorial y Uso de Japonés
1. **Voz única (español panhispánico cercano con tuteo):**
   - Usar **tuteo cálido, directo y natural** en todas las guías, botones, alertas, FAQs y microcopys (`tienes`, `puedes`, `lleva`, `pide`, `revisa`, `te conviene`, `vas a necesitar`, `asegúrate`).
   - Prohibido el voseo (`tenés`, `podés`, `llevá`, `fijate`, `vos`, `revisá`, `elegí`), el `vosotros` y los regionalismos cerrados (`al pedo`, `che`, `garpar`, `chamba`, `laburar`, `plata` → `dinero`, `heladera` → `refrigerador`, `lavarropas` → `lavadora`).
   - Excepción mínima permitida: `/sobre-mi` puede conservar un tono ligeramente más personal al contar la historia propia, manteniendo la misma claridad y limpieza.
2. **Claridad paso a paso ("explícamelo fácil"):**
   - Escribir como un amigo que ya pasó por los trámites y te ahorra dolores de cabeza.
   - Oraciones cortas y directas (preferir 12 a 22 palabras; evitar subordinadas eternas).
   - Párrafos cortos (2 a 3 líneas máximo) con una sola idea clara por párrafo.
   - Explicar procesos en orden cronológico real y dejar explícito qué es obligatorio por ley frente a qué es recomendación práctica.
3. **Eliminación total de tics de IA:**
   - **CERO guiones largos (`—`, `&mdash;`)** en el contenido visible de `.astro`, `src/data/`, `src/lib/`, `src/layouts/` y `src/components/`. Reemplazarlos por punto seguido, coma o paréntesis naturales.
   - Prohibidas las muletillas artificiales de IA: *"cero humo"*, *"guía real de calle"* repetitivo, *"tu guía definitiva"*, *"cabe destacar"*, *"es fundamental tener en cuenta"*, *"en el dinámico..."*, *"sumérgete"*, *"un viaje inolvidable"*, *"sin lugar a dudas"*, *"en conclusión"*.
   - Negritas (`<strong>`) reservadas únicamente para el dato o la decisión clave de cada bloque.
   - Evitar divisores visuales redundantes (`<hr>` innecesarios) donde los encabezados y el espaciado ya separan bien las secciones.
4. **Regla estricta de japonés (cero kanjis, kana ni macrones):**
   - **Prohibidos** en el contenido editorial los caracteres kanji/kana (`[\u3040-\u30FF\u4E00-\u9FFF]`), la puntuación CJK, los macrones (`āīūēō`), los glosarios de kanjis y las tarjetas de frases para mostrar en ventanilla.
   - **Términos cotidianos o ya conocidos:** escribirlos SOLO en romaji natural, sin kanji ni explicaciones pesadas repetidas (*Zairyu Card*, *Kuyakusho*, *Shiyakusho*, *Nenkin*, *Shakai Hoken*, *Juminzei*, *Yuucho Bank*, *Baito*, *Konbini*, *Hanko*, *Sharehouse*, *Suica*, *Pasmo*).
   - **Trámites, formularios y procesos oficiales:** escribirlos SIEMPRE en **romaji simple + traducción clara al español entre paréntesis** la primera vez en cada sección, sin kanjis ni macrones:
     - *Tennyu-todoke* (registro de domicilio)
     - *Tenshutsu-todoke* (baja de domicilio al mudarte o irte)
     - *Juminhyo* (certificado de residencia)
     - *Kokumin Kenko Hoken* o NHI (Seguro Nacional de Salud)
     - *Shikaku Kakuninsho* (certificado de seguro médico)
     - *Shotoku Shinkoku* (declaración de ingresos en ¥0)
     - *Keigen* (reducción del 70 % sobre la cuota fija del seguro)
     - *Kokumin Nenkin* (Pensión Nacional)
     - *Zengaku Menjo* (exención total de pensión)
     - *Nofu Yuyo* (aplazamiento de pago)
     - *Gakusei Nofu Tokurei* (régimen especial estudiantil)
     - *Keizoku Shinsa* (renovación automática)
     - *Nofusho* (boleta de pago)
     - *Dattai Ichijikin* (reembolso de pensión al salir de Japón)
     - *Rirekisho* (currículum japonés)
     - *Sodai Gomi* (basura pesada)
     - *Gaimen Kirikae* (canje de licencia de conducir)
     - *Zeirishi* (asesor fiscal certificado)
     - *Zeimusho* (oficina de impuestos)
     - *Columna Ko* (tabla principal de retención salarial)

## 6. Tarjetas KPI / Fichas Técnicas (`KpiInfoGrid` + `KpiInfoCard`)
Sistema editorial unificado para fichas técnicas, resúmenes `TL;DR`, KPIs de países, estadísticas y resultados de calculadoras sobre fondo claro:
1. **Jerarquía obligatoria de 3 niveles** (con `pr-11` en la cabecera para evitar colisiones con la esquina diagonal):
   - **Nivel 1 (`label` + `badge` opcional):** etiqueta corta en mayúsculas (`10–11 px`, `tracking-[0.06em]`, `text-slate-500`) + micro-pill opcional (`rounded-full`, `9.5 px`).
   - **Nivel 2 (`value`):** cifra o dato principal **corto y escaneable** (`1.15–1.28 rem`, `font-extrabold`, `tabular-nums`, 1 o máximo 2 líneas).
   - **Nivel 3 (`sublabel`):** nota secundaria (`12 px`, `text-slate-500`) que conserva todo matiz legal, consular o rango alternativo sin perder información.
2. **Cinta diagonal superior derecha con ícono SVG blanco:**
   - Triángulo sólido de `48×48 px` (`clip-path: polygon(0 0, 100% 0, 100% 100%)`) con ícono SVG inline de trazo fino (`15 px`, `stroke-width="2"`).
   - **Prohibidos los emojis** dentro de etiquetas KPI, fichas técnicas y cabeceras de `SourceBadge`.
3. **Borde fino semántico (`tone`) y uso de `dashed`:**
   - Paleta semántica cerrada: `sky`, `ocean`, `amber`, `coral`, `crimson`, `teal`, `slate` y `emerald` (mapeo literal de clases Tailwind v4, sin interpolación dinámica).
   - El borde discontinuo (`dashed={true}`) se reserva exclusivamente a **solvencia/fondos demostrables, alertas condicionales o montos estimados**.
4. **Fuente oficial en cabecera del grid:**
   - Las fichas usan `<SourceBadge compact={true} ... />` en la esquina derecha de `KpiInfoGrid` (`data-source-link="1"`, URL oficial y fecha de verificación). **No** gastar una tarjeta del grid solo para citar la fuente.
5. **Exclusión en bloques oscuros:**
   - No aplicar la cinta diagonal clara ni fondo blanco dentro de contenedores deliberadamente oscuros (`bg-ink`, `bg-slate-950`, como la tarjeta destacada de Trabajo en la Home).
