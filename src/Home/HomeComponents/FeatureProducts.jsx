


import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const FeatureProducts = () => {
    const navigate = useNavigate();
    const [selectedProduct, setSelectedProduct] = useState(0);

    const products = [
        {
            id: 1,
            name: 'RADIANCE GLOW CREAM',
            subtitle: 'Velour Glow',
            price: '$65.00',
            originalPrice: '$85.00',
            image: 'https://images.unsplash.com/photo-1622618991227-412b19e4fef9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fHJhZGlhbmNlJTIwZ2xvdyUyMGNyZWFtfGVufDB8fDB8fHww',
            description: 'Luminous cream for radiant complexion',
            rating: 4.8
        },
        {
            id: 2,
            name: 'PURITY CLEANSER',
            subtitle: 'Pure Essence',
            price: '$65.00',
            originalPrice: '$85.00',
            image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'Gentle cleanser for pure skin',
            rating: 4.6
        },
        {
            id: 3,
            name: 'REVIVE ELIXIR SERUM',
            subtitle: 'Servim Luse',
            price: '$65.00',
            originalPrice: '$85.00',
            image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            description: 'Revitalizing serum for youthful skin',
            rating: 4.9
        },
        {
            id: 4,
            name: 'MINOUS LOTION',
            subtitle: 'Premium Moisture',
            price: '$65.00',
            originalPrice: '$85.00',
            image: 'https://images.unsplash.com/photo-1670832218724-3f1748502208?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1pbm91cyUyMGxvdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
            description: 'Hydrating lotion for smooth texture',
            rating: 4.7
        }
    ];

    const handleProductClick = (productId) => {
        setSelectedProduct(productId - 1);
    };

    const handleViewDetails = () => {
        navigate(`/product/${products[selectedProduct].id}`);
    };

    return (
        <section className="w-full h-[95vh] bg-[#f5eee7] overflow-hidden">
            <div className="flex flex-col lg:flex-row h-full">


                {/* Left Column - 50% - Products List */}
                <div className="lg:w-1/2 p-6 md:p-8 lg:p-10 xl:p-12 flex flex-col justify-center h-full">
                    <div className="max-w-2xl mx-auto w-full h-full flex flex-col justify-center">

                        {/* Top Content - Compact */}
                        <div className="mb-6 md:mb-8">
                            <h2 className="text-xs tracking-[0.2rem]  font-semibold  text-gray-500 mb-2">
                                OUR PICKS
                            </h2>
                            <p className="text-base md:text-4xl text-black tracking-[0.5rem] mb-4">
                                OUR FAVORITE PICKS
                            </p>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => navigate('/products')}
                                className="flex items-center gap-2 px-4 py-2.5 md:px-5 md:py-3 bg-black text-white  text-sm md:text-base font-medium hover:bg-gray-900 transition-colors duration-300"
                            >
                                VIEW ALL
                                <motion.span
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                >
                                    →
                                </motion.span>
                            </motion.button>
                        </div>

                        {/* Products List - Larger boxes with price on right */}
                        <div className="space-y-4 md:space-y-5">
                            {products.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.06 }}
                                    whileHover={{ x: 3 }}
                                    className={`p-4 md:p-5 rounded-xl cursor-pointer transition-all duration-200 ${selectedProduct === index
                                        ? 'bg-white shadow-md '
                                        : 'bg-transparent hover:bg-white/60'
                                        }`}
                                    onClick={() => setSelectedProduct(index)}
                                >
                                    <div className="flex items-center justify-between">
                                        {/* Left Side: Image and Text */}
                                        <div className="flex items-center gap-4 md:gap-5">
                                            {/* Product Image */}
                                            <div className="flex-shrink-0">
                                                <div className="w-14 h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 rounded-lg overflow-hidden">
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                                    />
                                                </div>
                                            </div>

                                            {/* Product Info */}
                                            <div className="min-w-0">
                                                {/* Subtitle */}
                                                <div className={`text-xs md:text-sm font-medium tracking-[0.2rem] mb-1 ${selectedProduct === index ? 'text-gray-700' : 'text-gray-500'
                                                    }`}>
                                                    {product.subtitle}
                                                </div>

                                                {/* Product Name */}
                                                <h3 className={`text-base md:text-lg font-medium tracking-[0.2rem] mb-1 ${selectedProduct === index ? 'text-black font-semibold' : 'text-gray-800'
                                                    }`}>
                                                    {product.name}
                                                </h3>

                                                {/* Rating */}
                                                <div className="flex items-center gap-1 mt-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar
                                                            key={i}
                                                            className={`text-xs md:text-sm ${i < Math.floor(product.rating)
                                                                ? selectedProduct === index
                                                                    ? 'text-yellow-500'
                                                                    : 'text-amber-400'
                                                                : 'text-gray-300'
                                                                }`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Side: Price */}
                                        <div className="text-right pl-4">
                                            <div className={`text-lg md:text-xl  ${selectedProduct === index ? 'text-black' : 'text-gray-900'
                                                }`}>
                                                {product.price}
                                            </div>
                                            <div className={`text-sm md:text-base line-through mt-1 ${selectedProduct === index ? 'text-gray-600' : 'text-gray-500'
                                                }`}>
                                                {product.originalPrice}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Selection Indicator - Shows only for selected product */}
                                    {selectedProduct === index && (
                                        <motion.div
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ duration: 0.3 }}
                                            className="h-0.5  mt-3"
                                        />
                                    )}
                                </motion.div>
                            ))}
                        </div>

                    </div>
                </div>

                {/* Right Column - 50% - Product Image */}
                <div className="lg:w-1/2 relative overflow-hidden h-auto lg:h-[80vh] mt-20 mx-20">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedProduct}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="absolute inset-0"
                        >
                            {/* Product Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={products[selectedProduct].image}
                                    alt={products[selectedProduct].name}
                                    className="w-full h-full object-cover"
                                />
                                {/* Very Low Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                            </div>

                            {/* Buttons Overlay - Bottom Position */}
                            <div className="absolute bottom-4 md:bottom-6 lg:bottom-8 left-0 right-0 flex justify-center px-4">
                                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full max-w-md">
                                    <motion.button
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2, duration: 0.4 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleViewDetails}
                                        className="px-4 py-2.5 md:px-5 md:py-3 bg-white text-black rounded-full text-sm md:text-base font-medium hover:bg-gray-100 transition-all duration-300 shadow-lg flex-1"
                                    >
                                        View Details
                                    </motion.button>
                                    <motion.button
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.3, duration: 0.4 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-4 py-2.5 md:px-5 md:py-3 bg-black text-white rounded-full text-sm md:text-base font-medium hover:bg-gray-800 transition-all duration-300 shadow-lg flex-1"
                                    >
                                        Add to Cart
                                    </motion.button>
                                </div>
                            </div>

                            {/* Product Indicator */}
                            <div className="absolute top-3 md:top-4 right-3 md:right-4">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.4, duration: 0.3 }}
                                    className="px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-black text-xs md:text-sm font-medium"
                                >
                                    {selectedProduct + 1} / {products.length}
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Dots - Above Buttons */}
                    <div className="absolute bottom-16 md:bottom-20 lg:bottom-24 left-1/2 transform -translate-x-1/2 flex gap-1.5 md:gap-2">
                        {products.map((_, index) => (
                            <motion.button
                                key={index}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setSelectedProduct(index)}
                                className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${selectedProduct === index
                                    ? 'bg-white'
                                    : 'bg-white/50'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureProducts;
