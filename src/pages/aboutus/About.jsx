import React from "react";
import HeroSection from "../../components/aboutus/HeroSection";
import WhatWeDo from "../../components/aboutus/WhatWeDo";
import RecognizedBy from "../../components/aboutus/RecognizedBy";
import AstroProfile from "../../components/aboutus/AstroProfile";
import TestimonialCards from "../../components/aboutus/TestimonialCards";
import CourseForm from "../../components/aboutus/CourseForm";
import Zodiac from "../../components/aboutus/Zodiac";
import HelpSection from "../../components/aboutus/Banner";

function About() {
  return (
    <div>
      <HeroSection />
      <WhatWeDo />
      <RecognizedBy />
      <AstroProfile />  
      <TestimonialCards />
      <CourseForm />
      <Zodiac />
      <HelpSection />
    </div>
  );
}

export default About;

