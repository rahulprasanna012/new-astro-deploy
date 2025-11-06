import React, { Suspense, lazy } from "react";
import {  Routes, Route } from "react-router-dom";

import Layout from "./components/common/Layout";
import ProtectedRoute from "./utils/ProtectedRoute";
// import ScrollToTop from "./utils/ScrollToTop";
import Profile from "./pages/profile/Profile.jsx";
import Checkout from "./pages/checkout/CheckoutPage.jsx";
import ComingSoon from "./components/ComingSoon.jsx";
import Orders from "./pages/order/Orders.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import DailyHoroscope from "./pages/dailyhoroscope/DailyHoroscope.jsx";
import LearnHoroscope from "./pages/learn-horoscope/LearnHoroscope.jsx";
import Kundali from "./pages/kundali/Kundali.jsx";
import LearnKundli from "./pages/learn-kundli/LearnKundli.jsx";
import Panchang from "./pages/panchang/Panchang.jsx";
import Numerology from "./pages/numerology/Numerology.jsx";
import Services from "./pages/services/Services.jsx";
import IndividualHomas from "./pages/services/IndividualHomas.jsx";
import GroupHomas from "./pages/services/GroupHomas.jsx";
import Consultant from "./pages/services/Consultant.jsx";
import Yantra from "./pages/services/Yantra.jsx";
import ScrollToTop from "./utils/ScrollToTop.jsx";

// Lazy pages
// const AuthLanding = lazy(() => import("./pages/auth/AuthLanding")); // if needed
const Login = lazy(() => import("./pages/auth/Login"));
const Signup = lazy(() => import("./pages/auth/Signup"));


const ContactPage = lazy(() => import("./pages/contactus/ContactPage"));
const ProductDetail = lazy(() =>
  import("./components/productoverview/ProductDetail")
);

const Product = lazy(() => import("./pages/product/Product"));

const About = lazy(() => import("./pages/aboutus/About"));
const Cart = lazy(() => import("./pages/cart/Cart"));
const WishList = lazy(() => import("./pages/wishlist/WishlistPage.jsx"));
const Blog = lazy(() => import("./pages/blogs/Blogs"));
const BlogView = lazy(() => import("./pages/blogoverview/BlogView"));
const Privacy = lazy(() => import("./pages/privacypolicy/Privacy"));
const Cancel = lazy(() => import("./pages/privacypolicy/Cancel"));
const Terms = lazy(() => import("./pages/privacypolicy/Terms.jsx"));



export default function App() {

  return (

    <>
    <ScrollToTop /> 
     <Routes>
  {/* Auth */}
      
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />

  {/* App layout (public) */}
  <Route element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="products" element={<Product />} />
    <Route path="products/:slug" element={<ProductDetail />} />
    <Route path="aboutus" element={<About />} />
    <Route path="help" element={<ContactPage />} />
    <Route path="blogs" element={<Blog />} /> {/* Blog grid */}
    <Route path="blogs/:blogId" element={<BlogView />} /> {/* Dynamic blog article */}
    <Route path="privacypolicy" element={<Privacy />} />
    <Route path="*" element={<ComingSoon />} />
    <Route path="privacypolicy" element={<Privacy />} />
    <Route path="cancellation-refund" element={<Cancel />} />
    <Route path="terms-conditions" element={<Terms />} />

{/* Franklin work onthis route */}
     <Route path="horoscope" element={<DailyHoroscope/>}  /> 
     <Route path ="horoscope/overview" element ={<LearnHoroscope/>}/>
     <Route path="kundli" element={<Kundali/>}  />
     <Route path ="kundli/overview" element ={<LearnKundli/>}/>
     <Route path="panchanga" element={<Panchang/>}  />
     <Route path ="numerology" element ={<Numerology/>}/>

     {/* Services */}
     <Route path ="services" element ={<Services/>}/>
      
    <Route path="/services/individual-homas" element={<IndividualHomas />} />
    <Route path="/services/group-homas" element={<GroupHomas />} />
    <Route path="/services/yantras" element={<Yantra />} />
    <Route path="/services/consultant" element={<Consultant />} />

    


    {/* Guarded purchase flow */}
    <Route element={<ProtectedRoute />}>
      <Route path="cart" element={<Cart />} />
      <Route path="wishlist" element={<WishList />} />
      <Route path="profile" element={<Profile />} />
      <Route path="checkout" element={<Checkout />} /> 
       <Route path="orders" element={<Orders />} /> 
    </Route>
  </Route>


  
</Routes>
    
    </>
   
  );
}
