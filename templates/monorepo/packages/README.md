# packages/

Carpeta que contiene todos los paquetes del monorepo.

## Estructura
```
packages/
├── core/     # Paquete principal
├── utils/    # Utilidades compartidas
└── [proyecto]/  # Paquetes adicionales
```

## Agregar un nuevo paquete
1. Crear carpeta en `packages/`
2. Agregar `package.json` con nombre `@monorepo/[nombre]`
3. Agregar scripts de build, test, lint
4. Ejecutar `npm install` en la raíz