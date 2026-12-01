import type { Page, PageRequest } from "@/shared/domain/page";
import type { CatalogCategory, CatalogItem, SortDirection } from "../../domain/catalog";

export interface CatalogQuery extends PageRequest {
  /** Free text typed in the POS search box. */
  search?: string;
  /** Omit for "Todos". */
  categoryId?: string;
  /** "Orden: nombre". Omit for the backend default order. */
  sortByName?: SortDirection;
}

export interface CatalogRepository {
  listItems(query: CatalogQuery): Promise<Page<CatalogItem>>;
  listCategories(): Promise<CatalogCategory[]>;
}
