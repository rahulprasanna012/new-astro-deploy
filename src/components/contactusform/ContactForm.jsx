import React, { useState } from "react";
import { Phone, Mail } from "lucide-react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const apiUrl = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/contact/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        alert(
          `Failed to send message: ${result.error || "Unknown error occurred"}`
        );
      }
    } catch (error) {
      alert(`Error sending message: ${error.message}`);
    }
  };

  return (
    <div className="bg-gradient-to-r from-green-50 to-white min-h-screen py-20 px-6 transition-all duration-700 ease-out animate-[fadeIn_1s_ease-in-out]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side */}
        <div className="bg-white shadow-md rounded-lg p-8 border border-green-100 h-full transform transition duration-700 hover:scale-105 hover:shadow-lg animate-[slideUp_1s_ease-in-out]">
          {/* Call Section */}
          <div className="mb-10 transition-all duration-700 ease-in-out hover:translate-x-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-green-600 text-white p-3 rounded-full animate-[bounce_2s_infinite]">
                <Phone size={22} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Call To Us</h3>
            </div>
            <p className="text-gray-600 text-sm">
              We are available 24/7, 7 days a week.
            </p>
            <p className="text-gray-800 font-medium mt-2">
              Phone: +91 73391-75496
            </p>
             <p className="text-gray-800 font-medium mt-2">
              Phone: +91 89255-39337
            </p>
          </div>

          <hr className="border-gray-200 mb-10" />

          {/* Write Section */}
          <div className="transition-all duration-700 ease-in-out hover:translate-x-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-green-600 text-white p-3 rounded-full animate-[bounce_2s_infinite]">
                <Mail size={22} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Write To Us</h3>
            </div>
            <p className="text-gray-600 text-sm mb-3">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="text-gray-800 font-medium">
              Emails: <a href="mailto:info@hitamastro.com">info@hitamastro.com</a>
            </p>
            <p className="text-gray-800 font-medium">
              Emails: <a href="mailto:support@hitamastro.com">support@hitamastro.com</a>
            </p>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="bg-white shadow-md rounded-lg p-8 border border-green-100 h-full">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                value={formData.name}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                value={formData.email}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone *"
                value={formData.phone}
                onChange={handleChange}
                required
                className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <textarea
              name="message"
              placeholder="Your Message"
              rows={8}
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
            <button
              type="submit"
              className="bg-green-600 text-white px-8 py-3 rounded-md hover:bg-green-700 transition transform hover:scale-105 duration-500 shadow-md hover:shadow-lg animate-[pulse_2s_infinite]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
