import type { InvoiceDraft } from "../../domain/invoice";

/**
 * Operations behind the POS "Resumen actual" panel.
 * TODO(backend): who computes subtotal/tax/total, and whether prices include
 * tax, is a backend decision. Every method returns the full draft so the UI
 * never computes money itself.
 */
export interface InvoiceRepository {
  getDraft(): Promise<InvoiceDraft>;
  /** Adds one unit of a catalog item to the draft. */
  addItem(itemId: string): Promise<InvoiceDraft>;
  /** F4 Confirmar. Resolves with the next (empty) draft. */
  confirm(): Promise<InvoiceDraft>;
  /** F12 Descartar. Resolves with an empty draft. */
  discard(): Promise<InvoiceDraft>;
}
