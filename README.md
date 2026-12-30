# Restaurante System

## Descripción

S-Restaurant es una aplicación web para gestionar las operaciones de un restaurante desde un solo lugar. Incluye módulos para consultar el panel principal, administrar productos, registrar ventas y gastos, revisar el historial y configurar la aplicación.

## Arquitectura de software usada

La aplicación está construida como una SPA (Single-Page Application) con React. La interfaz se organiza en páginas, componentes reutilizables y layouts; React Router gestiona la navegación entre módulos.

El estado compartido se organiza por dominios mediante Context API y sus proveedores, por ejemplo para productos, ventas, gastos, mesas, moneda, tema y modales. La entrada de la aplicación configura estos proveedores alrededor del enrutador.

## Stack

- React 19 y TypeScript
- Vite 7
- Tailwind CSS 4
- React Router 7
- React Icons
- SweetAlert2
- ESLint
- pnpm como gestor de paquetes

## Cómo iniciar el proyecto

Se necesita tener Node.js y pnpm instalados.

1. Instala las dependencias:

   ```bash
   pnpm install
   ```

2. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

3. Abre en el navegador la dirección local que indique Vite en la terminal.

Comandos adicionales:

```bash
pnpm build    # Comprueba los tipos y genera la versión de producción
pnpm lint     # Ejecuta ESLint
pnpm preview  # Previsualiza la versión de producción
```

## Créditos

Desarrollado por [@jhonyrdev](https://github.com/jhonyrdev).

© <!-- YEAR -->2026 S-Restaurant
