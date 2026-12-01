# Notas de integración con el backend

La UI accede a los datos solo a través de **ports** (interfaces en `features/<feature>/application/ports/`).
Hoy cada port está implementado por un adaptador en memoria en `features/<feature>/infrastructure/`
(marcado con `TODO(backend): replace with HTTP adapter`). Cada feature tiene un único archivo de composición,
`features/<feature>/infrastructure/index.ts`; cambiar un adaptador es un cambio de una línea en ese archivo.

Los containers (client components) llaman a los ports desde el navegador mediante `shared/lib/use-async-data.ts`.
Nada en la UI asume URLs, autenticación, variables de entorno ni comportamiento del lado del servidor.

## Estructuras compartidas (`shared/domain/page.ts`)

- `PageRequest { page: number (desde 1); pageSize: number }`
- `Page<T> { items: T[]; total: number }`

Preguntas abiertas: estilo de paginación (página/tamaño o cursor) y tamaño de página por defecto (la UI usa 10 en las tablas de ABM y 4 en la grilla del punto de venta).

## Feature `products`

### `ProductRepository`

| Método | Entrada | Salida |
| --- | --- | --- |
| `list` | `ProductQuery { type?, search?, status?, categoryId?, page, pageSize }` | `Page<Product>` |
| `countByType` | ninguna | `ProductTypeCounts { all, product, service }` |
| `previewNextCode` | ninguna | `string` |
| `create` | `NewProductInput { type, name, categoryId, price, status }` | `Product` |

`Product { id, code, name, type: "product" | "service", category: { id, name }, price: number, status: "active" | "inactive" }`

### `CategoryRepository`

| Método | Entrada | Salida |
| --- | --- | --- |
| `list` | `CategoryQuery { search?, page, pageSize }` | `Page<Category>` |
| `listAll` | ninguna | `Category[]` (selects y filtros) |
| `create` | `NewCategoryInput { name }` | `Category` |

`Category { id, name }`

### Preguntas abiertas

- ¿Sobre qué campos busca `search` (el placeholder de la UI dice "nombre o código")? ¿Cómo se manejan mayúsculas y acentos?
- ¿Los contadores de las pestañas (Todos / Productos / Servicios) respetan los demás filtros (búsqueda, estado, categoría)?
- `code` lo genera el backend. ¿Se puede previsualizar antes de guardar (`previewNextCode`)? Si no, hay que quitar el campo de solo lectura o dejarlo vacío.
- ¿`code` es único? El diseño muestra dos filas con el código `0000125`.
- Montos: se usa `number` para `price`. Confirmar la representación (string decimal o unidades menores) y la moneda (la UI muestra `ARS`).
- Formato de ingreso de precio: la UI acepta dígitos con una parte decimal opcional separada por coma (`1234,50`) y la convierte a número. Confirmar.
- Reglas de unicidad de nombre y categoría; contrato de errores de `create` (errores por campo o generales). La UI solo marca los campos obligatorios.
- Valores de estado: el diseño muestra `ACTIVO` y el switch "Estado: Activo"; `inactive` es una inferencia. ¿Hay otros estados?
- Las acciones de fila (botón "...") no están definidas: ¿editar, eliminar, desactivar?
- En el mock, los nombres de categoría se guardan y muestran en mayúsculas (como en el diseño). ¿El backend normaliza mayúsculas?

## Feature `sales`

### `CatalogRepository`

| Método | Entrada | Salida |
| --- | --- | --- |
| `listItems` | `CatalogQuery { search?, categoryId?, sortByName?: "asc" | "desc", page, pageSize }` | `Page<CatalogItem>` |
| `listCategories` | ninguna | `CatalogCategory[]` |

`CatalogItem { id, code, name, description, price, categoryId }`, `CatalogCategory { id, name }`

### `InvoiceRepository`

| Método | Salida |
| --- | --- |
| `getDraft()` | `InvoiceDraft` |
| `addItem(itemId)` | `InvoiceDraft` |
| `confirm()` | `InvoiceDraft` (el siguiente borrador, vacío) |
| `discard()` | `InvoiceDraft` (borrador vacío) |

`InvoiceDraft { number, lines: { id, itemId?, quantity, description, price }[], subtotal, taxRatePercent, tax, total }`

### `CashRegisterRepository`

| Método | Salida |
| --- | --- |
| `getStatus()` | `{ isOpen: boolean }` (controla el indicador "Caja Abierta") |

### Preguntas abiertas

- Las categorías del punto de venta (Todos, Shampoo, Acondicionador, Tratamientos, Servicios) son distintas de las del ABM de productos. ¿Son la misma entidad o no?
- ¿`description` ("Anti caída · 325 ml") es un campo del producto? ¿Cómo se compone?
- ¿Quién calcula subtotal, impuestos y total? ¿Los precios incluyen impuestos? Los ports devuelven borradores completos para que la UI nunca calcule montos. (Los totales del diseño no coinciden con sus líneas; a partir del primer cambio, el mock recalcula asumiendo precios con impuestos incluidos).
- `price` de cada línea: ¿precio unitario o total de la línea? El diseño muestra cantidad 2 junto al precio unitario.
- ¿Qué hace "Confirmar" (F4) en el servidor (stock, movimiento de caja, comprobante fiscal) y qué devuelve? El mock devuelve el siguiente borrador vacío.
- ¿El borrador es por usuario, por caja o por sesión? ¿Cómo se asigna el siguiente número de factura?
- ¿Qué hace la UI cuando la caja está cerrada? (El texto y el comportamiento no están en el diseño; el indicador se oculta).
- Ordenamiento: solo se muestra "nombre" ("Orden: nombre"). ¿Hay otros criterios?

## Transversal

- Autenticación / usuario actual: `shared/layout/current-user.ts` es un mock (`TODO(backend)`).
- El manejo de errores y los estados de carga no están diseñados; `useAsyncData` expone `error`, pero los containers todavía lo ignoran.
- Las secciones placeholder de la navegación (Compras, Inventario, Finanzas, Caja, Reportes, Nota de crédito, Historial de ventas, Presupuesto) todavía no tienen ports.
