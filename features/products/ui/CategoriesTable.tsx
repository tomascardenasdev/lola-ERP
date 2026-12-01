import { MoreHorizontal } from "lucide-react";
import { IconButton } from "@/shared/ui/atoms/IconButton";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableFrame,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/shared/ui/molecules/Table";
import { Pagination } from "@/shared/ui/molecules/Pagination";
import type { Category } from "../domain/category";

export interface CategoriesTableProps {
  categories: Category[];
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const firstCell = "pl-[1.875rem]";
const lastCell = "pr-[1.875rem]";

export function CategoriesTable({
  categories,
  total,
  page,
  totalPages,
  onPageChange,
}: CategoriesTableProps) {
  return (
    <TableFrame
      footer={
        <TableFooter
          summary={`Mostrando ${categories.length} de ${total} resultados`}
          pagination={<Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />}
        />
      }
    >
      <Table className="min-w-[20rem]">
        <colgroup>
          <col />
          <col className="w-[8%]" />
        </colgroup>
        <TableHead>
          <tr>
            <TableHeaderCell className={firstCell}>Nombre</TableHeaderCell>
            <TableHeaderCell align="right" className={lastCell}>
              Acciones
            </TableHeaderCell>
          </tr>
        </TableHead>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell className={firstCell}>{category.name}</TableCell>
              <TableCell align="right" className={lastCell}>
                {/* TODO(backend): row actions (edit/delete) are not defined in the design. */}
                <IconButton
                  aria-label={`Acciones de ${category.name}`}
                  icon={<MoreHorizontal className="size-[1.125rem]" />}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableFrame>
  );
}
