/* =========================================================
   NEBULA — Contenido de la base de conocimiento
   ---------------------------------------------------------
   Todo el contenido que ve el equipo sale de este archivo.
   Para editar un texto, buscá su bloque y cambiá lo que está
   entre comillas. No hace falta tocar nebula.js.

   Big Tower es una empresa ficticia de telecomunicaciones
   (internet por fibra, telefonía móvil y TV). Personas,
   teléfonos, direcciones y precios son de ejemplo.

   En los guiones, los *asteriscos* se ven en negrita y se
   copian tal cual (WhatsApp los usa para la negrita).
   ========================================================= */

const NEBULA = {

  empresa: 'Big Tower',
  area: 'Contact Center',
  version: '2.0.0',
  actualizado: '03/11/2026',

  /* ---------- Avisos de la home ----------
     tipo: 'importante' -> tarjeta "Importante hoy"
           'cambio'     -> tarjeta "Cambios recientes"
     Se pueden sumar más desde Novedades, en modo editor. */
  avisos: [
    { id: 'av-01', tipo: 'importante', fecha: '2026-11-03', titulo: 'Corte de fibra en Zona Norte',
      texto: 'Incidente masivo en curso. Usar el speech de incidente y no agendar visitas técnicas en la zona hasta nuevo aviso.',
      link: 'incidentes.html#inc-2611' },
    { id: 'av-02', tipo: 'importante', fecha: '2026-11-02', titulo: 'Nuevo plazo de portabilidad',
      texto: 'Desde hoy la portabilidad numérica se completa en 48 h hábiles (antes 72 h).',
      link: 'procedimientos.html#proc-portabilidad' },
    { id: 'av-03', tipo: 'cambio', fecha: '2026-11-01', titulo: 'Fibra 300 pasa a Fibra 400',
      texto: 'Mismo precio, más velocidad. Los clientes actuales se migran solos durante noviembre.',
      link: 'planes.html#fibra-400' },
    { id: 'av-04', tipo: 'cambio', fecha: '2026-10-30', titulo: 'Nueva franja de visitas extendida',
      texto: 'Se suma la franja de 17:00 a 20:00 para reparaciones en Zona Centro y Zona Este.',
      link: 'visitas.html' },
    { id: 'av-05', tipo: 'cambio', fecha: '2026-10-28', titulo: 'Tipificación nueva: "Wi-Fi lento"',
      texto: 'Separada de "Sin servicio". Usarla cuando hay conexión pero la velocidad es baja.',
      link: 'procedimientos.html#proc-lento' }
  ],

  /* ---------- Promociones destacadas ---------- */
  promos: [
    { id: 'promo-fibra', tag: 'Internet', titulo: 'Fibra 600', texto: '50% de descuento los primeros 6 meses', vigencia: 'Hasta el 30/11', color: 'var(--ox-mission)' },
    { id: 'promo-combo', tag: 'Combo', titulo: 'Combo Galaxia', texto: 'Fibra 400 + Móvil 30 GB + TV, instalación gratis', vigencia: 'Hasta el 15/12', color: 'var(--ox-nebula)' },
    { id: 'promo-movil', tag: 'Móvil', titulo: 'Portate a Big Tower', texto: 'Duplicás los GB durante 3 meses', vigencia: 'Permanente', color: 'var(--ox-comet)' }
  ],

  /* ---------- Planes y equipos ---------- */
  planes: [
    {
      id: 'fibra', nombre: 'Internet Fibra', icon: 'wifi',
      bajada: 'Todas las velocidades son simétricas en subida hasta 300 Mb.',
      items: [
        { id: 'fibra-100', nombre: 'Fibra 100', precio: '$ 990 /mes', detalle: '100 Mb bajada, 50 Mb subida', features: ['Router Wi-Fi 5', 'Sin permanencia'] },
        { id: 'fibra-400', nombre: 'Fibra 400', precio: '$ 1.390 /mes', detalle: '400 Mb bajada, 200 Mb subida', features: ['Router Wi-Fi 6', 'Antes Fibra 300'], destacado: true },
        { id: 'fibra-600', nombre: 'Fibra 600', precio: '$ 1.690 /mes', detalle: '600 Mb bajada, 300 Mb subida', features: ['Router Wi-Fi 6', 'Promo 50% x 6 meses'] },
        { id: 'fibra-1000', nombre: 'Fibra 1 Giga', precio: '$ 2.290 /mes', detalle: '1000 Mb bajada, 300 Mb subida', features: ['Router Wi-Fi 6E', 'Extensor Mesh incluido'] }
      ]
    },
    {
      id: 'movil', nombre: 'Móvil', icon: 'telefono',
      bajada: 'Llamadas y SMS ilimitados en todos los planes. Roaming se activa desde la app.',
      items: [
        { id: 'movil-10', nombre: 'Móvil 10 GB', precio: '$ 490 /mes', detalle: '10 GB, redes sociales libres', features: ['eSIM disponible'] },
        { id: 'movil-30', nombre: 'Móvil 30 GB', precio: '$ 790 /mes', detalle: '30 GB, redes sociales libres', features: ['eSIM disponible', 'GB acumulables'], destacado: true },
        { id: 'movil-ilim', nombre: 'Móvil Ilimitado', precio: '$ 1.190 /mes', detalle: 'Datos ilimitados (velocidad reducida después de 100 GB)', features: ['Roaming 1 GB/mes en la región'] }
      ]
    },
    {
      id: 'tv', nombre: 'TV', icon: 'tv',
      bajada: 'La TV funciona sobre la fibra de Big Tower o en la app con cualquier conexión.',
      items: [
        { id: 'tv-app', nombre: 'TV App', precio: '$ 390 /mes', detalle: '80 canales en la app, 2 pantallas', features: ['Sin decodificador'] },
        { id: 'tv-full', nombre: 'TV Full', precio: '$ 690 /mes', detalle: '140 canales, 4 pantallas y grabación en la nube', features: ['Decodificador 4K'] }
      ]
    },
    {
      id: 'combos', nombre: 'Combos', icon: 'capas',
      bajada: 'Los combos tienen un 15% de descuento sobre la suma de los planes sueltos.',
      items: [
        { id: 'combo-orbita', nombre: 'Combo Órbita', precio: '$ 1.690 /mes', detalle: 'Fibra 400 + Móvil 10 GB', features: ['Instalación gratis'] },
        { id: 'combo-galaxia', nombre: 'Combo Galaxia', precio: '$ 2.290 /mes', detalle: 'Fibra 400 + Móvil 30 GB + TV Full', features: ['Instalación gratis', 'Promo vigente'], destacado: true }
      ]
    },
    {
      id: 'equipos', nombre: 'Equipos', icon: 'router',
      bajada: 'Los equipos son en comodato: se devuelven al dar de baja el servicio.',
      items: [
        { id: 'eq-router6', nombre: 'Router BT-600', precio: 'Incluido', detalle: 'Wi-Fi 6, doble banda, 4 puertos', features: ['Reinicio: botón trasero 10 s'] },
        { id: 'eq-mesh', nombre: 'Extensor Mesh BT-M2', precio: '$ 190 /mes', detalle: 'Amplía la cobertura hasta 120 m²', features: ['Se empareja solo con el router'] },
        { id: 'eq-deco', nombre: 'Decodificador 4K', precio: 'Incluido en TV Full', detalle: 'HDMI, control por voz', features: ['Actualiza de noche'] }
      ]
    }
  ],

  /* ---------- Guiones ---------- */
  reglaGeneral: 'Leer todo el mensaje del cliente antes de saludar. Si ya dijo qué necesita, ir directo al guion del caso. Trato de usted en todos los canales.',

  guiones: [
    {
      id: 'g-saludo', tab: 'Saludo', titulo: 'Saludo inicial',
      variantes: [
        { nombre: 'WhatsApp', bloques: [{ texto: 'Buenos [días/tardes]! Mi nombre es [NOMBRE], de *Big Tower*.\n¿En qué le puedo ayudar?' }] },
        { nombre: 'Llamada', bloques: [{ texto: 'Big Tower, buenos [días/tardes], le habla [NOMBRE]. ¿Con quién tengo el gusto?' }] }
      ]
    },
    {
      id: 'g-sinservicio', tab: 'Sin servicio', titulo: 'Cliente sin internet',
      variantes: [{
        nombre: 'WhatsApp',
        bloques: [
          { etiqueta: 'Diagnóstico', texto: 'Lamentamos el inconveniente 🙏\n\nPara ayudarle, ¿me confirma por favor:\n• Número de cliente o cédula del titular\n• ¿Qué luces ve encendidas en el router?\n• ¿Desde cuándo no tiene conexión?' },
          { etiqueta: 'Reinicio guiado', texto: 'Le pido por favor que haga lo siguiente:\n\n1️⃣ Desenchufe el router de la corriente\n2️⃣ Espere *30 segundos*\n3️⃣ Vuelva a enchufarlo y espere 3 minutos\n\nAvíseme cuando esté listo y revisamos juntos 😊' },
          { etiqueta: 'Si no se resuelve', texto: 'Gracias por aguardar. Ya registré el caso con el número *[TICKET]*.\n\nUn técnico revisará la línea y le contactaremos en un plazo máximo de *24 horas*.' }
        ]
      }],
      nota: 'Antes de diagnosticar, revisar Incidentes activos: si el cliente está en una zona afectada, usar el guion de incidente masivo.'
    },
    {
      id: 'g-incidente', tab: 'Incidente masivo', titulo: 'Cliente en zona con incidente',
      variantes: [{
        nombre: 'WhatsApp',
        bloques: [{ texto: 'Le informamos que hay un *inconveniente en la red de su zona* y nuestro equipo técnico ya está trabajando para resolverlo.\n\nTiempo estimado de solución: *[ETA]*.\n\nNo es necesario que reinicie su equipo. Le avisaremos por este medio cuando el servicio esté normalizado. Disculpe las molestias 🙏' }]
      }],
      nota: 'No abrir ticket individual: el cliente queda asociado al incidente. Solo abrir ticket si el problema sigue después de la hora de solución.'
    },
    {
      id: 'g-visita', tab: 'Visita técnica', titulo: 'Agendar una visita técnica',
      variantes: [{
        nombre: 'WhatsApp',
        bloques: [
          { etiqueta: 'Solicitud de datos', texto: 'Para coordinar la visita necesito:\n\n• Nombre completo del titular\n• Dirección exacta y referencias\n• Teléfono de contacto\n• Franja preferida: Mañana / Tarde / Extendida' },
          { etiqueta: 'Confirmación', texto: 'Listo ✅ Su visita quedó agendada para el *[DÍA]* en la franja *[FRANJA]*.\n\nEl técnico le avisará por WhatsApp 30 minutos antes de llegar. Debe haber una persona mayor de edad en el domicilio.' }
        ]
      }],
      nota: 'Las visitas en zonas con incidente activo no se agendan hasta que el incidente esté resuelto.'
    },
    {
      id: 'g-factura', tab: 'Facturación', titulo: 'Consulta de factura',
      variantes: [{
        nombre: 'WhatsApp',
        bloques: [
          { etiqueta: 'Factura alta', texto: 'Entiendo su consulta. Revisando su cuenta veo que la factura de este mes incluye *[CONCEPTO]* por *[MONTO]*.\n\n¿Quiere que le detalle cada cargo?' },
          { etiqueta: 'Medios de pago', texto: 'Puede pagar su factura:\n\n💳 Débito automático desde la app\n🌐 En bigtower.example/pagos\n🏪 En cualquier local de Big Tower\n\nLa factura vence el día *10* de cada mes.' }
        ]
      }]
    },
    {
      id: 'g-baja', tab: 'Retención', titulo: 'Cliente quiere dar de baja',
      variantes: [{
        nombre: 'Llamada',
        bloques: [
          { etiqueta: 'Indagar el motivo', texto: 'Lamento escuchar eso, [NOMBRE]. ¿Me podría contar qué lo lleva a tomar esta decisión? Así veo si hay algo que podamos mejorar.' },
          { etiqueta: 'Oferta de retención', texto: 'Por ser cliente desde [AÑO], le puedo ofrecer *[OFERTA]* durante los próximos 6 meses. ¿Le gustaría que lo apliquemos?' },
          { etiqueta: 'Si confirma la baja', texto: 'Entendido. Registro la baja con el número *[TICKET]*. Le enviaremos por mail los pasos para devolver los equipos en cualquier local.' }
        ]
      }],
      nota: 'Las ofertas de retención disponibles están en el CRM, pestaña "Retención". No ofrecer más de una.'
    },
    {
      id: 'g-cierre', tab: 'Cierre', titulo: 'Cierre de la conversación',
      variantes: [{
        nombre: 'WhatsApp',
        bloques: [{ texto: '¿Hay algo más en lo que le pueda ayudar?\n\nMuchas gracias por comunicarse con *Big Tower*. ¡Que tenga un excelente día! 😊' }]
      }]
    }
  ],

  /* ---------- Procedimientos ("¿Necesitás resolver?") ---------- */
  procedimientos: [
    { id: 'proc-sinservicio', icon: 'wifi', titulo: 'Cliente sin internet', resumen: 'Diagnóstico básico antes de abrir un ticket técnico.',
      pasos: ['Verificar si la dirección está en un incidente activo.', 'Consultar las luces del router (PON y LOS).', 'Hacer el reinicio guiado con el cliente.', 'Si la luz LOS está en rojo, es un problema de línea: abrir ticket técnico.'],
      tipificacion: 'Técnico › Sin servicio', escalar: 'Ticket en Comet, categoría Técnico, prioridad Alta.', guion: 'g-sinservicio' },
    { id: 'proc-lento', icon: 'reloj', titulo: 'Wi-Fi lento', resumen: 'Hay conexión pero la velocidad es baja.',
      pasos: ['Pedir un test de velocidad conectado por cable.', 'Si por cable está bien, el problema es de cobertura Wi-Fi: ofrecer el Extensor Mesh.', 'Si por cable también es lento, abrir ticket técnico.'],
      tipificacion: 'Técnico › Wi-Fi lento', escalar: 'Ticket en Comet solo si el test por cable da menos del 50% del plan.' },
    { id: 'proc-cambio', icon: 'recargar', titulo: 'Cambio de plan', resumen: 'Subir o bajar de plan sin cambiar de servicio.',
      pasos: ['Confirmar identidad del titular.', 'Mostrar los planes disponibles y la diferencia de precio.', 'Registrar el cambio en el CRM: se aplica el próximo ciclo de facturación.'],
      tipificacion: 'Comercial › Cambio de plan', escalar: 'No requiere escalamiento.' },
    { id: 'proc-baja', icon: 'baja', titulo: 'Baja del servicio', resumen: 'Siempre pasar primero por retención.',
      pasos: ['Indagar el motivo de la baja.', 'Ofrecer una sola propuesta de retención.', 'Si confirma, registrar la baja e informar la devolución de equipos.'],
      tipificacion: 'Retención › Baja solicitada', escalar: 'Si el motivo es un reclamo técnico sin resolver, escalar a Calidad.', guion: 'g-baja' },
    { id: 'proc-factura', icon: 'documento', titulo: 'Reclamo de factura', resumen: 'Cargos que el cliente no reconoce.',
      pasos: ['Revisar el detalle de la factura en el CRM.', 'Explicar cada cargo.', 'Si hay un error, abrir ticket a Facturación con el detalle del cargo.'],
      tipificacion: 'Facturación › Reclamo', escalar: 'Ticket en Comet, categoría Facturación.', guion: 'g-factura' },
    { id: 'proc-mudanza', icon: 'paquete', titulo: 'Mudanza', resumen: 'Trasladar el servicio a otra dirección.',
      pasos: ['Verificar cobertura en la dirección nueva.', 'Si hay cobertura, agendar visita de instalación.', 'Si no hay cobertura, ofrecer Móvil o TV App y registrar la baja de fibra sin costo.'],
      tipificacion: 'Técnico › Mudanza', escalar: 'No requiere escalamiento.' },
    { id: 'proc-portabilidad', icon: 'telefono', titulo: 'Portabilidad numérica', resumen: 'Traer un número móvil de otra compañía.',
      pasos: ['Pedir el número a portar y la cédula del titular.', 'Generar la solicitud en el CRM.', 'Informar que el proceso tarda 48 h hábiles y que el chip nuevo funciona al terminar.'],
      tipificacion: 'Comercial › Portabilidad', escalar: 'Si pasan más de 48 h hábiles, ticket a Móvil.' },
    { id: 'proc-tipificar', icon: 'filtro', titulo: 'No sé cómo tipificar', resumen: 'Regla rápida para elegir la tipificación.',
      pasos: ['¿El servicio no anda? → Técnico.', '¿Es sobre plata o cargos? → Facturación.', '¿Quiere contratar o cambiar algo? → Comercial.', '¿Se quiere ir? → Retención.', 'Si sigue la duda, consultar al supervisor de turno.'],
      tipificacion: 'Según el caso', escalar: 'Consultar al supervisor de turno.' }
  ],

  /* ---------- Visitas técnicas ---------- */
  visitas: {
    franjas: [
      { nombre: 'Mañana', horario: '08:00 a 12:00', zonas: 'Todas las zonas' },
      { nombre: 'Tarde', horario: '13:00 a 17:00', zonas: 'Todas las zonas' },
      { nombre: 'Extendida', horario: '17:00 a 20:00', zonas: 'Zona Centro y Zona Este (solo reparaciones)' }
    ],
    tipos: [
      { icon: 'enchufe', nombre: 'Instalación', plazo: '48 a 72 h', detalle: 'Servicio nuevo o mudanza. Dura unas 2 horas.' },
      { icon: 'herramienta', nombre: 'Reparación', plazo: 'Hasta 24 h', detalle: 'Problema de línea o de equipo confirmado por diagnóstico.' },
      { icon: 'router', nombre: 'Cambio de equipo', plazo: '24 a 48 h', detalle: 'Router o decodificador con falla. El técnico lleva el reemplazo.' },
      { icon: 'paquete', nombre: 'Retiro de equipos', plazo: 'Hasta 5 días', detalle: 'Solo si el cliente no puede ir a un local.' }
    ],
    noLlego: 'Si el técnico no llegó en la franja agendada: pedir disculpas, reagendar con prioridad y abrir ticket en Comet a Operaciones de campo para que quede registrado.'
  },

  /* ---------- Incidentes activos ----------
     estado: 'curso' | 'monitoreo' | 'resuelto' */
  incidentes: [
    { id: 'inc-2611', titulo: 'Corte de fibra troncal', servicio: 'Internet Fibra', zona: 'Zona Norte', barrios: 'Los Álamos, Villa Cenit, Puerto Norte',
      estado: 'curso', inicio: '03/11 07:40', eta: '03/11 16:00', afectados: '≈ 1.800 clientes',
      detalle: 'Rotura de cable por obra de terceros. Cuadrilla trabajando en el lugar.' },
    { id: 'inc-2609', titulo: 'Lentitud en datos móviles', servicio: 'Móvil', zona: 'Zona Este', barrios: 'Costa Azul, Miramar',
      estado: 'monitoreo', inicio: '02/11 19:10', eta: 'Monitoreando', afectados: '≈ 600 clientes',
      detalle: 'Se reemplazó una antena. Se monitorea la velocidad durante 24 h.' },
    { id: 'inc-2602', titulo: 'Canales HD sin señal', servicio: 'TV', zona: 'Todas', barrios: '—',
      estado: 'resuelto', inicio: '31/10 21:00', eta: 'Resuelto 01/11 02:15', afectados: 'Decodificadores 4K',
      detalle: 'Falla de actualización nocturna. Se revirtió la versión.' }
  ],

  /* ---------- Matriz de escalamiento ---------- */
  escalamientos: [
    { id: 'esc-tecnico', area: 'Soporte técnico N2', cuando: 'Sin servicio que no se resuelve con el diagnóstico básico', nivel: 'N2', sla: '24 h', responsable: 'Supervisor de soporte', categoria: 'Tecnico' },
    { id: 'esc-campo', area: 'Operaciones de campo', cuando: 'Técnico que no llegó, daño en el domicilio, visita reprogramada 2 veces', nivel: 'N2', sla: '8 h', responsable: 'Coordinador de campo', categoria: 'Campo' },
    { id: 'esc-facturacion', area: 'Facturación', cuando: 'Cargos mal aplicados, devoluciones, notas de crédito', nivel: 'N2', sla: '48 h', responsable: 'Analista de facturación', categoria: 'Facturacion' },
    { id: 'esc-movil', area: 'Móvil', cuando: 'Portabilidad demorada, chip bloqueado, roaming que no funciona', nivel: 'N2', sla: '24 h', responsable: 'Especialista móvil', categoria: 'Movil' },
    { id: 'esc-calidad', area: 'Calidad y reclamos', cuando: 'Reclamo formal, cliente que amenaza con denuncia, tercer contacto por el mismo tema', nivel: 'N3', sla: '72 h', responsable: 'Coordinación del Contact Center', categoria: 'Calidad' },
    { id: 'esc-redes', area: 'Redes sociales', cuando: 'Queja pública en redes que ya tiene caso abierto', nivel: 'N3', sla: '4 h', responsable: 'Community manager', categoria: 'Redes' }
  ],

  /* ---------- Locales ---------- */
  locales: [
    { id: 'loc-centro', nombre: 'Big Tower Centro', direccion: 'Av. Órbita 1450', zona: 'Zona Centro', horario: 'Lun a vie 09:00–19:00, sáb 09:00–13:00',
      servicios: ['Ventas', 'Pagos', 'Devolución de equipos', 'Cambio de chip'] },
    { id: 'loc-norte', nombre: 'Big Tower Norte', direccion: 'Calle Cometa 820', zona: 'Zona Norte', horario: 'Lun a vie 10:00–18:00',
      servicios: ['Ventas', 'Pagos', 'Devolución de equipos'] },
    { id: 'loc-este', nombre: 'Big Tower Este', direccion: 'Rambla Galaxia 3100', zona: 'Zona Este', horario: 'Lun a sáb 10:00–20:00',
      servicios: ['Ventas', 'Pagos', 'Cambio de chip', 'Soporte presencial'] },
    { id: 'loc-oeste', nombre: 'Big Tower Oeste', direccion: 'Av. Satélite 455', zona: 'Zona Oeste', horario: 'Lun a vie 09:00–17:00',
      servicios: ['Pagos', 'Devolución de equipos'] }
  ],
  canales: [
    { icon: 'telefono', nombre: 'Central de atención', valor: '0800 555 0100', detalle: 'Todos los días de 08:00 a 22:00' },
    { icon: 'canales', nombre: 'WhatsApp', valor: '+598 555 0101', detalle: 'Todos los días de 08:00 a 22:00' },
    { icon: 'herramienta', nombre: 'Soporte técnico 24 h', valor: '0800 555 0199', detalle: 'Solo fallas de servicio' },
    { icon: 'usuario', nombre: 'Autogestión', valor: 'bigtower.example/mi-cuenta', detalle: 'Facturas, pagos y cambio de plan' }
  ],

  /* ---------- Directorio interno ----------
     uso: 'cliente'   -> se le puede dar al cliente
          'interno'   -> solo uso interno
          'noderivar' -> no derivar llamadas */
  directorio: [
    { id: 'dir-01', area: 'Contact Center', nombre: 'Laura Méndez', rol: 'Coordinadora', interno: '2100', uso: 'interno', dias: 'L M X J V' },
    { id: 'dir-02', area: 'Contact Center', nombre: 'Supervisor de turno', rol: 'Guardia', interno: '2101', uso: 'interno', dias: 'L M X J V S D' },
    { id: 'dir-03', area: 'Soporte técnico', nombre: 'Diego Ramírez', rol: 'Supervisor N2', interno: '2200', uso: 'interno', dias: 'L M X J V' },
    { id: 'dir-04', area: 'Soporte técnico', nombre: 'Mesa N2', rol: 'Cola de soporte', interno: '2201', uso: 'cliente', dias: 'L M X J V S D' },
    { id: 'dir-05', area: 'Operaciones de campo', nombre: 'Andrés Silva', rol: 'Coordinador de campo', interno: '2300', uso: 'interno', dias: 'L M X J V S' },
    { id: 'dir-06', area: 'Facturación', nombre: 'Carolina Pérez', rol: 'Analista', interno: '2400', uso: 'interno', dias: 'L M X J V' },
    { id: 'dir-07', area: 'Facturación', nombre: 'Cobranzas', rol: 'Cola de cobranzas', interno: '2401', uso: 'cliente', dias: 'L M X J V' },
    { id: 'dir-08', area: 'Móvil', nombre: 'Martín Acosta', rol: 'Especialista móvil', interno: '2500', uso: 'interno', dias: 'L M X J V' },
    { id: 'dir-09', area: 'Ventas', nombre: 'Equipo comercial', rol: 'Ventas telefónicas', interno: '2600', uso: 'cliente', dias: 'L M X J V S' },
    { id: 'dir-10', area: 'Gerencia', nombre: 'Gerencia de Experiencia', rol: 'Gerencia', interno: '2900', uso: 'noderivar', dias: 'L M X J V' }
  ],

  /* ---------- Home ---------- */
  masConsultado: ['proc-sinservicio', 'g-incidente', 'combo-galaxia', 'proc-baja', 'proc-tipificar'],

  herramientas: [
    { icon: 'contacto', label: 'CRM', href: '#', detalle: 'Ficha del cliente' },
    { icon: 'ticket', label: 'Comet', href: '../orbitcx-comet/index.html', detalle: 'Tickets de soporte' },
    { icon: 'panel', label: 'Mission Control', href: '../orbitcx-mission-control/index.html', detalle: 'Operación en vivo' },
    { icon: 'estrella', label: 'Constellation', href: '../orbitcx-constellation/index.html', detalle: 'Mi puntaje' }
  ]
};
