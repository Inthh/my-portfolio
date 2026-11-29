import { createBrowserRouter } from 'react-router-dom';
import SiteLayout from '../components/SiteLayout';
import Home from '../pages/Home';
import Products from '../pages/Products';
import Blogs from '../pages/Blogs';
import Contact from '../pages/Contact';

const router = createBrowserRouter([
    {
        element: <SiteLayout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'products', element: <Products /> },
            { path: 'blogs', element: <Blogs /> },
            { path: 'contact', element: <Contact /> },
        ],
    },
]);

export default router;
