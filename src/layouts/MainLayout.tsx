import { useState } from "react";
import CustomerLayout from "./customer/CustomerLayout";
import AdminLayout from "./admin/AdminLayout";

export default function MainLayout() {
    const [admin, setAdmin] = useState(true);
    return (
        <>
            {admin ? <AdminLayout /> : <CustomerLayout />}

        </>
    )
}
