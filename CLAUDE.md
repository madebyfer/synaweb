# SYNA — reglas permanentes del proyecto

Web experiencial de SYNA, negocio chileno de marketing creativo y estratégico (Concepción, 2025, dos socias).
Fase actual: **laboratorio creativo / prototipo v0.5**. El copy y la composición son provisionales;
el logo, la paleta y la tipografía YA están definidos por la marca.

## Fuente de verdad
1. **`SYNA_marca.md`** — manual de marca (logo, color, tipografía, espaciado, sombras, componentes, estilo).
   Si algo de este repo lo contradice, manda el manual.
2. `docs/design-system.md` — cómo se traduce el manual a tokens web.
3. `docs/art-direction.md`, `docs/motion-design.md`, `docs/project-brief.md`, `docs/asset-requirements.md`.
4. **`docs/syna-asset-production.md`** — registro de recursos provisionales/definitivos (mantener al día).

## Reglas de marca (no negociables)
- **Logo**: solo desde `brand/logo/*.svg` vía `<SynaLogo>` (lee el trazado del archivo original en build).
  Nunca redibujarlo ni escribir «SYNA» con una fuente como logotipo. Solo en blanco, negro o azul.
  Sin degradados, sombras, contornos, deformaciones, rotaciones ni recortes. Espacio libre: 48 u a 1000 px
  (ya incluido en el viewBox). Escalar solo de forma uniforme. Las máscaras de pincel son solo de entrada:
  el estado final es el logo intacto.
- **Paleta**: los 9 colores de `src/styles/tokens.css`. Gris claro NUNCA como texto. Sobre azul, texto y
  logo en blanco. Texto azul chico → azul oscuro. Textos largos en noche, no en negro.
- **Tipografía**: Dela Gothic One (titulares, MAYÚSCULAS; sustituye a Extenda), Antonio (pastillas,
  subtítulos, cifras), Montserrat (cuerpo, eyebrow), Fraunces SOFT (sustituye a Loubag; UNA frase por escena).
  Nada de letra manuscrita: lo hecho a mano va solo en los trazos.
- **Gestos de marca**: titular en dos tiempos (una línea llena + una en contorno, máx. 3 líneas),
  pastilla, resaltado, trazos a mano (1–2 por escena), sombra «bloque» (una por escena).
- Marca plana: sin sombras por defecto. Esquinas rectas; 4/8 px provisorios; pastillas redondas.
- Párrafos alineados a la izquierda, máx. ~45 caracteres por línea (`--measure`), nunca justificados.
- **Posicionamiento**: SYNA es primero marketing creativo y estratégico (creatividad, estrategia, tecnología).
  La IA es una capacidad relevante, NUNCA la primera impresión ni el eje único. No abrir con «no vendemos
  una plataforma».
- Copy en español de Chile con «tú». El descriptor «Strategic Marketing & AI Studio» NO está aprobado:
  no usarlo. Servicios: nombres SOLO desde `config/content.ts › serviceNames` (hoy SYNA Learn · SYNA Partner).
- Socias: no inventar nombres, biografías ni fotos (placeholders explícitos «pendiente»).
- Prohibido además: bento grids, tarjetas SaaS, glassmorphism, degradados, robots/cerebros/hologramas,
  cyberpunk, partículas, fotos de stock, fade-in repetitivo.
- ALUNA = referencia principal de experiencia (reinterpretar, nunca copiar). Active Theory = inmersión.

## Stack
React 19 + Vite + TypeScript, CSS propio, GSAP 3 (+ ScrollTrigger, SplitText, DrawSVG, CustomEase,
@gsap/react), Lenis. Fuentes autoalojadas (@fontsource + Montserrat precargada desde `public/fonts`).
**No añadir dependencias sin justificar** una interacción concreta.

## Arquitectura
```
brand/logo/     SVG originales del logo (no editar)
src/config/     motion.ts, scenes.ts (narrativa cromática), content.ts (copy), fonts.ts,
                assets.ts (REGISTRO de recursos), projects.ts (laboratorio), services.ts (prisma)
src/styles/     tokens.css (fuente de verdad web), base.css (utilidades .titular .outline .accent .label
                .condensed .resaltado), fonts.css
src/hooks/      useExperience (phase/tone/scene/menuOpen), useLenis, useReducedMotion, useFinePointer, useInView
src/components/ graphics/ (SynaLogo, BrushMask, HandStroke + strokes.ts, rope.ts, blob.ts, Grain,
                SynaAsset + Poster = recursos reemplazables)
                layout/ (Nav = encabezado fijo, Menu) · ui/ (Pill, Magnetic, Cursor) · animations/ (SceneDirector)
src/scenes/     Intro, Hero (diorama 3D), Manifiesto (muro), Socias (cartas), Servicios (prisma 3D),
                Laboratorio (túnel 3D), Sistema
src/sections/   Contacto (+ pie)
public/assets/  <sección>/ archivos definitivos (ver registro)
```
- **Recursos visuales**: nunca `<img>` directo en una escena; siempre `<SynaAsset id>` + entrada en
  `config/assets.ts` + ficha en `docs/syna-asset-production.md`. Contenido demostrativo SIEMPRE etiquetado
  (Concepto/Demo/Experimento/Sistema); nunca clientes, testimonios ni resultados inventados.
- Cada componente lleva su `.css` al lado. Valores de diseño → siempre `var(--token)`.
- Importa GSAP **siempre** desde `src/config/motion.ts`.
- Una escena nueva = `<section data-scene="id" data-theme="…">` + entrada en `config/scenes.ts`.
- Animaciones dentro de `useGSAP` con `scope` y limpieza. ScrollTriggers creados cuando `phase === 'ready'`.
- **GSAP resetea la propiedad CSS `rotate`/`translate`/`scale` de lo que anima**: inclinaciones fijas en un
  envoltorio propio (ver `.dio__paper`, `.soc__rest`).
- **No pongas `transition: transform` en CSS sobre elementos que anime GSAP** (lee valores intermedios y
  deja elementos a escala 0 / desplazados). Ya pasó con las piezas del sistema y con las pastillas.
- Bucles rAF: `gsap.ticker` + pausa fuera de pantalla (`useInViewRef`).

## Accesibilidad y rendimiento
- `prefers-reduced-motion`: sin pins, sin Lenis, sin cursor propio, composición final estática.
- Táctil: sin cursor propio; Pointer Events; `touch-action` solo donde se arrastra.
- Teclado: todo lo interactivo es `<button>`/`<a>`; el menú es un diálogo con `inert` en el resto.
- **LCP**: no ocultes (opacity/visibility) el contenido del hero en su entrada; el texto de cuerpo usa
  Montserrat precargada. Objetivos: LCP < 2,5 s · CLS < 0,1 · INP ≤ 200 ms.

## Comandos
`npm run dev` · `npm run build` (incluye typecheck) · `npm run preview`
