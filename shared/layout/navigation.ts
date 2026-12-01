export interface NavItem {
  label: string;
  href: string;
}

/** Sidebar entries, in display order. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Ventas", href: "/ventas" },
  { label: "Compras", href: "/compras" },
  { label: "Productos", href: "/productos" },
  { label: "Inventario", href: "/inventario" },
  { label: "Finanzas", href: "/finanzas" },
  { label: "Caja", href: "/caja" },
  { label: "Reportes", href: "/reportes" },
];
