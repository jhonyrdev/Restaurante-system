export type ProductCategory =
  | "Main Course"
  | "Starters"
  | "Beverages"
  | "Desserts";

export type CategoryFilter = ProductCategory | "All";

export type Product = {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  enabled: boolean;
};
