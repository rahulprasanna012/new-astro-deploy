import React, { useState } from "react";

const commentsData = [
  {
    id: 1,
    name: "Alexis Ren",
    date: "02 May",
    img: "https://ik.imagekit.io/your_imagekit/alexis.png", // replace with your ImageKit URL
    comment:
      "Cras sit amet nibh libero, in gravida nulla. Nulla vel met scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis.",
  },
  {
    id: 2,
    name: "Elsie Scott",
    date: "02 May",
    img: "https://ik.imagekit.io/your_imagekit/elsie.png", // replace with your ImageKit URL
    comment:
      "Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin.",
  },
];

const CommentSection = () => {
  const [comments, setComments] = useState(commentsData);
  const [newComment, setNewComment] = useState("");

  const handlePostComment = () => {
    if (newComment.trim() === "") return;
    const commentObj = {
      id: comments.length + 1,
      name: "Your Name",
      date: "Today",
      img: "https://ik.imagekit.io/your_imagekit/your_profile.png", // replace with your ImageKit URL
      comment: newComment,
    };
    setComments([...comments, commentObj]);
    setNewComment("");
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold">Lorem ipsum</h1>
        <div className="flex items-center mt-2">
          <img
            src="https://ik.imagekit.io/your_imagekit/viola.png" // replace with your ImageKit URL
            alt="Viola Manisa"
            className="w-10 h-10 rounded-full mr-3"
          />
          <div>
            <p className="font-semibold text-gray-800">Viola Manisa</p>
    
          </div>
          <p className="ml-auto text-xs text-gray-500">Published on May, 2 2019</p>
        </div>
      </div>

      {/* Comments */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4">Comments</h2>
        {comments.map((c) => (
          <div key={c.id} className="flex items-start mb-4">
            <img
              src={c.img}
              alt={c.name}
              className="w-10 h-10 rounded-full mr-4"
            />
            <div>
              <p className="font-semibold text-gray-800">{c.name}</p>
              <p className="text-xs text-gray-500 mb-1">{c.date}</p>
              <p className="bg-green-50 text-gray-800 p-3 rounded-lg max-w-xl">
                {c.comment}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Comment */}
      <div className="flex items-center border border-green-500 rounded-lg overflow-hidden">
        <img
          src="https://ik.imagekit.io/your_imagekit/your_profile.png" // replace with your ImageKit URL
          alt="Your Name"
          className="w-10 h-10 rounded-full m-2"
        />
        <input
          type="text"
          className="flex-1 p-2 outline-none"
          placeholder="Write a comment...."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button
          className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors"
          onClick={handlePostComment}
        >
          Post comment
        </button>
      </div>
    </div>
  );
};

export default CommentSection;
