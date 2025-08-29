import { Route, Routes } from "react-router-dom";
import Dashboard from "../../pages/admin/Dashboard";
import CreateProducts from "../../pages/admin/CreateProducts";
import Products from "../../pages/admin/Products";

export default function AdminRoutes() {
    return (
        <Routes>
            <Route path="admin/dashboard" element={<Dashboard />} />
            <Route path="admin/create" element={<CreateProducts />} />
            <Route path="admin/products" element={<Products />} />
        </Routes>
    )
}
