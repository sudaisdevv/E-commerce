import React from 'react'
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'
function Header() {
    return (
    <div className=" main-header pt-1">
        <div className="nav-bar mt-5 px-3 bg-white h-[70px] w-[70%] m-auto flex justify-between items-center rounded-lg shadow-lg">
            <div className="logo">
                <img src={logo} alt="" />
            </div>
             <nav className=" w-[50%] ">
            <ul className=" rounded-lg w-[90%] px-8 py-4  m-auto  flex justify-between items-center ">
                <li className="text-slate-700 font-semibold hover:text-slate-900 cursor-pointer transition"><Link to="/">Admin Home</Link></li>
                <li className="text-slate-700 font-semibold hover:text-slate-900 cursor-pointer transition"><Link to="/addProduct">Add Product</Link></li>
                <li className="text-slate-700 font-semibold hover:text-slate-900 cursor-pointer transition"><Link to="/orders">Orders</Link></li>
            </ul>
            </nav>
            
        </div>
        <h1 className='text-white text-9xl  font-bold flex justify-center mt-[200px]'>BuyNest</h1>
    </div>
)
}

export default Header