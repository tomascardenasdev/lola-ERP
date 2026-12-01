import type { Metadata } from "next";
import { ProductsAbmScreen } from "@/features/products/ui/ProductsAbmScreen";

export const metadata: Metadata = { title: "ABM de productos y servicios" };

export default function AbmProductosPage() {
  return <ProductsAbmScreen />;
}
