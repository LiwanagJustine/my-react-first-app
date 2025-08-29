import CustomerRoutes from "../../routes/customer/CustomerRoutes";

export default function CustomerLayout() {
    return (
        <>
            <div className="main-container">

                <div className="customer-layout pt-[6vh] border-2 border-black w-full h-[100vh]">
                    <CustomerRoutes />
                </div>
            </div>

        </>
    )
}
