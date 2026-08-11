import React, { useEffect, useState } from "react";
import styles from "./Orders.module.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/orders/all");
      const data = await response.json();

      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>All Orders</h1>

      {loading ? (
        <h3>Loading Orders...</h3>
      ) : orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        <div className={styles.ordersGrid}>
          {orders.map((order) => (
            <div className={styles.card} key={order._id}>
              <div className={styles.imageBox}>
                <img
                  src={
                    order.productId?.image
                      ? `http://localhost:5001/uploads/${order.productId.image}`
                      : "https://via.placeholder.com/300x200?text=No+Image"
                  }
                  alt={order.productId?.name || "Product"}
                />
              </div>

              <div className={styles.content}>
                <h3>{order.productId?.name || "Product Deleted"}</h3>

                <p>
                  <strong>Customer:</strong> {order.name}
                </p>

                <p>
                  <strong>Email:</strong> {order.email}
                </p>

                <p>
                  <strong>Phone:</strong> {order.phone}
                </p>

                <p>
                  <strong>Address:</strong> {order.address}
                </p>

                <p>
                  <strong>Quantity:</strong> {order.quantity}
                </p>

                <p>
                  <strong>Payment:</strong> {order.paymentMethod}
                </p>

                <p>
                  <strong>Status:</strong> {order.status}
                </p>

                <p>
                  <strong>Notes:</strong> {order.notes || "N/A"}
                </p>

                <p className={styles.time}>
                  <strong>Ordered At:</strong>{" "}
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
