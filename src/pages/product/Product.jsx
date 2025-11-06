import React from 'react'

import Banner from '../../components/product/Banner'
import ProductsPage from '../../components/product/ProductsPage'
import HeroSection from '../../components/product/HeroSection.jsx'


const Product = () => {
  return (
   <>
      <HeroSection/>
      <ProductsPage/>
      {/* <RelatedService/> */}
      <Banner />
   </>
  )
}

export default Product