import React from 'react'
import AdminHome from './Pages/AdminHome'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AddProduct from './Pages/AddProduct';


const router = createBrowserRouter([
  {
    path: '/',
    element: <AdminHome />
  },
  {
    path: '/addProduct',
    element: <AddProduct />
  }
])


function App() {
  return (
     <RouterProvider router={router} />
  )
}

export default App