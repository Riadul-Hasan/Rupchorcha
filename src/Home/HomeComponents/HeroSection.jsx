


import React from 'react';
import { Link } from 'react-router';

const HeroSection = () => {
    return (
        <section className="relative w-full h-[70vh] min-h-[600px] text-white overflow-hidden">

            {/* Main Container with 50/50 split */}
            <div className="flex flex-col lg:flex-row h-full">

                {/* Left Side - 50% - Beautiful Indian Woman */}
                <div className="lg:w-1/2 relative h-1/2 lg:h-full overflow-hidden bg-gray-900">
                    <img
                        src="https://i.ibb.co/SX963wp7/beautiful-indian-woman-sleeveless-top-touching-chin-smiling-camera-116547-99812.avif"
                        alt="Beautiful Indian woman smiling"
                        className="w-full h-full object-cover object-center lg:object-[center_30%]"
                    />
                    {/* Light gradient overlay for better visibility */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent lg:from-black/30"></div>
                </div>

                {/* Right Side - 50% - Cosmetic Product */}
                <div className="lg:w-1/2 relative h-1/2 lg:h-full overflow-hidden bg-gray-800">
                    <img
                        src="https://plus.unsplash.com/premium_photo-1681236320971-23efae0c7d9f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fGNvc21ldGljJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
                        alt="Cosmetic Product"
                        className="w-full h-full object-cover object-center"
                    />
                    {/* Light gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-black/20 to-transparent lg:from-black/30"></div>
                </div>

                {/* Centered Content - Mobile responsive */}
                <div className="absolute inset-0 flex items-center justify-center z-30">
                    <div className="text-center px-4 sm:px-6">
                       {/* REVITALIZING TONING and Note */}
                        <div className="text-center bg-black/40 backdrop-blur-sm px-4 sm:px-6 py-4 sm:py-6 rounded-2xl sm:rounded-3xl max-w-md mx-auto">
                            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] uppercase mb-2 px-2">
                                REVITALIZING TONING
                            </h3>
                            <div className="text-sm sm:text-base font-light tracking-wider italic text-gray-200 max-w-xs mx-auto">
                                Experience the glow of premium Ayurvedic skincare
                            </div>
                        </div>
                          {/* SHOP NOW Button */}
                       <Link to="/products">
                             <button className="bg-white text-gray-900 px-6 sm:px-8 py-3 mt-6 sm:py-4 md:px-10 md:py-4 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl mb-6 sm:mb-8 md:mb-12 text-sm sm:text-base tracking-[0.15em] sm:tracking-[0.2em] uppercase font-light active:scale-95">
                            SHOP NOW
                        </button>
                       </Link>

                    </div>
                </div>

                {/* Bottom Right - cream text - Mobile responsive */}
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 lg:bottom-12 lg:right-12 z-30">
                    <div className="text-right">
                        <span className="text-xs sm:text-sm md:text-base lg:text-lg font-light tracking-[0.1em] sm:tracking-[0.15em] uppercase text-white bg-black/40 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                            cream
                        </span>
                    </div>
                </div>

                {/* Bottom Left - Additional info for mobile */}
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8 lg:hidden z-30">
                    <div className="text-left">
                        <span className="text-xs sm:text-sm font-light tracking-[0.1em] uppercase text-white bg-black/40 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                            RUPCHORCHA
                        </span>
                    </div>
                </div>
            </div>

            {/* Subtle gradient overlays for mobile optimization */}
            <div className="absolute inset-0 lg:hidden bg-gradient-to-t from-black/30 via-transparent to-transparent z-0"></div>
            <div className="absolute inset-0 lg:hidden bg-gradient-to-b from-black/20 via-transparent to-transparent z-0"></div>

        </section>
    );
};

export default HeroSection;


