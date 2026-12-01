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
import { formatMoney } from "@/shared/lib/format-money";
import type { Product } from "../domain/product";

const TYPE_LABEL: Record<Product["type"], string> = {
  product: "PRODUCTO",
  service: "SERVICIO",
};

// "INACTIVO" is inferred from the "Estado: Activo" switch; the design only shows ACTIVO.
const STATUS_LABEL: Record<Product["status"], string> = {
  active: "ACTIVO",
  inactive: "INACTIVO",
};

export interface ProductsTableProps {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const firstCell = "pl-[1.875rem]";
const lastCell = "pr-[1.875rem]";

export function ProductsTable({
  products,
  total,
  page,
  totalPages,
  onPageChange,
}: ProductsTableProps) {
  return (
    <TableFrame
      footer={
        <TableFooter
          summary={`Mostrando ${products.length} de ${total} resultados`}
          pagination={<Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />}
        />
      }
    >
      <Table className="min-w-[56rem]">
        <colgroup>
          <col className="w-[12%]" />
          <col className="w-[33.5%]" />
          <col className="w-[10%]" />
          <col className="w-[14%]" />
          <col className="w-[12.5%]" />
          <col className="w-[10%]" />
          <col className="w-[8%]" />
        </colgroup>
        <TableHead>
          <tr>
            <TableHeaderCell className={firstCell}>Código</TableHeaderCell>
            <TableHeaderCell>Nombre</TableHeaderCell>
            <TableHeaderCell>Tipo</TableHeaderCell>
            <TableHeaderCell>Categoría</TableHeaderCell>
            <TableHeaderCell align="right">Precio</TableHeaderCell>
            <TableHeaderCell align="center">Estado</TableHeaderCell>
            <TableHeaderCell align="right" className={lastCell}>
              Acciones
            </TableHeaderCell>
          </tr>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell className={firstCell}>{product.code}</TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>{TYPE_LABEL[product.type]}</TableCell>
              <TableCell>{product.category.name}</TableCell>
              <TableCell align="right">{formatMoney(product.price, 2)}</TableCell>
              <TableCell align="center">{STATUS_LABEL[product.status]}</TableCell>
              <TableCell align="right" className={lastCell}>
                {/* TODO(backend): row actions (edit/delete) are not defined in the design. */}
                <IconButton
                  aria-label={`Acciones de ${product.name}`}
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
