# Nebula: base de conocimiento para contact center

> Parte de **OrbitCX**, una suite de herramientas para Customer Experience.
> Nebula es el planeta del *conocimiento*: todo lo que un agente necesita saber para atender bien a un cliente, en un solo lugar.

**[Ver la demo en vivo](https://matias209.github.io/orbitcx-nebula/)**

![Captura de el inicio de Nebula](docs/captura.webp)

---

## El problema

En un contact center la información está desparramada: precios en un PDF, guiones en un chat, internos en una planilla, avisos en un grupo de WhatsApp. El agente pierde tiempo buscando mientras el cliente espera, y dos agentes pueden responder lo mismo de formas distintas.

## La solución

Un portal interno de consulta rápida, con buscador global, que reúne:

| Sección | Para qué sirve |
|---|---|
| **Inicio** | Avisos importantes del día, cambios recientes, promociones y accesos rápidos |
| **Planes y equipos** | Precios y características de cada servicio |
| **Guiones** | Mensajes listos para copiar en WhatsApp o usar en llamada |
| **Procedimientos** | Paso a paso de los casos comunes, con su tipificación |
| **Visitas técnicas** | Franjas, plazos y qué hacer si algo sale mal |
| **Incidentes activos** | Fallas masivas de red, para no abrir tickets repetidos |
| **Escalamientos** | A quién pasar cada caso y con qué SLA |
| **Locales y canales** | Dónde y cómo puede contactarnos el cliente |
| **Directorio interno** | Internos del equipo y qué se le puede dar al cliente |
| **Novedades** | Avisos del equipo, con un modo editor para publicar nuevos |

Las secciones se conectan entre sí: un procedimiento lleva a su guion, un incidente activo bloquea las visitas en esa zona y cada escalamiento abre un ticket en **Comet**, el helpdesk de la suite.

> Basado en una herramienta real que construí para un contact center. Esta versión usa una empresa ficticia, **Big Tower** (telecomunicaciones), y todos los datos son de ejemplo.

## Tecnologías

- **HTML, CSS y JavaScript**, sin frameworks ni dependencias
- **GitHub Pages** para publicarlo
- **localStorage** para guardar los avisos que se publican en modo editor
- **[OrbitCX UI](https://github.com/matias209/orbitcx-ui)**, el sistema de diseño compartido de la suite (versión `v2`)

## Cómo está organizado el código

```
orbitcx-nebula/
├── index.html, planes.html, ...   una página por sección (casi vacías)
└── assets/
    ├── js/
    │   ├── nebula-data.js         TODO el contenido: planes, guiones, procedimientos...
    │   └── nebula.js              la lógica: arma cada página a partir de los datos
    ├── css/nebula.css             estilos propios de Nebula (prefijo nb-)
    └── img/favicon.svg
```

La idea central es **separar el contenido de la lógica**:

1. Cada página HTML solo dice qué sección es: `<body data-page="guiones">`.
2. `nebula.js` lee ese atributo y llama a la función que dibuja esa sección (`paginaGuiones`).
3. Esa función toma los datos de `nebula-data.js` y arma el HTML.

Así, para cambiar un precio o un guion se edita un solo archivo de datos, sin tocar la lógica.

## Cómo correrlo en tu computadora

Nebula usa el sistema de diseño de la carpeta hermana `orbitcx-ui`, así que se clonan los dos repos uno al lado del otro:

```bash
git clone https://github.com/matias209/orbitcx-ui.git
git clone https://github.com/matias209/orbitcx-nebula.git
python -m http.server 8000
```

Y se abre `http://localhost:8000/orbitcx-nebula/`.

## La suite OrbitCX

| Módulo | Qué hace | Links |
|---|---|---|
| **Nebula** | Base de conocimiento (este repo) | [Demo](https://matias209.github.io/orbitcx-nebula/) · [Código](https://github.com/matias209/orbitcx-nebula) |
| **Comet** | Helpdesk de tickets con prioridad y SLA | [Demo](https://matias209.github.io/orbitcx-comet/) · [Código](https://github.com/matias209/orbitcx-comet) |
| **Mission Control** | Panel de supervisión del contact center | [Demo](https://matias209.github.io/orbitcx-mission-control/) · [Código](https://github.com/matias209/orbitcx-mission-control) |
| **Constellation** | Puntaje y evaluación de agentes | [Demo](https://matias209.github.io/orbitcx-constellation/) · [Código](https://github.com/matias209/orbitcx-constellation) |

La portada de la suite, con cómo se conectan los módulos, está en **[matias209.github.io/orbitcx-ui](https://matias209.github.io/orbitcx-ui/)**.

---

Hecho por **Matías Samuel Díaz**. [Portfolio](https://matias209.github.io/portfolio/) | [LinkedIn](https://linkedin.com/in/matias-díaz-sánchez)
