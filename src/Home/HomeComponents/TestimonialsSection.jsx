

// import React, { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// const TestimonialsSection = () => {
//     const testimonials = [
//         {
//             id: 1,
//             quote: "BEAUTY STORE'S FACE CREAM IS A TOTAL GAME-CHANGER. IT SINKS INTO MY SKIN INSTANTLY, LEAVING IT FEELING SMOOTH, NOURISHED, AND NATURALLY RADIANT. I FINALLY FOUND A MOISTURIZER THAT WORKS WITHOUT ANY IRRITATION ABSOLUTELY LOVE IT!",
//             name: "VENNES BUYES",
//             location: "The House in North Lake & Down\nSouthern Railway, New York City",
//             rating: 5,
//             initials: "VB"
//         },
//         {
//             id: 2,
//             quote: "THIS SERUM TRANSFORMED MY SKIN IN JUST TWO WEEKS. THE TEXTURE IS SO LUXURIOUS AND IT ABSORBS COMPLETELY WITHOUT ANY GREASY RESIDUE. MY COMPLEXION HAS NEVER LOOKED BETTER!",
//             name: "SOPHIE M",
//             location: "Los Angeles, California",
//             rating: 5,
//             initials: "SM"
//         },
//         {
//             id: 3,
//             quote: "AFTER YEARS OF STRUGGLING WITH SENSITIVE SKIN, I'VE FINALLY FOUND PRODUCTS THAT DON'T CAUSE REACTIONS. THE GENTLE FORMULA IS PERFECT FOR MY SKIN TYPE AND THE RESULTS ARE VISIBLE.",
//             name: "EDWARD SMITH",
//             location: "Chicago, Illinois",
//             rating: 5,
//             initials: "ES"
//         }
//     ];

//     const [currentIndex, setCurrentIndex] = useState(0);

//     const nextTestimonial = () => {
//         setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
//     };

//     const prevTestimonial = () => {
//         setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
//     };

//     return (
//         <section className="min-h-screen py-12  px-4 md:px-8" style={{ backgroundColor: '#F8E1DB' }}>
//             <div className="max-w-6xl mx-auto">
//                 {/* Section Header */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     className="text-center mb-12 md:mb-20"
//                 >
//                     <h2 className="text-xs md:text-sm uppercase tracking-[0.3em] text-gray-700 mb-3 md:mb-4">
//                         CLIENT TESTIMONIALS
//                     </h2>
//                     <h3 className="text-3xl md:text-5xl lg:text-6xl font-serif text-black">
//                         What Our Clients Say
//                     </h3>
//                 </motion.div>

//                 {/* Testimonial Slider Container */}
//                 <div className="relative">
//                     <AnimatePresence mode="wait">
//                         <motion.div
//                             key={currentIndex}
//                             initial={{ opacity: 0, x: 100 }}
//                             animate={{ opacity: 1, x: 0 }}
//                             exit={{ opacity: 0, x: -100 }}
//                             transition={{ duration: 0.5 }}
//                             className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden"
//                         >
//                             <div className="flex flex-col lg:flex-row min-h-[500px] md:min-h-[600px]">
//                                 {/* Left Column - Quote */}
//                                 <div className="p-6 md:p-8  flex-1 flex flex-col justify-center bg-white">
//                                     <div className="mb-6 md:mb-8">
//                                         <FaQuoteLeft className="text-3xl md:text-4xl text-black mb-4 md:mb-6" />
//                                         <p className="text-lg md:text-lg lg:text-xl leading-relaxed text-black font-light tracking-wide">
//                                             {testimonials[currentIndex].quote}
//                                         </p>
//                                     </div>

//                                     {/* Divider */}
//                                     <div className="flex items-center gap-4 mb-6 md:mb-8">
//                                         <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
//                                         <div className="text-black text-lg md:text-xl">* * *</div>
//                                         <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
//                                     </div>

//                                     {/* Stars */}
//                                     <div className="flex gap-1 mb-6">
//                                         {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
//                                             <FaStar key={i} className="text-black text-lg md:text-xl" />
//                                         ))}
//                                     </div>
//                                 </div>

