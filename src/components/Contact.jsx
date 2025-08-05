import { useState } from "react";
import emailjs from "emailjs-com";

function Contact() {
  const [form, setForm] = useState({
    prefix: "Mr",
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { prefix, name, email, mobile, message } = form;

    if (!name || !email || !mobile || !message) {
      setError("All fields are required.");
      return;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    emailjs
      .send(
        "service_541y2yq",
        "template_8nrsbxb",
        {
          name: `${prefix} ${name}`,
          email: email,
          mobile: `+91${mobile}`,
          message: message,
        },
        "d3jSIX88KvcI5gLCh"
      )
      .then(() => {
        setSuccess(`✅ Thank you, ${prefix} ${name}! We will contact you shortly.`);
        setForm({ prefix: "Mr", name: "", email: "", mobile: "", message: "" });
        setTimeout(() => setSuccess(""), 5000);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to send message. Try again later.");
      });
  };

  return (
    <section id="contact" className="py-10 px-4 bg-black text-white text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 animate-fadeIn">Contact Us</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto grid gap-6 animate-fadeUp text-left"
      >
        {/* Name with Prefix */}
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            name="prefix"
            value={form.prefix}
            onChange={handleChange}
            className="w-full sm:w-1/4 p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-red-500"
          >
            <option>Mr</option>
            <option>Mrs</option>
            <option>Ms</option>
          </select>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full sm:w-3/4 p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-red-500"
        />

        {/* Mobile */}
        <div className="flex flex-col sm:flex-row">
          <div className="flex items-center sm:w-1/6 p-3 bg-gray-800 border border-gray-700 rounded-t-lg sm:rounded-l-lg sm:rounded-r-none text-white justify-center">
            +91
          </div>
          <input
            type="tel"
            name="mobile"
            placeholder="Your Mobile Number"
            value={form.mobile}
            onChange={handleChange}
            className="flex-1 p-3 rounded-b-lg sm:rounded-r-lg sm:rounded-l-none bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Message */}
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          className="p-3 h-32 resize-none rounded-lg bg-gray-900 border border-gray-700 text-white focus:ring-2 focus:ring-red-500"
        ></textarea>

        {/* Feedback */}
        {error && <p className="text-red-500 font-medium">{error}</p>}
        {success && <p className="text-green-500 font-medium">{success}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition duration-300"
        >
          Send
        </button>
      </form>
    </section>
  );
}

export default Contact;
