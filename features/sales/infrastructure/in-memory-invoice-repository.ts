import type { InvoiceDraft } from "../domain/invoice";
import type { InvoiceRepository } from "../application/ports/invoice-repository";
import { CATALOG_ITEMS } from "./catalog-data";

const TAX_RATE_PERCENT = 21;

// Initial draft copied from the design. Its totals do not match its lines;
// they are shown as designed until the first mutation recomputes them.
const SEED_DRAFT: InvoiceDraft = {
  number: "0001-00000125",
  lines: [
    {
      id: "line-1",
      itemId: "acondicionador-pantene",
      quantity: 2,
      description: "ACONDICIONADOR PANTENE ANTI CAIDA X 325ML",
      price: 3900,
    },
    {
      id: "line-2",
      itemId: "tintura-loreal",
      quantity: 1,
      description: "TINTURA L´OREAL EXCELLENCE ANTI CAIDA X 325ml",
      price: 8950,
    },
    { id: "line-3", itemId: "corte-mujer", quantity: 1, description: "CORTE DE CABELLO MUJER", price: 15000 },
    { id: "line-4", itemId: "corte-ninos", quantity: 1, description: "CORTE DE CABELLO NIÑOS", price: 7000 },
  ],
  subtotal: 27531.5,
  taxRatePercent: TAX_RATE_PERCENT,
  tax: 7318.5,
  total: 34850,
};

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

// Mock-only rule: prices include tax. TODO(backend): the backend owns this.
function withTotals(draft: InvoiceDraft): InvoiceDraft {
  const total = round2(draft.lines.reduce((sum, line) => sum + line.price * line.quantity, 0));
  const subtotal = round2(total / (1 + draft.taxRatePercent / 100));
  return { ...draft, total, subtotal, tax: round2(total - subtotal) };
}

function nextNumber(number: string): string {
  const [point, sequence] = number.split("-");
  return `${point}-${String(Number(sequence) + 1).padStart(sequence.length, "0")}`;
}

// TODO(backend): replace with HTTP adapter
export class InMemoryInvoiceRepository implements InvoiceRepository {
  private draft: InvoiceDraft = structuredClone(SEED_DRAFT);

  async getDraft(): Promise<InvoiceDraft> {
    return structuredClone(this.draft);
  }

  async addItem(itemId: string): Promise<InvoiceDraft> {
    const item = CATALOG_ITEMS.find((candidate) => candidate.id === itemId);
    if (!item) throw new Error(`Unknown catalog item: ${itemId}`);
    const existing = this.draft.lines.find((line) => line.itemId === itemId);
    const lines = existing
      ? this.draft.lines.map((line) =>
          line === existing ? { ...line, quantity: line.quantity + 1 } : line,
        )
      : [
          ...this.draft.lines,
          {
            id: `line-${this.draft.lines.length + 1}-${itemId}`,
            itemId,
            quantity: 1,
            description: item.name.toUpperCase(),
            price: item.price,
          },
        ];
    this.draft = withTotals({ ...this.draft, lines });
    return structuredClone(this.draft);
  }

  async confirm(): Promise<InvoiceDraft> {
    this.draft = withTotals({ ...this.draft, number: nextNumber(this.draft.number), lines: [] });
    return structuredClone(this.draft);
  }

  async discard(): Promise<InvoiceDraft> {
    this.draft = withTotals({ ...this.draft, lines: [] });
    return structuredClone(this.draft);
  }
}
