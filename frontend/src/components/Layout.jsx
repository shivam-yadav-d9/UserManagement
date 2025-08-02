import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

// NavLinks component to render navigation links and buttons
function NavLinks({ location, isMobile = false }) {
  // Base class for all navigation items
  const baseClass = "transition text-sm font-medium hover:text-yellow-300";
  // Active class for the currently selected link
  const activeClass = "text-yellow-300 underline";
  // Base class for buttons
  const buttonBaseClass = "px-4 py-2 rounded-full text-sm font-medium transition duration-300 ease-in-out";

  return (
    <>
      {/* Regular navigation links */}
      <Link
        to="/"
        className={`${baseClass} ${location.pathname === "/" ? activeClass : ""}`}
      >
        Home
      </Link>
      <Link
        to="/about"
        className={`${baseClass} ${location.pathname === "/about" ? activeClass : ""}`}
      >
        About
      </Link>
      <Link
        to="/contact"
        className={`${baseClass} ${location.pathname === "/contact" ? activeClass : ""}`}
      >
        Contact Us
      </Link>

      {/* Action buttons */}
      <Link
        to="/signup"
        className={`${buttonBaseClass} bg-yellow-400 text-blue-800 hover:bg-yellow-500`}
      >
        Signup
      </Link>
      <Link
        to="/login"
        className={`${buttonBaseClass} bg-blue-700 text-white hover:bg-blue-800`}
      >
        Login
      </Link>
      <Link
        to="/admin"
        className={`${buttonBaseClass} bg-green-500 text-white hover:bg-green-600`}
      >
        Admin
      </Link>
    </>
  );
}

// FooterContent component for a structured footer
function FooterContent() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-gray-300">
      {/* Company Info */}
      <div className="col-span-1 md:col-span-1">
        <h3 className="text-lg font-bold text-white mb-4">Xcode</h3>
        <p className="text-sm leading-relaxed">
          Your partner in innovative software solutions. We build robust and scalable applications.
        </p>
        <p className="text-xs mt-4">&copy; {new Date().getFullYear()} Xcode. All rights reserved.</p>
      </div>

      {/* Quick Links */}
      <div className="col-span-1 md:col-span-1">
        <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
        <ul className="space-y-2">
          <li><Link to="/" className="text-sm hover:text-white transition duration-200">Home</Link></li>
          <li><Link to="/about" className="text-sm hover:text-white transition duration-200">About</Link></li>
          <li><Link to="/contact" className="text-sm hover:text-white transition duration-200">Contact Us</Link></li>
        </ul>
      </div>

      {/* Legal */}
      <div className="col-span-1 md:col-span-1">
        <h3 className="text-lg font-bold text-white mb-4">Legal</h3>
        <ul className="space-y-2">
          <li><a href="#" className="text-sm hover:text-white transition duration-200">Privacy Policy</a></li>
          <li><a href="#" className="text-sm hover:text-white transition duration-200">Terms of Service</a></li>
        </ul>
      </div>

      {/* Contact Info (Example) */}
      <div className="col-span-1 md:col-span-1">
        <h3 className="text-lg font-bold text-white mb-4">Get in Touch</h3>
        <p className="text-sm">Email: info@xcode.com</p>
        <p className="text-sm">Phone: +1 (123) 456-7890</p>
        <p className="text-sm mt-2">123 Dev Street, Tech City, TX 78901</p>
      </div>
    </div>
  );
}

// Main Layout component
export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="flex flex-col min-h-screen"> {/* Ensure content pushes footer to bottom */}
      {/* ✅ Navbar */}
      <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-4 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-extrabold flex items-center gap-2 tracking-wide">
            Xcode
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <NavLinks location={location} />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden focus:outline-none p-2 rounded-md hover:bg-blue-700 transition duration-200"
            aria-label="Toggle navigation menu"
          >
            <svg
              className="h-7 w-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden px-4 pt-4 pb-6 flex flex-col gap-4 bg-blue-700 rounded-b-lg shadow-md mt-2">
            <NavLinks location={location} isMobile={true} />
          </div>
        )}
      </nav>

      {/* ✅ Page Content */}
      <main className="flex-grow bg-gray-50 py-8 px-4"> {/* flex-grow ensures it takes available space */}
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* ✅ Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6">
        <FooterContent />
      </footer>
    </div>
  );
}
