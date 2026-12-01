"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight } from "lucide-react";
import { Kbd } from "@/shared/ui/atoms/Kbd";
import { IconButton } from "@/shared/ui/atoms/IconButton";
import { StatusPill } from "@/shared/ui/atoms/StatusPill";
import { ChipGroup } from "@/shared/ui/molecules/ChipGroup";
import { HintLine } from "@/shared/ui/molecules/HintLine";
import { PageHeader } from "@/shared/ui/molecules/PageHeader";
import { SearchInput } from "@/shared/ui/molecules/SearchInput";
import { useAsyncData } from "@/shared/lib/use-async-data";
import {
  cashRegisterRepository,
  catalogRepository,
  invoiceRepository,
} from "../infrastructure";
import type { CatalogItem, SortDirection } from "../domain/catalog";
import type { InvoiceDraft } from "../domain/invoice";
import { InvoiceSummary } from "./InvoiceSummary";
import { ProductCard } from "./ProductCard";
import { ShortcutBar } from "./ShortcutBar";

const PAGE_SIZE = 4;
const ALL_CATEGORIES = "all";
const CONFIRM_SHORTCUT_INDEX = 1;

/** Container for the "Nueva Factura" POS screen: owns state and talks to the ports. */
export function NewInvoiceScreen() {
  const categoryLabelId = useId();
  const confirmHintId = useId();
  const searchRef = useRef<HTMLInputElement>(null);

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState(ALL_CATEGORIES);
  const [sort, setSort] = useState<SortDirection | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [activeShortcut, setActiveShortcut] = useState(CONFIRM_SHORTCUT_INDEX);
  const [mutatedDraft, setMutatedDraft] = useState<InvoiceDraft>();

  const { data: cashRegister } = useAsyncData(
    useCallback(() => cashRegisterRepository.getStatus(), []),
  );
  const { data: categories } = useAsyncData(
    useCallback(() => catalogRepository.listCategories(), []),
  );
  const { data: loadedDraft } = useAsyncData(useCallback(() => invoiceRepository.getDraft(), []));
  const { data: catalogPage } = useAsyncData(
    useCallback(
      () =>
        catalogRepository.listItems({
          search,
          categoryId: categoryId === ALL_CATEGORIES ? undefined : categoryId,
          sortByName: sort,
          page,
          pageSize: PAGE_SIZE,
        }),
      [search, categoryId, sort, page],
    ),
  );

  const draft = mutatedDraft ?? loadedDraft;
  const canConfirm = Boolean(draft && draft.lines.length > 0);
  const items = catalogPage?.items ?? [];
  const total = catalogPage?.total ?? 0;
  const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

  function addItem(item: CatalogItem) {
    invoiceRepository.addItem(item.id).then(setMutatedDraft);
  }

  function confirm() {
    if (!canConfirm) return;
    invoiceRepository.confirm().then(setMutatedDraft);
  }

  function discard() {
    invoiceRepository.discard().then(setMutatedDraft);
  }

  function focusSearch() {
    searchRef.current?.focus();
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const actions: Record<string, () => void> = {
        F2: focusSearch,
        F4: confirm,
        F12: discard,
      };
      const action = actions[event.key];
      if (!action) return;
      event.preventDefault();
      action();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const categoryOptions = [
    { value: ALL_CATEGORIES, label: "Todos" },
    ...(categories ?? []).map((category) => ({ value: category.id, label: category.name })),
  ];

  return (
    <>
      <PageHeader
        title={`Factura ${draft?.number ?? ""}`.trim()}
        breadcrumb={[{ label: "Ventas", href: "/ventas" }, { label: "Nueva Factura" }]}
        actions={cashRegister?.isOpen ? <StatusPill>Caja Abierta</StatusPill> : null}
      />

      <div className="flex flex-col gap-10 px-6 pb-6 pt-6 xl:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <SearchInput
            ref={searchRef}
            aria-label="Buscar productos y servicios"
            placeholder="Shampoo, acondicionador, crema de peinar..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            endAdornment={<Kbd>F2</Kbd>}
            shellClassName="h-[3.25rem]"
          />

          <div className="flex flex-col gap-2.5">
            <p id={categoryLabelId} className="text-small font-semibold uppercase text-muted">
              Explorar categorias
            </p>
            <ChipGroup
              aria-labelledby={categoryLabelId}
              options={categoryOptions}
              value={categoryId}
              onValueChange={(value) => {
                setCategoryId(value);
                setPage(1);
              }}
            />
          </div>

          <div className="flex items-center justify-between border-b border-border pb-[1.1875rem] text-body text-muted">
            <p aria-live="polite">{total} resultados</p>
            <button
              type="button"
              onClick={() => {
                setSort((current) => (current === "asc" ? "desc" : "asc"));
                setPage(1);
              }}
              className="inline-flex items-center gap-2 hover:text-foreground-strong"
            >
              Orden: nombre
              {sort === "desc" ? (
                <ArrowDown aria-hidden="true" className="size-4" />
              ) : (
                <ArrowUp aria-hidden="true" className="size-4" />
              )}
            </button>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.id}>
                <ProductCard item={item} onAdd={addItem} />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 text-body text-muted">
            <div aria-hidden="true" className="h-px flex-1 bg-border" />
            <p>
              {items.length} de {total} resultados
            </p>
            <div className="flex">
              <IconButton
                aria-label="Página anterior"
                icon={<ChevronLeft className="size-5" />}
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
              />
              <IconButton
                aria-label="Página siguiente"
                icon={<ChevronRight className="size-5" />}
                disabled={page >= totalPages}
                onClick={() => setPage((current) => current + 1)}
              />
            </div>
          </div>

          <ShortcutBar
            activeIndex={activeShortcut}
            onActiveIndexChange={setActiveShortcut}
            describedById={confirmHintId}
            items={[
              { key: "F2", label: "Buscar", onActivate: focusSearch },
              { key: "F4", label: "Confirmar", onActivate: confirm, disabled: !canConfirm },
              { key: "F12", label: "Descartar", onActivate: discard },
            ]}
          />
          {activeShortcut === CONFIRM_SHORTCUT_INDEX ? (
            <div className="flex justify-center text-center">
              <HintLine id={confirmHintId}>
                Confirmar la compra y proceder con una factura nueva.
              </HintLine>
            </div>
          ) : null}
        </div>

        <aside className="w-full shrink-0 xl:w-summary">
          <InvoiceSummary draft={draft} onConfirm={confirm} />
        </aside>
      </div>
    </>
  );
}
