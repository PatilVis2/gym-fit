import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.jpeg";
import instaIcon from "../assets/ins.jpg";

function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Membership", path: "/membership" },
    { label: "Contact", path: "/contact" },
  ];

  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);

  return (
    <nav className="relative bg-black/90 w-full z-50 top-0 shadow-md">
      <div className="absolute bottom-0 left-0 w-full shadow-top-white h-1" />

      <div className="flex justify-between items-center px-4 py-3 md:py-4">
        {/* Logo & Title */}
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src={logo}
            alt="Gym Fit Logo"
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-full shadow-xl ring-2 ring-red-600 transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-2">
            <h1 className="gymfit-animate text-2xl sm:text-4xl leading-tight group-hover:scale-105 transition-transform">
              Gym Fit
            </h1>
            <span className="text-xs sm:text-sm italic font-medium text-orange-500">
              Be Inspired &gt;&gt;&gt;
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-6 lg:gap-10 text-base lg:text-lg tracking-wide">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`hover:text-red-500 transition-colors ${
                  currentPath === item.path ? "text-red-500 font-semibold" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Insta icon on desktop */}
        <div className="hidden md:block">
          <a
            href="https://www.instagram.com/gymfitpune?igsh=NnhuOGI0OHF1azFp"
            target="_blank"
            rel="noopener noreferrer"
            title="Follow us on Instagram"
          >
            <img
              src={instaIcon}
              alt="Instagram"
              className="h-7 w-7 rounded-xl hover:scale-110 transition-transform"
            />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu} aria-label="Toggle Menu">
            {mobileOpen ? <X size={28} className="text-white" /> : <Menu size={28} className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-black px-4 pb-4 space-y-4 border-t border-gray-700">
          <ul className="flex flex-col gap-3 text-base">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 ${
                    currentPath === item.path ? "text-red-500 font-semibold" : "text-white"
                  } hover:text-red-500 transition-colors`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-gray-700">
            <a
              href="https://www.instagram.com/gymfitpune?igsh=NnhuOGI0OHF1azFp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-red-500"
            >
              <img
                src={instaIcon}
                alt="Instagram"
                className="h-6 w-6 rounded-md"
              />
              Follow on Instagram
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
