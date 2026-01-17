import React from "react";

function NeedMoreHelp() {
  return (
    <div className="flex justify-center items-center py-16 px-4 bg-gray-100">
      <div className="bg-gray-900 text-white rounded-2xl shadow-xl p-10 md:p-14 w-full max-w-5xl flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Text Section */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-2">Need More Help?</h2>
          <p className="text-gray-300 text-lg">
            Connect with us and we’ll help you out.
          </p>
        </div>

        {/* Vertical divider on large screens */}
        <div className="hidden md:block h-24 w-px bg-gray-700"></div>

        {/* Support Info */}
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-semibold mb-2">For Support</h3>
          <p className="text-gray-300 leading-relaxed">
            Send <span className="font-semibold text-white">'Hi'</span> via WhatsApp <br />
            on our <span className="font-semibold text-white">Digital World </span> Assist number <br />
            <span className="font-semibold text-white text-lg">+91 93759 46462</span>
          </p>
        </div>

        {/* OR Divider for mobile */}
        <div className="block md:hidden font-bold text-lg text-gray-400">OR</div>

        {/* QR Code Section */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-bold text-xl mb-2">Scan the QR code</h3>
          <img
            src="./src/assets/whatsapp-scanner/whatsapp.svg"
            alt="Croma Assist QR Code"
            className="w-32 h-32 md:w-40 md:h-40 rounded-lg border border-gray-700"
          />
        </div>

      </div>
    </div>
  );
}

export default NeedMoreHelp;
