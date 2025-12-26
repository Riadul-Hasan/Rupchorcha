import React from 'react';
import { FaInstagram } from 'react-icons/fa';

const InstagramSection = () => {
    const instagramPosts = [
        { id: 1, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { id: 2, image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { id: 3, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { id: 4, image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
        { id: 5, image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
    ];

    return (
        <section className="py-16  ">
            <div className="max-w-auto mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <FaInstagram className="text-2xl text-gray-700" />
                        <h3 className="text-sm uppercase tracking-[0.3em] text-gray-500">FOLLOW US</h3>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-gray-900">
                        @rupChopcha
                    </h2>
                </div>

                {/* 5 Images in Single Row */}
                <div className="flex flex-col md:flex-row   mb-12">
                    {instagramPosts.map((post) => (
                        <div
                            key={post.id}
                            className="relative flex-1 aspect-square overflow-hidden  group cursor-pointer"
                        >
                            {/* Image */}
                            <img
                                src={post.image}
                                alt="Instagram post"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />

                            {/* Instagram Logo Overlay on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-pink-600/0 to-amber-600/0 group-hover:from-purple-600/40 group-hover:via-pink-600/40 group-hover:to-amber-600/40 transition-all duration-500 flex items-center justify-center">
                                <div className="transform -translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                                    <FaInstagram className="text-white text-3xl md:text-4xl" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Follow Button */}
                <div className="text-center ">
                    <button className="px-8 py-3 border-2  border-gray-900 text-gray-900 text-sm uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-all duration-300">
                        VIEW MORE ON INSTAGRAM
                    </button>
                </div>
            </div>
        </section>
    );
};

export default InstagramSection;