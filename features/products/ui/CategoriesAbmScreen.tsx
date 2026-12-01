"use client";

import { useCallback, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { Card } from "@/shared/ui/atoms/Card";
import { PageHeader } from "@/shared/ui/molecules/PageHeader";
import { SearchInput } from "@/shared/ui/molecules/SearchInput";
import { useAsyncData } from "@/shared/lib/use-async-data";
import { categoryRepository } from "../infrastructure";
import type { NewCategoryInput } from "../domain/category";
import { CategoriesTable } from "./CategoriesTable";
import { CategoryFormModal } from "./CategoryFormModal";

const PAGE_SIZE = 10;

/** Container for "ABM de categorias": owns search, pagination and the create modal. */
export function CategoriesAbmScreen() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: categoriesPage, reload } = useAsyncData(
    useCallback(
      () => categoryRepository.list({ search, page, pageSize: PAGE_SIZE }),
      [search, page],
    ),
  );

  const categories = categoriesPage?.items ?? [];
  const total = categoriesPage?.total ?? 0;
  const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

  async function createCategory(input: NewCategoryInput) {
    await categoryRepository.create(input);
    setIsModalOpen(false);
    reload();
  }

  return (
    <>
      <PageHeader
        title="ABM de categorias"
        breadcrumb={[
          { label: "Productos", href: "/productos" },
          { label: "ABM de categorías" },
        ]}
      />

      <div className="flex flex-col gap-[2.125rem] px-6 pb-6 pt-6">
        <Card className="flex flex-col gap-4 p-[1.125rem] sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-[24.625rem]">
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
          <Button
            className="w-full sm:w-auto"
            leftIcon={<Plus className="size-[0.9375rem]" />}
            onClick={() => setIsModalOpen(true)}
          >
            Nueva categoria
          </Button>
        </Card>

        <CategoriesTable
          categories={categories}
          total={total}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>

      <CategoryFormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={createCategory}
      />
    </>
  );
}
