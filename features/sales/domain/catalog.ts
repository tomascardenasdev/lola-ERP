/** A product or service that can be added to an invoice (fields shown on the POS cards). */
export interface CatalogItem {
  id: string;
  /** Shown as "CODIGO - {code}". */
  code: string;
  name: string;
  /** Secondary line, e.g. "Anti caída · 325 ml". */
  description: string;
  price: number;
  categoryId: string;
}

/** Filter chip above the grid. "Todos" is a UI constant, not a category. */
export interface CatalogCategory {
  id: string;
  name: string;
}

export type SortDirection = "asc" | "desc";
