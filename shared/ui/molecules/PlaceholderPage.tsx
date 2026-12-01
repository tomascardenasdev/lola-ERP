import { Hourglass } from "lucide-react";
import { PageHeader } from "./PageHeader";

export interface PlaceholderPageProps {
  title: string;
  /** Optional override for the empty-state message. */
  description?: string;
}

/** Section without a designed screen yet: header plus a "coming soon" notice. */
export function PlaceholderPage({
  title,
  description = "Estamos trabajando en esta sección. Muy pronto vas a poder usarla desde acá.",
}: PlaceholderPageProps) {
  return (
    <>
      <PageHeader title={title} />
      <div className="px-6 pt-6 pb-6">
        <div
          role="status"
          className="flex min-h-80 flex-col items-center justify-center gap-6 px-6 py-12 text-center"
        >
          <span
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full bg-surface-elevated text-ring"
          >
            <Hourglass className="size-6" strokeWidth={1.75} />
          </span>
          <div className="flex max-w-md flex-col gap-2.5">
            <h2 className="text-subtitle font-semibold text-foreground-strong">
              Todavía no disponible
            </h2>
            <p className="text-body text-muted">{description}</p>
          </div>
          <span className="rounded-full border border-border px-3 py-1 text-caption font-medium text-muted-subtle">
            Próximamente
          </span>
        </div>
      </div>
    </>
  );
}
