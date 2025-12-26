

// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { FaStar, FaSearch, FaShoppingCart, FaEye } from 'react-icons/fa';
// import { motion } from 'framer-motion';
// import Headline from '../Components/ReusableComponents/Headline';
// import PageHeader from '../Components/ReusableComponents/PageHeader';
// import InstagramSection from '../Home/HomeComponents/InstagramSection';
// import NewsletterSection from '../Home/HomeComponents/NewsletterSection';

// const ProductsPage = () => {
//     // API Base URL
//     const API_BASE_URL = 'https://rupchorcha-backend.vercel.app';

//     // Product Categories
//     const categories = [
//         { name: "FACE SERUMS", count: 0 },
//         { name: "HYDRATING MOISTURIZERS", count: 0 },
//         { name: "NATURAL FACE MASKS", count: 0 },
//         { name: "LIP CARE ESSENTIALS", count: 0 },
//         { name: "EYE CREAM & TREATMENTS", count: 0 },
//         { name: "MAKEUP REMOVERS", count: 0 }
//     ];

//     // Product Tags with filter functionality
//     const tags = [
//         { name: "GENTLE ON SKIN", filter: "gentle" },
//         { name: "DERMATOLOGIST", filter: "dermatologist" },
//         { name: "LONG-LASTING", filter: "lasting" },
//         { name: "VEGAN FRIENDLY", filter: "vegan" },
//         { name: "HYDRATION BOOST", filter: "hydration" },
//         { name: "ANTI-AGING CARE", filter: "anti-aging" }
//     ];

//     // State management
//     const [selectedCategory, setSelectedCategory] = useState("ALL");
//     const [priceRange, setPriceRange] = useState(2500);
//     const [visibleCount, setVisibleCount] = useState(6);
//     const [selectedTags, setSelectedTags] = useState([]);
//     const [searchQuery, setSearchQuery] = useState("");
//     const [sortBy, setSortBy] = useState("featured");
//     const [hoveredProductId, setHoveredProductId] = useState(null);
//     const [cart, setCart] = useState([]);
//     const [allProducts, setAllProducts] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [categoryCounts, setCategoryCounts] = useState({});

//     // Fetch products from backend on component mount
//     useEffect(() => {
//         fetchBackendProducts();
//     }, []);

//     // Fetch products from backend
//     const fetchBackendProducts = async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await fetch(`${API_BASE_URL}/api/products?limit=50`);

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const data = await response.json();

//             if (data.success && data.data) {
//                 // Transform backend products to match frontend structure
//                 const transformedProducts = data.data.map((product, index) => {
//                     // Check if product has numeric id (first 5 products)
//                     const productId = product.id || index + 1;
//                     const isFeatured = productId <= 5; // First 5 products are featured

//                     return {
//                         id: product._id || `product-${productId}`,
//                         slug: product.slug,
//                         name: product.name,
//                         price: product.price?.current || 0,
//                         originalPrice: product.price?.original || null,
//                         primaryImage: product.images?.primary || 
//                                      product.images?.gallery?.[0] || 
//                                      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D",
//                         secondaryImage: product.images?.secondary || 
//                                        product.images?.gallery?.[1] || 
//                                        product.images?.primary || 
//                                        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D",
//                         rating: product.rating || 4.5,
//                         category: product.category || "HYDRATING MOISTURIZERS",
//                         description: product.description || "Premium skincare product",
//                         productTags: product.tags || ["gentle", "dermatologist"],
//                         isFeatured: isFeatured, // Add featured flag for first 5 products
//                         featuredBadge: isFeatured ? "FEATURED" : null
//                     };
//                 });

//                 // Sort products: featured first (id 1-5), then others
//                 const sortedProducts = transformedProducts.sort((a, b) => {
//                     const aId = parseInt(a.id.split('-').pop()) || 0;
//                     const bId = parseInt(b.id.split('-').pop()) || 0;

//                     if (a.isFeatured && !b.isFeatured) return -1;
//                     if (!a.isFeatured && b.isFeatured) return 1;
//                     return aId - bId;
//                 });

//                 setAllProducts(sortedProducts);

//                 // Calculate category counts
//                 const counts = {};
//                 sortedProducts.forEach(product => {
//                     counts[product.category] = (counts[product.category] || 0) + 1;
//                 });
//                 setCategoryCounts(counts);

//                 console.log('Fetched backend products:', sortedProducts.length);
//                 console.log('Featured products:', sortedProducts.filter(p => p.isFeatured).length);
//             } else {
//                 throw new Error(data.message || 'Failed to fetch products');
//             }
//         } catch (error) {
//             console.error('Error fetching backend products:', error);
//             setError(error.message);
//             setAllProducts([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     // Sort products based on selected option
//     const sortProducts = (products) => {
//         const sorted = [...products];
//         switch (sortBy) {
//             case "price-low":
//                 return sorted.sort((a, b) => a.price - b.price);
//             case "price-high":
//                 return sorted.sort((a, b) => b.price - a.price);
//             case "rating":
//                 return sorted.sort((a, b) => b.rating - a.rating);
//             case "newest":
//                 return sorted.sort((a, b) => b.id - a.id);
//             default: // "featured" - Show featured products first, then others
//                 return sorted.sort((a, b) => {
//                     if (a.isFeatured && !b.isFeatured) return -1;
//                     if (!a.isFeatured && b.isFeatured) return 1;
//                     return b.rating - a.rating; // Then by rating
//                 });
//         }
//     };

