import Header from "../../components/sections/Header";
import Sidebar from "../../components/sections/Sidebar";
import AdminRoutes from "../../routes/admin/AdminRoutes";

export default function AdminLayout() {
    return (
        <>
            <div className="main-container">
                <div className="layout-container flex w-full h-screen">
                    <div className="left-side">
                        <Sidebar />
                    </div>
                    <div className="right-side w-full">
                        <div className="header-content">
                            <Header />
                        </div>
                        <div className="main-content p-8 bg-[#F9FAFB] h-[calc(100vh-72px)] overflow-y-auto">
                            {/* Admin routes will be rendered here */}
                            <AdminRoutes />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
