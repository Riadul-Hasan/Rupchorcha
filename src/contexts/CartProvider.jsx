// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const CartContext = createContext();

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error('useCart must be used within a CartProvider');
//   }
//   return context;
// };

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);
//   const [cartVisible, setCartVisible] = useState(false);
//   const [cartCount, setCartCount] = useState(0);

//   // Load cart from localStorage on initial render
//   useEffect(() => {
//     const savedCart = localStorage.getItem('rupchorcha_cart');
//     if (savedCart) {
//       setCart(JSON.parse(savedCart));
//     }
//   }, []);

//   // Update cart count whenever cart changes
//   useEffect(() => {
//     const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
//     setCartCount(totalItems);

//     // Save to localStorage
//     localStorage.setItem('rupchorcha_cart', JSON.stringify(cart));
//   }, [cart]);

//   // Add item to cart
//   const addToCart = (product, quantity = 1, selectedSize = '300 ML') => {
//     setCart(prevCart => {
//       const existingItemIndex = prevCart.findIndex(
//         item => item.id === product.id && item.size === selectedSize
//       );

//       let updatedCart;

//       if (existingItemIndex !== -1) {
//         // Update quantity if item exists
//         updatedCart = prevCart.map((item, index) =>
//           index === existingItemIndex
//             ? { ...item, quantity: item.quantity + quantity }
//             : item
//         );

//         toast.success(`Updated ${product.name} quantity in cart!`, {
//           position: "top-right",
//           autoClose: 2000,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//         });
//       } else {
//         // Add new item
//         const cartItem = {
//           id: product.id,
//           slug: product.slug,
//           name: product.name,
//           price: product.price,
//           originalPrice: product.originalPrice || null,
//           image: product.primaryImage || product.images?.primary,
//           size: selectedSize,
//           quantity: quantity,
//           category: product.category
//         };

//         updatedCart = [...prevCart, cartItem];

//         toast.success(`${product.name} added to cart!`, {
//           position: "top-right",
//           autoClose: 2000,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//         });
//       }

//       // Show cart dropdown when adding items
//       setCartVisible(true);

//       return updatedCart;
//     });
//   };

//   // Remove item from cart
//   const removeFromCart = (itemId, size) => {
//     setCart(prevCart => 
//       prevCart.filter(item => !(item.id === itemId && item.size === size))
//     );

//     toast.info('Item removed from cart!', {
//       position: "top-right",
//       autoClose: 2000,
//       hideProgressBar: false,
//       closeOnClick: true,
//       pauseOnHover: true,
//       draggable: true,
//     });
//   };

//   // Update item quantity
//   const updateQuantity = (itemId, size, newQuantity) => {
//     if (newQuantity < 1) {
//       removeFromCart(itemId, size);
//       return;
//     }

//     setCart(prevCart =>
//       prevCart.map(item =>
//         item.id === itemId && item.size === size
//           ? { ...item, quantity: newQuantity }
//           : item
//       )
//     );
//   };

//   // Clear cart
//   const clearCart = () => {
//     setCart([]);
//     toast.info('Cart cleared!', {
//       position: "top-right",
//       autoClose: 2000,
//       hideProgressBar: false,
//       closeOnClick: true,
//       pauseOnHover: true,
//       draggable: true,
//     });
//   };

//   // Calculate cart total
//   const getCartTotal = () => {
//     return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
//   };

//   // Calculate total savings
//   const getTotalSavings = () => {
//     return cart.reduce((total, item) => {
//       if (item.originalPrice) {
//         return total + ((item.originalPrice - item.price) * item.quantity);
//       }
//       return total;
//     }, 0);
//   };

//   const value = {
//     cart,
//     cartCount,
//     cartVisible,
//     setCartVisible,
//     addToCart,
//     removeFromCart,
//     updateQuantity,
//     clearCart,
//     getCartTotal,
//     getTotalSavings
//   };

