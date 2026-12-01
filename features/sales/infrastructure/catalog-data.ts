import type { CatalogCategory, CatalogItem } from "../domain/catalog";

// TODO(backend): sample data copied from the design; remove with the mock adapters.
export const CATALOG_CATEGORIES: CatalogCategory[] = [
  { id: "shampoo", name: "Shampoo" },
  { id: "acondicionador", name: "Acondicionador" },
  { id: "tratamientos", name: "Tratamientos" },
  { id: "servicios", name: "Servicios" },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "shampoo-tresemme",
    code: "000014",
    name: "Shampoo Tresemmé",
    description: "Anti caída · 325 ml",
    price: 3900,
    categoryId: "shampoo",
  },
  {
    id: "acondicionador-pantene",
    code: "000016",
    name: "Acondicionador Pantene",
    description: "Anti caída · 325 ml",
    price: 3900,
    categoryId: "acondicionador",
  },
  {
    id: "corte-mujer",
    code: "000001",
    name: "Corte de cabello mujer",
    description: "Anti caída · 325 ml",
    price: 15000,
    categoryId: "servicios",
  },
  {
    id: "tintura-loreal",
    code: "000022",
    name: "Tintura L´Oreal Excellence",
    description: "Anti caída · 325 ml",
    price: 8950,
    categoryId: "tratamientos",
  },
  {
    id: "corte-ninos",
    code: "000125",
    name: "Corte de cabello niños",
    description: "Anti caída · 325 ml",
    price: 7000,
    categoryId: "servicios",
  },
];
