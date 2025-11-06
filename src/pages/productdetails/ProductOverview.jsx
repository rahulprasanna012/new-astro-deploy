import React from 'react'
import ProductDetail from '../../components/productoverview/ProductDetail';
import RelatedService from '../../components/product/Relatedservice';
import Banner from '../../components/product/Banner';
import PageHeader from '../../components/cart/PageHeader';


const ProductOverview = () => {
  return (
   <>

   <>
      <PageHeader page="details" />
      <ProductDetail/>
      <RelatedService/>
      <Banner />
      
      
      </>
   </>
  )
}

export default ProductOverview