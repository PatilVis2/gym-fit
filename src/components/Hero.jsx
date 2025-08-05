import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import i11 from "../assets/i11.jpg";
import i6 from "../assets/i6.jpg";
import i7 from "../assets/i7.jpg";
import img5 from "../assets/img5.jpg";
import mainp from "../assets/main.webp";

const images = [i11, img5, i6, i7, mainp];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <section
      id="home"
      className="h-screen relative flex items-center justify-center text-white bg-cover bg-center transition-all duration-700"
      style={{ backgroundImage: `url(${images[current]})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-opacity-50 z-0" />

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-10 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full z-10 transition"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-10 top-1/2 transform -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full z-10 transition"
      >
        <ChevronRight size={28} />
      </button>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 animate-fadeIn">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-xl">
          Transform Your Body
        </h1>
        <p className="text-lg md:text-xl mb-8 drop-shadow-md">
          With Professional Trainers and Modern Equipment
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-4 items-center">
          <Link to="/contact">
            <button className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg transition">
              Join Now
            </button>
          </Link>

          <Link to="/contact">
            <button className="px-6 py-2 text-white border-2 border-white hover:border-red-500 hover:text-red-400 rounded-full font-semibold transition pulse-button">
              Book Your 2 Days Free Trial
            </button>
          </Link>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 flex space-x-3 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-red-600 scale-110" : "bg-white/60"
            } transition duration-300`}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;
