# Registro de producción de recursos — SYNA

Registro vivo de los recursos visuales de la web: qué hay provisional, qué falta producir y cómo
sustituirlo **sin tocar secciones ni animaciones**. Actualízalo cada vez que entre un recurso real.

## Cómo funciona el sistema

```
src/config/assets.ts        ← registro (fuente de verdad técnica: rutas, tamaños, estado)
src/config/projects.ts      ← proyectos del Laboratorio (apuntan a un asset por id)
src/config/services.ts      ← caras del prisma de Servicios (apuntan a un asset por id)
src/config/content.ts       ← socias (apuntan a un asset por id) y nombres de servicio
src/components/graphics/SynaAsset.tsx  ← muestra el archivo real o el provisional
src/components/graphics/Poster.tsx     ← generador de provisionales (11 composiciones SVG)
public/assets/<sección>/    ← aquí van los archivos definitivos
```

**Para sustituir un provisional:**
1. Exporta el archivo con el tamaño y la relación de aspecto de la ficha.
2. Guárdalo con el **nombre exacto** en la carpeta indicada.
3. En `src/config/assets.ts`, cambia `ready: false` → `ready: true` en ese id.
4. Actualiza el estado en la tabla de abajo.

La caja de cada recurso se reserva con `aspect-ratio` desde el registro: al sustituir, la composición,
las animaciones e interacciones se mantienen y no hay saltos de layout. Si el recurso definitivo
necesita otra proporción, cámbiala en el registro (y revisa la escena), nunca en el componente.

Reglas: solo paleta SYNA · sin fotos de stock · nada de clientes, testimonios ni resultados inventados ·
el logo nunca va dentro de estos recursos (se usa siempre `<SynaLogo>`) · ningún recurso de ALUNA.

## Estado

| ID | Sección | Estado | Provisional actual |
|---|---|---|---|
| hero-sticker-a | Hero (diorama) | ⏳ provisional | ondas · cielo |
| hero-sticker-b | Hero (diorama) | ⏳ provisional | pinceladas · noche |
| hero-sticker-c | Hero (diorama) | ⏳ provisional | retícula · blanco |
| socia-1 | Quiénes somos | ⏳ provisional | pinceladas · blanco |
| socia-2 | Quiénes somos | ⏳ provisional | collage · blanco |
| svc-learn | Servicios | ⏳ provisional | pinceladas (transparente) |
| svc-partner | Servicios | ⏳ provisional | dueto (transparente) |
| lab-branding | Laboratorio | ⏳ provisional | símbolo · azul |
| lab-direccion | Laboratorio | ⏳ provisional | collage · papel |
| lab-campana | Laboratorio | ⏳ provisional | afiche · noche |
| lab-inmersiva | Laboratorio | ⏳ provisional | órbitas · noche |
| lab-desarrollo | Laboratorio | ⏳ provisional | retícula · cielo |
| lab-ecommerce | Laboratorio | ⏳ provisional | tipográfico «$» · blanco |
| lab-ia | Laboratorio | ⏳ provisional | pinceladas · azul |
| lab-automatizacion | Laboratorio | ⏳ provisional | nudos · papel |
| lab-datos | Laboratorio | ⏳ provisional | tramado · cielo |
| contacto-socias | Contacto | ⏳ provisional | dueto · blanco (sticker) |
| Piezas de «Tu sistema» | Tu sistema | ⏳ procedural | blobs (`blob.ts`), ver A-04 en asset-requirements |
| Textura de grano | Global | ⏳ procedural | `Grain.tsx`, ver A-06 |

> El muro del Manifiesto («Así se ha hecho siempre») y el «?» gigante son tipografía y CSS: no necesitan recurso.

---

## Fichas

### Hero — stickers del diorama (3)
Comunes: `public/assets/hero/<id>.webp` · WebP · sin transparencia (el borde blanco grueso lo pone el CSS) ·
fotografías REALES en blanco y negro, nunca stock · capa media del diorama.
**Animaciones:** parallax 3D con el ratón, entran volando desde el fondo girando, salen despedidas hacia los
lados con el scroll. Inclinación fija por CSS (−7°, 6°, −4°).

| Nombre de archivo | Tamaño / aspecto | Recurso definitivo |
|---|---|---|
| `hero-sticker-a.webp` | 800 × 1000 · 4:5 | Manos trabajando sobre bocetos o pantalla (proceso). |
| `hero-sticker-b.webp` | 800 × 800 · 1:1 | Detalle de una pieza de marca de SYNA (post, manual, paleta) sobre papel. |
| `hero-sticker-c.webp` | 800 × 1000 · 4:5 | Una de las socias en acción (pizarra, notebook). |

### Quiénes somos — cartas de las socias (2)
| Campo | `socia-1` / `socia-2` |
|---|---|
| Ubicación | `public/assets/socias/socia-1.webp`, `socia-2.webp` |
| Sección | Quiénes somos (`src/scenes/Socias.tsx`) |
| Dimensiones / aspecto | 900 × 1200 · 3:4 |
| Formato / transparencia | WebP · no (el borde blanco tipo sticker lo pone el CSS) |
| Definitivo | Retratos REALES en blanco y negro, mismo encuadre medio, misma luz y fondo para las dos. |
| Texto asociado | Nombre, rol y nota en `config/content.ts › socias.people` (hoy «pendiente»: **no inventar**). |
| Animaciones | Entran girando desde lados opuestos con el scroll; inclinación 3D hacia el cursor; se dan vuelta (rotateY 180°) al tocarlas para mostrar nombre y rol; un trazo azul con nudo las une. |

