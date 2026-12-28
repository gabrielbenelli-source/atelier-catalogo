# Atelier — Catálogo de Reparación y Calce

Aplicación Vue 3 + TypeScript para mostrar y cotizar servicios de reparación, ajuste y restauración de prendas.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
npm install
npm run dev
```

Vite iniciará el sitio en la dirección que muestre la terminal, normalmente `http://localhost:5173/`.

## Build de producción

```bash
npm run build
npm run preview
```

El build validado con `vue-tsc` y generado por Vite queda en `dist/`.

## Temas

El encabezado permite cambiar entre:

- Blanco & Plata
- Negro & Dorado

La selección se guarda en `localStorage` bajo la clave `app_theme`. Si no existe una preferencia válida, la aplicación usa Blanco & Plata.

## Persistencia de precios

Los servicios se leen y actualizan desde `localStorage` con la clave `app_prices`.

- En la primera carga se crea el catálogo base.
- El panel **Admin** permite crear servicios, editar precios, eliminar servicios y restaurar el catálogo base.
- Los cambios se reflejan inmediatamente en el catálogo y el resumen del pedido.
- Borrar los datos de esta clave desde las herramientas del navegador permite volver a inicializar el catálogo.

La variable `VITE_WHATSAPP_PHONE` puede configurarse para cambiar el número de WhatsApp usado por el catálogo.

## Integración futura con Make.com

La aplicación expone `window.buildOrderPayload()` en el navegador. Devuelve un objeto JSON preparado para enviar a un webhook con:

- fecha de creación
- método de entrega
- tipo de atención
- servicios seleccionados, cantidades y subtotales
- total estimado

Ejemplo:

```js
fetch('https://hook.make.com/TU_WEBHOOK', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(window.buildOrderPayload())
})
```

## Despliegue en GitHub Pages

El proyecto está configurado con la base `/atelier-catalogo/` en `vite.config.ts`. Para desplegarlo:

1. Crear o seleccionar el repositorio `atelier-catalogo` en GitHub.
2. Subir la rama principal.
3. Ejecutar `npm run build`.
4. Publicar el contenido de `dist/` con GitHub Actions o desde la configuración de Pages.

Ejemplo de flujo de GitHub Actions para desplegar `dist/`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
```

En GitHub, activa Pages con **Source: GitHub Actions**. El sitio quedará disponible en `https://USUARIO.github.io/atelier-catalogo/`.
