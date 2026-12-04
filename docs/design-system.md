# Design system web — SYNA (v0.2)

Traducción a la web del manual de marca **[`SYNA_marca.md`](../SYNA_marca.md)** (manda sobre este documento).
Fuente de verdad en código: `src/styles/tokens.css` · utilidades: `src/styles/base.css`.

## 1. Logo
- Archivos originales en `brand/logo/` (5 versiones, SVG 1000×1000, un único trazado idéntico).
- En la web se usa **`<SynaLogo>`** (`src/components/graphics/SynaLogo.tsx`): importa
  `syna_negro_transparente.svg` como texto en build y extrae su trazado **sin modificarlo**.
- **viewBox** = contorno del lettering (medido: x 107,1 · y 334,4 · 759,7 × 367,9) **+ 48 u por lado**
  → el espacio libre mínimo del manual viaja con el logo a cualquier tamaño. Proporción 1,845:1.
- **Color** solo `azul` | `blanco` | `negro` (prop `color`) o `var(--logo)`, que los temas limitan a esos tres:

| Fondo | Logo |
|---|---|
| Azul | blanco |
| Noche / negro | blanco |
| Papel / cielo / blanco | negro (nav) o azul (intro, cierre) |

- Prohibido: degradados, sombras, contornos, deformar, rotar, recortar. Escala solo uniforme.
- Animación permitida: **máscara de pincel de entrada** (`BrushMask`, 4 pasadas diagonales S·y·n·a) que se
  retira al terminar; cambio de color nítido (sin interpolar tonos intermedios); vuelo con escala uniforme.
- Favicon: copia de `syna_azul_blanco.svg` en `public/favicon.svg`.

## 2. Color
| Token | HEX | Uso en web |
|---|---|---|
| `--syna-azul` | #316FD2 | Escenario del hero, pastilla azul, piezas conectadas, trazos a mano, titulares grandes |
| `--syna-azul-oscuro` | #2A60BC | Texto azul chico sobre claros (contador de la intro, resaltado sobre azul) |
| `--syna-negro` | #000000 | Logo sobre fondos claros (nav) |
| `--syna-noche` | #1D1D25 | Laboratorio, menú, texto largo, hilos de «Tu sistema» |
| `--syna-gris` | #5E606D | Texto secundario sobre papel/cielo |
| `--syna-gris-claro` | #C1C5D0 | **Solo** líneas y bordes (`--line`). Nunca texto |
| `--syna-papel` | #F0F2F1 | Intro |
| `--syna-cielo` | #DCE8F4 | Escena «Tu sistema», cierre; texto secundario sobre noche |
| `--syna-blanco` | #FFFFFF | Texto y logo sobre azul/noche, piezas sueltas |

### Temas (`data-theme` en cada `<section>`)
| Token | claro (raíz) | `dark` | `blue` | `paper` / `sky` |
|---|---|---|---|---|
| `--surface` | blanco | noche | azul | papel / cielo |
| `--ink` | noche | blanco | blanco | noche |
| `--muted` | gris | **cielo** | blanco | gris |
| `--logo` | azul | blanco | blanco | azul |
| `--thread` | noche | blanco | noche | noche |
| `--shadow-bloque` | noche | azul | noche | noche |

### Contraste verificado (WCAG 2.1, calculado)
| Combinación | Ratio | Texto chico |
|---|---|---|
| blanco / azul | 4,84 | sí |
| azul / papel | 4,31 | **no** — solo titulares grandes |
| azul oscuro / papel | 5,34 | sí |
| azul oscuro / blanco | 6,00 | sí (resaltado del hero) |
| noche / cielo | 13,46 | sí |
| cielo / noche | 13,46 | sí (secundario en escenas oscuras) |
| blanco / noche | 16,74 | sí |
| gris / papel | 5,54 | sí |
| gris / cielo | 5,01 | sí |
| azul / cielo | 3,90 | no — solo gráfico / grande |

Reglas: sobre azul todo en blanco; nunca texto negro chico sobre azul; texto azul chico → azul oscuro.
La transición noche → cielo pasa por azul (`via` en `config/scenes.ts`) para no generar grises.

## 3. Tipografía
| Rol | Marca | Web (ahora) | Token | Clase |
|---|---|---|---|---|
| Titulares, MAYÚSCULAS | Extenda 60 Giga (pago) | **Dela Gothic One** | `--font-display` | `.titular` (+ `.outline`) |
| Pastillas, subtítulos, cifras | Antonio | Antonio | `--font-condensed` | `.condensed`, `.pill` |
| Encabezado (eyebrow), cuerpo, notas | Montserrat | Montserrat (precargada) | `--font-sans` | `.label`, body |
| Acento (una frase por escena) | Loubag (pago) | **Fraunces** SOFT 100 | `--font-accent` | `.accent` |

`--font-display` y `--font-accent` ya listan Extenda/Loubag primero: si se compra la licencia web, basta con
añadir su `@font-face` (WOFF2 en `public/fonts/`) y se usarán automáticamente.

Escala (manual › referencia web → token fluido): display 64 → `--fs-display` 40–104 · h1 40 → `--fs-h1` 40–64 ·
title-condensed 36 → `--fs-condensed` · pill 20 → `--fs-pill` · h2 22 → `--fs-h2` · body 16 → `--fs-body` 16–18 ·
eyebrow/caption 13 → `--fs-eyebrow` · quote 28 → `--fs-quote`.
Medida de párrafo: `--measure: 45ch`, alineado a la izquierda.

## 4. Componentes web derivados del manual (§7)
| Manual | Web | Dónde |
|---|---|---|
| PostHeader (palabra · logo · palabra + línea fina) | `Nav` | toda la experiencia |
| Titular (lleno + contorno) | `.titular` + `.outline` | hero, servicios, laboratorio, sistema, contacto, menú (hover) |
| FraseDestacada | `.accent` | manifiesto («Y descubrir qué más es posible.») |
| Resaltado | `.resaltado` (`--resaltado-bg/ink`) | hero, sistema |
| Pastilla (azul/blanco/contorno/bloque) | `<Pill variant>` | intro, nav, hero, sistema |
| Trazo (rayitas, doble subrayado, flecha, círculo, ola) | `<HandStroke name>` + `strokes.ts` | intro, hero, servicios, laboratorio, sistema, contacto |
| PostFrame (grano sutil) | `<Grain>` | global |
| FotoSticker | `.dio__paper`, `.soc__face--front`, `.ct__photo` | hero, socias, contacto |
| TarjetaPaso | `.step` (borde punteado) | servicios (SYNA Learn) |
| Checklist | `.face__check` (casilla + check a mano) | servicios (SYNA Partner) |

## 5. Espaciado, esquinas, sombras
- Espaciado: `--space-2` 8 · `--space-4` 16 · `--space-5` 24 · `--space-7` 48 (espacio del logo) … `--gutter` fluido.
- Esquinas: `--radius-0` (por defecto) · `--radius-sm` 4 · `--radius-md` 8 (provisorios) · `--radius-pill`.
- Sombras: ninguna por defecto. `--shadow-sm/md/lg` (tono noche) · `--shadow-bloque` (5 px dura; una por
  escena: botón «Reordenar») · `--shadow-focus`.
- Capas `--z-*`: stage 0 · grain 1 · content 2 · nav 50 · menu 60 · intro 80 · cursor 100.

## 6. Motion tokens
Ver `motion-design.md`. `--dur-micro/short/base/long` (180/360/700/1200 ms), `--ease-out`, `--ease-in-out`,
`--ease-thread`; en GSAP `ease.out`, `ease.inOut`, `ease.pen`, `ease.thread`.
