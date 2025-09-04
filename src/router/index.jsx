import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../layouts/Layout";
import HomePage from "../pages/HomePage";
import ProductDetails from "../pages/ProductDetails";
import ShoppingCartPage from "../pages/ShoppingCartPage";
import WishlistPage from "../pages/WishlistPage";
import MyOrdersPage from "../pages/MyOrdersPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/product/:id",
        element: <ProductDetails />,
      },
      {
        path: "/shopping-cart",
        element: <ShoppingCartPage />,
      },
      {
        path: "/wishlist",
        element: <WishlistPage />,
      },
      {
        path: "/my-orders",
        element: <MyOrdersPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default router;
