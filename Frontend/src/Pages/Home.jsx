import React from 'react';
import Header from '../Components/Header';
import ProductList from '../Components/ProductList';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-xl font-semibold">Welcome to BuyNest Store</h1>
        <div className="space-x-4">
          {/* <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link> */}
          {/* <Link to="/profile" className="text-green-600 hover:underline">
            Profile
          </Link> */}
        </div>
      </div>

      <main className="px-4 py-6">
        <ProductList />
      </main>
    </div>
  );
}

export default Home;