//     // Filter products based on selected filters
//     const filteredProducts = allProducts.filter(product => {
//         // Filter by price
//         if (product.price > priceRange) return false;

//         // Filter by category
//         if (selectedCategory !== "ALL" && product.category !== selectedCategory) return false;

//         // Filter by tags (if any tags selected)
//         if (selectedTags.length > 0) {
//             // Check if product has any of the selected tag filters
//             const selectedTagFilters = selectedTags.map(tag => tag.filter);
//             const hasMatchingTag = product.productTags?.some(tag =>
//                 selectedTagFilters.includes(tag)
//             );
//             if (!hasMatchingTag) return false;
//         }

//         // Filter by search query
//         if (searchQuery) {
//             const query = searchQuery.toLowerCase();
//             const inName = product.name.toLowerCase().includes(query);
//             const inDescription = product.description.toLowerCase().includes(query);
//             const inCategory = product.category.toLowerCase().includes(query);
//             if (!inName && !inDescription && !inCategory) return false;
//         }

//         return true;
//     });

//     // Sort filtered products
//     const sortedProducts = sortProducts(filteredProducts);

//     // Get currently visible products
//     const visibleProducts = sortedProducts.slice(0, visibleCount);

//     // Handle tag selection
//     const handleTagClick = (tag) => {
//         if (selectedTags.some(t => t.filter === tag.filter)) {
//             setSelectedTags(selectedTags.filter(t => t.filter !== tag.filter));
//         } else {
//             setSelectedTags([...selectedTags, tag]);
//         }
//     };

//     // Handle load more
//     const handleLoadMore = () => {
//         setVisibleCount(prev => prev + 6);
//     };

//     // Handle search
//     const handleSearch = (e) => {
//         setSearchQuery(e.target.value);
//         setVisibleCount(6);
//     };

//     // Add to cart function
//     const handleAddToCart = (product) => {
//         setCart(prevCart => {
//             const existingItem = prevCart.find(item => item.id === product.id);
//             if (existingItem) {
//                 return prevCart.map(item =>
//                     item.id === product.id
//                         ? { ...item, quantity: item.quantity + 1 }
//                         : item
//                 );
//             } else {
//                 return [...prevCart, { ...product, quantity: 1 }];
//             }
//         });
//         alert(`${product.name} added to cart!`);
//     };

//     // Reset all filters
//     const handleResetFilters = () => {
//         setSelectedCategory("ALL");
//         setPriceRange(2500);
//         setSelectedTags([]);
//         setSearchQuery("");
//         setVisibleCount(6);
//     };

//     // Handle mouse enter for hover effect
//     const handleMouseEnter = (productId) => {
//         setHoveredProductId(productId);
//     };

//     // Handle mouse leave
//     const handleMouseLeave = () => {
//         setHoveredProductId(null);
//     };

//     // Get category count
//     const getCategoryCount = (categoryName) => {
//         if (categoryName === "ALL") return allProducts.length;
//         return categoryCounts[categoryName] || 0;
//     };

//     return (
//         <div>
//             <Headline />
//             <PageHeader />
//             <section className="min-h-screen py-12 px-4 md:px-8" style={{ backgroundColor: '#F5EEE7' }}>
//                 <div className="container mt-10 md:mt-20 mx-auto">
//                     {loading && (
//                         <div className="text-center py-8">
//                             <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
//                             <p className="mt-2 text-gray-700">Loading products from database...</p>
//                         </div>
//                     )}

//                     {error && !loading && (
//                         <div className="text-center py-8 bg-red-50 mb-8">
//                             <p className="text-red-600">Error: Could not load products from backend.</p>
//                             <button 
//                                 onClick={fetchBackendProducts}
//                                 className="mt-2 px-4 py-2 bg-gray-900 text-white hover:bg-gray-800 text-sm"
//                             >
//                                 Retry
//                             </button>
//                         </div>
//                     )}

//                     <div className="flex flex-col lg:flex-row gap-12">
//                         {/* Left Sidebar */}
//                         <div className="lg:w-1/4 space-y-12">
//                             {/* Search Bar */}
//                             <div className="bg-[#F8E1DB] p-6 shadow-sm">
//                                 <h3 className="tracking-[0.1rem] text-xl text-gray-900 mb-4">Search Products</h3>
//                                 <div className="relative">
//                                     <input
//                                         type="text"
//                                         placeholder="Search products..."
//                                         value={searchQuery}
//                                         onChange={handleSearch}
//                                         className="w-full py-3 px-4 pl-12 bg-white border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-gray-900 placeholder-gray-500"
//                                     />
//                                     <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
//                                 </div>
//                                 {searchQuery && (
//                                     <p className="text-sm text-gray-600 mt-2">
//                                         Found {filteredProducts.length} results for "{searchQuery}"
//                                     </p>
//                                 )}
//                             </div>

