import React from "react";

export default function WhyDigitalWorld() {
  const stats = [
    {
      value: "15000+",
      title: "Happy Customers - Spreading satisfaction Across south Gujarat.",
    },
    {
      value: "5000+",
      title: "Strong Dealer Network - Growing partnership built on trust",
    },
    {
      value: "23+",
      title: " Years of trusted experience - delivering dependable solutions that help businesses grow and succeed.",
    },
    {
      value: "6+",
      title: "branches delivering seamless service across regions.",
    },
  ];

  const professionals = [
    {
      icon: "🌐",
      title: "Seamless Muilt-Location Availbility",
      text:
        "Reach us wherever you need.",
    },
    {
      icon: "🛠️",
      title: "Reliable Backup & After-sales Support",
      text:
        "Ensuring a worry free experience",
    },
    {
      icon: "📦",
      title: "Expensive Stock & Premium Display",
      text:
        "Fully Stocked Warehouse & showrooms.",
    },
    {
      icon: "💰",
      title: "Best Price ,Unmatch Support",
      text:
        "Quality,Affordability & service combined.",
    },
  ];

  return (
    <section className="w-full bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-12">
          Why <span className="text-[#d60610]">Digital World?</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((item, index) => (
            <div
              key={index}
              className="border border-gray-600 rounded-xl py-10 px-6 bg-[#26313f] shadow-md"
            >
              <h3 className="text-5xl font-bold mb-4 text-white">
                {item.value}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">{item.title}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {professionals.map((item, index) => (
            <div
              key={index}
              className="border border-gray-600 rounded-xl py-10 px-6 bg-[#26313f] shadow-md"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
              <p className="text-sm text-gray-300 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
