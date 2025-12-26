// import React from 'react';
// import Marquee from 'react-fast-marquee';

// const BrandMarquee = () => {
//     const brands = [
//         'PETARaaw',
//         'pegonia',
//         'DIOR',
//         'techtiade',
//         'cutin9'
//     ];

//     return (
//         <section className="py-10 md:py-14 overflow-hidden" style={{ backgroundColor: '#FFA9A2' }}>
//             <Marquee
//                 speed={60}
//                 gradient={false}
//                 pauseOnHover={true}
//             >
//                 {[...brands, ...brands, ...brands].map((brand, index) => (
//                     <React.Fragment key={index}>
//                         <span className="text-3xl md:text-5xl font-light tracking-widest text-gray-900 px-8 md:px-12">
//                             {brand}
//                         </span>
//                         <span className="text-2xl md:text-4xl text-gray-900/20">•</span>
//                     </React.Fragment>
//                 ))}
//             </Marquee>
//         </section>
//     );
// };

// export default BrandMarquee;


import React from 'react';
import Marquee from 'react-fast-marquee';

const BrandMarquee = () => {
    const brands = [
        {
            name: "L'Oreal Paris",
            logo: "https://i.ibb.co/jd23QYH/loreal-logo.png",
            height: "h-16 md:h-24"
        },
        {
            name: "Neutrogena",
            logo: "https://i.ibb.co/ZRM0bRnb/Neutrogena-Logo.png",
            height: "h-14 md:h-20"
        },

    ];

    return (
        <section className="mt-20 mb-20" style={{ backgroundColor: '#FFA9A2' }}>
            <Marquee
                speed={50}
                gradient={false}
                autoFill={true}
                pauseOnHover={true}
            >
                {[...brands, ...brands, ...brands].map((brand, index) => (
                    <div
                        key={index}
                        className="flex items-center mx-14 md:mx-24"
                    >
                        <div className="flex items-center justify-center min-h-[80px] md:min-h-[120px]">
                            <img
                                src={brand.logo}
                                alt={brand.name}
                                className={`${brand.height} w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105`}
                                style={{ filter: 'brightness(0)' }}
                            />
                        </div>
                        <span className="mx-14 md:mx-24 text-4xl md:text-5xl text-gray-900/10">•</span>
                    </div>
                ))}
            </Marquee>
        </section>
    );
};

export default BrandMarquee;