import { useState, type ReactNode } from "react";
import { ProductsContext } from "./ProductsContext";
import type { Product } from "../../types/product";
import { PRODUCTS } from "../../Data/products";

interface ProductsProviderProps {
  children: ReactNode;
}

export const ProductsProvider = ({ children }: ProductsProviderProps) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const addProduct = (productData: Omit<Product, "id">) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now(),
    };

    setProducts((prev) => {
      const updated = [...prev, newProduct];
      localStorage.setItem("products", JSON.stringify(updated));
      return updated;
    });
  };

  const updateProduct = (id: number, productData: Partial<Product>) => {
    setProducts((prev) => {
      const updated = prev.map((product) =>
        product.id === id ? { ...product, ...productData } : product,
      );
      localStorage.setItem("products", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => {
      const updated = prev.filter((product) => product.id !== id);
      localStorage.setItem("products", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <ProductsContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductsContext.Provider>
  );
};
