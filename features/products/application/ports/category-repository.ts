import type { Page, PageRequest } from "@/shared/domain/page";
import type { Category, NewCategoryInput } from "../../domain/category";

export interface CategoryQuery extends PageRequest {
  search?: string;
}

export interface CategoryRepository {
  list(query: CategoryQuery): Promise<Page<Category>>;
  /** Unpaginated list for selects and filters. */
  listAll(): Promise<Category[]>;
  create(input: NewCategoryInput): Promise<Category>;
}
