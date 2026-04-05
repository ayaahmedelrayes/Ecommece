import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";

const SLIDE_INTERVAL = 4000;

const Home = () => {
  const { user } = useContext(AuthContext);
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch featured products for slider
  useEffect(() => {
    const getFeatured = async () => {
      try {
        const res = await axios.get(
          "https://dummyjson.com/products?limit=6&skip=0"
        );
        setSlides(res.data.products);
      } catch {
        // silently fail, show fallback
      } finally {
        setLoading(false);
      }
    };
    getFeatured();
  }, []);

  // Auto-advance slider
  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [slides]);

  const goTo = (index) => setCurrentSlide(index);
  const prev = () => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrentSlide((p) => (p + 1) % slides.length);

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Discover thousands of products at the best prices.
        </p>
        <Link
          to="/products"
          className="bg-white text-blue-700 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition text-lg"
        >
          Shop Now →
        </Link>
      </div>

      {/* Featured Products Slider */}
      <div className="max-w-5xl mx-auto px-6 mt-16">
        <h2 className="text-2xl font-extrabold text-gray-800 mb-6 text-center">
          🔥 Featured Products
        </h2>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
          </div>
        ) : slides.length > 0 ? (
          <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            {/* Slide */}
            <div className="flex flex-col md:flex-row items-center gap-8 p-8 min-h-72">
              <div className="w-full md:w-2/5 flex justify-center">
                <img
                  src={slides[currentSlide]?.thumbnail}
                  alt={slides[currentSlide]?.title}
                  className="h-56 object-contain transition-all duration-500"
                />
              </div>
              <div className="w-full md:w-3/5">
                <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase tracking-wide">
                  {slides[currentSlide]?.category}
                </span>
                <h3 className="text-2xl font-bold text-gray-800 mt-3 mb-2">
                  {slides[currentSlide]?.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-3">
                  {slides[currentSlide]?.description}
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-extrabold text-green-600">
                    ${slides[currentSlide]?.price}
                  </span>
                  <span className="text-yellow-500 text-sm">
                    ⭐ {slides[currentSlide]?.rating?.toFixed(1)}
                  </span>
                </div>
                <Link
                  to={`/details/${slides[currentSlide]?.id}`}
                  className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-700 transition"
                >
                  View Product
                </Link>
              </div>
            </div>

            {/* Prev / Next arrows */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white border border-gray-200 shadow rounded-full w-9 h-9 flex items-center justify-center hover:bg-gray-100 transition text-gray-600 font-bold"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white border border-gray-200 shadow rounded-full w-9 h-9 flex items-center justify-center hover:bg-gray-100 transition text-gray-600 font-bold"
            >
              ›
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 pb-5 mt-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === currentSlide
                      ? "bg-blue-600 w-6 h-2.5"
                      : "bg-gray-300 w-2.5 h-2.5"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-6 mt-16 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-3">🚚</div>
            <h3 className="font-bold text-gray-800 mb-1">Fast Delivery</h3>
            <p className="text-gray-500 text-sm">Delivered to your door in 24 hours.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-3">🛡️</div>
            <h3 className="font-bold text-gray-800 mb-1">Secure Payment</h3>
            <p className="text-gray-500 text-sm">Your transactions are 100% safe.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="font-bold text-gray-800 mb-1">Best Quality</h3>
            <p className="text-gray-500 text-sm">Top brands and premium products.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
