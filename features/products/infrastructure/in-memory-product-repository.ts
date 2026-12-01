import type { Page } from "@/shared/domain/page";
import type { NewProductInput, Product, ProductTypeCounts } from "../domain/product";
import type { ProductQuery, ProductRepository } from "../application/ports/product-repository";
import type { CategoryRepository } from "../application/ports/category-repository";
import { SAMPLE_CATEGORIES } from "./in-memory-category-repository";

const category = (id: string) => {
  const found = SAMPLE_CATEGORIES.find((candidate) => candidate.id === id);
  if (!found) throw new Error(`Unknown sample category: ${id}`);
  return found;
};

// TODO(backend): sample rows copied from the "ABM de productos" screen
// (including its repeated code 0000125 and the product-typed "NIÑO" row).
const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "p-1",
    code: "0000125",
    name: "SHAMPOO TRESEMME LACIO Y SEDOSO x 125ml",
    type: "product",
    category: category("shampoo"),
    price: 3900,
    status: "active",
  },
  {
    id: "p-2",
    code: "0000016",
    name: "ACONDICIONADOR PANTENE ANTI CAIDA x 325ml",
    type: "product",
    category: category("acondicionador"),
    price: 3900,
    status: "active",
  },
  {
    id: "p-3",
    code: "0000001",
    name: "CORTE DE CABELLO MUJER",
    type: "service",
    category: category("corte-de-cabello"),
    price: 15000,
    status: "active",
  },
  {
    id: "p-4",
    code: "0000022",
    name: "TINTURA L´OREAL EXCELLENCE ANTI CAIDA x 325ml",
    type: "product",
    category: category("coloracion"),
    price: 8950,
    status: "active",
  },
  {
    id: "p-5",
    code: "0000125",
    name: "CORTE DE CABELLO NIÑO",
    type: "product",
    category: category("shampoo"),
    price: 3900,
    status: "active",
  },
];

const NEXT_CODE_START = 126;

function formatCode(sequence: number): string {
  return String(sequence).padStart(7, "0");
}

// TODO(backend): replace with HTTP adapter
export class InMemoryProductRepository implements ProductRepository {
  private products: Product[] = [...SAMPLE_PRODUCTS];
  private nextSequence = NEXT_CODE_START;

  constructor(private readonly categories: CategoryRepository) {}

  async list(query: ProductQuery): Promise<Page<Product>> {
    const search = query.search?.trim().toLowerCase();
    const matches = this.products.filter(
      (product) =>
        (!query.type || product.type === query.type) &&
        (!query.status || product.status === query.status) &&
        (!query.categoryId || product.category.id === query.categoryId) &&
        (!search ||
          product.name.toLowerCase().includes(search) ||
          product.code.toLowerCase().includes(search)),
    );
    const start = (query.page - 1) * query.pageSize;
    return { items: matches.slice(start, start + query.pageSize), total: matches.length };
  }

  async countByType(): Promise<ProductTypeCounts> {
    return {
      all: this.products.length,
      product: this.products.filter((product) => product.type === "product").length,
      service: this.products.filter((product) => product.type === "service").length,
    };
  }

  async previewNextCode(): Promise<string> {
    return formatCode(this.nextSequence);
  }

  async create(input: NewProductInput): Promise<Product> {
    const category = (await this.categories.listAll()).find(
      (candidate) => candidate.id === input.categoryId,
    );
    if (!category) throw new Error(`Unknown category: ${input.categoryId}`);
    const product: Product = {
      id: `p-${this.products.length + 1}`,
      code: formatCode(this.nextSequence++),
      name: input.name.trim(),
      type: input.type,
      category,
      price: input.price,
      status: input.status,
    };
    this.products = [...this.products, product];
    return product;
  }
}
