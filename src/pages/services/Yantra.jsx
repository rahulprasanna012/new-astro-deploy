import React from 'react'

import Banner from '../../components/product/Banner'
import HeroSection from '../../components/yantra/HeroSection.jsx'
import YantraProduct from '../../components/yantra/YantraProduct.jsx'



const Yantra = () => {
  return (
   <>
      <HeroSection/>
      <YantraProduct/>
      {/* <RelatedService/> */}
      <Banner />
   </>
  )
}

export default Yantra