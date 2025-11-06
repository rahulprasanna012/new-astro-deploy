import React from 'react'
import MoonSign from '../../components/homepage/MoonSign'
import Courses from '../../components/homepage/Courses'
import AnalysisSection from '../../components/homepage/AnalysisSection'
import TopProduct from '../../components/homepage/TopProduct'
import WhyChoose from '../../components/homepage/WhyChoose'
import LatestBlogs from '../../components/homepage/Blogs'
import Testimonials from '../../components/homepage/Testimonials'
import ExpertCTA from '../../components/homepage/ExpertCTA'
import HeroSection from '../../components/homepage/HeroSection.jsx'
import Services from '../../components/homepage/ServicesSection.jsx'

const HomePage = () => {
  return (
    <>
      <HeroSection/>
      <MoonSign />
      <Services />
      <Courses />
      <AnalysisSection/>
      <TopProduct/>
      <WhyChoose />
      <LatestBlogs/>
      <Testimonials/>
      <ExpertCTA/>
    </>
  )
}

export default HomePage