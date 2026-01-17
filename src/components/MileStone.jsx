import React from "react";

export default function MileStone() {
  return (
    <section className="bg-white py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto bg-gray-50 rounded-2xl shadow-md border border-gray-100 p-10">
        {/* <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">
          Why Us ?
        </h2> */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {/* Card 1 */}
          <div>
            <h3 className="text-4xl font-bold text-[#d60610] mb-2">21+</h3>
            <p className="text-gray-700 text-sm uppercase tracking-wide">
              Years of Trust
            </p>
          </div>

          {/* Card 2 */}
          <div>
            <h3 className="text-4xl font-bold text-[#d60610] mb-2">10000+</h3>
            <p className="text-gray-700 text-sm uppercase tracking-wide">
              Happy Customer's
            </p>
          </div>

          {/* Card 3 */}
          <div>
            <h3 className="text-4xl font-bold text-[#d60610] mb-2">6+</h3>
            <p className="text-gray-700 text-sm uppercase tracking-wide">
              Branches
            </p>
          </div>

          {/* Card 4 */}
          <div>
            <h3 className="text-4xl font-bold text-[#d60610] mb-2">36+</h3>
            <p className="text-gray-700 text-sm uppercase tracking-wide">
              Pan-India Delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
