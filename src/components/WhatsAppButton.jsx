import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "919375946462"; // your number
  const message = "Hello! I’d like to know more about your products.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-10 right-16 flex items-center bg-green-500 text-white py-3 px-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 z-50 group animate-bounce-soft overflow-hidden"
    >
      <FaWhatsapp className="text-3xl transition-transform duration-300 group-hover:scale-110" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-in-out font-medium text-sm sm:text-base whitespace-nowrap">
        Contact Us
      </span>
    </a>
  );
}
