import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.jpg";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    `relative uppercase tracking-wider text-sm font-semibold transition duration-300 ${
      isActive
        ? "text-yellow-400"
        : "text-gray-300 hover:text-yellow-400"
    } after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/70 border-b border-yellow-500/20">
      
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-16 py-6">
        
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-4 group">
          <img
            src={logo}
            alt="HeyRam Infrastructure"
            className="w-14 h-14 rounded-full object-cover border-2 border-yellow-400 group-hover:scale-110 transition duration-300"
          />
          <div>
            <h1 className="text-2xl font-serif text-white tracking-wide">
              HeyRam
            </h1>
            <p className="text-xs text-yellow-400 tracking-[4px]">
              INFRASTRUCTURE
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">

          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/shop" className={navLinkStyle}>
            Shop
          </NavLink>

          <NavLink to="/contact" className={navLinkStyle}>
            Contact
          </NavLink>

          <NavLink
            to="/login"
            className="ml-6 border border-yellow-400 text-yellow-400 px-6 py-2 rounded-full hover:bg-yellow-400 hover:text-black transition duration-300"
          >
            Login
          </NavLink>

        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-yellow-400 text-3xl"
        >
          ☰
        </button>

      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-yellow-500/20 px-6 pb-8 pt-6 space-y-6 text-center">

          <NavLink
            to="/"
            className={navLinkStyle}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={navLinkStyle}
            onClick={() => setIsOpen(false)}
          >
            Shop
          </NavLink>

          <NavLink
            to="/contact"
            className={navLinkStyle}
            onClick={() => setIsOpen(false)}
          >
            Contact
          </NavLink>

          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="block border border-yellow-400 text-yellow-400 px-6 py-3 rounded-full hover:bg-yellow-400 hover:text-black transition duration-300"
          >
            Login
          </NavLink>

        </div>
      )}
    </header>
  );
};

export default Nav;