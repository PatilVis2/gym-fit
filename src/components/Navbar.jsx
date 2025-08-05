import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpeg";
import instaIcon from "../assets/ins.jpg";

function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Membership", path: "/membership" },
    { label: "Contact", path: "/contact" },
  ];

  return (
<nav className="relative bg-black/90 w-full z-50 top-0">
  <div className="absolute bottom-0 left-0 w-full shadow-top-white" />

      <div className="flex justify-between items-center animate-glow px-4 py-4">
<Link to="/" className="flex items-center space-x-4 group">
  <img
    src={logo}
    alt="Gym Fit Logo"
    className="h-15 w-15 rounded-full shadow-xl ring-2 ring-red-600 transition-transform duration-300 group-hover:scale-105"
  />
  
  <div className="flex items-end space-x-2">
    <h1 className="gymfit-animate text-5xl drop-shadow-md transition-transform duration-300 group-hover:scale-105">
      Gym Fit
    </h1>
    <span className="text-sm italic font-semibold text-orange-500 tracking-wide mt-2">
      Be Inspired &gt;&gt;&gt;
    </span>
  </div>
</Link>


        <div className="flex items-center gap-10 text-white">
          <ul className="hidden md:flex gap-10 text-xl tracking-wide">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`transition-colors duration-300 hover:text-red-500 underline-offset-4 ${
                    currentPath === item.path
                      ? "text-red-500 font-bold"
                      : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href="https://www.instagram.com/gymfitpune?igsh=NnhuOGI0OHF1azFp"
            target="_blank"
            rel="noopener noreferrer"
            title="Follow us on Instagram"
          >
            <img
              src={instaIcon}
              alt="Instagram"
              className="h-8 w-8 rounded-xl hover:scale-110 transition-transform duration-300"
            />
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
