import type { Page } from "@/shared/domain/page";
import type { CatalogCategory, CatalogItem } from "../domain/catalog";
import type { CatalogQuery, CatalogRepository } from "../application/ports/catalog-repository";
import { CATALOG_CATEGORIES, CATALOG_ITEMS } from "./catalog-data";

// TODO(backend): replace with HTTP adapter
export class InMemoryCatalogRepository implements CatalogRepository {
  async listItems(query: CatalogQuery): Promise<Page<CatalogItem>> {
    const search = query.search?.trim().toLowerCase();
    let matches = CATALOG_ITEMS.filter(
      (item) =>
        (!query.categoryId || item.categoryId === query.categoryId) &&
        (!search ||
          item.name.toLowerCase().includes(search) ||
          item.code.toLowerCase().includes(search)),
    );
    if (query.sortByName) {
      const direction = query.sortByName === "asc" ? 1 : -1;
      matches = [...matches].sort((a, b) => a.name.localeCompare(b.name, "es") * direction);
    }
    const start = (query.page - 1) * query.pageSize;
    return { items: matches.slice(start, start + query.pageSize), total: matches.length };
  }

  async listCategories(): Promise<CatalogCategory[]> {
    return CATALOG_CATEGORIES;
  }
}
