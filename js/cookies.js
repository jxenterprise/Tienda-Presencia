/* ============================================================
   PRESENCIA · Tienda de Ropa — Cartagena, Colombia
   Diseño y desarrollo: JX Enterprise

   cookies.js — Banner de consentimiento de cookies + carga condicionada
   del mapa de Google. Se carga con defer en index.html, en las 4 páginas
   legales y en 404.html.

   POR QUÉ EXISTE: el sitio en sí casi no pone cookies (la analítica elegida es
   Cloudflare Web Analytics, que no usa cookies), PERO el iframe del mapa de
   Google sí instala cookies de terceros. En Colombia la Resolución 32.126 de
   2022 de la SIC exige consentimiento PREVIO, EXPRESO E INFORMADO, y a
   diferencia de Europa aquí no hay categorías exentas ni vale el consentimiento
   tácito de "si sigues navegando aceptas". Por eso: nada de Google se carga
   hasta que la persona diga que sí, de forma activa.

   DOBLE CAPA DE CONSENTIMIENTO (decisión del cliente, 2026-09):
   1. Banner global: Aceptar / Rechazar, con el mismo peso visual los dos.
   2. Placeholder del mapa: aunque alguien haya rechazado (o no haya decidido),
      puede tocar "Ver mapa" y eso cuenta como consentimiento expreso puntual
      SOLO para ese elemento, sin cambiar su decisión global.

   NO DEPENDE de js/script.js: son archivos independientes y este puede cargarse
   en páginas que no tienen carrusel ni lightbox (las legales y la 404).
   ============================================================ */