//                             {/* Categories Section */}
//                             <div className="bg-[#F8E1DB] p-6 shadow-sm">
//                                 <h2 className="text-2xl tracking-[0.1rem] font-semibold text-gray-900 mb-6 border-b pb-2">
//                                     CATEGORY
//                                 </h2>
//                                 <ul className="space-y-4">
//                                     <li>
//                                         <button
//                                             className={`flex justify-between items-center w-full text-left py-2 px-1 ${selectedCategory === "ALL" ? 'text-gray-900 font-medium' : 'text-gray-600 hover:text-gray-900'}`}
//                                             onClick={() => setSelectedCategory("ALL")}
//                                         >
//                                             <span className="text-sm tracking-wide uppercase">ALL PRODUCTS</span>
//                                             <span className="text-gray-500 text-sm">({getCategoryCount("ALL")})</span>
//                                         </button>
//                                     </li>
//                                     {categories.map((category, index) => (
//                                         <li key={index}>
//                                             <button
//                                                 className={`flex justify-between items-center w-full text-left py-2 px-1 ${selectedCategory === category.name ? 'text-gray-900 font-medium' : 'text-gray-600 hover:text-gray-900'}`}
//                                                 onClick={() => setSelectedCategory(category.name)}
//                                             >
//                                                 <span className="text-sm tracking-wide uppercase">{category.name}</span>
//                                                 <span className="text-gray-500 text-sm">({getCategoryCount(category.name)})</span>
//                                             </button>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </div>

//                             {/* Price Filter */}
//                             <div className="bg-[#F8E1DB] p-6 shadow-sm">
//                                 <h2 className="text-2xl font-semibold tracking-[0.1rem] text-gray-900 mb-6 border-b pb-2">
//                                     FILTER BY PRICE
//                                 </h2>
//                                 <div className="space-y-4">
//                                     <div className="relative pt-2">
//                                         <input
//                                             type="range"
//                                             min="10"
//                                             max="2500"
//                                             value={priceRange}
//                                             onChange={(e) => setPriceRange(Number(e.target.value))}
//                                             className="w-full h-1 bg-gray-300 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:bg-gray-900"
//                                         />
//                                         <div className="flex justify-between text-sm text-gray-700 mt-4">
//                                             <span className="font-bold">$10</span>
//                                             <span className="font-bold text-gray-900">${priceRange}</span>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Product Tags */}
//                             <div className="bg-[#F8E1DB] p-6 shadow-sm">
//                                 <h2 className="text-2xl tracking-[0.1rem] text-gray-900 mb-6 border-b pb-2">
//                                     PRODUCT TAGS
//                                 </h2>
//                                 <div className="flex flex-wrap gap-2">
//                                     {tags.map((tag, index) => {
//                                         const isSelected = selectedTags.some(t => t.filter === tag.filter);
//                                         return (
//                                             <button
//                                                 key={index}
//                                                 onClick={() => handleTagClick(tag)}
//                                                 className={`px-3 py-1.5 text-xs uppercase tracking-wide transition-all duration-300 ${isSelected
//                                                     ? 'bg-gray-900 text-white transform scale-105'
//                                                     : 'bg-white text-gray-700 hover:bg-gray-100'
//                                                     }`}
//                                             >
//                                                 {tag.name}
//                                             </button>
//                                         );
//                                     })}
//                                 </div>
//                             </div>

//                             {/* Products Info */}
//                             <div className="bg-[#F8E1DB] p-6 shadow-sm">
//                                 <h2 className="text-2xl tracking-[0.1rem] text-gray-900 mb-4 border-b pb-2">
//                                     PRODUCTS INFO
//                                 </h2>
//                                 <div className="space-y-2">
//                                     <div className="flex justify-between">
//                                         <span className="text-sm text-gray-700">Total Products:</span>
//                                         <span className="text-sm font-medium text-gray-900">{allProducts.length}</span>
//                                     </div>
//                                     <div className="flex justify-between">
//                                         <span className="text-sm text-gray-700">Featured Products:</span>
//                                         <span className="text-sm font-medium text-amber-600">
//                                             {allProducts.filter(p => p.isFeatured).length}
//                                         </span>
//                                     </div>
//                                     <div className="flex justify-between">
//                                         <span className="text-sm text-gray-700">Categories:</span>
//                                         <span className="text-sm font-medium text-blue-600">
//                                             {Object.keys(categoryCounts).length}
//                                         </span>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Right Side - Products Grid */}
//                         <div className="lg:w-3/4">
//                             {/* Results Count and Filters */}
//                             <div className="bg-[#F8E1DB] p-4 mb-8 flex flex-wrap justify-between items-center">
//                                 <div className="text-gray-700">
//                                     <span className="font-semibold">Showing {visibleProducts.length} of {filteredProducts.length} products</span>
//                                     {(selectedCategory !== "ALL" || priceRange < 2500 || selectedTags.length > 0 || searchQuery) && (
//                                         <button
//                                             onClick={handleResetFilters}
//                                             className="ml-4 text-sm text-[#ffa9a2] hover:text-gray-900"
//                                         >
//                                             Clear all filters
//                                         </button>
//                                     )}
//                                 </div>
//                                 <div className="text-sm text-gray-600">
//                                     Sort by:
//                                     <select
//                                         value={sortBy}
//                                         onChange={(e) => setSortBy(e.target.value)}
//                                         className="ml-2 bg-transparent border-none focus:outline-none"
//                                     >
//                                         <option value="featured">Featured First</option>
//                                         <option value="price-low">Price: Low to High</option>
//                                         <option value="price-high">Price: High to Low</option>
//                                         <option value="rating">Highest Rated</option>
//                                         <option value="newest">Newest First</option>
//                                     </select>
//                                 </div>
//                             </div>