//                                 {/* Right Column - Client Info */}
//                                 <div className="p-6 md:p-8 lg:p-12 flex-1 flex flex-col justify-center items-center text-center bg-gray-50">
//                                     {/* Client Initials Circle */}
//                                     <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full bg-black flex items-center justify-center mb-6 md:mb-8">
//                                         <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
//                                             {testimonials[currentIndex].initials}
//                                         </span>
//                                     </div>

//                                     {/* Client Name */}
//                                     <h4 className="text-2xl md:text-3xl lg:text-4xl font-serif text-black mb-3 md:mb-4">
//                                         {testimonials[currentIndex].name}
//                                     </h4>

//                                     {/* Location */}
//                                     <div className="text-gray-800 mb-6 md:mb-8 whitespace-pre-line">
//                                         {testimonials[currentIndex].location.split('\n').map((line, i) => (
//                                             <p key={i} className="mb-1 text-sm md:text-base">{line}</p>
//                                         ))}
//                                     </div>

//                                     {/* Divider */}
//                                     <div className="h-px w-20 md:w-24 bg-gradient-to-r from-transparent via-gray-800 to-transparent mb-6 md:mb-8"></div>

//                                     {/* Signature */}
//                                     <div className="italic text-gray-800 text-lg md:text-xl">
//                                         - {testimonials[currentIndex].name.split(' ')[0].toUpperCase()}
//                                     </div>
//                                 </div>
//                             </div>
//                         </motion.div>
//                     </AnimatePresence>

//                     {/* Navigation Buttons */}
//                     <div className="flex justify-center gap-6 md:gap-8 mt-8 md:mt-12">
//                         <button
//                             onClick={prevTestimonial}
//                             className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110"
//                         >
//                             <FaChevronLeft className="text-white text-lg md:text-xl" />
//                         </button>
//                         <button
//                             onClick={nextTestimonial}
//                             className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110"
//                         >
//                             <FaChevronRight className="text-white text-lg md:text-xl" />
//                         </button>
//                     </div>

//                     {/* Dots Indicator */}
//                     <div className="flex justify-center gap-2 md:gap-3 mt-6 md:mt-8">
//                         {testimonials.map((_, index) => (
//                             <button
//                                 key={index}
//                                 onClick={() => setCurrentIndex(index)}
//                                 className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${index === currentIndex
//                                         ? 'bg-black w-6 md:w-8'
//                                         : 'bg-gray-400 hover:bg-gray-600'
//                                     }`}
//                             />
//                         ))}
//                     </div>
//                 </div>

//                 {/* Bottom Text */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: 0.2 }}
//                     className="text-center mt-12 md:mt-16"
//                 >
//                     <p className="text-gray-800 text-sm md:text-base max-w-2xl mx-auto">
//                         Join thousands of satisfied customers who have transformed their skincare routine with our premium products.
//                     </p>
//                 </motion.div>
//             </div>
//         </section>
//     );
// };

