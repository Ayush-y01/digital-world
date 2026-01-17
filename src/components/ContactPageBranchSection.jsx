import React from "react";

const Branchs = [
  {
    city: "Surat",
    address:
      "GroNext Corporate House 31, Navjivan Industrial Society, Vesu Canal Rd, near Unique Hospital, Udhana, Surat, Gujarat 395002",
  },
  {
    city: "Bardoli",
    address:
      "Jumma Masjid Shopping Centre, Opp. Liner Bus Stand, Nr Patel Tower, Bardoli - 394601",
  },
  {
    city: "Vapi",
    address:
      "Shop No 05, Hari Om Complex, Opp. HDFC Bank, Gunjan, Vapi - 396191",
  },
  {
    city: "Vyara",
    address:
      "1st Floor - Ambaji Complex, Near Amba Mata Temple, Unai Road, Vyara - 394650",
  },
];

export default function BranchSection() {
  return (
    <section className=" py-20 px-6">
      <div className="mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-5xl md:text-6xl font-extrabold text-white">
            Our Branches
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {Branchs.map((branch) => (
            <div
              key={branch.city}
              className="bg-red-600 border border-black/20 rounded-3xl p-6 h-48 transition-all duration-500 flex flex-col items-center justify-center text-center"
            >
              <h3 className="font-semibold text-3xl text-white mb-2">
                {branch.city}
              </h3>
              <p className="text-white/100 text-sm leading-tight px-2">
                {branch.address}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
