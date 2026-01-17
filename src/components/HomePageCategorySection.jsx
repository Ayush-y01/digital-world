import React, { useRef } from "react";
import { Link, useLocation } from "react-router-dom";
const categories = [
  { id:1, name: "Laptop",  img: "./src/assets/categories/laptop/gaming-laptop.png" ,href: "/Products"},
  { id:2, name: "Desktop", img: "./src/assets/categories/desktop/fullHD.png" , href: "/Products"},
  { id:3, name: "Server", img: "./src/assets/categories/server/server.png" , href: "/Products"},             
  { id:4, name: "Workstation", img: "./src/assets/categories/work_station/workstation.png" , href: "/Products"},
  { id:5, name: "Printers/Scanners", img: "./src/assets/categories/printer/inject.png" , href: "/Products"},
  { id:6, name: "Monitor", img: "./src/assets/categories/desktop/AllinOne.png" , href: "/Products"},
  { id:7, name: "UPS", img: "./src/assets/categories/ups/UPS-PNG-Image-HD.png", href: "/Products"},
  { id:8, name: "Storage Solutions", img: "./src/assets/categories/storage/SSD.png" , href: "/Products"},
  { id:9, name: "Antivirus Soft.", img: "./src/assets/categories/anitvirus/norton.png" , href: "/Products"},
  { id:10, name: "Security System", img: "./src/assets/categories/smallKitchenAppliances/cctv.png", href: "/Products"},
  { id:11, name: "Accounting Soft.",img: "./src/assets/categories/accSoft/xero.png"},
  { id:12, name: "Conference System", img: "./src/assets/categories/conference_system/conference-system.png" , href: "/Products"},
  { id:13, name: "POS Solutions", img:"./src/assets/categories/POS_solution/pos.png" , href: "/Products"},
  { id:14, name: "Smart Panels", img: "./src/assets/categories/smart_Panels/smart_panel.png", href: "/Products"},
  { id:15, name: "Projector ", img: "./src/assets/categories/projector/pro.png" , href: "/Products"},
  { id:16, name: "CCTV Cameras", img: "./src/assets/categories/cctvCamera/hik.png", href: "/Products"},
  { id:17, name: "TV", img: "./src/assets/categories/TV/OQled.png", href: "/Products" },
  { id:18, name: "Air Conditioner", img: "./src/assets/categories/AC/smart-ac.png" , href: "/Products" },
  { id:19, name: "Refrigerator", img: "./src/assets/categories/Refrigerators/doubleDoorRef.png", href: "/Products"},
  { id:20, name: "Washing Machine", img: "./src/assets/categories/washing-machine/FrontLoad.png", href: "/Products"},
];

export default function CategoryCarousel() {
  const location = useLocation();
  return (
    <section className="py-12">
        <div className="relative z-10 text-center mb-14">
    <h2 className="text-4xl md:text-6xl font-extrabold text-black drop-shadow-lg">
      Our Product Category
    </h2>
  </div>
      <div className="relative max-w-[1650px] overflow-hidden mx-auto px-20">

        {/* Category Scroll */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

        <div
          className="animate-marquee flex overflow-x-auto gap-6 scrollbar-hide scroll-smooth px-0"
        >
          {[
            { name: "", img: null },
            ...categories,
            { name: "", img: null },
            { name: "", img: null },
            { name: "", img: null },
            ...categories,
            { name: "", img: null },
            { name: "", img: null },
            { name: "", img: null },
          ].map((cat, i) => (
            <div
              key={i}
              className={`flex flex-col items-center justify-center flex-shrink-0 w-28 sm:w-32 transition-transform ${cat.name ? "hover:scale-105" : ""}`}>
              {cat.id ? (
                <>
                  <div className="flex items-center justify-center w-26 h-26 text-black rounded-2xl text-6xl ">
                    <Link to={cat.href}>
                    
                    <img src={cat.img} alt={cat.name} />
                    </Link>
                    
                  </div>
                  <p className="text-gray-800 text-xs sm:text-sm text-center font-semibold mt-6">
                    {cat.name}
                  </p>
                </>
              ) : (
                // invisible space (keeps spacing but hidden)
                <div className="w-26 h-26 opacity-0 pointer-events-none" />
              )}
            </div>
          ))}
        </div>
      </div>
        <style>{`
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-marquee {
      animation: marquee 26s linear infinite;
      display: flex;
      will-change: transform;
    }
  `}</style>
    </section>
  );
}
