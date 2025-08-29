
export default function CreateProducts() {
    return (
        <>
            <div className="create-product">
                <div className="top-section flex justify-between items-center">
                    <div className="dashboard-title">
                        <h2 className="text-2xl font-bold">Add Product</h2>
                        <p className="text-sm text-gray-500">Welcome to the admin dashboard. Here you can manage your products, orders, and customers.</p>
                    </div>
                    <div className="right-action-cont">
                        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 focus:bg-gray-50 mr-4 cursor-pointer">Dashboard</button>
                    </div>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white mt-4">
                    <div className="border-b border-gray-200 px-6 py-4">
                        <h2 className="text-lg font-medium text-gray-800">
                            Products Description
                        </h2>
                    </div>

                    <div className="p-4 sm:p-6">
                        <form>
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                {/* Product Name */}
                                <div>
                                    <label
                                        htmlFor="product-name"
                                        className="mb-1.5 block text-sm font-medium text-gray-700"
                                    >
                                        Product Name
                                    </label>
                                    <input
                                        type="text"
                                        id="product-name"
                                        className="shadow-theme-xs focus:border-blue-300 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                        placeholder="Enter product name"
                                    />
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Category
                                    </label>
                                    <div className="relative z-20 bg-transparent">
                                        <select
                                            className="shadow-theme-xs focus:border-blue-300 focus:ring-blue-300 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                        >
                                            <option value="">Select Category</option>
                                            <option value="Laptop">Laptop</option>
                                            <option value="Phone">Phone</option>
                                            <option value="Watch">Watch</option>
                                            <option value="Electronics">Electronics</option>
                                            <option value="Accessories">Accessories</option>
                                        </select>
                                        <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700">
                                            <svg
                                                className="stroke-current"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                ></path>
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                                {/* Brand */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Brand
                                    </label>
                                    <div className="relative z-20 bg-transparent">
                                        <select
                                            className="shadow-theme-xs focus:border-blue-300 focus:ring-blue-300 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                        >
                                            <option value="">Select Brand</option>
                                            <option value="Apple">Apple</option>
                                            <option value="Samsung">Samsung</option>
                                            <option value="LG">LG</option>
                                        </select>
                                        <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700">
                                            <svg
                                                className="stroke-current"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                ></path>
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                                {/* Color */}
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Color
                                    </label>
                                    <div className="relative z-20 bg-transparent">
                                        <select
                                            className="shadow-theme-xs focus:border-blue-300 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                        >
                                            <option value="">Select Color</option>
                                            <option value="Black">Black</option>
                                            <option value="White">White</option>
                                            <option value="Silver">Silver</option>
                                            <option value="Blue">Blue</option>
                                            <option value="Gold">Gold</option>
                                        </select>
                                        <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700">
                                            <svg
                                                className="stroke-current"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                ></path>
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                                {/* Dimensions */}
                                <div className="col-span-full">
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                                        <div>
                                            <label
                                                htmlFor="weight"
                                                className="mb-1.5 block text-sm font-medium text-gray-700"
                                            >
                                                Weight (kg)
                                            </label>
                                            <input
                                                type="number"
                                                id="weight"
                                                className="shadow-theme-xs focus:border-blue-300 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                                placeholder="15"
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="length"
                                                className="mb-1.5 block text-sm font-medium text-gray-700"
                                            >
                                                Length (cm)
                                            </label>
                                            <input
                                                type="number"
                                                id="length"
                                                className="shadow-theme-xs focus:border-blue-300 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                                placeholder="120"
                                            />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="width"
                                                className="mb-1.5 block text-sm font-medium text-gray-700"
                                            >
                                                Width (cm)
                                            </label>
                                            <input
                                                type="number"
                                                id="width"
                                                className="shadow-theme-xs focus:border-blue-300 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                                placeholder="23"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="col-span-full">
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                        Description
                                    </label>
                                    <textarea
                                        placeholder="Receipt Info (optional)"
                                        rows={7}
                                        className="shadow-theme-xs focus:border-blue-300 w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                    ></textarea>
                                </div>

                            </div>
                        </form>
                    </div>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white mt-6">
                    <div className="border-b border-gray-200 px-6 py-4">
                        <h2 className="text-lg font-medium text-gray-800">
                            Pricing &amp; Availability
                        </h2>
                    </div>

                    <form className="space-y-5 p-4 sm:p-6">
                        {/* Dimensions */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                            <div>
                                <label
                                    htmlFor="weight"
                                    className="mb-1.5 block text-sm font-medium text-gray-700"
                                >
                                    Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    id="weight"
                                    className="shadow-theme-xs focus:border-blue-300 focus:ring-blue-500/10 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                    placeholder="15"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="length"
                                    className="mb-1.5 block text-sm font-medium text-gray-700"
                                >
                                    Length (cm)
                                </label>
                                <input
                                    type="number"
                                    id="length"
                                    className="shadow-theme-xs focus:border-blue-300 focus:ring-blue-500/10 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                    placeholder="120"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="width"
                                    className="mb-1.5 block text-sm font-medium text-gray-700"
                                >
                                    Width (cm)
                                </label>
                                <input
                                    type="number"
                                    id="width"
                                    className="shadow-theme-xs focus:border-blue-300 focus:ring-blue-500/10 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300"
                                    placeholder="23"
                                />
                            </div>
                        </div>

                        {/* Stock & Availability */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            {/* Stock Quantity */}
                            <div>
                                <label className="mb-1 inline-block text-sm font-semibold text-gray-700">
                                    Stock Quantity
                                </label>
                                <div className="flex h-11 divide-x divide-gray-300 overflow-hidden rounded-lg border border-gray-300">
                                    {/* Minus Button */}
                                    <button
                                        type="button"
                                        className="inline-flex h-11 w-11 items-center justify-center bg-white text-gray-700 hover:bg-gray-100"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="25"
                                            height="24"
                                            viewBox="0 0 25 24"
                                            fill="none"
                                        >
                                            <path
                                                d="M6.66699 12H18.6677"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            ></path>
                                        </svg>
                                    </button>

                                    {/* Input */}
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            defaultValue="1"
                                            className="h-full w-full border-0 bg-white text-center text-sm text-gray-700 outline-none focus:ring-0"
                                        />
                                    </div>

                                    {/* Plus Button */}
                                    <button
                                        type="button"
                                        className="inline-flex h-11 w-11 items-center justify-center bg-white text-gray-700 hover:bg-gray-100"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="25"
                                            height="24"
                                            viewBox="0 0 25 24"
                                            fill="none"
                                        >
                                            <path
                                                d="M6.66699 12.0002H18.6677M12.6672 6V18.0007"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            ></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Availability Status */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Availability Status
                                </label>
                                <div className="relative z-20 bg-transparent">
                                    <select className="shadow-theme-xs focus:border-blue-300 focus:ring-blue-500/10 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-blue-300">
                                        <option value="">Select Availability</option>
                                        <option value="In Stock">In Stock</option>
                                        <option value="Out of Stock">Out of Stock</option>
                                    </select>
                                    <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700">
                                        <svg
                                            className="stroke-current"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            ></path>
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white mt-6 ">
                    <div className="border-b border-gray-200 px-6 py-4">
                        <h2 className="text-lg font-medium text-gray-800">
                            Products Images
                        </h2>
                    </div>

                    <div className="p-4 sm:p-6">
                        <label
                            htmlFor="product-image"
                            className="shadow-theme-xs group hover:border-blue-300 block cursor-pointer rounded-lg border-2 border-dashed border-gray-300 transition"
                        >
                            <div className="flex justify-center p-10">
                                <div className="flex max-w-[260px] flex-col items-center gap-4">
                                    <div className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <path
                                                d="M20.0004 16V18.5C20.0004 19.3284 19.3288 20 18.5004 20H5.49951C4.67108 20 3.99951 19.3284 3.99951 18.5V16M12.0015 4L12.0015 16M7.37454 8.6246L11.9994 4.00269L16.6245 8.6246"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            ></path>
                                        </svg>
                                    </div>

                                    <p className="text-center text-sm text-gray-500">
                                        <span className="font-medium text-gray-800">Click to upload</span>{" "}
                                        or drag and drop SVG, PNG, JPG or GIF (MAX. 800x400px)
                                    </p>
                                </div>
                            </div>
                            <input type="file" id="product-image" className="hidden" />
                        </label>
                    </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end mt-6">
                    <button className="shadow-theme-xs inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition hover:bg-gray-50 cursor-pointer">
                        Draft
                    </button>
                    <button className="bg-blue-500 shadow-theme-xs hover:bg-brand-600 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white transition cursor-pointer">
                        Publish Product
                    </button>
                </div>


            </div>
        </>
    )
}
