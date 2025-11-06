import React from "react";

// ✅ Local image imports
import blog1 from "../../assets/home/Blog1.png";
import blog2 from "../../assets/home/Blog2.png";
import blog3 from "../../assets/home/Blog3.png";

const POSTS = [
  {
    title: "When Will My EX Return",
    date: "15 February 2025",
    img: blog1, // ✅ Use imported variable
    excerpt:
      "If you're wondering if your ex might come back, Vedic Astrology can offer some clues. However, you must remember that accurate predictions require careful analysis...",
    likes: 3,
    comments: 2,
    views: 2706,
  },
  {
    title: "The Sun- Vimshottari Mahadasha",
    date: "16 February 2025",
    img: blog2, // ✅ Use imported variable
    excerpt:
      "Among various planetary period systems like Yogini Dasha, Chara Dasha, and Ashtottari Dasha, Vimshottari Mahadasha is one of the most widely used in Vedic astrology...",
    likes: 0,
    comments: 0,
    views: 629,
  },
  {
    title: "Mahadasha Of Planets",
    date: "24 January 2025",
    img: blog3, // ✅ Use imported variable
    excerpt:
      "In Vedic astrology, Mahadasha signifies the time when a specific planet exerts a dominant influence, shaping various facets of an individual's life...",
    likes: 2,
    comments: 0,
    views: 311,
  },
];

function Meta({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] text-gray-500">
      {icon}
      {children}
    </span>
  );
}

const Icons = {
  like: (
    <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] stroke-gray-500" fill="none" strokeWidth="1.6">
      <path d="M12 21s-6.7-4.4-9.1-7.3c-1.9-2.2-1.6-5.3.6-7.1a5 5 0 0 1 6.7.5L12 8l1.8-1.9a5 5 0 0 1 6.7-.5c2.2 1.8 2.5 4.9.6 7.1C18.7 16.6 12 21 12 21z" />
    </svg>
  ),
  comment: (
    <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] stroke-gray-500" fill="none" strokeWidth="1.6">
      <path d="M21 12a8 8 0 0 1-8 8H8l-4 3v-5a8 8 0 1 1 17 0z" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] stroke-gray-500" fill="none" strokeWidth="1.6">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
};

function BlogCard({ post }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      {/* image */}
      <div className="relative">
        <img src={post.img} alt={post.title} className="h-48 w-full object-cover" />
      </div>

      {/* content */}
      <div className="grid gap-3 p-5">
        {/* top row: date + likes/comments */}
        <div className="flex items-center justify-between text-[11px] text-gray-500">
          <span>{post.date}</span>
          <div className="flex items-center gap-4">
            <Meta icon={Icons.like}>{post.likes}</Meta>
            <Meta icon={Icons.comment}>{post.comments}</Meta>
          </div>
        </div>

        <h3 className="text-[17px] font-semibold text-gray-900">{post.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-gray-600">{post.excerpt}</p>

        {/* footer */}
        <div className="mt-1 flex items-center justify-between">
          <a className="group inline-flex items-center gap-1 text-[12px] font-semibold text-green-700 hover:text-green-800" href="#">
            Read More
            <span className="transition group-hover:translate-x-0.5">›</span>
          </a>
          <div className="flex items-center gap-4">
            <Meta icon={Icons.eye}>{post.views}</Meta>
            <Meta icon={Icons.comment}>{post.comments}</Meta>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function LatestBlogs() {
  return (
    <section className="w-full bg-green-50/60 py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
            Latest <span className="text-green-600">Blogs</span>
          </h2>
          <p className="mt-2 text-xs text-gray-600 sm:text-sm">
            Read the Latest Indus Astro Blogs to uncover the knowledge of Vedic Astrology!
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {POSTS.map((p) => (
            <BlogCard key={p.title} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
