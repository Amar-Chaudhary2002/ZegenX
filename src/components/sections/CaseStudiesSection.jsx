// // src/components/sections/CaseStudiesSection.jsx

// const cases = [
//   { brand: "coinbase", value: "50 hrs", label: "Saved Per Project" },
//   { brand: "Coca-Cola", value: "10x", label: "Faster Productivity" },
//   { brand: "dribbble", value: "40%", label: "Reduced Revision Rounds" },
//   { brand: "pepsi", value: "5+", label: "Teams Collaborations" },
//   { brand: "oppo", value: "3x", label: "Project Turnaround Time" },
// ];

// export default function CaseStudiesSection() {
//   return (
//     <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
//       <div className="max-w-7xl mx-auto">
//         {/* Heading */}
//         <h2
//           className="text-gray-900 text-center text-2xl sm:text-3xl md:text-4xl mb-3"
//           style={{ fontFamily: "var(--font-garamond)" }}
//         >
//           Trusted By leaders from various industries
//         </h2>
//         <p
//           className="text-gray-500 text-sm text-center max-w-2xl mx-auto mb-10"
//           style={{ fontFamily: "var(--font-sans)" }}
//         >
//           At ZeGenX, we merge creativity, technology, and strategy to build
//           futuristic brand experiences that help businesses grow, stand out, and
//           scale in the modern digital world.
//         </p>

//         {/* Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
//           {cases.map((c) => (
//             <div
//               key={c.brand}
//               className="relative rounded-[5px] overflow-hidden aspect-[3/4] flex flex-col justify-between p-5"
//             >
//               {/* Background — replace with <img src={...} className="absolute inset-0 w-full h-full object-cover" /> */}
//               <div className="absolute inset-0 bg-gradient-to-br from-[#1F0235] via-[#3a0a5c] to-[#9333ea]" />
//               <div className="absolute inset-0 bg-black/30" />

//               {/* Brand */}
//               <span
//                 className="relative z-10 text-white text-lg font-semibold"
//                 style={{ fontFamily: "var(--font-sans)" }}
//               >
//                 {c.brand}
//               </span>

//               {/* Stat */}
//               <div className="relative z-10">
//                 <p
//                   className="text-white text-3xl sm:text-4xl font-semibold mb-1"
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {c.value}
//                 </p>
//                 <p
//                   className="text-white/80 text-sm"
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {c.label}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Button */}
//         <div className="flex justify-center mt-10">
//           <button
//             className="bg-black text-white text-sm font-medium px-7 py-3 rounded-full hover:bg-gray-900 transition-colors duration-200"
//             style={{ fontFamily: "var(--font-sans)" }}
//           >
//             View All Case Studies
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// src/components/sections/CaseStudiesSection.jsx
import coinbaseImg from "../../assets/case-coinbase.webp";
import cocaColaImg from "../../assets/case-cocacola.webp";
import dribbbleImg from "../../assets/case-dribbble.webp";
import pepsiImg from "../../assets/case-pepsi.webp";
import oppoImg from "../../assets/case-oppo.webp";

const cases = [
  {
    brand: "coinbase",
    value: "50 hrs",
    label: "Saved Per Project",
    img: coinbaseImg,
  },
  {
    brand: "Coca-Cola",
    value: "10x",
    label: "Faster Productivity",
    img: cocaColaImg,
  },
  {
    brand: "dribbble",
    value: "40%",
    label: "Reduced Revision Rounds",
    img: dribbbleImg,
  },
  { brand: "pepsi", value: "5+", label: "Teams Collaborations", img: pepsiImg },
  {
    brand: "oppo",
    value: "3x",
    label: "Project Turnaround Time",
    img: oppoImg,
  },
];

export default function CaseStudiesSection() {
  return (
    <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2
          className="text-gray-900 text-center text-2xl sm:text-3xl md:text-4xl mb-3"
          style={{ fontFamily: "var(--font-garamond)" }}
        >
          Trusted By leaders from various industries
        </h2>
        <p
          className="text-gray-500 text-sm text-center max-w-2xl mx-auto mb-10"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          At ZeGenX, we merge creativity, technology, and strategy to build
          futuristic brand experiences that help businesses grow, stand out, and
          scale in the modern digital world.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {cases.map((c) => (
            <div
              key={c.brand}
              className="relative rounded-[5px] overflow-hidden aspect-[3/4] flex flex-col justify-between p-4 md:p-5"
            >
              {/* Real background image per card */}
              <img
                src={c.img}
                alt={c.brand}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Dark gradient overlay so text stays readable */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.15) 100%)",
                }}
              />

              {/* Brand */}
              <span
                className="relative z-10 text-white text-base md:text-lg font-semibold"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {c.brand}
              </span>

              {/* Stat */}
              <div className="relative z-10">
                <p
                  className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold mb-1"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {c.value}
                </p>
                <p
                  className="text-white/80 text-xs md:text-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {c.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <button
            className="bg-black text-white text-sm font-medium px-7 py-3 rounded-full hover:bg-gray-900 transition-colors duration-200"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            View All Case Studies
          </button>
        </div>
      </div>
    </section>
  );
}
