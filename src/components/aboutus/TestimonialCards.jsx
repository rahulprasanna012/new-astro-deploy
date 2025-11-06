import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex",
    text: "Hey there! Just wanted to say that life is all about enjoying the ride. It's all about finding joy in the little things, like hanging out with friends or exploring new places.",
    rating: 5,
    image:
      "https://randomuser.me/api/portraits/men/32.jpg", // replace with your own image
  },
  {
    name: "Jamie",
    text: "Hey! Life's a journey, and it's all about having fun along the way. Whether it's chilling with friends or discovering new spots, let's soak up all the good times!",
    rating: 5,
    image:
      "https://randomuser.me/api/portraits/women/44.jpg", // replace with your own image
  },
  {
    name: "Chris",
    text: "Hey! Life's about enjoying every moment. From hanging out with friends to exploring new adventures, let's make the most of it!",
    rating: 5,
    image:
      "https://randomuser.me/api/portraits/men/68.jpg", // replace with your own image
  },
];

const TestimonialCards = () => {
  return (
    <div className="text-center py-12 px-4">
      <h2 className="text-3xl font-semibold mb-6">
        <span className="text-green-600">Check out</span>{" "}
        <span className="text-black">what people are saying!</span>
      </h2>

      <p className="text-gray-600 mb-8 max-w-xl mx-auto">
        At the Academy of Hitam Astropteeth, we dive into the awesome wisdom of
        Vedic sciences, helping people connect with ancient teachings. Our
        online courses include Astrology, Numerology, Vastu, Palmistry, Tarot
        Reading, and more, all led by experienced pros.
      </p>

      <div className="flex flex-col md:flex-row items-center md:justify-center md:space-x-8 space-y-6 md:space-y-0">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="bg-green-50 p-6 rounded-xl shadow-lg max-w-sm w-full"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.3, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div className="text-green-500 text-6xl mb-4">“</div>
            <p className="text-lg text-gray-700 mb-4 text-justify">
              {testimonial.text}
            </p>
            <div className="flex items-center justify-center mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <svg
                  key={i}
                  className="h-5 w-5 text-green-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21 16.54 13.97 22 9.24l-6.19-.53L12 2 8.19 8.71 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <div className="flex flex-col items-center">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="h-16 w-16 rounded-full object-cover mb-2 border-2 border-green-300 shadow-sm"
              />
              <p className="text-green-600 font-medium">{testimonial.name}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCards;
