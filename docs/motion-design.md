# Motion design — SYNA

## Principios
1. **Cada movimiento cuenta la idea**: pintar (la marca), tejer/tensar (la propuesta), conectar (el sistema).
2. **Nunca dos escenas con la misma entrada.** Inventario: pinceladas sobre el logo, doble subrayado,
   florecimiento circular, vuelo con escala uniforme, máscara de palabras, hilo físico, separación del titular
   en dos tiempos, tachado, letras desde la línea base, ensamblaje de palabras, desenrollado (clip-path),
   círculo a mano, cortina líquida, máscara diagonal, línea del encabezado que se abre desde el centro.
3. **El logo nunca se deforma**: solo máscaras de entrada que se retiran, cambio de color nítido entre
   colores permitidos (sin interpolar), escala uniforme. Sin rotaciones.
4. **Continuidad**: el logo de la intro es el del encabezado (vuela hasta él); el color es un escenario
   único que cambia con el scroll; el hilo y los trazos atraviesan todas las escenas.
5. **Física antes que easing** en lo interactivo (hilo Verlet, muelles). **El usuario manda**: intro saltable,
   scroll no secuestrado, sin audio automático.

## Tokens
| CSS | GSAP (`config/motion.ts`) | Uso |
|---|---|---|
| `--dur-micro` 180ms | `dur.micro` | hovers |
| `--dur-short` 360ms | `dur.short` | microinteracciones |
| `--dur-base` 700ms | `dur.base` | color, entradas |
| `--dur-long` 1200ms | `dur.long` | transiciones de escena |
| `--ease-out` | `ease.out` | entradas |
| `--ease-in-out` | `ease.inOut` | cortinas, máscaras, vuelos |
| — | `ease.pen` | pinceladas y trazos |
| `--ease-thread` | `ease.thread` | tensión / rebote |

## Coreografía
### 0 · Intro (≈4,1 s, saltable con botón o Esc)
| t | Acción |
|---|---|
| 0 | contador 000→100 (Antonio, azul oscuro); notas inferiores suben |
| 0,35 | 4 pinceladas diagonales pintan S · y · n · a (0,42 s c/u, escalonadas 0,3 s) |
| 1,75 | se retira la máscara: logo original intacto |
| 1,8 | doble subrayado a mano |
| 2,9 | salida: notas y subrayado se van; el azul florece desde el centro del logo |
| 3,35 | el logo pasa NÍTIDAMENTE de azul a blanco (ya cubierto de azul) |
| 4,05 | `phase = ready`: el logo vuela al centro del encabezado; el azul se disuelve sobre el hero |
Arranca tras `document.fonts.ready` (máx. 1,2 s). «Saltar» va al punto de salida y acelera 2,2×.

### Encabezado (nav)
Al llegar el logo: la línea fina se abre desde el centro, palabra y pastilla de menú suben.
Al bajar se esconde; al subir reaparece con el color de la escena activa de fondo. Logo blanco sobre
azul/noche, negro sobre cielo/papel (cambio instantáneo).

### 1 · Hero — el diorama (pin 130% / 90% móvil)
Teatrito de papel en CSS 3D (perspective 1200 px; 900 en móvil). Cinco capas en Z, cada una con escala
compensada `(P − z) / P` para que en reposo todo mida lo diseñado:

| Capa | Z | Contenido |
|---|---|---|
| back | −480 | ESTRATEGIA / CREATIVIDAD / AUTONOMÍA en contorno, azul oscuro sobre azul |
| mid | −200 | 3 stickers (recursos reemplazables) + rayitas, círculo, ola |
| logo | 0 | logo blanco (contrarrotado: siempre de frente) |
| front | +150 | eyebrow + titular en dos tiempos + párrafo con resaltado |
| top | +280 | sello con anillo de texto que gira (el logo del centro NO gira) + pastilla |

- **Inclinación:** el ratón gira el diorama (rotateX ±6°, rotateY ±9°) y las capas se desplazan en parallax.
  En táctil se mece solo (±3°). Cada frame el logo aplica la rotación inversa → nunca se deforma.
- **CTA «Descubre SYNA»:** pastilla blanca con atracción magnética; lleva al manifiesto.
- **Entrada:** las capas llegan desde el fondo (solo transformaciones en las capas de texto: protege el LCP),
  stickers con giro, pinceladas revelan el logo, trazos se dibujan, el sello aterriza girando.
- **Scroll — atravesar:** sello y titular vuelan hacia la cámara; stickers salen despedidos hacia los lados;
  el fondo se hunde; el logo avanza de frente hasta salir de cuadro y se oculta sin fundido (un logo
  semitransparente sobre azul se vería celeste). Transición de color azul → noche hacia el Manifiesto.

