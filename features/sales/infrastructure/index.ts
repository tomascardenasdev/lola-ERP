/**
 * Composition point for the sales feature.
 * TODO(backend): swap these in-memory adapters for HTTP adapters (one line each).
 */
import type { CashRegisterRepository } from "../application/ports/cash-register-repository";
import type { CatalogRepository } from "../application/ports/catalog-repository";
import type { InvoiceRepository } from "../application/ports/invoice-repository";
import { InMemoryCashRegisterRepository } from "./in-memory-cash-register-repository";
import { InMemoryCatalogRepository } from "./in-memory-catalog-repository";
import { InMemoryInvoiceRepository } from "./in-memory-invoice-repository";

export const catalogRepository: CatalogRepository = new InMemoryCatalogRepository();
export const invoiceRepository: InvoiceRepository = new InMemoryInvoiceRepository();
export const cashRegisterRepository: CashRegisterRepository = new InMemoryCashRegisterRepository();
