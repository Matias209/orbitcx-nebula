/* =========================================================
   NEBULA — Lógica de las páginas
   ---------------------------------------------------------
   Las piezas de pantalla (tarjetas, tablas, íconos, menú)
   vienen de orbitcx-ui/v2. Ver orbitcx-ui/patrones.html.

   Cómo funciona, en pocas palabras:

   1. Cada página HTML tiene un atributo en el <body>,
      por ejemplo <body data-page="guiones">.
   2. Este archivo lee ese atributo y llama a la función
      que dibuja esa página (en el ejemplo, paginaGuiones).
   3. Cada función toma los datos de nebula-data.js (el objeto
      NEBULA), arma el HTML con template strings y lo pone
      dentro de <div id="contenido">.

   Orden del archivo:
     1. Utilidades
     2. Lista de páginas (arma el menú)
     3. Encabezado y buscador global
     4. Una función por página
     5. Arranque
   ========================================================= */


/* =========================================================
   1. UTILIDADES
   ========================================================= */

/* Escapa el texto para que no se interprete como HTML.
   Siempre que mostramos un dato, pasa por acá. */
const esc = OrbitCX.esc;
const icono = OrbitCX.icono;

/* Pasa un texto a minúsculas y sin tildes, para buscar
   "guion" y encontrar también "Guión". */
