import React, { useState } from "react";
import styles from "./AddProduct.module.css";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    discountPrice: "",
    stock: "",
    status: "In Stock",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    setProduct((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    const user = JSON.parse(localStorage.getItem("user"));

    formData.append("hostId", user._id);
    formData.append("name", product.name);
    formData.append("category", product.category);
    formData.append("brand", product.brand);
    formData.append("price", product.price);
    formData.append("discountPrice", product.discountPrice);
    formData.append("stock", product.stock);
    formData.append("description", product.description);
    formData.append("image", product.image);

    try {
      const response = await fetch("http://localhost:5001/api/products/add", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product Added Successfully");

        // Form Reset
        setProduct({
          name: "",
          category: "",
          brand: "",
          price: "",
          discountPrice: "",
          stock: "",
          description: "",
          image: null,
        });

        e.target.reset();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };
  return (
    <div className={styles.container}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.heading}>
            <h2>Add New Product</h2>
            <p>Fill all product details carefully.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-4">
                <label className={styles.label}>Product Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter Product Name"
                  value={product.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className={styles.label}>Category</label>

                <select
                  name="category"
                  className="form-select"
                  value={product.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option>T-Shirt</option>
                  <option>Shoes</option>
                  <option>Watch</option>
                  <option>Shirt</option>
                  <option>Jeans</option>
                  <option>Hoodie</option>
                  <option>Jacket</option>
                  <option>Cap</option>
                </select>
              </div>

              <div className="col-md-6 mb-4">
                <label className={styles.label}>Brand</label>

                <input
                  type="text"
                  name="brand"
                  className="form-control"
                  placeholder="Enter Brand Name"
                  value={product.brand}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-4">
                <label className={styles.label}>Price</label>

                <input
                  type="number"
                  name="price"
                  className="form-control"
                  placeholder="0"
                  value={product.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-3 mb-4">
                <label className={styles.label}>Discount Price</label>

                <input
                  type="number"
                  name="discountPrice"
                  className="form-control"
                  placeholder="0"
                  value={product.discountPrice}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className={styles.label}>Stock Quantity</label>

                <input
                  type="number"
                  name="stock"
                  className="form-control"
                  placeholder="Enter Stock"
                  value={product.stock}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className={styles.label}>Product Image</label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={handleImage}
                  required
                />
              </div>

              <div className="col-12 mb-4">
                <label className={styles.label}>Description</label>

                <textarea
                  rows="5"
                  name="description"
                  className="form-control"
                  placeholder="Write Product Description..."
                  value={product.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="col-12 text-center">
                <button type="submit" className={styles.submitBtn}>
                  Add Product
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
