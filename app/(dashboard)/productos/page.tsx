import type { Metadata } from "next";
import { ProductsHome } from "@/features/products/ui/ProductsHome";

export const metadata: Metadata = { title: "Productos y servicios" };

export default function ProductosPage() {
  return <ProductsHome />;
}
