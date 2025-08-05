import { MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="relative bg-black text-white py-6 px-4  text-center text-sm overflow-hidden">
      {/* Glowing Red Top Border */}
      <div className="absolute top-0 left-0 w-full shadow-top-white h-1 bg-red-600 blur-sm opacity-30 animate-pulse" />

      <div className="max-w-5xl mx-auto flex flex-col items-center space-y-2 relative z-10">
        {/* Brand Name */}
        <h3 className="text-lg sm:text-xl font-semibold tracking-wide">
          GymFit Health & Fitness Club
        </h3>

        {/* Reviews */}
        <p className="text-xs text-gray-400">
          <a
            href="https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s109102983434880744679!2s0x3bc2c77012c90e5b:0x53f7f24d0f1e07b2?ved=1t:31295&ictx=111"
            rel="noopener noreferrer"
            target="_blank"
            className="hover:text-yellow-400 transition"
            title="See reviews on Google"
          >
            ⭐ 4.9 (47 Reviews) · Fitness Center
          </a>
        </p>

        {/* Address */}
        <p className="flex flex-wrap justify-center items-center gap-1 text-sm text-gray-300">
          <MapPin size={16} className="text-blue-500" />
          <a
            href="https://www.google.com/maps/place/GymFit+Health+n+Fitness+Club/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition"
          >
            Sr. No 84, 2A, Sai Park Rd, above Dhole Clinic, Dighi
          </a>
        </p>

        {/* Timings */}
        <p className="text-xs sm:text-sm text-gray-400">
          🕒 5 AM – 10 AM & 5 PM – 10 PM
        </p>

        {/* Phone */}
        <p className="text-xs sm:text-sm">
          📞{" "}
          <a
            href="tel:+919763569401"
            className="hover:text-red-500 transition"
          >
            +91 97635 69401
          </a>
        </p>

        {/* Copyright */}
        <p className="pt-2 text-[11px] text-gray-500">
          © {new Date().getFullYear()} Gym Fit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
