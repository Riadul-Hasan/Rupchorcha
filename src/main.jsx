// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import { RouterProvider } from 'react-router-dom'
// import { router } from './Router/Router.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <RouterProvider router={router}>

//     </RouterProvider>
//   </StrictMode>,
// )


import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './index.css';
import 'react-toastify/dist/ReactToastify.css';
import { CartProvider } from './contexts/CartProvider';
import { router } from './Router/Router';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CartProvider>
      <RouterProvider router={router} />

    </CartProvider>
  </React.StrictMode>
);