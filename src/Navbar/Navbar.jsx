


// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { CiShoppingCart, CiHeart } from 'react-icons/ci';
// import { IoMdSearch, IoMdClose } from 'react-icons/io';
// import { RxAvatar } from 'react-icons/rx';
// import { MdKeyboardArrowDown } from 'react-icons/md';

// const Navbar = () => {
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);

//     const categories = [
//         { name: 'SHOP ALL', path: '/products' },
//         { name: 'FACE PRODUCTS', path: '/shop/face' },
//         { name: 'HAIR CARE', path: '/shop/hair' },
//         { name: 'BODY SKIN CARE', path: '/shop/body' },
//         { name: 'SERUMS & OILS', path: '/shop/serums' },
//         { name: 'EYE CARE', path: '/shop/eye' },
//         { name: 'LIP CARE', path: '/shop/lip' },
//         { name: 'GIFT SETS', path: '/shop/gifts' }
//     ];

//     return (
//         <div>
//             {/* Top Announcement Bar */}
//             <div className='text-sm bg-[#ffa9a2] text-black p-3 text-center font-light tracking-wide'>
//                 GET UP TO 60% SAVINGS WITH CODE <span className='font-semibold ml-1'>FRIDAYGLOW</span>
//             </div>

//             {/* Main Navbar */}
//             <nav className="bg-[#f5eee7] px-6 md:px-12 shadow-sm sticky top-0 z-50">
//                 <div className="container mx-auto">
//                     <div className="flex items-center justify-between">

//                         {/* Left - Logo */}
//                         <div className="flex items-center">
//                             <Link to="/" className="flex items-center">
//                                 <img
//                                     src="https://i.ibb.co/gLsDJDh3/Untitled-design-1-removebg-preview.png"
//                                     alt="Brand Logo"
//                                     className="h-14 md:h-20 w-auto"
//                                 />
//                             </Link>
//                         </div>

//                         {/* Center - Navigation Links (Desktop) */}
//                         <div className="hidden lg:flex items-center justify-center flex-1">
//                             <ul className="flex items-center gap-20 font-light tracking-wider text-gray-800">
//                                 <li>
//                                     <Link to="/" className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2">
//                                         HOME
//                                     </Link>
//                                 </li>

//                                 {/* Shop with Dropdown - Now with click to open */}
//                                 <li className="relative">
//                                     <button
//                                         className="flex items-center gap-1 hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2"
//                                         onClick={() => setIsShopDropdownOpen(!isShopDropdownOpen)}
//                                         onMouseEnter={() => setIsShopDropdownOpen(true)}
//                                     >
//                                         SHOP
//                                         <MdKeyboardArrowDown className={`text-lg transition-transform duration-300 ${isShopDropdownOpen ? 'rotate-180' : ''}`} />
//                                     </button>

//                                     {/* Shop Dropdown */}
//                                     {isShopDropdownOpen && (
//                                         <div
//                                             className="absolute top-full left-0 mt-2 w-80 md:w-96 bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200"
//                                             onMouseEnter={() => setIsShopDropdownOpen(true)}
//                                             onMouseLeave={() => setIsShopDropdownOpen(false)}
//                                         >
//                                             <div className="p-6">
//                                                 <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4 font-medium">SHOP BY CATEGORY</h3>
//                                                 <div className="grid grid-cols-2 gap-3">
//                                                     {categories.map((category, index) => (
//                                                         <Link
//                                                             key={index}
//                                                             to={category.path}
//                                                             className="group"
//                                                             onClick={() => setIsShopDropdownOpen(false)}
//                                                         >
//                                                             <div className="text-sm uppercase tracking-wider text-gray-700 hover:text-black p-3 rounded-lg hover:bg-[#f5eee7] transition-all duration-300 border border-transparent hover:border-gray-200 group-hover:shadow-sm">
//                                                                 {category.name}
//                                                             </div>
//                                                         </Link>
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     )}
//                                 </li>

