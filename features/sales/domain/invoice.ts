export interface InvoiceLine {
  id: string;
  /** Catalog item this line was created from, when known. */
  itemId?: string;
  quantity: number;
  description: string;
  /** Price shown at the right of the line. */
  price: number;
}

/** The invoice being built in the POS screen ("Resumen actual"). */
export interface InvoiceDraft {
  /** Shown in the title: "Factura {number}". */
  number: string;
  lines: InvoiceLine[];
  subtotal: number;
  /** Shown as "Impuestos ({taxRatePercent}%)". */
  taxRatePercent: number;
  tax: number;
  total: number;
}
