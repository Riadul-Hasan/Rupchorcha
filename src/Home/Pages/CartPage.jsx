

import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../../contexts/CartProvider';
import Headline from '../../Components/ReusableComponents/Headline';
import PageHeader from '../../Components/ReusableComponents/PageHeader';
import InstagramSection from '../HomeComponents/InstagramSection';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal, getTotalSavings } = useCart();

  // Helper function to safely get price
  const getItemPrice = (item) => {
    return item.price || item.priceCurrent || 0;
  };

  // Helper function to safely get quantity
  const getItemQuantity = (item) => {
    return item.quantity || 1;
  };

  // Calculate item total safely
  const getItemTotal = (item) => {
    const price = getItemPrice(item);
    const quantity = getItemQuantity(item);
    return price * quantity;
  };

  return (
    <div>
      <Headline />
      <PageHeader title="CART"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Shop", path: "/products" },
          
        ]} />

      <section className="min-h-screen py-12 px-4 md:px-0  bg-[#F5EEE7]">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <Link to="/products" className="inline-flex items-center text-gray-600 hover:text-gray-900">
              <FiArrowLeft className="mr-2" />
              Continue Shopping
            </Link>
          </div>

          <h1 className="text-3xl md:text-4xl font-light tracking-[0.1rem] text-gray-900 mb-12">
            Your Shopping Cart ({cart.length} items)
          </h1>

          {cart.length === 0 ? (
            <div className="text-center py-20">
              <FiShoppingBag className="text-6xl text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl text-gray-700 mb-4">Your cart is empty</h3>
              <p className="text-gray-600 mb-8">Add some products to get started!</p>
              <Link
                to="/products"
                className="inline-block px-8 py-3 bg-gray-900 text-white uppercase tracking-wider hover:bg-gray-800"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="space-y-6">
                    {cart.map((item) => {
                      const itemPrice = getItemPrice(item);
                      const itemQuantity = getItemQuantity(item);
                      const itemTotal = getItemTotal(item);

                      return (
                        <div key={item.id} className="flex gap-6 pb-6 border-b last:border-0">
                          <div className="w-32 h-32 flex-shrink-0">
                            <img
                              src={item.image || item.primaryImage}
                              alt={item.name}
                              className="w-full h-full object-cover rounded"
                              onError={(e) => {
                                e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60";
                              }}
                            />
                          </div>

                          <div className="flex-1">
                            <div className="flex justify-between">
                              <div>
                                <h3 className="text-lg font-medium text-gray-900 mb-1">{item.name}</h3>
                                {/* Only show size if it exists */}
                                {item.size && (
                                  <p className="text-sm text-gray-500 mb-2">{item.size}</p>
                                )}
                                <p className="text-gray-900 font-medium">
                                  ₹{itemPrice.toFixed(2)}
                                  {item.originalPrice && item.originalPrice > itemPrice && (
                                    <span className="text-gray-500 line-through text-sm ml-2">
                                      ₹{item.originalPrice.toFixed(2)}
                                    </span>
                                  )}
                                </p>
                              </div>

                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-gray-400 hover:text-red-500 h-fit"
                                title="Remove item"
                              >
                                <FiTrash2 className="text-xl" />
                              </button>
                            </div>

                            <div className="flex items-center justify-between mt-6">
                              <div className="flex items-center border border-gray-300 rounded">
                                <button
                                  onClick={() => updateQuantity(item.id, itemQuantity - 1)}
                                  className="px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                                  disabled={itemQuantity <= 1}
                                >
                                  -
                                </button>
                                <span className="px-4 py-2 text-gray-900 min-w-[40px] text-center">
                                  {itemQuantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, itemQuantity + 1)}
                                  className="px-4 py-2 text-gray-600 hover:text-gray-900"
                                >
                                  +
                                </button>
                              </div>

                              <p className="text-xl font-medium text-gray-900">
                                ₹{itemTotal.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 pt-8 border-t">
                    <button
                      onClick={clearCart}
                      className="px-4 py-2 text-gray-600 hover:text-red-600 transition-colors border border-gray-300 hover:border-red-600 rounded"
                    >
                      Clear Entire Cart
                    </button>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                  <h3 className="text-xl font-light tracking-wider text-gray-900 mb-6">
                    Order Summary
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-900">₹{getCartTotal().toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-₹{getTotalSavings().toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="text-gray-900">Calculated at checkout</span>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between text-lg font-medium">
                        <span>Total</span>
                        <span>₹{(getCartTotal() - getTotalSavings()).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Link
                      to="/checkout"
                      className="block w-full py-3 bg-gray-900 text-white text-center uppercase tracking-wider hover:bg-gray-800 transition-colors"
                    >
                      Proceed to Checkout
                    </Link>

                    <Link
                      to="/products"
                      className="block w-full py-3 border-2 border-gray-900 text-gray-900 text-center uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors"
                    >
                      Continue Shopping
                    </Link>
                  </div>

                  {/* Free Shipping Progress */}
                  <div className="mt-8 pt-8 border-t">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Free shipping on orders over ₹1200</span>
                      <span>₹{getCartTotal().toFixed(2)} / ₹1200</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#ffa9a2] transition-all duration-500"
                        style={{ width: `${Math.min((getCartTotal() / 1200) * 100, 100)}%` }}
                      />
                    </div>
                    {getCartTotal() < 1200 && (
                      <p className="text-sm text-gray-500 mt-2">
                        Add ₹{(1200 - getCartTotal()).toFixed(2)} more for free shipping!
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      <InstagramSection></InstagramSection>
    </div>
  );
};

export default CartPage;