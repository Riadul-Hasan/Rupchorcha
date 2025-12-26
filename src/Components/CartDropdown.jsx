// import React, { useEffect, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
// import { IoClose } from 'react-icons/io5';
// import { useCart } from '../contexts/CartProvider';

// const CartDropdown = () => {
//   const {
//     cart,
//     cartVisible,
//     setCartVisible,
//     removeFromCart,
//     updateQuantity,
//     getCartTotal,
//     getTotalSavings,
//     cartCount
//   } = useCart();

//   const dropdownRef = useRef(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         // Don't close if clicking on cart icon (handled by Navbar)
//         if (!event.target.closest('.cart-icon')) {
//           setCartVisible(false);
//         }
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, [setCartVisible]);

//   if (!cartVisible) return null;

//   return (
//     <div className="fixed inset-0 z-[9999] bg-black/20" onClick={() => setCartVisible(false)}>
//       <div 
//         ref={dropdownRef}
//         className="absolute top-20 right-4 md:right-12 w-full max-w-md bg-white shadow-2xl rounded-lg overflow-hidden animate-slideIn"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Header */}
//         <div className="bg-[#F5EEE7] p-6 flex justify-between items-center border-b">
//           <div className="flex items-center gap-3">
//             <FiShoppingBag className="text-2xl text-gray-800" />
//             <h3 className="text-xl font-light tracking-wider text-gray-900">
//               Your Cart ({cartCount})
//             </h3>
//           </div>
//           <button
//             onClick={() => setCartVisible(false)}
//             className="text-gray-500 hover:text-gray-800 transition-colors"
//           >
//             <IoClose className="text-2xl" />
//           </button>
//         </div>

//         {/* Cart Items */}
//         <div className="max-h-[400px] overflow-y-auto">
//           {cart.length === 0 ? (
//             <div className="p-12 text-center">
//               <FiShoppingBag className="text-5xl text-gray-300 mx-auto mb-4" />
//               <p className="text-gray-600 mb-2">Your cart is empty</p>
//               <p className="text-sm text-gray-500">Add some products to get started!</p>
//             </div>
//           ) : (
//             <div className="divide-y">
//               {cart.map((item) => (
//                 <div key={`${item.id}-${item.size}`} className="p-6 hover:bg-gray-50 transition-colors">
//                   <div className="flex gap-4">
//                     {/* Product Image */}
//                     <div className="w-20 h-20 flex-shrink-0">
//                       <img
//                         src={item.image}
//                         alt={item.name}
//                         className="w-full h-full object-cover rounded"
//                         onError={(e) => {
//                           e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60";
//                         }}
//                       />
//                     </div>

//                     {/* Product Details */}
//                     <div className="flex-1">
//                       <div className="flex justify-between">
//                         <div>
//                           <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-1">
//                             {item.name}
//                           </h4>
//                           <p className="text-xs text-gray-500 mb-2">{item.size}</p>
//                           <p className="text-gray-900 font-medium">
//                             ${item.price.toFixed(2)}
//                             {item.originalPrice && (
//                               <span className="text-gray-500 line-through text-sm ml-2">
//                                 ${item.originalPrice.toFixed(2)}
//                               </span>
//                             )}
//                           </p>
//                         </div>
                        
//                         {/* Remove Button */}
//                         <button
//                           onClick={() => removeFromCart(item.id, item.size)}
//                           className="text-gray-400 hover:text-red-500 transition-colors"
//                         >
//                           <FiTrash2 className="text-lg" />
//                         </button>
//                       </div>

//                       {/* Quantity Control */}
//                       <div className="flex items-center justify-between mt-4">
//                         <div className="flex items-center border border-gray-300 rounded">
//                           <button
//                             onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
//                             className="px-3 py-1 text-gray-600 hover:text-gray-900"
//                           >
//                             -
//                           </button>
//                           <span className="px-3 py-1 text-gray-900">{item.quantity}</span>
//                           <button
//                             onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
//                             className="px-3 py-1 text-gray-600 hover:text-gray-900"
//                           >
//                             +
//                           </button>
//                         </div>
//                         <p className="font-medium text-gray-900">
//                           ${(item.price * item.quantity).toFixed(2)}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Footer with Totals */}
//         {cart.length > 0 && (
//           <div className="border-t bg-gray-50">
            

//             {/* Totals */}
//             <div className="p-6">
//               <div className="flex justify-between items-center mb-6">
//                 <div>
//                   <p className="text-gray-600">Subtotal</p>
//                   <p className="text-sm text-gray-500">Shipping calculated at checkout</p>
//                 </div>
//                 <p className="text-2xl font-light text-gray-900">
//                   ${getCartTotal().toFixed(2)}
//                 </p>
//               </div>

