import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Header from './Header';
function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

    return (
      <>
      <Header />
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart 🛒</h1>
      {cartItems.length === 0 ? (
        <p className="text-gray-600">No items in cart.</p>
      ) : (
        <ul className="space-y-6">
          {cartItems.map((item) => (
            <li key={item._id} className="bg-white rounded-lg shadow flex items-center p-4 gap-4">
              <img
                src={`http://localhost:5000/${item.image}`}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h2 className="font-semibold">{item.name}</h2>
                <p className="text-sm text-gray-700">${item.price}</p>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                  className="border rounded px-2 py-1 mt-2 w-20"
                />
              </div>
              <button
                onClick={() => removeFromCart(item._id)}
                className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
            </div>
            </>
  );
}

export default Cart;