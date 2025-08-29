import { Route, Routes } from "react-router-dom";
import About from "../../pages/customer/About";
import Products from "../../pages/customer/Products";
import HomePage from "../../pages/customer/HomePage";

export default function CustomerRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="about" element={<About />} />
            <Route path="products" element={<Products />} />
            {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
    )
}
