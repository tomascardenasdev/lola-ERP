import { PageHeader } from "@/shared/ui/molecules/PageHeader";
import { TileMenu, type TileMenuItem } from "@/shared/ui/molecules/TileMenu";

const SALES_MENU: TileMenuItem[] = [
  {
    href: "/ventas/nueva-factura",
    label: "Nueva Factura",
    description: "Crear una nueva factura para cobrar a tus clientes",
  },
  { href: "/ventas/nota-de-credito", label: "Nota de crédito", disabled: true },
  { href: "/ventas/historial-de-ventas", label: "Historial de ventas", disabled: true },
  { href: "/ventas/presupuesto", label: "Presupuesto", disabled: true },
];

export function SalesHome() {
  return (
    <>
      <PageHeader title="Ventas" />
      <div className="px-6 pt-6">
        <TileMenu items={SALES_MENU} />
      </div>
    </>
  );
}
