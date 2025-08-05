import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const plans = [
  { duration: "1 Month", price: "₹899", discount: "3%" },
  { duration: "3 Months", price: "₹2199", discount: "5%" },
  { duration: "6 Months", price: "₹3779", discount: "7%" },
  { duration: "1 Year", price: "₹6499", discount: "10%" },
  { duration: "Couple Offer", price: "₹11,999", discount: "12%" },
];

function Membership() {
  const [visiblePrices, setVisiblePrices] = useState(
    Array(plans.length).fill(false)
  );

  const togglePrice = (index) => {
    const updated = [...visiblePrices];
    updated[index] = !updated[index];
    setVisiblePrices(updated);
  };

  return (
    <section
      id="membership"
      className="py-10 bg-black text-white px-4 text-center scroll-mt-4"
    >
      <h2 className="text-3xl sm:text-4xl font-bold mb-10">
        Membership Plans
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-xl shadow-lg p-6 relative hover:shadow-2xl transition duration-300"
          >
            {/* Discount badge */}
            <span className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              {plan.discount} OFF
            </span>

            {/* Plan title */}
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">
              {plan.duration}
            </h3>

            {/* Price + Eye toggle */}
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="text-lg sm:text-xl font-medium transition duration-300">
                {visiblePrices[index] ? plan.price : "₹••••"}
              </span>
              <button
                onClick={() => togglePrice(index)}
                className="text-gray-400 hover:text-red-500 transition"
              >
                {visiblePrices[index] ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-400 mt-4">
              Includes gym access + cardio + equipment
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Membership;
