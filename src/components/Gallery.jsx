import { useState } from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import g1 from "../assets/g1.jpg";
import g2 from "../assets/g2.jpg";
import g3 from "../assets/g3.jpg";
import g4 from "../assets/g4.jpg";
import g5 from "../assets/g5.jpg";
import g6 from "../assets/g6.jpg";
import g7 from "../assets/g7.jpg";
import g8 from "../assets/g8.jpg";
import g9 from "../assets/g9.jpg";
import g10 from "../assets/g10.jpg";

const images = [
  g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, img1, img2, img3, img4
];

function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const displayedImages = showAll ? images : images.slice(0, 6);

  return (
    <section id="gallery" className="py-10 bg-black text-white text-center px-4">
      <h2 className="text-4xl font-bold mb-8 animate-fadeIn">Captured at Gym Fit</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {displayedImages.map((src, idx) => (
          <div
            key={idx}
            className="w-full h-56 sm:h-64 md:h-72 overflow-hidden rounded-xl shadow-md bg-gray-900 transform hover:scale-105 transition duration-300"
          >
            <img
              src={src}
              alt={`Gym Image ${idx + 1}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {images.length > 6 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-10 px-6 py-2 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition"
        >
          {showAll ? "Show Less" : "See More"}
        </button>
      )}
    </section>
  );
}

export default Gallery;
