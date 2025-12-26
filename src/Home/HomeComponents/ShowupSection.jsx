

import React from 'react';

const ShowUpSection = () => {
    return (
        <section className="w-full min-h-[95vh] bg-white">

            {/* Desktop & Tablet: Three Columns */}
            <div className="hidden md:flex h-[95vh]">

                {/* Column 1 - HAIR REVIVAL */}
                <div className="relative w-1/3 h-full overflow-hidden group">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1640896573612-ee75aec503ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHNraW5jYXJlJTIwZ2lybHxlbnwwfHwwfHx8MA%3D%3D"
                            alt="Hair Revival"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                    </div>

                    {/* Default Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500"></div>

                    {/* Default Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 transition-all duration-500 ease-out transform group-hover:translate-y-full">
                        <div className="text-white">
                            <h3 className="text-3xl lg:text-4xl xl:text-5xl tracking-[0.4rem] mb-2">HAIR REVIVAL</h3>
                            <div className="text-xs lg:text-sm uppercase tracking-[0.2em] opacity-90 mb-3">BEAUTY STORE</div>
                            <div className="text-sm lg:text-base opacity-90 mb-4">
                                Hideal With Neural External Oils
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-white/30">
                                <div className="text-lg lg:text-xl font-medium">5H/4W P00</div>
                                <div className="text-xs uppercase tracking-[0.1em] opacity-90">STORIES MARKED</div>
                            </div>
                        </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Hover Content */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        <div className="text-center text-white p-8">
                            <h3 className="text-4xl lg:text-5xl xl:text-6xl tracking-[0.4rem] mb-4">HAIR REVIVAL</h3>
                            <div className="text-sm lg:text-base uppercase tracking-[0.2em] mb-6">Premium Hair Care Solution</div>
                            <button className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors duration-300">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>

                {/* Column 2 - EYE BROW */}
                <div className="relative w-1/3 h-full overflow-hidden group">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1686831451322-8d8e234a51e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNraW5jYXJlJTIwY3JlYW0lMjBwcm9kdWN0fGVufDB8fDB8fHww"
                            alt="Eye Brow Product"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                    </div>

                    {/* Default Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500"></div>

                    {/* Default Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 transition-all duration-500 ease-out transform group-hover:translate-y-full">
                        <div className="text-white">
                            <h3 className="text-3xl lg:text-4xl xl:text-5xl tracking-[0.4rem] mb-2">EYE BROW</h3>
                            <div className="text-xs lg:text-sm uppercase tracking-[0.2em] opacity-90 mb-3">BEAUTY STORE</div>
                            <div className="text-sm lg:text-base opacity-90 mb-4">
                                Hideal With Neural External Oils
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-white/30">
                                <div className="text-lg lg:text-xl font-medium">5H/4W P00</div>
                                <div className="text-xs uppercase tracking-[0.1em] opacity-90">STORIES MARKED</div>
                            </div>
                        </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Hover Content */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        <div className="text-center text-white p-8">
                            <h3 className="text-4xl lg:text-5xl xl:text-6xl tracking-[0.4rem] mb-4">EYE BROW</h3>
                            <div className="text-sm lg:text-base uppercase tracking-[0.2em] mb-6">Advanced Brow Enhancement</div>
                            <button className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors duration-300">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>

                {/* Column 3 - HAND SERUM */}
                <div className="relative w-1/3 h-full overflow-hidden group">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src="https://plus.unsplash.com/premium_photo-1674739375749-7efe56fc8bbb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2VydW0lMjBpbiUyMGhhbmR8ZW58MHx8MHx8fDA%3D"
                            alt="Hand Serum"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                    </div>

                    {/* Default Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-500"></div>

                    {/* Default Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 transition-all duration-500 ease-out transform group-hover:translate-y-full">
                        <div className="text-white">
                            <h3 className="text-3xl lg:text-4xl xl:text-5xl tracking-[0.4rem] mb-2">HAND SERUM</h3>
                            <div className="text-xs lg:text-sm uppercase tracking-[0.2em] opacity-90 mb-3">BEAUTY STORE</div>
                            <div className="text-sm lg:text-base opacity-90 mb-4">
                                Hideal With Neural External Oils
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-white/30">
                                <div className="text-lg lg:text-xl font-medium">5H/4W P00</div>
                                <div className="text-xs uppercase tracking-[0.1em] opacity-90">STORIES MARKED</div>
                            </div>
                        </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Hover Content */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        <div className="text-center text-white p-8">
                            <h3 className="text-4xl lg:text-5xl xl:text-6xl tracking-[0.4rem] mb-4">HAND SERUM</h3>
                            <div className="text-sm lg:text-base uppercase tracking-[0.2em] mb-6">Luxury Hand Care Formula</div>
                            <button className="px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-100 transition-colors duration-300">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {/* Mobile: Vertical Stack - Single Version */}
            <div className="flex flex-col md:hidden">

                {/* Mobile - HAIR REVIVAL */}
                <div className="relative h-screen w-full overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1640896573612-ee75aec503ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHNraW5jYXJlJTIwZ2lybHxlbnwwfHwwfHx8MA%3D%3D"
                        alt="Hair Revival"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="text-white">
                            <h3 className="text-3xl font-bold mb-2">HAIR REVIVAL</h3>
                            <div className="text-xs uppercase tracking-[0.2em] opacity-90 mb-3">BEAUTY STORE</div>
                            <div className="text-sm opacity-90 mb-4">
                                Hideal With Neural External Oils
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-white/30">
                                <div className="text-lg font-medium">5H/4W P00</div>
                                <div className="text-xs uppercase tracking-[0.1em] opacity-90">STORIES MARKED</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile - EYE BROW */}
                <div className="relative h-screen w-full overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1686831451322-8d8e234a51e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNraW5jYXJlJTIwY3JlYW0lMjBwcm9kdWN0fGVufDB8fDB8fHww"
                        alt="Eye Brow Product"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="text-white">
                            <h3 className="text-3xl font-bold mb-2">EYE BROW</h3>
                            <div className="text-xs uppercase tracking-[0.2em] opacity-90 mb-3">BEAUTY STORE</div>
                            <div className="text-sm opacity-90 mb-4">
                                Hideal With Neural External Oils
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-white/30">
                                <div className="text-lg font-medium">5H/4W P00</div>
                                <div className="text-xs uppercase tracking-[0.1em] opacity-90">STORIES MARKED</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile - HAND SERUM */}
                <div className="relative h-screen w-full overflow-hidden">
                    <img
                        src="https://plus.unsplash.com/premium_photo-1674739375749-7efe56fc8bbb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2VydW0lMjBpbiUyMGhhbmR8ZW58MHx8MHx8fDA%3D"
                        alt="Hand Serum"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="text-white">
                            <h3 className="text-3xl font-bold mb-2">HAND SERUM</h3>
                            <div className="text-xs uppercase tracking-[0.2em] opacity-90 mb-3">BEAUTY STORE</div>
                            <div className="text-sm opacity-90 mb-4">
                                Hideal With Neural External Oils
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-white/30">
                                <div className="text-lg font-medium">5H/4W P00</div>
                                <div className="text-xs uppercase tracking-[0.1em] opacity-90">STORIES MARKED</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </section>
    );
};

export default ShowUpSection;