//               {/* Actions */}
//               <div className="space-y-3">
//                 <Link
//                   to="/cart"
//                   onClick={() => setCartVisible(false)}
//                   className="block w-full py-3 border-2 border-gray-900 text-gray-900 text-center uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors"
//                 >
//                   View Cart
//                 </Link>
//                 <Link
//                   to="/checkout"
//                   onClick={() => setCartVisible(false)}
//                   className="block w-full py-3 bg-gray-900 text-white text-center uppercase tracking-wider hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
//                 >
//                   Checkout
//                   <FiArrowRight />
//                 </Link>
//               </div>

//               {/* Free Shipping Progress */}
//               <div className="mt-6 pt-6 border-t">
//                 <div className="flex justify-between text-sm text-gray-600 mb-2">
//                   <span>Free shipping on orders over $120</span>
//                   <span>
//                     ${getCartTotal().toFixed(2)} / $120
//                   </span>
//                 </div>
//                 <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//                   <div
//                     className="h-full bg-[#ffa9a2] transition-all duration-500"
//                     style={{ width: `${Math.min((getCartTotal() / 120) * 100, 100)}%` }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CartDropdown;


import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { IoClose } from 'react-icons/io5';
import { useCart } from '../contexts/CartProvider';

const CartDropdown = () => {
  const {
    cart,
    cartVisible,
    setCartVisible,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    // Remove getTotalSavings since it doesn't exist
    cartCount
  } = useCart();

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // Don't close if clicking on cart icon (handled by Navbar)
        if (!event.target.closest('.cart-icon')) {
          setCartVisible(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setCartVisible]);

  if (!cartVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/20" onClick={() => setCartVisible(false)}>
      <div 
        ref={dropdownRef}
        className="absolute top-20 right-4 md:right-12 w-full max-w-md bg-white shadow-2xl rounded-lg overflow-hidden animate-slideIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#F5EEE7] p-6 flex justify-between items-center border-b">
          <div className="flex items-center gap-3">
            <FiShoppingBag className="text-2xl text-gray-800" />
            <h3 className="text-xl font-light tracking-wider text-gray-900">
              Your Cart ({cartCount})
            </h3>
          </div>
          <button
            onClick={() => setCartVisible(false)}
            className="text-gray-500 hover:text-gray-800 transition-colors"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="max-h-[400px] overflow-y-auto">
          {cart.length === 0 ? (
            <div className="p-12 text-center">
              <FiShoppingBag className="text-5xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Your cart is empty</p>
              <p className="text-sm text-gray-500">Add some products to get started!</p>
            </div>
          ) : (
            <div className="divide-y">
              {cart.map((item) => (
                <div key={`${item.id}-${item.size}`} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60";
                        }}
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-1">
                            {item.name}
                          </h4>
                          {/* Remove size if not in your cart items */}
                          {/* <p className="text-xs text-gray-500 mb-2">{item.size}</p> */}
                          <p className="text-gray-900 font-medium">
                            ₹{item.price?.toFixed(2) || '0.00'}
                            {/* Remove original price if not present */}
                            {/* {item.originalPrice && (
                              <span className="text-gray-500 line-through text-sm ml-2">
                                ${item.originalPrice.toFixed(2)}
                              </span>
                            )} */}
                          </p>
                        </div>
                        
                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)} // Remove size parameter if not needed
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <FiTrash2 className="text-lg" />
                        </button>
                      </div>

                      {/* Quantity Control */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-gray-300 rounded">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)} // Remove size parameter
                            className="px-3 py-1 text-gray-600 hover:text-gray-900"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 text-gray-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)} // Remove size parameter
                            className="px-3 py-1 text-gray-600 hover:text-gray-900"
                          >
                            +
                          </button>
                        </div>
                        <p className="font-medium text-gray-900">
                          ₹{((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Totals */}
        {cart.length > 0 && (
          <div className="border-t bg-gray-50">
            {/* REMOVE SAVINGS SECTION OR ADD CONDITIONAL CHECK */}
            
            {/* Totals */}
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-gray-600">Subtotal</p>
                  <p className="text-sm text-gray-500">Shipping calculated at checkout</p>
                </div>
                <p className="text-2xl font-light text-gray-900">
                  ₹{getCartTotal().toFixed(2)}
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Link
                  to="/cart"
                  onClick={() => setCartVisible(false)}
                  className="block w-full py-3 border-2 border-gray-900 text-gray-900 text-center uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors"
                >
                  View Cart
                </Link>
                <Link
                  to="/checkout"
                  onClick={() => setCartVisible(false)}
                  className="block w-full py-3 bg-gray-900 text-white text-center uppercase tracking-wider hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                >
                  Checkout
                  <FiArrowRight />
                </Link>
              </div>

              {/* Free Shipping Progress */}
              <div className="mt-6 pt-6 border-t">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Free shipping on orders over ₹1200</span>
                  <span>
                    ₹{getCartTotal().toFixed(2)} / ₹1200
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#ffa9a2] transition-all duration-500"
                    style={{ width: `${Math.min((getCartTotal() / 1200) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDropdown;