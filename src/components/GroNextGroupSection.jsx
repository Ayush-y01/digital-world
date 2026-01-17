import React from "react";
import { motion } from "framer-motion";

const companies = [
  {
    name: "Digital World",
    logo: "./src/assets/BrandLogo/digitalworld.svg",
  },
  {
    name: "GroNext",
    logo: "./src/assets/BrandLogo/gronext.svg",
  },
  {
    name: "Gaunext",
    logo: "./src/assets/BrandLogo/gaunext.svg",
  },
  {
    name: "GroNext Foundation",
    logo: "./src/assets/BrandLogo/foundationlogo.png",
  },
  
];

export default function GroupSection() {
  return (
    <section className="relative bg-black py-20 overflow-hidden">
      <div className="relative z-10 text-center mb-14">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          The <span className="text-yellow-400">GroNext</span> Group
        </h2>
        <p className="text-gray-300 mt-4 text-lg max-w-xl mx-auto">
          Empowering innovation across industries — technology, foundation, and sustainability.
        </p>
      </div>

      <div className="relative flex flex-wrap justify-center gap-10 px-8">
        {companies.map((company, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            whileHover={{ scale: 1.08 }}
            className="backdrop-blur-xl bg-white/80 border border-black/20 rounded-3xl shadow-xl p-6 w-60 h-40 flex items-center justify-center hover:bg-white/100 transition-all duration-500"
          >
            <img
              src={company.logo}
              alt={company.name}
              className="max-h-24 object-contain filter drop-shadow-md transition-all duration-300"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
