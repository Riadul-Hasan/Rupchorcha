// import React from 'react';
// import { Link } from 'react-router';

// const PageHeader = ({
//     title = "PRODUCTS",
//     breadcrumb = "Home / Shop"
// }) => {
//     return (
//         <div className="relative h-[30vh] min-h-[250px] max-h-[350px] opacity-85 w-full overflow-hidden">
//             {/* Background Image Container */}
//             <div className="absolute inset-0">
//                 <img
//                     src="https://i.ibb.co/9HdRppTd/front-view-smiley-woman-using-face-roller-1.jpg"
//                     alt="Smiling woman using face roller"
//                     className="w-full h-full object-cover object-center"
//                 />
//                 {/* Gradient Overlay - Darker at top, lighter at bottom */}
//                 <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/20"></div>
//             </div>

//             {/* Content Container */}
//             <div className="relative h-full flex flex-col items-center justify-center px-4">
//                 {/* Main Title */}
//                 <h1 className="text-xl md:text-2xl   font-bold text-white tracking-[0.3rem]  leading-none">
//                     {title}
//                 </h1>

//                 {/* Breadcrumb */}
//                 <div className="flex items-center gap-2 text-white/90 text-sm md:text-base font-light tracking-wide mt-2">
//                     <Link to="/">
//                         <button className="hover:text-white transition-colors duration-300 hover:underline">
//                             Home
//                         </button>
//                     </Link>
//                     <span className="text-white/70">/</span>
//                     <span className="text-white/70">Shop</span>
//                 </div>

//                 {/* Decorative Divider */}
//                 <div className="h-px w-24 bg-white/30 mt-4 md:mt-6"></div>
//             </div>

//             {/* Optional: Bottom Gradient Fade */}
//             <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent opacity-10"></div>

//         </div>
//     );
// };

// export default PageHeader;

import React from 'react';
import { Link } from 'react-router';

const PageHeader = ({
  title = "PRODUCTS",
  breadcrumbs = [] // <-- array of breadcrumb items
}) => {
  return (
    <div className="relative h-[30vh] min-h-[250px] max-h-[350px] opacity-85 w-full overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://i.ibb.co/9HdRppTd/front-view-smiley-woman-using-face-roller-1.jpg"
          alt="Smiling woman using face roller"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4">
        <h1 className="text-xl md:text-2xl font-bold text-white tracking-[0.3rem]">
          {title}
        </h1>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-white/90 text-sm md:text-base mt-2">
          {breadcrumbs.map((item, index) => (
            <React.Fragment key={index}>
              {item.path ? (
                <Link
                  to={item.path}
                  className="hover:text-white hover:underline transition"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-white/70">{item.label}</span>
              )}

              {index < breadcrumbs.length - 1 && (
                <span className="text-white/70">/</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="h-px w-24 bg-white/30 mt-4 md:mt-6" />
      </div>
    </div>
  );
};

export default PageHeader;
