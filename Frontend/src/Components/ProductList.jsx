import axios from 'axios';
import { useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q');
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = query
          ? `http://localhost:5000/api/products/search?q=${query}`
          : 'http://localhost:5000/api/products/';
        const res = await axios.get(url);
        setProducts(res.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, [query]);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`🛒 "${product.name}" added to cart!`, {
      position: 'top-right',
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'colored',
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <ToastContainer />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length === 0 ? (
          <p className="col-span-full text-center text-gray-600">No products found.</p>
        ) : (
          products.map((product) => (
            <div key={product._id} className="bg-white rounded-lg shadow p-4 flex flex-col justify-between">
              <div>
                <img
                  src={`http://localhost:5000/${product.image}`}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded bg-fixed"
                />
                <h2 className="text-xl font-bold mt-4">{product.name}</h2>
                <p className="text-sm text-black mb-2">{product.category}</p>
                <p className="text-gray-700">{product.description}</p>
                <div className="mt-2 flex justify-between items-center text-sm text-gray-800">
                  <span><strong>Price:</strong> ${product.price}</span>
                  <span><strong>Stock:</strong> {product.countInStock}</span>
                </div>
              </div>
              <button
                onClick={() => handleAddToCart(product)}
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition w-[150px]"
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductList;