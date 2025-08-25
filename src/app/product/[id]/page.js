"use client";
import React, { useEffect, useState } from "react";

const ProductDetails = ({ params }) => {
  const [products, setProducts] = useState();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { id } = await params;
        const response = await fetch(`/api/product/${id}`, {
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
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center mt-20 ">
        <span className="loading loading-spinner loading-xl mx-auto"></span>
      </div>
    );

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <div className="flex flex-col">
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
              <img
                src={products.image}
                alt={products.name}
                className="w-full h-96 object-cover lg:h-full"
              />
            </div>

            {/* Thumbnail Gallery (if you have multiple images) */}
            <div className="flex gap-3 mt-4">
              <div className="w-20 h-20 rounded-lg border-2 border-blue-500 overflow-hidden cursor-pointer">
                <img
                  src={products.image}
                  alt="Thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Add more thumbnails here if available */}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="flex flex-col justify-center">
            {/* Stock Status */}
            <div className="mb-4">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  products.quantity > 0
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {products.quantity > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {products.name}
            </h1>

            {/* Price */}
            <div className="flex items-center mb-6">
              <span className="text-4xl font-bold text-blue-600">
                ${products.price}
              </span>
              {products.originalPrice && (
                <span className="ml-3 text-xl text-gray-500 line-through">
                  ${products.originalPrice}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {products.description}
              </p>
            </div>

            {/* Quantity & Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4">
                <span className="block text-sm text-gray-600 mb-1">
                  Available
                </span>
                <span className="text-2xl font-bold text-gray-900">
                  {products.quantity} units
                </span>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <span className="block text-sm text-gray-600 mb-1">SKU</span>
                <span className="text-lg font-medium text-gray-900">
                  #{products._id?.slice(-8).toUpperCase()}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105">
                Add to Cart
              </button>
              <button className="flex-1 border-2 border-gray-300 hover:border-blue-400 text-gray-700 hover:text-blue-600 font-semibold py-4 px-6 rounded-xl transition-all duration-200">
                Add to Wishlist
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center text-sm text-gray-600">
                <span className="mr-4">🛒 Free shipping</span>
                <span>↩️ 30-day returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
