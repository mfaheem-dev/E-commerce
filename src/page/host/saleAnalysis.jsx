import React, { useEffect, useState } from "react";
import styles from "./SaleAnalysis.module.css";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#FFA726",
  "#AB47BC",
  "#66BB6A",
  "#EF5350",
  "#26A69A",
];

const SaleAnalysis = () => {
  const [pieData, setPieData] = useState([]);
  const [weekData, setWeekData] = useState([]);
  const [weeklyCategoryData, setWeeklyCategoryData] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [thisWeekOrders, setThisWeekOrders] = useState(0);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/orders/all");
      const data = await response.json();

      if (!data.success) return;

      const orders = data.orders;

      console.log("Orders:", orders);

      setTotalOrders(orders.length);

      // This Week Orders Count
      const today = new Date();
      const firstDayOfWeek = new Date(today);

      firstDayOfWeek.setDate(today.getDate() - today.getDay());

      const currentWeekOrders = orders.filter(
        (order) => new Date(order.createdAt) >= firstDayOfWeek,
      );

      setThisWeekOrders(currentWeekOrders.length);

      // Pie Chart Category Data

      const categoryMap = {};

      orders.forEach((order) => {
        const category = order.productId?.category || "Other";

        categoryMap[category] =
          (categoryMap[category] || 0) + Number(order.quantity || 1);
      });

      const categoryData = Object.keys(categoryMap).map((key) => ({
        name: key,
        value: categoryMap[key],
      }));

      setPieData(categoryData);

      // Orders By Day

      const weekMap = {
        Sun: 0,
        Mon: 0,
        Tue: 0,
        Wed: 0,
        Thu: 0,
        Fri: 0,
        Sat: 0,
      };

      orders.forEach((order) => {
        const day = new Date(order.createdAt).toLocaleDateString("en-US", {
          weekday: "short",
        });

        weekMap[day] += Number(order.quantity || 1);
      });

      const weeklyChart = Object.keys(weekMap).map((day) => ({
        day,
        orders: weekMap[day],
      }));

      setWeekData(weeklyChart);

      // Category Sales Chart

      const salesMap = {};

      orders.forEach((order) => {
        const category = order.productId?.category || "Other";

        salesMap[category] =
          (salesMap[category] || 0) + Number(order.quantity || 1);
      });

      const salesChart = Object.keys(salesMap).map((key) => ({
        category: key,
        sales: salesMap[key],
      }));

      console.log("Sales Chart:", salesChart);

      setWeeklyCategoryData(salesChart);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Sales Analysis Dashboard</h1>

      {/* Summary Cards */}

      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>Total Orders</h3>
          <span>{totalOrders}</span>
        </div>

        <div className={styles.card}>
          <h3>This Week Orders</h3>
          <span>{thisWeekOrders}</span>
        </div>
      </div>

      {/* Charts Row */}

      <div className={styles.chartWrapper}>
        <div className={styles.chartCard}>
          <h3>Category Wise Orders</h3>

          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={120}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <h3>Orders By Day</h3>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="orders" fill="#4ECDC4" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Category Sales */}

      <div className={styles.bottomChart}>
        <h3>This Week Category Sales</h3>

        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={weeklyCategoryData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="category" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="sales" fill="#FF6B6B" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SaleAnalysis;
