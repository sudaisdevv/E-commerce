import React, { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from '../Components/Header';
import sideImage from 'D:/All Main Data/React InternShip Projects/Week 3/Admin/src/assets/sideImg.jpg';

function AddProduct() {
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [countInStock, setCountInStock] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !image || !category || !description || !price || !countInStock) {
      return toast.error("Please fill all fields");
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', image);
    formData.append('category', category);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('countInStock', countInStock);

    try {
      await axios.post('http://localhost:5000/api/products/add', formData);
      toast.success("Product added successfully");

      // Reset form
      setName('');
      setImage(null);
      setCategory('');
      setDescription('');
      setPrice('');
      setCountInStock('');
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("Failed to add product");
    }
  };

  return (
    <>
      <Header />
      <br /> <br />
      <h1 className="text-5xl font-bold mb-4 mt-4 m-auto text-center">Add Product Details</h1>
      <div className="w-full max-w-6xl m-auto p-4 flex flex-col lg:flex-row justify-between items-center gap-8">
        <ToastContainer position="top-center" />
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-1/2 bg-white p-8 rounded-lg shadow-md space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-black font-semibold mb-2">Product Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-black px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-black font-semibold mb-2">Category</label>
            <input
              type="text"
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-black px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-black font-semibold mb-2">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full text-black px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div>
            <label htmlFor="price" className="block text-black font-semibold mb-2">Price</label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full text-black px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="countInStock" className="block text-black font-semibold mb-2">Stock Quantity</label>
            <input
              type="number"
              id="countInStock"
              value={countInStock}
              onChange={(e) => setCountInStock(e.target.value)}
              className="w-full text-black px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="image" className="block text-black font-semibold mb-2">Product Image</label>
            <input
              type="file"
              id="image"
              onChange={(e) => setImage(e.target.files[0])}
              accept="image/*"
              className="w-full text-black px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
            {image && (
              <p className="mt-2 text-sm text-gray-600">Selected file: {image.name}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold"
          >
            Add Product
          </button>
        </form>
        <div className="img rounded-2xl overflow-hidden w-full lg:w-[400px] flex justify-center items-center">
          <img
            src={sideImage}
            className="w-full h-auto max-h-[400px] object-cover"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

export default AddProduct;