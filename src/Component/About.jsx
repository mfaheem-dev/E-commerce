import React from "react";
import styles from "./About.module.css";

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.hero}>
        <h1>About Our Store</h1>
        <p>
          Your trusted destination for quality products, affordable prices, and
          a seamless shopping experience.
        </p>
      </div>

      <div className={styles.content}>
        <section className={styles.section}>
          <h2>Who We Are</h2>
          <p>
            Welcome to our online shopping platform. We are committed to
            providing customers with high-quality products across multiple
            categories including fashion, shoes, watches, clothing, and
            accessories. Our goal is to make online shopping simple, secure, and
            enjoyable for everyone.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Our Mission</h2>
          <p>
            Our mission is to connect customers with the latest trends and
            premium products at competitive prices. We believe that everyone
            deserves access to quality products without compromising on value.
          </p>
        </section>

        <section className={styles.cardsSection}>
          <div className={styles.card}>
            <h3>Quality Products</h3>
            <p>
              We carefully select products to ensure excellent quality and
              customer satisfaction.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Affordable Prices</h3>
            <p>
              Enjoy great deals and discounts on a wide range of products
              throughout the year.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Fast Service</h3>
            <p>
              We strive to provide a smooth shopping experience with reliable
              customer support.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Why Choose Us?</h2>
          <ul className={styles.list}>
            <li>Wide variety of products</li>
            <li>Easy and secure shopping experience</li>
            <li>Trusted by customers</li>
            <li>Regular discounts and offers</li>
            <li>Responsive customer support</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;
