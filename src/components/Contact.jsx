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

    // Combine prefix and name for full name
    const fullName = `${prefix} ${name}`;

        emailjs.send(
        "service_541y2yq",
        "template_8nrsbxb",
        {
            name: `${form.prefix} ${form.name}`,
            email: form.email,
            mobile: `+91${form.mobile}`,
            message: form.message
        },
        "d3jSIX88KvcI5gLCh"
        )
      .then(() => {
        setSuccess(`✅ Thank you, ${form.prefix} ${form.name}! We have received your message and will contact you shortly.`);
        setForm({ prefix: "Mr", name: "", email: "", mobile: "", message: "" });
        setTimeout(() => {
        setSuccess("");
      }, 5000);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to send message. Try again later.");
      });
  };

  return (
    <section id="contact" className="py-6 bg-black text-white px-4 text-center">
      <h2 className="text-4xl font-bold mb-10 animate-fadeIn">Contact Us</h2>

      <form onSubmit={handleSubmit} className="max-w-xl mx-auto grid gap-6 animate-fadeUp">

        {/* Name with Prefix */}
        <div className="flex gap-2">
          <select
            name="prefix"
            value={form.prefix}
            onChange={handleChange}
            className="w-1/4 p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-red-500"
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
            className="w-3/4 p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-red-500"
        />

        {/* Mobile with +91 prefix */}
        <div className="flex">
          <span className="p-3 bg-gray-800 text-white border border-gray-700 rounded-l-lg flex items-center">
            +91
          </span>
          <input
            type="tel"
            name="mobile"
            placeholder="Your Mobile Number"
            value={form.mobile}
            onChange={handleChange}
            className="flex-1 p-3 rounded-r-lg bg-gray-900 text-white border-t border-b border-r border-gray-700 focus:ring-2 focus:ring-red-500"
          />
        </div>

        {/* Message */}
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          className="p-3 h-32 resize-none rounded-lg bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-red-500"
        ></textarea>

        {/* Error or Success */}
        {error && <p className="text-red-500 font-medium">{error}</p>}
        {success && <p className="text-green-500 font-medium">{success}</p>}

        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 cursor-pointer text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition duration-300"
        >
          Send
        </button>
      </form>
    </section>
  );
}

export default Contact;
