import React from "react";

const ContactPage = () => {
  return (
    <section className="bg-gray-50 text-gray-900 py-12 px-6 md:px-16">
      <div className="max-w-6xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* LEFT SIDE - Contact Info */}
          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Need more help?
            </h2>
            <p className="text-gray-600 mb-8">
              Connect with us and we will help you out.
            </p>

            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm sm:text-base">
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 text-lg">📞</span>
                <span>+91 93759-46462 /+91 93759-46462</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 text-lg">📧</span>
                <a
                  href="mailto:yogesh.d@digitalworldindia.in"
                  className="text-blue-600 hover:underline break-all"
                >
                  yogesh.d@digitalworldindia.in
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-blue-600 text-lg">📠</span>
                <span>+91 93759-46462</span>
              </li>
            </ul>
          </div>

          {/* RIGHT SIDE - Map Background Card */}
          <div className="relative bg-[#d60610] text-white flex flex-col justify-center overflow-hidden">
            {/* Background Map — now covers full card */}
            <div
              className="absolute inset-0 bg-no-repeat bg-cover bg-center opacity-100"
              style={{
                backgroundImage: "url('src/assets/Map/surat-map.jpg')",
              }}
            ></div>

            {/* Text Content */}
            <div className="relative z-20 p-8 md:p-10 max-w-lg">
              <h2 className="text-2xl md:text-3xl font-bold mb-1">
                Head Office Surat
              </h2>
              <p className="text-sm mb-6 opacity-90">
                Mon to Sat (10:00 AM to 8:00 PM)
              </p>

              <div className="mb-5">
                <h3 className="uppercase text-xs font-semibold text-gray-100 mb-1">
                  Address
                </h3>
                 <p>
                GroNext Corporate House 31,
                <br />
                Navjivan Industrial Society,
                <br />
                Vesu Canal Rd, near Unique Hospital,
                <br />
                Udhana, Surat, Gujarat 395002
              </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
                <div>
                  <h3 className="uppercase text-xs font-semibold text-gray-100 mb-1">
                    Email ID
                  </h3>
                  <p className="text-sm">yogesh.d@digitalworldindia.in</p>
                </div>
                <div>
                  <h3 className="uppercase text-xs font-semibold text-gray-100 mb-1 mt-3 sm:mt-0">
                    Phone
                  </h3>
                  <p className="text-sm font-semibold">+91 93759-46462</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
