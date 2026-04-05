import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from "../redux/reducers/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-400 mb-8">Add some products to get started!</p>
        <Link
          to="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Browse Products →
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
          <button
            onClick={() => dispatch(clearCart())}
            className="text-sm text-red-500 hover:text-red-700 border border-red-200 px-3 py-1.5 rounded-lg transition"
          >
            Clear Cart
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="py-4 px-6 font-semibold">Product</th>
                <th className="py-4 px-6 font-semibold text-center">Qty</th>
                <th className="py-4 px-6 font-semibold text-center">Remove</th>
                <th className="py-4 px-6 font-semibold text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {cartItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-16 h-16 object-contain bg-gray-100 rounded-lg"
                      />
                      <div>
                        <h3 className="font-bold text-gray-800 text-sm">{item.title}</h3>
                        <p className="text-xs text-gray-400">${item.price} each</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        className="w-8 h-8 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 font-bold transition flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="font-semibold w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        className="w-8 h-8 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 font-bold transition flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-center">
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-red-400 hover:text-red-600 hover:bg-red-50 w-8 h-8 rounded-full transition flex items-center justify-center mx-auto font-bold"
                    >
                      ✕
                    </button>
                  </td>
                  <td className="py-5 px-6 text-right font-bold text-gray-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="bg-gray-50 p-6 flex justify-between items-center border-t border-gray-100">
            <Link to="/products" className="text-blue-600 text-sm hover:underline">
              ← Continue Shopping
            </Link>
            <div className="flex items-center gap-6">
              <span className="text-gray-500 font-medium">Total</span>
              <span className="text-2xl font-extrabold text-gray-900">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition text-lg">
            Checkout →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
