

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTruck, FiHelpCircle, FiShare2, FiGift, FiMinus, FiPlus } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';
import Headline from '../Components/ReusableComponents/Headline';
import PageHeader from '../Components/ReusableComponents/PageHeader';
import InstagramSection from '../Home/HomeComponents/InstagramSection';
import { useCart } from '../contexts/CartProvider';

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [breadcrumbs, setBreadcrumbs] = useState([]);

  const { addToCart } = useCart();

  // High-quality images
  const descriptionImage = "https://images.unsplash.com/photo-1621351183012-e2f9972dd9d1?auto=format&fit=crop&q=80&w=1470";
  const additionalInfoImage = "https://images.unsplash.com/photo-1596462502278-27bb6e8a42ea0?auto=format&fit=crop&q=80&w=1470";
  const reviewsImage = "https://images.unsplash.com/photo-1633613286991-611fe299c4be?auto=format&fit=crop&q=80&w=1470";

  const defaultSizes = ['180 ML', '300 ML'];

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      setBreadcrumbs([]);

      try {
        const response = await fetch(`https://rupchorcha-backend.vercel.app/api/product/${slug}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.success && data.data) {
          const productData = data.data;

          setProduct(productData);

          // Set breadcrumbs after product data is available
          setBreadcrumbs([
            { label: "Home", path: "/" },
            { label: "Shop", path: "/products" },
            // { label: productData.category || "Skincare", path: `/category/${productData.category}` },
            // { label: productData.name }
          ]);

          if (productData.images?.primary) {
            setSelectedImage(productData.images.primary);
          } else if (productData.images?.gallery?.[0]) {
            setSelectedImage(productData.images.gallery[0]);
          }

          if (productData.additionalInfo?.size) {
            setSelectedSize(productData.additionalInfo.size);
          } else {
            setSelectedSize(defaultSizes[0]);
          }
        } else {
          throw new Error(data.message || 'Failed to fetch product');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        setError(error.message);

        // Set fallback breadcrumbs even on error
        setBreadcrumbs([
          { label: "Home", path: "/" },
          { label: "Shop", path: "/shop" },
          { label: "Product Details" }
        ]);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  // Tab content
  const tabContent = {
    description: {
      title: "Description",
      content: product?.description || "Our Skincare Collection Is Crafted With Natural Botanicals And Dermatologically Tested Ingredients To Nourish, Protect, And Rejuvenate Your Skin.",
      features: product?.benefits?.map(benefit => benefit) || [
        "Infused With Vitamins And Antioxidants To Protect And Repair Skin",
        "Lightweight, Non-Greasy Formulas Suitable For Daily Use",
        "Free From Harsh Chemicals, Parabens, And Sulfates",
        "Suitable For All Skin Types, Including Sensitive Skin"
      ],
      benefits: product?.description || "Our Cosmetics Not Only Enhance Your Look But Also Care For Your Skin At The Same Time. From Deep Hydration To Age-Defying Results.",
      image: product?.images?.gallery?.[2] || descriptionImage
    },
    additional: {
      title: "Additional Information",
      content: "Discover the science behind our premium skincare formulations.",
      details: product ? [
        { label: "Key Ingredients", value: product.keyIngredients?.join(', ') || "Natural botanicals" },
        { label: "Texture", value: product.additionalInfo?.texture || "Silky smooth" },
        { label: "Skin Type", value: product.skinType || "All skin types" },
        { label: "Fragrance Free", value: product.additionalInfo?.fragranceFree ? "Yes" : "No" },
        { label: "Vegan", value: product.additionalInfo?.veganCertified ? "Yes" : "No" },
        { label: "Made In", value: product.additionalInfo?.madeIn || "International" }
      ] : [
        { label: "Key Ingredients", value: "Hyaluronic Acid, Vitamin C, Niacinamide" },
        { label: "Texture", value: "Silky cream that absorbs quickly" },
        { label: "Skin Type", value: "All skin types" },
        { label: "Fragrance Free", value: "Yes" },
        { label: "Vegan", value: "Yes" },
        { label: "Made In", value: "South Korea" }
      ],
      image: product?.images?.gallery?.[3] || additionalInfoImage
    },
    reviews: {
      title: "Reviews",
      content: "Read what our customers are saying about this product",
      reviews: [
        { name: "Sarah M.", rating: 5, comment: "This product transformed my skin! It feels so luxurious and leaves my skin glowing for days.", date: "2 weeks ago" },
        { name: "Jessica L.", rating: 4, comment: "Love the texture and scent. My skin feels smoother after just one use.", date: "1 month ago" },
        { name: "Emily R.", rating: 5, comment: "Worth every penny. The packaging is beautiful and the product actually works.", date: "3 weeks ago" }
      ],
      image: reviewsImage
    }
  };

  const currentTab = tabContent[activeTab];

  // Get thumbnail images
  const getThumbnailImages = () => {
    if (!product || !product.images) {
      return [
        "https://rpack.b-cdn.net/wp-content/uploads/2020/10/custom-cosmetic-packaging-boxes.jpg",
        "https://media.allure.com/photos/5bc0d667b0683e2de0e7dcd9/16:9/w_2560%2Cc_limit/hand-cream-repackage.jpg",
        "https://www.shutterstock.com/image-photo/cosmetic-pink-beauty-product-cream-260nw-2632286775.jpg"
      ];
    }

    const thumbnails = [];
    if (product.images.primary) thumbnails.push(product.images.primary);
    if (product.images.secondary) thumbnails.push(product.images.secondary);

    if (product.images.gallery && product.images.gallery.length > 0) {
      const galleryThumbs = product.images.gallery.slice(0, 3 - thumbnails.length);
      thumbnails.push(...galleryThumbs);
    }

    const fallbackImages = [
      "https://rpack.b-cdn.net/wp-content/uploads/2020/10/custom-cosmetic-packaging-boxes.jpg",
      "https://media.allure.com/photos/5bc0d667b0683e2de0e7dcd9/16:9/w_2560%2Cc_limit/hand-cream-repackage.jpg",
      "https://www.shutterstock.com/image-photo/cosmetic-pink-beauty-product-cream-260nw-2632286775.jpg"
    ];

    while (thumbnails.length < 3) {
      thumbnails.push(fallbackImages[thumbnails.length]);
    }

    return thumbnails.slice(0, 3);
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity, selectedSize);
    }
  };

  const handleBuyNow = () => {
    const checkoutProduct = {
      id: product._id || product.id,
      _id: product._id,
      name: product.name,
      price: typeof product.price === 'object'
        ? (product.price.current || product.price.selling || product.price.mrp || 0)
        : (product.price || 0),
      priceCurrent: typeof product.price === 'object'
        ? (product.price.current || product.price.selling || product.price.mrp || 0)
        : (product.price || 0),
      originalPrice: typeof product.price === 'object'
        ? (product.price.original || product.price.mrp || null)
        : (product.originalPrice || null),
      image: product.primaryImage || product.image,
      primaryImage: product.primaryImage || product.image,
      quantity: quantity,
      slug: product.slug,
      category: product.category
    };

    navigate('/checkout', {
      state: {
        directCheckout: true,
        product: checkoutProduct
      }
    });
  };

  // Set fallback breadcrumbs if not set yet
  useEffect(() => {
    if (!loading && breadcrumbs.length === 0 && !product) {
      setBreadcrumbs([
        { label: "Home", path: "/" },
        { label: "Shop", path: "/shop" },
        { label: "Product Details" }
      ]);
    }
  }, [loading, breadcrumbs.length, product]);

  if (loading) {
    return (
      <div>
        <Headline />
        <PageHeader
          title="PRODUCT DETAILS"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Shop", path: "/shop" },
            { label: "Loading..." }
          ]}
        />

        <div className="min-h-screen bg-[#F5EEE7] flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
            <p className="text-gray-700">Loading product details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div>
        <Headline />
        <PageHeader
          title="PRODUCT NOT FOUND"
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "Shop", path: "/shop" },
            { label: "Error" }
          ]}
        />

        <div className="min-h-screen bg-[#F5EEE7] flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600 text-xl mb-4">Product not found</p>
            <p className="text-gray-700 mb-6">The product you're looking for doesn't exist or couldn't be loaded.</p>
            <button
              onClick={() => navigate('/products')}
              className="px-6 py-2 bg-gray-900 text-white hover:bg-gray-800"
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  const thumbnailImages = getThumbnailImages();

  return (
    <div>
      <Headline />
      <PageHeader
        title={product.name.toUpperCase()}
        breadcrumbs={breadcrumbs}
      />

      {/* Main Product Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen md:py-20 bg-[#F5EEE7] py-12 px-4 md:px-8 lg:px-16"
      >
        <div className="container mx-auto">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"
          >
            {/* Left: Images */}
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {thumbnailImages.map((img, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedImage(img)}
                    className="cursor-pointer"
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-32 object-cover rounded-lg shadow-md"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60";
                      }}
                    />
                  </motion.div>
                ))}
              </div>

              <motion.div
                key={selectedImage}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full rounded-2xl shadow-2xl object-cover max-h-[600px]"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl pointer-events-none" />
              </motion.div>
            </div>

            {/* Right: Product Info */}
            <div className="flex flex-col justify-center space-y-8">
              <div>
                <p className="text-sm uppercase font-semibold tracking-wider text-gray-600 mb-2">
                  {product.brand || "Premium Brand"}
                </p>
                <h1 className="text-2xl md:text-4xl font-light tracking-[0.1rem] text-gray-900 leading-tight">
                  {product.name.toUpperCase()}
                </h1>
              </div>

              <div className="flex justify-between items-center space-x-4">
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-light text-gray-900">
                    ${product.price?.current?.toFixed(2) || "0.00"}
                  </span>
                  {product.price?.original && (
                    <span className="text-2xl text-gray-500 line-through">
                      ${product.price.original.toFixed(2)}
                    </span>
                  )}
                  <span className="text-sm text-gray-600">(Tax Included)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <AiFillStar
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? '' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">({product.rating || 0})</span>
                  {product.reviewsCount && (
                    <span className="text-sm text-gray-500">({product.reviewsCount} reviews)</span>
                  )}
                </div>
              </div>

              <div className='flex items-center gap-4'>
                <p className="uppercase text-sm tracking-wider text-gray-700">Skin Type: </p>
                <p className="text-lg font-medium text-gray-900">
                  {product.skinType || "All skin types"}
                </p>
              </div>

              <div>
                <p className="uppercase text-sm tracking-wider text-gray-700 mb-3">Size Options</p>
                <div className="flex space-x-4">
                  {defaultSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border-2 transition-all ${selectedSize === size
                        ? 'border-black bg-black text-white'
                        : 'border-gray-300 bg-transparent text-gray-700 hover:border-gray-500'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="uppercase text-sm tracking-wider text-gray-700 mb-3">Quantity</p>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-100 transition"
                  >
                    <FiMinus />
                  </button>
                  <span className="text-xl font-medium w-16 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center hover:bg-gray-100 transition"
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="w-full py-3 border-2 border-black text-black uppercase tracking-wider font-medium hover:bg-gray-100 transition"
                >
                  Add to Cart
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBuyNow}
                  className="w-full py-3 bg-black text-white uppercase tracking-wider font-medium hover:bg-gray-900 transition"
                >
                  Buy Now
                </motion.button>
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-300">
                <div className="flex items-center space-x-8 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <FiTruck className="w-5 h-5" />
                    <span className="text-sm">Delivery & Return</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiHelpCircle className="w-5 h-5" />
                    <span className="text-sm">Ask A Question</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiShare2 className="w-5 h-5" />
                    <span className="text-sm">Share</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <FiGift className="w-5 h-5" />
                  <span className="text-sm">Spent $120 More To Get Free Shipping</span>
                </div>
              </div>

              {product.tags && product.tags.length > 0 && (
                <div className="pt-6 border-t border-gray-300">
                  <p className="uppercase text-sm tracking-wider text-gray-700 mb-3">Product Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm uppercase tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Details Section */}
      <section className="py-16 md:py-24 bg-[#F5EEE7] px-4 md:px-8 lg:px-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Text Content */}
            <div className="space-y-12">
              {/* Tabs */}
              <div className="flex items-center space-x-8 border-b border-gray-300 pb-4">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`text-lg uppercase tracking-widest font-medium transition-all ${activeTab === 'description'
                    ? 'text-gray-900 border-b-2 border-gray-900 pb-4 -mb-[1px]'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('additional')}
                  className={`text-lg uppercase tracking-widest font-medium transition-all ${activeTab === 'additional'
                    ? 'text-gray-900 border-b-2 border-gray-900 pb-4 -mb-[1px]'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  Additional Information
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`text-lg uppercase tracking-widest font-medium transition-all ${activeTab === 'reviews'
                    ? 'text-gray-900 border-b-2 border-gray-900 pb-4 -mb-[1px]'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  Reviews {product.reviewsCount ? `(${product.reviewsCount})` : ''}
                </button>
              </div>

              {/* Tab Content */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8 text-gray-700 leading-relaxed"
              >
                {activeTab === 'description' && (
                  <>
                    <p className="text-base">{currentTab.content}</p>

                    {currentTab.features && currentTab.features.length > 0 && (
                      <div className="space-y-6 pt-6">
                        <h3 className="text-xl uppercase tracking-wider text-gray-900 font-medium">
                          Product Features
                        </h3>
                        <ul className="space-y-3">
                          {currentTab.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              <span className="w-2 h-2 bg-gray-900 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {product.keyIngredients && product.keyIngredients.length > 0 && (
                      <div className="space-y-6 pt-6">
                        <h3 className="text-xl uppercase tracking-wider text-gray-900 font-medium">
                          Key Ingredients
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {product.keyIngredients.map((ingredient, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm"
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {product.howToUse && product.howToUse.length > 0 && (
                      <div className="space-y-6 pt-6">
                        <h3 className="text-xl uppercase tracking-wider text-gray-900 font-medium">
                          How To Use
                        </h3>
                        <ul className="space-y-2">
                          {product.howToUse.map((step, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-gray-900 mr-2">{index + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}

                {activeTab === 'additional' && (
                  <>
                    <p className="text-base">{currentTab.content}</p>
                    <div className="space-y-6 pt-6">
                      <h3 className="text-xl uppercase tracking-wider text-gray-900 font-medium">
                        Product Specifications
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentTab.details.map((detail, index) => (
                          detail.value && (
                            <div key={index} className="border-b border-gray-200 py-3">
                              <p className="font-medium text-gray-900">{detail.label}</p>
                              <p className="text-gray-700">{detail.value}</p>
                            </div>
                          )
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'reviews' && (
                  <>
                    <p className="text-base">{currentTab.content}</p>
                    <div className="space-y-6 pt-6">
                      <h3 className="text-xl uppercase tracking-wider text-gray-900 font-medium">
                        Customer Reviews
                      </h3>
                      <div className="space-y-8">
                        {currentTab.reviews.map((review, index) => (
                          <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <p className="font-medium text-gray-900">{review.name}</p>
                                <div className="flex text-yellow-500 mt-1">
                                  {[...Array(5)].map((_, i) => (
                                    <AiFillStar
                                      key={i}
                                      className={`w-4 h-4 ${i < review.rating ? '' : 'text-gray-300'}`}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-sm text-gray-500">{review.date}</p>
                            </div>
                            <p className="text-gray-700">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </div>

            {/* Right: Image */}
            <div className="relative h-[600px] lg:h-full min-h-[600px] lg:min-h-auto overflow-hidden rounded-2xl">
              <motion.img
                key={activeTab}
                src={currentTab.image}
                alt={currentTab.title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>
      <InstagramSection />
    </div>
  );
};

export default ProductDetails;