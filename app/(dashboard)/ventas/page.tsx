import type { Metadata } from "next";
import { SalesHome } from "@/features/sales/ui/SalesHome";

export const metadata: Metadata = { title: "Ventas" };

export default function VentasPage() {
  return <SalesHome />;
}