//                             {/* Products Grid - 3 per row */}
//                             {visibleProducts.length > 0 ? (
//                                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                                     {visibleProducts.map((product) => (
//                                         <motion.div
//                                             key={product.id}
//                                             initial={{ opacity: 0, y: 20 }}
//                                             whileInView={{ opacity: 1, y: 0 }}
//                                             viewport={{ once: true }}
//                                             transition={{ duration: 0.5 }}
//                                             className="group relative"
//                                             onMouseEnter={() => handleMouseEnter(product.id)}
//                                             onMouseLeave={handleMouseLeave}
//                                         >
//                                             {/* Featured Badge for first 5 products */}
//                                             {product.isFeatured && (
//                                                 <div className="absolute top-2 left-2 z-10">
//                                                     <span className="bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-bold tracking-wider">
//                                                         FEATURED
//                                                     </span>
//                                                 </div>
//                                             )}

//                                             <div className="h-full flex flex-col" style={{ height: '500px' }}>
//                                                 {/* Image Container - 80% of card */}
//                                                 <div className="relative h-4/5 w-full flex items-center justify-center bg-[#F8E1DB] p-2 overflow-hidden">
//                                                     {/* Primary Image - Shows by default */}
//                                                     <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${hoveredProductId === product.id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
//                                                         <img
//                                                             src={product.primaryImage}
//                                                             alt={product.name}
//                                                             className="h-full w-full object-contain p-4"
//                                                             onError={(e) => {
//                                                                 e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D";
//                                                             }}
//                                                         />
//                                                     </div>

//                                                     {/* Secondary Image - Shows on hover with zoom effect */}
//                                                     <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${hoveredProductId === product.id ? 'opacity-100 scale-105' : 'opacity-0 scale-95'}`}>
//                                                         <img
//                                                             src={product.secondaryImage}
//                                                             alt={`${product.name} - alternate view`}
//                                                             className="h-full w-full object-contain p-4"
//                                                             onError={(e) => {
//                                                                 e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D";
//                                                             }}
//                                                         />
//                                                     </div>

//                                                     {/* Hover indicator */}
//                                                     <div className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-1 transition-opacity duration-300 ${hoveredProductId === product.id ? 'opacity-100' : 'opacity-0'}`}>
//                                                         <span className="text-xs text-gray-700 bg-white/80 px-2 py-1 rounded-full">
//                                                             Hover to view
//                                                         </span>
//                                                     </div>
//                                                 </div>

//                                                 {/* Product Info - 20% of card */}
//                                                 <div className="h-1/5 px-2 flex flex-col justify-center mt-2">
//                                                     {/* Product Name */}
//                                                     <h3 className="text-base text-gray-900 font-medium mb-1 line-clamp-2" style={{ height: '2.5rem' }}>
//                                                         {product.name}
//                                                     </h3>

//                                                     {/* Price and Rating in one line */}
//                                                     <div className="flex items-center justify-between mb-2">
//                                                         <div className="flex items-center gap-2">
//                                                             <span className="text-lg font-bold text-gray-900">
//                                                                 ${product.price.toFixed(2)}
//                                                             </span>
//                                                             {product.originalPrice && (
//                                                                 <span className="text-sm text-gray-500 line-through">
//                                                                     ${product.originalPrice.toFixed(2)}
//                                                                 </span>
//                                                             )}
//                                                         </div>

//                                                         <div className="flex items-center gap-1">
//                                                             <div className="flex">
//                                                                 {[...Array(5)].map((_, i) => (
//                                                                     <FaStar
//                                                                         key={i}
//                                                                         className={`text-xs ${i < Math.floor(product.rating) ? 'text-amber-500' : 'text-gray-300'}`}
//                                                                     />
//                                                                 ))}
//                                                             </div>
//                                                             <span className="text-xs text-gray-500">({product.rating})</span>
//                                                         </div>
//                                                     </div>

