import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';
import { FaUser } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";

function Header() {
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleSearch = () => {
    if (searchText.trim() !== '') {
      navigate(`/products?q=${searchText}`);
    }
  };

  const handleUserIconClick = () => {
    if (token) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="main-header pt-1">
      <div className="nav-bar mt-5 px-3 bg-white h-[70px] w-[70%] m-auto flex justify-between items-center rounded-lg shadow-lg">
        <div className="logo">
          <img src={logo} alt="BuyNest Logo" />
        </div>

        <nav className="w-[50%]">
          <ul className="rounded-lg w-[90%] px-8 py-4 m-auto flex justify-between items-center">
            <li className="text-slate-700 font-semibold hover:text-slate-900 cursor-pointer transition" onClick={() => navigate('/')}>
              Home
            </li>
            <li className="text-slate-700 font-semibold hover:text-slate-900 cursor-pointer transition" onClick={() => navigate('/cart')}>
              Cart 🛒
            </li>
            <li className="text-slate-700 font-semibold hover:text-slate-900 cursor-pointer transition" onClick={() => navigate('/checkout')}>
              Checkout
            </li>

            {/* ✅ Orders for authenticated users */}
            {token && (
              <li className="text-slate-700 font-semibold hover:text-slate-900 cursor-pointer transition" onClick={() => navigate('/orders')}>
                Orders 📦
              </li>
            )}

            {/* ✅ Login/Profile toggle */}
            {token ? (
              <li className="text-slate-700 font-semibold hover:text-red-600 cursor-pointer transition" onClick={handleLogout}>
                Logout
              </li>
            ) : (
              <li className="text-2xl cursor-pointer" onClick={handleUserIconClick}>
                <FaUser />
              </li>
            )}
          </ul>
        </nav>
      </div>

      {/* 🔎 Search Bar */}
      <div className="search-div flex w-[40%] h-10 m-auto justify-center mt-10 rounded-xl overflow-hidden">
        <CiSearch
          className="text-black bg-white h-full text-2xl cursor-pointer"
          onClick={handleSearch}
        />
        <input
          type="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="search-input w-full h-full px-2 rounded-xl"
          placeholder="Search products..."
        />
      </div>

      <h1 className="text-white text-9xl font-bold flex justify-center mt-[200px]">
        BuyNest
      </h1>
    </div>
  );
}

export default Header;