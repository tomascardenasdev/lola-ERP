"use client";

import { useCallback, useId, useState } from "react";
import { Plus, RotateCcw } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { Card } from "@/shared/ui/atoms/Card";
import { IconButton } from "@/shared/ui/atoms/IconButton";
import { Select } from "@/shared/ui/atoms/Select";
import { PageHeader } from "@/shared/ui/molecules/PageHeader";
import { SearchInput } from "@/shared/ui/molecules/SearchInput";
import { Tabs } from "@/shared/ui/molecules/Tabs";
import { useAsyncData } from "@/shared/lib/use-async-data";
import { categoryRepository, productRepository } from "../infrastructure";
import type { NewProductInput, ProductStatus, ProductType } from "../domain/product";
import { ProductFormModal } from "./ProductFormModal";
import { ProductsTable } from "./ProductsTable";

const PAGE_SIZE = 10;
const ALL = "all";

type TypeFilter = typeof ALL | ProductType;
type StatusFilter = typeof ALL | ProductStatus;

const STATUS_OPTIONS = [
  { value: ALL, label: "Estado: Todos" },
  { value: "active", label: "Estado: Activo" },
  // "Inactivo" is inferred from the "Estado: Activo" switch; the design only shows "Todos".
  { value: "inactive", label: "Estado: Inactivo" },
];

/** Container for "ABM de productos y servicios": owns filters, pagination and the create modal. */
export function ProductsAbmScreen() {
  const panelId = useId();
  const [type, setType] = useState<TypeFilter>(ALL);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>(ALL);
  const [categoryId, setCategoryId] = useState(ALL);
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: counts, reload: reloadCounts } = useAsyncData(
    useCallback(() => productRepository.countByType(), []),
  );
  const { data: categories } = useAsyncData(useCallback(() => categoryRepository.listAll(), []));
  const { data: nextCode, reload: reloadNextCode } = useAsyncData(
    useCallback(() => productRepository.previewNextCode(), []),
  );
  const { data: productsPage, reload: reloadProducts } = useAsyncData(
    useCallback(
      () =>
        productRepository.list({
          type: type === ALL ? undefined : type,
          search,
          status: status === ALL ? undefined : status,
          categoryId: categoryId === ALL ? undefined : categoryId,
          page,
          pageSize: PAGE_SIZE,
        }),
      [type, search, status, categoryId, page],
    ),
  );

  const products = productsPage?.items ?? [];
  const total = productsPage?.total ?? 0;
  const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

  function resetFilters() {
    setType(ALL);
    setSearch("");
    setStatus(ALL);
    setCategoryId(ALL);
    setPage(1);
  }

  async function createProduct(input: NewProductInput) {
    await productRepository.create(input);
    setIsModalOpen(false);
    reloadProducts();
    reloadCounts();
    reloadNextCode();
  }

  return (
    <>
      <PageHeader
        title="ABM de productos y servicios"
        breadcrumb={[
          { label: "Productos", href: "/productos" },
          { label: "ABM de productos y servicios" },
        ]}
      />

      <div className="flex flex-col gap-[1.375rem] px-6 pb-6 pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <Tabs
            aria-label="Tipo"
            panelId={panelId}
            value={type}
            onValueChange={(value) => {
              setType(value);
              setPage(1);
            }}
            items={[
              { value: ALL, label: "Todos", count: counts?.all },
              { value: "product", label: "Productos", count: counts?.product },
              { value: "service", label: "Servicios", count: counts?.service },
            ]}
          />
          <Button
            className="w-full sm:w-auto"
            leftIcon={<Plus className="size-[0.9375rem]" />}
            onClick={() => setIsModalOpen(true)}
          >
            Nuevo producto
          </Button>
        </div>

        <Card className="flex flex-wrap items-center justify-between gap-4 p-[1.125rem]">
          <div className="w-full md:max-w-[22.1875rem]">
            <SearchInput
              tone="raised"
              aria-label="Buscar por nombre o código"
              placeholder="Buscar por nombre o código..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              shellClassName="h-12"
            />
          </div>
          <div className="flex w-full flex-wrap items-center gap-2.5 md:w-auto md:flex-nowrap">
            <Select
              tone="control"
              aria-label="Estado"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as StatusFilter);
                setPage(1);
              }}
              options={STATUS_OPTIONS}
              shellClassName="h-12 w-full md:w-[9.5rem]"
            />
            <Select
              tone="control"
              aria-label="Categoría"
              value={categoryId}
              onChange={(event) => {
                setCategoryId(event.target.value);
                setPage(1);
              }}
              options={[
                { value: ALL, label: "Todas las categorías" },
                ...(categories ?? []).map((category) => ({
                  value: category.id,
                  label: category.name,
                })),
              ]}
              shellClassName="h-12 min-w-0 flex-1 md:w-[12rem] md:flex-none"
            />
            <IconButton
              variant="control"
              aria-label="Restablecer filtros"
              icon={<RotateCcw className="size-[1.125rem]" />}
              onClick={resetFilters}
              className="h-12 w-[2.6875rem]"
            />
          </div>
        </Card>

        <div id={panelId} role="tabpanel" aria-label="Listado">
          <ProductsTable
            products={products}
            total={total}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>

      <ProductFormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={createProduct}
        categories={categories ?? []}
        code={nextCode}
      />
    </>
  );
}
