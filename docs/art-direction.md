# Dirección de arte — SYNA

Manda el manual de marca [`SYNA_marca.md`](../SYNA_marca.md). Este documento explica cómo la experiencia
web lo pone en escena.

## 1. Referencias

### ALUNA Estudio (principal) — análisis completo en `references/aluna/README.md`
Lo que la hace especial: **la marca se construye delante de ti** (un trazo escribe la A del logo en la intro),
toda la narrativa gira en una sola idea, los objetos tienen física y carácter, la navegación también cuenta
algo, y la paleta corta se usa en bloque con inversiones por sección. Técnica sobria (GSAP + ScrollTrigger,
sin WebGL). Tomamos la **filosofía y los mecanismos**, nunca su estética, ilustraciones, tipografías ni código.

### Active Theory (secundaria)
Solo observable su metadato (se renderiza en WebGL). Tomamos principios generales: continuidad entre
estados, respuesta inmediata al input. En 2D. Ver `references/active-theory/README.md`.

### MUSŌ (identidad)
Proyecto anterior de las socias que inspira el **lettering a mano alzada** del logo: trazos diagonales con
terminaciones irregulares. Su energía de pincel es la que la web debe acompañar sin imitarla con fuentes.

## 2. Concepto: «Pincel e hilo»
**El pincel** es la marca: el logo es una pincelada. La experiencia lo **pinta delante de ti** (máscara de
cuatro pasadas diagonales que siguen el gesto del lettering) — la versión SYNA del «la marca se escribe»
de ALUNA, con su propio gesto, y sin alterar nunca el logo.

**La profundidad** es el oficio: el home es un **diorama de papel** — una pieza de SYNA (como sus posts:
stickers, trazos, titular en dos tiempos, sello) desarmada en capas a distintas profundidades. Al mover el
ratón ves que está construida; al hacer scroll la atraviesas. El mismo lenguaje 3D sigue en el prisma de
Servicios y el túnel del Laboratorio.

**El hilo** es la propuesta: *syn-* = juntos. Une, se tensa, conecta piezas: en **Tu sistema** es la conexión
que tú creas entre piezas; si la estiras, se rompe.

**Cuestionar** es la actitud: el manifiesto es un muro de baldosas idénticas («Así se ha hecho siempre»)
que se derrumba a partir de una sola baldosa distinta («¿Y si no?»).

> v0.5: nuevo posicionamiento — SYNA se presenta primero por su creatividad y forma de pensar; la IA es
> una capacidad, no la primera impresión. Hero con nuevo copy, nuevo manifiesto, escena de las socias.

Y la **tipografía de marca** pone el contrapunto gráfico: titulares extra negros en dos tiempos (lleno +
contorno), pastillas condensadas y una sola frase de acento por escena.

## 3. Narrativa de escenas
| Escena | Fondo | Idea | Gesto de marca | Interacción |
|---|---|---|---|---|
| 0 · Intro | papel | la firma | el logo se pinta + doble subrayado | saltar (botón / Esc) |
| Transición | papel → azul | — | el azul florece desde el logo; el logo vuela al encabezado | — |
| 1 · Hero (diorama) | azul | la identidad | collage en 5 capas: palabras tono sobre tono, stickers, logo, titular en dos tiempos, sello | inclinar con el ratón; scroll = atravesar |
| 2 · Manifiesto (muro) | noche | cómo pensamos | muro de lo establecido que cae; titular con tachado; frase destacada | scroll derrumba el muro; hover inclina baldosas |
| 3 · Quiénes somos (cartas) | cielo | quiénes somos | dos FotoStickers unidas por un trazo con nudo | cartas 3D al cursor; tocar = dar vuelta |
| 4 · Servicios (prisma) | papel | la propuesta | 4 caras: blanco / azul (Learn) / noche (Partner) / cielo | scroll gira el prisma |
| 5 · Laboratorio (túnel) | noche | el oficio | 9 conceptos de 9 disciplinas en profundidad | scroll = avanzar; ratón = punto de fuga |
| 6 · Tu sistema | (azul →) cielo | la construcción | titular en dos tiempos, resaltado, flecha, pastilla «bloque» | arrastrar piezas |
| 7 · Contacto | azul | la conversación | titular, pastilla magnética, FotoSticker, logo + ola | sticker 3D al cursor |

Fondos: el manual pide dos fondos para posts (papel, azul); la web los usa como protagonistas y añade
noche y cielo (ambos de la paleta) para dar ritmo a la experiencia larga.

## 4. Lenguaje gráfico
- **Logo** como imagen principal del hero: grande, blanco sobre azul. Un solo foco por escena.
- **Titulares** en Dela Gothic One mayúsculas; una línea en contorno por titular.
- **Trazos a mano** (strokes.ts): 1–2 por escena, en azul (blanco sobre azul). Nunca relleno.
- **Pastillas** para acciones y cierres; la sombra dura «bloque» una sola vez por escena.
- **Formas orgánicas** procedurales en «Tu sistema» (provisionales, ver A-04).
- **Grano** sutil global (papel), procedural hasta tener la textura real.
- Nada de letra manuscrita como fuente: lo hecho a mano vive en los trazos.

## 5. Pendiente
- FotoSticker (fotos B/N con borde blanco) para la sección «Estudio» / socias.
- FotoSticker real de las socias (cartas de «Quiénes somos» y contacto).
- Encabezado: palabra izquierda hoy «Concepción, Chile»; cambiar cuando se apruebe el descriptor.
