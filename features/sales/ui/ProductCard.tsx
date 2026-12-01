import { Plus } from "lucide-react";
import { IconButton } from "@/shared/ui/atoms/IconButton";
import { formatMoney } from "@/shared/lib/format-money";
import type { CatalogItem } from "../domain/catalog";

export interface ProductCardProps {
  item: CatalogItem;
  onAdd: (item: CatalogItem) => void;
}

export function ProductCard({ item, onAdd }: ProductCardProps) {
  return (
    <article className="relative flex min-h-[8.75rem] flex-col justify-between rounded-xl border border-transparent bg-surface px-5 py-[1.375rem] transition-colors hover:border-accent focus-within:border-accent">
      <div className="flex flex-col gap-1">
        <p className="text-caption font-medium uppercase text-foreground">Codigo - {item.code}</p>
        <h3 className="mt-1 text-subtitle font-semibold text-foreground">{item.name}</h3>
        <p className="text-small text-muted">{item.description}</p>
      </div>
      <p className="text-heading font-bold text-foreground-strong">{formatMoney(item.price)}</p>
      <IconButton
        variant="accent"
        aria-label={`Agregar ${item.name}`}
        icon={<Plus className="size-5" />}
        onClick={() => onAdd(item)}
        className="absolute bottom-6 right-6"
      />
    </article>
  );
}
