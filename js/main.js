/* ==========================================================================
   ALONSOVIP_STORE — Interacciones
   1. Links de WhatsApp con mensaje armado
   2. Encabezado que cambia al hacer scroll
   3. Aparición de elementos al bajar (scroll)
   4. Tarjetas: colores y frente/espalda
   5. Ventana de detalle de producto
   6. Globo del botón flotante de WhatsApp
   7. Estado del local (abierto / cerrado)
   ========================================================================== */

const WHATSAPP_NUMERO = '5493754400498';

/* ---------- 1. WhatsApp ---------- */
function linkWhatsapp(texto) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}

function mensajeProducto(nombre, color, talle) {
  let texto = `Hola Alonsovip! 👋 Quiero consultar stock y precio de: ${nombre} – color ${color}`;
  texto += talle ? `, en talle ${talle}.` : '.';
  return texto + ' ¿Me pasás info?';
}

/* ---------- 2. Encabezado ---------- */
const encabezado = document.getElementById('encabezado');
const hero = document.querySelector('.hero');
let ultimoScroll = 0;

function actualizarEncabezado() {
  const y = window.scrollY;
  const pasoElHero = y > (hero ? hero.offsetHeight - 80 : 80);
  encabezado.classList.toggle('encabezado--solido', y > 40);
  // Se esconde al bajar y aparece al subir (solo después del hero)
  encabezado.classList.toggle('encabezado--oculto', pasoElHero && y > ultimoScroll + 4);
  if (y < ultimoScroll - 4 || !pasoElHero) encabezado.classList.remove('encabezado--oculto');
  ultimoScroll = y;
}
window.addEventListener('scroll', actualizarEncabezado, { passive: true });
actualizarEncabezado();

/* ---------- 3. Aparición al hacer scroll ---------- */
const elementosRevelar = document.querySelectorAll('[data-revelar]');
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  elementosRevelar.forEach((el) => observador.observe(el));
} else {
  elementosRevelar.forEach((el) => el.classList.add('visible'));
}

/* ---------- 4. Tarjetas de producto ---------- */
function leerVariantes(tarjeta) {
  try { return JSON.parse(tarjeta.dataset.variantes); } catch (error) { return []; }
}

document.querySelectorAll('.tarjeta-producto').forEach((tarjeta) => {
  const variantes = leerVariantes(tarjeta);
  const imgFrente = tarjeta.querySelector('.tarjeta-producto__img--frente');
  const imgEspalda = tarjeta.querySelector('.tarjeta-producto__img--espalda');
  const colorActual = tarjeta.querySelector('.tarjeta-producto__color-actual b');
  const botonConsultar = tarjeta.querySelector('[data-consultar]');
  const botonGirar = tarjeta.querySelector('.boton-girar');
  tarjeta.dataset.indice = '0';

  // Cambiar de color
  tarjeta.querySelectorAll('.muestra-color').forEach((muestra) => {
    muestra.addEventListener('click', () => {
      const indice = Number(muestra.dataset.indice);
      const variante = variantes[indice];
      if (!variante) return;
      tarjeta.dataset.indice = String(indice);
      tarjeta.querySelectorAll('.muestra-color').forEach((m) => {
        m.classList.toggle('activa', m === muestra);
        m.setAttribute('aria-pressed', m === muestra ? 'true' : 'false');
      });
      imgFrente.src = variante.frente;
      imgFrente.alt = `${tarjeta.dataset.nombre} color ${variante.color.toLowerCase()}`;
      const tieneEspalda = Boolean(imgEspalda && variante.espalda);
      if (tieneEspalda) {
        imgEspalda.src = variante.espalda;
        imgEspalda.alt = `${tarjeta.dataset.nombre} color ${variante.color.toLowerCase()}, vista de espalda`;
      }
      tarjeta.classList.toggle('tarjeta-producto--con-espalda', tieneEspalda);
      if (!tieneEspalda) tarjeta.classList.remove('mostrar-espalda');
      if (botonGirar) botonGirar.hidden = !tieneEspalda;
      colorActual.textContent = variante.color;
      botonConsultar.href = linkWhatsapp(mensajeProducto(tarjeta.dataset.nombre, variante.color));
    });
  });

  // Ver la espalda (para celular, donde no hay "hover")
  if (botonGirar) {
    botonGirar.addEventListener('click', (evento) => {
      evento.stopPropagation();
      tarjeta.classList.toggle('mostrar-espalda');
    });
  }
});

/* ---------- 5. Ventana de detalle ---------- */
const modalDetalle = document.getElementById('detalleProducto');
const detalle = {
  imagen: document.getElementById('detalleImagen'),
  vistas: document.getElementById('detalleVistas'),
  categoria: document.getElementById('detalleCategoria'),
  nombre: document.getElementById('detalleNombre'),
  meta: document.getElementById('detalleMeta'),
  color: document.getElementById('detalleColor'),
  muestras: document.getElementById('detalleMuestras'),
  talles: document.getElementById('detalleTalles'),
  consultar: document.getElementById('detalleConsultar'),
};
const estadoDetalle = { nombre: '', variantes: [], indice: 0, talle: '', vista: 'frente' };

