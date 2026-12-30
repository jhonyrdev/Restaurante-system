import { useMemo, useState } from "react";
import { IoSearch, IoAdd, IoTrash } from "react-icons/io5";
import { FaPencilAlt } from "react-icons/fa";
import type {
  CategoryFilter,
  Product,
  ProductCategory,
} from "../types/product";
import { PRODUCT_CATEGORIES } from "../Data/products";
import FormDynamic from "../components/commons/formDynamic";
import {
  PRODUCT_FORM_CONFIG,
  PRODUCT_EDIT_FORM_CONFIG,
} from "../constants/formsConfig";
import { useCurrency } from "../contexts/currency";
import { useProducts } from "../contexts/products";
import { Pagination } from "../components/commons";
import { usePagination } from "../hooks/usePagination";

const Products = () => {
  const { getCurrencySymbol } = useCurrency();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const categories = PRODUCT_CATEGORIES;

  const handleAddProduct = () => {
    setIsAddModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsEditModalOpen(true);
  };

  const handleSubmitProduct = (
    data: Record<string, string | number | boolean>,
  ) => {
    addProduct({
      name: data.name as string,
      category: data.category as ProductCategory,
      price: data.price as number,
      enabled: true,
    });
    setIsAddModalOpen(false);
  };

  const handleUpdateProduct = (
    data: Record<string, string | number | boolean>,
  ) => {
    if (!editingProduct) return;

    updateProduct(editingProduct.id, {
      name: data.name as string,
      category: data.category as ProductCategory,
      price: data.price as number,
      enabled:
        data.enabled !== undefined
          ? (data.enabled as boolean)
          : editingProduct.enabled,
    });
    setIsEditModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesQuery = product.name
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query, products]);

  const {
    currentPage,
    totalPages,
    paginatedItems: paginatedProducts,
    setCurrentPage,
    resetPage,
  } = usePagination({
    items: filteredProducts,
    itemsPerPage: 6,
  });

  const handleCategoryChange = (category: CategoryFilter) => {
    setActiveCategory(category);
    resetPage();
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    resetPage();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Products
          </h1>
          <p className="text-[var(--text-secondary)]">
            {filteredProducts.length} items
            {filteredProducts.length !== products.length && (
              <span> (filtered from {products.length})</span>
            )}
          </p>
        </div>
        <button
          onClick={handleAddProduct}
          className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors shadow-md"
        >
          <IoAdd className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <div className="relative">
        <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-secondary)]" />
        <input
          value={query}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder="Search products..."
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-primary)] outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full border text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-orange-600 text-white border-orange-600"
                  : "bg-transparent text-[var(--text-primary)] border-[var(--border-color)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {paginatedProducts.map((product) => (
          <div
            key={product.id}
            className={`bg-[var(--card-bg)] rounded-xl p-5 border border-[var(--border-color)] transition-opacity ${
              !product.enabled ? "opacity-40" : ""
            }`}
          >
            <div className="flex items-center justify-center sm:items-start sm:justify-between">
              <div>
                <h3 className="font-bold text-[var(--text-primary)]">
                  {product.name}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] text-center sm:text-start">
                  {product.category}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[var(--text-secondary)]">
                  {getCurrencySymbol()}
                </span>
                <span className="px-4 py-1 rounded-full border border-[var(--border-color)] font-semibold text-[var(--text-primary)]">
                  {product.price.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleEditProduct(product)}
                  className="text-[var(--text-primary)] hover:text-orange-600 transition-colors"
                >
                  <FaPencilAlt className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleDeleteProduct(product.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <IoTrash className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Modal para agregar producto */}
      <FormDynamic
        config={PRODUCT_FORM_CONFIG}
        onSubmit={handleSubmitProduct}
        onCancel={() => setIsAddModalOpen(false)}
        submitButtonText="Add Product"
        cancelButtonText="Cancel"
        isModal={true}
        isOpen={isAddModalOpen}
        modalTitle="Add Product"
        modalSize="md"
      />

      {/* Modal para editar producto */}
      {editingProduct && (
        <FormDynamic
          config={PRODUCT_EDIT_FORM_CONFIG}
          initialData={editingProduct}
          onSubmit={handleUpdateProduct}
          onCancel={() => {
            setIsEditModalOpen(false);
            setEditingProduct(null);
          }}
          submitButtonText="Update Product"
          cancelButtonText="Cancel"
          isModal={true}
          isOpen={isEditModalOpen}
          modalTitle="Edit Product"
          modalSize="md"
        />
      )}
    </div>
  );
};

export default Products;
