import { Outlet, createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home"
import Products from "../pages/Products"
import Blogs from "../pages/Blogs"
import Contact from "../pages/Contact"

// eslint-disable-next-line react-refresh/only-export-components
export default createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/products",
        element: <Products />,
    },
    {
        path: "/blogs",
        element: <Blogs />,
    },
    {
        path: "/contact",
        element: <Contact />,
    }
]);