function pintarDetalle() {
  const variante = estadoDetalle.variantes[estadoDetalle.indice];
  if (!variante) return;
  const hayEspalda = Boolean(variante.espalda);
  if (!hayEspalda) estadoDetalle.vista = 'frente';
  detalle.imagen.src = estadoDetalle.vista === 'espalda' ? variante.espalda : variante.frente;
  detalle.imagen.alt = `${estadoDetalle.nombre} color ${variante.color.toLowerCase()}`;
  detalle.vistas.hidden = !hayEspalda;
  detalle.vistas.querySelectorAll('button').forEach((b) => b.classList.toggle('activa', b.dataset.vista === estadoDetalle.vista));
  detalle.color.textContent = variante.color;
  detalle.muestras.querySelectorAll('.muestra-color').forEach((m, i) => {
    m.classList.toggle('activa', i === estadoDetalle.indice);
    m.setAttribute('aria-pressed', i === estadoDetalle.indice ? 'true' : 'false');
  });
  detalle.talles.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('activo', b.textContent === estadoDetalle.talle);
    b.setAttribute('aria-pressed', b.textContent === estadoDetalle.talle ? 'true' : 'false');
  });
  detalle.consultar.href = linkWhatsapp(mensajeProducto(estadoDetalle.nombre, variante.color, estadoDetalle.talle));
}

function abrirDetalle(pieza) {
  estadoDetalle.nombre = pieza.dataset.nombre;
  estadoDetalle.variantes = leerVariantes(pieza);
  estadoDetalle.indice = Number(pieza.dataset.indice || 0);
  estadoDetalle.talle = '';
  estadoDetalle.vista = pieza.classList.contains('mostrar-espalda') ? 'espalda' : 'frente';

  detalle.categoria.textContent = pieza.dataset.categoria;
  detalle.nombre.textContent = pieza.dataset.nombre;
  detalle.meta.textContent = pieza.dataset.meta;

  detalle.muestras.innerHTML = '';
  estadoDetalle.variantes.forEach((variante, i) => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'muestra-color';
    boton.style.setProperty('--muestra', variante.muestra);
    boton.setAttribute('aria-label', `Color ${variante.color}`);
    boton.addEventListener('click', () => { estadoDetalle.indice = i; pintarDetalle(); });
    detalle.muestras.appendChild(boton);
  });

  detalle.talles.innerHTML = '';
  (pieza.dataset.talles || '').split(',').filter(Boolean).forEach((talle) => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = talle;
    boton.addEventListener('click', () => {
      estadoDetalle.talle = estadoDetalle.talle === talle ? '' : talle;
      pintarDetalle();
    });
    detalle.talles.appendChild(boton);
  });

  pintarDetalle();
  bootstrap.Modal.getOrCreateInstance(modalDetalle).show();
}

detalle.vistas.querySelectorAll('button').forEach((boton) => {
  boton.addEventListener('click', () => { estadoDetalle.vista = boton.dataset.vista; pintarDetalle(); });
});

document.querySelectorAll('[data-abrir-detalle]').forEach((boton) => {
  boton.addEventListener('click', () => abrirDetalle(boton.closest('[data-variantes]')));
});

// Tocar la foto de una tarjeta también abre el detalle
document.querySelectorAll('.tarjeta-producto__foto').forEach((foto) => {
  foto.addEventListener('click', (evento) => {
    if (evento.target.closest('button')) return;
    abrirDetalle(foto.closest('[data-variantes]'));
  });
  foto.style.cursor = 'zoom-in';
});

/* Cerrar el menú del celular al tocar un link */
document.querySelectorAll('[data-cerrar-menu]').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = bootstrap.Offcanvas.getInstance(document.getElementById('menuMovil'));
    if (menu) menu.hide();
  });
});

/* ---------- 6. Globo del botón flotante ---------- */
const globo = document.getElementById('globoWhatsapp');
let globoCerrado = false;
try { globoCerrado = sessionStorage.getItem('globoCerrado') === '1'; } catch (error) { /* sin almacenamiento */ }

if (globo && !globoCerrado) {
  setTimeout(() => { globo.hidden = false; }, 6000);
  setTimeout(() => { globo.hidden = true; }, 20000);
}
document.querySelector('[data-cerrar-globo]')?.addEventListener('click', () => {
  globo.hidden = true;
  try { sessionStorage.setItem('globoCerrado', '1'); } catch (error) { /* sin almacenamiento */ }
});

/* ---------- 7. Estado del local (hora de Argentina) ---------- */
const estadoLocal = document.querySelector('[data-estado-local]');
function actualizarEstadoLocal() {
  if (!estadoLocal) return;
  const ahora = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' }));
  const dia = ahora.getDay(); // 0 = domingo
  const minutos = ahora.getHours() * 60 + ahora.getMinutes();
  const abierto = dia >= 1 && dia <= 6 &&
    ((minutos >= 600 && minutos < 780) || (minutos >= 1080 && minutos < 1350));
  estadoLocal.textContent = abierto ? 'Abierto ahora' : 'Cerrado ahora · Escribinos igual';
  estadoLocal.classList.toggle('abierto', abierto);
  estadoLocal.classList.toggle('cerrado', !abierto);
}
actualizarEstadoLocal();
setInterval(actualizarEstadoLocal, 60000);

/* Año automático en el pie */
document.querySelectorAll('[data-anio]').forEach((el) => { el.textContent = new Date().getFullYear(); });
