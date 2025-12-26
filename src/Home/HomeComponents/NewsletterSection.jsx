import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const NewsletterSection = () => {
    return (
        <section className="py-12 md:py-16 min-h-[40vh] px-4 md:px-8 bg-[#f8acac]">
            <div className="w-auto mx-auto">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 md:gap-16">
                    {/* Left Side - Main Text */}
                    <div className="lg:w-2/5">
                        <h2 className="text-4xl md:text-5xl font-serif tracking-[0.2rem] font-bold text-gray-900 leading-tight">
                            GLOW FIRST!
                        </h2>
                        <h3 className="text-3xl md:text-4xl font-serif tracking-[0.2rem] font-light text-gray-900 mt-4 tracking-wide">
                            SIGN UP FOR UPDATES
                        </h3>
                    </div>

                    {/* Right Side - Content */}
                    <div className="lg:w-2/5">
                        <div className="space-y-8">
                            {/* Header with decorative line */}
                            <div>
                                <p className="text-gray-600 text-sm uppercase tracking-[0.3em] mb-4">
                                    SUBSCRIBE TO OUR NEWSLETTER
                                </p>
                                <div className="h-px w-16 bg-gradient-to-r from-gray-300 to-transparent mb-6"></div>
                            </div>

                            {/* Email Input with beautiful styling */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-400 to-orange-400 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                                <div className="relative">
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        className="w-full py-4 px-6 text-gray-900 bg-white/95 backdrop-blur-sm border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/20 placeholder:text-gray-400 text-sm shadow-sm"
                                    />
                                    <button className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-md hover:bg-gray-800 transition-all duration-300 group-hover:gap-3">
                                        <span className="text-sm font-medium tracking-wider">SUBMIT</span>
                                        <FaArrowRight className="text-xs" />
                                    </button>
                                </div>
                            </div>

                            {/* Benefits List */}
                            <div className="space-y-3 pt-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-900"></div>
                                    <span className="text-xs text-gray-600">Exclusive offers & discounts</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-900"></div>
                                    <span className="text-xs text-gray-600">New product launches</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-900"></div>
                                    <span className="text-xs text-gray-600">Skincare tips & tutorials</span>
                                </div>
                            </div>

                            {/* Privacy Note */}
                            <p className="text-gray-500 text-xs pt-4 border-t border-gray-200/50">
                                Your privacy is important. We'll never share your email.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom decorative element */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-300/50 to-transparent mt-12"></div>
            </div>
        </section>
    );
};

export default NewsletterSection;