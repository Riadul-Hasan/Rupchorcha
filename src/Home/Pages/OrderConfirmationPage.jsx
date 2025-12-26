import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiCheckCircle, FiTruck, FiPackage, FiHome, FiShoppingBag } from 'react-icons/fi';
import Headline from '../../Components/ReusableComponents/Headline';
import PageHeader from '../../Components/ReusableComponents/PageHeader';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch order from localStorage
    const orders = JSON.parse(localStorage.getItem('rupchorcha_orders') || '[]');
    const foundOrder = orders.find(o => o.orderId === orderId);
    
    if (foundOrder) {
      setOrder(foundOrder);
    }
    setLoading(false);
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5EEE7] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          <p className="mt-2 text-gray-700">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div>
        <Headline />
        <PageHeader />
        <section className="min-h-screen py-20 px-4 bg-[#F5EEE7] text-center">
          <h2 className="text-2xl text-gray-700 mb-4">Order not found</h2>
          <Link to="/" className="px-6 py-2 bg-gray-900 text-white hover:bg-gray-800">
            Back to Home
          </Link>
        </section>
      </div>
    );
  }

  const orderDate = new Date(order.createdAt);
  const estimatedDelivery = new Date(orderDate);
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7); // 7 days delivery

  return (
    <div>
      <Headline />
      <PageHeader />

      <section className="min-h-screen py-12 px-4 md:px-8 bg-[#F5EEE7]">
        <div className="container mx-auto max-w-7xl">
          {/* Success Message */}
          <div className="text-center mb-12">
            <FiCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-light tracking-wider text-gray-900 mb-2">
              Order Confirmed!
            </h1>
            <p className="text-gray-600 mb-2">
              Thank you for your purchase, {order.customer.firstName}!
            </p>
            <p className="text-sm text-gray-500">
              Order ID: <strong className="text-gray-900">{orderId}</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Order Details */}
            <div className="lg:col-span-2">
              {/* Order Status */}
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-xl font-light tracking-wider text-gray-900 mb-6">
                  Order Status
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <FiCheckCircle className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Payment Confirmed</p>
                      <p className="text-sm text-gray-500">{orderDate.toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <FiPackage className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Processing Order</p>
                      <p className="text-sm text-gray-500">Preparing for shipment</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <FiTruck className="text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Estimated Delivery</p>
                      <p className="text-sm text-gray-500">
                        {estimatedDelivery.toLocaleDateString()} (5-7 business days)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-light tracking-wider text-gray-900 mb-6">
                  Order Items
                </h2>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b last:border-0">
                      <div className="w-20 h-20 flex-shrink-0">
                        <img
                          src={item.image || item.primaryImage}
                          alt={item.name}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">Quantity: {item.quantity || 1}</p>
                        <p className="text-gray-900 font-medium">
                          ₹{((item.price || item.priceCurrent || 0) * (item.quantity || 1)).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                {/* Customer Info */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <FiHome className="text-gray-900" />
                    <h3 className="text-lg font-light text-gray-900">Shipping Address</h3>
                  </div>
                  <div className="text-sm text-gray-700">
                    <p className="font-medium">{order.customer.firstName} {order.customer.lastName}</p>
                    <p>{order.customer.address}</p>
                    <p>{order.customer.city}, {order.customer.zipCode}</p>
                    <p>{order.customer.country}</p>
                    <p className="mt-2">📱 {order.customer.phone}</p>
                    <p>✉️ {order.customer.email}</p>
                  </div>
                </div>

                {/* Payment Info */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <FiShoppingBag className="text-gray-900" />
                    <h3 className="text-lg font-light text-gray-900">Payment Details</h3>
                  </div>
                  <div className="text-sm text-gray-700">
                    <p className="font-medium">Method: {order.payment.method.toUpperCase()}</p>
                    <p>Amount: ₹{order.payment.amount.toFixed(2)}</p>
                    {order.payment.transactionId && (
                      <p>Transaction ID: {order.payment.transactionId}</p>
                    )}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="border-t pt-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="text-gray-900">
                        ₹{order.items.reduce((sum, item) => {
                          return sum + ((item.price || item.priceCurrent || 0) * (item.quantity || 1));
                        }, 0).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Shipping</span>
                      <span className="text-gray-900">
                        {order.shipping.cost === 0 ? 'FREE' : `₹${order.shipping.cost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between text-lg font-medium">
                        <span>Total</span>
                        <span>₹{order.payment.amount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 space-y-3">
                  <Link
                    to="/products"
                    className="block w-full py-3 border-2 border-gray-900 text-gray-900 text-center uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-colors"
                  >
                    Continue Shopping
                  </Link>
                  <button
                    onClick={() => window.print()}
                    className="block w-full py-3 bg-transparent border border-gray-300 text-gray-900 text-center uppercase tracking-wider hover:bg-gray-100 transition-colors"
                  >
                    Print Receipt
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Support Section */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Need help with your order?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+8801712345678" className="px-6 py-2 bg-gray-900 text-white hover:bg-gray-800">
                Call Support: +880 1712 345678
              </a>
              <a href="mailto:support@rupchorcha.com" className="px-6 py-2 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white">
                Email Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderConfirmationPage;