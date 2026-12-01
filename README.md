# Lola Client

Frontend del sistema de gestión comercial Lola: ventas (punto de venta y facturación), productos y servicios, y el esqueleto del resto de los módulos (compras, inventario, finanzas, caja y reportes). Todavía no está conectado a un backend: los datos vienen de adaptadores en memoria detrás de interfaces, así que la UI funciona de punta a punta sin API.

## Inicio rápido

Requisitos: Node.js 20 o superior y [pnpm](https://pnpm.io) (único gestor de paquetes del proyecto).

```bash
pnpm install
pnpm dev
```

Abrir [http://localhost:3000](http://localhost:3000). La raíz redirige a `/ventas`.

## Scripts

| Comando | Qué hace |
|---------|----------|
| `pnpm dev` | Servidor de desarrollo (Turbopack) |
| `pnpm build` | Build de producción |
| `pnpm start` | Sirve el build de producción |
| `pnpm lint` | ESLint |

## Stack

| Área | Tecnología |
|------|------------|
| Framework | Next.js 16 (App Router) + React 19 |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS 4 con design tokens en `app/globals.css` |
| Íconos | lucide-react |

> Next.js 16 trae cambios incompatibles con versiones anteriores. Antes de escribir código, revisar la guía correspondiente en `node_modules/next/dist/docs/` (ver `AGENTS.md`).

## Estado de los módulos

| Módulo | Ruta | Estado |
|--------|------|--------|
| Ventas | `/ventas`, `/ventas/nueva-factura` | Implementado (datos en memoria) |
| Productos | `/productos`, `/productos/abm-productos`, `/productos/abm-categorias` | Implementado (datos en memoria) |
| Nota de crédito, historial de ventas, presupuesto | `/ventas/*` | Placeholder |
| Compras, inventario, finanzas, caja, reportes | `/compras`, `/inventario`, ... | Placeholder |

## Estructura

```
app/          Solo rutas. Cada página monta la pantalla de una feature.
features/     Una carpeta por área de negocio (sales, products):
                domain/ · application/ports/ · infrastructure/ · ui/
shared/       Design system (atoms, molecules), layout y utilidades.
design/       Capturas de las pantallas de referencia.
docs/         Arquitectura e integración con el backend.
```

El proyecto combina screaming architecture, hexagonal liviana (ports & adapters), atomic design y container-presentational. El detalle y las reglas están en [docs/architecture.md](docs/architecture.md).

## Conectar el backend

Cada feature accede a datos solo a través de ports. Para pasar a la API real:

1. Implementar el port con un adaptador HTTP en `features/<feature>/infrastructure/`.
2. Cambiar el adaptador en `features/<feature>/infrastructure/index.ts`.
3. Resolver las preguntas abiertas y eliminar los `TODO(backend)`.

Contratos, estructuras de datos y preguntas pendientes: [docs/backend-integration.md](docs/backend-integration.md).

## Convenciones

- Commits con [Conventional Commits](https://www.conventionalcommits.org).
- Estilos solo con design tokens; nada de colores hardcodeados. Layout mobile first.
- Nuevas features: seguir el checklist de [docs/architecture.md](docs/architecture.md#checklist-para-nuevas-features).
