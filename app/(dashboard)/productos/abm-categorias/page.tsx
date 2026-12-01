import type { Metadata } from "next";
import { CategoriesAbmScreen } from "@/features/products/ui/CategoriesAbmScreen";

export const metadata: Metadata = { title: "ABM de categorias" };

export default function AbmCategoriasPage() {
  return <CategoriesAbmScreen />;
}
