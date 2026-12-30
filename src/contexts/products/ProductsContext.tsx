import { createContext } from "react";
import type { Product } from "../../types/product";

interface ProductsContextValue {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
}

export const ProductsContext = createContext<ProductsContextValue | undefined>(
  undefined,
);
