import React from 'react'
import Header from '../Components/Header'
import AddProduct from './AddProduct'
import ProductList from '../Components/ProductList'
import { Outlet } from 'react-router-dom';
 


function AdminHome() {
  return (
    <>
      <Header />
      <ProductList/>
    <Outlet />
    </>
    
  )
}

export default AdminHome