//                                 <li>
//                                     <Link to="/faq" className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2">
//                                         FAQ
//                                     </Link>
//                                 </li>
//                                 <li>
//                                     <Link to="/contact" className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2">
//                                         CONTACT
//                                     </Link>
//                                 </li>
//                             </ul>
//                         </div>

//                         {/* Right - Icons */}
//                         <div className="flex items-center gap-6 md:gap-8">
//                             {/* Search */}
//                             <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300 hidden md:block">
//                                 <IoMdSearch className="text-xl md:text-2xl" />
//                             </button>

//                             {/* Account */}
//                             <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300 hidden md:block">
//                                 <RxAvatar className="text-xl md:text-2xl" />
//                             </button>

//                             {/* Wishlist */}
//                             <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300">
//                                 <CiHeart className="text-xl md:text-2xl" />
//                             </button>

//                             {/* Cart */}
//                             <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300 relative">
//                                 <CiShoppingCart className="text-xl md:text-2xl" />
//                                 <span className="absolute -top-2 -right-2 bg-[#ffa9a2] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
//                                     0
//                                 </span>
//                             </button>

//                             {/* Mobile Menu Toggle Button */}
//                             <button
//                                 className="lg:hidden text-gray-800"
//                                 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//                             >
//                                 {isMobileMenuOpen ? (
//                                     <IoMdClose className="h-6 w-6" />
//                                 ) : (
//                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
//                                     </svg>
//                                 )}
//                             </button>
//                         </div>
//                     </div>

//                     {/* Mobile Navigation Menu */}
//                     {isMobileMenuOpen && (
//                         <div className="lg:hidden mt-6 pb-6 border-t border-gray-200 pt-6">
//                             <div className="flex flex-col items-center gap-6">
//                                 {/* Mobile Navigation Links */}
//                                 <ul className="flex flex-col items-center gap-6 font-light tracking-wider text-gray-800 w-full">
//                                     <li className="w-full text-center">
//                                         <Link
//                                             to="/"
//                                             className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block"
//                                             onClick={() => setIsMobileMenuOpen(false)}
//                                         >
//                                             HOME
//                                         </Link>
//                                     </li>

//                                     {/* Mobile Shop with Categories */}
//                                     <li className="w-full">
//                                         <div className="text-center">
//                                             <button
//                                                 className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block w-full"
//                                                 onClick={() => setIsShopDropdownOpen(!isShopDropdownOpen)}
//                                             >
//                                                 SHOP
//                                                 <MdKeyboardArrowDown className={`inline-block ml-1 transition-transform duration-300 ${isShopDropdownOpen ? 'rotate-180' : ''}`} />
//                                             </button>

//                                             {/* Mobile Categories Grid - Shows only when clicked */}
//                                             {isShopDropdownOpen && (
//                                                 <div className="mt-4 bg-white rounded-lg p-4 mx-4 shadow-inner">
//                                                     <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3 font-medium">CATEGORIES</h3>
//                                                     <div className="grid grid-cols-2 gap-3">
//                                                         {categories.map((category, index) => (
//                                                             <Link
//                                                                 key={index}
//                                                                 to={category.path}
//                                                                 className="text-xs uppercase tracking-wider text-gray-700 hover:text-black p-2 rounded border border-gray-100 hover:bg-gray-50 transition-all duration-200"
//                                                                 onClick={() => {
//                                                                     setIsShopDropdownOpen(false);
//                                                                     setIsMobileMenuOpen(false);
//                                                                 }}
//                                                             >
//                                                                 {category.name}
//                                                             </Link>
//                                                         ))}
//                                                     </div>
//                                                 </div>
//                                             )}
//                                         </div>
//                                     </li>

//                                     <li className="w-full text-center">
//                                         <Link
//                                             to="/faq"
//                                             className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block"
//                                             onClick={() => setIsMobileMenuOpen(false)}
//                                         >
//                                             FAQ
//                                         </Link>
//                                     </li>
//                                     <li className="w-full text-center">
//                                         <Link
//                                             to="/contact"
//                                             className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block"
//                                             onClick={() => setIsMobileMenuOpen(false)}
//                                         >
//                                             CONTACT
//                                         </Link>
//                                     </li>
//                                 </ul>

