import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import App from "./App";
import ProtectedRoute from "./Component/ProtectedRoute";

// Customer Pages
import Dashboard from "./Component/Dashbord";
import About from "./Component/About";
import Discount from "./Component/Discount";
import Profile from "./page/Costumer/Profile";

// Host Pages
import HostDashboard from "./page/host/Dashbord";
import Addproduct from "./page/host/Addproduct";
import Editproduct from "./page/host/Editeproduct";
import Orders from "./page/host/Order";
import Sales from "./page/host/saleAnalysis";

// Auth Pages
import Signup from "./Component/Signup";
import Login from "./Component/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      // Public Routes
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "discount",
        element: <Discount />,
      },

      // Customer Only
      {
        path: "profile",
        element: (
          <ProtectedRoute allowedRole="customer">
            <Profile />
          </ProtectedRoute>
        ),
      },

      // Auth
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },

      // Host Only
      {
        path: "host",
        element: (
          <ProtectedRoute allowedRole="host">
            <HostDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "add-product",
        element: (
          <ProtectedRoute allowedRole="host">
            <Addproduct />
          </ProtectedRoute>
        ),
      },
      {
        path: "products",
        element: (
          <ProtectedRoute allowedRole="host">
            <Editproduct />
          </ProtectedRoute>
        ),
      },
      {
        path: "orders",
        element: (
          <ProtectedRoute allowedRole="host">
            <Orders />
          </ProtectedRoute>
        ),
      },
      {
        path: "sales",
        element: (
          <ProtectedRoute allowedRole="host">
            <Sales />
          </ProtectedRoute>
        ),
      },
      {
        path: "host-profile",
        element: (
          <ProtectedRoute allowedRole="host">
            <Profile />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
