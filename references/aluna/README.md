# ALUNA Estudio — notas de análisis

URL: https://alunaestudio.com.ar/ · Analizado: diciembre 2026, a partir del HTML/CSS/JS públicos
(`css/style.css`, `js/home.js`, `js/common.js`, `js/logo.js`). **No copiamos código, ilustraciones,
tipografías ni identidad**; estas notas solo documentan mecanismos y filosofía.

## Observado
- **Stack:** HTML estático + JS vanilla, GSAP 3.12.5 + ScrollTrigger (cdnjs). Sin WebGL, sin Lenis.
- **Fuentes:** Poppins, Courier Prime (Google Fonts) y una display «Belia».
- **Paleta (CSS vars):** marrón #442F2A, rosa #EDCCD6, beige #FDF6EC, rosa fuerte #DEA0B2. Temas por sección
  que invierten fondo/tinta.
- **Intro:** contador «000» + «Saltar». Un trazo entra volando y escribe la A del logo (strokeDasharray,
  máscaras para el cruce del bucle, remate dibujado al final); rebote; la pantalla sube llevándose la A.
- **Nav:** empieza como cápsula con el isotipo y se abre escribiendo «aluna»; color según la sección debajo;
  menú móvil propio; botón «Hablemos» abre un panel circular desde el botón.
- **Hero:** espiral de proyectos (2 vueltas) que se aleja al bajar; mensajes en líneas cortas.
- **Acerca de:** palabras que se «encienden» + stickers rotados sobre el párrafo.
- **Servicios:** tarjetas colgadas de una línea ondulada; al pasar el ratón se enderezan.
- **Proyectos:** dos filas de portadas en movimiento continuo opuesto, aceleran con el scroll y frenan
  sobre una portada; se detienen fuera de pantalla.
- **Texto:** líneas que suben desde máscara; títulos que aparecen desenfocados; letras que se afinan cerca del cursor.
- **Cursor:** forma de flor; sobre portadas muestra el logo del proyecto.
- **Footer:** logo gigante que se vuelve «líquido» con la velocidad del cursor.
- **Música:** opcional; si no hay mp3, sintetiza un loop lo-fi en el navegador (Web Audio).
- **Accesibilidad:** contempla `prefers-reduced-motion`.
- **Tono:** rioplatense, primera persona, cálido. Narrativa: «el registro de cómo las ideas se transforman».

## No determinado
Tiempos exactos de la intro y transiciones (solo leídos del código, no vistos en ejecución).
