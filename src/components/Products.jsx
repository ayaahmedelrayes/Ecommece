import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const LIMIT = 12;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [search, setSearch] = useState("");

  const totalPages = Math.ceil(totalProducts / LIMIT);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const skip = (currentPage - 1) * LIMIT;
        const response = await axios.get(
          `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`
        );
        setProducts(response.data.products);
        setTotalProducts(response.data.total);
      } catch (err) {
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, [currentPage]);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-500 font-medium">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <p className="text-red-500 font-semibold text-lg mb-4">{error}</p>
          <button
            onClick={() => setCurrentPage(1)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-4">
        Explore Our Products
      </h1>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-10">
        <input
          type="text"
          placeholder="🔍  Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <Link
            to={`/details/${product.id}`}
            key={product.id}
            className="cursor-pointer group"
          >
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col border border-gray-100 h-full">
              <div className="h-52 w-full bg-gray-100 overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex flex-col grow">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-base font-bold text-gray-800 line-clamp-1 flex-1">
                    {product.title}
                  </h2>
                  <span className="text-green-600 font-bold ml-2 text-sm">
                    ${product.price}
                  </span>
                </div>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                  {product.description}
                </p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-xs font-medium bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <span className="text-yellow-500 text-sm">
                    ⭐ {product.rating?.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && !loading && (
        <div className="text-center py-20 text-gray-400 text-lg">
          No products found for "{search}"
        </div>
      )}

      {/* Pagination */}
      {!search && totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            ← Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-lg text-sm font-semibold transition ${
                currentPage === page
                  ? "bg-blue-600 text-white shadow-md"
                  : "border border-gray-300 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Next →
          </button>
        </div>
      )}

      {/* Page info */}
      {!search && (
        <p className="text-center text-gray-400 text-sm mt-4">
          Page {currentPage} of {totalPages} — {totalProducts} products total
        </p>
      )}
    </div>
  );
};

export default Products;
