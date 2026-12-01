import type { Category } from "./category";

/** Tabs "Productos" / "Servicios" and the Tipo column. */
export type ProductType = "product" | "service";

/** Estado column and the "Estado: Activo" switch. */
export type ProductStatus = "active" | "inactive";

export interface Product {
  id: string;
  /** Backend-generated ("CODIGO AUTO"). */
  code: string;
  name: string;
  type: ProductType;
  category: Category;
  price: number;
  status: ProductStatus;
}

/** Fields of the "Nuevo producto / servicio" form. The code is not sent: backend generates it. */
export interface NewProductInput {
  type: ProductType;
  name: string;
  categoryId: string;
  price: number;
  status: ProductStatus;
}

/** Counts shown next to the tab labels. */
export interface ProductTypeCounts {
  all: number;
  product: number;
  service: number;
}
