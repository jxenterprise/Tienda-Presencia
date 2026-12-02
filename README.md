# PRESENCIA — Tienda de Ropa · Cartagena

Landing page oficial de **PRESENCIA**, tienda de ropa en el barrio Nuevo Campestre,
Cartagena de Indias (Colombia). Moda con colecciones exclusivas: buzos, camisetas,
gorras y pantalonetas. Contacto directo por WhatsApp, Instagram
([@presenciamodacartagena](https://www.instagram.com/presenciamodacartagena/)),
[Facebook](https://www.facebook.com/profile.php?id=61591960711304) y
[TikTok](https://www.tiktok.com/@presenciamodacartagena).

🌐 **En vivo:** [presenciamodactg.com](https://presenciamodactg.com/)

Diseño y desarrollo: **JX Enterprise**.

---

## Características

- Diseño 100% basado en la identidad del logo oficial: paleta dorado/negro, tipografía
  tipo insignia (Cinzel) y caligrafía para los lemas (Great Vibes).
- Catálogo real por categorías (Buzos, Camisetas, Gorras, Pantalonetas) sobre la textura
  de pared de piedra del logo: carrusel de fotos por categoría (scroll horizontal nativo,
  swipe en móvil, contador de posición, numerito visible en cada foto) con lightbox al
  ampliar y etiqueta "Nuevo" en la mercancía recién llegada.
- Botón de WhatsApp por categoría y por foto: abre el chat de la tienda con un mensaje
  que describe la prenda (color y marca reales, no un número), descarga la foto que se
  estaba viendo y muestra un modal de confirmación antes de redirigir.
- Mapa de ubicación embebido que **solo se carga si el visitante lo autoriza**.
- Banner de cookies con Aceptar/Rechazar del mismo peso visual, conforme a la normativa
  colombiana.
- Páginas legales completas: privacidad, cookies, términos y condiciones, y cambios y
  devoluciones.
- Menú móvil como panel deslizante desde la derecha, con bloqueo de scroll a prueba del
  bug clásico de iOS Safari.
- 100% responsive (móvil pequeño → escritorio grande), mobile-first.
- SEO on-page completo: title/description optimizados, canonical, Open Graph + Twitter
  Card, geo tags y datos estructurados JSON-LD (`WebSite` + `ClothingStore` con horario,
  teléfono y redes sociales).
- Preparado para buscadores de IA: `llms.txt` con el resumen curado del negocio y
  `robots.txt` que permite explícitamente a GPTBot, ClaudeBot, PerplexityBot y demás.
- Rendimiento: imágenes WebP, tipografías auto-hospedadas (sin llamadas a Google),
  imagen LCP con `fetchpriority="high"`, JS con `defer`.
- Accesibilidad: HTML semántico, un solo `h1`, skip link, menú accesible con teclado,
  `prefers-reduced-motion`, áreas táctiles ≥48px, safe-areas de iPhone.
- **Filtro por marca**: chips que filtran el catálogo en vivo (Tommy Hilfiger, Nike,
  MLB, Nautica, Hugo Boss, Adidas, Columbia, Jordan, Lacoste, Tommy Jeans, Undergold).
  Las marcas salen del atributo `data-marca` de cada foto y solo se listan las que
  tienen 2 o más fotos. Al filtrar se ajustan los contadores de cada carrusel y la
  cabecera de cada categoría ("3 de 10 modelos"), y las categorías sin coincidencias
  se ocultan junto con su atajo.
- **Pedido múltiple**: botón "＋" en cada foto y barra flotante que arma **un solo**
  mensaje de WhatsApp con todas las prendas elegidas. La selección sobrevive a una
  recarga (`localStorage`) y se vacía sola al enviar.
- **Zoom en la foto ampliada**: doble toque o doble clic para acercar, pellizco para
  ajustar y arrastre para recorrerla. Mientras está ampliada se desactiva el
  deslizar-para-cambiar, que si no saltaría de prenda al mirar una esquina.
- **Preguntas frecuentes** con acordeón nativo (`<details>`) y datos estructurados
  `FAQPage`, para que Google pueda mostrarlas desplegadas en los resultados.
- Botón "volver arriba", sección activa resaltada en el menú y aparición escalonada
  de las fotos de cada categoría.
- **Firma de JX Enterprise** en el pie de las 6 páginas: el nombre y un maletín en el
  dorado de JX, enlazados a su web, con un brillo que cruza el texto y hace que el
  maletín se meza. Se detiene sola si la persona pidió menos movimiento en su
  dispositivo, y se pausa mientras el pie no está en pantalla para no gastar batería.
- Sin frameworks: HTML + CSS + JavaScript puros. Cero dependencias, cero build.

---

## Estructura del proyecto

```
presencia-tienda/
├── index.html              # Página principal (única página del sitio)
├── privacidad.html         # Política de tratamiento de datos personales
├── cookies.html            # Política de cookies
├── terminos.html           # Términos y condiciones + propiedad intelectual
├── devoluciones.html       # Garantías, retracto y cambios
├── 404.html                # Página de error (Cloudflare la sirve sola)
├── README.md               # Este archivo
├── _headers                # Cache-Control (mecanismo de Cloudflare Pages)
├── robots.txt              # Indexación + permisos para bots de IA
├── sitemap.xml             # Mapa del sitio (solo la home)
├── llms.txt                # Resumen del negocio para asistentes de IA
├── site.webmanifest        # Nombre e íconos al "instalar" el sitio en el móvil
├── css/
│   ├── styles.css          # Estilos del sitio (mobile-first + breakpoints)
│   ├── legal.css           # Estilos de páginas legales, 404, banner y mapa
│   ├── fuentes.css         # Declaración de las tipografías auto-hospedadas
│   └── fuentes/            # Archivos .woff2 de Cinzel, Great Vibes y Montserrat
├── js/
│   ├── script.js           # Menú, animaciones, año automático, carrusel, lightbox
│   └── cookies.js          # Banner de cookies y carga condicionada del mapa
└── img/
    ├── logos/                  # Arte de marca
    │   ├── logo-presencia.webp    # Arte completo del logo (hero)
    │   ├── pared-piedra.webp      # Textura de fondo del catálogo
    │   ├── favicon.png            # Ícono del sitio (insignia)
    │   ├── apple-touch-icon.png   # Ícono iOS
    │   ├── og-image.jpg           # Imagen al compartir por WhatsApp/redes
    │   └── og-image.webp          # Misma imagen en WebP (ver nota abajo)
    ├── buzos/           buzo-01.webp … buzo-10.webp
    ├── camisetas/       camiseta-01.webp … camiseta-09.webp
    ├── gorras/          gorra-01.webp … gorra-21.webp
    └── pantalonetas/    pantaloneta-01.webp … pantaloneta-25.webp
```

---

## Ver la página en tu computador

No necesita instalación. Dos opciones:

1. **Doble clic** en `index.html` (se abre en el navegador).
2. Servidor local (recomendado, funciona igual que en producción):

```bash
python3 -m http.server 8000
# Abrir http://localhost:8000
```

> El segundo método es mejor porque el primero puede fallar con las rutas absolutas
> de la página 404 y del manifiesto.

---

## Publicar (deploy)

### Hosting: Cloudflare Pages

El sitio vive en **Cloudflare Pages** (proyecto `tienda-presencia`), conectado directo a
este repositorio de GitHub con **implementaciones automáticas**:

> **Cada vez que se hace `git push` a la rama `main`, Cloudflare publica los cambios solo,
> en uno o dos minutos. No hay que hacer nada más.**

Configuración del proyecto: framework preset `Ninguno`, sin comando de compilación, salida
en la raíz. Es HTML/CSS/JS puro, no hay nada que compilar.

El dominio **presenciamodactg.com** se compró en Cloudflare Registrar y está conectado como
dominio personalizado, junto con `www.presenciamodactg.com`, que redirige automáticamente
(301) a la versión sin `www`.

### ⚠️ Importante: subir el número de versión

Cada vez que se modifique **`css/styles.css`, `css/legal.css`, `js/script.js` o
`js/cookies.js`**, hay que subir el número de versión en los enlaces de **todas** las
páginas HTML:

```html
<link rel="stylesheet" href="css/styles.css?v=13">
<script src="js/script.js?v=13" defer></script>
```

Es decir, cambiar `?v=13` por `?v=14`, `?v=15`, etc. Si no se sube, los celulares (que
guardan el CSS y el JS de forma agresiva) pueden seguir mostrando la versión vieja
después de publicar el cambio.

---

## Pendientes y tareas con fecha

### Domicilios (sin fecha de vencimiento)

El domicilio gratis en Cartagena es **permanente**: el 2 de diciembre de 2026 se quitó del
cintillo la etiqueta con fecha. Si cambia, hay que corregirlo en todos estos sitios: el
cintillo `.hero-envio`, la sección `#preguntas` y el `FAQPage` del JSON-LD (`index.html`),
`devoluciones.html` y `llms.txt`.

### Reseñas de clientes

La sección `#resenas` está construida pero **vacía a propósito**. Faltan testimonios
reales de la tienda. No se inventan reseñas: publicar opiniones falsas engaña al
comprador y Google penaliza el marcado `Review` fraudulento. Cuando lleguen los
testimonios de verdad, se sustituye el aviso por tarjetas `.resena-card` y recién ahí
se añade el marcado correspondiente.

## Cómo editar contenidos

### Guía rápida

| Quiero cambiar… | Dónde |
|---|---|
| Textos del inicio (título y frase de bienvenida) | `index.html` → busca `ZONA EDITABLE · TEXTOS` |
| Cantidad de modelos de una categoría / quitar el cartel "Nuevo" | `index.html` → busca `ZONA EDITABLE · PRODUCTOS` |
| Textos de otras secciones | `index.html`: cada sección está marcada con comentarios `====` |
| Fotos del catálogo | Carpetas `img/buzos/`, `img/camisetas/`, `img/gorras/`, `img/pantalonetas/` (ver abajo) |
| Dirección, horario o WhatsApp | ⚠️ **Lo cambia JX Enterprise** — ver advertencia abajo |
| Colores o tipografías | `css/styles.css` → bloque `:root` al inicio |
| Textos legales | `privacidad.html`, `cookies.html`, `terminos.html`, `devoluciones.html` |
| Firma de JX Enterprise del pie | `index.html` y las otras 5 páginas (bloque `<p class="credito">`); estilos y animación en `css/styles.css`, sección "FIRMA DE JX ENTERPRISE" |
| Marcas del filtro del catálogo | `index.html` → atributo `data-marca` de cada `.cat-foto`. Los chips se generan solos y solo salen las marcas con 2+ fotos |
| Preguntas frecuentes | `index.html` → sección `#preguntas` **y** el bloque `FAQPage` del JSON-LD. **Los dos textos tienen que ser idénticos**, si no Google penaliza el marcado |
| Reseñas de clientes | `index.html` → sección `#resenas`, hoy oculta y a la espera de testimonios reales |
| Fecha del catálogo | `index.html` → `.cat-actualizado`. **Es texto manual**: cambiarlo al subir fotos nuevas |

### Zonas editables

Dentro de `index.html` hay dos bloques marcados con comentarios grandes que indican
exactamente qué se puede cambiar sin romper nada:

| Zona | Qué permite cambiar | Dónde está |
|---|---|---|
| `TEXTOS` | Título principal y frase de bienvenida del inicio | Sección Hero |
| `PRODUCTOS` | Cantidad de modelos por categoría y la etiqueta "Nuevo" | Sección Catálogo |

Cada bloque empieza con `▼▼▼ ZONA EDITABLE` y termina con `▲▲▲ FIN ZONA EDITABLE`.
**Solo se cambia el texto que está entre `>` y `<`**, sin borrar etiquetas.

### ⚠️ El teléfono, la dirección y el horario NO se cambian a mano

Estos datos están repetidos en muchos lugares a la vez, y varios de ellos son invisibles
pero críticos para que Google muestre bien el negocio:

- El **WhatsApp** aparece en 9 lugares de `index.html`, más una variable en `js/script.js`,
  más las 4 páginas legales.
- La **dirección** y el **horario** aparecen en el texto visible, en el JSON-LD del
  encabezado, en las geo tags, en el mapa y en las páginas legales.

Si se cambia solo en un lugar, el sitio queda inconsistente y **el posicionamiento local en
Google se rompe sin que nadie se dé cuenta**. Por eso estos cambios los hace JX Enterprise.

### Agregar una foto nueva al catálogo

1. Convertir la foto a **WebP** (obligatorio, es lo que mantiene el sitio rápido).
2. Guardarla en la carpeta de su categoría con el siguiente número disponible
   (por ejemplo `img/gorras/gorra-22.webp`).
3. En `index.html`, duplicar un bloque `<div class="carousel-slide">` de esa categoría,
   cambiar la ruta de la imagen, el número del `<span class="cat-numero">`, el texto
   alternativo y la descripción `data-descripcion`.
4. Actualizar la cantidad de modelos en la cabecera de la categoría.
5. Actualizar `llms.txt` con el nuevo conteo.

El contador del carrusel y el visor de fotos se recalculan solos, no hay que tocarlos.

> Si las fotos nuevas van **al principio** del carrusel, hay que renumerar todas las
> siguientes. Es un trabajo delicado: mejor pedírselo a JX Enterprise.

---

## Analítica: dónde ver cuánta gente visita el sitio

El sitio usa **Cloudflare Web Analytics**, que mide visitas sin usar cookies ni rastrear
personas.

**Para ver tus estadísticas:**

1. Entra a [dash.cloudflare.com](https://dash.cloudflare.com) con la cuenta del negocio.
2. En el menú de la izquierda busca **Analytics & Logs → Web Analytics**.
3. Selecciona el sitio `presenciamodactg.com`.

Ahí verás cuántas personas entraron, de qué país y ciudad vienen, desde qué red social o
buscador llegaron, qué páginas miraron y si entraron desde celular o computador.

---

## Aparecer en Google

- **Google Search Console** ya está verificado y el `sitemap.xml` enviado. Ahí se puede
  ver por qué búsquedas aparece el sitio: [search.google.com/search-console](https://search.google.com/search-console).
- **Google Business Profile** (el perfil que sale en el mapa cuando alguien busca "tienda
  de ropa en Cartagena") es el paso más importante que queda pendiente. Se crea en
  [business.google.com](https://business.google.com) con el nombre exacto del rótulo,
  categoría "Tienda de ropa", la dirección real, el horario, el teléfono y fotos del
  catálogo. Es gratis y es lo que más ayuda a que lleguen clientes nuevos.

---

## Copias de seguridad

El código completo vive en GitHub, así que cada `push` es en sí mismo una copia de
seguridad con historial. Para tener una copia local:

1. Entra al repositorio en GitHub.
2. Botón verde **Code** → **Download ZIP**.
3. Guarda ese ZIP con la fecha en el nombre.

Se recomienda hacerlo cada vez que se agregue un lote grande de fotos nuevas.

---

## Propiedad

- **El código y el contenido de este sitio son propiedad del cliente** (PRESENCIA ·
  Moisés Escalante), incluidas las fotografías del catálogo, los textos y el arte de marca.
- **El dominio** `presenciamodactg.com` está registrado en Cloudflare Registrar.
- **El hosting** (Cloudflare Pages) y el repositorio de GitHub están bajo la cuenta desde
  la que se desarrolló el sitio. Si el cliente desea trasladar dominio, hosting o
  repositorio a una cuenta propia, es posible hacerlo en cualquier momento.
- JX Enterprise mantiene el crédito de autoría del diseño y desarrollo en el pie de página.

---

## Notas técnicas

- **Tipografías auto-hospedadas:** Cinzel, Great Vibes y Montserrat se sirven desde
  `css/fuentes/` en lugar de Google Fonts. Esto evita enviar la IP de cada visitante a
  Google y hace que el sitio cargue más rápido.
- **`og-image` en dos formatos:** la imagen que se ve al compartir el enlace existe en
  `.jpg` y `.webp`. La declarada en las etiquetas es la **JPG** a propósito, porque es el
  formato que todas las plataformas (sobre todo WhatsApp) muestran sin fallar.
- **`_headers`:** el archivo existe pero Cloudflare no está aplicando su regla de
  `no-cache`. No importa en la práctica: el control real de versiones es el `?v=N`
  explicado arriba.

---

© 2026 PRESENCIA · Tienda de Ropa — Cartagena, Colombia.
Diseño y desarrollo: **JX Enterprise**.
