import { Check } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { formatMoney } from "@/shared/lib/format-money";
import type { InvoiceDraft } from "../domain/invoice";

export interface InvoiceSummaryProps {
  draft: InvoiceDraft | undefined;
  onConfirm: () => void;
}

export function InvoiceSummary({ draft, onConfirm }: InvoiceSummaryProps) {
  return (
    <section
      aria-labelledby="invoice-summary-title"
      className="flex flex-col xl:min-h-200 rounded-2xl bg-surface px-7 py-[1.5625rem]"
    >
      <h2 id="invoice-summary-title" className="text-heading font-semibold text-foreground">
        Resumen actual
      </h2>

      <ul className="mt-8 flex flex-1 flex-col xl:min-h-[24.75rem] gap-[0.9375rem]">
        {draft?.lines.map((line) => (
          <li key={line.id} className="flex items-center gap-[1.8125rem]">
            <span className="w-2.5 shrink-0 text-small font-semibold text-foreground">
              {line.quantity}
            </span>
            <span className="min-w-0 flex-1 text-small font-semibold leading-6 text-foreground">
              {line.description}
            </span>
            <span className="shrink-0 text-small font-semibold text-foreground">
              {formatMoney(line.price)}
            </span>
          </li>
        ))}
      </ul>

      {draft ? (
        <>
          <dl className="mt-3 flex flex-col gap-2 border-t border-border pt-4 text-nav">
            <div className="flex justify-between text-muted">
              <dt>Subtotal</dt>
              <dd className="font-semibold text-foreground">{formatMoney(draft.subtotal, 2)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>Impuestos ({draft.taxRatePercent}%)</dt>
              <dd className="font-semibold text-foreground">{formatMoney(draft.tax, 2)}</dd>
            </div>
          </dl>
          <div className="mt-4 flex items-baseline justify-between border-t border-border pt-[1.0625rem] text-heading font-bold text-foreground">
            <span>Total</span>
            <span>{formatMoney(draft.total, 2)}</span>
          </div>
        </>
      ) : null}

      <Button
        size="xl"
        fullWidth
        onClick={onConfirm}
        disabled={!draft || draft.lines.length === 0}
        leftIcon={<Check className="size-5" />}
        className="mt-10"
      >
        Confirmar
      </Button>
    </section>
  );
}
