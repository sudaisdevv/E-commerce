import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { OrderContext } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';
import Header from './Header'; // ✅ Import Header component
function Checkout() {
  const { cartItems, setCartItems } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
  });

  const [showPopup, setShowPopup] = useState(false); // ✅ Popup control

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shippingFee = subtotal > 0 ? 5.0 : 0;
  const total = subtotal + shippingFee;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrder = {
      customer: formData,
      items: cartItems,
      total,
    };

    addOrder(newOrder);
    setCartItems([]);
    setShowPopup(true); // ✅ Show popup

    setTimeout(() => {
      setShowPopup(false);
      navigate('/orders'); // ✅ Redirect after delay
    }, 2000);
  };

    return (
        <>
      <Header />
    <div className="max-w-4xl mx-auto p-6 relative">
      <h1 className="text-2xl font-bold mb-4">Checkout 🧾</h1>

      {/* Cart Summary */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Order Summary</h2>
        {cartItems.length === 0 ? (
          <p className="text-gray-600">No items in cart.</p>
        ) : (
          <ul className="space-y-4">
            {cartItems.map((item, index) => (
              <li key={index} className="flex items-center gap-4 bg-white p-4 rounded shadow">
                <img
                  src={`http://localhost:5000/${item.image}`}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-700">${item.price}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 text-sm text-gray-700">
          <p><strong>Subtotal:</strong> ${subtotal.toFixed(2)}</p>
          <p><strong>Shipping:</strong> ${shippingFee.toFixed(2)}</p>
          <p><strong>Total:</strong> ${total.toFixed(2)}</p>
        </div>
      </div>

      {/* Shipping Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-xl font-semibold">Shipping Details</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-4 py-2"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-4 py-2"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-4 py-2"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-4 py-2"
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition w-full"
        >
          Place Order
        </button>
      </form>

      {/* ✅ Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center max-w-sm w-full animate-fade-in">
            <h2 className="text-xl font-bold text-green-600 mb-2">Order Placed ✅</h2>
            <p className="text-gray-700">Thank you, {formData.name}!</p>
            <p className="text-sm text-gray-500">Redirecting to orders...</p>
          </div>
        </div>
      )}
            </div>
            </>
  );
}

export default Checkout;