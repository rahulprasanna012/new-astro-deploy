import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaThumbsUp,
  FaThumbsDown,
  FaRegCommentDots,
  FaEye,
  FaArrowRight,
} from "react-icons/fa";

const BlogGrid = () => {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const articles = [
    {
      id: "blog_001",
      image: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/An%20abstract%20background_like%20the%20Northern%20Lights.png?updatedAt=1758535465147",
      date: "20 May 2025",
      title: "The Sun - Vimshottari Mahadasha",
      description: "In Vedic astrology, the Vimshottari Dasha system is one of the most widely used methods to predict the timeline of events in an individual’s life.",
      views: 2706,
      comments: 1,
      likes: 3,
      dislikes: 2,
    },
    {
      id: "blog_002",
      image: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Indus%20Astro%20Blog.png?updatedAt=1758535464851",
      date: "15 February 2025",
      title: "Mahadasha of planets",
      description: "In Vedic astrology, Mahadasha refers to the planetary period that influences a person’s life for a specific duration.",
      views: 289,
      comments: 0,
      likes: 0,
      dislikes: 0,
    },
    {
      id: "blog_003",
      image: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Blog3.png?updatedAt=1758535465299",
      date: "24 January 2025",
      title: "Career Astrology - Planets That Decide Your Profession",
      description: "In Vedic astrology, Mahadasha signifies the time when a specific planet becomes dominant, influencing different areas of an individual's life.",
      views: 311,
      comments: 0,
      likes: 2,
      dislikes: 0,
    },
    {
      id: "blog_004",
      image: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Blog4.png?updatedAt=1758535465024",
      date: "20 May 2025",
      title: "Astrology For Wealth - Planets That Bring Financial Prosperity",
      description: "Choosing the right career is one of the most important decisions in life. While skills, education, and opportunities matter.",
      views: 1890,
      comments: 1,
      likes: 4,
      dislikes: 3,
    },
    {
      id: "blog_005",
      image: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Blog5.png?updatedAt=1758535464484",
      date: "10 March 2025",
      title: "Yearly Predictions 2026 – What the Stars Say for Each Zodiac",
      description: "Wealth and financial stability are some of the most sought-after goals in life. While hard work and opportunities play an important role.",
      views: 742,
      comments: 1,
      likes: 1,
      dislikes: 0,
    },
    {
      id: "blog_006",
      image: "https://ik.imagekit.io/iufkpclvp/Hitam-astro/Blog6.png?updatedAt=1758535465147",
      date: "5 April 2025",
      title: "Personality Traits of 12 Zodiac Signs in Vedic Astrology",
      description: "As we step into 2026, the cosmic energies are shifting, bringing new opportunities, lessons, and transformations for each zodiac sign.",
      views: 558,
      comments: 2,
      likes: 2,
      dislikes: 1,
    }
  ];

  const handleReadMore = (id) => {
    console.log(id);
    navigate(`/blogs/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className={`max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        {articles.map((item, index) => (
          <div key={index} className={`bg-white rounded-xl border border-green-100 shadow-[0_4px_20px_rgba(34,197,94,0.2)] hover:shadow-[0_6px_30px_rgba(34,197,94,0.4)] transform hover:scale-[1.03] transition-all duration-500 flex flex-col overflow-hidden ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 delay-" + index * 75}`}>
            <img src={item.image} alt={item.title} className="h-48 w-full object-cover" />

            <div className="p-4 flex flex-col flex-grow justify-between">
              <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                <span>{item.date}</span>
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><FaThumbsUp /> {item.likes}</span>
                  <span className="flex items-center gap-1"><FaThumbsDown /> {item.dislikes}</span>
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-green-700 transition-colors duration-300">{item.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{item.description.length > 120 ? item.description.slice(0, 120) + "..." : item.description}</p>

              <div className="flex items-center justify-between text-sm">
                <button onClick={() => handleReadMore(item.id)} className="text-green-600 hover:text-green-800 font-medium inline-flex items-center gap-1 transition-colors duration-300">
                  Read More <FaArrowRight className="text-xs" />
                </button>
                <div className="flex items-center gap-3 text-gray-500">
                  <span className="flex items-center gap-1"><FaEye /> {item.views}</span>
                  <span className="flex items-center gap-1"><FaRegCommentDots /> {item.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogGrid;
