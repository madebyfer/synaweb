# Recursos — SYNA

> Recursos **de las escenas** (laboratorio, servicios, contacto): ver el registro operativo
> [`syna-asset-production.md`](syna-asset-production.md). Este documento cubre identidad y recursos globales.

Estado de los recursos gráficos de la web y cómo producir los pendientes para integrarlos sin rehacer la
interfaz. Reglas de marca: [`SYNA_marca.md`](../SYNA_marca.md). Paleta: solo los 9 colores.
Prioridad: **P1** (antes de mostrar a terceros) · **P2** (siguiente iteración) · **P3** (deseable).

Convenciones: SVG optimizados (SVGO), trazos a mano como `stroke` (no contornos) para poder dibujarlos,
`viewBox` limpio, `currentColor` si deben cambiar de color. Raster en WebP/AVIF + PNG de respaldo.

## Ya integrados
| ID | Recurso | Estado |
|---|---|---|
| A-01 | Logo (5 versiones) | ✅ `brand/logo/`, usado vía `<SynaLogo>` sin modificar el trazado |
| A-08 | Favicon | ✅ `public/favicon.svg` = `syna_azul_blanco.svg` (falta PNG 180/512, ver abajo) |
| A-03 | Tipografía | ✅ con alternativas gratuitas (Dela Gothic One, Antonio, Montserrat, Fraunces) |

---

### A-03b · Licencias web de Extenda 60 Giga y Loubag — P2
- **Propósito:** usar las fuentes de marca reales en la web (hoy sustitutas gratuitas).
- **Ojo:** la licencia de Canva **no** cubre la web; la versión gratis de Extenda es solo uso personal.
- **Formato:** WOFF2 (subset latin), `public/fonts/`. Basta con añadir `@font-face`: los tokens
  `--font-display` y `--font-accent` ya las listan primero.

### A-02 · Iconos de app y Open Graph — P1
- `apple-touch-icon.png` 180×180 y `icon-512.png` desde `syna_azul_blanco.svg` (exportar, no redibujar).
- `public/images/og-syna.png` 1200×630: fondo azul, logo blanco centrado respetando 48 px de espacio libre
  a escala, opcionalmente un titular en dos tiempos y un trazo. Sin transparencia.

### A-04 · Set de piezas «Tu sistema» — P2
- **Propósito:** sustituir los blobs procedurales por formas con más carácter, coherentes con el pincel del logo.
- **Ubicación:** `Sistema.tsx` (`.sys__node-shape`).
- **Descripción:** 6 formas orgánicas distintas (Estrategia, Creatividad, Herramientas IA, Automatización,
  Criterio humano, Autonomía), cada una con un pequeño rasgo interior propio (no iconos genéricos).
- **Formato:** SVG 200×200 centrado, transparente. **Capas:** `shape`, `outline`, `detail`.
- **Animación:** respiración, blanco → azul al conectarse, pulso.
- **Prompt:** «Set of six organic abstract shapes, each unique silhouette like torn paper pieces with
  slightly rough brush edges, each with one small distinctive inner mark, flat vector, white fill with
  2px #1D1D25 outline, no shading, no gradients».

### A-05 · Trazos a mano definitivos — P1
- **Propósito:** los trazos del manual (rayitas, doble subrayado, flecha, círculo, ola) dibujados por las
  socias o en tableta, para sustituir los provisionales de `src/components/graphics/strokes.ts`.
- **Formato:** SVG de **trazo único abierto** (sin expandir), 3 variantes de cada uno.
  viewBox: tachado/doble subrayado 300×40 · círculo 300×120 · flecha 120×120 · ola 400×40 · rayitas 60×60.
- **Animación:** DrawSVG (la dirección del path = dirección del dibujo). **Color:** azul / blanco.
- **Producción:** Illustrator con pincel; mantener como trazo (no «expandir apariencia»).

### A-06 · Textura de papel/grano — P2
- Sustituye el grano procedural (`Grain.tsx`). PNG/WebP gris, **tileable**, 512×512, < 40 kB,
  `public/textures/grain.webp`. Idealmente la misma textura de los posts (PostFrame).
- **Prompt:** «Seamless tileable subtle paper grain texture, neutral gray, fine fiber noise, no stains, flat lighting».

### A-07 · FotoSticker — P2
- **Propósito:** recortes B/N con borde blanco grueso, levemente girados (manual › 7), para la futura
  sección de las socias y para SYNA Partner.
- **Formato:** PNG/WebP con transparencia, recorte limpio, 1600 px lado largo; el borde blanco se puede
  generar en CSS/SVG (`shadow-sticker`) o venir horneado.
- **Contenido:** fotografía real (no stock) de las socias / procesos de trabajo.

### A-09 · TarjetaPaso y Checklist — P3
- Componentes de contenido para explicar SYNA Learn / Partner (ya implementados con copy provisional). Necesitan copy (3–5 pasos/ítems),
  no recursos gráficos nuevos salvo el «check» a mano (añadir a A-05).

### A-10 · Cursor (variantes) — P3
- Variante del anillo para estados especiales. SVG 48×48 `currentColor`.

### S-01…S-04 · Sonido opcional — P3
| ID | Sonido | Formato | Duración |
|---|---|---|---|
| S-01 | Ambiente: textura de papel / cuerda grave, loop | OGG + MP3, −18 LUFS | 30–60 s |
| S-02 | «Pluck» del hilo (hero) | OGG + MP3 | < 400 ms ×3 |
| S-03 | Nudo al conectar piezas | OGG + MP3 | < 300 ms |
| S-04 | Rotura del hilo | OGG + MP3 | < 400 ms |
Ubicación `public/audio/`. Solo si el usuario lo activa.