//   return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
// };

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import Swal from 'sweetalert2';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartVisible, setCartVisible] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load cart from localStorage on mount - only once
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('rupchorcha_cart');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
        console.log('📥 Cart loaded from localStorage:', parsedCart);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
      setCart([]);
    } finally {
      setIsInitialized(true);
    }
  }, []); // Empty dependency array - runs only once on mount

  // Save cart to localStorage when cart changes
  useEffect(() => {
    if (!isInitialized) return; // Don't save on initial load

    try {
      localStorage.setItem('rupchorcha_cart', JSON.stringify(cart));
      console.log('💾 Cart saved to localStorage:', cart);
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart, isInitialized]);

  // Update cart count when cart changes
  useEffect(() => {
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    setCartCount(totalItems);
    console.log('🔢 Cart count updated:', totalItems);
  }, [cart]);

  const getTotalSavings = useCallback(() => {
    return cart.reduce((total, item) => {
      if (item.originalPrice) {
        return total + ((item.originalPrice - item.price) * (item.quantity || 1));
      }
      return total;
    }, 0);
  }, [cart]);

  const directCheckout = (product, quantity = 1) => {
    const productForCart = {
      ...product,
      quantity: quantity
    };
    // Return product for direct checkout
    return productForCart;
  };

  // Improved addToCart function
  const addToCart = useCallback((product, quantity = 1) => {
    console.log('🛒 addToCart called with:', product);

    if (!product) {
      console.error('No product provided to addToCart');
      return;
    }

    setCart(prevCart => {
      // Get product ID
      const productId = product._id || product.id || `product-${Date.now()}-${Math.random()}`;

      // Get product price
      let price = 0;
      if (typeof product.price === 'number') {
        price = product.price;
      } else if (product.price && typeof product.price === 'object') {
        price = product.price.current || product.price.mrp || product.price.selling || 0;
      } else if (product.priceCurrent) {
        price = product.priceCurrent;
      }

      // Validate price
      if (isNaN(price) || price <= 0) {
        console.warn('Invalid price detected, using default price');
        price = 199; // Default price
      }

      // Get product name
      const name = product.name || product.productName || 'Unknown Product';

      // Get product image
      let image = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9";
      if (product.primaryImage) image = product.primaryImage;
      else if (product.image) image = product.image;
      else if (product.images && product.images.primary) image = product.images.primary;
      else if (product.images && product.images[0]) image = product.images[0];

      console.log('📋 Processed product:', { productId, name, price, image });

      // Check if product already exists
      const existingItemIndex = prevCart.findIndex(item => item.id === productId);

      let updatedCart;

      if (existingItemIndex > -1) {
        // Update existing item
        updatedCart = prevCart.map((item, index) => {
          if (index === existingItemIndex) {
            const newQuantity = (item.quantity || 1) + quantity;
            return {
              ...item,
              quantity: newQuantity
            };
          }
          return item;
        });

        Swal.fire({
          icon: 'success',
          title: 'Updated!',
          text: `Increased ${name} quantity to ${updatedCart[existingItemIndex].quantity}`,
          timer: 1500,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      } else {
        // Add new item
        const newItem = {
          id: productId,
          name: name,
          price: price,
          image: image,
          quantity: quantity,
          slug: product.slug || name.toLowerCase().replace(/ /g, '-'),
          category: product.category || product.productCategory || 'Uncategorized',
          // Store original product for reference
          originalProduct: product
        };

        updatedCart = [...prevCart, newItem];

        Swal.fire({
          icon: 'success',
          title: 'Added to Cart!',
          text: `${name} has been added to your cart`,
          timer: 1500,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      }

      console.log('✅ Updated cart:', updatedCart);
      return updatedCart;
    });

    // Show cart dropdown
    setCartVisible(true);

    // Auto-hide cart after 3 seconds
    setTimeout(() => {
      setCartVisible(false);
    }, 3000);
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart(prev => {
      const updatedCart = prev.filter(item => item.id !== itemId);

      Swal.fire({
        icon: 'info',
        title: 'Removed!',
        text: 'Item removed from cart',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });

      return updatedCart;
    });
  }, []);

  const updateQuantity = useCallback((itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }

    setCart(prev => prev.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);

    Swal.fire({
      icon: 'info',
      title: 'Cart Cleared!',
      text: 'All items have been removed from cart',
      timer: 1500,
      showConfirmButton: false,
      toast: true,
      position: 'top-end'
    });
  }, []);

  const getCartTotal = useCallback(() => {
    return cart.reduce((total, item) => {
      const quantity = item.quantity || 1;
      const price = item.price || 0;
      return total + (price * quantity);
    }, 0);
  }, [cart]);

  const value = {
    cart,
    cartCount,
    cartVisible,
    setCartVisible,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    isInitialized,
    getTotalSavings,
    directCheckout

  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};