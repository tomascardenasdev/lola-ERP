# Lola Client

Frontend for the Lola business management system: sales (point of sale and invoicing), products and services, and the skeleton of the remaining modules (purchases, inventory, finance, cash register and reports). It is not connected to a backend yet: data comes from in-memory adapters behind interfaces, so the UI works end to end without an API.

## Quick start

Requirements: Node.js 20 or later and [pnpm](https://pnpm.io) (the project's only package manager).

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root redirects to `/ventas`.

## Scripts

| Command | What it does |
|---------|--------------|
| `pnpm dev` | Development server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm start` | Serves the production build |
| `pnpm lint` | ESLint |

## Stack

| Area | Technology |
|------|------------|
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 with design tokens in `app/globals.css` |
| Icons | lucide-react |

> Next.js 16 ships breaking changes from earlier versions. Before writing code, read the relevant guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Module status

| Module | Route | Status |
|--------|-------|--------|
| Sales | `/ventas`, `/ventas/nueva-factura` | Implemented (in-memory data) |
| Products | `/productos`, `/productos/abm-productos`, `/productos/abm-categorias` | Implemented (in-memory data) |
| Credit note, sales history, quote | `/ventas/*` | Placeholder |
| Purchases, inventory, finance, cash register, reports | `/compras`, `/inventario`, ... | Placeholder |

## Structure

```
app/          Routes only. Each page mounts a feature screen.
features/     One folder per business area (sales, products):
                domain/ · application/ports/ · infrastructure/ · ui/
shared/       Design system (atoms, molecules), layout and utilities.
design/       Reference screen captures.
docs/         Architecture and backend integration.
```

The project combines screaming architecture, lightweight hexagonal (ports & adapters), atomic design and container-presentational. Details and rules live in [docs/architecture.md](docs/architecture.md).

## Connecting the backend

Each feature reaches data only through ports. To switch to the real API:

1. Implement the port with an HTTP adapter in `features/<feature>/infrastructure/`.
2. Swap the adapter in `features/<feature>/infrastructure/index.ts`.
3. Resolve the open questions and remove the `TODO(backend)` markers.

Contracts, data shapes and pending questions: [docs/backend-integration.md](docs/backend-integration.md).

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org).
- Styles use design tokens only; no hardcoded colors. Mobile-first layout.
- New features: follow the checklist in [docs/architecture.md](docs/architecture.md#checklist-para-nuevas-features).
