import React from "react";
import HeroSection from "../../components/blogoverview/HeroSection";
import BlogArticle from "../../components/blogoverview/BlogArticle";
import CommentSection from "../../components/blogoverview/CommentSection";
import { useParams } from "react-router-dom";

function BlogView() {
  return (
    <div>
      <HeroSection />
      <BlogArticle />
      {/* <CommentSection /> */}
    </div>
  );
}

export default BlogView;