### 2 · Manifiesto — el muro de lo establecido (pin 240% / 200% móvil)
Un muro de 40 baldosas idénticas (8×5; 4×10 en móvil) cubre la escena: papel, casilla, «Así se ha hecho
siempre» y dos rayas. Una sola baldosa, azul y torcida, dice «¿Y si no?». Con el scroll:
1. la grieta se abre (la baldosa azul gira más y se adelanta en Z);
2. el muro cae en ola desde la grieta (rotateX −100° sobre el borde superior, stagger en cuadrícula
   desde la baldosa azul): cada baldosa que cae descubre lo que hay debajo;
3. debajo, sobre noche: titular en dos tiempos por palabras → tachado a mano sobre «establecido» →
   frase destacada que se desenrolla → círculo en «posible» → párrafos por líneas;
4. un «?» gigante en contorno azul gira todo el tiempo con el scroll.
Hover (escritorio): cada baldosa se inclina al pasar el cursor (cara interior con transición CSS; la
baldosa exterior la anima GSAP). Movimiento reducido: sin muro, composición final estática.

### 3 · Quiénes somos — dos cartas (sin pin)
Dos cartas (FotoSticker 3:4) entran desde lados opuestos girando (±32°) con el scroll y se asientan con
inclinación −5° / 6°; un trazo azul se dibuja entre ellas y un nudo aparece en el centro. Cada carta se
inclina en 3D hacia el cursor y se da vuelta al tocarla (rotateY 180°, transición CSS elástica) para
mostrar nombre y rol (hoy «pendiente»). Capas: .soc__enter (GSAP scroll) › .soc__rest (inclinación CSS) ›
.soc__tilt (GSAP cursor) › .soc__flip (CSS).

### 4 · Servicios — el prisma (pin 320% / 260% móvil)
Prisma de 4 caras en CSS 3D (perspective 1600 px, preserve-3d, caras con rotateY(90°·k) translateZ(ancho/2),
backface-visibility hidden). Entrada: llega inclinado (rotateX 18°) y pequeño. Cada giro de 90° «respira»
(se aleja a 1,55× en Z a mitad de giro y vuelve). Snap exacto a cada cara (sin inercia). Contador 01/04 con el
nombre de la cara. Inclinación al ratón en un contenedor aparte (rotateX ±7°, rotateY ±9°).
Caras: blanco (intro) → azul (SYNA Learn) → noche (Partner) → cielo (¿Cuál te sirve?).

### 5 · Laboratorio — el túnel (pin 85% por pieza / 70% móvil)
Mundo en preserve-3d; 8 piezas repartidas en Z (1150 px entre piezas; 900 en móvil), alternando lados con
rotateY ±16°. El scroll traslada el mundo en Z (la cámara avanza). Opacidad por distancia (aparecen a lo lejos,
se desvanecen al pasar junto a la cámara) y el texto de cada pieza solo se lee al acercarse. Trazos a mano
flotan a distintas profundidades como referencia de velocidad. El ratón mueve el punto de fuga
(perspective-origin ±15 %). Final: LABORATORIO en contorno hacia el que vuelas. HUD con índice y barra.

### 6 · Tu sistema
Entrada con scroll: máscara diagonal del tablero, titular por líneas, texto, la flecha a mano se dibuja,
las piezas aparecen. Interacción: arrastrar (ratón/dedo) o flechas; las piezas respiran, se conectan al
acercarse (nudo azul), el hilo se rompe al estirarlo. Al unir las 6: pulso en cadena, hilos azules y
pastilla de estado azul.

### Menú
Doble cortina líquida (azul → noche); titulares desde máscara; hilo lateral que se curva hacia la opción
activa; al pasar el cursor, la opción cambia de llena a contorno (el gesto en dos tiempos).

### 7 · Contacto
Titular en dos tiempos: cada línea entra desde un lado. FotoSticker entra girando (28° → −4°) y escalando;
se inclina en 3D hacia el cursor. Flecha a mano se dibuja. Pastilla «bloque» con atracción magnética
(`Magnetic`, envoltorio separado para no chocar con la transición CSS de la pastilla). Pie: ola a mano bajo el logo.

## Movimiento reducido
Intro: fundido 0,4 s con el logo ya completo. Sin Lenis, pins, scrubs, cursor propio, respiración ni brisa.
Logos sin máscara. Composición final estática (tachado y círculo visibles). El arrastre sigue disponible.

## Sonido (propuesta, no implementado)
Opcional y activado por el usuario: textura de papel, «pluck» al tocar el hilo, nudo al conectar, latigazo
al romper. Howler.js o Web Audio. Ver S-01…S-04 en `asset-requirements.md`.
