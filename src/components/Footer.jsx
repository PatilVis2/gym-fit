import { MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="relative bg-black text-white py-2 px-4 text-center text-sm  overflow-hidden">
      {/* Top White Shadow Glow */}
      <div className="absolute top-0 left-0 w-full h-2 shadow-top-white pointer-events-none z-0" />

      {/* Glowing Red Top Border Animation */}
      <div className="absolute inset-0 rounded-t-xl animate-glow pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto space-y-1 relative z-10">
        <h3 className="text-xl font-semibold tracking-wide">
          GymFit Health & Fitness Club
        </h3>

        <p className="text-xs text-gray-400">
          <a
            href="https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s109102983434880744679!2s0x3bc2c77012c90e5b:0x53f7f24d0f1e07b2?ved=1t:31295&ictx=111"
            rel="noopener noreferrer"
            className="hover:text-yellow-400 transition"
            target="_blank"
            title="See reviews on Google"
          >
            ⭐ 4.9 (47 Reviews) · Fitness Center
          </a>
        </p>

        <p className="flex justify-center items-center gap-1">
          <MapPin size={16} className="text-blue-600" />
          <a
            href="https://www.google.com/maps/place/GymFit+Health+n+Fitness+Club/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition"
          >
            Sr. No 84, 2A, Sai Park Rd, above Dhole Clinic, Dighi
          </a>
        </p>

        <p className="text-xs text-gray-400">
          🕒 5 AM – 10 AM & 5 PM – 10 PM
        </p>

        <p className="text-xs">
          📞{" "}
          <a
            href="tel:+919763569401"
            className="hover:text-red-500 transition"
          >
            +91 97635 69401
          </a>
        </p>

        <p className="pt-1 text-xs text-gray-500">
          © {new Date().getFullYear()} Gym Fit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
