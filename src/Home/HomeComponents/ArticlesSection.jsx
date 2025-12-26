// import React from 'react';
// import { motion } from 'framer-motion';

// const ArticlesSection = () => {
//     const articles = [
//         {
//             id: 1,
//             date: "jul 24, 2025",
//             title: "5 MAKEUP HACKS EVERY WOMAN SHOULD KNOW",
//             author: "Green Chicken Meter",
//             image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//             hasButton: false
//         },
//         {
//             id: 2,
//             date: "jul 24, 2025",
//             title: "HOW BEAUTY STORE'S ECO-PACKAGING IS REDEFINING SUSTAINABLE BEAUTY",
//             author: "Green Chicken Meter",
//             image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//             hasButton: true,
//             buttonText: "READ ARTICLE →"
//         }
//     ];

//     return (
//         <section className="min-h-screen py-20 px-4 md:px-8 ">
//             <div className="max-w-7xl mx-auto">
//                 {/* Section Header */}
//                 <div className="flex justify-between items-baseline mb-16">
//                     <motion.h2
//                         initial={{ opacity: 0, x: -20 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         className="text-sm uppercase tracking-[0.3em] text-gray-500"
//                     >
//                         LATEST ARTICLES
//                     </motion.h2>

//                     <motion.button
//                         initial={{ opacity: 0, x: 20 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         className="text-sm text-gray-900 hover:text-gray-600 transition-colors"
//                     >
//                         VIEW ALL
//                     </motion.button>
//                 </div>

//                 {/* Articles Grid - Only 2 articles */}
//                 <div className="grid grid-cols-1 lg:grid-cols-2 bg-white gap-16 md:gap-24">
//                     {articles.map((article, index) => (
//                         <motion.article
//                             key={article.id}
//                             initial={{ opacity: 0, y: 30 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true }}
//                             transition={{ duration: 0.5, delay: index * 0.1 }}
//                             className="group"
//                         >
//                             {/* Article Content Container */}
//                             <div className="flex flex-col">
//                                 {/* Date - At the very top */}
//                                 <div className="mb-3">
//                                     <span className="text-sm text-gray-500 uppercase tracking-wider">
//                                         {article.date}
//                                     </span>
//                                 </div>

//                                 {/* Article Title */}
//                                 <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6 leading-tight">
//                                     {article.title}
//                                 </h3>

//                                 {/* Product/Article Image */}
//                                 <div className="mb-8 overflow-hidden rounded-lg">
//                                     <img
//                                         src={article.image}
//                                         alt={article.title}
//                                         className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
//                                     />
//                                 </div>

//                                 {/* Author and Button Container */}
//                                 <div className="flex justify-between items-center">
//                                     {/* Author */}
//                                     <div className="text-sm text-gray-500">
//                                         <span className="font-medium">{article.author}</span>
//                                     </div>

//                                     {/* Read Article Button - Only for 2nd article */}
//                                     {article.hasButton && (
//                                         <button className="text-sm text-gray-900 border-b border-gray-900 pb-1 hover:border-transparent transition-all duration-300">
//                                             {article.buttonText}
//                                         </button>
//                                     )}
//                                 </div>
//                             </div>
//                         </motion.article>
//                     ))}
//                 </div>

//                 {/* Divider Line */}
//                 <motion.div
//                     initial={{ opacity: 0, scaleX: 0 }}
//                     whileInView={{ opacity: 1, scaleX: 1 }}
//                     viewport={{ once: true }}
//                     className="h-px bg-gray-200 mt-20"
//                 />
//             </div>
//         </section>
//     );
// };

// export default ArticlesSection;

import React from 'react';
import { motion } from 'framer-motion';

const ArticlesSection = () => {
    const articles = [
        {
            id: 1,
            date: "jul 24, 2025",
            title: "5 MAKEUP HACKS EVERY WOMAN SHOULD KNOW",
            author: "Green Chicken Meter",
            image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            buttonText: "READ ARTICLE →"
        },
        {
            id: 2,
            date: "jul 24, 2025",
            title: "5 MAKEUP TIPS EVERY WOMEN SHOULD KNOW",
            author: "Green Chicken Meter",
            image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            buttonText: "READ ARTICLE →"
        }
    ];

    return (
        <section className="min-h-screen  py-20 px-4 md:px-8">
            <div className="max-auto ">
                {/* Section Header */}
                <div className="flex justify-between items-center mb-16">
                    <div className='space-y-4'>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-sm uppercase tracking-[0.3em] text-gray-500"
                        >
                            LATEST ARTICLES
                        </motion.h2>
                        <p className='text-4xl w-[70%] tracking-[0.3rem] leading-[1.4]'>5 MAKEUP HACKS EVERY WOMEN SHOULD KNOW</p>
                    </div>

                    <button className="btn  border-1  border-black rounded-none text-xs bg-transparent tracking-[0.3rem]">VIEW ALL</button>

                </div>

                {/* Articles Grid - 2 separate cards */}
                <div className="flex flex-col lg:flex-row gap-12">
                    {articles.map((article, index) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex-1 bg-[#faf5f1] rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                        >
                            {/* Date */}
                            <div className="mb-4">
                                <span className="text-sm text-gray-500 uppercase tracking-wider">
                                    {article.date}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl md:text-2xl tracking-[0.2rem]  text-gray-900 mb-6 leading-tight">
                                {article.title}
                            </h3>

                            {/* Author */}
                            <div className="text-sm text-gray-500 mb-6">
                                <span className="font-medium">{article.author}</span>
                            </div>

                            {/* Image */}
                            <div className="mb-8 overflow-hidden rounded-lg">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Button */}
                            <button className="w-full text-center text-sm font-medium text-gray-900 border-2 border-gray-900 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300">
                                {article.buttonText}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Divider Line */}
                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    className="h-px bg-gray-200 mt-20"
                />
            </div>
        </section>
    );
};

export default ArticlesSection;