### Servicios — emblemas del prisma 3D
| Campo | `svc-learn` | `svc-partner` |
|---|---|---|
| Nombre de archivo | `svc-learn.webp` (o `.svg`) | `svc-partner.webp` (o `.svg`) |
| Ubicación | `public/assets/servicios/` | `public/assets/servicios/` |
| Sección | Servicios · cara 2 (azul) | Servicios · cara 3 (noche) |
| Dimensiones / aspecto | 1000 × 1000 · 1:1 | 1000 × 1000 · 1:1 |
| Transparencia | **sí** (sobre la cara azul) | **sí** (sobre la cara noche) |
| Definitivo | Aprender haciendo: una mano que aprende a trazar (pincel guiado). Blanco + noche. | Construir juntas: dos trazos que avanzan juntos. Blanco + azul. |
| Animaciones | Gira con la cara (rotateY), «respiración» (translateZ), inclinación con el ratón | Igual |

> Los nombres «SYNA Learn» / «SYNA Partner» se cambian en `config/content.ts › serviceNames`.
> Si se entrega en SVG: cambiar `file` a `.svg` en el registro.

### Laboratorio — túnel 3D (9 conceptos)
Comunes a las 9:
- **Ubicación:** `public/assets/laboratorio/<id>.webp`
- **Dimensiones:** 1200 × 1500 px · **Aspecto:** 4:5 · **Formato:** WebP calidad ~80 · **Transparencia:** no
- **Animaciones:** vuelo en profundidad con el scroll (translateZ), desvanecido por distancia, inclinación
  lateral (rotateY ±16°), parallax del punto de fuga, zoom + giro leve del interior al pasar el cursor.
- **Composición:** dejar aire en los bordes (el marco y la perspectiva recortan visualmente ~4%).
- **Contenido:** CONCEPTOS. Nunca logos de clientes reales ni métricas inventadas.

| Archivo | Disciplina · tipo | Recurso definitivo |
|---|---|---|
| `lab-branding.webp` | Branding · Concepto | Lámina de identidad de una marca imaginaria: símbolo, logotipo, paleta, aplicaciones. |
| `lab-direccion.webp` | Dirección artística · Experimento | Moodboard / collage: fotografía propia, recortes, tipografía, trazos. |
| `lab-campana.webp` | Marketing digital · Concepto | Afiche de campaña ficticia: titular en dos tiempos, sticker y trazo + 2 formatos de redes. |
| `lab-inmersiva.webp` | Experiencia web · Experimento | Captura/GIF de una web inmersiva en marco plano. |
| `lab-desarrollo.webp` | Desarrollo digital · Sistema | Sistema de componentes: retícula, módulos, anotaciones a mano. |
| `lab-ecommerce.webp` | E-commerce · Concepto | Tienda conceptual: fichas de producto, carrito, empaque (plano). |
| `lab-ia.webp` | IA aplicada · Experimento | Asistente que redacta con voz de marca + persona que revisa. Sin robots. |
| `lab-automatizacion.webp` | Automatización · Demo | Flujo de trabajo dibujado con trazos de marca (no iconos genéricos). |
| `lab-datos.webp` | Análisis de datos · Concepto | Visualización con la paleta SYNA + resumen en lenguaje simple. |

**Prompt base (IA, luego retocar):** «Flat editorial [collage | poster | brand sheet] for [disciplina],
limited palette #316FD2 #2A60BC #1D1D25 #F0F2F1 #DCE8F4 #FFFFFF, print texture, hand-drawn brush accents,
no gradients, no robots, no stock photo look, generous margins, 4:5».

### Contacto — FotoSticker
| Campo | `contacto-socias` |
|---|---|
| Archivo / ubicación | `contacto-socias.webp` · `public/assets/contacto/` |
| Dimensiones / aspecto | 1200 × 1500 · 4:5 |
| Definitivo | Fotografía REAL de las dos socias juntas, blanco y negro, recortada. Nunca stock. |
| Animaciones | Entra girando y escalando con el scroll; rotación base −4°; inclinación 3D hacia el cursor. |

---

## Provisionales: catálogo de composiciones (`Poster.tsx`)
| Tipo | Idea gráfica | Uso sugerido |
|---|---|---|
| `pinceladas` | Trazos diagonales con «cerdas» (eco del logo) | creatividad, marca, IA |
| `dueto` | Dos pinceladas que se cruzan con un nudo | colaboración, las socias |
| `reticula` | Retícula con piezas que giran | sistemas, desarrollo |
| `ondas` | Líneas onduladas con una destacada | contenido, flujo |
| `tipografico` | Glifo gigante + contorno desplazado | producto, e-commerce |
| `nudos` | Nodos unidos por hilos | automatización, conexiones |
| `orbitas` | Elipses con puntos en órbita | web, interacción |
| `afiche` | Afiche experimental: titular en dos tiempos + sticker + trazo | campañas, marketing |
| `tramado` | Semitono de imprenta (puntos variables) + barras | datos, impresión |
| `collage` | Recortes girados con cinta adhesiva + trazo | dirección de arte, moodboards |
| `simbolo` | Construcción geométrica de un símbolo con guías | branding |

Tonos: `azul`, `noche`, `papel`, `cielo`, `blanco` (fondo / tinta / acento de la paleta).
Para un recurso transparente, elige el tono cuya **tinta** contraste con el fondo donde va.