//                                                     {/* Two Buttons - Add to Cart and View */}
//                                                     <div className="flex gap-2">
//                                                         <button
//                                                             onClick={() => handleAddToCart(product)}
//                                                             className="flex-1 py-2 bg-gray-900 text-white text-xs hover:bg-gray-800 transition-colors uppercase tracking-wider flex items-center justify-center gap-1"
//                                                         >
//                                                             <FaShoppingCart className="text-xs" />
//                                                             <span>Add to Cart</span>
//                                                         </button>
//                                                         <Link
//                                                             to={`/productDetails/${product.slug}`}
//                                                             className="flex-1 py-2 bg-transparent border border-gray-900 text-gray-900 text-xs hover:bg-gray-900 hover:text-white transition-colors uppercase tracking-wider flex items-center justify-center gap-1"
//                                                         >
//                                                             <FaEye className="text-xs" />
//                                                             <span>View</span>
//                                                         </Link>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </motion.div>
//                                     ))}
//                                 </div>
//                             ) : !loading && (
//                                 <div className="text-center py-16 bg-[#F8E1DB]">
//                                     <FaSearch className="text-5xl text-gray-400 mx-auto mb-4" />
//                                     <h3 className="text-2xl text-gray-700 mb-2">No products found</h3>
//                                     <p className="text-gray-600">Try adjusting your search or filter criteria</p>
//                                     <button
//                                         onClick={handleResetFilters}
//                                         className="mt-4 px-6 py-2 bg-gray-900 text-white hover:bg-gray-800"
//                                     >
//                                         Reset Filters
//                                     </button>
//                                 </div>
//                             )}

//                             {/* Load More Button */}
//                             {visibleCount < filteredProducts.length && (
//                                 <div className="text-center mt-12">
//                                     <button
//                                         onClick={handleLoadMore}
//                                         className="px-8 py-3 bg-transparent border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 text-sm uppercase tracking-wider hover:scale-105"
//                                     >
//                                         Load More Products
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </section>
//             <div className='bg-[#F5EEE6]'>
//                 <InstagramSection />
//                 <NewsletterSection />
//             </div>
//         </div>
//     );
// };

// export default ProductsPage;



import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaSearch, FaShoppingCart, FaEye } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Headline from '../Components/ReusableComponents/Headline';
import PageHeader from '../Components/ReusableComponents/PageHeader';
import InstagramSection from '../Home/HomeComponents/InstagramSection';
import NewsletterSection from '../Home/HomeComponents/NewsletterSection';
import { useCart } from '../contexts/CartProvider';

