export interface Category {
  id: string;
  /** Shown in the ABM de categorias table and in selects. */
  name: string;
}

export interface NewCategoryInput {
  name: string;
}
