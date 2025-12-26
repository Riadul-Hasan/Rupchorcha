import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiLock, FiCheck, FiArrowLeft, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { FaCcVisa, FaCcMastercard, FaBarcode } from 'react-icons/fa';
import Headline from '../../Components/ReusableComponents/Headline';
import PageHeader from '../../Components/ReusableComponents/PageHeader';
import Swal from 'sweetalert2';
import { useCart } from '../../contexts/CartProvider';

const CheckoutPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { cart, clearCart, getCartTotal, getTotalSavings } = useCart();

    // State for checkout
    const [checkoutItems, setCheckoutItems] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderType, setOrderType] = useState('cart'); // 'cart' or 'single'

    // Form states
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        country: 'Bangladesh',
        saveInfo: false
    });

    // Payment states
    const [paymentMethod, setPaymentMethod] = useState('bkash');
    const [bkashNumber, setBkashNumber] = useState('');
    const [nagadNumber, setNagadNumber] = useState('');
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardName: ''
    });

    // Handle direct checkout from product page
    useEffect(() => {
        // Check if coming from product details page with single item
        if (location.state?.directCheckout) {
            const product = location.state.product;
            setCheckoutItems([product]);
            setOrderType('single');
        } else {
            // Otherwise checkout from cart
            setCheckoutItems(cart);
            setOrderType('cart');
        }
    }, [location, cart]);

    // Calculate totals
    const subtotal = checkoutItems.reduce((total, item) => {
        const price = item.price || item.priceCurrent || 0;
        const quantity = item.quantity || 1;
        return total + (price * quantity);
    }, 0);

    const shipping = subtotal > 1200 ? 0 : 150; // Free shipping above ₹1200
    const tax = subtotal * 0.05; // 5% tax
    const total = subtotal + shipping + tax - getTotalSavings();

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // Handle card input changes
    const handleCardChange = (e) => {
        const { name, value } = e.target;
        setCardDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Format card number with spaces
    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];

        for (let i = 0; i < match.length; i += 4) {
            parts.push(match.substring(i, i + 4));
        }

        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    // Validate form
    const validateForm = () => {
        const { firstName, lastName, email, phone, address, city, zipCode } = formData;

        if (!firstName || !lastName) {
            Swal.fire('Error', 'Please enter your full name', 'error');
            return false;
        }

        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            Swal.fire('Error', 'Please enter a valid email', 'error');
            return false;
        }

        if (!phone || phone.length < 10) {
            Swal.fire('Error', 'Please enter a valid phone number', 'error');
            return false;
        }

        if (!address || !city || !zipCode) {
            Swal.fire('Error', 'Please complete your address details', 'error');
            return false;
        }

        // Validate payment details
        if (paymentMethod === 'bkash' && !bkashNumber) {
            Swal.fire('Error', 'Please enter your bKash number', 'error');
            return false;
        }

        if (paymentMethod === 'nagad' && !nagadNumber) {
            Swal.fire('Error', 'Please enter your Nagad number', 'error');
            return false;
        }

        if (paymentMethod === 'card') {
            if (!cardDetails.cardNumber || cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
                Swal.fire('Error', 'Please enter a valid 16-digit card number', 'error');
                return false;
            }
            if (!cardDetails.expiryDate || !/^\d{2}\/\d{2}$/.test(cardDetails.expiryDate)) {
                Swal.fire('Error', 'Please enter expiry date in MM/YY format', 'error');
                return false;
            }
            if (!cardDetails.cvv || cardDetails.cvv.length !== 3) {
                Swal.fire('Error', 'Please enter a valid 3-digit CVV', 'error');
                return false;
            }
            if (!cardDetails.cardName) {
                Swal.fire('Error', 'Please enter name on card', 'error');
                return false;
            }
        }

        return true;
    };

    // Handle payment submission
    const handlePayment = async () => {
        if (!validateForm()) return;

        setIsProcessing(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Create order object
            const orderData = {
                orderId: 'ORD' + Date.now(),
                customer: formData,
                items: checkoutItems,
                payment: {
                    method: paymentMethod,
                    amount: total,
                    transactionId: paymentMethod === 'card' ?
                        'CARD' + Math.random().toString(36).substr(2, 9).toUpperCase() :
                        paymentMethod === 'bkash' ? bkashNumber :
                            nagadNumber
                },
                shipping: {
                    address: formData.address,
                    city: formData.city,
                    zipCode: formData.zipCode,
                    cost: shipping
                },
                orderType,
                createdAt: new Date().toISOString()
            };

            // Save order to localStorage
            const orders = JSON.parse(localStorage.getItem('rupchorcha_orders') || '[]');
            orders.push(orderData);
            localStorage.setItem('rupchorcha_orders', JSON.stringify(orders));

            // Clear cart if checking out from cart
            if (orderType === 'cart') {
                clearCart();
            }

            // Show success message
            Swal.fire({
                icon: 'success',
                title: 'Payment Successful!',
                html: `
          <div class="text-center">
            <p class="text-lg mb-2">Thank you for your purchase!</p>
            <p class="text-sm text-gray-600 mb-4">Order ID: <strong>${orderData.orderId}</strong></p>
            ${paymentMethod === 'bkash' || paymentMethod === 'nagad' ? `
              <div class="bg-yellow-50 p-3 rounded-lg text-sm mb-4">
                <p class="font-semibold">Payment Instructions:</p>
                <p>1. Complete payment to ${paymentMethod.toUpperCase()}</p>
                <p>2. Keep this transaction ID: <strong>${orderData.payment.transactionId}</strong></p>
              </div>
            ` : ''}
          </div>
        `,
                confirmButtonText: 'View Order Details',
                showCancelButton: true,
                cancelButtonText: 'Continue Shopping'
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate(`/order/${orderData.orderId}`);
                } else {
                    navigate('/products');
                }
            });

        } catch (error) {
            Swal.fire('Error', 'Payment failed. Please try again.', 'error');
        } finally {
            setIsProcessing(false);
        }
    };

    // Get payment instructions
    const getPaymentInstructions = () => {
        switch (paymentMethod) {
            case 'bkash':
                return {
                    steps: [
                        'Dial *247# from your bKash registered number',
                        'Select "Send Money"',
                        'Enter Merchant Number: 01712345678',
                        `Enter Amount: ₹${total.toFixed(2)}`,
                        `Enter Reference: ${formData.phone}`,
                        'Enter your bKash PIN',
                        'Keep the transaction ID for verification'
                    ]
                };
            case 'nagad':
                return {
                    steps: [
                        'Dial *167# from your Nagad registered number',
                        'Select "Send Money"',
                        'Enter Merchant Number: 01712345678',
                        `Enter Amount: ₹${total.toFixed(2)}`,
                        'Enter your Nagad PIN',
                        'Keep the transaction ID for verification'
                    ]
                };
            default:
                return { steps: [] };
        }
    };

    if (checkoutItems.length === 0) {
        return (
            <div>
                <Headline />
                <PageHeader title="CHECKOUT"
                    breadcrumbs={[
                        { label: "Home", path: "/" },
                        { label: "Shop", path: "/shop" },
                        { label: "Cart", path: "/cart" },

                    ]} />
                <section className="min-h-screen py-20 px-4 bg-[#F5EEE7] text-center">
                    <h2 className="text-2xl text-gray-700 mb-4">No items to checkout</h2>
                    <button
                        onClick={() => navigate('/products')}
                        className="px-6 py-2 bg-gray-900 text-white hover:bg-gray-800"
                    >
                        Continue Shopping
                    </button>
                </section>
            </div>
        );
    }

    return (
        <div>
            <Headline />
            {/* <PageHeader /> */}
            <PageHeader title="CHECKOUT"
                breadcrumbs={[
                    { label: "Home", path: "/" },
                    { label: "Shop", path: "/products" },
                    { label: "Cart", path: "/cart" },

                ]} />

            <section className="min-h-screen py-12 px-4 md:px-8 bg-[#F5EEE7]">
                <div className="container mx-auto max-w-6xl">
                    {/* Progress Bar */}
                    <div className="mb-12">
                        <div className="flex items-center justify-center mb-4">
                            <div className="flex items-center">
                                <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center">
                                    1
                                </div>
                                <div className="w-24 h-1 bg-gray-900 mx-2"></div>
                                <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center">
                                    2
                                </div>
                                <div className="w-24 h-1 bg-gray-900 mx-2"></div>
                                <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center">
                                    3
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="font-medium">Cart Review</span>
                            <span className="font-medium">Shipping & Payment</span>
                            <span className="font-medium">Confirmation</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Left Column - Shipping & Payment */}
                        <div className="lg:col-span-2">
                            {/* Customer Information */}
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <FiLock className="text-gray-900 text-xl" />
                                    <h2 className="text-xl font-light tracking-wider text-gray-900">
                                        Customer Information
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">First Name *</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">Last Name *</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label className="block text-sm text-gray-700 mb-2">Shipping Address *</label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">City *</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">ZIP Code *</label>
                                        <input
                                            type="text"
                                            name="zipCode"
                                            value={formData.zipCode}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-700 mb-2">Country</label>
                                        <select
                                            name="country"
                                            value={formData.country}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                        >
                                            <option>Bangladesh</option>
                                            <option>India</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="mt-6 flex items-center">
                                    <input
                                        type="checkbox"
                                        id="saveInfo"
                                        name="saveInfo"
                                        checked={formData.saveInfo}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 text-gray-900 focus:ring-gray-900 border-gray-300 rounded"
                                    />
                                    <label htmlFor="saveInfo" className="ml-2 text-sm text-gray-700">
                                        Save this information for next time
                                    </label>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <FiShield className="text-gray-900 text-xl" />
                                    <h2 className="text-xl font-light tracking-wider text-gray-900">
                                        Payment Method
                                    </h2>
                                </div>

                                {/* Payment Options */}
                                <div className="space-y-4 mb-6">
                                    {/* bKash */}
                                    <div className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'bkash' ? 'border-[#e2136e] bg-pink-50' : 'border-gray-300'}`}
                                        onClick={() => setPaymentMethod('bkash')}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="text-3xl text-[#e2136e]" Bkash />
                                                <div>
                                                    <h3 className="font-medium text-gray-900">bKash</h3>
                                                    <p className="text-sm text-gray-600">Mobile Banking</p>
                                                </div>
                                            </div>
                                            {paymentMethod === 'bkash' && <FiCheck className="text-green-600 text-xl" />}
                                        </div>

                                        {paymentMethod === 'bkash' && (
                                            <div className="mt-4">
                                                <label className="block text-sm text-gray-700 mb-2">bKash Number *</label>
                                                <input
                                                    type="tel"
                                                    value={bkashNumber}
                                                    onChange={(e) => setBkashNumber(e.target.value)}
                                                    placeholder="01XXXXXXXXX"
                                                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                                />
                                                <div className="mt-3 text-sm text-gray-600">
                                                    {getPaymentInstructions().steps.map((step, index) => (
                                                        <p key={index} className="mb-1">{step}</p>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Nagad */}
                                    <div className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'nagad' ? 'border-[#e82c4d] bg-red-50' : 'border-gray-300'}`}
                                        onClick={() => setPaymentMethod('nagad')}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="text-3xl text-[#e82c4d]" Nagad />
                                                <div>
                                                    <h3 className="font-medium text-gray-900">Nagad</h3>
                                                    <p className="text-sm text-gray-600">Mobile Banking</p>
                                                </div>
                                            </div>
                                            {paymentMethod === 'nagad' && <FiCheck className="text-green-600 text-xl" />}
                                        </div>

                                        {paymentMethod === 'nagad' && (
                                            <div className="mt-4">
                                                <label className="block text-sm text-gray-700 mb-2">Nagad Number *</label>
                                                <input
                                                    type="tel"
                                                    value={nagadNumber}
                                                    onChange={(e) => setNagadNumber(e.target.value)}
                                                    placeholder="01XXXXXXXXX"
                                                    className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                                />
                                                <div className="mt-3 text-sm text-gray-600">
                                                    {getPaymentInstructions().steps.map((step, index) => (
                                                        <p key={index} className="mb-1">{step}</p>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Credit/Debit Card */}
                                    <div className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                                        onClick={() => setPaymentMethod('card')}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="flex gap-2">
                                                    <FaCcVisa className="text-2xl text-blue-900" />
                                                    <FaCcMastercard className="text-2xl text-red-600" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900">Credit/Debit Card</h3>
                                                    <p className="text-sm text-gray-600">Visa, Mastercard</p>
                                                </div>
                                            </div>
                                            {paymentMethod === 'card' && <FiCheck className="text-green-600 text-xl" />}
                                        </div>

                                        {paymentMethod === 'card' && (
                                            <div className="mt-4 space-y-4">
                                                <div>
                                                    <label className="block text-sm text-gray-700 mb-2">Card Number *</label>
                                                    <input
                                                        type="text"
                                                        name="cardNumber"
                                                        value={cardDetails.cardNumber}
                                                        onChange={(e) => {
                                                            const formatted = formatCardNumber(e.target.value);
                                                            handleCardChange({ target: { name: 'cardNumber', value: formatted } });
                                                        }}
                                                        placeholder="1234 5678 9012 3456"
                                                        maxLength="19"
                                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-sm text-gray-700 mb-2">Expiry Date *</label>
                                                        <input
                                                            type="text"
                                                            name="expiryDate"
                                                            value={cardDetails.expiryDate}
                                                            onChange={handleCardChange}
                                                            placeholder="MM/YY"
                                                            maxLength="5"
                                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm text-gray-700 mb-2">CVV *</label>
                                                        <input
                                                            type="password"
                                                            name="cvv"
                                                            value={cardDetails.cvv}
                                                            onChange={handleCardChange}
                                                            placeholder="123"
                                                            maxLength="3"
                                                            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-sm text-gray-700 mb-2">Name on Card *</label>
                                                    <input
                                                        type="text"
                                                        name="cardName"
                                                        value={cardDetails.cardName}
                                                        onChange={handleCardChange}
                                                        placeholder="John Doe"
                                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                                <h3 className="text-xl font-light tracking-wider text-gray-900 mb-6">
                                    Order Summary
                                </h3>

                                {/* Order Items */}
                                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                                    {checkoutItems.map((item) => {
                                        const price = item.price || item.priceCurrent || 0;
                                        const quantity = item.quantity || 1;
                                        return (
                                            <div key={item.id} className="flex gap-3 pb-4 border-b">
                                                <div className="w-16 h-16 flex-shrink-0">
                                                    <img
                                                        src={item.image || item.primaryImage}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover rounded"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</h4>
                                                    <p className="text-xs text-gray-500">Qty: {quantity}</p>
                                                    <p className="text-sm font-medium text-gray-900">₹{(price * quantity).toFixed(2)}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Price Breakdown */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="text-gray-900">₹{subtotal.toFixed(2)}</span>
                                    </div>
                                    {getTotalSavings() > 0 && (
                                        <div className="flex justify-between text-sm text-green-600">
                                            <span>Discount</span>
                                            <span>-₹{getTotalSavings().toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Shipping</span>
                                        <span className="text-gray-900">
                                            {shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Tax (5%)</span>
                                        <span className="text-gray-900">₹{tax.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t pt-3">
                                        <div className="flex justify-between text-lg font-medium">
                                            <span>Total</span>
                                            <span>₹{total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Security Badges */}
                                <div className="border-t pt-6 mb-6">
                                    <div className="flex items-center justify-center gap-6 text-gray-400">
                                        <div className="text-center">
                                            <FiLock className="text-2xl mx-auto mb-1" />
                                            <p className="text-xs">Secure Payment</p>
                                        </div>
                                        <div className="text-center">
                                            <FiShield className="text-2xl mx-auto mb-1" />
                                            <p className="text-xs">SSL Encrypted</p>
                                        </div>
                                        <div className="text-center">
                                            <FiTruck className="text-2xl mx-auto mb-1" />
                                            <p className="text-xs">Fast Delivery</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Place Order Button */}
                                <button
                                    onClick={handlePayment}
                                    disabled={isProcessing}
                                    className={`w-full py-4 bg-gray-900 text-white uppercase tracking-wider font-medium transition-all ${isProcessing ? 'opacity-70 cursor-not-allowed' : 'hover:bg-gray-800 hover:scale-[1.02]'}`}
                                >
                                    {isProcessing ? (
                                        <div className="flex items-center justify-center gap-2">
                                            <FiRefreshCw className="animate-spin" />
                                            Processing Payment...
                                        </div>
                                    ) : (
                                        `Pay ₹${total.toFixed(2)}`
                                    )}
                                </button>

                                <p className="text-xs text-gray-500 text-center mt-3">
                                    By completing your purchase, you agree to our Terms & Conditions
                                </p>

                                {/* Back to Cart */}
                                <button
                                    onClick={() => navigate(-1)}
                                    className="w-full mt-4 text-center text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    <FiArrowLeft className="inline mr-2" />
                                    Back to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CheckoutPage;