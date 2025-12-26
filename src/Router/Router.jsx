
import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../Layout/RootLayout";
import Home from "../Home/Home";
import ProductsPage from "../Products/ProductsPage";
import ProductDetails from "../Products/ProductDetails";
import CartPage from "../Home/Pages/CartPage";
import CheckoutPage from "../Home/Pages/CheckoutPage";
import OrderConfirmationPage from "../Home/Pages/OrderConfirmationPage";
export const router = createBrowserRouter([

    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "/products",
                Component: ProductsPage
            },
            {
                path: "/productDetails/:slug",
                Component: ProductDetails
            },
            {
                path: "/cart",
                Component: CartPage
            },
            {
                path: "/checkout",
                Component: CheckoutPage
            },
            {
                path: "/order/:orderId",
                Component: OrderConfirmationPage
            }
        ]

    },

]);

