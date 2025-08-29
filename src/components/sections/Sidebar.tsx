import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <>
            <div className="side-bar w-74 hidden md:block h-full bg-white p-4 border-r border-gray-200">
                <div className="sidebar-menu flex flex-col gap-4">
                    <h2 className="text-lg font-bold">My Shops</h2>
                    <p className="text-gray-400">Menu</p>
                    <div className="flex flex-col gap-1">
                        <Link to="/admin/dashboard" className=" py-2 px-4 font-medium rounded hover:text-[#465fff] hover:bg-[#ecf3ff] focus:text-[#465fff] focus:bg-[#ecf3ff]">Dashboard</Link>
                        <Link to="/admin/products" className=" py-2 px-4 font-medium rounded hover:text-[#465fff] hover:bg-[#ecf3ff] focus:text-[#465fff] focus:bg-[#ecf3ff]">Products</Link>
                        <Link to="/admin/create" className=" py-2 px-4 font-medium rounded hover:text-[#465fff] hover:bg-[#ecf3ff] focus:text-[#465fff] focus:bg-[#ecf3ff]">Create Product</Link>
                        <Link to="/admin/orders" className=" py-2 px-4 font-medium rounded hover:text-[#465fff] hover:bg-[#ecf3ff] focus:text-[#465fff] focus:bg-[#ecf3ff]">Orders</Link>
                        <Link to="/admin/customers" className=" py-2 px-4 font-medium rounded hover:text-[#465fff] hover:bg-[#ecf3ff] focus:text-[#465fff] focus:bg-[#ecf3ff]">Customers</Link>
                        <Link to="/admin/settings" className=" py-2 px-4 font-medium rounded hover:text-[#465fff] hover:bg-[#ecf3ff] focus:text-[#465fff] focus:bg-[#ecf3ff]">Settings</Link>
                    </div>
                </div>
            </div>
        </>
    )
}
