import React, { useContext } from 'react';
import { OrderContext } from '../context/OrderContext';
import Header from './Header';

export default function Orders() {
  const { orders } = useContext(OrderContext);

  const handleUpdate = (index) => {
    console.log(`Update Order #${index + 1}`);
    // TODO: open modal or route to update form
  };

  const handleDelete = (index) => {
    console.log(`Delete Order #${index + 1}`);
    // TODO: remove order from state or backend
  };

    return (
        <>
      <Header />
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Your Placed Orders 📦</h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-600">No orders placed yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {orders.map((order, i) => (
            <div key={i} className="bg-white border rounded-lg shadow-lg p-5">
              <h3 className="text-xl font-bold text-green-700 mb-2">Order #{i + 1}</h3>

              <div className="space-y-2 text-sm text-gray-700">
                <p><strong>Name:</strong> {order.customer.name}</p>
                <p><strong>Email:</strong> {order.customer.email}</p>
                <p><strong>Phone:</strong> {order.customer.phone}</p>
                <p><strong>Address:</strong> {order.customer.address}</p>
                <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold mb-2 text-slate-800">Items:</h4>
                <ul className="list-disc ml-6 text-sm text-slate-600">
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.name} x{item.quantity || 1}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ✅ Action Buttons */}
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => handleUpdate(i)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(i)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
            </div>
            </>
  );
}