import React, { useEffect, useState } from "react";
import styles from "./Discount.module.css";

const Discount = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [order, setOrder] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    quantity: 1,
    paymentMethod: "COD",
    notes: "",
  });
  const handleChange = (e) => {
    setOrder({
      ...order,
      [e.target.name]: e.target.value,
    });
  };
  const handleOrder = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/products");
      const data = await response.json();

      const discountProducts = data.filter(
        (item) => Number(item.discountPrice) > 0,
      );

      setProducts(discountProducts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    try {
      const response = await fetch("http://localhost:5001/api/orders/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...order,
          customerId: user._id,
          productId: selectedProduct._id,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Order Placed Successfully");

        setShowModal(false);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };
  return (
    <>
      <div className={styles.container}>
        <h1 className={styles.title}>Discount Products</h1>

        {loading ? (
          <h3 className="text-center">Loading Products...</h3>
        ) : products.length === 0 ? (
          <h3 className="text-center">No Discount Products Found</h3>
        ) : (
          <div className="row">
            {products.map((item) => (
              <div
                className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4"
                key={item._id}
              >
                <div className={styles.card}>
                  <div className={styles.imageBox}>
                    <span className={styles.badge}>Sale</span>

                    <img
                      src={`http://localhost:5001/uploads/${item.image}`}
                      alt={item.name}
                    />
                  </div>

                  <div className={styles.cardBody}>
                    <h3>{item.name}</h3>

                    <p className={styles.brand}>{item.brand}</p>

                    <div className={styles.price}>
                      <span className={styles.oldPrice}>${item.price}</span>

                      <span className={styles.discountPrice}>
                        ${item.discountPrice}
                      </span>
                    </div>

                    <button
                      className={styles.btn}
                      onClick={() => handleOrder(item)}
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* ...........form.... */}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalBox}>
            <div className={styles.modalHeader}>
              <h3>Place Your Order</h3>

              <button
                className={styles.closeBtn}
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form className={styles.orderForm} onSubmit={handleSubmit}>
              <div className={styles.productInfo}>
                <img
                  src={`http://localhost:5001/uploads/${selectedProduct?.image}`}
                  alt=""
                />

                <div>
                  <h4>{selectedProduct?.name}</h4>

                  <p>
                    Price: $
                    {selectedProduct?.discountPrice || selectedProduct?.price}
                  </p>
                </div>
              </div>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={order.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={order.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="phone"
                placeholder="Enter your phone number"
                value={order.phone}
                onChange={handleChange}
                required
              />

              <textarea
                rows="2"
                name="notes"
                placeholder="Additional notes (optional)"
                value={order.notes}
                onChange={handleChange}
              />
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={order.quantity}
                onChange={handleChange}
                min="1"
              />

              <select
                name="paymentMethod"
                value={order.paymentMethod}
                onChange={handleChange}
              >
                <option value="">Select Payment Method</option>
                <option value="COD">Cash On Delivery</option>
                <option value="JazzCash">JazzCash</option>
                <option value="EasyPaisa">EasyPaisa</option>
              </select>

              <textarea
                rows="2"
                name="notes"
                placeholder="Additional notes (optional)"
              />

              <button type="submit">Confirm Order</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Discount;
