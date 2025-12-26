import React from 'react';
import { motion } from 'framer-motion';

const PreviewSection = () => {
    return (
        <section className="min-h-screen py-16  px-4 md:px-8 bg-[#F5EEE7]">
            <div className="">

                {/* 4-Column Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2  ">
                    {/* Row 1 - Left Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative overflow-hidden "
                    >
                        <img
                            src="https://i.ibb.co/qYsmkT7G/Screenshot-2025-12-18-213030.png"
                            alt="Skincare product"
                            className="w-full  object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </motion.div>

                    {/* Row 1 - Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-col justify-center space-y-6 items-center p-8 md:p-12 text-center"
                    >
                        <p className='text-xs tracking-[0.2rem]'>GLOW STARTS HERE</p>
                        <h5 className='text-4xl tracking-[0.3rem]'>REVEAL YOUR <span className='text-gray-400 '>RADIANCE</span></h5>
                        <p className='w-[70%] mx-auto text-sm text-gray-600'>Nature Your Skin With Clean, Conscious Ingradients Designed To Reveal A Naturally Luminous, Healthy Single Day.</p>
                        <button className="btn btn-neutral rounded-none text-xs tracking-[0.2rem]">SHOP NOW</button>


                    </motion.div>

                    {/* second row */}


                    {/* Row 1 - Right Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-col justify-center items-center p-8 md:p-12 text-center"
                    >
                        <h3 className="text-3xl md:text-4xl w-[70%]  mb-6 tracking-[0.35rem] leading-[1.4] ">
                            5 KEY THINGS TO KNOW BEFORE BUYING SKINCARE PRODUCTS
                        </h3>
                        <button className="btn btn-neutral rounded-none text-xs tracking-[0.3rem]">EXPLORE</button>



                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative overflow-hidden "
                    >
                        <img
                            src="https://i.ibb.co/N8TDh1j/Screenshot-2025-12-18-222850.png"
                            alt="Skincare product"
                            className="w-full  object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </motion.div>




                </div>

                
            </div>
        </section>
    );
};

export default PreviewSection;