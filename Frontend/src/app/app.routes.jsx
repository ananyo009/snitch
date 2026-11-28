import { createBrowserRouter } from "react-router-dom";
import Register from "../features/auth/pages/Register.jsx";
import Login from "../features/auth/pages/Login.jsx";
import Createproduct from "../features/product/pages/Createproduct.jsx";
import ViewProduct from "../features/product/pages/ViewProduct.jsx";
import Protected from "../component/Protected.jsx";
import Home from "../features/product/pages/Home.jsx";
import ProductDetails from "../features/product/pages/ProductDetails.jsx";
import SellerProductDetails from "../features/product/pages/SellerProductDetails.jsx";
import Cart from "../features/cart/pages/Cart.jsx";


export const router = createBrowserRouter([
    {
        path: "/",
        element:<Home/>
            
    }, {
        path: "/details/:id",
        element:<ProductDetails/>
    },  
    {
        path: "/register",
        element:<Register/>
    }, {
        path: "/login",
        element:<Login/>
    },
    {
        path: "/cart",
        element:<Protected role="buyer">
            <Cart/>
        </Protected>
    },
    {
        path: "/seller",
        children: [
            {
                path: "/seller/create",
                element: <Protected role="seller">
                     <Createproduct />
                </Protected>
            },
            {
                path: "/seller/view",
                element: <Protected role="seller">
                    <ViewProduct />
                </Protected> 
            },
            {
                path: "/seller/productDetails/:id/variants",
                element:<SellerProductDetails/>
            }
        ]
    }
]);