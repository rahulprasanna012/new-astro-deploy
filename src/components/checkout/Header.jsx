import React from 'react';

const Header = () => {
  return (
    <header className="relative w-full h-[200px] bg-cover bg-center" style={{ backgroundImage: "url('https://ik.imagekit.io/iufkpclvp/Hitam-astro/header.png')"}}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex flex-col justify-center items-start px-6 py-8 md:px-12 md:py-16 text-white">
        <nav className="flex items-center text-lg space-x-4">
          <a href="/" className="hover:text-gray-300">Home</a>
          <span className="text-gray-300"> &gt; </span>
          <span>Contact Us</span>
        </nav>
        <h1 className="text-4xl font-bold mt-4">Check out</h1>
      </div>
    </header>
  );
};

export default Header;
