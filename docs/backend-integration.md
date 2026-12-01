# Backend integration notes

The UI talks to data only through **ports** (interfaces in `features/<feature>/application/ports/`).
Today every port is implemented by an in-memory adapter in `features/<feature>/infrastructure/`
(marked `TODO(backend): replace with HTTP adapter`). Each feature has one composition file,
`features/<feature>/infrastructure/index.ts`; swapping an adapter is a one-line change there.

Containers (client components) call the ports in the browser through `shared/lib/use-async-data.ts`.
Nothing in the UI assumes URLs, auth, env vars or server-side behaviour.

## Shared shapes (`shared/domain/page.ts`)

- `PageRequest { page: number (1-based); pageSize: number }`
- `Page<T> { items: T[]; total: number }`

Open questions: pagination style (page/size vs cursor), default page size (UI uses 10 for ABM tables, 4 for the POS grid).

## Feature `products`

### `ProductRepository`

| Method | Input | Output |
| --- | --- | --- |
| `list` | `ProductQuery { type?, search?, status?, categoryId?, page, pageSize }` | `Page<Product>` |
| `countByType` | none | `ProductTypeCounts { all, product, service }` |
| `previewNextCode` | none | `string` |
| `create` | `NewProductInput { type, name, categoryId, price, status }` | `Product` |

`Product { id, code, name, type: "product" | "service", category: { id, name }, price: number, status: "active" | "inactive" }`

### `CategoryRepository`

| Method | Input | Output |
| --- | --- | --- |
| `list` | `CategoryQuery { search?, page, pageSize }` | `Page<Category>` |
| `listAll` | none | `Category[]` (selects and filters) |
| `create` | `NewCategoryInput { name }` | `Category` |

`Category { id, name }`

### Open questions

- Which fields does `search` match (UI placeholder says "nombre o código")? Case/accents handling?
- Do the tab counts (Todos / Productos / Servicios) respect the other filters (search, status, category)?
- `code` is backend-generated. Can it be previewed before saving (`previewNextCode`)? If not, the read-only field must be removed or left blank.
- Is `code` unique? The design shows two rows with code `0000125`.
- Money: `number` is used for `price`. Confirm representation (decimal string, minor units) and currency (UI shows `ARS`).
- Price input format: UI accepts digits with an optional comma decimal part (`1234,50`) and converts to a number. Confirm.
- Name and category uniqueness rules; error contract for `create` (field errors vs. general). The UI only enforces "required" markers.
- Status values: the design shows `ACTIVO` and the "Estado: Activo" switch; `inactive` is inferred. Any other states?
- Row actions (the "..." button) are not defined: edit, delete, deactivate?
- Category names are stored/displayed in upper case in the mock (design shows upper case). Does the backend normalize case?

## Feature `sales`

### `CatalogRepository`

| Method | Input | Output |
| --- | --- | --- |
| `listItems` | `CatalogQuery { search?, categoryId?, sortByName?: "asc" | "desc", page, pageSize }` | `Page<CatalogItem>` |
| `listCategories` | none | `CatalogCategory[]` |

`CatalogItem { id, code, name, description, price, categoryId }`, `CatalogCategory { id, name }`

### `InvoiceRepository`

| Method | Output |
| --- | --- |
| `getDraft()` | `InvoiceDraft` |
| `addItem(itemId)` | `InvoiceDraft` |
| `confirm()` | `InvoiceDraft` (next, empty draft) |
| `discard()` | `InvoiceDraft` (empty draft) |

`InvoiceDraft { number, lines: { id, itemId?, quantity, description, price }[], subtotal, taxRatePercent, tax, total }`

### `CashRegisterRepository`

| Method | Output |
| --- | --- |
| `getStatus()` | `{ isOpen: boolean }` (drives the "Caja Abierta" pill) |

### Open questions

- The POS categories (Todos, Shampoo, Acondicionador, Tratamientos, Servicios) differ from the product ABM categories. Same entity or not?
- Is `description` ("Anti caída · 325 ml") a product field, and what composes it?
- Who computes subtotal, tax and total, and do prices include tax? The ports return full drafts so the UI never computes money. (The design totals do not match its lines; the mock recomputes assuming tax-inclusive prices after the first change.)
- Line `price`: unit price or line total? The design shows a quantity of 2 next to the unit price.
- What does "Confirmar" (F4) do server-side (stock, cash movement, fiscal document) and what does it return? The mock returns the next empty draft.
- Is the draft per user, per cash register, or per session? How is the next invoice number allocated?
- What does the UI do when the cash register is closed (copy and behaviour are not in the design; the pill is hidden)?
- Sorting: only "nombre" is shown ("Orden: nombre"). Other sort keys?

## Cross-cutting

- Auth / current user: `shared/layout/current-user.ts` is a mock (`TODO(backend)`).
- Error handling and loading states are not designed; `useAsyncData` exposes `error` but containers currently ignore it.
- Navigation placeholders (Compras, Inventario, Finanzas, Caja, Reportes, Nota de crédito, Historial de ventas, Presupuesto) have no ports yet.
