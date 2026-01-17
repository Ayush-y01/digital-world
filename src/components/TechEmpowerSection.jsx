import React from "react";

export default function TechEmpowerSection() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 px-6 lg:px-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <p className="text-sm font-semibold text-gray-600 tracking-wider mb-3">
            Our Services
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-snug mb-6">
            Empowering Your Business
            <br />
            Through Technology
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            In today’s digital world, technology drives every business forward.
             At Gronext, we help companies stay ahead with smart IT solutions,
              
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            reliable services, and a wide range of modern electronic products.
               From advanced devices to secure infrastructure,
             we ensure your business is ready for a fast-moving, connected future.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Explore our offerings to discover how Digital World can elevate your
            IT infrastructure and keep you ahead in a rapidly evolving
            technological landscape.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full">
          <img
            src="./src/assets/team/team.png"
            alt="Technology Team Working"
            className="w-full h-[480px] object-cover "
          />
        </div>

      </div>
    </section>
  );
}
