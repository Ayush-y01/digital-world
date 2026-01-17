import { motion } from "framer-motion";

function ContactSection() {
  return (
    <section
      className="relative text-white flex items-center justify-start min-h-[60vh] px-6 md:px-20 bg-cover bg-no-repeat bg-center"
      style={{
        backgroundImage: "url('./src/assets/Contact-banner-desk/contact-banner-desk.png')",
      }}
    >
      <motion.div
        className="relative max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.50, ease: "easeOut" }}
      >
        <h1 className="text-4xl md:text-7xl mb-4 leading-tight">
          REACH OUT TO US
        </h1>
        <p className="text-lg text-gray-300 leading-relaxed ">
          We care about our customers — please get in touch and we’ll do our best
          to resolve your problem.
        </p>
      </motion.div>

    </section>
  );
}

export default ContactSection