function normalizar(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/* Convierte *texto* en negrita y los saltos de línea en <br>,
   igual que hace WhatsApp. */
function formatoWhatsApp(texto) {
  return esc(texto)
    .replace(/\*(.+?)\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

/* Convierte "2026-11-03" en "03/11". */
function fechaCorta(fechaISO) {
  const [, mes, dia] = fechaISO.split('-');
  return `${dia}/${mes}`;
}

/* Copia un texto al portapapeles y avisa en el botón. */
async function copiar(texto, boton) {
  // El texto original del botón se guarda una sola vez. Si se guardara
  // en cada clic, un doble clic tomaría "Copiado" como original y el
  // botón quedaría trabado en ese texto.
  if (!boton.dataset.original) boton.dataset.original = boton.innerHTML;
  try {
    await navigator.clipboard.writeText(texto);
    boton.innerHTML = `${icono('check')}Copiado`;
  } catch (error) {
    boton.textContent = 'No se pudo copiar';
  }
  setTimeout(() => { boton.innerHTML = boton.dataset.original; }, 1600);
}

/* Link a Comet con el formulario de ticket ya cargado.
   Comet lee estos datos de la URL (?nuevo=1&categoria=...). */
function linkTicketComet(categoria, asunto) {
  const params = new URLSearchParams({ nuevo: '1', categoria, asunto: asunto || '' });
  return `../orbitcx-comet/index.html?${params}`;
}

/* Si la URL termina en #algo, baja hasta ese elemento y lo resalta. */
function resaltarAncla() {
  const id = location.hash.slice(1);
  if (!id) return;
  const elemento = document.getElementById(id);
  if (!elemento) return;
  elemento.scrollIntoView({ behavior: 'smooth', block: 'center' });
  elemento.classList.add('nb-resaltado');
}

/* Los avisos se pueden editar desde Novedades (modo editor).
   Los cambios se guardan en el navegador (localStorage);
   si no hay nada guardado, se usan los de nebula-data.js. */
const CLAVE_AVISOS = 'nebula-avisos';

function leerAvisos() {
  try {
    const guardados = localStorage.getItem(CLAVE_AVISOS);
    if (guardados) return JSON.parse(guardados);
  } catch (error) { /* navegador sin localStorage: usamos los de ejemplo */ }
  return NEBULA.avisos;
}

function guardarAvisos(avisos) {
  try { localStorage.setItem(CLAVE_AVISOS, JSON.stringify(avisos)); } catch (error) { /* no se pudo guardar */ }
}

function incidentesActivos() {
  return NEBULA.incidentes.filter(inc => inc.estado !== 'resuelto');
}


/* =========================================================
   2. LISTA DE PÁGINAS
   El menú lateral se arma con esta lista, en este orden.
   ========================================================= */

const PAGINAS = [
  { id: 'inicio',         archivo: 'index.html',          icon: 'inicio',      titulo: 'Inicio' },
  { id: 'planes',         archivo: 'planes.html',         icon: 'wifi',        titulo: 'Planes y equipos' },
  { id: 'guiones',        archivo: 'guiones.html',        icon: 'guion',       titulo: 'Guiones' },
  { id: 'procedimientos', archivo: 'procedimientos.html', icon: 'pasos',       titulo: 'Procedimientos' },
  { id: 'visitas',        archivo: 'visitas.html',        icon: 'herramienta', titulo: 'Visitas técnicas' },
  { id: 'incidentes',     archivo: 'incidentes.html',     icon: 'alerta',      titulo: 'Incidentes activos' },
  { id: 'escalamientos',  archivo: 'escalamientos.html',  icon: 'escalar',     titulo: 'Escalamientos' },
  { id: 'locales',        archivo: 'locales.html',        icon: 'ubicacion',   titulo: 'Locales y canales' },
  { id: 'directorio',     archivo: 'directorio.html',     icon: 'contacto',    titulo: 'Directorio interno' },
  { id: 'novedades',      archivo: 'novedades.html',      icon: 'campana',     titulo: 'Novedades' }
];

function armarMenu() {
  const activos = incidentesActivos().length;

  OrbitCX.shell({
    module: 'nebula',
    title: 'Nebula',
    org: `${NEBULA.empresa}, ${NEBULA.area}`,
    nav: PAGINAS.map(pagina => ({
      icon: pagina.icon,
      label: pagina.titulo,
      href: pagina.archivo,
      count: pagina.id === 'incidentes' && activos > 0 ? activos : null
    }))
  });
}


/* =========================================================
   3. ENCABEZADO Y BUSCADOR GLOBAL
   ========================================================= */

function armarEncabezado(titulo, bajada) {
  document.getElementById('encabezado').innerHTML = `
    <button class="ox-btn ox-btn-secondary ox-menu-btn" type="button" data-ox-menu>${icono('menu')}Menú</button>
    <div class="ox-page-head">
      <div>
        <h1>${esc(titulo)}</h1>
        <p>${esc(bajada)}</p>
      </div>
      <div class="nb-buscador">
        <label class="ox-search">${icono('buscar')}
          <input id="buscador" type="search" autocomplete="off" aria-label="Buscar en Nebula"
                 placeholder="Buscar plan, guion, procedimiento, persona">
        </label>
        <div class="nb-resultados" id="resultados" hidden></div>
      </div>
    </div>`;

  activarBuscador();
}

/* Junta todo el contenido en una sola lista, para poder buscar
   en toda la base de conocimiento desde cualquier página. */
function armarIndiceBusqueda() {
  const indice = [];

  function agregar(tipo, titulo, detalle, link) {
    indice.push({ tipo, titulo, detalle, link, texto: normalizar(`${titulo} ${detalle}`) });
  }

  NEBULA.planes.forEach(categoria => {
    categoria.items.forEach(plan => {
      agregar('Plan', plan.nombre, `${categoria.nombre}: ${plan.detalle}`, `planes.html#${plan.id}`);
    });
  });
  NEBULA.guiones.forEach(guion => {
    const textos = guion.variantes.flatMap(v => v.bloques.map(b => b.texto)).join(' ');
    agregar('Guion', guion.titulo, textos, `guiones.html#${guion.id}`);
  });
  NEBULA.procedimientos.forEach(proc => {
    agregar('Procedimiento', proc.titulo, `${proc.resumen} ${proc.tipificacion}`, `procedimientos.html#${proc.id}`);
  });
  NEBULA.incidentes.forEach(inc => {
    agregar('Incidente', inc.titulo, `${inc.servicio} ${inc.zona} ${inc.barrios}`, `incidentes.html#${inc.id}`);
  });
  NEBULA.escalamientos.forEach(escalamiento => {
    agregar('Escalamiento', escalamiento.area, escalamiento.cuando, `escalamientos.html#${escalamiento.id}`);
  });
  NEBULA.locales.forEach(local => {
    agregar('Local', local.nombre, `${local.direccion} ${local.zona}`, `locales.html#${local.id}`);
  });
  NEBULA.directorio.forEach(persona => {
    agregar('Directorio', persona.nombre, `${persona.area}, ${persona.rol}, interno ${persona.interno}`, `directorio.html#${persona.id}`);
  });

  return indice;
}

function activarBuscador() {
  const input = document.getElementById('buscador');
  const caja = document.getElementById('resultados');
  const indice = armarIndiceBusqueda();

  input.addEventListener('input', () => {
    const busqueda = normalizar(input.value.trim());
    if (busqueda.length < 2) {
      caja.hidden = true;
      return;
    }

    // Cada palabra de la búsqueda tiene que aparecer en el resultado
    const palabras = busqueda.split(/\s+/);
    const encontrados = indice
      .filter(item => palabras.every(palabra => item.texto.includes(palabra)))
      .slice(0, 8);

    caja.innerHTML = encontrados.length
      ? encontrados.map(item => `
          <a class="nb-resultado" href="${esc(item.link)}">
            <span class="ox-chip">${esc(item.tipo)}</span>
            <span><b>${esc(item.titulo)}</b><small>${esc(item.detalle.slice(0, 80))}</small></span>
          </a>`).join('')
      : '<div class="ox-empty">No hay resultados. Pruebe con otra palabra o con menos letras.</div>';
    caja.hidden = false;
  });

  // Cerrar los resultados al hacer clic afuera
  document.addEventListener('click', evento => {
    if (!evento.target.closest('.nb-buscador')) caja.hidden = true;
  });
}


/* =========================================================
   4. PÁGINAS
   Cada función devuelve el HTML de su página.
   ========================================================= */

/* ---------- Inicio ---------- */
function paginaInicio() {
  const avisos = leerAvisos();
  const importantes = avisos.filter(a => a.tipo === 'importante');
  const cambios = avisos.filter(a => a.tipo === 'cambio').slice(0, 4);

  // Busca el título de cada id de "Más consultado" en el índice
  const indice = armarIndiceBusqueda();
  const masConsultado = NEBULA.masConsultado
    .map(id => indice.find(item => item.link.endsWith(`#${id}`)))
    .filter(Boolean);

  function listaAvisos(lista, color) {
    if (!lista.length) return '<div class="ox-empty">No hay avisos.</div>';
    return `<div class="ox-list">${lista.map(aviso => `
      <a class="ox-item nb-aviso" style="--c: ${color}" href="${esc(aviso.link || 'novedades.html')}">
        <span><b>${esc(aviso.titulo)}</b><small>${esc(aviso.texto)}</small></span>
        <span class="nb-fecha">${fechaCorta(aviso.fecha)}</span>
      </a>`).join('')}</div>`;
  }

  return `
    <div class="ox-grid" style="--min: 300px">
      <section class="ox-card">
        <div class="ox-card-head"><h3><span class="nb-titulo-icono" style="--c: var(--ox-danger)">${icono('alerta')}</span>Importante hoy</h3><a href="novedades.html">Ver todo</a></div>
        ${listaAvisos(importantes, 'var(--ox-danger)')}
      </section>
      <section class="ox-card">
        <div class="ox-card-head"><h3><span class="nb-titulo-icono">${icono('recargar')}</span>Cambios recientes</h3><a href="novedades.html">Ver todo</a></div>
        ${listaAvisos(cambios, 'var(--ox-accent)')}
      </section>
    </div>

    <section>
      <div class="ox-card-head"><h3>Promociones vigentes</h3><a href="planes.html">Ver planes</a></div>
      <div class="ox-grid" style="--min: 220px">
        ${NEBULA.promos.map(promo => `
          <article class="ox-card nb-promo" style="--c: ${promo.color}">
            <small>${esc(promo.tag)}</small>
            <h3>${esc(promo.titulo)}</h3>
            <p>${esc(promo.texto)}</p>
            <small>${esc(promo.vigencia)}</small>
          </article>`).join('')}
      </div>
    </section>

    <div class="ox-grid" style="--min: 280px">
      <section class="ox-card is-solid">
        <div class="ox-card-head"><h3>Casos frecuentes</h3><a href="procedimientos.html">Ver todos</a></div>
        <div class="nb-resolver">
          ${NEBULA.procedimientos.slice(0, 6).map(proc => `
            <a href="procedimientos.html#${esc(proc.id)}">${icono(proc.icon)}${esc(proc.titulo)}</a>`).join('')}
        </div>
      </section>
      <section class="ox-card is-solid">
        <div class="ox-card-head"><h3>Más consultado esta semana</h3></div>
        <ol class="nb-ranking">
          ${masConsultado.map(item => `<li><a href="${esc(item.link)}">${esc(item.titulo)}</a><small>${esc(item.tipo)}</small></li>`).join('')}
        </ol>
      </section>
      <section class="ox-card is-solid">
        <div class="ox-card-head"><h3>Herramientas de trabajo</h3></div>
        <div class="nb-herramientas">
          ${NEBULA.herramientas.map(h => `
            <a href="${esc(h.href)}">${icono(h.icon)}<b>${esc(h.label)}</b><small>${esc(h.detalle)}</small></a>`).join('')}
        </div>
      </section>
    </div>`;
}

function saludoSegunHora() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Buen día';
  if (hora < 20) return 'Buenas tardes';
  return 'Buenas noches';
}

/* ---------- Planes y equipos ---------- */
function paginaPlanes() {
  return `
    <div class="ox-tabs" id="pestanias">
      ${NEBULA.planes.map((cat, i) => `
        <button class="ox-tab ${i === 0 ? 'is-active' : ''}" type="button" data-categoria="${esc(cat.id)}">${icono(cat.icon)}${esc(cat.nombre)}</button>`).join('')}
    </div>
    <div id="listaPlanes"></div>`;
}

function mostrarCategoriaPlanes(idCategoria) {
  const categoria = NEBULA.planes.find(cat => cat.id === idCategoria);

  document.getElementById('listaPlanes').innerHTML = `
    <p class="nb-bajada">${esc(categoria.bajada)}</p>
    <div class="ox-grid" style="--min: 230px">
      ${categoria.items.map(plan => `
        <article class="ox-card nb-plan ${plan.destacado ? 'is-destacado' : ''}" id="${esc(plan.id)}">
          <div class="nb-plan-cabeza"><h3>${esc(plan.nombre)}</h3>${plan.destacado ? '<span class="ox-badge is-accent">Más vendido</span>' : ''}</div>
          <div class="nb-precio">${esc(plan.precio)}</div>
          <p>${esc(plan.detalle)}</p>
          <ul class="nb-features">${plan.features.map(f => `<li>${icono('check')}${esc(f)}</li>`).join('')}</ul>
        </article>`).join('')}
    </div>`;

  document.querySelectorAll('#pestanias .ox-tab').forEach(boton => {
    boton.classList.toggle('is-active', boton.dataset.categoria === idCategoria);
  });
}

function activarPlanes() {
  // Si se llegó con #id de un plan, abrimos su categoría
  const idPlan = location.hash.slice(1);
  const categoriaDelPlan = NEBULA.planes.find(cat => cat.items.some(plan => plan.id === idPlan));
  mostrarCategoriaPlanes(categoriaDelPlan ? categoriaDelPlan.id : NEBULA.planes[0].id);

  document.getElementById('pestanias').addEventListener('click', evento => {
    const boton = evento.target.closest('[data-categoria]');
    if (boton) mostrarCategoriaPlanes(boton.dataset.categoria);
  });
}

/* ---------- Guiones ---------- */
function paginaGuiones() {
  return `
    <div class="ox-item nb-regla" style="--c: var(--ox-accent)">${icono('reglas')}<span>${esc(NEBULA.reglaGeneral)}</span></div>
    <div class="nb-guiones">
      ${NEBULA.guiones.map(guion => `
        <section class="ox-card" id="${esc(guion.id)}">
          <div class="ox-card-head"><h3>${esc(guion.titulo)}</h3><span class="ox-chip">${esc(guion.tab)}</span></div>
          ${guion.variantes.map(variante => `
            <div class="nb-variante">
              <h4 class="nb-variante-nombre">${esc(variante.nombre)}</h4>
              ${variante.bloques.map(bloque => `
                <div class="nb-bloque">
                  ${bloque.etiqueta ? `<div class="nb-bloque-etiqueta">${esc(bloque.etiqueta)}</div>` : ''}
                  <div class="nb-bloque-texto">${formatoWhatsApp(bloque.texto)}</div>
                  <button class="ox-btn ox-btn-ghost is-small nb-copiar" type="button" data-texto="${esc(bloque.texto)}">${icono('copiar')}Copiar</button>
                </div>`).join('')}
            </div>`).join('')}
          ${guion.nota ? `<div class="ox-item nb-nota" style="--c: var(--ox-warn)"><span><b>Tener en cuenta:</b> ${esc(guion.nota)}</span></div>` : ''}
        </section>`).join('')}
    </div>`;
}

function activarGuiones() {
  document.querySelectorAll('.nb-copiar').forEach(boton => {
    boton.addEventListener('click', () => copiar(boton.dataset.texto, boton));
  });
}

/* ---------- Procedimientos ---------- */
function paginaProcedimientos() {
  return `
    <div class="nb-procedimientos">
      ${NEBULA.procedimientos.map(proc => `
        <details class="ox-card nb-proc" id="${esc(proc.id)}">
          <summary><span class="nb-proc-icono">${icono(proc.icon)}</span>
            <span><b>${esc(proc.titulo)}</b><small>${esc(proc.resumen)}</small></span></summary>
          <ol>${proc.pasos.map(paso => `<li>${esc(paso)}</li>`).join('')}</ol>
          <div class="nb-proc-pie">
            <div><small>Tipificación</small><b class="ox-mono">${esc(proc.tipificacion)}</b></div>
            <div><small>Cuándo escalar</small><b>${esc(proc.escalar)}</b></div>
          </div>
          ${proc.guion ? `<a class="ox-btn ox-btn-secondary is-small nb-proc-link" href="guiones.html#${esc(proc.guion)}">${icono('guion')}Ver el guion</a>` : ''}
        </details>`).join('')}
    </div>`;
}

function activarProcedimientos() {
  // Si se llegó con #id, abrimos ese procedimiento
  const id = location.hash.slice(1);
  const elegido = id && document.getElementById(id);
  if (elegido && elegido.tagName === 'DETAILS') elegido.open = true;
}

/* ---------- Visitas técnicas ---------- */
function paginaVisitas() {
  const v = NEBULA.visitas;
  const zonasConIncidente = incidentesActivos().map(inc => inc.zona);

  return `
    ${zonasConIncidente.length ? `
      <div class="ox-item nb-alerta" style="--c: var(--ox-danger)">${icono('alerta')}
        <span>No agendar visitas en <b>${esc(zonasConIncidente.join(', '))}</b>: hay un incidente activo.</span>
        <a href="incidentes.html">Ver incidentes</a></div>` : ''}

    <section>
      <div class="ox-card-head"><h3>Franjas horarias</h3></div>
      <div class="ox-grid" style="--min: 200px">
        ${v.franjas.map(f => `
          <div class="ox-kpi" style="--c: var(--ox-accent)"><small>${icono('reloj')}${esc(f.nombre)}</small><b class="nb-canal-valor">${esc(f.horario)}</b><span class="ox-muted">${esc(f.zonas)}</span></div>`).join('')}
      </div>
    </section>

    <section>
      <div class="ox-card-head"><h3>Tipos de visita</h3></div>
      <div class="ox-table-wrap">
        <table class="ox-table">
          <thead><tr><th>Tipo</th><th>Plazo</th><th>Detalle</th></tr></thead>
          <tbody>
            ${v.tipos.map(t => `<tr><td><span class="nb-con-icono">${icono(t.icon)}<b>${esc(t.nombre)}</b></span></td><td>${esc(t.plazo)}</td><td>${esc(t.detalle)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <div class="ox-item nb-nota" style="--c: var(--ox-warn)">
      <span><b>Si el técnico no llegó:</b> ${esc(v.noLlego)}</span>
      <a href="${linkTicketComet('Campo', 'Técnico no llegó a la visita')}">Abrir ticket en Comet</a></div>

    <a class="ox-btn ox-btn-secondary nb-boton-suelto" href="guiones.html#g-visita">${icono('guion')}Guion para agendar una visita</a>`;
}

/* ---------- Incidentes activos ---------- */
const ESTADOS_INCIDENTE = {
  curso:     { texto: 'En curso',     clase: 'is-danger' },
  monitoreo: { texto: 'Monitoreando', clase: 'is-warn' },
  resuelto:  { texto: 'Resuelto',     clase: 'is-ok' }
};

function paginaIncidentes() {
  return `
    <div class="nb-incidentes">
      ${NEBULA.incidentes.map(inc => {
        const estado = ESTADOS_INCIDENTE[inc.estado];
        return `
          <article class="ox-card nb-incidente ${inc.estado === 'resuelto' ? 'is-resuelto' : ''}" style="--c: var(${inc.estado === 'resuelto' ? '--ox-ok' : inc.estado === 'monitoreo' ? '--ox-warn' : '--ox-danger'})" id="${esc(inc.id)}">
            <div class="ox-card-head">
              <h3>${esc(inc.titulo)}</h3>
              <span class="ox-badge ${estado.clase}">${estado.texto}</span>
            </div>
            <p>${esc(inc.detalle)}</p>
            <dl class="nb-datos">
              <div><dt>Servicio</dt><dd>${esc(inc.servicio)}</dd></div>
              <div><dt>Zona</dt><dd>${esc(inc.zona)}</dd></div>
              <div><dt>Barrios</dt><dd>${esc(inc.barrios)}</dd></div>
              <div><dt>Afectados</dt><dd>${esc(inc.afectados)}</dd></div>
              <div><dt>Inicio</dt><dd>${esc(inc.inicio)}</dd></div>
              <div><dt>Solución estimada</dt><dd>${esc(inc.eta)}</dd></div>
            </dl>
            ${inc.estado !== 'resuelto' ? `<a class="ox-btn ox-btn-secondary is-small" href="guiones.html#g-incidente">${icono('guion')}Guion para clientes afectados</a>` : ''}
          </article>`;
      }).join('')}
    </div>`;
}

/* ---------- Escalamientos ---------- */
function paginaEscalamientos() {
  return `
    <div class="ox-item nb-regla" style="--c: var(--ox-accent)">${icono('reglas')}<span>Antes de escalar, confirmá que hiciste el procedimiento del caso. Los escalamientos se registran como ticket en <b>Comet</b>.</span></div>
    <div class="ox-table-wrap">
      <table class="ox-table nb-tabla-escalamientos">
        <thead><tr><th>Área</th><th>Cuándo escalar</th><th>Nivel</th><th>SLA</th><th>Responsable</th><th></th></tr></thead>
        <tbody>
          ${NEBULA.escalamientos.map(e => `
            <tr id="${esc(e.id)}">
              <td><b>${esc(e.area)}</b></td>
              <td>${esc(e.cuando)}</td>
              <td><span class="ox-badge ${e.nivel === 'N3' ? 'is-danger' : 'is-warn'}">${esc(e.nivel)}</span></td>
              <td>${esc(e.sla)}</td>
              <td>${esc(e.responsable)}</td>
              <td><a class="ox-btn ox-btn-secondary is-small" href="${linkTicketComet(e.categoria, e.area)}">${icono('ticket')}Abrir ticket</a></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

/* ---------- Locales y canales ---------- */
function paginaLocales() {
  return `
    <section>
      <div class="ox-card-head"><h3>Canales de atención</h3></div>
      <div class="ox-grid" style="--min: 220px">
        ${NEBULA.canales.map(c => `
          <div class="ox-kpi" style="--c: var(--ox-accent)"><small>${icono(c.icon)}${esc(c.nombre)}</small><b class="nb-canal-valor">${esc(c.valor)}</b><span class="ox-muted">${esc(c.detalle)}</span></div>`).join('')}
      </div>
    </section>
    <section>
      <div class="ox-card-head"><h3>Locales</h3></div>
      <div class="ox-grid" style="--min: 260px">
        ${NEBULA.locales.map(l => `
          <article class="ox-card is-solid nb-local" id="${esc(l.id)}">
            <div class="nb-plan-cabeza"><h3>${esc(l.nombre)}</h3><small class="ox-muted">${esc(l.zona)}</small></div>
            <p class="nb-con-icono">${icono('ubicacion')}${esc(l.direccion)}</p>
            <p class="nb-con-icono">${icono('reloj')}${esc(l.horario)}</p>
            <div class="ox-row">${l.servicios.map(s => `<span class="ox-chip">${esc(s)}</span>`).join('')}</div>
          </article>`).join('')}
      </div>
    </section>`;
}

/* ---------- Directorio interno ---------- */
const USOS = {
  cliente:   { texto: 'Se puede dar al cliente', clase: 'is-ok' },
  interno:   { texto: 'Solo uso interno',        clase: 'is-warn' },
  noderivar: { texto: 'No derivar',              clase: 'is-danger' }
};

function paginaDirectorio() {
  // Lista de áreas sin repetir, para las pestañas
  const areas = [...new Set(NEBULA.directorio.map(p => p.area))];

  return `
    <div class="ox-tabs" id="filtroArea">
      <button class="ox-tab is-active" type="button" data-area="">Todas</button>
      ${areas.map(area => `<button class="ox-tab" type="button" data-area="${esc(area)}">${esc(area)}</button>`).join('')}
    </div>
    <div class="ox-table-wrap">
      <table class="ox-table">
        <thead><tr><th>Nombre</th><th>Área</th><th>Rol</th><th>Interno</th><th>Días</th><th>Uso</th></tr></thead>
        <tbody id="filasDirectorio"></tbody>
      </table>
    </div>`;
}

function mostrarDirectorio(area) {
  const hoy = ['D', 'L', 'M', 'X', 'J', 'V', 'S'][new Date().getDay()];
  const personas = NEBULA.directorio.filter(p => !area || p.area === area);

  document.getElementById('filasDirectorio').innerHTML = personas.map(p => {
    const uso = USOS[p.uso];
    const trabajaHoy = p.dias.split(' ').includes(hoy);
    return `
      <tr id="${esc(p.id)}">
        <td><b>${esc(p.nombre)}</b></td>
        <td>${esc(p.area)}</td>
        <td>${esc(p.rol)}</td>
        <td>${esc(p.interno)}</td>
        <td>${esc(p.dias)} ${trabajaHoy ? '' : '<span class="ox-chip">Hoy no</span>'}</td>
        <td><span class="ox-badge ${uso.clase}">${uso.texto}</span></td>
      </tr>`;
  }).join('');

  document.querySelectorAll('#filtroArea .ox-tab').forEach(boton => {
    boton.classList.toggle('is-active', boton.dataset.area === area);
  });
}

function activarDirectorio() {
  mostrarDirectorio('');
  document.getElementById('filtroArea').addEventListener('click', evento => {
    const boton = evento.target.closest('[data-area]');
    if (boton) mostrarDirectorio(boton.dataset.area);
  });
}

/* ---------- Novedades (con modo editor) ---------- */
function paginaNovedades() {
  return `
    <div class="ox-toolbar">
      <p class="nb-bajada">Los avisos de tipo "Importante" aparecen arriba de todo en el Inicio.</p>
      <div class="ox-toolbar-end">
        <button class="ox-btn ox-btn-ghost" type="button" id="restaurar" hidden>${icono('recargar')}Restaurar ejemplos</button>
        <button class="ox-btn ox-btn-secondary" type="button" id="modoEditor">${icono('editar')}Modo editor</button>
      </div>
    </div>

    <form class="ox-card is-solid nb-editor" id="formAviso" hidden>
      <div class="ox-card-head"><h3>Nuevo aviso</h3></div>
      <div class="nb-editor-campos">
        <div class="ox-field"><label for="avTitulo">Título</label><input id="avTitulo" required maxlength="80"></div>
        <div class="ox-field"><label for="avTipo">Tipo</label>
          <select id="avTipo"><option value="importante">Importante hoy</option><option value="cambio">Cambio reciente</option></select></div>
        <div class="ox-field nb-editor-texto"><label for="avTexto">Texto</label><textarea id="avTexto" rows="3" required maxlength="300"></textarea></div>
      </div>
      <button class="ox-btn ox-btn-primary" type="submit">Publicar aviso</button>
    </form>

    <div id="listaAvisos"></div>`;
}

let editorActivo = false;

function mostrarAvisos() {
  // Más nuevos primero
  const avisos = [...leerAvisos()].sort((a, b) => b.fecha.localeCompare(a.fecha));

  document.getElementById('listaAvisos').innerHTML = avisos.map(aviso => `
    <article class="ox-card nb-novedad">
      <div class="ox-card-head">
        <div class="ox-row">
          <span class="ox-badge ${aviso.tipo === 'importante' ? 'is-danger' : 'is-accent'}">${aviso.tipo === 'importante' ? 'Importante' : 'Cambio'}</span>
          <span class="nb-fecha">${fechaCorta(aviso.fecha)}</span>
        </div>
        ${editorActivo ? `<button class="ox-btn ox-btn-ghost is-small" type="button" data-borrar="${esc(aviso.id)}">${icono('borrar')}Borrar</button>` : ''}
      </div>
      <h3>${esc(aviso.titulo)}</h3>
      <p>${esc(aviso.texto)}</p>
      ${aviso.link ? `<a href="${esc(aviso.link)}">Ver más</a>` : ''}
    </article>`).join('') || '<div class="ox-empty">No hay avisos.</div>';
}

function activarNovedades() {
  const botonEditor = document.getElementById('modoEditor');
  const formulario = document.getElementById('formAviso');
  const botonRestaurar = document.getElementById('restaurar');

  mostrarAvisos();

  botonEditor.addEventListener('click', () => {
    editorActivo = !editorActivo;
    formulario.hidden = !editorActivo;
    botonRestaurar.hidden = !editorActivo;
    botonEditor.innerHTML = editorActivo ? `${icono('cerrar')}Salir del modo editor` : `${icono('editar')}Modo editor`;
    mostrarAvisos();
  });

  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const nuevo = {
      id: `av-${Date.now()}`,
      tipo: document.getElementById('avTipo').value,
      fecha: new Date().toISOString().slice(0, 10),
      titulo: document.getElementById('avTitulo').value.trim(),
      texto: document.getElementById('avTexto').value.trim()
    };
    guardarAvisos([nuevo, ...leerAvisos()]);
    formulario.reset();
    mostrarAvisos();
  });

  document.getElementById('listaAvisos').addEventListener('click', evento => {
    const boton = evento.target.closest('[data-borrar]');
    if (!boton) return;
    guardarAvisos(leerAvisos().filter(aviso => aviso.id !== boton.dataset.borrar));
    mostrarAvisos();
  });

  botonRestaurar.addEventListener('click', () => {
    try { localStorage.removeItem(CLAVE_AVISOS); } catch (error) { /* nada que borrar */ }
    mostrarAvisos();
  });
}


/* =========================================================
   5. ARRANQUE
   Para cada página: qué bajada lleva, qué función la dibuja
   y (si hace falta) qué función le agrega los clics.
   ========================================================= */

const RENDER = {
  inicio:         { bajada: 'Lo que hay que saber hoy para atender a los clientes de Big Tower.', dibujar: paginaInicio },
  planes:         { bajada: 'Precios y características de todos los servicios.', dibujar: paginaPlanes, activar: activarPlanes },
  guiones:        { bajada: 'Mensajes listos para copiar en WhatsApp o usar en llamada.', dibujar: paginaGuiones, activar: activarGuiones },
  procedimientos: { bajada: 'Paso a paso de los casos más comunes, con su tipificación.', dibujar: paginaProcedimientos, activar: activarProcedimientos },
  visitas:        { bajada: 'Franjas, plazos y qué hacer si algo sale mal.', dibujar: paginaVisitas },
  incidentes:     { bajada: 'Fallas masivas de red: si el cliente está en la zona, no abras ticket individual.', dibujar: paginaIncidentes },
  escalamientos:  { bajada: 'A quién pasar cada caso y en cuánto tiempo tiene que responder.', dibujar: paginaEscalamientos },
  locales:        { bajada: 'Dónde y cómo puede contactarnos el cliente.', dibujar: paginaLocales },
  directorio:     { bajada: 'Internos del equipo y qué se le puede dar al cliente.', dibujar: paginaDirectorio, activar: activarDirectorio },
  novedades:      { bajada: 'Avisos y cambios del equipo. En modo editor podés publicar nuevos.', dibujar: paginaNovedades, activar: activarNovedades }
};

function iniciar() {
  const idPagina = document.body.dataset.page;
  const pagina = PAGINAS.find(p => p.id === idPagina);
  const render = RENDER[idPagina];

  // En el Inicio el título es un saludo; en el resto, el nombre de la página
  const titulo = idPagina === 'inicio' ? `${saludoSegunHora()}, equipo` : pagina.titulo;

  // El encabezado va primero porque tiene el botón "Menú" que usa armarMenu
  armarEncabezado(titulo, render.bajada);
  armarMenu();
  document.getElementById('contenido').innerHTML = render.dibujar();
  if (render.activar) render.activar();

  document.getElementById('pie').textContent =
    `Nebula v${NEBULA.version}, actualizado el ${NEBULA.actualizado}. ${NEBULA.empresa} es una empresa ficticia: todos los datos son de ejemplo. Imagen de fondo generada con IA.`;

  resaltarAncla();
}

iniciar();
