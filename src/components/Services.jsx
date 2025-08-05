import wt from "../assets/weight-training.jpg";
import crossfit from "../assets/crossfit.jpg";
import yoga from "../assets/yoga.jpg";
import zumba from "../assets/zumba.jpg";
import pt from "../assets/personal-training.jpg";
import nutrition from "../assets/nutrition.jpg";

const services = [
  { name: "Weight Training", image: wt },
  { name: "CrossFit", image: crossfit },
  { name: "Yoga Classes", image: yoga },
  { name: "Zumba", image: zumba },
  { name: "Personal Training", image: pt },
  { name: "Nutrition Coaching", image: nutrition },
];

function Services() {
  return (
    <section
      id="services"
      className="py-10 bg-black text-white text-center px-4"
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-10">Our Services</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-gray-900 rounded-lg shadow-lg p-4 hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            <div className="w-full h-40 sm:h-48 overflow-hidden rounded-md mb-4">
              <img
                src={service.image}
                alt={service.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold">
              {service.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
