import React from "react";

export default function ClientsSection() {
  const row1 = ["./src/assets/our-client/ami.png","./src/assets/our-client/bindal.jpg","./src/assets/our-client/bhavanta.jpg", "./src/assets/our-client/bhawsar.png", "./src/assets/our-client/goldi.png", "./src/assets/our-client/jetstar.png",];
  const row2 = ["./src/assets/our-client/kayavlon.png","./src/assets/our-client/yunay.png", "./src/assets/our-client/powerica.jpg", "./src/assets/our-client/khodiyar.png", "./src/assets/our-client/metas.png", "./src/assets/our-client/ng.png",];
  const row3 = ["./src/assets/our-client/omsarthi.png","./src/assets/our-client/spectrum.jpeg","./src/assets/our-client/turtle.png", "./src/assets/our-client/patel.png", "./src/assets/our-client/regain.png","./src/assets/our-client/steamhouse.png",];
  const row4 = ["./src/assets/our-client/waaree.png","./src/assets/our-client/zp.png", "./src/assets/our-client/vande-matram.png", "./src/assets/our-client/vimal.png", "./src/assets/our-client/vijaydairy.png", "./src/assets/our-client/veeline.png",];

const renderRow = (logos, direction) => (
  <div className="carousel-fade w-full">
    <div
      className={`flex gap-15 whitespace-nowrap py-4 ${
        direction === "left" ? "scroll-left" : "scroll-right"
      }`}
    >
      {[...logos, ...logos].map((logo, i) => (
        <img
          key={i}
          src={logo}
          className="h-16 opacity-80 hover:opacity-100 transition "
          alt="client-logo"
        />
      ))}
    </div>
  </div>
);


  return (
    <section className="  text-black py-24 px-6">
      <div className="max-w-[1700px] mx-auto grid md:grid-cols-2 gap-2">
        
        {/* Left Side */}
        <div className="flex flex-col justify-center">
          <h2 className="text-5xl  mb-4">OUR CLIENTS</h2>
          <p className="text-gray-600 text-lg">We Believe Every Client Is a Valuable Long-Term Partner</p>
        </div>

        {/* Right Side - Four Carousels */}
        <div className="space-y-16 ">
          {renderRow(row1, "left")}
          {renderRow(row2, "right")}
          {renderRow(row3, "left")}
          {renderRow(row4, "right")}
        </div>
      </div>
    </section>
  );
}
