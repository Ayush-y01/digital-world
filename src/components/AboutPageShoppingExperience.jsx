import React from "react";

function InClassShopping() {
  return (
    <div className="flex justify-center items-center py-20 px-4
    ">
      {/* Card */}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl overflow-hidden flex flex-col md:flex-row transition-all duration-300 hover:scale-[1.02]">
        
        {/* Left Text Section */}
        <div className="flex-1 p-10 md:p-14 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 leading-snug">
            Best-in-class Shopping Experience
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            At  <span className="font-semibold text-gray-900"> Dig<span className="text-red-600">IT</span>al World </span>, we’re dedicated to making 
            the latest technology easily accessible and enjoyable for everyone.
             <br />
             <br /> Our store offers a wide range of electronics, gadgets, and digital products, all carefully selected to meet your needs.

          </p>

          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Through our website {" "}
            <a
              href="https://www.digitalworld.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              www.digitalworld.in
            </a>{" "}
              you can explore our product range, discover new arrivals, 
              and stay updated on the latest innovations from 
              <span className="font-semibold text-gray-900"> Dig<span className="text-red-600">IT</span>al World </span>.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed">
          Visit us to experience expert advice, personalized service, and a world of technology — all under one roof.
          </p>
        </div>

        {/* Right Image Section */}
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <img
            src="./src/assets/AboutPageImg/experience.jpg"
            alt="Best Shopping Experience"
            className="w-[90%] md:w-[85%] h-auto rounded-2xl shadow-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default InClassShopping;
