# WC1 Framework

Framework base para proyectos desarrollados con opencode.

## Estructura

```
wc1.framework/
├── bin/
│   └── wc1.js             # CLI para wc1 init
├── opencode.json          # Configuración base de opencode
├── AGENTS.md              # Instrucciones generales
├── .opencode/             # Configuración de opencode
│   ├── agents/            # Agentes personalizados
│   ├── commands/          # Comandos reutilizables
│   ├── skills/            # Skills especializados
│   └── plugins/           # Plugins
└── templates/             # Plantillas para nuevos proyectos
    └── base/              # Plantilla base reutilizable
```

## Uso

### Instalación global
```bash
npm install -g wc1-framework
```

### Crear nuevo proyecto
```bash
wc1 init <nombre-proyecto>
cd <nombre-proyecto>
opencode
```

### Sin instalar globalmente
```bash
npx wc1-framework init <nombre-proyecto>
cd <nombre-proyecto>
opencode
```

### Ejemplo
```bash
wc1 init mi-app
cd mi-app
opencode
```

### Personalizar
- Editar `opencode.json` para configuración específica del proyecto
- Agregar agentes en `.opencode/agents/`
- Crear comandos personalizados en `.opencode/commands/`
- Desarrollar skills en `.opencode/skills/`

## Configuración

El archivo `opencode.json` define la configuración de opencode. Todas las variables son opcionales:

- **`$schema`** — Esquema de referencia para validación y autocompletado en el editor.
- **`username`** — Nombre de usuario mostrado en las conversaciones. Vacío = el del sistema.
- **`model`** — Modelo por defecto con formato `proveedor/modelo` (p. ej. `anthropic/claude-sonnet-4-6`). Vacío = modelo por defecto.
- **`small_model`** — Modelo ligero para tareas menores (títulos, resúmenes).
- **`default_agent`** — Agente primario usado por defecto. Debe ser un agente `primary`; si no, se usa `build`.
- **`shell`** — Shell para la terminal y el tool `bash`. Vacío = shell del sistema.
- **`logLevel`** — Nivel de registro: `DEBUG`, `INFO`, `WARN` o `ERROR`.
- **`share`** — Controla el uso compartido de sesiones: `manual`, `auto` o `disabled`.
- **`autoupdate`** — Actualización automática: `true` (auto), `false` (desactivada) o `notify` (solo notificar).
- **`snapshot`** — Snapshots del filesystem para poder deshacer/revertir cambios de archivos.
- **`instructions`** — Archivos de instrucciones adicionales incluidos en el contexto (p. ej. `AGENTS.md`).
- **`skills`** — Carpetas y URLs adicionales donde buscar skills.
  - **`paths`** — Rutas a carpetas con skills (se escanean en busca de `SKILL.md`).
  - **`urls`** — URLs que sirven un listado de skills.
- **`references`** — Referencias con nombre a directorios locales o repositorios git, disponibles como contexto.
- **`agent`** — Configuración de agentes por nombre (modelo, modo, permisos, prompt, etc.).
- **`command`** — Comandos personalizados por nombre (template, descripción, agente, modelo).
- **`provider`** — Configuración de proveedores (API keys, baseURL, modelos, timeouts).
- **`disabled_providers`** — Proveedores que se deshabilitan de los que se cargan automáticamente.
- **`enabled_providers`** — Si se define, SOLO estos proveedores se habilitan; el resto se ignora.

> **Nota:** Estas tres variables (`provider`, `disabled_providers`, `enabled_providers`) **no se incluyen** en los archivos `opencode.json` del proyecto. Esto permite que opencode utilice el modelo por defecto de opencode y sus proveedores integrados. Si necesitas una configuración específica, agrégalas manualmente en el `opencode.json` de tu proyecto.
- **`mcp`** — Servidores MCP (Model Context Protocol), locales o remotos.
- **`plugin`** — Plugins a cargar: nombre npm, `@paquete@version`, ruta local o `[nombre, opciones]`.
- **`permission`** — Reglas de permisos por herramienta: `allow`, `ask` o `deny`.
  - **`bash`** — Permisos para el tool `bash`.
  - **`edit`** — Permisos para el tool `edit`.
- **`formatter`** — Habilita o configura formateadores: `false` desactiva, `true` usa los integrados.
- **`lsp`** — Habilita o configura servidores LSP: `false` desactiva, `true` usa los integrados.
- **`experimental`** — Opciones experimentales (herramientas primarias, timeout de MCP, telemetría, etc.).
- **`tool_output`** — Umbrales para truncar la salida de las herramientas.
  - **`max_lines`** — Máximo de líneas antes de truncar (default 2000).
  - **`max_bytes`** — Máximo de bytes antes de truncar (default 51200).
- **`compaction`** — Compresión automática del contexto cuando se llena.
  - **`auto`** — Comprime automáticamente cuando el contexto está lleno.
  - **`tail_turns`** — Turnos recientes del usuario conservados verbatim al comprimir (default 2).

## Convenciones

- Usar commits convencionales: feat:, fix:, docs:, refactor:, test:
- Mantener código limpio y documentado
- Escribir tests para nueva funcionalidad
- Seguir convenciones del lenguaje utilizado