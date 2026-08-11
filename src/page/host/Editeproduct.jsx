import React, { useEffect, useState } from "react";
import styles from "./EditProduct.module.css";

const EditProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit State
  const [editId, setEditId] = useState(null);

  const [editForm, setEditForm] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    discountPrice: "",
    description: "",
  });

  // ===========================
  // Fetch Products
  // ===========================

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/products");

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ===========================
  // Start Edit
  // ===========================

  const handleEdit = (product) => {
    setEditId(product._id);

    setEditForm({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      discountPrice: product.discountPrice,
      description: product.description,
    });
  };

  // ===========================
  // Input Change
  // ===========================

  const handleChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  // ===========================
  // Save Product
  // ===========================

  const handleSave = async () => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/products/${editId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(editForm),
        },
      );

      const data = await response.json();

      console.log(data);

      alert("Product Updated Successfully");

      setEditId(null);

      fetchProducts();
    } catch (error) {
      console.log(error);

      alert("Update Failed");
    }
  };

  // ===========================
  // Delete Product
  // ===========================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      await fetch(`http://localhost:5001/api/products/${id}`, {
        method: "DELETE",
      });

      alert("Product Deleted Successfully");

      fetchProducts();
    } catch (error) {
      console.log(error);

      alert("Delete Failed");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Edit Products</h1>

      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <div className="row">
          {products.map((product) => (
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={product._id}>
              <div className={styles.card}>
                {/* Product Image */}
                <div className={styles.imageBox}>
                  <img
                    src={`http://localhost:5001/uploads/${product.image}`}
                    alt={product.name}
                    className={styles.image}
                  />
                </div>

                {/* =======================
            EDIT MODE
      ======================= */}

                {editId === product._id ? (
                  <div className={styles.cardBody}>
                    <label>Product Name</label>

                    <input
                      type="text"
                      name="name"
                      value={editForm.name}
                      onChange={handleChange}
                      className={styles.input}
                    />

                    <label>Brand</label>

                    <input
                      type="text"
                      name="brand"
                      value={editForm.brand}
                      onChange={handleChange}
                      className={styles.input}
                    />

                    <label>Category</label>

                    <input
                      type="text"
                      name="category"
                      value={editForm.category}
                      onChange={handleChange}
                      className={styles.input}
                    />

                    <label>Price</label>

                    <input
                      type="number"
                      name="price"
                      value={editForm.price}
                      onChange={handleChange}
                      className={styles.input}
                    />

                    <label>Discount Price</label>

                    <input
                      type="number"
                      name="discountPrice"
                      value={editForm.discountPrice}
                      onChange={handleChange}
                      className={styles.input}
                    />

                    <label>Description</label>

                    <textarea
                      rows="4"
                      name="description"
                      value={editForm.description}
                      onChange={handleChange}
                      className={styles.textarea}
                    />

                    <button className={styles.saveBtn} onClick={handleSave}>
                      Save Changes
                    </button>

                    <button
                      className={styles.cancelBtn}
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  /* =======================
              NORMAL CARD
        ======================= */

                  <div className={styles.cardBody}>
                    <h3>{product.name}</h3>

                    <p>
                      <strong>Brand:</strong> {product.brand}
                    </p>

                    <p>
                      <strong>Category:</strong> {product.category}
                    </p>

                    <p>
                      <strong>Price:</strong> ${product.price}
                    </p>

                    <p>
                      <strong>Discount:</strong>{" "}
                      {product.discountPrice
                        ? `$${product.discountPrice}`
                        : "No Discount"}
                    </p>

                    <p>{product.description}</p>

                    <div className={styles.buttonGroup}>
                      <button
                        className={styles.editBtn}
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>

                      <button
                        className={styles.deleteBtn}
                        onClick={() => handleDelete(product._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EditProduct;
