import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    image:
      "./src/assets/heroPageBanner/banner4.jpg",
    title: "Digital World",
  },
  {
    id: 2,
    image:
      "./src/assets/heroPageBanner/banner1.png",
    title: "Digital World",
  },
  {
    id: 3,
    image:
      "./src/assets/heroPageBanner/banner2.svg",
    title: "Digital World",


  },
  {
    id: 4,
    image:
      "./src/assets/heroPageBanner/banner3.png",
    title: "Digital World",

  }

];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrent(index);

  return (
    <section className="flex justify-center items-center py-10  ">
      <div className="relative w-full mx-auto max-w-[1700px] overflow-hidden rounded-3xl shadow-2xl border border-white/10">
        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="w-full flex-shrink-0 relative rounded-3xl"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-[70vh] w-full object-cover rounded-3xl"
              />

            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-red-600 scale-125 shadow-md"
                  : "bg-gray-400/70 hover:bg-gray-300"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
