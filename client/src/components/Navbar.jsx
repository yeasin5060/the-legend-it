import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Empowerment", href: "/empowerment" },
    { name: "Ecosystem", href: "/ecosystem" },
    { name: "Services", href: "/services" },
    { name: "Impact", href: "/impact" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[70px] max-w-[1280px] items-center justify-between px-5 lg:px-8">

        {/* ================= Logo ================= */}
        <NavLink
          to="/"
          className="flex shrink-0 items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden bg-white">
            <img
              src={assets.logo}
              alt="THE LEGEND IT"
              className="h-full w-full object-contain"
            />
          </div>

          <span className="text-[23px] font-bold tracking-[-0.5px] text-[#17171a]">
            THE LEGEND IT
          </span>
        </NavLink>

        {/* ================= Desktop Navigation ================= */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                `group relative py-6 text-[15px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#2559bd]"
                    : "text-[#3f3f46] hover:text-[#2559bd]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  {/* Active Blue Line */}
                  <span
                    className={`absolute bottom-[10px] left-0 h-[2px] rounded-full bg-[#2559bd] transition-all duration-300 ${
                      isActive
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* ================= Right Actions ================= */}
        <div className="hidden items-center gap-5 lg:flex">
          <NavLink
            to="/contact"
            className="text-[15px] font-semibold text-[#242428] transition-colors hover:text-[#2559bd]"
          >
            Let's Talk
          </NavLink>

          <NavLink
            to="/get-started"
            className="rounded-full bg-[#2559bd] px-7 py-2.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1d4fa8] hover:shadow-md"
          >
            Get Started
          </NavLink>
        </div>

        {/* ================= Mobile Menu Button ================= */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-gray-800 transition hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* ================= Mobile Menu ================= */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-5 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `relative rounded-lg px-4 py-3 text-[15px] font-medium transition ${
                    isActive
                      ? "bg-blue-50 text-[#2559bd]"
                      : "text-gray-700 hover:bg-gray-50 hover:text-[#2559bd]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Actions */}
            <div className="mt-3 flex flex-col gap-3 border-t border-gray-100 pt-4">

              <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-4 py-3 text-center text-[15px] font-semibold text-gray-800 hover:bg-gray-50"
              >
                Let's Talk
              </NavLink>

              <NavLink
                to="/get-started"
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-[#2559bd] px-6 py-3 text-center text-[15px] font-semibold text-white transition hover:bg-[#1d4fa8]"
              >
                Get Started
              </NavLink>

            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;