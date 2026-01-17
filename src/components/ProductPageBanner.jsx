import React from "react";
import { motion } from "framer-motion";

const HeroBanner = () => {
  return (
    <section className="relative bg-black text-white py-20 px-6 md:px-12 shadow-lg mb-10 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('/assets/hero-bg.jpg')", // Replace with your image
        }}
      ></div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-black"></div>

      {/* Content */}
      <motion.div
        className="relative max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-7xl md:text-[65px] mb-4 leading-tight">
          We Offer a Range of <br />
          Services to Meet Your Needs
        </h1>
        <p className="text-gray-300 mb-8 text-lg  mx-auto">
          Browse our curated collection of high-quality electronics and accessories built for performance and style.
        </p>

      </motion.div>
    </section>
  );
};

export default HeroBanner;
