import type { Page } from "@/shared/domain/page";
import type { Category, NewCategoryInput } from "../domain/category";
import type { CategoryQuery, CategoryRepository } from "../application/ports/category-repository";

// TODO(backend): sample data copied from the "ABM de categorias" screen.
export const SAMPLE_CATEGORIES: Category[] = [
  { id: "shampoo", name: "SHAMPOO" },
  { id: "acondicionador", name: "ACONDICIONADOR" },
  { id: "corte-de-cabello", name: "CORTE DE CABELLO" },
  { id: "coloracion", name: "COLORACIÓN" },
];

// TODO(backend): replace with HTTP adapter
export class InMemoryCategoryRepository implements CategoryRepository {
  private categories: Category[] = [...SAMPLE_CATEGORIES];

  async list(query: CategoryQuery): Promise<Page<Category>> {
    const search = query.search?.trim().toLowerCase();
    const matches = this.categories.filter(
      (category) => !search || category.name.toLowerCase().includes(search),
    );
    const start = (query.page - 1) * query.pageSize;
    return { items: matches.slice(start, start + query.pageSize), total: matches.length };
  }

  async listAll(): Promise<Category[]> {
    return [...this.categories];
  }

  async create(input: NewCategoryInput): Promise<Category> {
    const category: Category = {
      id: `category-${this.categories.length + 1}`,
      name: input.name.trim().toUpperCase(),
    };
    this.categories = [...this.categories, category];
    return category;
  }
}