const ProductsPage = () => {
    // API Base URL
    const API_BASE_URL = 'https://rupchorcha-backend.vercel.app';

    // Product Categories
    const categories = [
        { name: "FACE SERUMS", count: 0 },
        { name: "HYDRATING MOISTURIZERS", count: 0 },
        { name: "NATURAL FACE MASKS", count: 0 },
        { name: "LIP CARE ESSENTIALS", count: 0 },
        { name: "EYE CREAM & TREATMENTS", count: 0 },
        { name: "MAKEUP REMOVERS", count: 0 }
    ];

    // Product Tags with filter functionality
    const tags = [
        { name: "GENTLE ON SKIN", filter: "gentle" },
        { name: "DERMATOLOGIST", filter: "dermatologist" },
        { name: "LONG-LASTING", filter: "lasting" },
        { name: "VEGAN FRIENDLY", filter: "vegan" },
        { name: "HYDRATION BOOST", filter: "hydration" },
        { name: "ANTI-AGING CARE", filter: "anti-aging" }
    ];

    // State management
    const [selectedCategory, setSelectedCategory] = useState("ALL");
    const [priceRange, setPriceRange] = useState(2500);
    const [visibleCount, setVisibleCount] = useState(6);
    const [selectedTags, setSelectedTags] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [hoveredProductId, setHoveredProductId] = useState(null);
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categoryCounts, setCategoryCounts] = useState({});

    // Cart context
    const { addToCart } = useCart();

    // Fetch products from backend on component mount
    useEffect(() => {
        fetchBackendProducts();
    }, []);

    // Fetch products from backend
    const fetchBackendProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE_URL}/api/products?limit=50`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            if (data.success && data.data) {
                // Transform backend products to match frontend structure
                const transformedProducts = data.data.map((product, index) => {
                    // Keep the original MongoDB _id as the main ID
                    const productId = product._id;
                    const numericId = product.id || index + 1;
                    const isFeatured = numericId <= 5; // First 5 products are featured

                    return {
                        _id: product._id, // MongoDB ID - MOST IMPORTANT
                        id: product._id,  // Use _id as id for cart compatibility
                        originalId: product.id || numericId, // Keep original numeric id if exists
                        slug: product.slug,
                        name: product.name,
                        // Keep price as object for cart to handle correctly
                        price: product.price || { current: 0, original: null },
                        // Also add direct price values for display
                        priceCurrent: product.price?.current || 0,
                        priceOriginal: product.price?.original || null,
                        primaryImage: product.images?.primary ||
                            product.images?.gallery?.[0] ||
                            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D",
                        secondaryImage: product.images?.secondary ||
                            product.images?.gallery?.[1] ||
                            product.images?.primary ||
                            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D",
                        images: product.images || {}, // Keep images object
                        rating: product.rating || 4.5,
                        category: product.category || "HYDRATING MOISTURIZERS",
                        description: product.description || "Premium skincare product",
                        productTags: product.tags || ["gentle", "dermatologist"],
                        isFeatured: isFeatured, // Add featured flag for first 5 products
                        featuredBadge: isFeatured ? "FEATURED" : null
                    };
                });

                // Sort products: featured first (id 1-5), then others
                const sortedProducts = transformedProducts.sort((a, b) => {
                    const aId = a.originalId || 0;
                    const bId = b.originalId || 0;

                    if (a.isFeatured && !b.isFeatured) return -1;
                    if (!a.isFeatured && b.isFeatured) return 1;
                    return aId - bId;
                });

                setAllProducts(sortedProducts);

                // Calculate category counts
                const counts = {};
                sortedProducts.forEach(product => {
                    counts[product.category] = (counts[product.category] || 0) + 1;
                });
                setCategoryCounts(counts);

                console.log('✅ Products loaded:', sortedProducts.length);
                console.log('📋 Sample product:', sortedProducts[0]);
            } else {
                throw new Error(data.message || 'Failed to fetch products');
            }
        } catch (error) {
            console.error('Error fetching backend products:', error);
            setError(error.message);
            setAllProducts([]);
        } finally {
            setLoading(false);
        }
    };

    // Sort products based on selected option
    const sortProducts = (products) => {
        const sorted = [...products];
        switch (sortBy) {
            case "price-low":
                return sorted.sort((a, b) => a.priceCurrent - b.priceCurrent);
            case "price-high":
                return sorted.sort((a, b) => b.priceCurrent - a.priceCurrent);
            case "rating":
                return sorted.sort((a, b) => b.rating - a.rating);
            case "newest":
                return sorted.sort((a, b) => b.originalId - a.originalId);
            default: // "featured" - Show featured products first, then others
                return sorted.sort((a, b) => {
                    if (a.isFeatured && !b.isFeatured) return -1;
                    if (!a.isFeatured && b.isFeatured) return 1;
                    return b.rating - a.rating; // Then by rating
                });
        }
    };

    // Filter products based on selected filters
    const filteredProducts = allProducts.filter(product => {
        // Filter by price
        if (product.priceCurrent > priceRange) return false;

        // Filter by category
        if (selectedCategory !== "ALL" && product.category !== selectedCategory) return false;

        // Filter by tags (if any tags selected)
        if (selectedTags.length > 0) {
            // Check if product has any of the selected tag filters
            const selectedTagFilters = selectedTags.map(tag => tag.filter);
            const hasMatchingTag = product.productTags?.some(tag =>
                selectedTagFilters.includes(tag)
            );
            if (!hasMatchingTag) return false;
        }

        // Filter by search query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const inName = product.name.toLowerCase().includes(query);
            const inDescription = product.description.toLowerCase().includes(query);
            const inCategory = product.category.toLowerCase().includes(query);
            if (!inName && !inDescription && !inCategory) return false;
        }

        return true;
    });

    // Sort filtered products
    const sortedProducts = sortProducts(filteredProducts);

    // Get currently visible products
    const visibleProducts = sortedProducts.slice(0, visibleCount);

    // Handle tag selection
    const handleTagClick = (tag) => {
        if (selectedTags.some(t => t.filter === tag.filter)) {
            setSelectedTags(selectedTags.filter(t => t.filter !== tag.filter));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    };

    // Handle load more
    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 6);
    };

    // Handle search
    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
        setVisibleCount(6);
    };

    // Handle add to cart using cart context
    const handleAddToCart = (product) => {
        console.log('🛒 Adding to cart:', {
            id: product.id,
            _id: product._id,
            name: product.name,
            price: product.price,
            priceCurrent: product.priceCurrent
        });

        // Prepare product data for cart
        const productForCart = {
            _id: product._id, // MongoDB ID
            id: product._id,  // Use _id as id
            name: product.name,
            price: product.price, // Pass the whole price object
            originalPrice: product.priceOriginal,
            primaryImage: product.primaryImage,
            images: product.images,
            slug: product.slug,
            category: product.category
        };

        console.log('📤 Sending to cart:', productForCart);
        addToCart(productForCart);
    };

    // Reset all filters
    const handleResetFilters = () => {
        setSelectedCategory("ALL");
        setPriceRange(2500);
        setSelectedTags([]);
        setSearchQuery("");
        setVisibleCount(6);
    };

    // Handle mouse enter for hover effect
    const handleMouseEnter = (productId) => {
        setHoveredProductId(productId);
    };

    // Handle mouse leave
    const handleMouseLeave = () => {
        setHoveredProductId(null);
    };

    // Get category count
    const getCategoryCount = (categoryName) => {
        if (categoryName === "ALL") return allProducts.length;
        return categoryCounts[categoryName] || 0;
    };

    return (
        <div>
            <Headline />
            <PageHeader title="SHOP"
                breadcrumbs={[
                    { label: "Home", path: "/" },
                    { label: "Shop" }
                ]} />
            <section className="min-h-screen py-12 px-4 md:px-8" style={{ backgroundColor: '#F5EEE7' }}>
                <div className="container mt-10 md:mt-20 mx-auto">
                    {loading && (
                        <div className="text-center py-8">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                            <p className="mt-2 text-gray-700">Loading products from database...</p>
                        </div>
                    )}

                    {error && !loading && (
                        <div className="text-center py-8 bg-red-50 mb-8">
                            <p className="text-red-600">Error: Could not load products from backend.</p>
                            <button
                                onClick={fetchBackendProducts}
                                className="mt-2 px-4 py-2 bg-gray-900 text-white hover:bg-gray-800 text-sm"
                            >
                                Retry
                            </button>
                        </div>
                    )}

                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Left Sidebar */}
                        <div className="lg:w-1/4 space-y-12">
                            {/* Search Bar */}
                            <div className="bg-[#F8E1DB] p-6 shadow-sm">
                                <h3 className="tracking-[0.1rem] text-xl text-gray-900 mb-4">Search Products</h3>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={handleSearch}
                                        className="w-full py-3 px-4 pl-12 bg-white border border-gray-300 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 text-gray-900 placeholder-gray-500"
                                    />
                                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                                </div>
                                {searchQuery && (
                                    <p className="text-sm text-gray-600 mt-2">
                                        Found {filteredProducts.length} results for "{searchQuery}"
                                    </p>
                                )}
                            </div>

                            {/* Categories Section */}
                            <div className="bg-[#F8E1DB] p-6 shadow-sm">
                                <h2 className="text-2xl tracking-[0.1rem] font-semibold text-gray-900 mb-6 border-b pb-2">
                                    CATEGORY
                                </h2>
                                <ul className="space-y-4">
                                    <li>
                                        <button
                                            className={`flex justify-between items-center w-full text-left py-2 px-1 ${selectedCategory === "ALL" ? 'text-gray-900 font-medium' : 'text-gray-600 hover:text-gray-900'}`}
                                            onClick={() => setSelectedCategory("ALL")}
                                        >
                                            <span className="text-sm tracking-wide uppercase">ALL PRODUCTS</span>
                                            <span className="text-gray-500 text-sm">({getCategoryCount("ALL")})</span>
                                        </button>
                                    </li>
                                    {categories.map((category, index) => (
                                        <li key={index}>
                                            <button
                                                className={`flex justify-between items-center w-full text-left py-2 px-1 ${selectedCategory === category.name ? 'text-gray-900 font-medium' : 'text-gray-600 hover:text-gray-900'}`}
                                                onClick={() => setSelectedCategory(category.name)}
                                            >
                                                <span className="text-sm tracking-wide uppercase">{category.name}</span>
                                                <span className="text-gray-500 text-sm">({getCategoryCount(category.name)})</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Price Filter */}
                            <div className="bg-[#F8E1DB] p-6 shadow-sm">
                                <h2 className="text-2xl font-semibold tracking-[0.1rem] text-gray-900 mb-6 border-b pb-2">
                                    FILTER BY PRICE
                                </h2>
                                <div className="space-y-4">
                                    <div className="relative pt-2">
                                        <input
                                            type="range"
                                            min="10"
                                            max="2500"
                                            value={priceRange}
                                            onChange={(e) => setPriceRange(Number(e.target.value))}
                                            className="w-full h-1 bg-gray-300 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:bg-gray-900"
                                        />
                                        <div className="flex justify-between text-sm text-gray-700 mt-4">
                                            <span className="font-bold">$10</span>
                                            <span className="font-bold text-gray-900">${priceRange}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Product Tags */}
                            <div className="bg-[#F8E1DB] p-6 shadow-sm">
                                <h2 className="text-2xl tracking-[0.1rem] text-gray-900 mb-6 border-b pb-2">
                                    PRODUCT TAGS
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, index) => {
                                        const isSelected = selectedTags.some(t => t.filter === tag.filter);
                                        return (
                                            <button
                                                key={index}
                                                onClick={() => handleTagClick(tag)}
                                                className={`px-3 py-1.5 text-xs uppercase tracking-wide transition-all duration-300 ${isSelected
                                                    ? 'bg-gray-900 text-white transform scale-105'
                                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                                    }`}
                                            >
                                                {tag.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Products Info */}
                            <div className="bg-[#F8E1DB] p-6 shadow-sm">
                                <h2 className="text-2xl tracking-[0.1rem] text-gray-900 mb-4 border-b pb-2">
                                    PRODUCTS INFO
                                </h2>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-700">Total Products:</span>
                                        <span className="text-sm font-medium text-gray-900">{allProducts.length}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-700">Featured Products:</span>
                                        <span className="text-sm font-medium text-amber-600">
                                            {allProducts.filter(p => p.isFeatured).length}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-700">Categories:</span>
                                        <span className="text-sm font-medium text-blue-600">
                                            {Object.keys(categoryCounts).length}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Products Grid */}
                        <div className="lg:w-3/4">
                            {/* Results Count and Filters */}
                            <div className="bg-[#F8E1DB] p-4 mb-8 flex flex-wrap justify-between items-center">
                                <div className="text-gray-700">
                                    <span className="font-semibold">Showing {visibleProducts.length} of {filteredProducts.length} products</span>
                                    {(selectedCategory !== "ALL" || priceRange < 2500 || selectedTags.length > 0 || searchQuery) && (
                                        <button
                                            onClick={handleResetFilters}
                                            className="ml-4 text-sm text-[#ffa9a2] hover:text-gray-900"
                                        >
                                            Clear all filters
                                        </button>
                                    )}
                                </div>
                                <div className="text-sm text-gray-600">
                                    Sort by:
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="ml-2 bg-transparent border-none focus:outline-none"
                                    >
                                        <option value="featured">Featured First</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="rating">Highest Rated</option>
                                        <option value="newest">Newest First</option>
                                    </select>
                                </div>
                            </div>

                            {/* Products Grid - 3 per row */}
                            {visibleProducts.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {visibleProducts.map((product) => (
                                        <motion.div
                                            key={product.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5 }}
                                            className="group relative"
                                            onMouseEnter={() => handleMouseEnter(product.id)}
                                            onMouseLeave={handleMouseLeave}
                                        >
                                            {/* Featured Badge for first 5 products */}
                                            {product.isFeatured && (
                                                <div className="absolute top-2 left-2 z-10">
                                                    <span className="bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-bold tracking-wider">
                                                        FEATURED
                                                    </span>
                                                </div>
                                            )}

                                            <div className="h-full flex flex-col" style={{ height: '500px' }}>
                                                {/* Image Container - 80% of card */}
                                                <div className="relative h-4/5 w-full flex items-center justify-center bg-[#F8E1DB] p-2 overflow-hidden">
                                                    {/* Primary Image - Shows by default */}
                                                    <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${hoveredProductId === product.id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                                                        <img
                                                            src={product.primaryImage}
                                                            alt={product.name}
                                                            className="h-full w-full object-contain p-4"
                                                            onError={(e) => {
                                                                e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D";
                                                            }}
                                                        />
                                                    </div>

                                                    {/* Secondary Image - Shows on hover with zoom effect */}
                                                    <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${hoveredProductId === product.id ? 'opacity-100 scale-105' : 'opacity-0 scale-95'}`}>
                                                        <img
                                                            src={product.secondaryImage}
                                                            alt={`${product.name} - alternate view`}
                                                            className="h-full w-full object-contain p-4"
                                                            onError={(e) => {
                                                                e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW5kaWFuJTIwc2tpbmNhcmV8ZW58MHx8MHx8fDA%3D";
                                                            }}
                                                        />
                                                    </div>

                                                    {/* Hover indicator */}
                                                    <div className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-1 transition-opacity duration-300 ${hoveredProductId === product.id ? 'opacity-100' : 'opacity-0'}`}>
                                                        <span className="text-xs text-gray-700 bg-white/80 px-2 py-1 rounded-full">
                                                            Hover to view
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Product Info - 20% of card */}
                                                <div className="h-1/5 px-2 flex flex-col justify-center mt-2">
                                                    {/* Product Name */}
                                                    <h3 className="text-base text-gray-900 font-medium mb-1 line-clamp-2" style={{ height: '2.5rem' }}>
                                                        {product.name}
                                                    </h3>

                                                    {/* Price and Rating in one line */}
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-lg font-bold text-gray-900">
                                                                ${product.priceCurrent.toFixed(2)}
                                                            </span>
                                                            {product.priceOriginal && (
                                                                <span className="text-sm text-gray-500 line-through">
                                                                    ${product.priceOriginal.toFixed(2)}
                                                                </span>
                                                            )}
                                                        </div>

                                                        <div className="flex items-center gap-1">
                                                            <div className="flex">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <FaStar
                                                                        key={i}
                                                                        className={`text-xs ${i < Math.floor(product.rating) ? 'text-amber-500' : 'text-gray-300'}`}
                                                                    />
                                                                ))}
                                                            </div>
                                                            <span className="text-xs text-gray-500">({product.rating})</span>
                                                        </div>
                                                    </div>

                                                    {/* Two Buttons - Add to Cart and View */}
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleAddToCart(product)}
                                                            className="flex-1 py-2 bg-gray-900 text-white text-xs hover:bg-gray-800 transition-colors uppercase tracking-wider flex items-center justify-center gap-1"
                                                        >
                                                            <FaShoppingCart className="text-xs" />
                                                            <span>Add to Cart</span>
                                                        </button>
                                                        <Link
                                                            to={`/productDetails/${product.slug}`}
                                                            className="flex-1 py-2 bg-transparent border border-gray-900 text-gray-900 text-xs hover:bg-gray-900 hover:text-white transition-colors uppercase tracking-wider flex items-center justify-center gap-1"
                                                        >
                                                            <FaEye className="text-xs" />
                                                            <span>View</span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : !loading && (
                                <div className="text-center py-16 bg-[#F8E1DB]">
                                    <FaSearch className="text-5xl text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-2xl text-gray-700 mb-2">No products found</h3>
                                    <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                                    <button
                                        onClick={handleResetFilters}
                                        className="mt-4 px-6 py-2 bg-gray-900 text-white hover:bg-gray-800"
                                    >
                                        Reset Filters
                                    </button>
                                </div>
                            )}

                            {/* Load More Button */}
                            {visibleCount < filteredProducts.length && (
                                <div className="text-center mt-12">
                                    <button
                                        onClick={handleLoadMore}
                                        className="px-8 py-3 bg-transparent border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 text-sm uppercase tracking-wider hover:scale-105"
                                    >
                                        Load More Products
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
            <div className='bg-[#F5EEE6]'>
                <InstagramSection />
                <NewsletterSection />
            </div>
        </div>
    );
};

export default ProductsPage;