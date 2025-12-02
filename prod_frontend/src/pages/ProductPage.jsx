import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../api";
import ProductTable from "../components/ProductTable";
import {
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
} from "../hooks";

export default function ProductPage() {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: async () => (await api.get("/products/")).data,
  });

  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toString().includes(search)
  );

  const openEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const product = {
      name: e.target.name.value,
      price: parseFloat(e.target.price.value),
      quantity: parseInt(e.target.quantity.value),
    };

    if (editingProduct) {
      updateProduct.mutate({ id: editingProduct.id, product });
    } else {
      createProduct.mutate(product);
    }

    setModalOpen(false);
    setEditingProduct(null);
    e.target.reset();
  };

  return (
    <div className="product-page">
      <h1 className="product-title">Product Management</h1>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Search by ID or Name..."
          value={search}
          className="search-input"
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="add-btn" onClick={() => setModalOpen(true)}>
          + Add Product
        </button>
      </div>

      <ProductTable
        products={filtered}
        onEdit={openEdit}
        onDelete={(id) => deleteProduct.mutate(id)}
      />

      {/* 🚀 SLIDE-IN SIDE PANEL */}
      {modalOpen && (
        <div className="side-panel">
          <form className="panel-form" onSubmit={handleSubmit}>
            <h2>{editingProduct ? "Edit Product" : "Add Product"}</h2>

            <input
              name="name"
              placeholder="Product Name"
              defaultValue={editingProduct?.name}
              className="input"
              required
            />

            <input
              name="price"
              placeholder="Price"
              type="number"
              step="0.01"
              defaultValue={editingProduct?.price}
              className="input"
              required
            />

            <input
              name="quantity"
              placeholder="Quantity"
              type="number"
              defaultValue={editingProduct?.quantity}
              className="input"
              required
            />

            <div className="panel-actions">
              <button
                type="button"
                className="btn cancel-btn"
                onClick={() => {
                  setModalOpen(false);
                  setEditingProduct(null);
                }}
              >
                Cancel
              </button>

              <button type="submit" className="btn save-btn">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

