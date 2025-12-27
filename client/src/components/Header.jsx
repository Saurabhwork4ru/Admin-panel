
// import React from "react";

// export default function Header() {
//   return (
//     <header className="w-full bg-white shadow-sm sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
//         {/* Logo */}
//         <div className="flex items-center gap-2">
//           <span className="text-2xl font-extrabold text-sky-700">B2World</span>
//           <span className="text-xs text-gray-500 -mt-2">next innovation</span>
//         </div>

//         {/* Menu */}
//         <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
//           <a className="hover:text-sky-600">Home</a>
//           <a className="hover:text-sky-600">About Us</a>
//           <a className="hover:text-sky-600">Services</a>
//           <a className="hover:text-sky-600">Pricing</a>
//           <a className="hover:text-sky-600">Portfolio</a>
//           <a className="hover:text-sky-600">Blog</a>
//           <a className="hover:text-sky-600">Team</a>
//           <a className="hover:text-sky-600">Career</a>
//           <a className="hover:text-sky-600">Verify Credential</a>
//           <a className="hover:text-sky-600">Contact Us</a>
//         </nav>

//         {/* Buttons */}
//         <div className="flex items-center gap-3">
//           <button className="border px-4 py-2 rounded-lg text-sm font-semibold text-sky-700 border-sky-700 hover:bg-sky-50">
//             Login
//           </button>
//           <button className="bg-yellow-400 px-4 py-2 rounded-lg text-sm font-semibold">
//             Free Consultant
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }
import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/b2world.jpeg"

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          {/* <span className="text-2xl font-extrabold text-sky-700">B2World</span> */}
           <img
    src={logo}
    alt="B2World Logo"
    className="h-10"
  />
          <span className="text-xs text-gray-500 -mt-2">next innovation</span>
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link to="/main" className="hover:text-sky-600">Home</Link>
          <Link to="/about" className="hover:text-sky-600">About Us</Link>
          <Link to="/services" className="hover:text-sky-600">Services</Link>
          <Link to="/pricing" className="hover:text-sky-600">Pricing</Link>
          <Link to="/portfolio" className="hover:text-sky-600">Portfolio</Link>
          <Link to="/blog-public" className="hover:text-sky-600">Blog</Link>
          <Link to="/team" className="hover:text-sky-600">Team</Link>
          <Link to="/career" className="hover:text-sky-600">Career</Link>
          <Link to="/verify-credential" className="hover:text-sky-600">Verify Credential</Link>
          <Link to="/contact" className="hover:text-sky-600">Contact Us</Link>
        </nav>

        {/* BUTTONS */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="border border-sky-700 px-4 py-2 rounded-lg text-sm font-semibold text-sky-700 hover:bg-sky-50"
          >
            Login
          </Link>

          <Link
            to="/free-consultant"
            className="bg-yellow-400 px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Free Consultant
          </Link>
        </div>
      </div>
    </header>
  );
}
