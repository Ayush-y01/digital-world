import React from "react";

export default function OurStory() {
  return (
    <section className="bg-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Who We are ?
          </h2>
          <div className="w-20 h-1 bg-[#d60610] mb-8"></div>
          <p className="text-gray-700 text-base leading-relaxed mb-5">
            Our journey began in 1997 when Mr. Kamal Agarwal founded Ria Computer in Surat, starting as a small laptop distribution business. With unwavering dedication and a clear vision, Ria Computer grew steadily and later evolved into Gronext, which today operates six branches and offers a wide range of electronic product categories.
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
            In 2004, the expansion continued with the launch of Digital World, starting as a single electronics store in Surat. Over the years, Digital World has become a trusted retail brand with four branches and
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
           10,000+ satisfied customers.
Driven by strong leadership and a commitment to trust and quality, both Gronext and Digital World continue to deliver reliable technology solutions across all categories.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="./src/assets/BrandLogo/digitalworld.svg"
              alt="Our Story"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
