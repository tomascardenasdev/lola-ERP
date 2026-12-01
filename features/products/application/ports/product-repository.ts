import type { Page, PageRequest } from "@/shared/domain/page";
import type {
  NewProductInput,
  Product,
  ProductStatus,
  ProductType,
  ProductTypeCounts,
} from "../../domain/product";

export interface ProductQuery extends PageRequest {
  /** Active tab. Omit for "Todos". */
  type?: ProductType;
  /** "Buscar por nombre o codigo...". */
  search?: string;
  /** "Estado: ..." select. Omit for "Todos". */
  status?: ProductStatus;
  /** "Todas las categorias" select. Omit for all. */
  categoryId?: string;
}

export interface ProductRepository {
  list(query: ProductQuery): Promise<Page<Product>>;
  /** TODO(backend): do the tab counts respect the other filters? */
  countByType(): Promise<ProductTypeCounts>;
  /** Code displayed (read-only) in the create form. TODO(backend): can it be previewed? */
  previewNextCode(): Promise<string>;
  create(input: NewProductInput): Promise<Product>;
}
