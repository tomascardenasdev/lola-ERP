/**
 * Composition point for the products feature.
 * TODO(backend): swap these in-memory adapters for HTTP adapters (one line each).
 */
import type { CategoryRepository } from "../application/ports/category-repository";
import type { ProductRepository } from "../application/ports/product-repository";
import { InMemoryCategoryRepository } from "./in-memory-category-repository";
import { InMemoryProductRepository } from "./in-memory-product-repository";

export const categoryRepository: CategoryRepository = new InMemoryCategoryRepository();
export const productRepository: ProductRepository = new InMemoryProductRepository(categoryRepository);
