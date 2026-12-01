import type { Metadata } from "next";
import { NewInvoiceScreen } from "@/features/sales/ui/NewInvoiceScreen";

export const metadata: Metadata = { title: "Nueva Factura" };

export default function NuevaFacturaPage() {
  return <NewInvoiceScreen />;
}
