import type { Product, ProductCategory } from "../types/product";

export const PRODUCT_CATEGORIES: (ProductCategory | "All")[] = [
  "All",
  "Main Course",
  "Starters",
  "Beverages",
  "Desserts",
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Grilled Chicken",
    category: "Main Course",
    price: 15.99,
    enabled: true,
  },
  {
    id: 2,
    name: "Caesar Salad",
    category: "Starters",
    price: 9.99,
    enabled: true,
  },
  {
    id: 3,
    name: "Pasta Carbonara",
    category: "Main Course",
    price: 13.99,
    enabled: true,
  },
  {
    id: 4,
    name: "House Wine",
    category: "Beverages",
    price: 6.99,
    enabled: true,
  },
  {
    id: 5,
    name: "Tiramisu",
    category: "Desserts",
    price: 7.99,
    enabled: true,
  },
  {
    id: 6,
    name: "Espresso",
    category: "Beverages",
    price: 2.99,
    enabled: true,
  },
];
