import React from 'react'
import PageHeader from '../../components/cart/PageHeader'
import Wishlist from '../../components/wishlist/Wishlist'



const WishlistPage = () => {
  return (
   <>
    <PageHeader page="wishlist" />
    <Wishlist/>
   </>
  )
}

export default WishlistPage