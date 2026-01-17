import React from "react";

export default function Quote() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 space-y-20">
    
      {/* Quote Section */}
      <div className="relative bg-[#d60610] text-white rounded-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between p-10 md:p-16">
        {/* Left Quote Text */}
        <div className="max-w-2xl space-y-6 relative z-10">
          <div className="text-5xl leading-none">❝</div>
          <p className="text-xl md:text-2xl font-semibold leading-snug">
            “Winning doesn't always mean being first, winning means you're doing
            better than you've done before”
          </p>
          <div>
            <p className="font-semibold">Mr. Kamal Agarwal</p>
            <p className="text-sm text-gray-200">Founder and Director</p>
          </div>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0 relative z-10">
          <img
            src="./src/assets/Leader/kamalsir.jpeg" // replace with your image path
            alt="Mr. Kamal Agarwal"
            className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover"
          />
        </div>

        {/* Optional Decorative Wave Background */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none bg-[url('/assets/wave-pattern.svg')] bg-no-repeat bg-right bg-contain"
        ></div>
      </div>
    </section>
  );
}
