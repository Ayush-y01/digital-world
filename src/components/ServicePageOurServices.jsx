import React from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Server",
    desc: "Reliable backup and disaster recovery solutions for business continuity.",
    img: "./src/assets/categories/server/server3.png",
    link: "#",
  },
  {
    title: "Security System",
    desc: "Cutting-edge CAD solutions for precision, innovation, and efficiency.",
    img: "./src/assets/categories/cctvCamera/CCTV-cameras.jpg",
    link: "#",
  },
  {
    title: "POS Solution",
    desc: "Scalable and secure cloud solutions to enhance your operations.",
    img: "./src/assets/categories/POS_solution/pos11.jpeg",
    link: "#",
  },
  {
    title: "Accounting Software",
    desc: "Customized configuration services for your IT infrastructure.",
    img: "./src/assets/categories/accSoft/accSoftware.png",
    link: "#",
  },
  {
    title: "Antivirus Software",
    desc: "Customized configuration services for your IT infrastructure.",
    img: "./src/assets/categories/anitvirus/anti.png",
    link: "#",
  },
  {
    title: "Workstation",
    desc: "Customized configuration services for your IT infrastructure.",
    img: "./src/assets/categories/work_station/workstation.jpg",
    link: "#",
  },
  {
    title: "Conference System",
    desc: "Customized configuration services for your IT infrastructure.",
    img: "./src/assets/categories/conference_system/board-room.webp ",
    link: "#",
  },
  {
    title: "CCTV System",
    desc: "Customized configuration services for your IT infrastructure.",
    img: "./src/assets/categories/cctvCamera/cctv.webp  ",
    link: "#",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-10">Services</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative h-84 overflow-hidden shadow-lg bg-gray-900 group cursor-pointer"
            style={{
              backgroundImage: `url(${service.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition duration-300"></div>

            {/* Text */}
            <div className="absolute bottom-0 text-center p-5 text-white z-10">
              <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-sm opacity-90">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