//                                 {/* Mobile Icons */}
//                                 <div className="flex items-center gap-8 pt-4">
//                                     <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300">
//                                         <IoMdSearch className="text-2xl" />
//                                     </button>
//                                     <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300">
//                                         <RxAvatar className="text-2xl" />
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </nav>
//         </div>
//     );
// };

// export default Navbar;


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CiShoppingCart, CiHeart } from 'react-icons/ci';
import { IoMdSearch, IoMdClose } from 'react-icons/io';
import { RxAvatar } from 'react-icons/rx';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { useCart } from '../contexts/CartProvider';
import CartDropdown from '../Components/CartDropdown';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);
    const { cartCount, setCartVisible } = useCart();

    const categories = [
        { name: 'SHOP ALL', path: '/products' },
        { name: 'FACE PRODUCTS', path: '/shop/face' },
        { name: 'HAIR CARE', path: '/shop/hair' },
        { name: 'BODY SKIN CARE', path: '/shop/body' },
        { name: 'SERUMS & OILS', path: '/shop/serums' },
        { name: 'EYE CARE', path: '/shop/eye' },
        { name: 'LIP CARE', path: '/shop/lip' },
        { name: 'GIFT SETS', path: '/shop/gifts' }
    ];

    return (
        <div>
            {/* Top Announcement Bar */}
            <div className='text-sm bg-[#ffa9a2] text-black p-3 text-center font-light tracking-wide'>
                GET UP TO 60% SAVINGS WITH CODE <span className='font-semibold ml-1'>FRIDAYGLOW</span>
            </div>

            {/* Main Navbar */}
            <nav className="bg-[#f5eee7] px-6 md:px-12 shadow-sm sticky top-0 z-50">
                <div className="container mx-auto">
                    <div className="flex items-center justify-between">

                        {/* Left - Logo */}
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center">
                                <img
                                    src="https://i.ibb.co/gLsDJDh3/Untitled-design-1-removebg-preview.png"
                                    alt="Brand Logo"
                                    className="h-14 md:h-20 w-auto"
                                />
                            </Link>
                        </div>

                        {/* Center - Navigation Links (Desktop) */}
                        <div className="hidden lg:flex items-center justify-center flex-1">
                            <ul className="flex items-center gap-20 font-light tracking-wider text-gray-800">
                                <li>
                                    <Link to="/" className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2">
                                        HOME
                                    </Link>
                                </li>

                                {/* Shop with Dropdown - Now with click to open */}
                                <li className="relative">
                                    <button
                                        className="flex items-center gap-1 hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2"
                                        onClick={() => setIsShopDropdownOpen(!isShopDropdownOpen)}
                                        onMouseEnter={() => setIsShopDropdownOpen(true)}
                                    >
                                        SHOP
                                        <MdKeyboardArrowDown className={`text-lg transition-transform duration-300 ${isShopDropdownOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Shop Dropdown */}
                                    {isShopDropdownOpen && (
                                        <div
                                            className="absolute top-full left-0 mt-2 w-80 md:w-96 bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200"
                                            onMouseEnter={() => setIsShopDropdownOpen(true)}
                                            onMouseLeave={() => setIsShopDropdownOpen(false)}
                                        >
                                            <div className="p-6">
                                                <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4 font-medium">SHOP BY CATEGORY</h3>
                                                <div className="grid grid-cols-2 gap-3">
                                                    {categories.map((category, index) => (
                                                        <Link
                                                            key={index}
                                                            to={category.path}
                                                            className="group"
                                                            onClick={() => setIsShopDropdownOpen(false)}
                                                        >
                                                            <div className="text-sm uppercase tracking-wider text-gray-700 hover:text-black p-3 rounded-lg hover:bg-[#f5eee7] transition-all duration-300 border border-transparent hover:border-gray-200 group-hover:shadow-sm">
                                                                {category.name}
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </li>

                                <li>
                                    <Link to="/faq" className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2">
                                        FAQ
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/contact" className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-2">
                                        CONTACT
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Right - Icons */}
                        <div className="flex items-center gap-6 md:gap-8">
                            {/* Search */}
                            <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300 hidden md:block">
                                <IoMdSearch className="text-xl md:text-2xl" />
                            </button>

                            {/* Account */}
                            <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300 hidden md:block">
                                <RxAvatar className="text-xl md:text-2xl" />
                            </button>

                            {/* Wishlist */}
                            <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300">
                                <CiHeart className="text-xl md:text-2xl" />
                            </button>

                            {/* Cart */}
                            <button 
                                className="text-gray-800 hover:text-gray-600 transition-colors duration-300 relative cart-icon"
                                onClick={() => setCartVisible(true)}
                            >
                                <CiShoppingCart className="text-xl md:text-2xl" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-[#ffa9a2] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </button>

                            {/* Mobile Menu Toggle Button */}
                            <button
                                className="lg:hidden text-gray-800"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? (
                                    <IoMdClose className="h-6 w-6" />
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation Menu */}
                    {isMobileMenuOpen && (
                        <div className="lg:hidden mt-6 pb-6 border-t border-gray-200 pt-6">
                            <div className="flex flex-col items-center gap-6">
                                {/* Mobile Navigation Links */}
                                <ul className="flex flex-col items-center gap-6 font-light tracking-wider text-gray-800 w-full">
                                    <li className="w-full text-center">
                                        <Link
                                            to="/"
                                            className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            HOME
                                        </Link>
                                    </li>

                                    {/* Mobile Shop with Categories */}
                                    <li className="w-full">
                                        <div className="text-center">
                                            <button
                                                className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block w-full"
                                                onClick={() => setIsShopDropdownOpen(!isShopDropdownOpen)}
                                            >
                                                SHOP
                                                <MdKeyboardArrowDown className={`inline-block ml-1 transition-transform duration-300 ${isShopDropdownOpen ? 'rotate-180' : ''}`} />
                                            </button>

                                            {/* Mobile Categories Grid - Shows only when clicked */}
                                            {isShopDropdownOpen && (
                                                <div className="mt-4 bg-white rounded-lg p-4 mx-4 shadow-inner">
                                                    <h3 className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3 font-medium">CATEGORIES</h3>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        {categories.map((category, index) => (
                                                            <Link
                                                                key={index}
                                                                to={category.path}
                                                                className="text-xs uppercase tracking-wider text-gray-700 hover:text-black p-2 rounded border border-gray-100 hover:bg-gray-50 transition-all duration-200"
                                                                onClick={() => {
                                                                    setIsShopDropdownOpen(false);
                                                                    setIsMobileMenuOpen(false);
                                                                }}
                                                            >
                                                                {category.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </li>

                                    <li className="w-full text-center">
                                        <Link
                                            to="/faq"
                                            className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            FAQ
                                        </Link>
                                    </li>
                                    <li className="w-full text-center">
                                        <Link
                                            to="/contact"
                                            className="hover:text-gray-600 transition-colors duration-300 text-sm uppercase py-3 block"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            CONTACT
                                        </Link>
                                    </li>
                                </ul>

                                {/* Mobile Icons */}
                                <div className="flex items-center gap-8 pt-4">
                                    <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300">
                                        <IoMdSearch className="text-2xl" />
                                    </button>
                                    <button className="text-gray-800 hover:text-gray-600 transition-colors duration-300">
                                        <RxAvatar className="text-2xl" />
                                    </button>
                                    {/* Mobile Cart Button */}
                                    <button 
                                        className="text-gray-800 hover:text-gray-600 transition-colors duration-300 relative"
                                        onClick={() => {
                                            setCartVisible(true);
                                            setIsMobileMenuOpen(false);
                                        }}
                                    >
                                        <CiShoppingCart className="text-2xl" />
                                        {cartCount > 0 && (
                                            <span className="absolute -top-2 -right-2 bg-[#ffa9a2] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                                {cartCount}
                                            </span>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Cart Dropdown */}
            <CartDropdown />
        </div>
    );
};

export default Navbar;