import React, { useEffect, useState } from "react";
import slide1 from "../../assets/shoes4.jfif";
import slide2 from "../../assets/teshat.jfif";
import slide3 from "../../assets/watch2.jfif";
import styles from "./Dashbord.module.css";
const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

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

  const myProducts = user
    ? products.filter(
        (item) => item.hostId?.toString() === user._id?.toString(),
      )
    : [];

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = [...new Set(myProducts.map((item) => item.category))];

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
                {myProducts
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
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          ))
        )}
      </div>
    </>
  );
};

export default Dashboard;
