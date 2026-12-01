import { PageHeader } from "@/shared/ui/molecules/PageHeader";
import { TileMenu, type TileMenuItem } from "@/shared/ui/molecules/TileMenu";

const PRODUCTS_MENU: TileMenuItem[] = [
  {
    href: "/productos/abm-productos",
    label: "ABM de productos",
    description: "Alta, baja o modificación de productos y servicios.",
  },
  { href: "/productos/abm-categorias", label: "ABM de categorías" },
];

export function ProductsHome() {
  return (
    <>
      <PageHeader title="Productos y servicios" />
      <div className="px-6 pt-6">
        <TileMenu items={PRODUCTS_MENU} />
      </div>
    </>
  );
}
