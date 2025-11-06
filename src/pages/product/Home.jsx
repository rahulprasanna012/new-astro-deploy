import React from "react";
import { deleteCookie } from "../../utils/Cookies";

function Home() {
  const handleLogout = () => {
    // Delete the user cookie (or token)
    deleteCookie("token");
    // Optionally, refresh or redirect the page
    window.location.reload(); 
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold text-red-600 mb-4">
        Example
      </h1>
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