(function () {
  'use strict';

  /* Clave de localStorage. Lleva sufijo _v1 a propósito: si algún día cambian
     las cookies que usa el sitio (por ejemplo si se agrega Google Analytics),
     se sube a _v2 y así se vuelve a preguntar a todo el mundo, en vez de dar
     por válido un consentimiento que se dio para otra cosa distinta. */
  var CLAVE_CONSENTIMIENTO = 'presencia_cookies_consent_v1';
  var ACEPTADO = 'aceptado';
  var RECHAZADO = 'rechazado';

  var banner = document.getElementById('cookiesBanner');
  var btnAceptar = document.getElementById('cookiesAceptar');
  var btnRechazar = document.getElementById('cookiesRechazar');
  var enlaceConfig = document.getElementById('cookiesConfig');

  /* Lectura y escritura de localStorage siempre dentro de try/catch: en modo
     incógnito de algunos navegadores, o con las cookies del sitio bloqueadas
     por completo, acceder a localStorage lanza una excepción. Si eso pasa, el
     sitio debe seguir funcionando (simplemente no recuerda la decisión). */
  /* La decisión caduca a los 12 meses y se vuelve a preguntar: es la práctica
     recomendada para que un consentimiento no quede "eterno" (la persona puede
     haber cambiado de opinión o el sitio de cookies). La fecha va en una clave
     aparte para que la clave principal conserve los valores exactos
     "aceptado" / "rechazado". Ninguna de las dos lleva identificador único. */
  var CLAVE_FECHA = CLAVE_CONSENTIMIENTO + '_fecha';
  var VIGENCIA_MS = 365 * 24 * 60 * 60 * 1000;

  function leerDecision() {
    try {
      var valor = window.localStorage.getItem(CLAVE_CONSENTIMIENTO);
      var fecha = parseInt(window.localStorage.getItem(CLAVE_FECHA), 10);
      if (!valor) return null;
      if (!fecha || Date.now() - fecha > VIGENCIA_MS) {
        window.localStorage.removeItem(CLAVE_CONSENTIMIENTO);
        window.localStorage.removeItem(CLAVE_FECHA);
        return null; // vencida o sin fecha: se vuelve a preguntar
      }
      return valor;
    } catch (e) {
      return null;
    }
  }

  /* Solo se llama al tocar Aceptar o Rechazar, nunca al cargar la página. */
  function guardarDecision(valor) {
    try {
      window.localStorage.setItem(CLAVE_CONSENTIMIENTO, valor);
      window.localStorage.setItem(CLAVE_FECHA, String(Date.now()));
    } catch (e) {
      /* Sin persistencia: la decisión vale solo para esta visita. No es un
         error que haya que mostrarle a nadie. */
    }
  }

  /* ---------- Mapa de Google ----------
     El iframe NO está en el HTML. En su lugar hay un contenedor con la URL
     guardada en data-mapa-src, y este JS crea el <iframe> solo cuando hay
     consentimiento. Así el navegador nunca contacta a Google sin permiso. */
  function activarMapa() {
    var contenedor = document.getElementById('mapaContenedor');
    if (!contenedor) return;                       // páginas sin mapa (legales, 404)
    if (contenedor.querySelector('iframe')) return; // ya estaba cargado

    var url = contenedor.getAttribute('data-mapa-src');
    if (!url) return;

    var iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.title = 'Mapa de ubicación de PRESENCIA en el barrio Nuevo Campestre, Cartagena';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    iframe.setAttribute('aria-label', 'Mapa con la ubicación de la tienda PRESENCIA');

    /* Se reemplaza el placeholder por el iframe (no se oculta: se quita del DOM,
       para no dejar un botón "Ver mapa" invisible pero enfocable con Tab). */
    contenedor.innerHTML = '';
    contenedor.appendChild(iframe);
    contenedor.classList.add('mapa-cargado');
  }

  /* ---------- Banner ---------- */
  /* Mide el alto REAL del banner y lo pasa a CSS (--alto-banner-cookies) para
     subir el botón flotante de WhatsApp justo por encima (ver legal.css). Se
     mide en vez de usar un valor fijo porque el alto cambia mucho según el
     ancho de pantalla: en un celular angosto el texto ocupa más renglones. Se
     vuelve a medir al girar/redimensionar y cuando terminan de cargar las
     tipografías (el cambio de fuente también mueve el alto). */
  function ajustarAltoBanner() {
    if (!banner || banner.hidden) return;
    document.body.style.setProperty('--alto-banner-cookies', banner.offsetHeight + 'px');
  }

  function mostrarBanner() {
    if (!banner) return;
    banner.hidden = false;
    document.body.classList.add('con-banner-cookies');
    ajustarAltoBanner();
    window.addEventListener('resize', ajustarAltoBanner, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarAltoBanner);
  }

  function ocultarBanner() {
    if (!banner) return;
    banner.hidden = true;
    document.body.classList.remove('con-banner-cookies');
    document.body.style.removeProperty('--alto-banner-cookies');
    window.removeEventListener('resize', ajustarAltoBanner);
  }

  function aceptar() {
    guardarDecision(ACEPTADO);
    ocultarBanner();
    activarMapa();
  }

  function rechazar() {
    guardarDecision(RECHAZADO);
    ocultarBanner();
    /* No se carga el mapa. Si más adelante la persona quiere verlo, puede
       hacerlo puntualmente con el botón "Ver mapa" del placeholder. */
  }

  /* ---------- Arranque ---------- */
  var decision = leerDecision();

  if (decision === ACEPTADO) {
    activarMapa();          // ya había dicho que sí en una visita anterior
  } else if (decision !== RECHAZADO) {
    mostrarBanner();        // primera visita (o localStorage no disponible)
  }
  /* Si decision === RECHAZADO no se hace nada: ni banner ni mapa. */

  if (btnAceptar) btnAceptar.addEventListener('click', aceptar);
  if (btnRechazar) btnRechazar.addEventListener('click', rechazar);

  /* Enlace "Configuración de cookies" del footer: vuelve a abrir el banner para
     que cualquiera pueda cambiar de opinión cuando quiera. Es un requisito de la
     norma: el consentimiento tiene que poder revocarse tan fácil como se dio. */
  if (enlaceConfig) {
    enlaceConfig.addEventListener('click', function (e) {
      e.preventDefault();
      mostrarBanner();
      if (btnAceptar) btnAceptar.focus(); // el foco entra al banner recién abierto
    });
  }

  /* Botón "Ver mapa" del placeholder. Se engancha por delegación en el propio
     contenedor porque el placeholder se destruye al cargar el mapa, y así no
     queda un listener apuntando a un nodo que ya no existe. */
  var contenedorMapa = document.getElementById('mapaContenedor');
  if (contenedorMapa) {
    contenedorMapa.addEventListener('click', function (e) {
      var boton = e.target.closest('#btnVerMapa');
      if (!boton) return;
      activarMapa();
      /* Ojo: a propósito NO se guarda 'aceptado' en localStorage aquí. Tocar
         "Ver mapa" es consentimiento para ESTE elemento y esta visita, no un
         permiso general para todo lo demás. */
    });
  }
})();
