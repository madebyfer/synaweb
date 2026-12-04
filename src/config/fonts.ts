/**
 * Tipografía de marca (SYNA_marca.md › 4) — punto único de cambio.
 * Para sustituir una familia: cambia el import aquí y la variable --font-* en styles/tokens.css.
 *
 * | Rol                                   | Marca (de pago)       | Web (gratis, licencia comercial) |
 * |---------------------------------------|-----------------------|----------------------------------|
 * | Titulares grandes, MAYÚSCULAS         | Extenda 60 Giga       | Dela Gothic One                  |
 * | Pastillas, subtítulos, títulos s/azul | Antonio               | Antonio                          |
 * | Encabezado, cuerpo, notas             | Montserrat            | Montserrat                       |
 * | Acento: UNA frase destacada por pieza | Loubag                | Fraunces (SOFT al máximo)        |
 *
 * Si se compra la licencia web de Extenda/Loubag: WOFF2 en public/fonts/ + @font-face en tokens.css.
 */
// Dela Gothic One (latin) autoalojada + precargada: ver styles/fonts.css
import '@fontsource/dela-gothic-one/latin-ext.css'
import '@fontsource-variable/antonio/wght.css'
import '../styles/fonts.css' // Montserrat: autoalojada + precargada (ver archivo)
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
