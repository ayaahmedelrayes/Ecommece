import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/reducers/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`
        );
        setProduct(response.data);
      } catch {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => navigate("/cart"), 800);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-14 w-14 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 text-lg font-semibold">{error}</p>
        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          ← Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-8 flex justify-center items-start">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        {/* Image */}
        <div className="md:w-1/2 bg-gray-100 flex items-center justify-center p-8">
          <img
            src={product.thumbnail}
            className="max-h-80 object-contain"
            alt={product.title}
          />
        </div>

        {/* Details */}
        <div className="p-10 md:w-1/2 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-800 mt-4 mb-3">
              {product.title}
            </h1>
            <p className="text-gray-500 leading-relaxed mb-4">
              {product.description}
            </p>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-extrabold text-green-600">
                ${product.price}
              </span>
              <span className="text-yellow-500 text-sm font-medium">
                ⭐ {product.rating?.toFixed(1)}
              </span>
              <span className="text-sm text-gray-400">
                ({product.stock} in stock)
              </span>
            </div>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`flex-1 py-3 rounded-xl font-bold transition text-white ${
                added
                  ? "bg-green-500 cursor-default"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart 🛒"}
            </button>
            <button
              onClick={() => navigate("/products")}
              className="px-6 py-3 rounded-xl border border-gray-300 font-semibold text-gray-600 hover:bg-gray-100 transition"
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
