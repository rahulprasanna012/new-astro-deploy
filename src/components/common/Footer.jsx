import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo_text.png";
import facebook from "../../assets/footer/Facebook.png";
import youtube from "../../assets/footer/Youtube.png";
import linkedin from "../../assets/footer/Linkedin.png";
import instagram from "../../assets/footer/Insta.png";
import twitter from "../../assets/footer/Twitter.png";
import payments from "../../assets/footer/Pay.png";
import bgLogo from "../../assets/footer/Astro-Large.png"; // watermark logo

const Footer = () => {
  return (
    <footer className="relative font-sans overflow-hidden">
      {/* Dark Green Section */}
      <div className="relative bg-[#072407] text-white pt-12 pb-24 px-6 md:px-16">
        {/* Centered Watermark */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-40">
          <img
            src={bgLogo}
            alt="Background Logo"
            className="w-[400px] h-[400px] object-contain"
          />
        </div>

        {/* Main Grid Content */}
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10 z-10">
          {/* Premium Reports */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Premium Reports</h3>
            <ul className="space-y-2 text-gray-300 text-sm leading-relaxed">
              <li>Life Kundali Report: 1 Year Prediction</li>
              <li>Sade Sati Report with Remedies</li>
              <li>Dosha Report with Remedies</li>
              <li>Match Making Report</li>
            </ul>
          </div>

          {/* Free Reports */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Free Reports</h3>
            <ul className="space-y-2 text-gray-300 text-sm leading-relaxed">
              <li>Free Kundali Prediction</li>
              <li>Free Mangal Report</li>
              <li>Free Nakshatra Prediction</li>
              <li>Free Match Making Report</li>
              <li>Free Sade Sati Report</li>
            </ul>
          </div>

          {/* Other Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Other Links</h3>
            <ul className="space-y-2 text-gray-300 text-sm leading-relaxed">
              <li>
                <Link to="/products" className="hover:text-[#6FFF63] transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-[#6FFF63] transition">
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:text-[#6FFF63] transition"
                >
                  Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="hover:text-[#6FFF63] transition"
                >
                  Wishlist
                </Link>
              </li>
            </ul>

            <h3 className="font-semibold text-lg mt-6 mb-4">Policies</h3>
            <ul className="space-y-2 text-gray-300 text-sm leading-relaxed">
              <li>
                <Link
                  to="/privacypolicy"
                  className="hover:text-[#6FFF63] transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/cancellation-refund"
                  className="hover:text-[#6FFF63] transition"
                >
                  Cancellation & Refund
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-conditions"
                  className="hover:text-[#6FFF63] transition"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Logo + Description */}
          <div className="text-gray-300 relative">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Hitam Astro" />
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Discover the precision of Indian Astro, your go-to for online
              astrology predictions. Consult top astrologers for personalized
              Kundli insights on marriage, love, career, and health via call,
              chat, or reports. Unlock your destiny with us.
            </p>
            <img src={payments} alt="Payment Methods" className="mt-2 w-[220px]" />
          </div>
        </div>

        {/* Social Section */}
        <div className="relative flex flex-col md:flex-row justify-between items-center mt-10 z-10">
          <div>
            <p className="uppercase text-gray-400 text-sm tracking-wide">
              SOCIAL
            </p>
            <h3 className="text-lg font-semibold text-white">
              Follow us for the latest updates
            </h3>
          </div>

          <div className="flex flex-wrap gap-6 mt-4 md:mt-0">
            <Link
              to="https://www.facebook.com/share/17awb18N7q/"
              target="_blank"
              className="flex items-center gap-2 hover:text-[#6FFF63] transition"
            >
              <img src={facebook} alt="Facebook" className="w-6 h-6" />
              <span className="font-medium">Facebook</span>
            </Link>

            <Link
              to="https://youtube.com/@hitamastro?si=l6Sp_d6ln_iIC2yx"
              target="_blank"
              className="flex items-center gap-2 hover:text-[#6FFF63] transition"
            >
              <img src={youtube} alt="YouTube" className="w-6 h-6" />
              <span className="font-medium">YouTube</span>
            </Link>

            {/* <Link
              to="https://linkedin.com"
              target="_blank"
              className="flex items-center gap-2 hover:text-[#6FFF63] transition"
            >
              <img src={linkedin} alt="LinkedIn" className="w-6 h-6" />
              <span className="font-medium">LinkedIn</span>
            </Link> */}

            <Link
              to="https://www.instagram.com/hitam_astro"
              target="_blank"
              className="flex items-center gap-2 hover:text-[#6FFF63] transition"
            >
              <img src={instagram} alt="Instagram" className="w-6 h-6" />
              <span className="font-medium">Instagram</span>
            </Link>

            <Link
              to="https://x.com/HitamAstro?t=XGwjn-lvwdJWDe94oHAVmQ&s=09"
              target="_blank"
              className="flex items-center gap-2 hover:text-[#6FFF63] transition"
            >
              <img src={twitter} alt="Twitter" className="w-6 h-6" />
              <span className="font-medium">X.com</span>
            </Link>
          </div>
        </div>
      </div>

      {/* White Rounded Bottom Bar */}
      <div className="bg-yellow-500 overflow-hidden w-[80%] ml-[9%] text-gray-700 rounded-t-[40px] -mt-20 relative z-0 shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-3 text-sm">
          <p className="flex items-center gap-2">
            ©2025–2026
            {/* <img src={logo} alt="Hitam AstroPath" className="w-20" /> */}
          </p>
          <div className="flex items-center gap-2">
            <p>English </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
