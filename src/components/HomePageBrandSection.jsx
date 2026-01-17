import React from "react";

const logos = [
  "./src/assets/partner-brand-logos/acer.png",
  "./src/assets/partner-brand-logos/asus.png",
  "./src/assets/partner-brand-logos/hp.png",
  "./src/assets/partner-brand-logos/lenovo.png",
  "./src/assets/partner-brand-logos/bpl.png",
  "./src/assets/partner-brand-logos/kelvinator.png",
  "./src/assets/partner-brand-logos/bluestar.png",
  "./src/assets/partner-brand-logos/carrier.png",
  "./src/assets/partner-brand-logos/intel.png",
  "./src/assets/partner-brand-logos/lg.png",
  "./src/assets/partner-brand-logos/msi.png",
  "./src/assets/partner-brand-logos/samsung.png",
  "./src/assets/partner-brand-logos/wyzr.png",
  "./src/assets/partner-brand-logos/dell.png",
  "./src/assets/partner-brand-logos/midea.png",
  "./src/assets/partner-brand-logos/voltas.png",
  "./src/assets/partner-brand-logos/Intex.svg",
];

export default function LogoMarquee() {
  return (
<section className="relative w-full py-18 bg-gradient-to-r from-gray-100 via-white to-gray-100">
  {/* Heading */}
  <div className="relative z-10 text-center mb-14">
    <h2 className="text-4xl md:text-6xl font-extrabold text-black drop-shadow-lg">
      Brand Partners
    </h2>
  </div>

  <div className="max-w-7xl mx-auto overflow-hidden relative">
    {/* Gradient fade on edges */}
    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
    <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>

    {/* Scrolling track */}
    <div className="flex items-center py-5 animate-marquee whitespace-nowrap">
      {[
        "", // ← blank space before
        ...logos,
        "", "", "", // ← blank space after (add multiple empty divs)
        ...logos,
        "", // again before for second loop
        ...logos,
        "", "", "",  // after for second loop
      ].map((logo, index) => (
        <div
          key={index}
          className={`mx-8 flex-shrink-0 ${
            logo
              ? "bg-white/50 backdrop-blur-md rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-4 border border-gray-100"
              : "w-24 sm:w-40" // width for blank space
          }`}
        >
          {logo && (
            <img
              src={logo}
              alt={`logo-${index}`}
              className="h-16 sm:h-20 w-auto object-contain"
            />
          )}
        </div>
      ))}
    </div>
  </div>

  {/* Animation */}
 <style>{`
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  .animate-marquee {
    animation: marquee 26s linear infinite;
    display: flex;
    will-change: transform;
    animation-play-state: running !important;
  }

  /* Prevent hover from pausing animation */
  .animate-marquee:hover {
    animation-play-state: running !important;
  }
`}</style>

</section>


  );
}
