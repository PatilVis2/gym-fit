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
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 md:left-10 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full z-10 transition"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 md:right-10 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full z-10 transition"
      >
        <ChevronRight size={24} />
      </button>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 md:px-10 animate-fadeIn">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-3 sm:mb-4 drop-shadow-xl">
          Transform Your Body
        </h1>
        <p className="text-sm sm:text-lg md:text-xl mb-6 sm:mb-8 drop-shadow-md">
          With Professional Trainers and Modern Equipment
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/contact">
            <button className="px-6 sm:px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg transition">
              Join Now
            </button>
          </Link>

          <Link to="/contact">
            <button className="px-5 sm:px-6 py-2 border-2 border-white hover:border-red-500 text-white hover:text-red-400 font-semibold rounded-full transition">
              Book Your 2 Days Free Trial
            </button>
          </Link>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-6 flex justify-center space-x-3 z-10">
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
