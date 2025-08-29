
export default function Dashboard() {
    return (
        <>
            <div className="dashboard-container">
                <div className="top-section flex justify-between items-center">
                    <div className="dashboard-title">
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                        <p className="text-sm text-gray-500">Welcome to the admin dashboard. Here you can manage your products, orders, and customers.</p>
                    </div>
                    <div className="right-action-cont">
                        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 focus:bg-gray-50 mr-4">Share</button>
                        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 focus:bg-gray-50 mr-4">Export</button>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:bg-blue-700">Create</button>
                    </div>
                </div>

                <div className="grid grid-cols-7 grid-rows-3 gap-4 mt-4">
                    <div className="col-span-2 border border-gray-300 py-6 px-8 rounded-lg flex justify-between items-end flex-wrap gap-4 bg-white overflow-hidden">
                        <div className="customer-cont flex flex-col gap-3">
                            <div className="cart p-3 w-fit h-fit border border-gray-200 rounded-lg cursor-pointer">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={24} height={24} fill="#667085">
                                    <path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z" />
                                </svg>
                            </div>
                            <h2 className="text-sm text-gray-600 font-medium">Customers</h2>
                            <p className="text-3xl font-bold">3,782</p>
                        </div>
                        <div className="right-side-percent">
                            <p className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={14} height={14} fill="currentColor" className="inline-block">
                                    <path d="M342.6 81.4C330.1 68.9 309.8 68.9 297.3 81.4L137.3 241.4C124.8 253.9 124.8 274.2 137.3 286.7C149.8 299.2 170.1 299.2 182.6 286.7L288 181.3L288 552C288 569.7 302.3 584 320 584C337.7 584 352 569.7 352 552L352 181.3L457.4 286.7C469.9 299.2 490.2 299.2 502.7 286.7C515.2 274.2 515.2 253.9 502.7 241.4L342.7 81.4z" />
                                </svg>
                                11.00%
                            </p>
                        </div>
                    </div>
                    <div className="col-span-2 border border-gray-300 p-6 rounded-lg flex justify-between items-end flex-wrap gap-4 bg-white overflow-hidden">
                        <div className="customer-cont flex flex-col gap-3">
                            <div className="cart p-3 w-fit h-fit border border-gray-200 rounded-lg cursor-pointer">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={24} height={24} fill="#667085">
                                    <path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z" />
                                </svg>
                            </div>
                            <h2 className="text-sm text-gray-600 font-medium">Customers</h2>
                            <p className="text-3xl font-bold">3,782</p>
                        </div>
                        <div className="right-side-percent">
                            <p className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={14} height={14} fill="currentColor" className="inline-block">
                                    <path d="M342.6 81.4C330.1 68.9 309.8 68.9 297.3 81.4L137.3 241.4C124.8 253.9 124.8 274.2 137.3 286.7C149.8 299.2 170.1 299.2 182.6 286.7L288 181.3L288 552C288 569.7 302.3 584 320 584C337.7 584 352 569.7 352 552L352 181.3L457.4 286.7C469.9 299.2 490.2 299.2 502.7 286.7C515.2 274.2 515.2 253.9 502.7 241.4L342.7 81.4z" />
                                </svg>
                                11.00%
                            </p>
                        </div>
                    </div>
                    <div className="col-span-3 row-span-2 col-start-5 border border-gray-300 p-6 rounded-lg bg-white">3</div>
                    <div className="col-span-4 row-start-2 border border-gray-300 p-6 rounded-lg bg-white">4</div>
                    <div className="col-span-7 row-start-3 border border-gray-300 p-6 rounded-lg bg-white">5</div>
                </div>


            </div>
        </>
    )
}