// export default TestimonialsSection;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const TestimonialsSection = () => {
    const testimonials = [
        {
            id: 1,
            quote: "BEAUTY STORE'S FACE CREAM IS A TOTAL GAME-CHANGER. IT SINKS INTO MY SKIN INSTANTLY, LEAVING IT FEELING SMOOTH, NOURISHED, AND NATURALLY RADIANT. I FINALLY FOUND A MOISTURIZER THAT WORKS WITHOUT ANY IRRITATION ABSOLUTELY LOVE IT!",
            name: "VENNES BUYES",
            location: "The House in North Lake & Down\nSouthern Railway, New York City",
            rating: 5,
            avatar: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww"
        },
        {
            id: 2,
            quote: "THIS SERUM TRANSFORMED MY SKIN IN JUST TWO WEEKS. THE TEXTURE IS SO LUXURIOUS AND IT ABSORBS COMPLETELY WITHOUT ANY GREASY RESIDUE. MY COMPLEXION HAS NEVER LOOKED BETTER!",
            name: "SOPHIE M",
            location: "Los Angeles, California",
            rating: 5,
            avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZhY2V8ZW58MHx8MHx8fDA%3D"
        },
        {
            id: 3,
            quote: "AFTER YEARS OF STRUGGLING WITH SENSITIVE SKIN, I'VE FINALLY FOUND PRODUCTS THAT DON'T CAUSE REACTIONS. THE GENTLE FORMULA IS PERFECT FOR MY SKIN TYPE AND THE RESULTS ARE VISIBLE.",
            name: "EDWARD SMITH",
            location: "Chicago, Illinois",
            rating: 5,
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="min-h-screen py-12  px-4 md:px-8" style={{ backgroundColor: '#F8E1DB' }}>
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 md:mb-20"
                >
                    <h2 className="text-xs md:text-sm uppercase tracking-[0.3em] text-gray-700 mb-3 md:mb-4">
                        CLIENT TESTIMONIALS
                    </h2>
                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-serif text-black">
                        What Our Clients Say
                    </h3>
                </motion.div>

                {/* Testimonial Slider Container */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden"
                        >
                            <div className="flex flex-col lg:flex-row min-h-[500px] md:min-h-[600px]">
                                {/* Left Column - Quote */}
                                <div className="p-6 md:p-8  flex-1 flex flex-col justify-center bg-white">
                                    <div className="mb-6 md:mb-8">
                                        <FaQuoteLeft className="text-3xl md:text-4xl text-black mb-4 md:mb-6" />
                                        <p className="text-lg md:text-lg lg:text-xl leading-relaxed text-black font-light tracking-wide">
                                            {testimonials[currentIndex].quote}
                                        </p>
                                    </div>

                                    {/* Divider */}
                                    <div className="flex items-center gap-4 mb-6 md:mb-8">
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
                                        <div className="text-black text-lg md:text-xl">* * *</div>
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
                                    </div>

                                    {/* Stars */}
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                            <FaStar key={i} className="text-black text-lg md:text-xl" />
                                        ))}
                                    </div>
                                </div>

                                {/* Right Column - Client Info */}
                                <div className="p-6 md:p-8 lg:p-12 flex-1 flex flex-col justify-center items-center text-center bg-gray-50">
                                    {/* Client Avatar Circle */}
                                    <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full bg-black flex items-center justify-center mb-6 md:mb-8 overflow-hidden border-4 border-white shadow-lg">
                                        <img
                                            src={testimonials[currentIndex].avatar}
                                            alt={testimonials[currentIndex].name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Client Name */}
                                    <h4 className="text-2xl md:text-3xl lg:text-4xl font-serif text-black mb-3 md:mb-4">
                                        {testimonials[currentIndex].name}
                                    </h4>

                                    {/* Location */}
                                    <div className="text-gray-800 mb-6 md:mb-8 whitespace-pre-line">
                                        {testimonials[currentIndex].location.split('\n').map((line, i) => (
                                            <p key={i} className="mb-1 text-sm md:text-base">{line}</p>
                                        ))}
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px w-20 md:w-24 bg-gradient-to-r from-transparent via-gray-800 to-transparent mb-6 md:mb-8"></div>

                                    {/* Signature */}
                                    <div className="italic text-gray-800 text-lg md:text-xl">
                                        - {testimonials[currentIndex].name.split(' ')[0].toUpperCase()}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-center gap-6 md:gap-8 mt-8 md:mt-12">
                        <button
                            onClick={prevTestimonial}
                            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110"
                        >
                            <FaChevronLeft className="text-white text-lg md:text-xl" />
                        </button>
                        <button
                            onClick={nextTestimonial}
                            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 hover:scale-110"
                        >
                            <FaChevronRight className="text-white text-lg md:text-xl" />
                        </button>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-2 md:gap-3 mt-6 md:mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'bg-black w-6 md:w-8'
                                    : 'bg-gray-400 hover:bg-gray-600'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Bottom Text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-center mt-12 md:mt-16"
                >
                    <p className="text-gray-800 text-sm md:text-base max-w-2xl mx-auto">
                        Join thousands of satisfied customers who have transformed their skincare routine with our premium products.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default TestimonialsSection;