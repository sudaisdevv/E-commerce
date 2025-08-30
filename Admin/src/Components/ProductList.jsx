import axios from 'axios';
import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products/');
      setProducts(response.data);
    } catch {
      toast.error("Failed to fetch products");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleEdit = (product) => {
    setEditProduct(product);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (let key in editProduct) {
      if (editProduct[key]) formData.append(key, editProduct[key]);
    }

    try {
      await axios.put(`http://localhost:5000/api/products/${editProduct._id}`, formData);
      toast.success("Product updated");
      setEditProduct(null);
      fetchProducts();
    } catch {
      toast.error("Update failed");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setEditProduct((prev) => ({ ...prev, image: e.target.files[0] }));
  };

  return (
    <>
      <h1 className="text-5xl font-bold mb-4 mt-4 m-auto text-center">Product List</h1>
      <ToastContainer position="top-center" />
      <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="bg-white rounded-lg shadow p-4">
            <img
              src={`http://localhost:5000/${product.image}`}
              alt={product.name}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="text-xl text-black font-bold mt-4">{product.name}</h2>
            <p className="text-sm text-black mb-2">Category: {product.category}</p>
            <p className="text-gray-700">{product.description}</p>
            <div className="mt-2 flex justify-between text-sm text-gray-800">
              <span><strong>Price:</strong> ${product.price}</span>
              <span><strong>Stock:</strong> {product.countInStock}</span>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleDelete(product._id)}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
              <button
                onClick={() => handleEdit(product)}
                className="bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🛠️ Edit Modal with Labels */}
      {editProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <form
            onSubmit={handleUpdateSubmit}
            className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4"
          >
            <h2 className="text-xl font-bold text-center mb-4">Edit Product</h2>

            <div>
              <label htmlFor="name" className="block text-black font-semibold mb-1">Name</label>
              <input
                id="name"
                name="name"
                value={editProduct.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded text-black"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-black font-semibold mb-1">Category</label>
              <input
                id="category"
                name="category"
                value={editProduct.category}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded text-black"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-black font-semibold mb-1">Description</label>
              <textarea
                id="description"
                name="description"
                value={editProduct.description}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded text-black"
              />
            </div>

            <div>
              <label htmlFor="price" className="block text-black font-semibold mb-1">Price</label>
              <input
                id="price"
                name="price"
                type="number"
                value={editProduct.price}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded text-black"
              />
            </div>

            <div>
              <label htmlFor="countInStock" className="block text-black font-semibold mb-1">Stock Quantity</label>
              <input
                id="countInStock"
                name="countInStock"
                type="number"
                value={editProduct.countInStock}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded text-black"
              />
            </div>

            <div>
              <label htmlFor="image" className="block text-black font-semibold mb-1">Product Image</label>
              <input
                id="image"
                type="file"
                onChange={handleFileChange}
                className="w-full px-4 py-2 border rounded text-black"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">Save</button>
              <button type="button" onClick={() => setEditProduct(null)} className="bg-gray-400 text-white px-4 py-2 rounded w-full">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default ProductList;