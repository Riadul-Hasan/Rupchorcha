// import React from 'react';

// const BeforeAfterComparison = () => {
//     return (
//         <div>
//             <section className='min-h-screen p-20 text-center text-sm tracking-[0.3rem] '>
//                 <div className='space-y-4'>
//                     <p>FLAWLESS SKIN STARTS HERE.</p>
//                     <p className='text-4xl tracking-[0.3rem]'><span className='font-semibold tracking-[0.3rem]'>REAL</span> <span className='text-gray-500 tracking-[0.3rem]'>TRANSFORMATIONS</span></p>
//                 </div>

//                 {/* image div */}
//                 <div className='mt-14 flex justify-center'>
//                     <img src="https://i.ibb.co/DfMnv86d/Screenshot-2025-12-18-172925.png" alt="" />
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default BeforeAfterComparison;


import React from 'react';

const BeforeAfterComparison = () => {
    return (
        <div>
            <section className='min-h-screen p-8 md:p-20 text-center text-xs md:text-sm tracking-[0.3rem]'>
                <div className='space-y-2 md:space-y-4'>
                    <p className='text-xs'>FLAWLESS SKIN STARTS HERE.</p>
                    <p className='text-2xl md:text-4xl tracking-[0.3rem]'>
                        <span className='font-semibold tracking-[0.3rem]'>REAL</span>{' '}
                        <span className='text-gray-500 tracking-[0.3rem]'>TRANSFORMATIONS</span>
                    </p>
                </div>

                {/* image container */}
                <div className='mt-8 md:mt-14 flex justify-center'>
                    <div className='relative w-full max-w-6xl'>
                        {/* Responsive image with proper scaling */}
                        <img
                            src="https://i.ibb.co/DfMnv86d/Screenshot-2025-12-18-172925.png"
                            alt="Before and After Transformation"
                            className='w-full h-auto object-contain'
                        />

                        {/* Optional: Add overlay for mobile */}
                        <div className='absolute bottom-4 left-1/2 transform -translate-x-1/2 md:hidden'>
                            <div className='bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg'>
                                <p className='text-xs font-medium text-gray-800'>
                                    ← Swipe to compare →
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile optimized caption */}
                <div className='mt-6 md:mt-8 px-4'>
                    <p className='text-xs md:text-sm text-gray-600'>
                        Clinical results after 15 days of consistent use
                    </p>
                </div>
            </section>
        </div>
    );
};

export default BeforeAfterComparison;