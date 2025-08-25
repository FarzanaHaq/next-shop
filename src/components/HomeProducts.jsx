"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const HomeProducts = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/products", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading)
    return (
      <span className="loading loading-spinner loading-xl mx-auto mt-20"></span>
    );

  return (
    <div>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-center text-[25px] font-[700] mt-20">
          Latest Products
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6 mt-5">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-white border border-gray-200 rounded-lg hover:border-blue-300 transition-all duration-300 overflow-hidden group"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  {item.name}
                </h3>

                <div className="flex items-center justify-between mb-4 mt-10">
                  <span className="text-2xl font-bold text-gray-900">
                    ${item.price}
                  </span>
                  <span
                    className={`text-sm px-2 py-1 rounded ${
                      item.quantity > 5
                        ? "bg-green-100 text-green-800"
                        : item.quantity > 0
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {item.quantity > 0 ? `${item.quantity} left` : "Sold out"}
                  </span>
                </div>

                <Link href={`product/${item._id}`}>
                  <button className="w-full bg-[#006D77] text-white py-2.5 px-4 rounded-md font-medium">
                    View Product
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeProducts;
