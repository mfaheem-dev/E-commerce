import React, { useEffect, useState } from "react";
import slide1 from "../assets/shoes4.jfif";
import slide2 from "../assets/teshat.jfif";
import slide3 from "../assets/watch2.jfif";
import styles from "./Dashbord.module.css";
const Dashboard = () => {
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

  const categories = [...new Set(products.map((item) => item.category))];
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
      <div
        id="myCarousel"
        className="carousel slide mb-5"
        data-bs-ride="carousel"
      >
        {/* Indicators */}
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="0"
            className="active"
          ></button>

          <button
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="1"
          ></button>

          <button
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>

        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src={slide1}
              className="d-block w-100"
              alt="Slide 1"
              style={{ height: "450px", objectFit: "cover" }}
            />

            <div className={`${styles.caption}`}>
              <h1>Shoes</h1>
              <p>
                Step into comfort and style with our latest collection of shoes.
                Whether you're looking for casual sneakers, running shoes, or
                formal footwear, we have the perfect pair for every journey.
              </p>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src={slide2}
              className="d-block w-100"
              alt="Slide 2"
              style={{ height: "450px", objectFit: "cover" }}
            />

            <div className={`${styles.caption}`}>
              <h1>T-Shirts</h1>
              <p>
                Refresh your wardrobe with our trendy and comfortable t-shirt
                collection. Made from high-quality fabrics and available in a
                variety of colors and designs, perfect for everyday wear.
              </p>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src={slide3}
              className="d-block w-100"
              alt="Slide 3"
              style={{ height: "450px", objectFit: "cover" }}
            />

            <div className={`${styles.caption}`}>
              <h1>Watches</h1>
              <p>
                Discover our premium collection of stylish watches designed for
                every occasion. From classic elegance to modern smart designs,
                find the perfect timepiece that matches your personality and
                lifestyle.
              </p>
            </div>
          </div>
        </div>

        {/* Previous */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        {/* Next */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
      {/* --------- card setion ------- */}
      <div className={styles.dashboard}>
        <h1 className={styles.title}>Our Products</h1>

        {loading ? (
          <h3>Loading Products...</h3>
        ) : (
          categories.map((category) => (
            <section key={category} className={styles.categorySection}>
              <h2 className={styles.categoryTitle}>{category}</h2>

              <div className="row">
                {products

                  .filter((item) => item.category === category)

                  .map((item) => (
                    <div
                      className="col-lg-3 col-md-4 col-sm-6 mb-4"
                      key={item._id}
                    >
                      <div className={styles.card}>
                        <div className={styles.imageBox}>
                          {item.discountPrice && (
                            <span className={styles.badge}>Sale</span>
                          )}

                          <img
                            src={`http://localhost:5001/uploads/${item.image}`}
                            alt={item.name}
                          />
                        </div>

                        <div className={styles.cardBody}>
                          <h3>{item.name}</h3>

                          <p className={styles.brand}>{item.brand}</p>

                          <div className={styles.price}>
                            {item.discountPrice ? (
                              <>
                                <span className={styles.oldPrice}>
                                  ${item.price}
                                </span>

                                <span className={styles.discountPrice}>
                                  ${item.discountPrice}
                                </span>
                              </>
                            ) : (
                              <span>${item.price}</span>
                            )}
                          </div>

                          <button onClick={() => handleOrder(item)}>
                            Order
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          ))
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

export default Dashboard;
