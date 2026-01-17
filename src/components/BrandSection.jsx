import React from "react";

const brands = [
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

export default function BrandSection() {
  return (
    <section className="py-16 max-w-[1500px] text-center mx-auto px-6">
      <h2 className="text-6xl font-bold mb-15">Partner Brand's</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {brands.map((logo, index) => (
          <div
            key={index}
            className="bg-gray-100 border rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-5 flex items-center justify-center"
          >
            <img
              src={logo}
              alt="Brand Logo"
              className="h-16 w-auto object-contain opacity-90 hover:opacity-100 transition duration-300 hover:scale-120"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
